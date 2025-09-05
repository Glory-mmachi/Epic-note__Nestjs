import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import { NotesService } from './notes.service';
import {
  ApiOperation,
  ApiResponse,
  ApiUnauthorizedResponse,
} from '@nestjs/swagger';
import { NoteResponseDto } from './dto/nore-response.dto';
import { CreateNoteDto } from './dto/create-note.dto';
import { CurrentUserId } from 'src/auth/decorators/current-user.decorator';
import { NoteQueryDto } from './dto/notes-query.dto';
import { UpdateNoteDto } from './dto/update-note.dto';
import { SessionAuthGaurd } from 'src/auth/guards/session-auth.gaurd';

@UseGuards(SessionAuthGaurd)
@Controller('notes')
export class NotesController {
  constructor(private readonly noteService: NotesService) {}

  @ApiOperation({
    summary: 'Creat a new note',
  })
  @ApiResponse({
    status: 201,
    description: 'The note has been successfully created',
    type: NoteResponseDto,
  })
  @ApiUnauthorizedResponse({ description: 'Unauthorized' })
  @Post()
  async create(
    @CurrentUserId() userId: string,
    @Body() createNoteDto: CreateNoteDto,
  ) {
    return this.noteService.create(userId, createNoteDto);
  }

  @Get()
  async findAll(@Query() noteQueryDto: NoteQueryDto) {
    return this.noteService.findAll(noteQueryDto);
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    return this.noteService.findOne(id);
  }

  @Patch(':id')
  async update(
    @CurrentUserId() userId: string,
    @Param('id') id: string,
    @Body() updateNoteDto: UpdateNoteDto,
  ) {
    return this.noteService.update(userId, id, updateNoteDto);
  }
  @Delete(':id')
  async delete(@CurrentUserId() userId: string, @Param('id') id: string) {
    return this.noteService.delete(userId, id);
  }
}
