import mongoose from 'mongoose';

const expenseSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    title: { type: String, required: true, trim: true },
    amount: { type: Number, required: true, min: 0 },
    category: { type: String, required: true },
    date: { type: Date, required: true, default: Date.now },
    paymentType: { type: String, default: 'UPI' },
    notes: { type: String, default: '' },
    icon: { type: String, default: '✿' },
    receiptUrl: { type: String, default: '' }
  },
  { timestamps: true }
);

export default mongoose.model('Expense', expenseSchema);
