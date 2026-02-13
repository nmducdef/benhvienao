import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { CreateTrainingCategoryDto } from 'src/module/training/dto/create-training-category.dto';
import { UpdateTrainingCategoryDto } from 'src/module/training/dto/update-training-category.dto';
import { TrainingCategoryEntity, TrainingType } from 'src/module/training/entities/training-category.entity';
import { Repository } from 'typeorm';

@Injectable()
export class TrainingService {
  constructor(
    @InjectRepository(TrainingCategoryEntity) private readonly trainingCategoryRepo: Repository<TrainingCategoryEntity>,
  ) {}

  async create(dto: CreateTrainingCategoryDto, file?: Express.Multer.File) {
    const entity = this.trainingCategoryRepo.create({
      categoryName: dto.categoryName,
      categoryNameEn: dto.categoryNameEn,
      trainingType: dto.trainingType,
      description: dto.description,
      displayOrder: dto.displayOrder,
      isActive: dto.isActive ?? true,
      imageData: file?.buffer,
      imageContentType: file?.mimetype,
    });

    return this.trainingCategoryRepo.save(entity);
  }

  async getList(query: { keyword?: string; trainingType?: TrainingType }) {
    const qb = this.trainingCategoryRepo.createQueryBuilder('c');

    qb.select([
      'c.categoryId',
      'c.categoryName',
      'c.categoryNameEn',
      'c.trainingType',
      'c.description',
      'c.displayOrder',
      'c.isActive',
      'c.createdAt',
      'c.imageData',
      'c.imageContentType',
    ]);

    if (query.keyword) {
      qb.andWhere('(c.categoryName LIKE :keyword OR c.categoryNameEn LIKE :keyword)', {
        keyword: `%${query.keyword}%`,
      });
    }

    if (query.trainingType) {
      qb.andWhere('c.trainingType = :trainingType', {
        trainingType: query.trainingType,
      });
    }

    qb.orderBy('c.displayOrder', 'ASC').addOrderBy('c.createdAt', 'DESC');

    const data = await qb.getMany();

    return data.map((item) => ({
      categoryId: item.categoryId,
      categoryName: item.categoryName,
      categoryNameEn: item.categoryNameEn,
      trainingType: item.trainingType,
      description: item.description,
      displayOrder: item.displayOrder,
      isActive: item.isActive,
      createdAt: item.createdAt,
      imageBase64: item.imageData ? `data:${item.imageContentType};base64,${item.imageData.toString('base64')}` : null,
    }));
  }

  async update(categoryId: number, dto: UpdateTrainingCategoryDto, file?: Express.Multer.File) {
    const category = await this.trainingCategoryRepo.findOne({ where: { categoryId } });

    if (!category) {
      throw new NotFoundException('Không tìm thấy danh mục');
    }

    if (dto.categoryName !== undefined) category.categoryName = dto.categoryName;
    if (dto.categoryNameEn !== undefined) category.categoryNameEn = dto.categoryNameEn;
    if (dto.trainingType !== undefined) category.trainingType = dto.trainingType;
    if (dto.description !== undefined) category.description = dto.description;
    if (dto.displayOrder !== undefined) category.displayOrder = dto.displayOrder;
    if (dto.isActive !== undefined) category.isActive = dto.isActive;

    if (file) {
      category.imageData = file.buffer;
      category.imageContentType = file.mimetype;
    }

    return this.trainingCategoryRepo.save(category);
  }

  async getTrainingById(categoryId: number) {
    const category = await this.trainingCategoryRepo.findOne({ where: { categoryId } });

    if (!category) {
      throw new NotFoundException('Không tìm thấy danh mục');
    }

    return {
      categoryId: category.categoryId,
      categoryName: category.categoryName,
      categoryNameEn: category.categoryNameEn,
      trainingType: category.trainingType,
      description: category.description,
      displayOrder: category.displayOrder,
      isActive: category.isActive,
      createdAt: category.createdAt,
      imageBase64: category.imageData
        ? `data:${category.imageContentType};base64,${category.imageData.toString('base64')}`
        : null,
    };
  }

  async delete(categoryId: number) {
    const category = await this.trainingCategoryRepo.findOne({
      where: { categoryId },
    });

    if (!category) {
      throw new NotFoundException('Không tìm thấy danh mục');
    }

    await this.trainingCategoryRepo.remove(category);

    return {
      success: true,
      message: 'Xóa danh mục thành công',
    };
  }
}
