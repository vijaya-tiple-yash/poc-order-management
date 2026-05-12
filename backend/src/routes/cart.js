const router = require('express').Router();
const { z } = require('zod');
const cartService = require('../services/cartService');

const handle = (fn, status = 200) => async (req, res) => {
  try {
    const result = await fn(req);
    res.status(status).json(result);
  } catch (e) {
    if (e.name === 'ZodError') return res.status(400).json({ message: e.errors[0].message });
    res.status(e.status || 500).json({ message: e.message });
  }
};

router.get('/:sessionId', handle(req => cartService.getCart(req.params.sessionId)));

router.post('/:sessionId/items', handle(req => {
  const body = z.object({
    productId: z.string(),
    name: z.string(),
    price: z.number().positive(),
    quantity: z.number().int().min(1),
  }).parse(req.body);
  return cartService.addItem(req.params.sessionId, body);
}, 201));

router.put('/:sessionId/items/:itemId', handle(req => {
  const { quantity } = z.object({ quantity: z.number().int().min(1) }).parse(req.body);
  return cartService.updateItem(req.params.sessionId, req.params.itemId, quantity);
}));

router.delete('/:sessionId/items/:itemId', handle(req =>
  cartService.removeItem(req.params.sessionId, req.params.itemId)
));

router.post('/:sessionId/coupon', handle(req => {
  const { code } = z.object({ code: z.string() }).parse(req.body);
  return cartService.applyCoupon(req.params.sessionId, code);
}));

module.exports = router;
