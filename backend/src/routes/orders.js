const router = require('express').Router();
const { z } = require('zod');
const orderService = require('../services/orderService');

const handle = (fn, status = 200) => async (req, res) => {
  try {
    const result = await fn(req);
    res.status(status).json(result);
  } catch (e) {
    if (e.name === 'ZodError') return res.status(400).json({ message: e.errors[0].message });
    res.status(e.status || 500).json({ message: e.message });
  }
};

router.post('/', handle(req => {
  const { sessionId, userId } = z.object({
    sessionId: z.string(),
    userId: z.string().optional(),
  }).parse(req.body);
  return orderService.createOrder(sessionId, userId);
}, 201));

router.get('/', handle(req => orderService.listOrders()));

router.get('/:orderId', handle(req => orderService.getOrder(req.params.orderId)));

module.exports = router;
