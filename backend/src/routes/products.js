const router = require('express').Router();
const { products } = require('../store');

router.get('/', (req, res) => res.json(products));

module.exports = router;
