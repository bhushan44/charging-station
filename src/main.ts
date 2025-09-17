import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { ConfigService } from '@nestjs/config';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const configService = app.get(ConfigService);
  const port = configService.get<number>('PORT') || 3000; // TODO: Remove this default

  // Enable CORS globally
  app.enableCors();

  app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true }));

  // Swagger config
  const config = new DocumentBuilder()
    .setTitle('Pathfinder API Documentation')
    .setDescription('API documentation for Pathfinder application')
    .setVersion('1.0')
    .addBearerAuth()
    .addSecurityRequirements('bearer') // Append Authorization header to all endpoints by default if user given bearer token (another way to do it at each controller level by adding a decorator @ApiBearerAuth())
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, document);

  await app.listen(port);
}
bootstrap();
