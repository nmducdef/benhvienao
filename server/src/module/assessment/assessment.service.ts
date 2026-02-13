import { removeVietnameseTones } from './../../shared/helper/helper';
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { CreateAssessmentSubcategoryLevelDto } from 'src/module/assessment/dto/create-assesment-subcategory-level.dto';
import { CreateAssessmentCategoryDto } from 'src/module/assessment/dto/create-assessment-category.dto';
import { CreateAssessmentSubcategoryDto } from 'src/module/assessment/dto/create-assessment-subcategory.dto';
import { AssessmentCategoryEntity } from 'src/module/assessment/entities/assessment-category.entity';
import { AssessmentSubcategoryLevelsEntity } from 'src/module/assessment/entities/assessment-subcategory-level.entity';
import { AssessmentSubcategoryEntity } from 'src/module/assessment/entities/assessment-subcategory.entity';
import { Repository } from 'typeorm';

@Injectable()
export class AssessmentService {
  constructor(
    @InjectRepository(AssessmentCategoryEntity)
    private readonly assessmentCategoryRepository: Repository<AssessmentCategoryEntity>,

    @InjectRepository(AssessmentSubcategoryEntity)
    private readonly assessmentSubCategoryRepository: Repository<AssessmentSubcategoryEntity>,

    @InjectRepository(AssessmentSubcategoryLevelsEntity)
    private readonly assessmentSubcategoryLevelsRepository: Repository<AssessmentSubcategoryLevelsEntity>,
  ) {}

  async getListCategory(keyword?: string) {
    const queryBuilder = this.assessmentCategoryRepository
      .createQueryBuilder('category')
      .orderBy('category.displayOrder', 'ASC')
      .addOrderBy('category.categoryId', 'DESC');

    if (keyword) {
      const normalizedKeyword = removeVietnameseTones(keyword);

      queryBuilder.where(
        `(
          LOWER(category.categoryName) LIKE LOWER(:keyword) OR 
          LOWER(category.categoryNameEn) LIKE LOWER(:keyword) OR 
          LOWER(category.description) LIKE LOWER(:keyword) OR
          LOWER(:normalizedKeyword) LIKE LOWER(:keyword)
        )`,
        {
          keyword: `%${keyword}%`,
          normalizedKeyword: `%${normalizedKeyword}%`,
        },
      );
    }

    return await queryBuilder.getMany();
  }

  async createCategory(dto: CreateAssessmentCategoryDto) {
    const category = this.assessmentCategoryRepository.create({
      ...dto,
      isActive: dto.isActive ?? true,
    });
    return await this.assessmentCategoryRepository.save(category);
  }

  async getCategoryById(id: number) {
    const category = await this.assessmentCategoryRepository.findOne({
      where: { categoryId: id },
    });

    if (!category) {
      throw new NotFoundException(`Category with ID ${id} not found`);
    }

    return category;
  }

  async createSubcategory(dto: CreateAssessmentSubcategoryDto) {
    await this.getCategoryById(dto.categoryId);

    const subcategory = this.assessmentSubCategoryRepository.create(dto);
    return await this.assessmentSubCategoryRepository.save(subcategory);
  }

  async getListSubcategory(categoryId: number, keyword?: string) {
    await this.getCategoryById(categoryId);

    const queryBuilder = this.assessmentSubCategoryRepository
      .createQueryBuilder('subcategory')
      .where('subcategory.categoryId = :categoryId', { categoryId })
      .orderBy('subcategory.displayOrder', 'ASC')
      .addOrderBy('subcategory.subcategoryId', 'DESC');

    if (keyword) {
      const normalizedKeyword = removeVietnameseTones(keyword);

      queryBuilder.andWhere(
        `(
          LOWER(subcategory.subcategoryName) LIKE LOWER(:keyword) OR 
          LOWER(subcategory.subcategoryNameEn) LIKE LOWER(:keyword) OR 
          LOWER(subcategory.description) LIKE LOWER(:keyword) OR
          LOWER(:normalizedKeyword) LIKE LOWER(:keyword)
        )`,
        {
          keyword: `%${keyword}%`,
          normalizedKeyword: `%${normalizedKeyword}%`,
        },
      );
    }

    const subcategories = await queryBuilder.getMany();

    const subcategoryIds = subcategories.map((s) => s.subcategoryId);

    let levels = [];
    if (subcategoryIds.length > 0) {
      levels = await this.assessmentSubcategoryLevelsRepository
        .createQueryBuilder('level')
        .where('level.subcategoryId IN (:...subcategoryIds)', { subcategoryIds })
        .andWhere('level.isActive = :isActive', { isActive: true })
        .orderBy('level.displayOrder', 'ASC')
        .addOrderBy('level.levelId', 'DESC')
        .getMany();
    }

    return subcategories.map((subcategory) => ({
      ...subcategory,
      levels: levels.filter((level) => level.subcategoryId === subcategory.subcategoryId),
    }));
  }

  async getSubcategoryById(id: number) {
    const subcategory = await this.assessmentSubCategoryRepository.findOne({
      where: { subcategoryId: id },
    });

    if (!subcategory) {
      throw new NotFoundException(`Subcategory with ID ${id} not found`);
    }

    return subcategory;
  }

  async createSubcategoryLevel(dto: CreateAssessmentSubcategoryLevelDto) {
    await this.getSubcategoryById(dto.subcategoryId);

    const level = this.assessmentSubcategoryLevelsRepository.create({
      ...dto,
      isActive: dto.isActive ?? true,
    });
    return await this.assessmentSubcategoryLevelsRepository.save(level);
  }

  async getListSubcategoryLevel(subcategoryId: number, keyword?: string) {
    await this.getSubcategoryById(subcategoryId);

    const queryBuilder = this.assessmentSubcategoryLevelsRepository
      .createQueryBuilder('level')
      .where('level.subcategoryId = :subcategoryId', { subcategoryId })
      .andWhere('level.isActive = :isActive', { isActive: true })
      .orderBy('level.displayOrder', 'ASC')
      .addOrderBy('level.levelId', 'DESC');

    if (keyword) {
      const normalizedKeyword = removeVietnameseTones(keyword);

      queryBuilder.andWhere(
        `(
          LOWER(level.levelName) LIKE LOWER(:keyword) OR 
          LOWER(level.levelNameEn) LIKE LOWER(:keyword) OR 
          LOWER(level.description) LIKE LOWER(:keyword) OR
          LOWER(:normalizedKeyword) LIKE LOWER(:keyword)
        )`,
        {
          keyword: `%${keyword}%`,
          normalizedKeyword: `%${normalizedKeyword}%`,
        },
      );
    }

    return await queryBuilder.getMany();
  }
}
