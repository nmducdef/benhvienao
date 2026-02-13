import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { CenterEntity } from 'src/module/center/entities/center.entity';
import { CreateDoctorDto } from 'src/module/doctor/dto/create-doctor.dto';
import { GetDoctorsByCenterDto } from 'src/module/doctor/dto/get-all-doctor-by-center.dto';
import { GetAllDoctorsDto } from 'src/module/doctor/dto/get-all-doctor.dto';
import { GetDoctorListDto } from 'src/module/doctor/dto/query-doctor.dto';
import { UpdateDoctorDto } from 'src/module/doctor/dto/update-doctor.dto';
import { DoctorEntity } from 'src/module/doctor/entities/doctor.entity';
import { UserEntity } from 'src/module/user/entities/user.entity';
import { HashingService } from 'src/shared/services/hashing.service';
import { DataSource, Repository } from 'typeorm';

@Injectable()
export class DoctorService {
  constructor(
    private readonly dataSource: DataSource,
    private readonly hashingService: HashingService,
    @InjectRepository(DoctorEntity) private readonly doctorRepository: Repository<DoctorEntity>,
    @InjectRepository(UserEntity) private readonly userRepository: Repository<UserEntity>,
    @InjectRepository(CenterEntity) private readonly centerRepository: Repository<CenterEntity>,
  ) {}

  async createDoctor(dto: CreateDoctorDto) {
    return await this.dataSource.transaction(async (manager) => {
      const existedUser = await manager.findOne(UserEntity, {
        where: { Username: dto.username },
      });

      if (existedUser) {
        throw new BadRequestException('Username đã tồn tại');
      }

      const hashedPassword = await this.hashingService.hash(dto.password);

      const user = manager.create(UserEntity, {
        Username: dto.username,
        Password: hashedPassword,
        FullName: dto.fullName,
        Phone: dto.phone,
        Email: dto.email,
        CenterID: dto.centerId,
        Status: 'ACTIVE',
      });

      const savedUser = await manager.save(user);

      const doctor = manager.create(DoctorEntity, {
        userId: savedUser.UserID,
        doctorCode: dto.doctorCode,
      });

      return await manager.save(doctor);
    });
  }

  async getDoctorList(dto: GetDoctorListDto) {
    const { limit, pagesByCenter, keyword } = dto;

    // Lấy tất cả centers có doctors active
    const allCenters = await this.centerRepository
      .createQueryBuilder('c')
      .innerJoin(UserEntity, 'u', 'u.CenterID = c.CenterID AND u.Status = :status', {
        status: 'ACTIVE',
      })
      .innerJoin(DoctorEntity, 'd', 'd.UserID = u.UserID')
      .select('DISTINCT c.CenterID', 'centerId')
      .getRawMany();

    const results = [];

    for (const center of allCenters) {
      const centerId = center.centerId;

      // Nếu không truyền pagesByCenter hoặc center này chưa có trong object
      // thì mặc định là page 1
      const page = pagesByCenter?.[centerId] ?? 1;

      const qb = this.doctorRepository
        .createQueryBuilder('d')
        .innerJoin(UserEntity, 'u', 'u.UserID = d.UserID AND u.Status = :status', {
          status: 'ACTIVE',
        })
        .leftJoin(CenterEntity, 'c', 'c.CenterID = u.CenterID')
        .where('u.CenterID = :centerId', { centerId });

      if (keyword) {
        qb.andWhere('(u.FullName LIKE :keyword OR d.DoctorCode LIKE :keyword)', {
          keyword: `%${keyword}%`,
        });
      }

      const total = await qb.getCount();

      const doctors = await qb
        .select([
          'd.DoctorID AS doctorId',
          'd.DoctorCode AS doctorCode',
          'u.UserID AS userId',
          'u.FullName AS fullName',
          'u.Phone AS phone',
          'u.Email AS email',
          'u.CenterID AS centerId',
          'c.CenterName AS centerName',
        ])
        .orderBy('u.FullName', 'DESC')
        .offset((page - 1) * limit)
        .limit(limit)
        .getRawMany();

      results.push({
        centerId,
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
        doctors,
      });
    }

    return results;
  }

  async getAllDoctors(query: GetAllDoctorsDto) {
    const { keyword, centerId } = query;

    const qb = this.doctorRepository
      .createQueryBuilder('d')
      .innerJoin(UserEntity, 'u', 'u.UserID = d.UserID AND u.Status = :status', {
        status: 'ACTIVE',
      })
      .leftJoin(CenterEntity, 'c', 'c.CenterID = u.CenterID');

    if (centerId) {
      qb.andWhere('u.CenterID = :centerId', { centerId });
    }

    if (keyword) {
      qb.andWhere('(u.FullName LIKE :keyword OR d.DoctorCode LIKE :keyword)', {
        keyword: `%${keyword}%`,
      });
    }

    const doctors = await qb
      .select([
        'd.DoctorID AS doctorId',
        'd.DoctorCode AS doctorCode',
        'u.UserID AS userId',
        'u.FullName AS fullName',
        'u.Phone AS phone',
        'u.Email AS email',
        'u.CenterID AS centerId',
        'c.CenterName AS centerName',
      ])
      .orderBy('u.FullName', 'ASC')
      .getRawMany();

    return doctors;
  }

  async getDoctorsByCenter(dto: GetDoctorsByCenterDto) {
    const { centerId, page = 1, limit = 10, keyword } = dto;

    const qb = this.doctorRepository
      .createQueryBuilder('d')
      .innerJoin(UserEntity, 'u', 'u.UserID = d.UserID AND u.Status = :status', {
        status: 'ACTIVE',
      })
      .leftJoin(CenterEntity, 'c', 'c.CenterID = u.CenterID')
      .where('u.CenterID = :centerId', { centerId });

    if (keyword) {
      qb.andWhere('(u.FullName LIKE :keyword OR d.DoctorCode LIKE :keyword)', {
        keyword: `%${keyword}%`,
      });
    }

    const total = await qb.getCount();

    const doctors = await qb
      .select([
        'd.DoctorID AS doctorId',
        'd.DoctorCode AS doctorCode',
        'u.UserID AS userId',
        'u.FullName AS fullName',
        'u.Phone AS phone',
        'u.Email AS email',
        'u.CenterID AS centerId',
        'c.CenterName AS centerName',
        'd.CreatedAt AS createdAt',
        'd.UpdatedAt AS updatedAt',
      ])
      .orderBy('u.FullName', 'ASC')
      .offset((page - 1) * limit)
      .limit(limit)
      .getRawMany();

    return {
      centerId,
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
      doctors,
    };
  }

  async updateDoctor(doctorId: number, dto: UpdateDoctorDto) {
    const doctor = await this.doctorRepository.findOne({
      where: { doctorId },
    });

    if (!doctor) {
      throw new NotFoundException('Doctor not found');
    }

    await this.dataSource.transaction(async (manager) => {
      if (dto.doctorCode !== undefined) {
        await manager.update(DoctorEntity, { doctorId }, { doctorCode: dto.doctorCode });
      }

      const userUpdate: Partial<UserEntity> = {};

      if (dto.fullName !== undefined) userUpdate.FullName = dto.fullName;
      if (dto.phone !== undefined) userUpdate.Phone = dto.phone;
      if (dto.email !== undefined) userUpdate.Email = dto.email;

      if (Object.keys(userUpdate).length > 0) {
        await manager.update(UserEntity, { UserID: doctor.userId }, userUpdate);
      }
    });

    return { success: true };
  }

  async getDoctorById(doctorId: number) {
    const doctor = await this.doctorRepository
      .createQueryBuilder('d')
      .innerJoin(UserEntity, 'u', 'u.UserID = d.UserID AND u.Status = :status', {
        status: 'ACTIVE',
      })
      .leftJoin(CenterEntity, 'c', 'c.CenterID = u.CenterID')
      .where('d.DoctorID = :doctorId', { doctorId })
      .select([
        'd.DoctorID AS doctorId',
        'd.DoctorCode AS doctorCode',
        'u.UserID AS userId',
        'u.FullName AS fullName',
        'u.Phone AS phone',
        'u.Email AS email',
        'u.CenterID AS centerId',
        'c.CenterName AS centerName',
        'd.CreatedAt AS createdAt',
        'd.UpdatedAt AS updatedAt',
      ])
      .getRawOne();

    if (!doctor) {
      throw new NotFoundException('Doctor not found');
    }

    return doctor;
  }

  async deleteDoctor(doctorId: number) {
    const doctor = await this.doctorRepository.findOne({
      where: { doctorId },
    });

    if (!doctor) {
      throw new NotFoundException('Doctor not found');
    }

    const user = await this.userRepository.findOne({
      where: { UserID: doctor.userId, Status: 'ACTIVE' },
    });

    if (!user) {
      throw new NotFoundException('User not found or already inactive');
    }

    await this.userRepository.update({ UserID: doctor.userId }, { Status: 'INACTIVE' });

    return { success: true, message: 'Doctor deleted successfully' };
  }
}
