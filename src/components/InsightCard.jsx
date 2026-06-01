import Card from './Card.jsx';

export default function InsightCard({ icon, title, children, className = '' }) {
  return (
    <Card className={className}>
      <div className="flex items-start gap-4">
        <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-violetSoft text-primary">{icon}</div>
        <div>
          <h3 className="font-black text-ink">{title}</h3>
          <div className="mt-2 text-sm leading-6 text-muted">{children}</div>
        </div>
      </div>
    </Card>
  );
}
