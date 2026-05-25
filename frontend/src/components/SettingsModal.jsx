import { useState } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext.jsx';
import { useTheme } from '../context/ThemeContext.jsx';
import api from '../services/api.js';

export default function SettingsModal({ onClose }) {
  const { user, setUser } = useAuth();
  const { darkMode, setDarkMode } = useTheme();
  const [form, setForm] = useState({
    name: user?.name || '',
    email: user?.email || '',
    currency: user?.currency || 'INR',
    avatarUrl: user?.avatarUrl || ''
  });
  const [status, setStatus] = useState('');

  const update = (key, value) => setForm((current) => ({ ...current, [key]: value }));

  const save = async (event) => {
    event.preventDefault();
    setStatus('');
    try {
      const { data } = await api.put('/user', form);
      setUser(data);
      localStorage.setItem('user', JSON.stringify(data));
      setStatus('Settings saved');
    } catch (error) {
      setStatus(error.response?.data?.message || 'Could not save settings');
    }
  };

  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-night/35 p-4 backdrop-blur-sm">
      <motion.form
        onSubmit={save}
        initial={{ opacity: 0, y: 24, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 16, scale: 0.98 }}
        className="glass-card w-full max-w-xl p-6"
      >
        <div className="mb-5 flex items-center justify-between">
          <div>
            <h2 className="font-playfair text-3xl">Settings</h2>
            <p className="text-sm text-muted dark:text-cream/70">Profile, currency, and journal mood.</p>
          </div>
          <button type="button" className="ghost-button aspect-square px-3" onClick={onClose}>×</button>
        </div>

        <div className="space-y-4">
          <input className="journal-input" placeholder="Name" value={form.name} onChange={(event) => update('name', event.target.value)} />
          <input className="journal-input" type="email" placeholder="Email" value={form.email} onChange={(event) => update('email', event.target.value)} />
          <select className="journal-input" value={form.currency} onChange={(event) => update('currency', event.target.value)}>
            <option value="INR">INR - Indian Rupee</option>
            <option value="USD">USD - US Dollar</option>
            <option value="EUR">EUR - Euro</option>
            <option value="GBP">GBP - British Pound</option>
          </select>
          <label className="flex items-center justify-between rounded-2xl border border-beige/60 bg-white/60 px-4 py-3 font-bold dark:border-white/10 dark:bg-white/10">
            <span>Night mode</span>
            <input className="h-5 w-5 accent-blue" type="checkbox" checked={darkMode} onChange={(event) => setDarkMode(event.target.checked)} />
          </label>
        </div>

        {status && <p className="mt-4 rounded-2xl bg-blush/70 p-3 text-sm font-bold text-blue dark:bg-white/10 dark:text-powder">{status}</p>}

        <div className="mt-6 flex justify-end gap-3">
          <button type="button" className="ghost-button" onClick={onClose}>Close</button>
          <button className="soft-button">Save settings</button>
        </div>
      </motion.form>
    </div>
  );
}
