import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsEmail, IsInt, IsOptional, IsString, MaxLength } from 'class-validator';

export class UpdateCenterDto {
  @ApiPropertyOptional({
    example: 'Trung tâm TOBO IT',
    description: 'Tên trung tâm',
  })
  @IsOptional()
  @IsString()
  @MaxLength(150)
  centerName?: string;

  @ApiPropertyOptional({
    example: 11377,
    description: 'ID tỉnh / thành phố',
  })
  @IsOptional()
  @IsInt()
  provinceId?: number;

  @ApiPropertyOptional({
    example: 11423,
    description: 'ID quận / huyện',
  })
  @IsOptional()
  @IsInt()
  districtId?: number;

  @ApiPropertyOptional({
    example: '123 Nguyễn Văn Cừ, Q5',
    description: 'Địa chỉ',
  })
  @IsOptional()
  @IsString()
  @MaxLength(255)
  address?: string;

  @ApiPropertyOptional({
    example: '0909123456',
    description: 'Số điện thoại',
  })
  @IsOptional()
  @IsString()
  @MaxLength(20)
  phone?: string;

  @ApiPropertyOptional({
    example: 'contact@toboit.vn',
    description: 'Email',
  })
  @IsOptional()
  @IsEmail()
  @MaxLength(100)
  email?: string;
}
