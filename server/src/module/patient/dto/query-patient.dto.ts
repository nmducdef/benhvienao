import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsBoolean, IsInt, IsOptional, IsString, Min } from 'class-validator';

export class QueryPatientDto {
  @ApiProperty({
    description: 'Số trang',
    example: 1,
    required: false,
    default: 1,
  })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  page?: number = 1;

  @ApiProperty({
    description: 'Số bản ghi mỗi trang',
    example: 20,
    required: false,
    default: 20,
  })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  limit?: number = 20;

  @ApiProperty({
    description: 'Tìm theo mã bệnh nhân (PID)',
    example: '1812251',
    required: false,
  })
  @IsOptional()
  @IsString()
  pid?: string;

  @ApiProperty({
    description: 'Tìm theo tên bệnh nhân',
    example: 'Nguyễn Văn',
    required: false,
  })
  @IsOptional()
  @IsString()
  patientName?: string;

  @ApiProperty({
    description: 'Lọc theo giới tính (true: Nam, false: Nữ)',
    example: true,
    required: false,
  })
  @IsOptional()
  @Type(() => Boolean)
  @IsBoolean()
  sex?: boolean;
}
