import { IsString, IsOptional, IsInt, IsBoolean, MaxLength, IsNumber } from 'class-validator';

export class CreateAssessmentSubcategoryDto {
  @IsInt()
  categoryId: number;

  @IsString()
  @MaxLength(100)
  subcategoryName: string;

  @IsOptional()
  @IsString()
  @MaxLength(100)
  subcategoryNameEn?: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsOptional()
  @IsString()
  @MaxLength(50)
  measurementUnit?: string;

  @IsOptional()
  @IsInt()
  displayOrder?: number;

  @IsOptional()
  @IsBoolean()
  isActive?: boolean;
}
