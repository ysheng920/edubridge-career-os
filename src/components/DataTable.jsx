export default function DataTable({ columns, rows, renderRow }) {
  return (
    <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white custom-scroll">
      <table className="w-full border-collapse text-left">
        <thead className="bg-white text-xs font-black text-ink">
          <tr>{columns.map((column) => <th key={column} className="border-b border-slate-200 px-5 py-4">{column}</th>)}</tr>
        </thead>
        <tbody>{rows.map(renderRow)}</tbody>
      </table>
    </div>
  );
}
