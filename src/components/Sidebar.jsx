import { NavLink } from 'react-router-dom';
import Logo from './Logo.jsx';
import ProgressBar from './ProgressBar.jsx';

function SidebarNav({ items }) {
  return (
    <nav className="mt-5 flex-1 space-y-1">
      {items.map(({ label: itemLabel, icon: Icon, to, badge }) => (
        <NavLink
          key={itemLabel}
          to={to}
          className={({ isActive }) =>
            `flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-bold transition ${
              isActive ? 'bg-violetSoft text-primary shadow-sm' : 'text-ink/75 hover:bg-slate-50 hover:text-primary'
            }`
          }
        >
          <Icon size={18} />
          <span className="flex-1">{itemLabel}</span>
          {badge && <span className="rounded-md bg-primary px-2 py-0.5 text-[10px] text-white">{badge}</span>}
        </NavLink>
      ))}
    </nav>
  );
}

export default function Sidebar({ title = 'EduBridge', subtitle = 'Career OS', label, items, sections, footer }) {
  return (
    <aside className="fixed left-0 top-0 z-20 flex h-screen w-64 flex-col border-r border-slate-200/80 bg-white/92 px-5 py-6 backdrop-blur">
      <Logo title={title} subtitle={subtitle} />
      {sections ? (
        <div className="mt-9 flex-1 overflow-y-auto custom-scroll pr-1">
          {sections.map((section) => (
            <section key={section.label || section.items.map((item) => item.label).join('-')} className="mb-7">
              {section.label ? <div className="mb-3 text-xs font-bold uppercase tracking-wide text-muted">{section.label}</div> : null}
              <SidebarNav items={section.items} />
            </section>
          ))}
        </div>
      ) : (
        <>
          <div className="mt-9 text-xs font-bold uppercase tracking-wide text-muted">{label}</div>
          <SidebarNav items={items} />
        </>
      )}
      {footer || (
        <div className="rounded-xl border border-primary/25 bg-gradient-to-br from-white to-violetSoft p-4">
          <div className="text-sm font-black text-ink">Profile Completeness</div>
          <div className="mt-2 text-3xl font-black text-primary">80%</div>
          <ProgressBar value={80} className="mt-3" />
          <p className="mt-4 text-xs leading-5 text-muted">Keep adding evidence to improve accuracy.</p>
        </div>
      )}
    </aside>
  );
}
