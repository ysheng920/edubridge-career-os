import {
  ArrowRight,
  BriefcaseBusiness,
  CalendarDays,
  CheckCheck,
  Cloud,
  Download,
  Lightbulb,
  LineChart,
  MapPin,
  ShieldCheck,
  Star,
  UsersRound,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import Avatar from '../../components/Avatar.jsx';
import Badge from '../../components/Badge.jsx';
import Button from '../../components/Button.jsx';
import Card from '../../components/Card.jsx';
import { useEmployerPortal } from '../../context/EmployerPortalContext.jsx';

const kpis = [
  ['Active Jobs', '18', '12%', BriefcaseBusiness, 'purple'],
  ['Total Applicants', '1,248', '18%', BriefcaseBusiness, 'green'],
  ['Shortlisted', '256', '15%', ShieldCheck, 'blue'],
  ['Interviews', '72', '8%', UsersRound, 'orange'],
  ['Hired', '14', '27%', CheckCheck, 'teal'],
];

const topJobs = [
  ['AI Application Developer (Intern)', 'Internship • Kuala Lumpur', 342, '2.3%', 'purple'],
  ['Data Analyst (Intern)', 'Internship • Remote', 275, '1.8%', 'blue'],
  ['Software Engineer', 'Full-time • Petaling Jaya', 198, '1.5%', 'green'],
  ['Cloud Engineer', 'Full-time • Kuala Lumpur', 143, '1.2%', 'orange'],
  ['Product Analyst', 'Full-time • Remote', 98, '1.1%', 'pink'],
];

const recentApplications = [
  ['cand-101', 'Vianne Chong', 'AI Application Developer (Intern)', 'Applied 2 hours ago', 96],
  ['cand-102', 'Tan Wei Ming', 'AI Application Developer (Intern)', 'Applied 5 hours ago', 89],
  ['cand-103', 'Nur Aina Binti', 'Data Analyst (Intern)', 'Today', 82],
  ['cand-104', 'Lim Jun Jie', 'Software Engineer', 'Today', 78],
  ['cand-105', 'Ong Jia Yi', 'Data Analyst (Intern)', 'Yesterday', 72],
];

const matchingHighlights = [
  ['cand-101', 'Vianne Chong', 'AI Application Developer (Intern)', ['Python', 'LLM', 'RAG', 'FastAPI'], 96, 'orange'],
  ['cand-102', 'Tan Wei Ming', 'AI Application Developer (Intern)', ['Python', 'AWS', 'Docker', 'SQL'], 89, 'green'],
  ['cand-103', 'Nur Aina Binti', 'Data Analyst (Intern)', ['Python', 'SQL', 'ML', 'Power BI'], 82, 'pink'],
  ['cand-104', 'Lim Jun Jie', 'Software Engineer', ['Java', 'Spring', 'AWS', 'MySQL'], 78, 'blue'],
];

const upcomingInterviews = [
  ['cand-101', 'Vianne Chong', 'AI Application Developer (Intern)', '20 May 2025', '10:00 AM'],
  ['cand-102', 'Tan Wei Ming', 'AI Application Developer (Intern)', '20 May 2025', '02:00 PM'],
  ['cand-103', 'Nur Aina Binti', 'Data Analyst (Intern)', '21 May 2025', '11:00 AM'],
];

function iconTone(tone) {
  const tones = {
    purple: 'bg-violetSoft text-primary',
    green: 'bg-emerald-50 text-emerald-600',
    blue: 'bg-blue-50 text-blue-600',
    orange: 'bg-orange-50 text-orange-500',
    teal: 'bg-teal-50 text-teal-600',
    pink: 'bg-rose-50 text-rose-500',
  };
  return tones[tone] || tones.purple;
}

function KpiCard({ label, value, delta, icon: Icon, tone }) {
  return (
    <Card className="rounded-2xl p-6">
      <div className="flex items-center gap-5">
        <div className={`grid h-16 w-16 place-items-center rounded-full ${iconTone(tone)}`}>
          <Icon size={28} />
        </div>
        <div>
          <p className="text-sm font-black text-ink">{label}</p>
          <p className="mt-2 text-3xl font-black text-ink">{value}</p>
          <p className="mt-3 text-xs font-bold text-emerald-600">↑ {delta} <span className="text-muted">vs last week</span></p>
        </div>
      </div>
    </Card>
  );
}

function PipelineFunnel() {
  const stages = [
    ['Applicants', '1,248', '', 'bg-primary'],
    ['Shortlisted', '256', '(20.5%)', 'bg-blue-400'],
    ['Interviews', '72', '(5.8%)', 'bg-orange-400'],
    ['Offers', '28', '(2.2%)', 'bg-amber-400'],
    ['Hired', '14', '(1.1%)', 'bg-emerald-500'],
  ];

  return (
    <Card className="rounded-2xl p-6">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-black text-ink">Pipeline Overview</h2>
        <button className="focus-ring inline-flex h-10 items-center gap-8 rounded-lg border border-slate-200 px-4 text-sm font-bold text-ink">
          All Jobs
          <ArrowRight size={14} className="rotate-90" />
        </button>
      </div>
      <div className="mt-8 grid gap-7 xl:grid-cols-[190px_1fr_150px]">
        <div className="space-y-7">
          {stages.map(([label, value, pct, color]) => (
            <div key={label} className="grid grid-cols-[18px_1fr_auto] items-center gap-3 text-sm">
              <span className={`h-2.5 w-2.5 rounded-full ${color}`} />
              <span className="font-medium text-[#24366f]">{label}</span>
              <span className="font-black text-ink">{value} <span className="ml-1 font-medium text-muted">{pct}</span></span>
            </div>
          ))}
        </div>
        <div className="flex flex-col items-center justify-center gap-1">
          {[
            ['w-[230px]', 'h-14', 'bg-gradient-to-b from-violet-300 to-violet-500'],
            ['w-[205px]', 'h-14', 'bg-gradient-to-b from-blue-300 to-blue-500'],
            ['w-[160px]', 'h-14', 'bg-gradient-to-b from-teal-300 to-teal-500'],
            ['w-[110px]', 'h-14', 'bg-gradient-to-b from-amber-300 to-orange-500'],
            ['w-[58px]', 'h-12', 'bg-gradient-to-b from-emerald-300 to-emerald-600'],
          ].map(([width, height, color], index) => (
            <div key={index} className={`${width} ${height} ${color} rounded-b-[18px] rounded-t-md`} />
          ))}
        </div>
        <div className="space-y-4 border-l border-slate-200 pl-5">
          <MiniMetric label="Conversion Rate" value="1.1%" delta="+0.3pp vs last week" />
          <MiniMetric label="Avg. Time to Hire" value="28 days" delta="-4 days vs last week" />
        </div>
      </div>
    </Card>
  );
}

function MiniMetric({ label, value, delta }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4">
      <p className="text-xs font-black text-muted">{label}</p>
      <p className="mt-3 text-2xl font-black text-ink">{value}</p>
      <p className="mt-3 text-xs font-bold text-emerald-600">↓ {delta}</p>
    </div>
  );
}

function ApplicationsTrend() {
  const points = '20,175 55,145 86,120 120,103 156,100 188,78 222,94 254,112 288,98 322,82 354,50 388,70 420,58 455,76 488,58';
  return (
    <Card className="rounded-2xl p-6">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-black text-ink">Applications Trend</h2>
        <button className="focus-ring inline-flex h-10 items-center gap-4 rounded-lg border border-slate-200 px-4 text-sm font-bold text-ink">Last 30 Days <ArrowRight size={14} className="rotate-90" /></button>
      </div>
      <div className="mt-6 h-[275px]">
        <svg viewBox="0 0 520 240" className="h-full w-full overflow-visible">
          {[0, 1, 2, 3, 4].map((line) => (
            <line key={line} x1="40" x2="500" y1={30 + line * 42} y2={30 + line * 42} stroke="#edf0f8" />
          ))}
          {[40, 150, 260, 370, 480].map((x) => (
            <line key={x} x1={x} x2={x} y1="22" y2="198" stroke="#f1f3f9" />
          ))}
          <path d={`M ${points} L 488 198 L 20 198 Z`} fill="url(#trendFill)" opacity="0.85" />
          <polyline points={points} fill="none" stroke="#5f33e1" strokeWidth="3" />
          {points.split(' ').map((point) => {
            const [x, y] = point.split(',');
            return <circle key={point} cx={x} cy={y} r="4" fill="#5f33e1" stroke="#fff" strokeWidth="2" />;
          })}
          <rect x="300" y="55" width="120" height="58" rx="8" fill="white" stroke="#dfe3f2" />
          <text x="314" y="78" className="fill-ink text-[12px] font-bold">10 May 2025</text>
          <text x="314" y="99" className="fill-primary text-[11px]">Applications: 186</text>
          <text x="40" y="226" className="fill-muted text-[11px]">19 Apr</text>
          <text x="150" y="226" className="fill-muted text-[11px]">26 Apr</text>
          <text x="260" y="226" className="fill-muted text-[11px]">3 May</text>
          <text x="370" y="226" className="fill-muted text-[11px]">10 May</text>
          <text x="472" y="226" className="fill-muted text-[11px]">17 May</text>
          <defs>
            <linearGradient id="trendFill" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="#a78bfa" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#fff" stopOpacity="0" />
            </linearGradient>
          </defs>
        </svg>
      </div>
      <div className="grid grid-cols-2 gap-8 border-t border-slate-100 pt-4">
        <div>
          <p className="text-xs font-medium text-muted">Total Applications</p>
          <p className="mt-1 text-xl font-black text-ink">1,248</p>
          <p className="mt-1 text-xs font-bold text-emerald-600">↑ 18% <span className="text-muted">vs last 30 days</span></p>
        </div>
        <div>
          <p className="text-xs font-medium text-muted">Daily Average</p>
          <p className="mt-1 text-xl font-black text-ink">41.6</p>
          <p className="mt-1 text-xs font-bold text-emerald-600">↑ 18% <span className="text-muted">vs last 30 days</span></p>
        </div>
      </div>
    </Card>
  );
}

function TopJobs() {
  return (
    <Card className="rounded-2xl p-6">
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-lg font-black text-ink">Top Performing Jobs</h2>
        <Link to="/employer/talent-search" className="text-sm font-black text-primary">View all jobs</Link>
      </div>
      <div className="space-y-6">
        {topJobs.map(([title, meta, applications, conversion, tone]) => (
          <div key={title} className="grid grid-cols-[50px_1fr_74px_74px] items-center gap-3">
            <div className={`grid h-11 w-11 place-items-center rounded-xl ${iconTone(tone)}`}>
              <BriefcaseBusiness size={21} />
            </div>
            <div className="min-w-0">
              <p className="truncate font-black text-ink">{title}</p>
              <p className="mt-1 text-xs font-medium text-muted">{meta}</p>
            </div>
            <div>
              <p className="text-xs font-medium text-muted">Applications</p>
              <p className="mt-1 text-lg font-black text-ink">{applications}</p>
              <div className="mt-2 h-1.5 rounded-full bg-slate-100"><div className="h-full w-4/5 rounded-full bg-emerald-500" /></div>
            </div>
            <div>
              <p className="text-xs font-medium text-muted">Conversion</p>
              <p className="mt-1 text-lg font-black text-ink">{conversion}</p>
            </div>
          </div>
        ))}
      </div>
      <Link to="/employer/talent-search" className="mt-7 inline-flex items-center gap-2 text-sm font-black text-primary">
        View all jobs
        <ArrowRight size={15} />
      </Link>
    </Card>
  );
}

function RecentApplications({ talentById }) {
  return (
    <Card className="rounded-2xl p-6">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-lg font-black text-ink">Recent Applications</h2>
        <Link to="/employer/hiring-pipeline" className="text-sm font-black text-primary">View all</Link>
      </div>
      <div className="divide-y divide-slate-100">
        {recentApplications.map(([id, name, role, time, score]) => {
          const candidate = talentById[id];
          return (
            <div key={name} className="grid grid-cols-[44px_1fr_120px_74px] items-center gap-4 py-3">
              <Avatar src={candidate?.avatar} name={name} size="sm" className="ring-2" />
              <div>
                <p className="font-black text-ink">{name}</p>
                <p className="mt-1 text-xs font-medium text-muted">{role}</p>
              </div>
              <p className="text-xs font-medium text-muted">{time}</p>
              <p className="text-right text-lg font-black text-emerald-600">{score}%<span className="block text-xs font-medium text-muted">Match</span></p>
            </div>
          );
        })}
      </div>
      <Link to="/employer/hiring-pipeline" className="mt-5 inline-flex items-center gap-2 text-sm font-black text-primary">
        View all applications
        <ArrowRight size={15} />
      </Link>
    </Card>
  );
}

function MatchingHighlights({ talentById }) {
  return (
    <Card className="rounded-2xl p-6">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-lg font-black text-ink">Smart Matching Highlights</h2>
        <Link to="/employer/smart-matching" className="text-sm font-black text-primary">View all matches</Link>
      </div>
      <div className="divide-y divide-slate-100">
        {matchingHighlights.map(([id, name, role, tags, score, tone]) => {
          const candidate = talentById[id];
          return (
            <div key={name} className="grid grid-cols-[44px_1fr_auto] items-center gap-4 py-3">
              <div className={`grid h-10 w-10 place-items-center rounded-full ${iconTone(tone)}`}>
                <Star size={20} />
              </div>
              <div>
                <p className="font-black text-ink">{name}</p>
                <p className="mt-1 text-xs font-medium text-muted">{candidate?.workPreferences?.[0] || role}</p>
                <div className="mt-2 flex flex-wrap gap-2">{tags.map((tag) => <Badge key={tag}>{tag}</Badge>)}</div>
              </div>
              <Badge tone="green">{score}% Match</Badge>
            </div>
          );
        })}
      </div>
      <Link to="/employer/smart-matching" className="mt-5 inline-flex items-center gap-2 text-sm font-black text-primary">
        Explore more talent
        <ArrowRight size={15} />
      </Link>
    </Card>
  );
}

function UpcomingInterviews({ talentById }) {
  return (
    <Card className="rounded-2xl p-6">
      <div className="mb-5 flex items-center justify-between">
        <h2 className="text-lg font-black text-ink">Upcoming Interviews</h2>
        <Link to="/employer/hiring-pipeline" className="text-sm font-black text-primary">View calendar</Link>
      </div>
      <div className="space-y-5">
        {upcomingInterviews.map(([id, name, role, date, time]) => {
          const candidate = talentById[id];
          return (
            <div key={name} className="grid grid-cols-[44px_1fr_100px] items-center gap-3">
              <Avatar src={candidate?.avatar} name={name} size="sm" className="ring-2" />
              <div>
                <p className="font-black text-ink">{name}</p>
                <p className="mt-1 text-xs font-medium text-muted">{role}</p>
              </div>
              <p className="text-right text-xs font-medium text-[#24366f]"><CalendarDays size={14} className="mr-1 inline text-primary" />{date}<br />{time}</p>
            </div>
          );
        })}
      </div>
      <Link to="/employer/hiring-pipeline" className="mt-6 inline-flex items-center gap-2 text-sm font-black text-primary">
        View all interviews
        <ArrowRight size={15} />
      </Link>
    </Card>
  );
}

function EarlyEngagementCard() {
  return (
    <Card className="rounded-2xl p-6">
      <div className="flex items-center justify-between gap-4">
        <div className="grid h-16 w-16 place-items-center rounded-full bg-violetSoft text-primary">
          <UsersRound size={31} />
        </div>
        <Link to="/employer/early-engagement" className="self-start text-sm font-black text-primary">View campaigns</Link>
      </div>
      <div className="mt-4">
        <p className="text-sm font-black text-ink">Early Engagement Status</p>
        <p className="mt-2 text-3xl font-black text-ink">128</p>
        <div className="flex items-center justify-between">
          <p className="text-xs font-medium text-muted">Engaged Talent in Pipeline</p>
          <p className="text-xs font-bold text-emerald-600">↑ 20% <span className="text-muted">vs last week</span></p>
        </div>
      </div>
    </Card>
  );
}

export default function Dashboard() {
  const { talent } = useEmployerPortal();
  const talentById = Object.fromEntries(talent.map((candidate) => [candidate.id, candidate]));

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black tracking-[-0.03em] text-ink">Good morning, TechNova Solutions!</h1>
          <p className="mt-3 text-[15px] font-medium text-[#24366f]">Here&apos;s what&apos;s happening with your talent pipeline today.</p>
        </div>
        <div className="flex gap-3">
          <button className="focus-ring inline-flex h-11 items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 text-sm font-bold text-ink">
            <CalendarDays size={16} />
            12 May - 18 May 2025
            <ArrowRight size={14} className="rotate-90" />
          </button>
          <Button variant="outline" className="rounded-xl px-5 py-3">
            <Download size={16} />
            Export Dashboard
          </Button>
        </div>
      </div>

      <div className="grid gap-5 xl:grid-cols-5">
        {kpis.map(([label, value, delta, Icon, tone]) => <KpiCard key={label} label={label} value={value} delta={delta} icon={Icon} tone={tone} />)}
      </div>

      <div className="grid gap-6 2xl:grid-cols-[1.2fr_0.95fr_1fr]">
        <PipelineFunnel />
        <ApplicationsTrend />
        <TopJobs />
      </div>

      <div className="grid gap-6 2xl:grid-cols-[1.15fr_0.95fr_1fr]">
        <RecentApplications talentById={talentById} />
        <MatchingHighlights talentById={talentById} />
        <div className="space-y-6">
          <UpcomingInterviews talentById={talentById} />
          <EarlyEngagementCard />
        </div>
      </div>

      <Card className="rounded-2xl bg-violetSoft/60 p-6">
        <div className="flex flex-wrap items-center justify-between gap-5">
          <div className="flex items-center gap-4">
            <div className="grid h-14 w-14 place-items-center rounded-full bg-white text-primary">
              <Lightbulb size={28} />
            </div>
            <div>
              <h2 className="text-lg font-black text-ink">AI Insight</h2>
              <p className="mt-2 text-sm font-medium leading-6 text-[#24366f]">
                Your job <strong>AI Application Developer (Intern)</strong> has high visibility and strong match quality.
                Consider increasing outreach to top-matched students.
              </p>
            </div>
          </div>
          <Link to="/employer/smart-matching">
            <Button variant="outline" className="rounded-xl px-7 py-3">
              View Recommendations
              <ArrowRight size={16} />
            </Button>
          </Link>
        </div>
      </Card>
    </div>
  );
}
