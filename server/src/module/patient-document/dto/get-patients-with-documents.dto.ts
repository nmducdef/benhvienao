import { Type } from 'class-transformer';
import { IsDateString, IsNumber, IsOptional, IsString } from 'class-validator';

export class GetPatientsWithDocumentsDto {
  @IsOptional()
  @IsNumber()
  @Type(() => Number)
  CenterID?: number;

  @IsOptional()
  @IsString()
  PatientName?: string;

  @IsOptional()
  @IsDateString()
  FromDate?: string;

  @IsOptional()
  @IsDateString()
  ToDate?: string;

  @IsOptional()
  @IsNumber()
  @Type(() => Number)
  Page?: number;

  @IsOptional()
  @IsNumber()
  @Type(() => Number)
  Limit?: number;
}
