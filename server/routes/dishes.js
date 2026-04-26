const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const { dishes } = require('../models');

router.get('/', auth, async (req, res) => {
  const q = req.query.q;
  const all = await dishes.find({});
  const filtered = q ? all.filter(d => d.name.toLowerCase().includes(q.toLowerCase())) : all;
  res.json(filtered);
});

router.post('/', auth, async (req, res) => {
  try {
    const { name, category, weight, price } = req.body;
    const dish = await dishes.insert({ name, category: category || 'второе', weight: weight || 200, price: price || 0 });
    res.status(201).json(dish);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

router.delete('/:id', auth, async (req, res) => {
  await dishes.remove({ _id: req.params.id });
  res.json({ message: 'Удалено' });
});

module.exports = router;
