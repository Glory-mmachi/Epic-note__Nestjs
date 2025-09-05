import { ApiProperty } from '@nestjs/swagger';
import { IsNumberString, IsOptional, IsString } from 'class-validator';

export class NoteQueryDto {
  @ApiProperty({
    description: 'Serch term for title and content',
    required: false,
    example: 'Meeting',
  })
  @IsOptional()
  @IsString()
  search?: string;

  @ApiProperty({
    description: 'Page number for pagination',
    required: false,
    example: '1',
  })
  @IsOptional()
  @IsNumberString()
  page?: string;

  @ApiProperty({
    description: 'Numbe r of items per page',
    required: false,
    example: '10',
  })
  @IsOptional()
  @IsString()
  limit?: string;
}
