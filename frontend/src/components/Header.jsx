import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext.jsx';

export default function Header() {
  const { user } = useAuth();
  const firstName = user?.name?.split(' ')[0] || 'Mahi';

  return (
    <section className="glass-card relative overflow-hidden p-6 md:p-8">
      <motion.div
        className="absolute right-8 top-6 text-4xl opacity-70"
        animate={{ y: [0, -8, 0], rotate: [0, 4, 0] }}
        transition={{ repeat: Infinity, duration: 5, ease: 'easeInOut' }}
      >
        🌸
      </motion.div>
      <div className="max-w-3xl">
        <p className="text-sm font-bold uppercase tracking-[0.18em] text-blue dark:text-powder">Good Morning</p>
        <h1 className="mt-2 font-playfair text-4xl text-ink dark:text-cream md:text-5xl">Good Morning, {firstName}</h1>
        <p className="mt-3 text-muted dark:text-cream/75">Here's your spending summary today, {firstName}. Tiny choices, lovely progress.</p>
      </div>
      <div className="mt-6 max-w-xl">
        <input className="journal-input" placeholder="Search expenses, goals, notes..." />
      </div>
    </section>
  );
}
