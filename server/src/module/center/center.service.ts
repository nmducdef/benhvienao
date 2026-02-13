import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { CreateCenterDto } from 'src/module/center/dto/create-center.dto';
import { QueryCenterDto } from 'src/module/center/dto/query-center.dto';
import { UpdateCenterDto } from 'src/module/center/dto/update-center.dto';
import { CenterEntity } from 'src/module/center/entities/center.entity';
import { Repository } from 'typeorm';

@Injectable()
export class CenterService {
  constructor(@InjectRepository(CenterEntity) private readonly centerRepository: Repository<CenterEntity>) {}

  async createCenter(dto: CreateCenterDto) {
    const existedCenter = await this.centerRepository.findOne({
      where: { CenterName: dto.centerName },
    });

    if (existedCenter) {
      throw new BadRequestException('Center name already exists');
    }

    const center = this.centerRepository.create({
      CenterName: dto.centerName,
      Address: dto.address,
      Phone: dto.phone,
      Email: dto.email,
      ProvinceID: dto.provinceID,
      DistrictID: dto.districtID,
      Status: 'ACTIVE',
    });

    return await this.centerRepository.save(center);
  }

  async getCenters(query: QueryCenterDto) {
    const { page = 1, limit = 10, centerName, phone } = query;
    const skip = (page - 1) * limit;

    const qb = this.centerRepository
      .createQueryBuilder('c')
      .leftJoin('L_Surveys', 'p', 'p.Survey_ID = c.ProvinceID')
      .leftJoin('L_Surveys', 'd', 'd.Survey_ID = c.DistrictID')
      .where('c.Status = :status', { status: 'ACTIVE' })
      .select([
        'c.CenterID',
        'c.CenterName',
        'c.Address',
        'c.Phone',
        'c.Email',
        'c.Status',
        'c.CreatedAt',
        'c.ProvinceID',
        'c.DistrictID',
        'p.Survey_Name AS ProvinceName',
        'd.Survey_Name AS DistrictName',
      ])
      .orderBy('c.CreatedAt', 'DESC')
      .skip(skip)
      .take(limit);

    if (centerName) {
      qb.andWhere('c.CenterName LIKE :centerName', {
        centerName: `%${centerName}%`,
      });
    }

    if (phone) {
      qb.andWhere('c.Phone LIKE :phone', {
        phone: `%${phone}%`,
      });
    }

    const { entities, raw } = await qb.getRawAndEntities();
    const total = await qb.getCount();

    return {
      data: entities.map((item, index) => ({
        ...item,
        ProvinceName: raw[index]?.ProvinceName,
        DistrictName: raw[index]?.DistrictName,
      })),
      meta: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  async getCenterById(id: number) {
    const result = await this.centerRepository
      .createQueryBuilder('c')
      .leftJoin('L_Surveys', 'p', 'p.Survey_ID = c.ProvinceID')
      .leftJoin('L_Surveys', 'd', 'd.Survey_ID = c.DistrictID')
      .select([
        'c.CenterID',
        'c.CenterName',
        'c.Address',
        'c.Phone',
        'c.Email',
        'c.Status',
        'c.CreatedAt',
        'c.ProvinceID',
        'c.DistrictID',
        'p.Survey_Name AS ProvinceName',
        'p.Survey_Code AS ProvinceCode',
        'd.Survey_Name AS DistrictName',
        'd.Survey_Code AS DistrictCode',
      ])
      .where('c.CenterID = :id', { id })
      .getRawOne();

    if (!result) {
      throw new NotFoundException('Center not found');
    }

    return {
      CenterID: result.c_CenterID,
      CenterName: result.c_CenterName,
      Address: result.c_Address,
      Phone: result.c_Phone,
      Email: result.c_Email,
      Status: result.c_Status,
      CreatedAt: result.c_CreatedAt,
      ProvinceID: result.c_ProvinceID,
      ProvinceName: result.ProvinceName,
      ProvinceCode: result.ProvinceCode,
      DistrictID: result.c_DistrictID,
      DistrictName: result.DistrictName,
      DistrictCode: result.DistrictCode,
    };
  }

  async updateCenter(id: number, dto: UpdateCenterDto) {
    const center = await this.centerRepository.findOne({
      where: { CenterID: id },
    });

    if (!center) {
      throw new NotFoundException('Center not found');
    }

    if (dto.centerName && dto.centerName !== center.CenterName) {
      const existed = await this.centerRepository.findOne({
        where: { CenterName: dto.centerName },
      });

      if (existed) {
        throw new BadRequestException('Center name already exists');
      }
    }

    Object.assign(center, {
      CenterName: dto.centerName ?? center.CenterName,
      Address: dto.address ?? center.Address,
      Phone: dto.phone ?? center.Phone,
      Email: dto.email ?? center.Email,
      ProvinceID: dto.provinceId ?? center.ProvinceID,
      DistrictID: dto.districtId ?? center.DistrictID,
    });

    return await this.centerRepository.save(center);
  }

  async deleteCenter(id: number) {
    const center = await this.centerRepository.findOne({
      where: { CenterID: id },
    });

    if (!center) {
      throw new NotFoundException('Center not found');
    }

    if (center.Status === 'INACTIVE') {
      return {
        success: true,
        message: 'Center already inactive',
      };
    }

    center.Status = 'INACTIVE';
    await this.centerRepository.save(center);

    return {
      success: true,
      message: 'Deactivate center successfully',
    };
  }
}
