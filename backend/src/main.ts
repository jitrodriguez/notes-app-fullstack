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

  const origins = process.env.CORS_ORIGIN?.split(',').map(o => o.trim());

  app.enableCors({
    origin: (origin, cb) => {
    if (!origin) return cb(null, true);
    if (origins?.includes(origin)) return cb(null, true);
    return cb(new Error(`CORS blocked for origin: ${origin}`), false);
  },
    credentials: true,
    methods: ['GET','POST','PATCH','DELETE'],
    allowedHeaders: ['Content-Type','Authorization'],
    maxAge: 600,
  });

  app.use(json({ limit: '200kb' }));
  app.use(urlencoded({ limit: '200kb', extended: true }));

  await app.listen(process.env.PORT ?? 4000);
  logger.log(`Application listening on port ${process.env.PORT ?? 4000}`);
}
bootstrap();