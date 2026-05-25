const notifications = [
  'You spent 80% of your shopping budget 🌸',
  'Monthly report ready',
  'Vacation Fund is past halfway',
  'Food spending is 20% higher this month'
];

export default function NotificationsPanel({ onClose }) {
  return (
    <div className="absolute right-0 top-14 z-40 w-[min(24rem,calc(100vw-2rem))] glass-card p-4">
      <div className="mb-3 flex items-center justify-between">
        <h2 className="font-playfair text-2xl">Notifications</h2>
        <button className="ghost-button px-3 py-2" onClick={onClose}>×</button>
      </div>
      <div className="space-y-3">
        {notifications.map((item) => (
          <div key={item} className="rounded-2xl bg-white/60 p-3 text-sm font-bold dark:bg-white/10">{item}</div>
        ))}
      </div>
    </div>
  );
}
