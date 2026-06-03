import { ArrowRight, BriefcaseBusiness, CheckCheck, FileSearch, Sparkles, UsersRound } from 'lucide-react';
import { Link } from 'react-router-dom';
import Button from '../../components/Button.jsx';
import Card from '../../components/Card.jsx';
import DataTable from '../../components/DataTable.jsx';
import StatCard from '../../components/StatCard.jsx';
import PageHeader from '../../components/employer/PageHeader.jsx';
import StatusBadge from '../../components/employer/StatusBadge.jsx';
import { useEmployerPortal } from '../../context/EmployerPortalContext.jsx';

export default function Dashboard() {
  const { applications, dashboardStats, jobs } = useEmployerPortal();
  const recentJobs = jobs.slice(0, 4);
  const urgentApplications = applications.filter((application) => ['Applied', 'Interview'].includes(application.stage)).slice(0, 4);

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Employer Portal"
        title="Hiring Dashboard"
        description="Monitor the full hiring funnel, track live job health and keep the workflow moving from published roles to successful hires."
        actions={<Link to="/employer/jobs"><Button>Create New Job</Button></Link>}
      />

      <div className="grid gap-4 xl:grid-cols-4">
        <StatCard icon={<BriefcaseBusiness size={24} />} label="Active Jobs" value={dashboardStats.activeJobs} helper={`${dashboardStats.publishedJobs} published and visible`} tone="green" />
        <StatCard icon={<UsersRound size={24} />} label="Applicants" value={dashboardStats.totalApplicants} helper={`${dashboardStats.shortlisted} currently shortlisted`} />
        <StatCard icon={<FileSearch size={24} />} label="Interviews" value={dashboardStats.interviews} helper="Upcoming and completed loops" tone="orange" />
        <StatCard icon={<CheckCheck size={24} />} label="Conversion" value={`${dashboardStats.conversionRate}%`} helper={`${dashboardStats.hired} hires this cycle`} tone="green" progress={dashboardStats.conversionRate} />
      </div>

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1.1fr)_420px]">
        <Card className="rounded-[28px]">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h2 className="text-xl font-black text-ink">Recent Jobs</h2>
              <p className="mt-1 text-sm text-muted">Every published or active job feeds the rest of the employer workflow automatically.</p>
            </div>
            <Link to="/employer/jobs" className="text-sm font-bold text-primary">Manage Jobs</Link>
          </div>
          <div className="mt-5">
            <DataTable
              columns={['Role', 'Status', 'Applicants', 'Interviews', 'Updated']}
              rows={recentJobs}
              renderRow={(job) => (
                <tr key={job.id} className="border-b border-slate-100 text-sm last:border-b-0">
                  <td className="px-5 py-4">
                    <div className="font-bold text-ink">{job.title}</div>
                    <div className="mt-1 text-xs text-muted">{job.department} • {job.employmentType}</div>
                  </td>
                  <td className="px-5 py-4"><StatusBadge status={job.status} /></td>
                  <td className="px-5 py-4 text-ink">{job.applicantCount}</td>
                  <td className="px-5 py-4 text-ink">{job.interviewCount}</td>
                  <td className="px-5 py-4 text-muted">{job.updatedAt}</td>
                </tr>
              )}
            />
          </div>
        </Card>

        <Card className="rounded-[28px]">
          <div className="flex items-center gap-3">
            <div className="grid h-12 w-12 place-items-center rounded-2xl bg-violetSoft text-primary"><Sparkles size={22} /></div>
            <div>
              <h2 className="text-xl font-black text-ink">Hiring Pulse</h2>
              <p className="mt-1 text-sm text-muted">Fast signals on what needs attention next.</p>
            </div>
          </div>
          <div className="mt-6 space-y-4">
            {urgentApplications.map((application) => (
              <div key={application.id} className="rounded-2xl border border-slate-200 bg-white px-4 py-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="font-black text-ink">{application.candidate.name}</div>
                    <div className="mt-1 text-sm text-muted">{application.job.title}</div>
                  </div>
                  <StatusBadge status={application.stage} />
                </div>
                <div className="mt-3 text-sm text-muted">Source: {application.source} • Match score: {application.matchScore}%</div>
              </div>
            ))}
          </div>
          <div className="mt-5 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-4 text-sm text-emerald-700">
            Publishing or changing a job status updates counts here immediately, and candidate stage transitions flow across Applicants, Shortlisted, Interviews and Hired.
          </div>
          <Link to="/employer/applicants" className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-primary">
            Review applicant pipeline
            <ArrowRight size={15} />
          </Link>
        </Card>
      </div>
    </div>
  );
}
