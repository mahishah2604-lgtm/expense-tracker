import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import ProgressBar from '../components/ProgressBar.jsx';
import api from '../services/api.js';
import { goals as sampleGoals } from '../utils/mockData.js';

export default function SavingsGoals() {
  const [goals, setGoals] = useState(sampleGoals);
  const [form, setForm] = useState({ title: '', targetAmount: '', currentAmount: '', emoji: '🌸' });
  const [status, setStatus] = useState('');

  useEffect(() => {
    api.get('/goals').then(({ data }) => {
      setGoals(data?.length ? data : sampleGoals);
    }).catch(() => {});
  }, []);

  const addGoal = async (event) => {
    event.preventDefault();
    setStatus('');
    const goal = { ...form, targetAmount: Number(form.targetAmount), currentAmount: Number(form.currentAmount) };
    const { data } = await api.post('/goals', goal).catch(() => ({ data: { ...goal, _id: crypto.randomUUID() } }));
    setGoals((items) => [data, ...items]);
    setForm({ title: '', targetAmount: '', currentAmount: '', emoji: '🌸' });
    setStatus('Goal added');
  };

  const updateGoal = async (goal, amount) => {
    const currentAmount = Math.min(Number(goal.targetAmount), Number(goal.currentAmount) + amount);
    const nextGoal = { ...goal, currentAmount };
    const { data } = await api.put(`/goals/${goal._id}`, nextGoal).catch(() => ({ data: nextGoal }));
    setGoals((items) => items.map((item) => (item._id === goal._id ? data : item)));
  };

  const deleteGoal = async (goal) => {
    await api.delete(`/goals/${goal._id}`).catch(() => {});
    setGoals((items) => items.filter((item) => item._id !== goal._id));
  };

  const restoreExamples = () => {
    setGoals(sampleGoals);
    setStatus('Example goals restored');
  };

  return (
    <div className="space-y-5">
      <section className="glass-card p-6">
        <h1 className="font-playfair text-4xl">Savings goals</h1>
        <p className="mt-1 text-muted dark:text-cream/70">Little jars for big future joys.</p>
        <form onSubmit={addGoal} className="mt-6 grid gap-3 md:grid-cols-[0.7fr_1fr_1fr_1fr_auto]">
          <input className="journal-input" placeholder="Emoji" value={form.emoji} onChange={(e) => setForm({ ...form, emoji: e.target.value })} />
          <input className="journal-input" placeholder="Goal title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required />
          <input className="journal-input" type="number" placeholder="Goal amount" value={form.targetAmount} onChange={(e) => setForm({ ...form, targetAmount: e.target.value })} required />
          <input className="journal-input" type="number" placeholder="Current amount" value={form.currentAmount} onChange={(e) => setForm({ ...form, currentAmount: e.target.value })} required />
          <button className="soft-button">Add</button>
        </form>
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <button className="ghost-button px-4 py-2" onClick={restoreExamples}>Restore examples</button>
          {status && <p className="rounded-2xl bg-blush/70 px-4 py-2 text-sm font-bold text-blue dark:bg-white/10 dark:text-powder">{status}</p>}
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        {goals.length === 0 && (
          <div className="glass-card p-5 font-bold">No savings goals yet. Add one above or restore examples.</div>
        )}
        {goals.map((goal) => {
          const percent = Math.min(100, Math.round((goal.currentAmount / goal.targetAmount) * 100));
          return (
            <motion.article whileHover={{ y: -6 }} key={goal._id} className="glass-card p-5">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-4xl">{goal.emoji}</p>
                  <h2 className="mt-4 font-playfair text-3xl">{goal.title}</h2>
                </div>
                {percent >= 100 && <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} className="rounded-full bg-blush px-3 py-1 text-sm font-bold text-blue">Done</motion.span>}
              </div>
              <p className="mt-5 font-bold text-muted dark:text-cream/70">₹{Number(goal.currentAmount).toLocaleString('en-IN')} / ₹{Number(goal.targetAmount).toLocaleString('en-IN')}</p>
              <div className="mt-3"><ProgressBar value={percent} color="#4F79BE" /></div>
              <p className="mt-3 text-sm font-bold text-blue dark:text-powder">{percent}% complete</p>
              <div className="mt-5 flex flex-wrap gap-2">
                <button className="ghost-button px-3 py-2" onClick={() => updateGoal(goal, 1000)}>+₹1k</button>
                <button className="ghost-button px-3 py-2" onClick={() => updateGoal(goal, 5000)}>+₹5k</button>
                <button className="ghost-button px-3 py-2" onClick={() => updateGoal(goal, Number(goal.targetAmount))}>Complete</button>
                <button className="ghost-button px-3 py-2" onClick={() => deleteGoal(goal)}>Delete</button>
              </div>
            </motion.article>
          );
        })}
      </section>
    </div>
  );
}
