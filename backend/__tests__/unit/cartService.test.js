const cartService = require('../../src/services/cartService');
const { carts } = require('../../src/store');

beforeEach(() => carts.clear());

// BR-01: Max 10 units per cart line item
describe('BR-01 — quantity limit', () => {
  test('adds item with quantity exactly 10', () => {
    const cart = cartService.addItem('s1', { productId: 'p1', name: 'Widget', price: 100, quantity: 10 });
    expect(cart.items[0].quantity).toBe(10);
  });

  test('throws 400 when quantity exceeds 10', () => {
    expect(() =>
      cartService.addItem('s1', { productId: 'p1', name: 'Widget', price: 100, quantity: 11 })
    ).toThrow(expect.objectContaining({ status: 400, message: 'Quantity exceeds limit of 10' }));
  });
});

// BR-03: Coupon applies fixed discount only
describe('BR-03 — fixed coupon discount', () => {
  test('applies valid coupon and reduces total', () => {
    cartService.addItem('s1', { productId: 'p1', name: 'Widget', price: 200, quantity: 1 });
    const cart = cartService.applyCoupon('s1', 'SAVE50');
    expect(cart.discount).toBe(50);
    expect(cart.total).toBe(150);
  });

  test('throws 400 for unknown coupon code', () => {
    expect(() => cartService.applyCoupon('s1', 'INVALID'))
      .toThrow(expect.objectContaining({ status: 400, message: 'Invalid or unknown coupon' }));
  });
});

// BR-04: Coupon can only be applied once per cart session
describe('BR-04 — coupon applied once', () => {
  test('applies coupon on a fresh cart session', () => {
    cartService.addItem('s1', { productId: 'p1', name: 'Widget', price: 200, quantity: 1 });
    const cart = cartService.applyCoupon('s1', 'SAVE50');
    expect(cart.coupon).toBe('SAVE50');
  });

  test('throws 400 when coupon already applied', () => {
    cartService.addItem('s1', { productId: 'p1', name: 'Widget', price: 200, quantity: 1 });
    cartService.applyCoupon('s1', 'SAVE50');
    expect(() => cartService.applyCoupon('s1', 'SAVE50'))
      .toThrow(expect.objectContaining({ status: 400, message: 'Coupon already applied' }));
  });
});
