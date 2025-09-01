
import { Module } from '@nestjs/common';
import { ThrottlerModule } from '@nestjs/throttler';
import { PrismaModule } from './prisma/prisma.module';
import { NotesModule } from './notes/notes.module';
import { HealthController } from './app.controller';

@Module({
  controllers: [HealthController],
  imports: [
    ThrottlerModule.forRoot({
      throttlers:[{
        ttl: 60,
        limit: 100
      }]
    }),
    PrismaModule, NotesModule],
})
export class AppModule {}