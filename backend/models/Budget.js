import mongoose from 'mongoose';

const categoryBudgetSchema = new mongoose.Schema(
  {
    name: String,
    icon: String,
    spent: { type: Number, default: 0 },
    limit: { type: Number, default: 0 },
    color: String
  },
  { _id: false }
);

const budgetSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    monthlyBudget: { type: Number, required: true },
    categories: [categoryBudgetSchema],
    month: { type: String, default: () => new Date().toISOString().slice(0, 7) }
  },
  { timestamps: true }
);

export default mongoose.model('Budget', budgetSchema);
