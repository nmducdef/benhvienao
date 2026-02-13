import { IsString, IsOptional, IsInt, IsBoolean, MaxLength } from 'class-validator';

export class CreateAssessmentCategoryDto {
  @IsString()
  @MaxLength(100)
  categoryName: string;

  @IsOptional()
  @IsString()
  @MaxLength(100)
  categoryNameEn?: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsOptional()
  @IsInt()
  displayOrder?: number;

  @IsOptional()
  @IsBoolean()
  isActive?: boolean;
}
