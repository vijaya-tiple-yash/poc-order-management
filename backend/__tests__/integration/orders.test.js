const request = require('supertest');
const app = require('../../src/app');
const { carts, orders } = require('../../src/store');
const cartService = require('../../src/services/cartService');

beforeEach(() => {
  carts.clear();
  orders.length = 0;
});

describe('Order Routes — Integration', () => {
  test('POST /api/v1/orders creates order from cart', async () => {
    await request(app)
      .post('/api/v1/cart/sess1/items')
      .send({ productId: 'p1', name: 'Widget', price: 100, quantity: 2 });

    const res = await request(app)
      .post('/api/v1/orders')
      .send({ sessionId: 'sess1', userId: 'user1' });

    expect(res.status).toBe(201);
    expect(res.body.orderId).toBeDefined();
    expect(res.body.total).toBe(200);
  });

  test('POST /api/v1/orders returns 422 for empty cart', async () => {
    const res = await request(app)
      .post('/api/v1/orders')
      .send({ sessionId: 'empty', userId: 'user1' });
    expect(res.status).toBe(422);
    expect(res.body.message).toBe('Cart is empty');
  });

  test('GET /api/v1/orders/:orderId returns order', async () => {
    cartService.addItem('sess1', { productId: 'p1', name: 'Widget', price: 100, quantity: 1 });
    const createRes = await request(app)
      .post('/api/v1/orders')
      .send({ sessionId: 'sess1', userId: 'user1' });

    const res = await request(app).get(`/api/v1/orders/${createRes.body.orderId}`);
    expect(res.status).toBe(200);
    expect(res.body.orderId).toBe(createRes.body.orderId);
  });

  test('GET /api/v1/orders/:orderId returns 404 for unknown id', async () => {
    const res = await request(app).get('/api/v1/orders/nonexistent');
    expect(res.status).toBe(404);
  });
});
