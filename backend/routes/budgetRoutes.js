import express from 'express';
import { getBudgets, saveBudget } from '../controllers/budgetController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.use(protect);
router.route('/').get(getBudgets).post(saveBudget);

export default router;
