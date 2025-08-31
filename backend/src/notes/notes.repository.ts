import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { Prisma } from '@prisma/client';

@Injectable()
export class NotesRepository {
  constructor(private readonly prisma: PrismaService) { }

  create(data: Prisma.NoteCreateInput) {
    return this.prisma.note.create({
      data,
      include: { categories: { include: { category: true } } },
    });
  }

  findMany(params: { archived?: boolean; categoryIds?: number[] }) {
    const { archived, categoryIds } = params;
    const where: Prisma.NoteWhereInput = {
      ...(archived !== undefined ? { archived } : {}),
      ...(categoryIds && categoryIds.length
        ? { categories: { some: { categoryId: { in: categoryIds } } } }
        : {}),
    };

    return this.prisma.note.findMany({
      where,
      orderBy: { updatedAt: 'desc' },
      include: { categories: { include: { category: true } } },
    });
  }

  findById(id: number) {
    return this.prisma.note.findUnique({
      where: { id },
      include: { categories: { include: { category: true } } },
    });
  }

  update(id: number, data: Prisma.NoteUpdateInput) {
    return this.prisma.note.update({
      where: { id },
      data,
      include: { categories: { include: { category: true } } },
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
  listCategories() {
    return this.prisma.category.findMany({ orderBy: { name: 'asc' } });
  }
  createCategory(name: string) {
    return this.prisma.category.create({ data: { name } });
  }

  addCategories(noteId: number, categoryIds: number[]) {
    return this.prisma.note.update({
      where: { id: noteId },
      data: {
        categories: {
          createMany: {
            skipDuplicates: true,
            data: categoryIds.map((categoryId) => ({ categoryId })),
          },
        },
      },
      include: { categories: { include: { category: true } } },
    });
  }

  removeCategory(noteId: number, categoryId: number) {
    return this.prisma.note.update({
      where: { id: noteId },
      data: {
        categories: {
          delete: {
            noteId_categoryId: { noteId, categoryId },
          },
        },
      },
      include: { categories: { include: { category: true } } },
    });
  }
}
