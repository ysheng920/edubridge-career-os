import { Bell, ChevronDown, Download } from 'lucide-react';
import Avatar from './Avatar.jsx';
import Button from './Button.jsx';

export default function TopHeader({ user, actionLabel, actionIcon = <Download size={17} />, actions, notificationCount = 2 }) {
  return (
    <header className="sticky top-0 z-10 flex h-24 items-center justify-end gap-5 border-b border-slate-200/70 bg-white/80 px-8 backdrop-blur">
      {actions || (actionLabel && <Button className="py-2.5">{actionIcon}{actionLabel}</Button>)}
      <button className="relative rounded-lg p-2 text-ink hover:bg-slate-50">
        <Bell size={20} />
        <span className="absolute right-1 top-1 grid h-4 w-4 place-items-center rounded-full bg-rose-500 text-[10px] font-black text-white">{notificationCount}</span>
      </button>
      <div className="flex items-center gap-3">
        <Avatar src={user?.avatar} name={user?.name} />
        <div className="leading-tight">
          <div className="font-black text-ink">{user?.name}</div>
          <div className="text-sm font-medium text-muted">{user?.subtitle}</div>
        </div>
        <ChevronDown size={18} />
      </div>
    </header>
  );
}
