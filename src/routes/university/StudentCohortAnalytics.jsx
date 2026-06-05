import {
  BarChart3,
  BookOpenCheck,
  ChevronDown,
  Code2,
  Cloud,
  Download,
  Info,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  Star,
  TrendingDown,
  UsersRound,
  Zap,
} from 'lucide-react';
import {
  Cell,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import Avatar from '../../components/Avatar.jsx';
import Badge from '../../components/Badge.jsx';
import Button from '../../components/Button.jsx';
import Card from '../../components/Card.jsx';
import ProgressBar from '../../components/ProgressBar.jsx';

const readinessDistribution = [
  { name: 'High (>= 75%)', value: 78, percent: 32, color: '#22c55e' },
  { name: 'Medium (50-74%)', value: 123, percent: 51, color: '#4f83f7' },
  { name: 'Low (< 50%)', value: 42, percent: 17, color: '#ff414d' },
];

const trendData = [
  { month: 'Dec 2025', score: 54 },
  { month: 'Jan 2026', score: 58 },
  { month: 'Feb 2026', score: 61 },
  { month: 'Mar 2026', score: 63 },
  { month: 'Apr 2026', score: 66 },
  { month: 'May 2026', score: 68 },
];

const careerPaths = [
  ['AI / Data Engineer', 72],
  ['Software Engineer', 68],
  ['Full-stack Developer', 66],
  ['Cloud Engineer', 62],
  ['Data Analyst', 58],
];

const heatmapRows = [
  { icon: Code2, area: 'Programming Fundamentals', high: 68, medium: 26, low: 6, average: 82, status: 'Strong' },
  { icon: ShieldCheck, area: 'Software Engineering', high: 41, medium: 43, low: 16, average: 64, status: 'Moderate' },
  { icon: Sparkles, area: 'AI / Data', high: 36, medium: 40, low: 24, average: 60, status: 'Moderate' },
  { icon: BarChart3, area: 'Full-stack Development', high: 33, medium: 45, low: 22, average: 58, status: 'Moderate' },
  { icon: Cloud, area: 'Cloud & Deployment', high: 18, medium: 44, low: 38, average: 38, status: 'Needs Support' },
  { icon: UsersRound, area: 'Communication & Leadership', high: 55, medium: 35, low: 10, average: 70, status: 'Strong' },
];

const supportStudents = [
  ['Tan Wei Ming', '19ACB12345', 28, 'Cloud, DevOps, Testing', 'Recommend Cloud Workshop', 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=120&q=80'],
  ['Nur Aina Binti', '19ACB12367', 32, 'AI/Data, Math, Projects', 'Assign Project Mentorship', 'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=120&q=80'],
  ['Lim Jun Jie', '19ACB12389', 34, 'System Design, Algorithms', 'Join Problem Solving Clinic', 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=120&q=80'],
  ['Chong Wei Xuan', '19ACB12401', 36, 'Full-stack, Deployment', 'Portfolio Building Support', 'https://images.unsplash.com/photo-1527980965255-d3b416303d12?auto=format&fit=crop&w=120&q=80'],
  ['Muhammad Irfan', '19ACB12423', 38, 'Communication, Leadership', 'Mock Interview Session', 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=120&q=80'],
  ['Ong Zhi Yi', '19ACB12445', 40, 'Testing, Code Quality', 'Join Testing Bootcamp', 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=120&q=80'],
  ['Wong Kai Sheng', '19ACB12467', 42, 'Databases, API Design', 'Database Lab Support', 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&q=80'],
  ['Lee Jia Ning', '19ACB12489', 44, 'AI Tools, Prompt Engineering', 'AI Tools Workshop', 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=120&q=80'],
];

const insights = [
  {
    icon: UsersRound,
    title: 'Strengthen Cloud & DevOps Skills',
    text: '38% of students are weak in Cloud & Deployment. Consider a hands-on AWS/GCP + Docker lab series.',
    impact: 'High Impact',
    tone: 'green',
  },
  {
    icon: BookOpenCheck,
    title: 'Increase Real-world Projects',
    text: 'Students with 2+ real-world projects have 26% higher readiness score.',
    impact: 'Medium Impact',
    tone: 'blue',
  },
  {
    icon: Zap,
    title: 'Improve AI / Data Competency',
    text: '24% of students are weak in AI/Data. Introduce RAG, ML and data analytics mini-projects.',
    impact: 'Medium Impact',
    tone: 'orange',
  },
  {
    icon: Star,
    title: 'Communication & Leadership',
    text: 'Leadership skills correlate with 18% higher job match success.',
    impact: 'Low Impact',
    tone: 'purple',
  },
];

export default function StudentCohortAnalytics() {
  return (
    <div className="space-y-7">
      <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4">
        <div className="lg:hidden">
          <h1 className="text-3xl font-black text-ink">Student Cohort Analytics</h1>
          <p className="mt-2 text-muted">Monitor overall readiness of the cohort, identify strengths, gaps, and students who need support.</p>
        </div>
        <div className="flex flex-wrap items-center gap-3 xl:ml-auto">
          <SelectBox label="Programme" value="Bachelor of Computer Science" />
          <SelectBox label="Cohort" value="Final Year (Graduating May 2026)" />
          <Button variant="outline" className="h-14 border-slate-200 bg-white px-5 text-primary shadow-sm">
            <Download size={16} /> Export Report
          </Button>
        </div>
      </div>

      <div className="flex items-center justify-end gap-2 text-xs font-semibold text-muted">
        <span>Last updated: 30 May 2026, 2:30 PM</span>
        <RefreshCw size={14} className="text-primary" />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-6 gap-5">
        <MetricCard icon={<UsersRound />} label="Total Students" value="243" helper="100% of cohort" tone="purple" />
        <MetricCard icon={<ShieldCheck />} label="Average Readiness Score" value="68%" helper="+8% vs last review" tone="green" badge="Moderate" />
        <MetricCard icon={<BarChart3 />} label="High Readiness (>= 75%)" value="78" helper="32% of cohort" tone="blue" />
        <MetricCard icon={<UsersRound />} label="Need Support (< 50%)" value="42" helper="17% of cohort" tone="orange" danger />
        <MetricCard icon={<Star />} label="Strongest Area" value="Programming & Foundations" helper="82% average" tone="purple" compact />
        <MetricCard icon={<TrendingDown />} label="Widest Gap Area" value="Cloud & Deployment" helper="38% average" tone="red" compact />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-[1fr_1fr_1.08fr] gap-6">
        <Card>
          <h2 className="text-lg font-black text-ink">Readiness Distribution</h2>
          <div className="mt-5 grid grid-cols-[220px_1fr] items-center gap-5">
            <div className="relative h-56">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={readinessDistribution} dataKey="value" innerRadius={72} outerRadius={105} startAngle={90} endAngle={-270}>
                    {readinessDistribution.map((entry) => <Cell key={entry.name} fill={entry.color} />)}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute inset-0 grid place-items-center text-center">
                <div>
                  <div className="text-3xl font-black text-ink">243</div>
                  <div className="text-xs font-bold text-muted">Students</div>
                </div>
              </div>
            </div>
            <div className="space-y-5">
              {readinessDistribution.map((item) => (
                <div key={item.name} className="flex items-center justify-between gap-4 text-sm font-bold">
                  <span className="flex items-center gap-3"><span className="h-3 w-3 rounded-full" style={{ backgroundColor: item.color }} />{item.name}</span>
                  <span>{item.percent}% ({item.value})</span>
                </div>
              ))}
              <div className="rounded-lg bg-violetSoft p-3 text-xs font-bold leading-5 text-primary">17% of students need immediate support to improve their career readiness.</div>
            </div>
          </div>
        </Card>

        <Card>
          <h2 className="text-lg font-black text-ink">Cohort Readiness Trend</h2>
          <div className="mt-6 h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={trendData} margin={{ top: 18, right: 18, left: -18, bottom: 0 }}>
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: '#60709a', fontSize: 11, fontWeight: 600 }} />
                <YAxis domain={[0, 100]} axisLine={false} tickLine={false} tickFormatter={(v) => `${v}%`} tick={{ fill: '#60709a', fontSize: 11 }} />
                <Tooltip formatter={(value) => [`${value}%`, 'Average Readiness']} />
                <Line
                  type="monotone"
                  dataKey="score"
                  stroke="#5f33e1"
                  strokeWidth={3}
                  dot={{ r: 5, fill: '#5f33e1', stroke: '#ffffff', strokeWidth: 2 }}
                  label={({ x, y, value }) => <text x={x} y={y - 13} textAnchor="middle" fill="#080a2f" fontSize={12} fontWeight={800}>{value}%</text>}
                  isAnimationActive={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-2 text-center text-xs font-bold text-muted">Average Readiness Score</div>
        </Card>

        <Card>
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-black text-ink">Readiness by Career Path (Top 5)</h2>
            <button className="text-sm font-black text-primary">View all</button>
          </div>
          <div className="mt-7 space-y-6">
            {careerPaths.map(([name, value]) => (
              <div key={name} className="grid grid-cols-[170px_1fr_44px] items-center gap-4">
                <div className="text-sm font-bold text-ink">{name}</div>
                <ProgressBar value={value} className="h-2.5" />
                <div className="text-right text-sm font-black text-ink">{value}%</div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-[1fr_1.28fr] gap-6">
        <Card className="overflow-hidden">
          <h2 className="flex items-center gap-2 text-lg font-black text-ink">Cohort Skill Heatmap <Info size={14} className="text-muted" /></h2>
          <p className="mt-1 text-xs text-muted">Average proficiency score across key ability areas</p>
          <div className="mt-6 overflow-x-auto">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead>
                <tr className="border-b border-slate-100 text-xs font-black text-muted">
                  <th className="pb-3">Ability Area</th>
                  <th className="pb-3 text-center">High (&gt;=75%)</th>
                  <th className="pb-3 text-center">Medium (50-74%)</th>
                  <th className="pb-3 text-center">Low (&lt;50%)</th>
                  <th className="pb-3 text-center">Average Score</th>
                </tr>
              </thead>
              <tbody>
                {heatmapRows.map((row) => {
                  const Icon = row.icon;
                  return (
                    <tr key={row.area} className="border-b border-slate-100 last:border-0">
                      <td className="py-3.5">
                        <div className="flex items-center gap-3 font-black">
                          <span className="grid h-8 w-8 place-items-center rounded-lg bg-violetSoft text-primary"><Icon size={15} /></span>
                          {row.area}
                        </div>
                      </td>
                      <HeatCell value={row.high} tone="green" />
                      <HeatCell value={row.medium} tone="orange" />
                      <HeatCell value={row.low} tone="red" />
                      <td className={`py-3.5 text-center font-black ${row.status === 'Needs Support' ? 'text-rose-600' : row.status === 'Strong' ? 'text-emerald-700' : 'text-emerald-600'}`}>
                        <div>{row.average}%</div>
                        <div className="text-xs font-bold">{row.status}</div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </Card>

        <Card className="overflow-hidden">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-black text-ink">Students Needing Support (Top 8)</h2>
            <button className="text-sm font-black text-primary">View all</button>
          </div>
          <div className="mt-5 overflow-x-auto">
            <table className="w-full min-w-[760px] text-left text-sm">
              <thead>
                <tr className="border-b border-slate-100 text-xs font-black text-muted">
                  <th className="pb-3">Student Name</th>
                  <th className="pb-3 text-center">Readiness Score</th>
                  <th className="pb-3">Needs Support In</th>
                  <th className="pb-3 text-center">Suggested Action</th>
                </tr>
              </thead>
              <tbody>
                {supportStudents.map(([name, id, score, needs, action, avatar]) => (
                  <tr key={id} className="border-b border-slate-100 last:border-0">
                    <td className="py-2.5">
                      <div className="flex items-center gap-3">
                        <Avatar src={avatar} name={name} size="sm" />
                        <div>
                          <div className="font-black text-ink">{name}</div>
                          <div className="text-xs font-semibold text-muted">{id}</div>
                        </div>
                      </div>
                    </td>
                    <td className="py-2.5 text-center"><Badge tone="red" className="min-w-16 justify-center text-sm">{score}%</Badge></td>
                    <td className="py-2.5"><Badge tone="red" className="text-xs">{needs}</Badge></td>
                    <td className="py-2.5 text-center"><Button variant="subtle" className="px-4 py-2 text-xs">{action}</Button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>

      <Card padded={false} className="overflow-hidden">
        <div className="border-b border-slate-100 px-6 py-4">
          <h2 className="flex items-center gap-2 text-lg font-black text-ink">AI Insights & Intervention Suggestions <Info size={14} className="text-muted" /></h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 p-5">
          {insights.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
                <div className="flex gap-4">
                  <span className={`grid h-12 w-12 shrink-0 place-items-center rounded-full ${item.tone === 'green' ? 'bg-emerald-50 text-emerald-600' : item.tone === 'blue' ? 'bg-blue-50 text-blue-600' : item.tone === 'orange' ? 'bg-orange-50 text-orange-500' : 'bg-violetSoft text-primary'}`}><Icon size={23} /></span>
                  <div>
                    <h3 className="font-black text-ink">{item.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-muted">{item.text}</p>
                    <Badge tone={item.tone} className="mt-4">{item.impact}</Badge>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </Card>
    </div>
  );
}

function SelectBox({ label, value }) {
  return (
    <div className="flex h-16 min-w-[260px] items-center justify-between rounded-lg border border-slate-200 bg-white px-5 shadow-sm">
      <div>
        <div className="text-xs font-bold text-muted">{label}</div>
        <div className="mt-1 text-sm font-black text-ink">{value}</div>
      </div>
      <ChevronDown size={16} className="text-ink" />
    </div>
  );
}

function MetricCard({ icon, label, value, helper, tone, badge, danger = false, compact = false }) {
  const toneClasses = {
    purple: 'bg-violetSoft text-primary',
    green: 'bg-emerald-50 text-emerald-600',
    blue: 'bg-blue-50 text-blue-600',
    orange: 'bg-orange-50 text-orange-600',
    red: 'bg-rose-50 text-rose-600',
  };

  return (
    <Card className="flex items-center gap-4 p-5">
      <span className={`grid h-14 w-14 shrink-0 place-items-center rounded-full ${toneClasses[tone]}`}>{icon}</span>
      <div className="min-w-0">
        <div className="text-xs font-black uppercase tracking-wide text-muted">{label}</div>
        <div className={`${compact ? 'text-base leading-snug' : 'text-3xl'} mt-2 font-black text-ink`}>{value}</div>
        <div className={`mt-2 text-xs font-bold ${danger ? 'text-rose-600' : tone === 'green' ? 'text-emerald-600' : tone === 'red' ? 'text-rose-600' : 'text-primary'}`}>{helper}</div>
        {badge && <Badge tone="orange" className="mt-2">{badge}</Badge>}
      </div>
    </Card>
  );
}

function HeatCell({ value, tone }) {
  const classes = {
    green: 'bg-emerald-50 text-emerald-700',
    orange: 'bg-orange-50 text-orange-600',
    red: 'bg-rose-50 text-rose-600',
  };

  return (
    <td className="py-3.5 text-center">
      <div className={`mx-auto max-w-32 rounded-md px-4 py-2 font-black ${classes[tone]}`}>{value}%</div>
    </td>
  );
}
