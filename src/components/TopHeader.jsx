import { Bell, ChevronDown, Download, Menu } from 'lucide-react';
import Avatar from './Avatar.jsx';
import Button from './Button.jsx';

export default function TopHeader({ user, actionLabel, actionIcon = <Download size={17} />, onMenuClick }) {
  return (
    <header className="sticky top-0 z-10 flex h-24 items-center justify-between lg:justify-end gap-5 border-b border-slate-200/70 bg-white/80 px-4 sm:px-8 backdrop-blur">
      <button
        onClick={onMenuClick}
        className="rounded-lg p-2 text-ink hover:bg-slate-50 lg:hidden focus:outline-none"
        aria-label="Open menu"
      >
        <Menu size={24} />
      </button>

      <div className="flex items-center gap-3 sm:gap-5">
        {actionLabel && (
          <Button className="py-2 px-3 sm:py-2.5 sm:px-4 text-xs sm:text-sm flex items-center gap-1.5">
            {actionIcon}
            <span>{actionLabel}</span>
          </Button>
        )}
        <button className="relative rounded-lg p-2 text-ink hover:bg-slate-50">
          <Bell size={20} />
          <span className="absolute right-1 top-1 grid h-4 w-4 place-items-center rounded-full bg-rose-500 text-[10px] font-black text-white">2</span>
        </button>
        <div className="flex items-center gap-2 sm:gap-3">
          <Avatar src={user?.avatar} name={user?.name} />
          <div className="leading-tight hidden sm:block">
            <div className="font-black text-ink">{user?.name}</div>
            <div className="text-sm font-medium text-muted">{user?.subtitle}</div>
          </div>
          <ChevronDown size={18} className="hidden sm:block text-muted" />
        </div>
      </div>
    </header>
  );
}

