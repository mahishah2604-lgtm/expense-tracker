import { motion } from 'framer-motion';

export default function SummaryCard({ title, amount, change, icon, tone }) {
  return (
    <motion.div whileHover={{ y: -6, scale: 1.01 }} className={`glass-card p-5 ${tone}`}>
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-bold text-muted dark:text-cream/70">{title}</p>
          <p className="mt-3 font-poppins text-3xl font-bold text-ink dark:text-white">₹{amount.toLocaleString('en-IN')}</p>
        </div>
        <span className="grid size-12 place-items-center rounded-2xl bg-white/70 text-2xl shadow-sm dark:bg-white/10">{icon}</span>
      </div>
      <p className="mt-5 text-sm font-bold text-blue dark:text-powder">{change}</p>
    </motion.div>
  );
}
