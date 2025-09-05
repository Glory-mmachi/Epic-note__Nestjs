import { IsNotEmpty, IsString, MaxLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateNoteDto {
  @ApiProperty({
    description: 'Note Title',
    example: 'My important note',
    maxLength: 255,
  })
  @IsString()
  @IsNotEmpty({ message: 'Tile is required' })
  @MaxLength(255, { message: 'Title is to long' })
  title: string;

  @ApiProperty({
    description: 'Note Content',
    example: 'This is the note content',
  })
  @IsString()
  @IsNotEmpty({ message: 'Content is required' })
  content: string;
}
