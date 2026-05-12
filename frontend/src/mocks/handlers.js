import { http, HttpResponse } from 'msw';

const BASE = 'http://localhost:3000/api/v1';

export const handlers = [
  http.get(`${BASE}/cart/:sessionId`, () =>
    HttpResponse.json({ sessionId: 's1', items: [], subtotal: 0, discount: 0, total: 0 })
  ),
  http.post(`${BASE}/cart/:sessionId/items`, () =>
    HttpResponse.json(
      { sessionId: 's1', items: [{ itemId: 'i1', productId: 'p1', name: 'Widget', price: 100, quantity: 2 }], subtotal: 200, discount: 0, total: 200 },
      { status: 201 }
    )
  ),
  http.put(`${BASE}/cart/:sessionId/items/:itemId`, () =>
    HttpResponse.json({ sessionId: 's1', items: [{ itemId: 'i1', productId: 'p1', name: 'Widget', price: 100, quantity: 3 }], subtotal: 300, discount: 0, total: 300 })
  ),
  http.delete(`${BASE}/cart/:sessionId/items/:itemId`, () =>
    HttpResponse.json({ sessionId: 's1', items: [], subtotal: 0, discount: 0, total: 0 })
  ),
  http.post(`${BASE}/cart/:sessionId/coupon`, () =>
    HttpResponse.json({ sessionId: 's1', items: [], subtotal: 200, discount: 50, total: 150 })
  ),
  http.post(`${BASE}/orders`, () =>
    HttpResponse.json({ orderId: 'ord-123', items: [], total: 200 }, { status: 201 })
  ),
];
