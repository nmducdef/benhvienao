import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsBoolean, IsDateString, IsInt, IsOptional, IsString } from 'class-validator';

export class UpdatePatientDto {
  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  Patient_Name?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  Address?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsInt()
  YEAR_BIRTH?: number;

  @ApiPropertyOptional()
  @IsOptional()
  @IsBoolean()
  Sex?: boolean;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  DOB?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  Telephone?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  Email?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  Diagnostic?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  Diagnostic_Addition?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  Comment?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsInt()
  CenterID?: number;
}
