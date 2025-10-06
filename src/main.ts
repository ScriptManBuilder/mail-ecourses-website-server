import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  
  // Получаем разрешенные origins из переменных окружения
  const allowedOrigins = process.env.ALLOWED_ORIGINS 
    ? process.env.ALLOWED_ORIGINS.split(',')
    : [ 
        'https://mail-learn-ecourses-server.onrender.com',
        'https://mail-learn-ecourses.com',
        'https://www.mail-learn-ecourses.com',
        'http://mail-learn-ecourses.com',
        'http://www.mail-learn-ecourses.com',
        'https://api.mail-learn-ecourses.com',
        'https://mail-learn.com',
        'https://www.mail-learn.com',
        'http://mail-learn.com',
        'http://www.mail-learn.com',
        'https://api.mail-learn.com',
        'http://localhost:3000',
        'http://localhost:3001',
        'http://localhost:4010',
        'https://mail-learn-ecourses.vercel.app',
        'https://mail-learn-ecourses.netlify.app',
        'https://mail-learn-ecourses.onrender.com',
        'https://mail-learn.vercel.app',
        'https://mail-learn.netlify.app',
        'https://mail-learn.onrender.com',
      ]; // fallback для разработки

  // Настройка CORS
  app.enableCors({
    origin: allowedOrigins,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: [
      'Content-Type', 
      'Authorization', 
      'X-Requested-With',
      'Accept',
      'Origin'
    ],
    credentials: true,
  });
  
  const port = process.env.PORT || 4010;
  await app.listen(port);
  
  console.log(`🚀 Mail Learning eCourses Backend запущен на порту ${port}`);
  console.log(`🌐 CORS разрешен для: ${allowedOrigins.join(', ')}`);
  console.log(`📊 База данных: PostgreSQL`);
}
bootstrap();
