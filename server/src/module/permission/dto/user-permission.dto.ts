import { Type } from 'class-transformer';
import { IsInt } from 'class-validator';

export class GetUserPermissionsDto {
  @Type(() => Number)
  @IsInt()
  userId: number;
}
