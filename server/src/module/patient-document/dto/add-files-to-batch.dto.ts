import { Type } from 'class-transformer';
import { IsArray, IsNotEmpty, IsOptional, IsString, ValidateNested } from 'class-validator';

export class FileMetadataDto {
  @IsNotEmpty()
  @IsString()
  DocumentType: string;

  @IsOptional()
  @IsString()
  Title?: string;

  @IsOptional()
  @IsString()
  Description?: string;
}

export class AddFilesToBatchDto {
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => FileMetadataDto)
  FilesMetadata: FileMetadataDto[];
}
