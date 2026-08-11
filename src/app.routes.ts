import { Router } from 'express';
import type { AppService } from './app.service';

export function createAppRouter(appService: AppService): Router {
  const router = Router();

  router.get('/', (_req, res) => {
    res.json(appService.getHello());
  });

  router.get('/health', (_req, res) => {
    res.json(appService.getHealth());
  });

  return router;
}
