import Card from './Card.jsx';
import ProgressBar from './ProgressBar.jsx';

export default function StatCard({ icon, label, value, helper, tone = 'primary', progress, className = '' }) {
  return (
    <Card className={`flex items-center gap-4 ${className}`}>
      {icon && <div className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-violetSoft text-primary">{icon}</div>}
      <div className="min-w-0 flex-1">
        <div className="text-sm font-bold text-ink">{label}</div>
        <div className="mt-1 text-4xl font-black leading-none text-ink">{value}</div>
        {helper && <div className={`mt-2 text-sm font-bold ${tone === 'red' ? 'text-rose-600' : tone === 'orange' ? 'text-orange-600' : tone === 'green' ? 'text-emerald-600' : 'text-muted'}`}>{helper}</div>}
        {typeof progress === 'number' && <ProgressBar value={progress} tone={tone} className="mt-3" />}
      </div>
    </Card>
  );
}
