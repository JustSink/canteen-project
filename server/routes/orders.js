const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const { orders, dishes } = require('../models');

router.post('/', auth, async (req, res) => {
  try {
    const { items } = req.body;
    let total = 0;
    for (const item of items) {
      const dish = await dishes.findOne({ _id: item.dishId });
      if (dish) total += (dish.price || 0) * item.quantity;
    }
    const order = await orders.insert({
      userId: req.user.userId, date: new Date().toISOString().slice(0,10),
      total_price: total, status: 'новый', items
    });
    res.status(201).json({ orderId: order._id, total_price: total, status: 'новый' });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

router.get('/summary', auth, async (req, res) => {
  const date = req.query.date || new Date().toISOString().slice(0,10);
  const all = await orders.find({ date });
  const summary = {};
  let totalSum = 0;
  for (const o of all) {
    totalSum += o.total_price || 0;
    for (const item of o.items || []) {
      const dish = await dishes.findOne({ _id: item.dishId });
      const name = dish?.name || '?';
      summary[name] = (summary[name] || 0) + item.quantity;
    }
  }
  res.json({ date, orders_count: all.length, total_sum: totalSum, dishes: summary });
});

module.exports = router;
