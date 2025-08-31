import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { Prisma } from '@prisma/client';

@Injectable()
export class NotesRepository {
  constructor(private readonly prisma: PrismaService) {}

  create(data: Prisma.NoteCreateInput) {
    return this.prisma.note.create({ data });
  }

  findMany(params: {
    archived?: boolean;
  }) {
    const { archived } = params;
    const where: Prisma.NoteWhereInput = {
      ...(archived !== undefined ? { archived } : {})
    };
    return this.prisma.note.findMany({
      where,
      orderBy: { updatedAt: 'desc' }
    });
  }

  findById(id: number) {
    return this.prisma.note.findUnique({
      where: { id }
    });
  }

  update(id: number, data: Prisma.NoteUpdateInput) {
    return this.prisma.note.update({
      where: { id },
      data
    });
  }

  delete(id: number) {
    return this.prisma.note.delete({ where: { id } });
  }

  archive(id: number) {
    return this.update(id, { archived: true });
  }
  unarchive(id: number) {
    return this.update(id, { archived: false });
  }
}
