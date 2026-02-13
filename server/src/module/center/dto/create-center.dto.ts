import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsInt, IsNotEmpty, IsOptional, IsString, MaxLength } from 'class-validator';

export class CreateCenterDto {
  @ApiProperty({
    example: 'Trung tâm Can thiệp ABC',
    description: 'Tên trung tâm',
    maxLength: 150,
  })
  @IsNotEmpty()
  @IsString()
  @MaxLength(150)
  centerName: string;

  @ApiPropertyOptional({
    example: '56 ngõ 236 đường Khương Đình, Thanh Xuân, Hà Nội',
    description: 'Địa chỉ trung tâm',
    maxLength: 255,
  })
  @IsOptional()
  @IsString()
  @MaxLength(255)
  address?: string;

  @ApiPropertyOptional({
    example: '0901234567',
    description: 'Số điện thoại trung tâm',
    maxLength: 20,
  })
  @IsOptional()
  @IsString()
  @MaxLength(20)
  phone?: string;

  @ApiPropertyOptional({
    example: 'contact@center.com',
    description: 'Email trung tâm',
    maxLength: 100,
  })
  @IsOptional()
  @IsString()
  @MaxLength(100)
  email?: string;

  @ApiProperty({
    example: 2,
    description: 'ID tỉnh / thành phố',
  })
  @IsNotEmpty()
  @Type(() => Number)
  @IsInt()
  provinceID: number;

  @ApiProperty({
    example: 53,
    description: 'ID quận / huyện',
  })
  @IsNotEmpty()
  @Type(() => Number)
  @IsInt()
  districtID: number;
}
