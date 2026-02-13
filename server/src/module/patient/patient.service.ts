import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { CreatePatientDto } from 'src/module/patient/dto/create-patient.dto';
import { QueryPatientDto } from 'src/module/patient/dto/query-patient.dto';
import { UpdatePatientDto } from 'src/module/patient/dto/update-patient.dto';
import { PatientEntity } from 'src/module/patient/entities/patient.entity';
import { RoleEntity } from 'src/module/role/entities/role.entity';
import { UserRoleEntity } from 'src/module/role/entities/user-role.entity';
import { UserEntity } from 'src/module/user/entities/user.entity';
import { HashingService } from 'src/shared/services/hashing.service';
import { DataSource, Repository } from 'typeorm';

@Injectable()
export class PatientService {
  constructor(
    @InjectRepository(PatientEntity) private readonly patientRepository: Repository<PatientEntity>,
    private dataSource: DataSource,
    private hashingService: HashingService,
  ) {}

  private async generatePID(): Promise<string> {
    const now = new Date();
    const day = String(now.getDate()).padStart(2, '0');
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const year = String(now.getFullYear()).slice(-2);

    const prefix = `${day}${month}${year}`;

    const lastPatient = await this.patientRepository
      .createQueryBuilder('patient')
      .where('patient.PID LIKE :prefix', { prefix: `${prefix}%` })
      .orderBy('patient.PID', 'DESC')
      .getOne();

    let sequence = 1;

    if (lastPatient && lastPatient.PID) {
      const lastSequence = lastPatient.PID.replace(prefix, '');
      sequence = parseInt(lastSequence || '0', 10) + 1;
    }

    return `${prefix}${sequence}`;
  }

  async createPatient(dto: CreatePatientDto, userId: string) {
    return await this.dataSource.transaction(async (manager) => {
      const PID = await this.generatePID();

      const existingPatient = await manager.findOne(PatientEntity, {
        where: { PID },
      });

      if (existingPatient) {
        throw new BadRequestException('Mã bệnh nhân đã tồn tại');
      }

      const patient = manager.create(PatientEntity, {
        ...dto,
        PID,
        User_ID: String(userId),
        DATEUPDATE: new Date(),
        Status_Display: true,
      });

      const savedPatient = await manager.save(patient);

      const existingUser = await manager.findOne(UserEntity, {
        where: { Username: PID },
      });

      if (existingUser) {
        throw new BadRequestException('Username bệnh nhân đã tồn tại');
      }

      const hashedPassword = await this.hashingService.hash(PID);

      const user = manager.create(UserEntity, {
        Username: PID,
        Password: hashedPassword,
        FullName: dto.Patient_Name,
        Phone: dto.Telephone,
        Email: dto.Email,
        CenterID: dto.CenterID,
        Status: 'ACTIVE',
      });

      const savedUser = await manager.save(user);

      const patientRole = await manager.findOne(RoleEntity, {
        where: { RoleCode: 'PATIENT' },
      });

      if (!patientRole) {
        throw new BadRequestException('Role PATIENT chưa tồn tại');
      }

      const userRole = manager.create(UserRoleEntity, {
        userId: savedUser.UserID,
        roleId: patientRole.RoleID,
      });

      await manager.save(userRole);

      return savedPatient;
    });
  }

  async getListPatient(query: QueryPatientDto) {
    const { page = 1, limit = 20, pid, patientName, sex } = query;
    const skip = (page - 1) * limit;

    const queryBuilder = this.patientRepository
      .createQueryBuilder('patient')
      .innerJoin('tbl_Centers', 'center', 'center.CenterID = patient.CenterID AND center.Status = :centerStatus', {
        centerStatus: 'ACTIVE',
      })
      .where('patient.Status_Display = 1')
      .addSelect('center.CenterName', 'CenterName');

    if (pid) {
      queryBuilder.andWhere('patient.PID LIKE :pid', { pid: `%${pid}%` });
    }

    if (patientName) {
      queryBuilder.andWhere('patient.Patient_Name LIKE :name', {
        name: `%${patientName}%`,
      });
    }

    if (sex !== undefined) {
      queryBuilder.andWhere('patient.Sex = :sex', { sex });
    }

    queryBuilder.orderBy('patient.DATEUPDATE', 'DESC').skip(skip).take(limit);

    const { entities, raw } = await queryBuilder.getRawAndEntities();
    const total = await queryBuilder.clone().getCount();

    const data = entities.map((p, index) => ({
      ...p,
      CenterName: raw[index]?.CenterName ?? null,
    }));

    return {
      data,
      meta: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  async getPatientById(patientId: number) {
    const result = await this.patientRepository
      .createQueryBuilder('patient')
      .leftJoin('tbl_Centers', 'center', 'center.CenterID = patient.CenterID')
      .leftJoin('L_Surveys', 'province', 'province.Survey_ID = patient.ProvinceID')
      .leftJoin('L_Surveys', 'district', 'district.Survey_ID = patient.DistrictID')
      .addSelect('center.CenterName', 'CenterName')
      .addSelect('province.Survey_Name', 'ProvinceName')
      .addSelect('province.Survey_Code', 'ProvinceCode')
      .addSelect('district.Survey_Name', 'DistrictName')
      .addSelect('district.Survey_Code', 'DistrictCode')
      .where('patient.Patient_ID = :patientId', { patientId })
      .andWhere('patient.Status_Display = 1')
      .getRawAndEntities();

    if (!result.entities || result.entities.length === 0) {
      throw new NotFoundException('Không tìm thấy bệnh nhân');
    }

    const patient = result.entities[0];
    const raw = result.raw[0];

    return {
      ...patient,
      CenterName: raw?.CenterName ?? null,
      ProvinceName: raw?.ProvinceName ?? null,
      ProvinceCode: raw?.ProvinceCode ?? null,
      DistrictName: raw?.DistrictName ?? null,
      DistrictCode: raw?.DistrictCode ?? null,
    };
  }

  async updatePatient(patientId: number, dto: UpdatePatientDto, userId: string) {
    const patient = await this.patientRepository.findOne({
      where: { Patient_ID: patientId },
    });

    if (!patient) {
      throw new NotFoundException('Không tìm thấy bệnh nhân');
    }

    Object.assign(patient, {
      ...dto,
      User_ID: userId,
      DATEUPDATE: new Date(),
    });

    return await this.patientRepository.save(patient);
  }

  async deletePatient(patientId: number, userId: string) {
    const patient = await this.patientRepository.findOne({
      where: { Patient_ID: patientId },
    });

    if (!patient) {
      throw new NotFoundException('Không tìm thấy bệnh nhân');
    }

    if (patient.Status_Display === false) {
      return { message: 'Bệnh nhân đã bị ẩn trước đó' };
    }

    patient.Status_Display = false;
    patient.User_ID = userId;
    patient.DATEUPDATE = new Date();

    await this.patientRepository.save(patient);

    return { message: 'Ẩn bệnh nhân thành công' };
  }

  async getPatientsByCenter(centerId: number, query: QueryPatientDto) {
    const { page = 1, limit = 20, patientName, pid, sex } = query;
    const skip = (page - 1) * limit;

    const qb = this.patientRepository
      .createQueryBuilder('p')
      .leftJoin('tbl_Centers', 'c', 'c.CenterID = p.CenterID')
      .addSelect('c.CenterName', 'CenterName')
      .where('p.CenterID = :centerId', { centerId })
      .andWhere('p.Status_Display = 1')
      .orderBy('p.DATEUPDATE', 'DESC')
      .skip(skip)
      .take(limit);

    if (patientName) {
      qb.andWhere('p.Patient_Name LIKE :patientName', {
        patientName: `%${patientName}%`,
      });
    }

    if (pid) {
      qb.andWhere('p.PID LIKE :pid', {
        pid: `%${pid}%`,
      });
    }

    if (sex !== undefined) {
      qb.andWhere('p.Sex = :sex', { sex });
    }

    const { entities, raw } = await qb.getRawAndEntities();
    const total = await qb.getCount();

    return {
      data: entities.map((item, index) => ({
        ...item,
        CenterName: raw[index]?.CenterName,
      })),
      meta: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    };
  }
}
