const orderService = require('../../src/services/orderService');
const cartService = require('../../src/services/cartService');
const { carts, orders } = require('../../src/store');

beforeEach(() => { carts.clear(); orders.length = 0; });

// BR-02: Cart must be non-empty to place order
describe('BR-02 — non-empty cart required', () => {
  test('creates order when cart has items', () => {
    cartService.addItem('s1', { productId: 'p1', name: 'Widget', price: 100, quantity: 2 });
    const order = orderService.createOrder('s1', 'user1');
    expect(order.orderId).toBeDefined();
    expect(order.total).toBe(200);
  });

  test('throws 422 when cart is empty', () => {
    expect(() => orderService.createOrder('empty-session', 'user1'))
      .toThrow(expect.objectContaining({ status: 422, message: 'Cart is empty' }));
  });
});

// BR-05: Order captures product price snapshot at placement time
describe('BR-05 — price snapshot', () => {
  test('order stores the price at time of placement', () => {
    cartService.addItem('s1', { productId: 'p1', name: 'Widget', price: 100, quantity: 1 });
    const order = orderService.createOrder('s1', 'user1');
    expect(order.items[0].price).toBe(100);
  });

  test('order price is unchanged after a new cart uses a different price', () => {
    cartService.addItem('s1', { productId: 'p1', name: 'Widget', price: 100, quantity: 1 });
    const order = orderService.createOrder('s1', 'user1');
    cartService.addItem('s1', { productId: 'p1', name: 'Widget', price: 999, quantity: 1 });
    expect(order.items[0].price).toBe(100);
  });
});
