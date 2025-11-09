import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  try {
    const app = await NestFactory.create(AppModule);
    const PORT = process.env.PORT || 5000;
    await app.listen(PORT, () => {
      console.log(`Server is running on ${PORT}`);
    });
    app.enableCors();
  } catch (error) {
    console.log('Failed to connect to the server', error);
  }
}

bootstrap();
