import { NavLink, Outlet } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { motion } from 'framer-motion';
import { useState } from 'react';
import { useAuth } from '../context/AuthContext.jsx';
import { useTheme } from '../context/ThemeContext.jsx';
import SettingsModal from './SettingsModal.jsx';
import NotificationsPanel from './NotificationsPanel.jsx';

const links = [
  { to: '/dashboard', label: 'Dashboard', icon: '⌂' },
  { to: '/transactions', label: 'Transactions', icon: '✎' },
  { to: '/budgets', label: 'Budgets', icon: '◌' },
  { to: '/goals', label: 'Goals', icon: '♡' }
];

export default function AppLayout() {
  const { user, logout } = useAuth();
  const { darkMode, toggleTheme } = useTheme();
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);

  return (
    <div className="min-h-screen px-4 py-5 font-nunito text-ink dark:text-cream sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-7xl gap-5">
        <aside className="glass-card sticky top-5 hidden h-[calc(100vh-2.5rem)] w-64 shrink-0 flex-col p-5 lg:flex">
          <div className="mb-8">
            <p className="font-playfair text-3xl text-blue dark:text-blush">Penny</p>
            <p className="text-sm text-muted dark:text-cream/70">budget journal</p>
          </div>
          <nav className="space-y-2">
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-bold transition ${
                    isActive ? 'bg-blush/80 text-blue dark:bg-lavender dark:text-white' : 'hover:bg-white/70 dark:hover:bg-white/10'
                  }`
                }
              >
                <span className="grid size-8 place-items-center rounded-full bg-white/75 shadow-sm dark:bg-white/10">{link.icon}</span>
                {link.label}
              </NavLink>
            ))}
          </nav>
          <div className="mt-auto rounded-[24px] bg-cream/70 p-4 dark:bg-night/50">
            <p className="text-sm font-bold">{user?.name || 'Mahi'}</p>
            <p className="truncate text-xs text-muted dark:text-cream/70">{user?.email || 'hello@pennyjournal.app'}</p>
            <button className="mt-4 w-full ghost-button py-2" onClick={logout}>Sign out</button>
          </div>
        </aside>

        <main className="min-w-0 flex-1">
          <div className="mb-5 flex items-center justify-between gap-3 lg:hidden">
            <p className="font-playfair text-3xl text-blue dark:text-blush">Penny</p>
            <button className="ghost-button" onClick={logout}>Sign out</button>
          </div>
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div className="flex overflow-x-auto rounded-2xl bg-white/55 p-1 shadow-sm backdrop-blur dark:bg-white/10 lg:hidden">
              {links.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  className={({ isActive }) => `rounded-xl px-3 py-2 text-sm font-bold ${isActive ? 'bg-blush text-blue dark:bg-lavender dark:text-white' : ''}`}
                >
                  {link.label}
                </NavLink>
              ))}
            </div>
            <div className="relative ml-auto flex items-center gap-2">
              <button className="ghost-button aspect-square px-3" onClick={toggleTheme} title="Toggle theme">
                {darkMode ? '☼' : '☾'}
              </button>
              <motion.button whileTap={{ scale: 0.94 }} className="ghost-button aspect-square px-3" title="Notifications" onClick={() => setNotificationsOpen((open) => !open)}>✿</motion.button>
              <motion.button whileTap={{ scale: 0.94 }} className="ghost-button aspect-square px-3" title="Settings" onClick={() => setSettingsOpen(true)}>⚙</motion.button>
              {notificationsOpen && <NotificationsPanel onClose={() => setNotificationsOpen(false)} />}
            </div>
          </div>
          <Outlet />
        </main>
      </div>
      <AnimatePresence>
        {settingsOpen && <SettingsModal onClose={() => setSettingsOpen(false)} />}
      </AnimatePresence>
    </div>
  );
}
