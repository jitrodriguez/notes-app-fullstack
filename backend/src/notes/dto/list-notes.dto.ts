import { ApiProperty } from '@nestjs/swagger';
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
  @ApiProperty({
    description: 'Filter notes by archived status',
    example: false,
    required: false,
  })
  archived?: boolean;

  @IsOptional()
  @IsString()
  @ApiProperty({
    description: 'Filter notes by associated category IDs (comma-separated)',
    example: 'cat123,cat456',
    required: false,
  })
  categoryIds?: string;
}