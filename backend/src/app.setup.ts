import { ValidationPipe } from '@nestjs/common';
import type { NestExpressApplication } from '@nestjs/platform-express';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { isProduction } from './config';

const DEV_ORIGINS = ['http://localhost:5173', 'http://127.0.0.1:5173'];

/** Shared by the server and the integration tests, so that both behave the same. */
export function configureApp(app: NestExpressApplication) {
  app.disable('x-powered-by');
  // Number of proxies in front of the API: the rate limits need the real client address.
  app.set('trust proxy', Number(process.env.TRUST_PROXY_HOPS ?? 0));
  app.useBodyParser('json', { limit: '64kb' });
  app.useGlobalPipes(
    new ValidationPipe({
      transform: true,
      whitelist: true,
      forbidNonWhitelisted: true,
    }),
  );

  // In production the app and the API share one origin: no CORS, no public API docs.
  if (isProduction()) return;

  app.enableCors({ origin: DEV_ORIGINS });
  const config = new DocumentBuilder()
    .setTitle('Qika API')
    .setDescription('Chinese vocabulary revision API')
    .setVersion('1.0.0')
    .addBearerAuth()
    .build();
  SwaggerModule.setup('docs', app, SwaggerModule.createDocument(app, config));
}
