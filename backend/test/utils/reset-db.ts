import { PrismaClient } from '@prisma/client';

export async function resetDb(prisma: PrismaClient) {
  // Evita truncar _prisma_migrations
  const tables: { tablename: string }[] = await prisma.$queryRawUnsafe(`
    SELECT tablename
    FROM pg_tables
    WHERE schemaname = 'public'
      AND tablename <> '_prisma_migrations';
  `);

  if (tables.length) {
    const names = tables.map(t => `"${t.tablename}"`).join(', ');
    await prisma.$executeRawUnsafe(`TRUNCATE TABLE ${names} RESTART IDENTITY CASCADE;`);
  }
}
