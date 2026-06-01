import { Landmark } from 'lucide-react';

export default function Logo({ compact = false, title = 'EduBridge', subtitle = 'Career OS' }) {
  return (
    <div className="flex items-center gap-3">
      <div className="grid h-11 w-11 place-items-center rounded-xl bg-white text-primary ring-1 ring-primary/20">
        <Landmark size={28} strokeWidth={1.8} />
      </div>
      {!compact && (
        <div className="leading-tight">
          <div className="text-xl font-black tracking-tight text-ink">{title}</div>
          <div className="text-sm font-semibold text-ink/80">{subtitle}</div>
        </div>
      )}
    </div>
  );
}
