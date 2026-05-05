const express = require('express');
const cors = require('cors');
const cartRoutes = require('./routes/cart');
const orderRoutes = require('./routes/orders');

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/v1/cart', cartRoutes);
app.use('/api/v1/orders', orderRoutes);

module.exports = app;
