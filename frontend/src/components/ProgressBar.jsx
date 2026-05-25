export default function ProgressBar({ value, color = '#4F79BE' }) {
  const width = Math.min(Math.max(value, 0), 100);
  return (
    <div className="h-3 overflow-hidden rounded-full bg-white/80 dark:bg-night/70">
      <div className="h-full rounded-full transition-all duration-700" style={{ width: `${width}%`, backgroundColor: color }} />
    </div>
  );
}
