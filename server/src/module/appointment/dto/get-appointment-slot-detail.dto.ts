import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsInt, Min } from 'class-validator';

export class GetAppointmentSlotDetailDto {
  @ApiProperty({
    description: 'ID của slot khám',
    example: 1,
  })
  @Type(() => Number)
  @IsInt({ message: 'slotId phải là số nguyên' })
  @Min(1, { message: 'slotId phải lớn hơn 0' })
  slotId: number;
}
