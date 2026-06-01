import { Grid2X2, List, Search, SlidersHorizontal } from 'lucide-react';
import Button from './Button.jsx';

export default function SearchFilterBar({ placeholder = 'Search...', filters = [], showView = true }) {
  return (
    <div className="flex items-center gap-4">
      <label className="flex h-12 min-w-0 flex-1 items-center gap-3 rounded-lg border border-slate-200 bg-white px-4 text-muted shadow-sm">
        <Search size={18} />
        <input className="w-full border-0 bg-transparent text-sm outline-none" placeholder={placeholder} />
      </label>
      <Button variant="outline" className="h-12 py-0"><SlidersHorizontal size={17} />Filters <span className="rounded-full bg-violetSoft px-2 py-0.5 text-xs">2</span></Button>
      {filters.map((filter) => (
        <select key={filter.label} className="h-12 rounded-lg border border-slate-200 bg-white px-4 text-sm font-bold text-ink shadow-sm">
          {filter.options.map((option) => <option key={option}>{option}</option>)}
        </select>
      ))}
      {showView && (
        <div className="flex h-12 rounded-lg border border-slate-200 bg-white p-1 shadow-sm">
          <button className="rounded-md bg-violetSoft px-3 text-primary"><List size={18} /></button>
          <button className="rounded-md px-3 text-muted hover:text-primary"><Grid2X2 size={18} /></button>
        </div>
      )}
    </div>
  );
}
