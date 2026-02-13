import { IsDateString, IsEnum, IsInt, IsString } from 'class-validator';
import { Type } from 'class-transformer';

export enum WorkShiftEnum {
  MORNING = 'MORNING',
  AFTERNOON = 'AFTERNOON',
  EVENING = 'EVENING',
  NIGHT = 'NIGHT',
}

export class CreateDoctorWorkingTimeDto {
  @Type(() => Number)
  @IsInt()
  doctorId: number;

  @IsDateString()
  workDate: string;

  @IsEnum(WorkShiftEnum)
  workShift: WorkShiftEnum;

  @IsString()
  startTime: string;

  @IsString()
  endTime: string;
}
