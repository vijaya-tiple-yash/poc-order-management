const { carts } = require('../store');
const { v4: uuidv4 } = require('uuid');

const COUPONS = { SAVE50: 50, SAVE100: 100 };
const MAX_QTY = 10;

function getOrCreateCart(sessionId) {
  if (!carts.has(sessionId)) {
    carts.set(sessionId, { sessionId, items: [], coupon: null, discount: 0 });
  }
  return carts.get(sessionId);
}

function computeCart(cart) {
  const subtotal = cart.items.reduce((sum, i) => sum + i.price * i.quantity, 0);
  const total = Math.max(0, subtotal - cart.discount);
  return { ...cart, subtotal, total };
}

function addItem(sessionId, { productId, name, price, quantity }) {
  const cart = getOrCreateCart(sessionId);
  const existing = cart.items.find(i => i.productId === productId);
  const newQty = (existing ? existing.quantity : 0) + quantity;
  if (newQty > MAX_QTY) throw { status: 400, message: 'Quantity exceeds limit of 10' };
  if (existing) {
    existing.quantity = newQty;
  } else {
    cart.items.push({ itemId: uuidv4(), productId, name, price, quantity });
  }
  return computeCart(cart);
}

function updateItem(sessionId, itemId, quantity) {
  if (quantity > MAX_QTY) throw { status: 400, message: 'Quantity exceeds limit of 10' };
  const cart = getOrCreateCart(sessionId);
  const item = cart.items.find(i => i.itemId === itemId);
  if (!item) throw { status: 404, message: 'Item not found' };
  item.quantity = quantity;
  return computeCart(cart);
}

function removeItem(sessionId, itemId) {
  const cart = getOrCreateCart(sessionId);
  const before = cart.items.length;
  cart.items = cart.items.filter(i => i.itemId !== itemId);
  if (cart.items.length === before) throw { status: 404, message: 'Item not found' };
  return computeCart(cart);
}

function getCart(sessionId) {
  const cart = getOrCreateCart(sessionId);
  return computeCart(cart);
}

function applyCoupon(sessionId, code) {
  const cart = getOrCreateCart(sessionId);
  if (cart.coupon) throw { status: 400, message: 'Coupon already applied' };
  const discount = COUPONS[code.toUpperCase()];
  if (!discount) throw { status: 400, message: 'Invalid or unknown coupon' };
  cart.coupon = code.toUpperCase();
  cart.discount = discount;
  return computeCart(cart);
}

function clearCart(sessionId) {
  carts.delete(sessionId);
}

module.exports = { addItem, updateItem, removeItem, getCart, applyCoupon, clearCart, getOrCreateCart };
