import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsBoolean, IsEmail, IsInt, IsNotEmpty, IsNumber, IsOptional, IsString, MaxLength } from 'class-validator';

export class CreatePatientDto {
  @ApiProperty({
    description: 'Tên bệnh nhân',
    example: 'Nguyễn Văn A',
  })
  @IsNotEmpty()
  @IsString()
  @MaxLength(100)
  Patient_Name: string;

  @ApiProperty({
    description: 'Giới tính (0: Nữ, 1: Nam)',
    example: true,
  })
  @IsNotEmpty()
  @IsBoolean()
  Sex: boolean;

  @ApiProperty({
    description: 'Địa chỉ',
    example: 'Hà Nội',
    required: false,
  })
  @IsOptional()
  @IsString()
  @MaxLength(200)
  Address?: string;

  @ApiProperty({
    description: 'ID trung tâm',
    example: 1,
  })
  @IsNotEmpty()
  @Type(() => Number)
  @IsInt()
  CenterID: number;

  @ApiProperty({
    description: 'ID tỉnh/thành',
    example: 1,
  })
  @Type(() => Number)
  @IsInt()
  ProvinceID: number;

  @ApiProperty({
    description: 'ID quận/huyện',
    example: 1,
  })
  @Type(() => Number)
  @IsInt()
  DistrictID: number;

  @ApiProperty({
    description: 'Năm sinh',
    example: 2015,
    required: false,
  })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  YEAR_BIRTH?: number;

  @ApiProperty({
    description: 'Ngày sinh',
    example: '2015-05-20',
    required: false,
  })
  @IsOptional()
  @Type(() => Date)
  DOB?: Date;

  @ApiProperty({
    description: 'Số CMND/CCCD',
    example: '001234567890',
    required: false,
  })
  @IsOptional()
  @IsString()
  @MaxLength(50)
  IdentifyNum?: string;

  @ApiProperty({
    description: 'Email',
    example: 'parent@example.com',
    required: false,
  })
  @IsOptional()
  @IsEmail()
  @MaxLength(100)
  Email?: string;

  @ApiProperty({
    description: 'Số điện thoại',
    example: '0987654321',
    required: false,
  })
  @IsOptional()
  @IsString()
  @MaxLength(50)
  Telephone?: string;

  @ApiProperty({
    description: 'Tên thật của bệnh nhân',
    example: 'Nguyễn Văn A',
    required: false,
  })
  @IsOptional()
  @IsString()
  @MaxLength(100)
  Real_Patient_Name?: string;

  @ApiProperty({
    description: 'Mã bệnh nhân thật',
    example: 'BN001',
    required: false,
  })
  @IsOptional()
  @IsString()
  @MaxLength(50)
  Real_Patient_Code?: string;

  @ApiProperty({
    description: 'Số hộ chiếu',
    example: 'A12345678',
    required: false,
  })
  @IsOptional()
  @IsString()
  @MaxLength(50)
  PassportNo?: string;

  @ApiProperty({
    description: 'ID quốc gia',
    example: 1,
    required: false,
  })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  Country_Id?: number;

  @ApiProperty({
    description: 'Địa chỉ làm việc',
    example: 'Hà Nội',
    required: false,
  })
  @IsOptional()
  @IsString()
  @MaxLength(200)
  DiaChiLamViec?: string;

  @ApiProperty({
    description: 'Cân nặng (kg)',
    example: 25.5,
    required: false,
  })
  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  CanNang?: number;

  @ApiProperty({
    description: 'Chiều cao (cm)',
    example: 120.5,
    required: false,
  })
  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  ChieuCao?: number;

  @ApiProperty({
    description: 'BMI',
    example: 17.5,
    required: false,
  })
  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  BMI?: number;

  @ApiProperty({
    description: 'Chẩn đoán',
    example: 'Rối loạn phổ tự kỷ',
    required: false,
  })
  @IsOptional()
  @IsString()
  @MaxLength(1000)
  Diagnostic?: string;

  @ApiProperty({
    description: 'Chẩn đoán bổ sung',
    example: 'Mức độ nhẹ',
    required: false,
  })
  @IsOptional()
  @IsString()
  @MaxLength(500)
  Diagnostic_Addition?: string;

  @ApiProperty({
    description: 'Ghi chú',
    example: 'Cần theo dõi đặc biệt',
    required: false,
  })
  @IsOptional()
  @IsString()
  @MaxLength(500)
  Comment?: string;

  @ApiProperty({
    description: 'Loại đối tượng',
    example: 1,
    required: false,
  })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  ObjectType?: number;

  @ApiProperty({
    description: 'ID tổ chức',
    example: 1,
    required: false,
  })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  Organization_ID?: number;

  @ApiProperty({
    description: 'ID vị trí',
    example: 1,
    required: false,
  })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  Position_ID?: number;

  @ApiProperty({
    description: 'ID định danh cá nhân',
    example: 1,
    required: false,
  })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  DinhDanhCaNhan_Id?: number;

  @ApiProperty({
    description: 'ID đối tượng gốc',
    example: 1,
    required: false,
  })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  ObjectOriginal_Id?: number;
}
