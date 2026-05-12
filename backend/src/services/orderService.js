const { orders } = require('../store');
const { getCart, clearCart } = require('./cartService');
const { v4: uuidv4 } = require('uuid');

function createOrder(sessionId, userId) {
  const cart = getCart(sessionId);
  if (!cart.items.length) throw { status: 422, message: 'Cart is empty' };

  const order = {
    orderId: uuidv4(),
    userId,
    sessionId,
    items: cart.items.map(i => ({ ...i })), // price snapshot
    subtotal: cart.subtotal,
    discount: cart.discount,
    total: cart.total,
    createdAt: new Date().toISOString(),
  };
  orders.push(order);
  clearCart(sessionId);
  return order;
}

function listOrders() {
  return [...orders].reverse(); // newest first
}

function getOrder(orderId) {
  const order = orders.find(o => o.orderId === orderId);
  if (!order) throw { status: 404, message: 'Order not found' };
  return order;
}

module.exports = { createOrder, getOrder, listOrders };
