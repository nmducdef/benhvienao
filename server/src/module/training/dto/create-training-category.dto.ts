import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsBoolean, IsEnum, IsInt, IsNotEmpty, IsOptional, IsString, MaxLength } from 'class-validator';
import { Type } from 'class-transformer';
import { TrainingType } from 'src/module/training/entities/training-category.entity';

export class CreateTrainingCategoryDto {
  @ApiProperty({
    example: 'Đào tạo cơ bản',
    description: 'Tên danh mục (tiếng Việt)',
  })
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  categoryName: string;

  @ApiPropertyOptional({
    example: 'Basic Training',
    description: 'Tên danh mục (tiếng Anh)',
  })
  @IsOptional()
  @IsString()
  @MaxLength(100)
  categoryNameEn?: string;

  @ApiProperty({
    enum: TrainingType,
    example: TrainingType.BASIC,
    description: 'Loại đào tạo',
  })
  @IsEnum(TrainingType)
  trainingType: TrainingType;

  @ApiPropertyOptional({
    example: 'Mô tả danh mục đào tạo',
  })
  @IsOptional()
  @IsString()
  description?: string;

  @ApiPropertyOptional({
    example: 1,
    description: 'Thứ tự hiển thị',
  })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  displayOrder?: number;

  @ApiPropertyOptional({
    example: true,
    description: 'Trạng thái kích hoạt',
  })
  @IsOptional()
  @Type(() => Boolean)
  @IsBoolean()
  isActive?: boolean;

  @ApiPropertyOptional({
    type: 'string',
    format: 'binary',
    description: 'Ảnh danh mục đào tạo',
  })
  image?: Express.Multer.File;
}
