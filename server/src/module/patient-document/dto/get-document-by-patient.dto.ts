import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsDateString, IsInt, IsOptional } from 'class-validator';

export class GetDocumentsByPatientDto {
  @ApiProperty({ description: 'ID trung tâm để phân trang', example: 1, required: false })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  CenterID?: number;

  @ApiProperty({ description: 'ID bệnh nhân để phân trang batches', example: 2, required: false })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  Patient_ID?: number;

  @ApiProperty({ description: 'Từ ngày (tùy chọn)', example: '2026-01-01', required: false })
  @IsOptional()
  @IsDateString()
  FromDate?: string;

  @ApiProperty({ description: 'Đến ngày (tùy chọn)', example: '2026-01-31', required: false })
  @IsOptional()
  @IsDateString()
  ToDate?: string;

  @ApiProperty({ description: 'Trang hiện tại cho patients', example: 1, required: false })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  PatientPage?: number;

  @ApiProperty({ description: 'Số bệnh nhân mỗi trang', example: 10, required: false })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  PatientLimit?: number;

  @ApiProperty({ description: 'Trang hiện tại cho batches', example: 1, required: false })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  BatchPage?: number;

  @ApiProperty({ description: 'Số batches mỗi trang', example: 10, required: false })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  BatchLimit?: number;
}
