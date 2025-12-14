import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  try {
    const app = await NestFactory.create(AppModule);
    const PORT = process.env.PORT || 5000;

    app.enableCors({
      origin: 'http://localhost:3000',
      credentials: true,
    });

    await app.listen(PORT, () => {
      console.log(`Server is running on ${PORT}`);
    });
  } catch (error) {
    console.log('Failed to connect to the server', error);
  }
}

bootstrap();
