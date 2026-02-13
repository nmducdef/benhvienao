import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import {
  IsBoolean,
  IsDateString,
  IsEmail,
  IsEnum,
  IsInt,
  IsOptional,
  IsString,
  MaxLength,
  Min,
  MinLength,
  ValidateIf,
} from 'class-validator';
import { PatientType } from '../entities/appointment.entity';

export class CreateAppointmentDto {
  @ApiProperty({
    description: 'ID của slot khám',
    example: 1,
  })
  @Type(() => Number)
  @IsInt({ message: 'slotId phải là số nguyên' })
  @Min(1, { message: 'slotId phải lớn hơn 0' })
  slotId: number;

  @ApiProperty({
    description: 'ID của bệnh nhân (nếu là bệnh nhân cũ)',
    example: 123456789,
    required: false,
  })
  @Type(() => Number)
  @IsOptional()
  @IsInt({ message: 'patientId phải là số nguyên' })
  @Min(1, { message: 'patientId phải lớn hơn 0' })
  patientId?: number;

  @ApiProperty({
    description: 'Họ và tên bệnh nhân (bắt buộc nếu không có patientId)',
    example: 'Nguyễn Văn A',
    required: false,
  })
  @ValidateIf((o) => !o.patientId)
  @IsString({ message: 'fullName phải là chuỗi' })
  @MaxLength(255, { message: 'fullName không được vượt quá 255 ký tự' })
  fullName?: string;

  @ApiProperty({
    description: 'Số điện thoại (bắt buộc nếu không có patientId)',
    example: '0912345678',
    required: false,
  })
  @ValidateIf((o) => !o.patientId)
  @IsString({ message: 'phone phải là chuỗi' })
  @MinLength(10, { message: 'phone phải có ít nhất 10 ký tự' })
  @MaxLength(20, { message: 'phone không được vượt quá 20 ký tự' })
  phone?: string;

  @ApiProperty({
    description: 'Email',
    example: 'nguyenvana@gmail.com',
    required: false,
  })
  @IsOptional()
  @IsEmail({}, { message: 'email không hợp lệ' })
  @MaxLength(100, { message: 'email không được vượt quá 100 ký tự' })
  email?: string;

  @ApiProperty({
    description: 'Ngày sinh (YYYY-MM-DD)',
    example: '1990-01-01',
    required: false,
  })
  @IsOptional()
  @IsDateString({}, { message: 'dateOfBirth phải là ngày hợp lệ (YYYY-MM-DD)' })
  dateOfBirth?: string;

  @ApiProperty({
    description: 'Giới tính (true: Nam, false: Nữ)',
    example: true,
    required: false,
  })
  @IsOptional()
  @Type(() => Boolean)
  @IsBoolean({ message: 'gender phải là boolean' })
  gender?: boolean;

  @ApiProperty({
    description: 'Địa chỉ',
    example: 'Số 1, Đường ABC, Quận 1, TP.HCM',
    required: false,
  })
  @IsOptional()
  @IsString({ message: 'address phải là chuỗi' })
  @MaxLength(255, { message: 'address không được vượt quá 255 ký tự' })
  address?: string;

  @ApiProperty({
    description: 'Số CMND/CCCD',
    example: '001234567890',
    required: false,
  })
  @IsOptional()
  @IsString({ message: 'identityCard phải là chuỗi' })
  @MaxLength(50, { message: 'identityCard không được vượt quá 50 ký tự' })
  identityCard?: string;

  @ApiProperty({
    description: 'Lý do khám',
    example: 'Đau đầu, chóng mặt',
    required: false,
  })
  @IsOptional()
  @IsString({ message: 'reason phải là chuỗi' })
  reason?: string;

  @ApiProperty({
    description: 'Triệu chứng',
    example: 'Đau đầu từ 3 ngày nay, kèm theo buồn nôn',
    required: false,
  })
  @IsOptional()
  @IsString({ message: 'symptoms phải là chuỗi' })
  symptoms?: string;

  @ApiProperty({
    description: 'Ghi chú thêm',
    example: 'Cần khám gấp',
    required: false,
  })
  @IsOptional()
  @IsString({ message: 'notes phải là chuỗi' })
  notes?: string;

  @ApiProperty({
    description: 'Loại bệnh nhân',
    enum: PatientType,
    example: PatientType.NEW,
    required: false,
  })
  @IsOptional()
  @IsEnum(PatientType, { message: 'patientType phải là EXISTING hoặc NEW' })
  patientType?: PatientType;
}
