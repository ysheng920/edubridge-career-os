import { CalendarDays, RotateCcw, Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import Button from '../../components/Button.jsx';
import Card from '../../components/Card.jsx';
import DataTable from '../../components/DataTable.jsx';
import PageHeader from '../../components/employer/PageHeader.jsx';
import StatusBadge from '../../components/employer/StatusBadge.jsx';
import { useEmployerPortal } from '../../context/EmployerPortalContext.jsx';

export default function Shortlisted() {
  const { applications, returnToApplicants, scheduleInterview } = useEmployerPortal();
  const [search, setSearch] = useState('');
  const rows = useMemo(
    () =>
      applications.filter((application) => {
        if (application.stage !== 'Shortlisted') {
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
        title="Shortlisted"
        description="Keep promising candidates warm, monitor shortlisted capacity across jobs and promote them into interview loops when ready."
      />

      <Card className="rounded-[28px]">
        <label className="flex h-12 items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 text-sm text-muted">
          <Search size={18} />
          <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search shortlisted candidates..." className="w-full border-0 bg-transparent outline-none" />
        </label>
      </Card>

      <Card className="rounded-[28px] p-0">
        <DataTable
          columns={['Candidate', 'Role', 'Reason', 'Status', 'Actions']}
          rows={rows}
          renderRow={(application) => (
            <tr key={application.id} className="border-b border-slate-100 text-sm last:border-b-0">
              <td className="px-5 py-4">
                <div className="font-bold text-ink">{application.candidate.name}</div>
                <div className="mt-1 text-xs text-muted">{application.candidate.headline}</div>
              </td>
              <td className="px-5 py-4 text-ink">{application.job.title}</td>
              <td className="px-5 py-4 text-muted">High match score and role-aligned project evidence.</td>
              <td className="px-5 py-4"><StatusBadge status={application.stage} /></td>
              <td className="px-5 py-4">
                <div className="flex gap-2">
                  <Button variant="outline" className="rounded-lg px-3 py-2 text-xs" onClick={() => scheduleInterview(application.id)}>
                    <CalendarDays size={14} />
                    Schedule
                  </Button>
                  <Button variant="ghost" className="rounded-lg px-3 py-2 text-xs" onClick={() => returnToApplicants(application.id)}>
                    <RotateCcw size={14} />
                    Return
                  </Button>
                </div>
              </td>
            </tr>
          )}
        />
      </Card>
    </div>
  );
}
