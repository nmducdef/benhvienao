import { Type } from 'class-transformer';
import { IsEmail, IsInt, IsOptional, IsString, MaxLength } from 'class-validator';

export class CreateDoctorDto {
  @IsString()
  @MaxLength(50)
  username: string;

  @IsString()
  @MaxLength(255)
  password: string;

  @IsString()
  @MaxLength(150)
  fullName: string;

  @IsOptional()
  @IsString()
  @MaxLength(20)
  phone?: string;

  @Type(() => Number)
  @IsInt()
  centerId: number;

  @IsOptional()
  @IsEmail()
  @MaxLength(100)
  email?: string;

  @IsOptional()
  @IsString()
  @MaxLength(50)
  doctorCode?: string;
}
