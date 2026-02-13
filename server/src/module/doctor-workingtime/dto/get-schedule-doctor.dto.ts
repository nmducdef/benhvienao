import { Type } from 'class-transformer';
import { IsString, IsInt, IsOptional } from 'class-validator';

export class GetDoctorScheduleDto {
  @Type(() => Number)
  @IsInt()
  doctorId: number;

  @IsOptional()
  @IsString()
  fromDate?: string;

  @IsOptional()
  @IsString()
  toDate?: string;
}
