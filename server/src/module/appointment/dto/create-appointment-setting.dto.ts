import { IsInt, Min } from 'class-validator';

export class CreateAppointmentSettingDto {
  @IsInt()
  @Min(1)
  slotDuration: number;
}
