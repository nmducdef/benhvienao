import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsInt, IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class UploadDocumentDto {
  @ApiProperty({ description: 'ID bệnh nhân', example: 2 })
  @IsNotEmpty()
  @Type(() => Number)
  @IsInt()
  Patient_ID: number;

  @ApiProperty({ description: 'ID trung tâm', example: 1, required: false })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  CenterID?: number;

  @ApiProperty({ description: 'Loại tài liệu', example: 'medical_record', required: false })
  @IsOptional()
  @IsString()
  DocumentType?: string;

  @ApiProperty({ description: 'Tiêu đề', example: 'Hồ sơ khám bệnh', required: false })
  @IsOptional()
  @IsString()
  Title?: string;

  @ApiProperty({ description: 'Mô tả', example: 'Kết quả khám ngày 15/01/2026', required: false })
  @IsOptional()
  @IsString()
  Description?: string;

  @ApiProperty({ description: 'Ngày khám', example: '2026-01-15', required: false })
  @IsOptional()
  @IsString()
  VisitDate?: string;
}
