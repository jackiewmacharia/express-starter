import request from 'supertest';
import { createApp } from '../src/app.module';

describe('App (e2e)', () => {
  const app = createApp();

  it('/ (GET)', () => {
    return request(app).get('/').expect(200).expect({ message: 'Hello, World!' });
  });

  it('/health (GET)', async () => {
    const res = await request(app).get('/health').expect(200);
    expect(res.body.status).toBe('ok');
    expect(typeof res.body.uptime).toBe('number');
    expect(typeof res.body.timestamp).toBe('string');
  });

  it('/unknown (GET) returns a consistent 404 error envelope', async () => {
    const res = await request(app).get('/unknown').expect(404);
    expect(res.body).toMatchObject({
      statusCode: 404,
      path: '/unknown',
    });
    expect(typeof res.body.timestamp).toBe('string');
  });
});
