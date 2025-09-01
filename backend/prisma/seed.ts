import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

async function main() {

  const n1 = await prisma.note.create({
    data: { title: 'Welcome', content: 'This is your first note', archived: false },
  });
  const n2 = await prisma.note.create({
    data: { title: 'Archived', content: 'Archived example', archived: true },
  });

}
main().finally(() => prisma.$disconnect());
