import { Type } from 'class-transformer';
import { IsNumber } from 'class-validator';

export class DeleteFileDto {
  @IsNumber()
  @Type(() => Number)
  Document_ID: number;
}
