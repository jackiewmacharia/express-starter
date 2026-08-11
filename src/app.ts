import express, { type Express } from 'express';
import { createAppRouter } from './app.routes';
import { AppService } from './app.service';
import { errorHandler, notFoundHandler } from './common/middleware/error-handler';

export function createApp(): Express {
  const app = express();
  const appService = new AppService();

  app.use(createAppRouter(appService));

  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
}
