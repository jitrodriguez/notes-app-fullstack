import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { Logger, ValidationPipe } from '@nestjs/common';
import { json, urlencoded } from 'express';

async function bootstrap() {
  const logger = new Logger('Bootstrap');
  const app = await NestFactory.create(AppModule);
  app.useGlobalPipes(new ValidationPipe({
    transform: true,
    whitelist: true,
    forbidNonWhitelisted: true,
  }));
  app.setGlobalPrefix('api');
  app.enableCors({
    origin: process.env.CORS_ORIGIN ?? 'http://localhost:5173',
    credentials: true,
    methods: ['GET','POST','PATCH','DELETE'],
    allowedHeaders: ['Content-Type','Authorization','X-API-Key'],
    maxAge: 600,
  });

  app.use(json({ limit: '200kb' }));
  app.use(urlencoded({ limit: '200kb', extended: true }));

  await app.listen(process.env.PORT ?? 4000);
  logger.log(`Application listening on port ${process.env.PORT ?? 4000}`);
}
bootstrap();