import { Type } from 'class-transformer';
import { IsInt, IsObject, IsOptional, IsString } from 'class-validator';

export class GetDoctorListDto {
  @Type(() => Number)
  @IsInt()
  limit: number = 10;

  @IsOptional()
  @IsObject()
  pagesByCenter?: Record<number, number>;

  @IsOptional()
  @IsString()
  keyword?: string;
}
