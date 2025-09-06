import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  
  await app.listen(3000);
  console.log('Consumer service is running on http://localhost:3000');
  console.log('To get filtered users, visit: http://localhost:3000/users');
}

bootstrap(); 