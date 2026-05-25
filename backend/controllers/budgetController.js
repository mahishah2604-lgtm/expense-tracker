import Budget from '../models/Budget.js';

export async function getBudgets(req, res, next) {
  try {
    const budget = await Budget.findOne({ user: req.user._id }).sort({ createdAt: -1 });
    res.json(budget || null);
  } catch (error) {
    next(error);
  }
}

export async function saveBudget(req, res, next) {
  try {
    const month = req.body.month || new Date().toISOString().slice(0, 7);
    const budget = await Budget.findOneAndUpdate(
      { user: req.user._id, month },
      { ...req.body, user: req.user._id, month },
      { upsert: true, new: true, runValidators: true }
    );
    res.status(201).json(budget);
  } catch (error) {
    next(error);
  }
}
