import { Bell, ChevronDown, Download, Menu } from 'lucide-react';
import Avatar from './Avatar.jsx';
import Button from './Button.jsx';

export default function TopHeader({
  user,
  actionLabel,
  actionIcon = <Download size={17} />,
  actions,
  notificationCount = 2,
  onMenuClick,
  title,
  subtitle,
}) {
  return (
    <header className="sticky top-0 z-50 flex h-24 items-center justify-between gap-5 border-b border-slate-200/70 bg-white/80 px-4 backdrop-blur sm:px-8">
      <div className="flex items-center gap-4">
        <button onClick={onMenuClick} className="rounded-lg p-2 text-ink hover:bg-slate-50 lg:hidden" aria-label="Open menu">
          <Menu size={24} />
        </button>
        <div className="hidden lg:block min-w-0">
          {title ? (
            <>
              <h1 className="truncate text-xl font-black tracking-tight text-ink sm:text-2xl">{title}</h1>
              {subtitle ? <p className="mt-1 truncate text-xs text-muted">{subtitle}</p> : null}
            </>
          ) : null}
        </div>
      </div>

      <div className="ml-auto flex shrink-0 items-center gap-3 sm:gap-5">
        {actions || (actionLabel ? <Button className="py-2 px-3 text-xs sm:px-4 sm:py-2.5 sm:text-sm">{actionIcon}{actionLabel}</Button> : null)}
        <button className="relative rounded-lg p-2 text-ink hover:bg-slate-50">
          <Bell size={20} />
          <span className="absolute right-1 top-1 grid h-4 w-4 place-items-center rounded-full bg-rose-500 text-[10px] font-black text-white">{notificationCount}</span>
        </button>
        <div className="flex items-center gap-2 sm:gap-3">
          <Avatar src={user?.avatar} name={user?.name} />
          <div className="hidden leading-tight sm:block">
            <div className="font-black text-ink">{user?.name}</div>
            <div className="text-sm font-medium text-muted">{user?.subtitle}</div>
          </div>
          <ChevronDown size={18} className="hidden text-muted sm:block" />
        </div>
      </div>
    </header>
  );
}
