import { IsString, IsOptional, IsInt, IsBoolean, IsNumber, MaxLength } from 'class-validator';

export class CreateAssessmentSubcategoryLevelDto {
  @IsInt()
  subcategoryId: number;

  @IsString()
  @MaxLength(100)
  levelName: string;

  @IsOptional()
  @IsString()
  @MaxLength(100)
  levelNameEn?: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsOptional()
  @IsNumber()
  minScore?: number;

  @IsOptional()
  @IsNumber()
  maxScore?: number;

  @IsOptional()
  @IsString()
  @MaxLength(20)
  colorCode?: string;

  @IsOptional()
  @IsInt()
  severity?: number;

  @IsOptional()
  @IsInt()
  displayOrder?: number;

  @IsOptional()
  @IsBoolean()
  isActive?: boolean;
}
