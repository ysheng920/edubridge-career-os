import { CalendarDays, Search, ShieldCheck } from 'lucide-react';
import { useMemo, useState } from 'react';
import Button from '../../components/Button.jsx';
import Card from '../../components/Card.jsx';
import DataTable from '../../components/DataTable.jsx';
import PageHeader from '../../components/employer/PageHeader.jsx';
import StatusBadge from '../../components/employer/StatusBadge.jsx';
import { useEmployerPortal } from '../../context/EmployerPortalContext.jsx';

export default function Applicants() {
  const { applications, scheduleInterview, shortlistApplicant } = useEmployerPortal();
  const [search, setSearch] = useState('');
  const rows = useMemo(
    () =>
      applications.filter((application) => {
        if (!['Applied', 'Invited'].includes(application.stage)) {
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
        title="Applicants"
        description="Review inbound applicants, assess match quality and move high-potential candidates into shortlist or interview stages."
      />

      <Card className="rounded-[28px]">
        <label className="flex h-12 items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 text-sm text-muted">
          <Search size={18} />
          <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search applicants by name or job title..." className="w-full border-0 bg-transparent outline-none" />
        </label>
      </Card>

      <Card className="rounded-[28px] p-0">
        <DataTable
          columns={['Candidate', 'Role', 'Match', 'Source', 'Status', 'Actions']}
          rows={rows}
          renderRow={(application) => (
            <tr key={application.id} className="border-b border-slate-100 text-sm last:border-b-0">
              <td className="px-5 py-4">
                <div className="font-bold text-ink">{application.candidate.name}</div>
                <div className="mt-1 text-xs text-muted">{application.candidate.university}</div>
              </td>
              <td className="px-5 py-4 text-ink">{application.job.title}</td>
              <td className="px-5 py-4 text-ink">{application.matchScore}%</td>
              <td className="px-5 py-4 text-muted">{application.source}</td>
              <td className="px-5 py-4"><StatusBadge status={application.stage} /></td>
              <td className="px-5 py-4">
                <div className="flex gap-2">
                  <Button variant="outline" className="rounded-lg px-3 py-2 text-xs" onClick={() => shortlistApplicant(application.id)}>
                    <ShieldCheck size={14} />
                    Shortlist
                  </Button>
                  <Button variant="ghost" className="rounded-lg px-3 py-2 text-xs" onClick={() => scheduleInterview(application.id)}>
                    <CalendarDays size={14} />
                    Interview
                  </Button>
                </div>
              </td>
            </tr>
          )}
        />
      </Card>

      {!rows.length ? (
        <Card className="rounded-[28px] text-center">
          <div className="text-xl font-black text-ink">No applicants awaiting review</div>
          <p className="mt-2 text-sm text-muted">New applicants from Talent Search or published jobs will appear here automatically.</p>
        </Card>
      ) : null}
    </div>
  );
}
