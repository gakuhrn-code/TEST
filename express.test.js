const request = require('supertest');

// Import the server app from express-server.js
const app = require('./express-server');

describe('Express API', () => {
  test('GET /api/health returns status ok', async () => {
    const res = await request(app).get('/api/health');
    expect(res.statusCode).toBe(200);
    expect(res.body).toEqual({ status: 'ok' });
  });

  test('GET /api/greet/:name returns greeting', async () => {
    const res = await request(app).get('/api/greet/Alice');
    expect(res.statusCode).toBe(200);
    expect(res.body).toEqual({ message: 'Hello, Alice!' });
  });
});
