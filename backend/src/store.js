// In-memory stores — replaceable post-POC
const carts = new Map();   // sessionId -> cart object
const orders = [];         // array of order objects
const products = [
  { productId: "p1", name: "Wireless Headphones", price: 1000 },
  { productId: "p2", name: "Mechanical Keyboard", price: 2499 },
  { productId: "p3", name: "USB-C Hub", price: 1299 },
  { productId: "p4", name: "Webcam HD", price: 1799 },
  { productId: "p5", name: "Mouse Pad XL", price: 499 },
  { productId: "p6", name: "LED Desk Lamp", price: 899 },
];

module.exports = { carts, orders, products };
