import { X } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import Logo from './Logo.jsx';
import ProgressBar from './ProgressBar.jsx';

function SidebarNav({ items, onClose }) {
  return (
    <nav className="mt-5 flex-1 space-y-1 overflow-y-auto custom-scroll pr-1">
      {items.map(({ label: itemLabel, icon: Icon, to, badge, dividerBefore }) => (
        <div key={itemLabel}>
          {dividerBefore ? <div className="mx-2 my-3 h-px bg-slate-200/80" /> : null}
          <NavLink
            to={to}
            onClick={onClose}
            className={({ isActive }) =>
              `relative flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-bold transition ${
                isActive ? 'bg-violetSoft text-primary shadow-sm' : 'text-ink/75 hover:bg-slate-50 hover:text-primary'
              }`
            }
          >
            {({ isActive }) => (
              <>
                {isActive ? <div className="absolute left-0 top-0 bottom-0 w-1 rounded-l-lg bg-primary" /> : null}
                <Icon size={18} />
                <span className="flex-1">{itemLabel}</span>
                {badge ? <span className="rounded-md bg-primary px-2 py-0.5 text-[10px] text-white">{badge}</span> : null}
              </>
            )}
          </NavLink>
        </div>
      ))}
    </nav>
  );
}

export default function Sidebar({ title = 'EduBridge', subtitle = 'Career OS', label, items, sections, footer, showDefaultFooter = true, isOpen = false, onClose = () => {} }) {
  const navContent = sections ? (
    <div className="mt-9 flex-1 overflow-y-auto custom-scroll pr-1">
      {sections.map((section) => (
        <section key={section.label || section.items.map((item) => item.label).join('-')} className="mb-7">
          {section.label ? <div className="mb-3 text-xs font-bold uppercase tracking-wide text-muted">{section.label}</div> : null}
          <SidebarNav items={section.items} onClose={onClose} />
        </section>
      ))}
    </div>
  ) : (
    <>
      <div className="mt-9 text-xs font-bold uppercase tracking-wide text-muted">{label}</div>
      <SidebarNav items={items} onClose={onClose} />
    </>
  );

  const footerContent = footer || (showDefaultFooter ? (
    <div className="rounded-xl border border-primary/25 bg-gradient-to-br from-white to-violetSoft p-4">
      <div className="text-sm font-black text-ink">Profile Completeness</div>
      <div className="mt-2 text-3xl font-black text-primary">80%</div>
      <ProgressBar value={80} className="mt-3" />
      <p className="mt-4 text-xs leading-5 text-muted">Keep adding evidence to improve accuracy.</p>
    </div>
  ) : null);

  return (
    <>
      {isOpen ? <div className="fixed inset-0 z-30 bg-slate-900/30 backdrop-blur-sm lg:hidden" onClick={onClose} /> : null}
      <aside
        className={`fixed left-0 top-0 z-40 flex h-screen w-64 flex-col border-r border-slate-200/80 bg-white px-5 py-6 shadow-xl transition-transform duration-300 lg:z-20 lg:bg-white/92 lg:shadow-none lg:backdrop-blur ${
          isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <button onClick={onClose} className="absolute right-4 top-4 rounded-lg p-1.5 text-muted hover:bg-slate-50 lg:hidden" aria-label="Close menu">
          <X size={20} />
        </button>
        <Logo title={title} subtitle={subtitle} />
        {navContent}
        {footerContent ? <div className="mt-4">{footerContent}</div> : null}
      </aside>
    </>
  );
}
