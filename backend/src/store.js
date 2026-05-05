// In-memory stores — replaceable post-POC
const carts = new Map();   // sessionId -> cart object
const orders = [];         // array of order objects

module.exports = { carts, orders };
