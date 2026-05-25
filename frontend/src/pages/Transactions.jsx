import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import ExpenseModal from '../components/ExpenseModal.jsx';
import api from '../services/api.js';
import { categories, sampleTransactions } from '../utils/mockData.js';

function isWithinFilter(dateValue, filter, range) {
  if (filter === 'All') return true;

  const date = new Date(dateValue);
  const now = new Date();
  const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate());

  if (filter === 'Today') {
    return date >= startOfToday;
  }

  if (filter === 'This week') {
    const day = now.getDay() || 7;
    const startOfWeek = new Date(startOfToday);
    startOfWeek.setDate(startOfToday.getDate() - day + 1);
    return date >= startOfWeek;
  }

  if (filter === 'This month') {
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    return date >= startOfMonth;
  }

  if (filter === 'Custom range') {
    const from = range.from ? new Date(range.from) : null;
    const to = range.to ? new Date(`${range.to}T23:59:59`) : null;
    return (!from || date >= from) && (!to || date <= to);
  }

  return true;
}

export default function Transactions() {
  const [transactions, setTransactions] = useState([]);
  const [filter, setFilter] = useState('This month');
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [paymentType, setPaymentType] = useState('All');
  const [range, setRange] = useState({ from: '', to: '' });
  const [status, setStatus] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);

  useEffect(() => {
    api.get('/expenses').then(({ data }) => setTransactions(data)).catch(() => {});
  }, []);

  const visible = useMemo(() => {
    return transactions.filter((item) => {
      const matchesSearch = `${item.title} ${item.category} ${item.notes || ''}`.toLowerCase().includes(query.toLowerCase());
      const matchesCategory = category === 'All' || item.category === category;
      const matchesPayment = paymentType === 'All' || item.paymentType === paymentType;
      return matchesSearch && matchesCategory && matchesPayment && isWithinFilter(item.date, filter, range);
    });
  }, [transactions, query, category, paymentType, filter, range]);

  const summary = useMemo(() => {
    const total = visible.reduce((sum, item) => sum + Number(item.amount || 0), 0);
    const average = visible.length ? Math.round(total / visible.length) : 0;
    const topCategory = Object.entries(
      visible.reduce((acc, item) => {
        acc[item.category] = (acc[item.category] || 0) + Number(item.amount || 0);
        return acc;
      }, {})
    ).sort((a, b) => b[1] - a[1])[0];

    return {
      total,
      average,
      count: visible.length,
      topCategory: topCategory ? topCategory[0] : 'No spend yet'
    };
  }, [visible]);

  const saveExpense = async (expense) => {
    if (expense._id) {
      const { data } = await api.put(`/expenses/${expense._id}`, expense).catch(() => ({ data: expense }));
      setTransactions((items) => items.map((item) => (item._id === expense._id ? data : item)));
    } else {
      const fallback = { ...expense, _id: crypto.randomUUID() };
      const { data } = await api.post('/expenses', expense).catch(() => ({ data: fallback }));
      setTransactions((items) => [data, ...items]);
    }
    setModalOpen(false);
    setEditing(null);
    setStatus(expense._id ? 'Transaction updated' : 'Expense saved');
  };

  const deleteExpense = async (id) => {
    await api.delete(`/expenses/${id}`).catch(() => {});
    setTransactions((items) => items.filter((item) => item._id !== id));
    setStatus('Transaction deleted');
  };

  const addStarterSet = async () => {
    setStatus('');
    const starter = sampleTransactions.map(({ _id, ...item }) => item);
    const saved = [];
    for (const item of starter) {
      const { data } = await api.post('/expenses', item).catch(() => ({ data: { ...item, _id: crypto.randomUUID() } }));
      saved.push(data);
    }
    setTransactions((items) => [...saved, ...items]);
    setStatus('Starter transactions added');
  };

  const exportCsv = () => {
    const header = ['Title', 'Category', 'Date', 'Amount', 'Payment Type'];
    const rows = visible.map((item) => [item.title, item.category, item.date, item.amount, item.paymentType]);
    const csv = [header, ...rows].map((row) => row.map((cell) => `"${String(cell || '').replaceAll('"', '""')}"`).join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'expenses.csv';
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-5">
      <section className="glass-card p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="font-playfair text-4xl">Transactions</h1>
            <p className="text-muted dark:text-cream/70">Every little receipt, tucked neatly away.</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button className="ghost-button" onClick={addStarterSet}>Starter set</button>
            <button className="ghost-button" onClick={exportCsv}>CSV export</button>
            <button className="ghost-button" onClick={() => window.print()}>PDF export</button>
            <button className="soft-button" onClick={() => setModalOpen(true)}>Add expense</button>
          </div>
        </div>
        <div className="mt-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          <div className="rounded-[24px] bg-blush/60 p-4 dark:bg-white/10">
            <p className="text-sm font-bold text-muted dark:text-cream/70">Filtered spend</p>
            <p className="mt-2 font-poppins text-2xl font-bold">₹{summary.total.toLocaleString('en-IN')}</p>
          </div>
          <div className="rounded-[24px] bg-powder/60 p-4 dark:bg-white/10">
            <p className="text-sm font-bold text-muted dark:text-cream/70">Transactions</p>
            <p className="mt-2 font-poppins text-2xl font-bold">{summary.count}</p>
          </div>
          <div className="rounded-[24px] bg-beige/60 p-4 dark:bg-white/10">
            <p className="text-sm font-bold text-muted dark:text-cream/70">Average</p>
            <p className="mt-2 font-poppins text-2xl font-bold">₹{summary.average.toLocaleString('en-IN')}</p>
          </div>
          <div className="rounded-[24px] bg-cream/80 p-4 dark:bg-white/10">
            <p className="text-sm font-bold text-muted dark:text-cream/70">Top category</p>
            <p className="mt-2 font-poppins text-2xl font-bold">{summary.topCategory}</p>
          </div>
        </div>
        {status && <p className="mt-4 rounded-2xl bg-blush/70 p-3 text-sm font-bold text-blue dark:bg-white/10 dark:text-powder">{status}</p>}
        <div className="mt-5 grid gap-3 md:grid-cols-[1fr_auto]">
          <input className="journal-input" placeholder="Search expenses..." value={query} onChange={(e) => setQuery(e.target.value)} />
          <div className="flex flex-wrap gap-2">
            {['All', 'Today', 'This week', 'This month', 'Custom range'].map((item) => (
              <button key={item} className={filter === item ? 'soft-button px-4 py-2' : 'ghost-button px-4 py-2'} onClick={() => setFilter(item)}>{item}</button>
            ))}
          </div>
        </div>
        <div className="mt-3 grid gap-3 md:grid-cols-4">
          <select className="journal-input" value={category} onChange={(e) => setCategory(e.target.value)}>
            <option>All</option>
            {categories.map((item) => <option key={item.name}>{item.name}</option>)}
          </select>
          <select className="journal-input" value={paymentType} onChange={(e) => setPaymentType(e.target.value)}>
            <option>All</option>
            <option>UPI</option>
            <option>Card</option>
            <option>Cash</option>
            <option>Bank Transfer</option>
          </select>
          <input className="journal-input" type="date" value={range.from} onChange={(e) => setRange((current) => ({ ...current, from: e.target.value }))} />
          <input className="journal-input" type="date" value={range.to} onChange={(e) => setRange((current) => ({ ...current, to: e.target.value }))} />
        </div>
      </section>

      <section className="glass-card overflow-hidden p-3">
        <div className="divide-y divide-beige/50 dark:divide-white/10">
          {visible.length === 0 && (
            <div className="p-8 text-center">
              <p className="font-playfair text-3xl">No transactions found</p>
              <p className="mt-2 text-muted dark:text-cream/70">Add an expense, change the filters, or use the starter set to see the journal in action.</p>
              <div className="mt-5 flex justify-center gap-2">
                <button className="ghost-button" onClick={addStarterSet}>Starter set</button>
                <button className="soft-button" onClick={() => setModalOpen(true)}>Add expense</button>
              </div>
            </div>
          )}
          {visible.map((item) => (
            <motion.article layout key={item._id} className="grid gap-3 p-4 md:grid-cols-[auto_1fr_auto_auto] md:items-center">
              <span className="grid size-12 place-items-center rounded-2xl bg-blush/70 text-2xl dark:bg-white/10">{item.icon || '✿'}</span>
              <div>
                <p className="font-bold">{item.title}</p>
                <p className="text-sm text-muted dark:text-cream/70">{item.category} • {new Date(item.date).toLocaleDateString()} • {item.paymentType}</p>
                {item.notes && <p className="mt-1 text-sm text-muted dark:text-cream/70">{item.notes}</p>}
              </div>
              <p className="font-poppins text-lg font-bold text-blue dark:text-powder">-₹{Number(item.amount).toLocaleString('en-IN')}</p>
              <div className="flex gap-2">
                <button className="ghost-button px-3 py-2" onClick={() => { setEditing(item); setModalOpen(true); }}>Edit</button>
                <button className="ghost-button px-3 py-2" onClick={() => deleteExpense(item._id)}>Delete</button>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      <AnimatePresence>
        {modalOpen && <ExpenseModal expense={editing} onSave={saveExpense} onClose={() => { setModalOpen(false); setEditing(null); }} />}
      </AnimatePresence>
    </div>
  );
}
