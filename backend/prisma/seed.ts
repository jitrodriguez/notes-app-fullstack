import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

async function main() {

  const n1 = await prisma.note.create({
    data: { title: 'Bienvenida', content: 'Esta es tu primera nota', archived: false },
  });
  const n2 = await prisma.note.create({
    data: { title: 'Archivada', content: 'Ejemplo archivado', archived: true },
  });

}
main().finally(() => prisma.$disconnect());
