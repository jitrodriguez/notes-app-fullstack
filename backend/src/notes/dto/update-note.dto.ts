import { ApiProperty } from '@nestjs/swagger';
import { IsOptional, IsString } from 'class-validator';

export class UpdateNoteDto {
  @IsString() @IsOptional()
  @ApiProperty({
    description: 'The title of the note',
    example: 'Updated meeting notes',
    required: false,
  })
  title?: string;

  @IsString() @IsOptional()
  @ApiProperty({
    description: 'The content of the note',
    example: 'Updated content discussing project timeline and deliverables.',
    required: false,
  })
  content?: string;
}