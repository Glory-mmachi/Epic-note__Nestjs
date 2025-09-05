import {
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateNoteDto } from './dto/create-note.dto';
import { NoteResponseDto } from './dto/nore-response.dto';
import { NoteQueryDto } from './dto/notes-query.dto';
import { UpdateNoteDto } from './dto/update-note.dto';

@Injectable()
export class NotesService {
  constructor(private prisma: PrismaService) {}

  async create(userId: string, createNoteDto: CreateNoteDto) {
    if (!userId) {
      throw new ForbiddenException(
        'You do not have permission to create a note',
      );
    }
    const note = await this.prisma.note.create({
      data: {
        ...createNoteDto,
        user: { connect: { id: userId } },
      },
    });
    return new NoteResponseDto(note);
  }

  async findAll(noteQueryDto: NoteQueryDto) {
    const limit = Number(noteQueryDto?.limit ?? 10);
    const page = Number(noteQueryDto?.page ?? 1);

    function buildPaginationArg() {
      const take = limit;
      const skip = (page - 1) * take;
      return { take, skip };
    }

    const where = {
      ...(noteQueryDto?.search && {
        OR: [
          { title: { contains: noteQueryDto.search } },
          { content: { contains: noteQueryDto.search } },
        ],
      }),
    };

    const [notes, total] = await Promise.all([
      this.prisma.note.findMany({
        ...buildPaginationArg(),
        where,
        orderBy: { createdAt: 'desc' },
      }),
      this.prisma.note.count({ where }),
    ]);
    const totalPages = Math.ceil(total / limit);
    return {
      data: notes.map((note) => new NoteResponseDto(note)),
      pagination: {
        total,
        totalPages,
        currentPage: Number(noteQueryDto.page ?? 1),
        pageSize: limit,
        hasNext: page < totalPages,
        hasPrevious: page > 1,
      },
    };
  }

  async findOne(id: string) {
    const note = await this.prisma.note.findUnique({ where: { id } });
    if (!note) {
      throw new NotFoundException('Note not found');
    }
    return new NoteResponseDto(note);
  }

  async update(userId: string, id: string, updateDto: UpdateNoteDto) {
    if (!userId) {
      throw new ForbiddenException(
        'You do not have permission to update this note',
      );
    }
    const note = await this.prisma.note.findUnique({
      where: { id, userId },
    });
    if (!note) {
      throw new NotFoundException('Note not found');
    }
    const updatedNote = await this.prisma.note.update({
      where: { id },
      data: updateDto,
    });

    return new NoteResponseDto(updatedNote);
  }

  async delete(userId: string, id: string) {
    if (!userId) {
      throw new ForbiddenException(
        'You do not have permission to delete this note',
      );
    }
    const note = await this.prisma.note.findUnique({
      where: { id, userId },
    });
    if (!note) {
      throw new NotFoundException('Note not found');
    }
    await this.prisma.note.delete({
      where: { id },
    });

    return { message: 'Note dleted successfully' };
  }
}
