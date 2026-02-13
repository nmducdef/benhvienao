import { IsDateString, IsOptional, IsString } from 'class-validator';

export class UpdateBatchDto {
  @IsOptional()
  @IsString()
  Title?: string;

  @IsOptional()
  @IsString()
  Description?: string;

  @IsOptional()
  @IsDateString()
  VisitDate?: string | null;
}
