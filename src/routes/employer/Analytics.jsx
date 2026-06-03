import { Bar, BarChart, CartesianGrid, Cell, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import Card from '../../components/Card.jsx';
import PageHeader from '../../components/employer/PageHeader.jsx';
import StatCard from '../../components/StatCard.jsx';
import { useEmployerPortal } from '../../context/EmployerPortalContext.jsx';

const colors = ['#5b35f5', '#2bbf8d', '#fdba74', '#fb7185', '#94a3b8'];

export default function Analytics() {
  const { applications, dashboardStats, jobs } = useEmployerPortal();
  const statusData = ['Draft', 'Published', 'Active', 'Closed', 'Archived'].map((status) => ({
    name: status,
    value: jobs.filter((job) => job.status === status).length,
  }));

  const pipelineData = [
    { name: 'Applicants', value: dashboardStats.totalApplicants },
    { name: 'Shortlisted', value: dashboardStats.shortlisted },
    { name: 'Interviews', value: dashboardStats.interviews },
    { name: 'Hired', value: dashboardStats.hired },
  ];

  const jobPerformance = jobs.slice(0, 5).map((job) => ({
    name: job.title.length > 18 ? `${job.title.slice(0, 18)}...` : job.title,
    applicants: job.applicantCount,
    hires: job.hiredCount,
  }));

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Employer Portal"
        title="Analytics"
        description="Measure pipeline movement, understand job status distribution and evaluate which roles are converting best."
      />

      <div className="grid gap-4 xl:grid-cols-3">
        <StatCard label="Live Pipeline" value={dashboardStats.totalApplicants} helper={`${dashboardStats.interviews} interviews in progress`} />
        <StatCard label="Published Reach" value={dashboardStats.publishedJobs + dashboardStats.activeJobs} helper="Jobs visible across employer workflows" tone="green" />
        <StatCard label="Hire Rate" value={`${dashboardStats.conversionRate}%`} helper={`${applications.length} total applications tracked`} tone="orange" progress={dashboardStats.conversionRate} />
      </div>

      <div className="grid gap-6 xl:grid-cols-2">
        <Card className="rounded-[28px]">
          <h2 className="text-xl font-black text-ink">Pipeline Conversion</h2>
          <div className="mt-5 h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={pipelineData}>
                <CartesianGrid stroke="#e5e7eb" vertical={false} />
                <XAxis dataKey="name" tickLine={false} axisLine={false} />
                <YAxis tickLine={false} axisLine={false} />
                <Tooltip />
                <Bar dataKey="value" radius={[10, 10, 0, 0]} fill="#5b35f5" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card className="rounded-[28px]">
          <h2 className="text-xl font-black text-ink">Job Status Mix</h2>
          <div className="mt-5 h-80">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={statusData} dataKey="value" nameKey="name" innerRadius={80} outerRadius={120} paddingAngle={3}>
                  {statusData.map((entry, index) => <Cell key={entry.name} fill={colors[index % colors.length]} />)}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      <Card className="rounded-[28px]">
        <h2 className="text-xl font-black text-ink">Top Job Performance</h2>
        <div className="mt-5 h-80">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={jobPerformance}>
              <CartesianGrid stroke="#e5e7eb" vertical={false} />
              <XAxis dataKey="name" tickLine={false} axisLine={false} />
              <YAxis tickLine={false} axisLine={false} />
              <Tooltip />
              <Bar dataKey="applicants" fill="#5b35f5" radius={[10, 10, 0, 0]} />
              <Bar dataKey="hires" fill="#2bbf8d" radius={[10, 10, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </Card>
    </div>
  );
}
