import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsInt, Max, Min } from 'class-validator';

export class GetAppointmentSlotsByMonthDto {
  @ApiProperty({
    description: 'ID của bác sĩ',
    example: 1,
  })
  @Type(() => Number)
  @IsInt({ message: 'doctorId phải là số nguyên' })
  @Min(1, { message: 'doctorId phải lớn hơn 0' })
  doctorId: number;

  @ApiProperty({
    description: 'Tháng (1-12)',
    example: 1,
    minimum: 1,
    maximum: 12,
  })
  @Type(() => Number)
  @IsInt({ message: 'month phải là số nguyên' })
  @Min(1, { message: 'month phải từ 1 đến 12' })
  @Max(12, { message: 'month phải từ 1 đến 12' })
  month: number;

  @ApiProperty({
    description: 'Năm',
    example: 2025,
    minimum: 2000,
  })
  @Type(() => Number)
  @IsInt({ message: 'year phải là số nguyên' })
  @Min(2000, { message: 'year phải lớn hơn hoặc bằng 2000' })
  year: number;
}
