import { Transform } from 'class-transformer';
import { IsBoolean, IsOptional, IsString } from 'class-validator';

export class ListNotesDto {
  @IsOptional()
  @Transform(({ value }) => {
    if (value === 'true') return true;
    if (value === 'false') return false;
    return undefined;
  })

  @IsBoolean()
  archived?: boolean;

  @IsOptional()
  @IsString()
  categoryIds?: string;
}