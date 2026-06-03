import { BriefcaseBusiness, Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import Card from '../../components/Card.jsx';
import DataTable from '../../components/DataTable.jsx';
import PageHeader from '../../components/employer/PageHeader.jsx';
import StatusBadge from '../../components/employer/StatusBadge.jsx';
import { useEmployerPortal } from '../../context/EmployerPortalContext.jsx';

export default function Hired() {
  const { applications } = useEmployerPortal();
  const [search, setSearch] = useState('');
  const rows = useMemo(
    () =>
      applications.filter((application) => {
        if (application.stage !== 'Hired') {
          return false;
        }

        return !search || `${application.candidate.name} ${application.job.title}`.toLowerCase().includes(search.toLowerCase());
      }),
    [applications, search],
  );

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Employer Portal"
        title="Hired"
        description="Track successful hires, review the roles they came from and monitor final-stage outcomes across the hiring funnel."
      />

      <Card className="rounded-[28px]">
        <label className="flex h-12 items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 text-sm text-muted">
          <Search size={18} />
          <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search hires..." className="w-full border-0 bg-transparent outline-none" />
        </label>
      </Card>

      {rows.length ? (
        <Card className="rounded-[28px] p-0">
          <DataTable
            columns={['Candidate', 'Role', 'Hired On', 'Origin', 'Status']}
            rows={rows}
            renderRow={(application) => (
              <tr key={application.id} className="border-b border-slate-100 text-sm last:border-b-0">
                <td className="px-5 py-4">
                  <div className="font-bold text-ink">{application.candidate.name}</div>
                  <div className="mt-1 text-xs text-muted">{application.candidate.university}</div>
                </td>
                <td className="px-5 py-4 text-ink">{application.job.title}</td>
                <td className="px-5 py-4 text-muted">{application.hiredOn || '2026-06-04'}</td>
                <td className="px-5 py-4 text-muted">{application.source}</td>
                <td className="px-5 py-4"><StatusBadge status={application.stage} /></td>
              </tr>
            )}
          />
        </Card>
      ) : (
        <Card className="rounded-[28px] text-center">
          <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-violetSoft text-primary"><BriefcaseBusiness size={28} /></div>
          <div className="mt-4 text-xl font-black text-ink">No hires recorded yet</div>
          <p className="mt-2 text-sm text-muted">Candidates moved from Interviews to Hired will appear here automatically.</p>
        </Card>
      )}
    </div>
  );
}
