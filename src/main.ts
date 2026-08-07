import { createApp } from './app.module';

function bootstrap() {
  const app = createApp();
  const port = process.env.PORT ?? 3000;
  app.listen(port);
}
bootstrap();
