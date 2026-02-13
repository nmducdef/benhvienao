import { Body, Controller, Get, Param, ParseIntPipe, Post, Query } from '@nestjs/common';
import { AssessmentService } from './assessment.service';
import { CreateAssessmentCategoryDto } from 'src/module/assessment/dto/create-assessment-category.dto';
import { CreateAssessmentSubcategoryDto } from 'src/module/assessment/dto/create-assessment-subcategory.dto';
import { Public } from 'src/shared/decorators/customize';
import { CreateAssessmentSubcategoryLevelDto } from 'src/module/assessment/dto/create-assesment-subcategory-level.dto';

@Controller('assessment')
export class AssessmentController {
  constructor(private readonly assessmentService: AssessmentService) {}

  @Public()
  @Get('get-categories')
  async getListCategory(@Query('keyword') keyword?: string) {
    return await this.assessmentService.getListCategory(keyword);
  }

  @Public()
  @Get('categories/:categoryId/subcategories')
  async getListSubcategory(@Param('categoryId', ParseIntPipe) categoryId: number, @Query('keyword') keyword?: string) {
    return await this.assessmentService.getListSubcategory(categoryId, keyword);
  }

  @Public()
  @Get('categories/:subcategoryId/subcategories-level')
  async getListSubcategoryLevel(
    @Param('subcategoryId', ParseIntPipe) categoryId: number,
    @Query('keyword') keyword?: string,
  ) {
    return await this.assessmentService.getListSubcategoryLevel(categoryId, keyword);
  }

  @Post('create-categories')
  async createCategory(@Body() dto: CreateAssessmentCategoryDto) {
    return await this.assessmentService.createCategory(dto);
  }

  @Post('create-subcategories')
  async createSubcategory(@Body() dto: CreateAssessmentSubcategoryDto) {
    return await this.assessmentService.createSubcategory(dto);
  }

  @Post('create-subcategories-level')
  async createSubcategoryLevel(@Body() dto: CreateAssessmentSubcategoryLevelDto) {
    return await this.assessmentService.createSubcategoryLevel(dto);
  }
}
