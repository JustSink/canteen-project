const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const { stock, ingredients, stockMovements } = require('../models');

router.get('/', auth, async (req, res) => {
  const all = await stock.find({});
  for (const s of all) { s.Ingredient = await ingredients.findOne({ _id: s.ingredientId }); }
  res.json(all);
});

router.post('/ingredient', auth, async (req, res) => {
  try {
    const { name, unit } = req.body;
    const ing = await ingredients.insert({ name, unit: unit || 'кг' });
    await stock.insert({ ingredientId: ing._id, current_qty: 0 });
    res.status(201).json(ing);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

router.post('/income', auth, async (req, res) => {
  try {
    const { ingredientId, qty } = req.body;
    const s = await stock.findOne({ ingredientId });
    if (!s) return res.status(404).json({ error: 'Продукт не найден' });
    await stock.update({ ingredientId }, { $inc: { current_qty: qty } });
    await stockMovements.insert({ ingredientId, type: 'income', qty, date: new Date() });
    res.json({ message: 'Приход оформлен' });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

router.post('/writeoff', auth, async (req, res) => {
  try {
    const { ingredientId, qty, reason } = req.body;
    const s = await stock.findOne({ ingredientId });
    if (!s || s.current_qty < qty) return res.status(400).json({ error: 'Недостаточно на складе' });
    await stock.update({ ingredientId }, { $inc: { current_qty: -qty } });
    await stockMovements.insert({ ingredientId, type: 'writeoff', qty, reason, date: new Date() });
    res.json({ message: 'Списание выполнено' });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

module.exports = router;
