import logoImg from './logo.jpg';

export default function Logo({ compact = false, title = 'EduBridge', subtitle = 'Career OS' }) {
  return (
    <div className="flex items-center gap-3">
      <img
        src={logoImg}
        alt="EduBridge Logo"
        className="h-11 w-11 rounded-xl object-cover ring-1 ring-primary/20 shadow-sm shrink-0"
      />
      {!compact && (
        <div className="leading-tight">
          <div className="text-xl font-black tracking-tight text-ink">{title}</div>
          <div className="text-sm font-semibold text-ink/80">{subtitle}</div>
        </div>
      )}
    </div>
  );
}
