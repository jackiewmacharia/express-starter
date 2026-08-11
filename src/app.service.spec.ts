import { AppService } from './app.service';

describe('AppService', () => {
  const appService = new AppService();

  describe('getHello', () => {
    it('returns the hello message', () => {
      expect(appService.getHello()).toEqual({ message: 'Hello, World!' });
    });
  });

  describe('getHealth', () => {
    it('returns status ok with an uptime and timestamp', () => {
      const health = appService.getHealth();
      expect(health.status).toBe('ok');
      expect(typeof health.uptime).toBe('number');
      expect(typeof health.timestamp).toBe('string');
    });
  });
});
