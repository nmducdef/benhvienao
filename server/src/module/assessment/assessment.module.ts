import { Module } from '@nestjs/common';
import { AssessmentService } from './assessment.service';
import { AssessmentController } from './assessment.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AssessmentCategoryEntity } from 'src/module/assessment/entities/assessment-category.entity';
import { AssessmentSubcategoryEntity } from 'src/module/assessment/entities/assessment-subcategory.entity';
import { AssessmentSubcategoryLevelsEntity } from 'src/module/assessment/entities/assessment-subcategory-level.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      AssessmentCategoryEntity,
      AssessmentSubcategoryEntity,
      AssessmentSubcategoryLevelsEntity,
    ]),
  ],
  controllers: [AssessmentController],
  providers: [AssessmentService],
})
export class AssessmentModule {}
