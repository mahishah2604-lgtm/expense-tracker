import { useState } from 'react';
import { motion } from 'framer-motion';
import { categories } from '../utils/mockData.js';

const initial = {
  title: '',
  amount: '',
  category: 'Food',
  date: new Date().toISOString().slice(0, 10),
  paymentType: 'UPI',
  notes: '',
  receiptUrl: ''
};

export default function ExpenseModal({ onClose, onSave, expense }) {
  const [form, setForm] = useState(expense || initial);

  const update = (key, value) => setForm((current) => ({ ...current, [key]: value }));

  const handleReceipt = (file) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => update('receiptUrl', reader.result);
    reader.readAsDataURL(file);
  };

  const submit = (event) => {
    event.preventDefault();
    onSave({ ...form, amount: Number(form.amount), icon: categories.find((item) => item.name === form.category)?.icon || '✿' });
  };

  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-night/35 p-4 backdrop-blur-sm">
      <motion.form
        onSubmit={submit}
        initial={{ opacity: 0, y: 28, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 20, scale: 0.98 }}
        className="glass-card w-full max-w-2xl p-6"
      >
        <div className="mb-5 flex items-center justify-between">
          <h2 className="font-playfair text-3xl">Add expense</h2>
          <button type="button" className="ghost-button aspect-square px-3" onClick={onClose}>×</button>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          <input className="journal-input" placeholder="Title" value={form.title} onChange={(e) => update('title', e.target.value)} required />
          <input className="journal-input" type="number" placeholder="Amount" value={form.amount} onChange={(e) => update('amount', e.target.value)} required />
          <select className="journal-input" value={form.category} onChange={(e) => update('category', e.target.value)}>
            {categories.map((item) => <option key={item.name}>{item.name}</option>)}
          </select>
          <input className="journal-input" type="date" value={form.date?.slice(0, 10)} onChange={(e) => update('date', e.target.value)} />
          <select className="journal-input" value={form.paymentType} onChange={(e) => update('paymentType', e.target.value)}>
            <option>UPI</option>
            <option>Card</option>
            <option>Cash</option>
            <option>Bank Transfer</option>
          </select>
          <input className="journal-input" type="file" accept="image/*" onChange={(e) => handleReceipt(e.target.files?.[0])} />
          <textarea className="journal-input md:col-span-2" rows="4" placeholder="Notes" value={form.notes} onChange={(e) => update('notes', e.target.value)} />
        </div>
        <div className="mt-6 flex justify-end gap-3">
          <button type="button" className="ghost-button" onClick={onClose}>Cancel</button>
          <button className="soft-button">Save Expense</button>
        </div>
      </motion.form>
    </div>
  );
}
