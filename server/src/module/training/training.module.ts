import { Module } from '@nestjs/common';
import { TrainingService } from './training.service';
import { TrainingController } from './training.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TrainingCategoryEntity } from 'src/module/training/entities/training-category.entity';

@Module({
  imports: [TypeOrmModule.forFeature([TrainingCategoryEntity])],
  controllers: [TrainingController],
  providers: [TrainingService],
})
export class TrainingModule {}
