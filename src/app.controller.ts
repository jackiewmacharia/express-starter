import { AppService, type HealthResponse, type HelloResponse } from './app.service';

export class AppController {
  constructor(private readonly appService: AppService) {}

  getHello(): HelloResponse {
    return this.appService.getHello();
  }

  getHealth(): HealthResponse {
    return this.appService.getHealth();
  }
}
