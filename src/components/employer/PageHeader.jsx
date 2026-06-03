export default function PageHeader({ eyebrow, title, description, actions }) {
  return (
    <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
      <div>
        {eyebrow ? <div className="text-xs font-black uppercase tracking-[0.24em] text-primary">{eyebrow}</div> : null}
        <h1 className="mt-2 text-[2rem] font-black tracking-[-0.03em] text-ink">{title}</h1>
        <p className="mt-2 max-w-3xl text-[15px] text-muted">{description}</p>
      </div>
      {actions ? <div className="flex flex-wrap items-center gap-3">{actions}</div> : null}
    </div>
  );
}
