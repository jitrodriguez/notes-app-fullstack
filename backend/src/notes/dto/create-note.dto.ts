import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString } from 'class-validator';

export class CreateNoteDto {
  @IsString()
  @IsNotEmpty()
  @ApiProperty({
    description: 'The title of the note',
    example: 'Meeting notes',
  })
  title!: string;

  @IsString()
  @IsNotEmpty()
  @ApiProperty({
    description: 'The content of the note',
    example: 'Discuss project timeline and deliverables.',
  })
  content!: string;
}