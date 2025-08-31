import { PrismaClient } from '@prisma/client';

export async function seed(prisma: PrismaClient) {
  // Crea un registro base para pruebas
  await prisma.note.create({
    data: { title: 'Seed', content: 'Note' },
  });
}
