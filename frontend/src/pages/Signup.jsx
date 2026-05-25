import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { useTheme } from '../context/ThemeContext.jsx';

export default function Signup() {
  const navigate = useNavigate();
  const { register } = useAuth();
  const { darkMode, toggleTheme } = useTheme();
  const [form, setForm] = useState({ name: '', email: '', password: '', confirmPassword: '', avatarUrl: '' });
  const [error, setError] = useState('');

  const update = (key, value) => setForm((current) => ({ ...current, [key]: value }));

  const handleAvatar = (file) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => update('avatarUrl', reader.result);
    reader.readAsDataURL(file);
  };

  const submit = async (event) => {
    event.preventDefault();
    if (form.password !== form.confirmPassword) {
      setError('Passwords need to match.');
      return;
    }
    try {
      await register(form);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Could not create your account yet.');
    }
  };

  return (
    <div className="grid min-h-screen place-items-center p-4 font-nunito text-ink dark:text-cream">
      <button className="ghost-button fixed right-5 top-5 z-10 aspect-square px-3" onClick={toggleTheme} title="Toggle night mode">
        {darkMode ? '☼' : '☾'}
      </button>
      <form onSubmit={submit} className="glass-card w-full max-w-2xl p-8 md:p-10">
        <p className="font-playfair text-4xl">Start your Penny Journal</p>
        <p className="mt-2 text-muted dark:text-cream/70">A pastel little home for all your money notes.</p>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          <input className="journal-input" placeholder="Name" value={form.name} onChange={(e) => update('name', e.target.value)} required />
          <input className="journal-input" type="email" placeholder="Email" value={form.email} onChange={(e) => update('email', e.target.value)} required />
          <input className="journal-input" type="password" placeholder="Password" value={form.password} onChange={(e) => update('password', e.target.value)} required />
          <input className="journal-input" type="password" placeholder="Confirm password" value={form.confirmPassword} onChange={(e) => update('confirmPassword', e.target.value)} required />
          <input className="journal-input md:col-span-2" type="file" accept="image/*" onChange={(e) => handleAvatar(e.target.files?.[0])} />
        </div>
        {form.avatarUrl && <img src={form.avatarUrl} className="mt-4 size-20 rounded-full object-cover shadow-soft" alt="Avatar preview" />}
        {error && <p className="mt-4 rounded-2xl bg-blush/70 p-3 text-sm font-bold text-blue">{error}</p>}
        <button className="soft-button mt-7 w-full">Signup</button>
        <p className="mt-6 text-center text-sm text-muted dark:text-cream/70">Already have an account? <Link className="font-bold text-blue dark:text-powder" to="/login">Login</Link></p>
      </form>
    </div>
  );
}
