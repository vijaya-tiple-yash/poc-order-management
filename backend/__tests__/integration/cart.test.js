const request = require('supertest');
const app = require('../../src/app');
const { carts } = require('../../src/store');

beforeEach(() => carts.clear());

describe('Cart Routes — Integration', () => {
  test('GET /api/v1/cart/:sessionId returns empty cart', async () => {
    const res = await request(app).get('/api/v1/cart/sess1');
    expect(res.status).toBe(200);
    expect(res.body.items).toHaveLength(0);
    expect(res.body.subtotal).toBe(0);
  });

  test('POST /api/v1/cart/:sessionId/items adds item and returns 201', async () => {
    const res = await request(app)
      .post('/api/v1/cart/sess1/items')
      .send({ productId: 'p1', name: 'Widget', price: 100, quantity: 2 });
    expect(res.status).toBe(201);
    expect(res.body.items).toHaveLength(1);
    expect(res.body.subtotal).toBe(200);
  });

  test('POST /api/v1/cart/:sessionId/items returns 400 for qty > 10', async () => {
    const res = await request(app)
      .post('/api/v1/cart/sess1/items')
      .send({ productId: 'p1', name: 'Widget', price: 100, quantity: 11 });
    expect(res.status).toBe(400);
  });

  test('PUT updates item quantity', async () => {
    const addRes = await request(app)
      .post('/api/v1/cart/sess1/items')
      .send({ productId: 'p1', name: 'Widget', price: 50, quantity: 1 });
    const itemId = addRes.body.items[0].itemId;

    const res = await request(app)
      .put(`/api/v1/cart/sess1/items/${itemId}`)
      .send({ quantity: 3 });
    expect(res.status).toBe(200);
    expect(res.body.items[0].quantity).toBe(3);
  });

  test('DELETE removes item', async () => {
    const addRes = await request(app)
      .post('/api/v1/cart/sess1/items')
      .send({ productId: 'p1', name: 'Widget', price: 50, quantity: 1 });
    const itemId = addRes.body.items[0].itemId;

    const res = await request(app).delete(`/api/v1/cart/sess1/items/${itemId}`);
    expect(res.status).toBe(200);
    expect(res.body.items).toHaveLength(0);
  });

  test('POST /coupon applies discount', async () => {
    await request(app)
      .post('/api/v1/cart/sess1/items')
      .send({ productId: 'p1', name: 'Widget', price: 200, quantity: 1 });
    const res = await request(app)
      .post('/api/v1/cart/sess1/coupon')
      .send({ code: 'SAVE50' });
    expect(res.status).toBe(200);
    expect(res.body.discount).toBe(50);
    expect(res.body.total).toBe(150);
  });
});
