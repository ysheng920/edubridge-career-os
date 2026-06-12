import {
  AlertTriangle,
  ArrowRight,
  BarChart3,
  BookOpenCheck,
  CalendarDays,
  ChevronDown,
  Cloud,
  Code2,
  Download,
  GraduationCap,
  Info,
  MoreVertical,
  ShieldCheck,
  Sparkles,
  UsersRound,
} from 'lucide-react';
import {
  Area,
  AreaChart,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import Badge from '../../components/Badge.jsx';
import Button from '../../components/Button.jsx';
import Card from '../../components/Card.jsx';
import ProgressBar from '../../components/ProgressBar.jsx';

const readinessDistribution = [
  { name: 'High Readiness (75-100%)', value: 48, percent: 26, color: '#5f33e1' },
  { name: 'Moderate Readiness (50-74%)', value: 107, percent: 57, color: '#f59e0b' },
  { name: 'Need Support (0-49%)', value: 31, percent: 17, color: '#ef255f' },
];

const careerPaths = [
  ['Full-stack Developer', 76],
  ['Data / AI Analyst', 70],
  ['AI Application Developer', 64],
  ['Cloud Engineer', 52],
];

const trendData = [
  { month: 'May 2024', score: 60 },
  { month: 'Aug 2024', score: 62 },
  { month: 'Nov 2024', score: 65 },
  { month: 'Feb 2025', score: 67 },
  { month: 'May 2025', score: 70 },
  { month: 'May 2026', score: 72 },
];

const heatmapRows = [
  ['Programming Fundamentals', 78, 58, 35, 7, 'Good'],
  ['Database & SQL', 72, 44, 42, 14, 'Moderate'],
  ['AI / Data', 68, 40, 44, 16, 'Moderate'],
  ['Cloud & Deployment', 48, 18, 32, 50, 'High Gap'],
  ['Testing & CI/CD', 42, 14, 28, 53, 'High Gap'],
  ['Software Engineering', 55, 22, 44, 34, 'High Gap'],
  ['Communication', 70, 45, 40, 18, 'Moderate'],
  ['Career Readiness', 61, 28, 45, 27, 'Moderate'],
];

const supportStudents = [
  ['AF', 'Aiman Farhan', 'ID: 21ACB1234', 46, 'Cloud & Deployment', 'Cloud Bootcamp', 'High'],
  ['NM', 'Nur Izzati', 'ID: 21ACB1287', 49, 'Interview Readiness', 'Mock Interview Program', 'High'],
  ['TY', 'Tan Yi Xuan', 'ID: 21ACE1350', 52, 'Project Evidence', 'GitHub Portfolio Clinic', 'Medium'],
  ['JL', 'Jason Lee', 'ID: 21ACB1102', 54, 'Testing & CI/CD', 'Testing Workshop', 'Medium'],
  ['SR', 'Sarah Raj', 'ID: 21ACB1401', 56, 'AI / Data Skills', 'AI Mini Project Challenge', 'Medium'],
];

const recommendations = [
  ['Run Cloud Deployment Workshop', '62% of students have weak cloud/deployment evidence.', 'High', Cloud],
  ['Launch GitHub Portfolio Clinic', '44% of students have projects but lack documentation or visibility.', 'High', Code2],
  ['Organize Mock Interview Week', '31 students show low career readiness and interview confidence.', 'Medium', UsersRound],
  ['Add AI/RAG Mini Project Challenge', 'Increase applied AI skills and build industry-relevant portfolio.', 'Medium', Sparkles],
];

export default function StudentCohortAnalytics() {
  return (
    <div className="space-y-6">
      <div className="flex justify-end gap-3">
        <SelectBox value="2025/2026 Academic Year" />
        <Button variant="outline" className="h-11 border-primary/30 bg-white px-5 text-primary shadow-sm">
          <Download size={15} /> Export Report
        </Button>
      </div>

      <Card className="p-0">
        <div className="grid grid-cols-1 overflow-hidden xl:grid-cols-[1.02fr_0.72fr_1.34fr]">
          <div className="p-7">
            <div className="flex items-start gap-5">
              <span className="grid h-16 w-16 shrink-0 place-items-center rounded-full bg-gradient-to-br from-[#5f33e1] to-[#8b5cf6] text-white shadow-lg shadow-primary/20">
                <GraduationCap size={32} />
              </span>
              <div className="min-w-0">
                <div className="text-sm font-black text-[#24366f]">UTAR - Faculty of Information & Communication Technology</div>
                <h2 className="mt-1 text-2xl font-black text-ink">Bachelor of Computer Science</h2>
                <div className="mt-2 flex items-center gap-2">
                  <Badge tone="purple">Final Year Cohort</Badge>
                  <Sparkles size={14} className="text-primary" />
                </div>
              </div>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-5 lg:grid-cols-4">
              <CohortMeta icon={UsersRound} label="Cohort Size" value="186" helper="Students" />
              <CohortMeta icon={CalendarDays} label="Course Duration" value="3 Years" />
              <CohortMeta icon={GraduationCap} label="Year of Study" value="Final Year" />
              <CohortMeta icon={CalendarDays} label="Data as of" value="30 May 2026" />
            </div>
          </div>

          <div className="border-y border-slate-100 p-7 xl:border-x xl:border-y-0">
            <div className="flex items-center gap-2 text-sm font-black text-primary">
              <Sparkles size={16} /> AI Insight
            </div>
            <p className="mt-4 text-sm font-medium leading-6 text-[#24366f]">
              This cohort shows strong programming and project evidence, but weaker cloud deployment, testing, and interview readiness.
            </p>
            <Button variant="outline" className="mt-6 h-11 rounded-lg border-primary/35 px-6 text-primary">
              View Full Insight
            </Button>
          </div>

          <div className="grid grid-cols-2 divide-x divide-y divide-slate-100 p-0 lg:grid-cols-4 lg:divide-y-0">
            <OverviewMetric label="Average Readiness Score" value="72%" helper="+6% vs last year" tone="green" progress />
            <OverviewMetric label="High Readiness" value="48" helper="Students (26%)" tone="green" icon={UsersRound} />
            <OverviewMetric label="Moderate Readiness" value="107" helper="Students (57%)" tone="orange" icon={AlertTriangle} />
            <OverviewMetric label="Need Support" value="31" helper="Students (17%)" tone="red" icon={BarChart3} />
          </div>
        </div>
      </Card>

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-[0.9fr_0.9fr_1.25fr]">
        <Card>
          <h2 className="text-lg font-black text-ink">Readiness Distribution</h2>
          <div className="mt-5 grid items-center gap-5 lg:grid-cols-[190px_1fr] xl:grid-cols-1 2xl:grid-cols-[190px_1fr]">
            <div className="relative h-52">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={readinessDistribution} dataKey="value" innerRadius={58} outerRadius={92} startAngle={90} endAngle={-270}>
                    {readinessDistribution.map((entry) => <Cell key={entry.name} fill={entry.color} />)}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute inset-0 grid place-items-center text-center">
                <div>
                  <div className="text-3xl font-black text-ink">186</div>
                  <div className="text-xs font-bold text-muted">Students</div>
                </div>
              </div>
            </div>
            <div className="space-y-4">
              {readinessDistribution.map((item) => (
                <div key={item.name} className="flex items-center justify-between gap-3 text-sm font-bold text-[#24366f]">
                  <span className="flex min-w-0 items-center gap-2">
                    <span className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ backgroundColor: item.color }} />
                    <span className="truncate">{item.name}</span>
                  </span>
                  <span className="shrink-0 text-ink">{item.value} ({item.percent}%)</span>
                </div>
              ))}
            </div>
          </div>
          <div className="mt-4 rounded-lg bg-violetSoft px-4 py-3 text-sm font-bold leading-6 text-[#24366f]">
            <b>26%</b> of students are job-ready for their target roles.<br />
            <b>17%</b> need targeted support to improve readiness.
          </div>
        </Card>

        <Card>
          <h2 className="text-lg font-black text-ink">Career Path Readiness</h2>
          <p className="mt-1 text-xs font-semibold text-muted">Average readiness of students for their targeted career paths.</p>
          <div className="mt-8 space-y-7">
            {careerPaths.map(([name, value]) => (
              <div key={name} className="grid grid-cols-[150px_1fr_42px] items-center gap-4">
                <div className="text-sm font-bold text-[#24366f]">{name}</div>
                <ProgressBar value={value} className="h-2.5" />
                <div className="text-right text-sm font-black text-ink">{value}%</div>
              </div>
            ))}
          </div>
          <div className="mt-7 grid grid-cols-5 text-center text-xs font-semibold text-muted">
            <span>0%</span><span>20%</span><span>40%</span><span>60%</span><span>80%</span>
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-black text-ink">Readiness Trend</h2>
              <p className="mt-1 text-xs font-semibold text-muted">Average cohort readiness score over time.</p>
            </div>
            <SelectBox value="Last 12 Months" compact />
          </div>
          <div className="mt-5 h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={trendData} margin={{ top: 20, right: 18, left: -16, bottom: 0 }}>
                <defs>
                  <linearGradient id="cohortTrendFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#5f33e1" stopOpacity={0.18} />
                    <stop offset="100%" stopColor="#5f33e1" stopOpacity={0.02} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: '#60709a', fontSize: 11, fontWeight: 700 }} />
                <YAxis domain={[0, 100]} tickFormatter={(v) => `${v}%`} axisLine={false} tickLine={false} tick={{ fill: '#60709a', fontSize: 11 }} />
                <Tooltip formatter={(value) => [`${value}%`, 'Readiness']} />
                <Area type="monotone" dataKey="score" fill="url(#cohortTrendFill)" stroke="#5f33e1" strokeWidth={3} dot={{ r: 5, fill: '#ffffff', stroke: '#5f33e1', strokeWidth: 2 }} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-[1.35fr_0.85fr]">
        <Card>
          <h2 className="text-lg font-black text-ink">Cohort Skill Gap Heatmap</h2>
          <p className="mt-1 text-xs font-semibold text-muted">Average readiness score across key skill areas.</p>
          <div className="mt-5 overflow-x-auto">
            <table className="w-full table-fixed text-left text-sm">
              <colgroup>
                <col className="w-[36%]" />
                <col className="w-[14%]" />
                <col className="w-[34%]" />
                <col className="w-[16%]" />
              </colgroup>
              <thead>
                <tr className="border-b border-slate-100 text-xs font-black text-[#405082]">
                  <th className="pb-3">Skill Area</th>
                  <th className="pb-3 text-left">Average Score</th>
                  <th className="pb-3">
                    <span className="mr-2 inline-block h-2 w-2 rounded-full bg-emerald-500" />High
                  </th>
                  <th className="pb-3 text-center">Gap Severity</th>
                </tr>
              </thead>
              <tbody>
                {heatmapRows.map(([area, average, high, medium, low, severity]) => (
                  <tr key={area} className="border-b border-slate-100 last:border-0">
                    <td className="py-3 font-bold text-[#24366f]">{area}</td>
                    <td className="py-3 text-left text-base font-black text-ink">{average}%</td>
                    <td className="py-3">
                      <StackedBar high={high} medium={medium} low={low} />
                    </td>
                    <td className="py-3 text-center">
                      <Badge tone={severity === 'Good' ? 'green' : severity === 'High Gap' ? 'red' : 'orange'}>{severity}</Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-4 flex flex-wrap gap-5 text-xs font-bold text-[#405082]">
            <LegendDot color="#10b981" label="Good (>=75%)" />
            <LegendDot color="#f59e0b" label="Moderate (50-74%)" />
            <LegendDot color="#ef255f" label="High Gap (<50%)" />
          </div>
        </Card>

        <Card>
          <h2 className="text-lg font-black text-ink">AI Intervention Recommendations</h2>
          <p className="mt-1 text-xs font-semibold text-muted">Top actions to improve cohort readiness.</p>
          <div className="mt-5 divide-y divide-slate-100">
            {recommendations.map(([title, text, priority, Icon]) => (
              <div key={title} className="flex gap-4 py-4 first:pt-0 last:pb-0">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-violetSoft text-primary">
                  <Icon size={22} />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-black leading-snug text-ink">{title}</h3>
                    <Badge tone={priority === 'High' ? 'red' : 'orange'}>{priority}</Badge>
                  </div>
                  <p className="mt-2 text-sm font-medium leading-6 text-[#405082]">{text}</p>
                  <button className="mt-2 inline-flex items-center gap-2 text-sm font-black text-primary">
                    Create Action Plan <ArrowRight size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>
          <button className="mt-5 flex w-full items-center justify-end gap-2 text-sm font-black text-primary">
            View All Recommendations <ArrowRight size={14} />
          </button>
        </Card>
      </div>

      <Card>
          <div className="flex items-start justify-between gap-3">
            <div>
              <h2 className="text-lg font-black text-ink">Students Needing Support</h2>
              <p className="mt-1 text-xs font-semibold text-muted">Students who may benefit from targeted interventions.</p>
            </div>
            <button className="inline-flex items-center gap-2 text-sm font-black text-primary">View All (31) <ArrowRight size={14} /></button>
          </div>
          <div className="mt-5 overflow-x-auto">
            <table className="w-full min-w-[920px] text-left text-sm">
              <thead>
                <tr className="border-b border-slate-100 text-xs font-black text-[#405082]">
                  <th className="pb-3">Student</th>
                  <th className="pb-3 text-center">Readiness Score</th>
                  <th className="pb-3">Main Gap</th>
                  <th className="pb-3">Recommended Support</th>
                  <th className="pb-3 text-center">Risk Level</th>
                  <th className="pb-3" />
                </tr>
              </thead>
              <tbody>
                {supportStudents.map(([initials, name, id, score, gap, support, risk]) => (
                  <tr key={id} className="border-b border-slate-100 last:border-0">
                    <td className="py-3">
                      <div className="flex items-center gap-3">
                        <span className="grid h-9 w-9 place-items-center rounded-full bg-violetSoft text-sm font-black text-primary">{initials}</span>
                        <div>
                          <div className="font-black text-ink">{name}</div>
                          <div className="text-xs font-semibold text-muted">{id}</div>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 text-center"><Badge tone="red" className="min-w-16 justify-center">{score}%</Badge></td>
                    <td className="py-3 font-semibold text-[#24366f]">{gap}</td>
                    <td className="py-3 font-semibold text-[#24366f]">{support}</td>
                    <td className="py-3 text-center"><Badge tone={risk === 'High' ? 'red' : 'orange'}>{risk}</Badge></td>
                    <td className="py-3 text-right text-muted"><MoreVertical size={16} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
      </Card>
    </div>
  );
}

function SelectBox({ value, compact = false }) {
  return (
    <button className={`inline-flex items-center justify-between gap-5 rounded-lg border border-slate-200 bg-white font-bold text-[#24366f] shadow-sm ${compact ? 'h-10 px-4 text-xs' : 'h-11 min-w-[220px] px-5 text-sm'}`}>
      {value}
      <ChevronDown size={15} />
    </button>
  );
}

function CohortMeta({ icon: Icon, label, value, helper }) {
  return (
    <div className="flex gap-3">
      <span className="mt-1 grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-violetSoft text-primary">
        <Icon size={15} />
      </span>
      <div>
        <div className="text-xs font-black text-muted">{label}</div>
        <div className="mt-1 text-sm font-black text-ink">{value}</div>
        {helper && <div className="text-xs font-bold text-muted">{helper}</div>}
      </div>
    </div>
  );
}

function OverviewMetric({ label, value, helper, tone, icon: Icon, progress = false }) {
  const iconClasses = {
    green: 'bg-emerald-50 text-emerald-600',
    orange: 'bg-orange-50 text-orange-500',
    red: 'bg-rose-50 text-rose-500',
  };

  return (
    <div className="p-6">
      <div className="text-xs font-black text-[#24366f]">{label}</div>
      <div className={`mt-4 text-4xl font-black ${tone === 'green' ? 'text-emerald-600' : 'text-ink'}`}>{value}</div>
      <div className="mt-2 text-sm font-bold text-[#24366f]">{helper}</div>
      {progress ? (
        <div className="mt-7 h-1.5 overflow-hidden rounded-full bg-slate-200">
          <div className="h-full w-[72%] rounded-full bg-primary" />
        </div>
      ) : (
        Icon && <span className={`mt-7 grid h-9 w-9 place-items-center rounded-lg ${iconClasses[tone]}`}><Icon size={18} /></span>
      )}
    </div>
  );
}

function StackedBar({ high, medium, low }) {
  return (
    <div className="flex h-7 overflow-hidden rounded bg-slate-100 text-[10px] font-black leading-7 text-white">
      <span className="bg-emerald-400 text-emerald-900" style={{ width: `${high}%` }}>{high}%</span>
      <span className="bg-amber-200 text-orange-700" style={{ width: `${medium}%` }}>{medium}%</span>
      <span className="bg-rose-300 text-rose-700" style={{ width: `${low}%` }}>{low}%</span>
    </div>
  );
}

function LegendDot({ color, label }) {
  return (
    <span className="inline-flex items-center gap-2">
      <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: color }} />
      {label}
    </span>
  );
}
