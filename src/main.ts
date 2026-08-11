import { createApp } from './app';

function bootstrap() {
  const app = createApp();
  const port = process.env.PORT ?? 3000;
  app.listen(port);
}
bootstrap();
