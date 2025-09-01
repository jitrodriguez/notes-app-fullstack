import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { Logger, ValidationPipe } from '@nestjs/common';
import { json, urlencoded } from 'express';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  // Init app
  const app = await NestFactory.create(AppModule);
  const logger = new Logger('Bootstrap');

  // Config for valitation on requests
  app.useGlobalPipes(
    new ValidationPipe({
      transform: true,
      whitelist: true,
      forbidNonWhitelisted: true,
    }),
  );

  // Limit request size
  app.use(json({ limit: '200kb' }));
  app.use(urlencoded({ limit: '200kb', extended: true }));

  // CORS configuration
  const origins = process.env.CORS_ORIGIN?.split(',').map((o) => o.trim());
  app.enableCors({
    origin: (origin, cb) => {
      if (!origin) return cb(null, true);
      if (origins?.includes(origin)) return cb(null, true);
      return cb(new Error(`CORS blocked for origin: ${origin}`), false);
    },
    credentials: true,
    methods: ['GET', 'POST', 'PATCH', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    maxAge: 600,
  });

  // Global prefix
  app.setGlobalPrefix('api');

  // Swagger and docs config
  const swaggerConfig = new DocumentBuilder()
    .setTitle('Notes API')
    .setDescription('This is a simple notes API')
    .setVersion('1.0')
    .setContact(
      'Juan Rodriguez',
      'https://juanrodriguez.netlify.app/',
      'jitrodriguez@hotmail.com',
    )
    .setExternalDoc('Postman Collection', '/docs-json')
    .addServer(`http://localhost:${process.env.PORT ?? 4000}`)
    .build();

  const document = SwaggerModule.createDocument(app, swaggerConfig);
  SwaggerModule.setup('docs', app, document);

  // Init server
  const port = process.env.PORT ?? 4000;
  await app.listen(port);
  logger.log(`Application listening on port ${port}`);
}

bootstrap();