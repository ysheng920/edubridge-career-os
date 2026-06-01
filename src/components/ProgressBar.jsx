export default function ProgressBar({ value, tone = 'primary', className = '' }) {
  const colors = {
    primary: 'bg-primary',
    green: 'bg-emerald-500',
    orange: 'bg-orange-500',
    red: 'bg-rose-500',
    blue: 'bg-blue-500',
  };

  return (
    <div className={`h-2.5 overflow-hidden rounded-full bg-slate-100 ${className}`}>
      <div className={`h-full rounded-full ${colors[tone]}`} style={{ width: `${value}%` }} />
    </div>
  );
}
