const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const { menu, dishes } = require('../models');

router.get('/', auth, async (req, res) => {
  const date = req.query.date || new Date().toISOString().slice(0,10);
  const m = await menu.findOne({ date });
  if (!m) return res.json({ date, MenuItems: [] });
  // populate dish info
  for (const item of m.items || []) {
    item.Dish = await dishes.findOne({ _id: item.dishId });
  }
  res.json({ date, MenuItems: (m.items || []).map(i => ({ Dish: i.Dish, portions: i.portions })) });
});

router.post('/', auth, async (req, res) => {
  try {
    const { date, items } = req.body;
    await menu.remove({ date }, { multi: true });
    await menu.insert({ date, items });
    res.json({ message: 'Меню сохранено' });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

module.exports = router;
