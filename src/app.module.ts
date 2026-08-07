import express, { type Express } from 'express';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { allExceptionsFilter, notFoundHandler } from './common/filters/all-exceptions.filter';

export function createApp(): Express {
  const app = express();

  const appService = new AppService();
  const appController = new AppController(appService);

  app.get('/', (_req, res) => {
    res.json(appController.getHello());
  });

  app.get('/health', (_req, res) => {
    res.json(appController.getHealth());
  });

  app.use(notFoundHandler);
  app.use(allExceptionsFilter);

  return app;
}
