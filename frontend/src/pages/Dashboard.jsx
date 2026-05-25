import { Cell, Line, LineChart, Pie, PieChart, Bar, BarChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import Header from '../components/Header.jsx';
import SummaryCard from '../components/SummaryCard.jsx';
import ProgressBar from '../components/ProgressBar.jsx';
import { categories, lineData, weeklyData } from '../utils/mockData.js';

const summary = [
  { title: 'Total Balance', amount: 145600, change: '+12% from last month', icon: '♡', tone: 'bg-blush/55' },
  { title: 'Monthly Income', amount: 59000, change: '+6% gentle growth', icon: '₹', tone: 'bg-powder/55' },
  { title: 'Monthly Expense', amount: 32500, change: '-4% more mindful', icon: '✎', tone: 'bg-beige/55' },
  { title: 'Savings', amount: 26500, change: '45% of income saved', icon: '✿', tone: 'bg-cream/75' }
];

export default function Dashboard() {
  return (
    <div className="space-y-6">
      <Header />
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {summary.map((item) => <SummaryCard key={item.title} {...item} />)}
      </section>

      <section className="grid gap-5 xl:grid-cols-[1.3fr_0.7fr]">
        <div className="glass-card p-5">
          <h2 className="font-playfair text-3xl">Monthly spending</h2>
          <div className="mt-6 h-72">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={lineData}>
                <XAxis dataKey="month" tickLine={false} axisLine={false} />
                <YAxis tickLine={false} axisLine={false} />
                <Tooltip />
                <Line type="monotone" dataKey="income" stroke="#BFD2F5" strokeWidth={4} dot={false} />
                <Line type="monotone" dataKey="spending" stroke="#4F79BE" strokeWidth={4} dot={{ fill: '#F6D6DD', strokeWidth: 2 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="glass-card p-5">
          <h2 className="font-playfair text-3xl">Category mix</h2>
          <div className="mt-6 h-72">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={categories.slice(0, 5)} dataKey="spent" nameKey="name" innerRadius={62} outerRadius={95} paddingAngle={5}>
                  {categories.slice(0, 5).map((entry) => <Cell key={entry.name} fill={entry.color} />)}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </section>

      <section className="grid gap-5 xl:grid-cols-[0.9fr_1.1fr]">
        <div className="glass-card p-5">
          <h2 className="font-playfair text-3xl">Weekly rhythm</h2>
          <div className="mt-6 h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={weeklyData}>
                <XAxis dataKey="day" tickLine={false} axisLine={false} />
                <YAxis tickLine={false} axisLine={false} />
                <Tooltip />
                <Bar dataKey="amount" fill="#F6D6DD" radius={[16, 16, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="glass-card p-5">
          <h2 className="font-playfair text-3xl">Expense categories</h2>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {categories.map((item) => {
              const percent = Math.round((item.spent / item.limit) * 100);
              return (
                <article key={item.name} className="rounded-[24px] bg-white/55 p-4 dark:bg-white/10">
                  <div className="mb-3 flex items-center justify-between">
                    <span className="font-bold">{item.icon} {item.name}</span>
                    <span className="text-sm text-muted dark:text-cream/70">₹{item.spent.toLocaleString('en-IN')}</span>
                  </div>
                  <ProgressBar value={percent} color={item.color === '#FAF5F0' ? '#4F79BE' : item.color} />
                  <p className="mt-2 text-xs font-bold text-blue dark:text-powder">{percent}% of planned spend</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="glass-card p-5">
        <h2 className="font-playfair text-3xl">AI insights</h2>
        <div className="mt-4 grid gap-3 md:grid-cols-2">
          <p className="rounded-[24px] bg-blush/60 p-4 font-bold dark:bg-white/10">You spent 20% more on food this month.</p>
          <p className="rounded-[24px] bg-powder/60 p-4 font-bold dark:bg-white/10">Your transportation expenses decreased by 15%.</p>
        </div>
      </section>
    </div>
  );
}
