import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.setGlobalPrefix('api');

  // CORS 설정
  app.enableCors({
    origin: 'http://localhost:3000',
    credentials: true, // 쿠키/인증정보 보내려면 true
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  });

  await app.listen(process.env.PORT ?? 4000);

  console.log('Nest server running on http://localhost:4000');
}
bootstrap();
