import { useEffect, useState } from 'react';
import ProgressBar from '../components/ProgressBar.jsx';
import api from '../services/api.js';
import { categories } from '../utils/mockData.js';

export default function BudgetPlanner() {
  const [monthlyBudget, setMonthlyBudget] = useState(48000);
  const [budgets, setBudgets] = useState(categories);
  const [status, setStatus] = useState('');

  useEffect(() => {
    api.get('/budgets').then(({ data }) => {
      if (data?.monthlyBudget) setMonthlyBudget(data.monthlyBudget);
      if (data?.categories?.length) setBudgets(data.categories);
    }).catch(() => {});
  }, []);

  const saveBudget = async () => {
    setStatus('');
    try {
      await api.post('/budgets', { monthlyBudget, categories: budgets });
      setStatus('Budget saved');
    } catch (error) {
      setStatus(error.response?.data?.message || 'Could not save budget');
    }
  };

  const resetDefaults = () => {
    setMonthlyBudget(48000);
    setBudgets(categories);
    setStatus('Default budget restored. Save it to keep these limits.');
  };

  const spent = budgets.reduce((sum, item) => sum + Number(item.spent || 0), 0);
  const remaining = monthlyBudget - spent;

  return (
    <div className="space-y-5">
      <section className="glass-card p-6">
        <h1 className="font-playfair text-4xl">Budget planner</h1>
        <p className="mt-1 text-muted dark:text-cream/70">Soft limits that keep the month feeling calm.</p>
        <div className="mt-6 grid gap-4 md:grid-cols-[1fr_auto]">
          <input className="journal-input" type="number" value={monthlyBudget} onChange={(e) => setMonthlyBudget(Number(e.target.value))} />
          <div className="flex flex-wrap gap-2">
            <button className="ghost-button" onClick={resetDefaults}>Defaults</button>
            <button className="soft-button" onClick={saveBudget}>Save budget</button>
          </div>
        </div>
        {status && <p className="mt-4 rounded-2xl bg-blush/70 p-3 text-sm font-bold text-blue dark:bg-white/10 dark:text-powder">{status}</p>}
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        <div className="glass-card p-5">
          <p className="text-sm font-bold text-muted dark:text-cream/70">Monthly budget</p>
          <p className="mt-2 font-poppins text-3xl font-bold">₹{monthlyBudget.toLocaleString('en-IN')}</p>
        </div>
        <div className="glass-card p-5">
          <p className="text-sm font-bold text-muted dark:text-cream/70">Spent</p>
          <p className="mt-2 font-poppins text-3xl font-bold">₹{spent.toLocaleString('en-IN')}</p>
        </div>
        <div className="glass-card p-5">
          <p className="text-sm font-bold text-muted dark:text-cream/70">Remaining</p>
          <p className="mt-2 font-poppins text-3xl font-bold text-blue dark:text-powder">₹{remaining.toLocaleString('en-IN')}</p>
        </div>
      </section>

      <section className="glass-card p-5">
        <div className="grid gap-4 md:grid-cols-2">
          {budgets.length === 0 && (
            <div className="rounded-[24px] bg-white/55 p-5 font-bold dark:bg-white/10">No budget categories yet. Restore defaults to begin.</div>
          )}
          {budgets.map((item, index) => {
            const limit = Number(item.limit || 0);
            const spentValue = Number(item.spent || 0);
            const percent = limit > 0 ? Math.round((spentValue / limit) * 100) : 0;
            return (
              <article key={item.name} className="rounded-[24px] bg-white/55 p-4 dark:bg-white/10">
                <div className="flex items-center justify-between gap-3">
                  <p className="font-bold">{item.icon} {item.name}: ₹{spentValue.toLocaleString('en-IN')} / ₹{limit.toLocaleString('en-IN')}</p>
                  <input
                    className="w-28 rounded-xl border border-beige/60 bg-white/70 px-3 py-2 text-sm dark:border-white/10 dark:bg-night/60"
                    type="number"
                    value={limit}
                    onChange={(e) => setBudgets((current) => current.map((budget, idx) => idx === index ? { ...budget, limit: Number(e.target.value) } : budget))}
                  />
                </div>
                <div className="mt-3 grid gap-2 sm:grid-cols-2">
                  <input
                    className="rounded-xl border border-beige/60 bg-white/70 px-3 py-2 text-sm dark:border-white/10 dark:bg-night/60"
                    type="number"
                    value={spentValue}
                    onChange={(e) => setBudgets((current) => current.map((budget, idx) => idx === index ? { ...budget, spent: Number(e.target.value) } : budget))}
                  />
                  <p className="self-center text-xs font-bold text-muted dark:text-cream/70">Spent amount</p>
                </div>
                <div className="mt-3"><ProgressBar value={percent} color={percent > 80 ? '#4F79BE' : item.color} /></div>
                {percent >= 80 && <p className="mt-3 rounded-2xl bg-blush/70 p-3 text-sm font-bold text-blue dark:bg-white/10">You spent {percent}% of your {item.name.toLowerCase()} budget 🌸</p>}
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
