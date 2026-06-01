export default function Tabs({ tabs, active, onChange }) {
  return (
    <div className="flex border-b border-slate-200">
      {tabs.map((tab) => (
        <button
          key={tab}
          onClick={() => onChange(tab)}
          className={`px-4 py-3 text-sm font-bold transition ${active === tab ? 'border-b-2 border-primary text-primary' : 'text-muted hover:text-primary'}`}
        >
          {tab}
        </button>
      ))}
    </div>
  );
}
