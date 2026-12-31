import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.useGlobalPipes(new ValidationPipe({ whitelist: true}));

  // Autoriza o frontend (Next, na porta 3000) a chamar esta API
  app.enableCors({ origin: 'http://localhost:3000' })

  await app.listen(process.env.PORT ?? 3001);
}
bootstrap();
