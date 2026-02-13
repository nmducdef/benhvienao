import { IsDateString, IsInt } from 'class-validator';
import { Type } from 'class-transformer';

export class GetAppointmentSlotsDto {
  @Type(() => Number)
  @IsInt()
  doctorId: number;

  @IsDateString()
  workDate: string;
}
