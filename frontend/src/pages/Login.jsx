import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext.jsx';
import { useTheme } from '../context/ThemeContext.jsx';

export default function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const { darkMode, toggleTheme } = useTheme();
  const [remember, setRemember] = useState(true);
  const [form, setForm] = useState({ email: 'mahi@example.com', password: 'password123' });
  const [error, setError] = useState('');

  const submit = async (event) => {
    event.preventDefault();
    setError('');
    try {
      await login(form, remember);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Could not sign in. Create an account first, or check your backend.');
    }
  };

  return (
    <div className="grid min-h-screen place-items-center p-4 font-nunito text-ink dark:text-cream">
      <button className="ghost-button fixed right-5 top-5 z-10 aspect-square px-3" onClick={toggleTheme} title="Toggle night mode">
        {darkMode ? '☼' : '☾'}
      </button>
      <div className="grid w-full max-w-6xl overflow-hidden rounded-[32px] bg-white/70 shadow-glass backdrop-blur-xl dark:bg-plum/80 lg:grid-cols-[1.05fr_0.95fr]">
        <section className="relative min-h-[420px] overflow-hidden bg-blush/70 p-8 dark:bg-lavender">
          <motion.div animate={{ y: [0, -12, 0] }} transition={{ repeat: Infinity, duration: 5 }} className="absolute right-10 top-10 text-6xl">🌷</motion.div>
          <motion.div animate={{ y: [0, 10, 0] }} transition={{ repeat: Infinity, duration: 6 }} className="absolute bottom-16 left-12 text-5xl">🧾</motion.div>
          <div className="relative z-10 flex h-full flex-col justify-center">
            <p className="font-playfair text-6xl text-blue dark:text-cream">Penny Journal</p>
            <p className="mt-4 max-w-sm text-lg text-ink/75 dark:text-cream/75">A cozy corner for spending, saving, and making your budget feel beautifully held.</p>
          </div>
        </section>
        <form onSubmit={submit} className="p-8 md:p-12">
          <p className="font-playfair text-4xl">Welcome back</p>
          <p className="mt-2 text-muted dark:text-cream/70">Sign in to your finance journal.</p>
          <div className="mt-8 space-y-4">
            <input className="journal-input" type="email" placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
            <input className="journal-input" type="password" placeholder="Password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required />
          </div>
          <div className="mt-4 flex items-center justify-between text-sm">
            <label className="flex items-center gap-2">
              <input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} />
              Remember me
            </label>
            <button type="button" className="font-bold text-blue dark:text-powder">Forgot password?</button>
          </div>
          {error && <p className="mt-4 rounded-2xl bg-blush/70 p-3 text-sm font-bold text-blue">{error}</p>}
          <button className="soft-button mt-7 w-full">Login</button>
          <p className="mt-6 text-center text-sm text-muted dark:text-cream/70">New here? <Link className="font-bold text-blue dark:text-powder" to="/signup">Create an account</Link></p>
        </form>
      </div>
    </div>
  );
}
