import React from 'react';
import {
  ArrowRight,
  BriefcaseBusiness,
  CalendarDays,
  CheckCheck,
  ChevronDown,
  Download,
  Eye,
  MoreVertical,
  PieChart,
  Send,
  Sparkles,
  Star,
  Timer,
  TrendingUp,
  UsersRound,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import Avatar from '../../components/Avatar.jsx';
import Badge from '../../components/Badge.jsx';
import Button from '../../components/Button.jsx';
import Card from '../../components/Card.jsx';
import ProgressBar from '../../components/ProgressBar.jsx';
import { useEmployerPortal } from '../../context/EmployerPortalContext.jsx';

const commandStats = [
  ['Active Jobs', '18', '12%', BriefcaseBusiness, 'purple'],
  ['Candidates', '1,248', '18%', UsersRound, 'green'],
  ['Interviews', '72', '8%', UsersRound, 'orange'],
  ['Hired', '14', '27%', CheckCheck, 'teal'],
];

const pipelineStages = [
  ['Applicants', '1,248', '20.5%', 'purple'],
  ['Shortlisted', '256', '28.1%', 'blue'],
  ['Interviews', '72', '38.9%', 'orange'],
  ['Offers', '28', '50.0%', 'green'],
  ['Hired', '14', '', 'teal'],
];

const pipelineMetrics = [
  ['Avg. Time to Hire', '28 days', '↓ 4 days vs last week', Timer, 'blue'],
  ['Pipeline Conversion Rate', '1.1%', '↑ 0.3pp vs last week', TrendingUp, 'purple'],
  ['Offer Acceptance Rate', '82%', '↑ 5pp vs last week', PieChart, 'pink'],
];

const roleRows = [
  ['AI Engineer Intern', 4, 342, 86, 12, '3.5%', 'purple'],
  ['Data Analyst Intern', 3, 275, 78, 8, '2.9%', 'blue'],
  ['Software Engineer Intern', 5, 198, 75, 6, '3.0%', 'green'],
  ['Cloud Engineer Intern', 2, 143, 74, 4, '2.8%', 'orange'],
  ['Product Intern', 4, 98, 71, 3, '3.1%', 'pink'],
];

const actionItems = [
  ['cand-101', 'Schedule interview with Vianne Chong', 'AI Engineer Intern - 96% match', 'Schedule', 'primary'],
  ['review', 'Review 8 new high-potential candidates', 'Strong LLM/RAG and Python evidence', 'Review', 'outline'],
  ['offers', 'Follow up with 3 pending offers', 'Response pending for 4+ days', 'View', 'outline'],
];

const activities = [
  ['NK', 'New candidate Nur Aina applied for AI Engineer Intern', '2 minutes ago', 'purple'],
  ['TW', 'Tan Wei Ming moved to Interview stage', '1 hour ago', 'purple'],
  ['check', 'Alicia Wong hired for Data Analyst Intern', '3 hours ago', 'green'],
];

function toneClasses(tone) {
  const tones = {
    purple: 'bg-violetSoft text-primary border-primary/15',
    green: 'bg-emerald-50 text-emerald-600 border-emerald-100',
    blue: 'bg-blue-50 text-blue-600 border-blue-100',
    orange: 'bg-orange-50 text-orange-500 border-orange-100',
    teal: 'bg-teal-50 text-teal-600 border-teal-100',
    pink: 'bg-rose-50 text-rose-500 border-rose-100',
  };
  return tones[tone] || tones.purple;
}

function stageColor(tone) {
  const tones = {
    purple: 'border-primary bg-violetSoft text-primary',
    blue: 'border-blue-400 bg-blue-50 text-blue-600',
    orange: 'border-orange-400 bg-orange-50 text-orange-600',
    green: 'border-emerald-400 bg-emerald-50 text-emerald-600',
    teal: 'border-teal-400 bg-teal-50 text-teal-600',
    pink: 'border-rose-400 bg-rose-50 text-rose-600',
  };
  return tones[tone] || tones.purple;
}

function getStageStyle(tone) {
  const tones = {
    purple: {
      bg: 'bg-violetSoft/40',
      text: 'text-violet-700',
      bar: 'bg-[#5f33e1]',
      shadow: 'shadow-violet-100',
      glow: 'shadow-[0_8px_30px_rgba(243,239,255,0.6)]',
    },
    blue: {
      bg: 'bg-blue-50/40',
      text: 'text-blue-700',
      bar: 'bg-blue-600',
      shadow: 'shadow-blue-100',
      glow: 'shadow-[0_8px_30px_rgba(219,234,254,0.6)]',
    },
    orange: {
      bg: 'bg-orange-50/40',
      text: 'text-orange-700',
      bar: 'bg-orange-500',
      shadow: 'shadow-orange-100',
      glow: 'shadow-[0_8px_30px_rgba(255,237,213,0.6)]',
    },
    green: {
      bg: 'bg-emerald-50/40',
      text: 'text-emerald-700',
      bar: 'bg-emerald-500',
      shadow: 'shadow-emerald-100',
      glow: 'shadow-[0_8px_30px_rgba(209,250,229,0.6)]',
    },
    teal: {
      bg: 'bg-teal-50/40',
      text: 'text-teal-700',
      bar: 'bg-teal-600',
      shadow: 'shadow-teal-100',
      glow: 'shadow-[0_8px_30px_rgba(204,251,241,0.6)]',
    },
  };
  return tones[tone] || tones.purple;
}

function CommandStat({ item }) {
  const [label, value, delta, Icon, tone] = item;
  return (
    <div className="flex items-center gap-4 border-slate-100 px-5 py-3 first:border-l-0 lg:border-l">
      <span className={`grid h-12 w-12 shrink-0 place-items-center rounded-full border ${toneClasses(tone)}`}>
        <Icon size={24} />
      </span>
      <div>
        <div className="text-2xl font-black text-ink">{value}</div>
        <div className="mt-1 text-xs font-black text-[#405082]">{label}</div>
        <div className="mt-2 text-xs font-bold text-emerald-600">+ {delta} <span className="text-muted">vs last week</span></div>
      </div>
    </div>
  );
}

function CommandCenter() {
  return (
    <Card className="overflow-hidden border-primary/15 bg-gradient-to-r from-white via-violetSoft/55 to-white p-0 shadow-lg shadow-primary/5">
      <div className="relative grid gap-5 px-7 py-5 xl:grid-cols-[1fr_0.95fr]">
        <div className="relative z-10">
          <div className="flex items-center gap-2 text-base font-black text-ink">
            <Sparkles size={19} className="text-primary" />
            AI Hiring Command Center
          </div>
          <h2 className="mt-3 text-3xl font-black tracking-[-0.03em] text-ink">Good morning, TechNova Solutions!</h2>
          <p className="mt-2 text-base font-medium text-[#405082]">Here&apos;s what AI suggests you focus on today.</p>

          <div className="mt-4 space-y-3">
            <CommandBullet icon={CalendarDays} text={<><strong>3</strong> candidates are ready for <strong>interview scheduling</strong>.</>} />
            <CommandBullet icon={Star} text={<><strong>2 high-potential candidates</strong> should be contacted within 48 hours.</>} />
            <CommandBullet icon={TrendingUp} text={<><strong>AI Engineer Intern</strong> has the strongest candidate pool this week.</>} />
          </div>
        </div>

        <div className="relative z-10 flex flex-col justify-between gap-5">
          <div className="flex justify-end gap-3">
            <button className="inline-flex h-11 items-center gap-3 rounded-xl border border-primary/20 bg-white px-4 text-sm font-black text-[#24366f] shadow-sm">
              <CalendarDays size={16} className="text-primary" />
              12 May - 18 May 2025
              <ChevronDown size={15} />
            </button>
            <Button variant="outline" className="h-11 rounded-xl px-5 text-sm">
              <Download size={16} />
              Export Dashboard
            </Button>
          </div>
          <div className="grid overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-lg shadow-primary/5 sm:grid-cols-2 lg:grid-cols-4">
            {commandStats.map((item) => <CommandStat key={item[0]} item={item} />)}
          </div>
        </div>
        <div className="pointer-events-none absolute right-[19%] top-10 h-20 w-20 rounded-full bg-primary/20 blur-xl" />
      </div>
    </Card>
  );
}

function CommandBullet({ icon: Icon, text }) {
  return (
    <div className="flex items-center gap-3 text-sm font-medium text-[#24366f]">
      <span className="grid h-8 w-8 place-items-center rounded-full bg-violetSoft text-primary">
        <Icon size={16} />
      </span>
      <span className="[&_strong]:font-black [&_strong]:text-primary">{text}</span>
    </div>
  );
}

function PipelineHealth() {
  return (
    <Card className="p-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="text-xl font-black text-ink">Pipeline Health <span className="ml-1 text-sm text-muted">ⓘ</span></h2>
          <p className="mt-2 text-sm font-medium text-[#405082]">Track your talent pipeline performance.</p>
        </div>
        <button className="inline-flex h-10 items-center gap-8 rounded-lg border border-slate-200 bg-white px-4 text-sm font-black text-[#24366f]">
          All Jobs
          <ChevronDown size={15} />
        </button>
      </div>

      <div className="mt-6 flex flex-col md:flex-row items-center justify-between gap-2 md:gap-3">
        {pipelineStages.map(([label, value, rate, tone], index) => {
          const style = getStageStyle(tone);
          return (
            <React.Fragment key={label}>
              {/* Card */}
              <div className="flex-1 w-full md:w-auto">
                <div className={`relative overflow-hidden rounded-xl border border-slate-100 bg-white ${style.glow} px-3 py-4 text-center h-full flex flex-col justify-between min-h-[96px] shadow-sm`}>
                  {/* Subtle top or background tint */}
                  <div className="absolute inset-0 opacity-40 bg-gradient-to-b from-white to-transparent pointer-events-none" />
                  <div className={`absolute inset-0 ${style.bg} pointer-events-none`} />
                  <div className="relative z-10">
                    <div className={`text-xs font-black ${style.text}`}>{label}</div>
                    <div className="mt-2 text-2xl font-black text-ink tracking-tight">{value}</div>
                  </div>
                  {/* Bottom solid colored bar */}
                  <div className={`absolute bottom-0 left-0 right-0 h-[4px] ${style.bar}`} />
                </div>
              </div>

              {/* Connector (Arrow + Conversion Rate) */}
              {index < pipelineStages.length - 1 && (
                <div className="flex flex-col items-center justify-center shrink-0 w-full md:w-auto my-2 md:my-0 px-1 min-w-[60px]">
                  <ArrowRight className="text-slate-400 rotate-90 md:rotate-0" size={16} />
                  {rate && (
                    <div className="mt-1 text-center text-[10px] font-extrabold text-[#405082] leading-tight">
                      <div>{rate}</div>
                      <div className="text-[9px] font-medium text-muted whitespace-nowrap">conversion rate</div>
                    </div>
                  )}
                </div>
              )}
            </React.Fragment>
          );
        })}
      </div>

      <div className="mt-5 grid grid-cols-1 overflow-hidden rounded-xl border border-slate-200 bg-white md:grid-cols-3">
        {pipelineMetrics.map(([label, value, delta, Icon, tone]) => (
          <div key={label} className="flex items-center gap-4 border-slate-100 px-4 py-3 first:border-l-0 md:border-l">
            <span className={`grid h-10 w-10 place-items-center rounded-full ${tone === 'blue' ? 'bg-blue-50 text-blue-600' : tone === 'purple' ? 'bg-violetSoft text-primary' : 'bg-rose-50 text-rose-500'}`}>
              <Icon size={19} />
            </span>
            <div>
              <div className="text-xs font-medium text-muted">{label}</div>
              <div className="mt-0.5 text-lg font-black text-ink">{value}</div>
              <div className="text-xs font-bold text-emerald-600">{delta}</div>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}

function RecommendedActions({ talentById }) {
  return (
    <Card>
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="text-xl font-black text-ink">AI Recommended Actions</h2>
          <p className="mt-2 text-sm font-medium text-[#405082]">Personalized actions to optimize your hiring.</p>
        </div>
        <Link to="/employer/smart-matching" className="inline-flex items-center gap-2 text-sm font-black text-primary">
          View all actions
          <ArrowRight size={15} />
        </Link>
      </div>

      <div className="mt-5 space-y-3">
        {actionItems.map(([id, title, text, action, variant], index) => {
          const candidate = talentById[id];
          const Icon = index === 1 ? UsersRound : index === 2 ? BriefcaseBusiness : null;
          return (
            <div key={title} className="grid grid-cols-[52px_1fr_auto_28px] items-center gap-4 rounded-xl border border-slate-200 bg-white p-4">
              {candidate ? (
                <Avatar src={candidate.avatar} name={candidate.name} size="md" />
              ) : (
                <span className={`grid h-12 w-12 place-items-center rounded-full border ${toneClasses(index === 1 ? 'blue' : 'orange')}`}>
                  <Icon size={23} />
                </span>
              )}
              <div>
                <div className="font-black text-ink">{title}</div>
                <div className="mt-1 text-sm font-medium text-[#405082]">{text}</div>
              </div>
              <Button variant={variant === 'primary' ? 'solid' : 'outline'} className="h-10 rounded-lg px-5 text-sm">
                {action}
              </Button>
              <button className="text-[#405082]">
                <MoreVertical size={18} />
              </button>
            </div>
          );
        })}
      </div>
    </Card>
  );
}

function RolePerformance() {
  return (
    <Card>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-end gap-4">
          <h2 className="text-xl font-black text-ink">Role Performance</h2>
          <p className="text-sm font-medium text-[#405082]">Overview of your job roles and hiring performance.</p>
        </div>
        <Link to="/employer/talent-search" className="inline-flex items-center gap-2 text-sm font-black text-primary">
          View all jobs
          <ArrowRight size={15} />
        </Link>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[960px] border-collapse text-left">
          <thead>
            <tr className="border-y border-slate-100 text-xs font-black text-muted">
              <th className="py-3 pl-4">Role</th>
              <th className="py-3">Active Jobs</th>
              <th className="py-3">Candidates</th>
              <th className="py-3">Avg. Match Score</th>
              <th className="py-3">Interviews</th>
              <th className="py-3">Conversion Rate</th>
              <th className="py-3">Trend (vs last 30 days)</th>
              <th className="py-3">Action</th>
              <th className="py-3"></th>
            </tr>
          </thead>
          <tbody>
            {roleRows.map((row) => <RoleRow key={row[0]} row={row} />)}
          </tbody>
        </table>
      </div>
    </Card>
  );
}

function RoleRow({ row }) {
  const [role, jobs, candidates, score, interviews, conversion, tone] = row;
  return (
    <tr className="border-b border-slate-100 text-sm">
      <td className="py-3 pl-4">
        <div className="flex items-center gap-3">
          <span className={`grid h-8 w-8 place-items-center rounded-lg border ${toneClasses(tone)}`}>
            <BriefcaseBusiness size={16} />
          </span>
          <span className="font-black text-[#24366f]">{role}</span>
        </div>
      </td>
      <td className="font-bold text-[#24366f]">{jobs}</td>
      <td className="font-bold text-[#24366f]">{candidates}</td>
      <td>
        <div className="flex items-center gap-3">
          <span className="font-bold text-[#24366f]">{score}%</span>
          <ProgressBar value={score} className="h-2 w-24" />
        </div>
      </td>
      <td className="font-bold text-[#24366f]">{interviews}</td>
      <td>
        <div className="flex items-center gap-3">
          <span className="font-bold text-[#24366f]">{conversion}</span>
          <ProgressBar value={Number(conversion.replace('%', '')) * 20} className="h-2 w-20" />
        </div>
      </td>
      <td><Sparkline /></td>
      <td>
        <Button variant="outline" className="h-9 rounded-lg px-4 py-0 text-xs">View Candidates</Button>
      </td>
      <td><MoreVertical size={18} className="text-[#405082]" /></td>
    </tr>
  );
}

function Sparkline() {
  const points = '0,18 22,14 44,20 66,26 88,13 110,22 132,17 154,10';
  return (
    <svg viewBox="0 0 154 34" className="h-8 w-36">
      <polyline points={points} fill="none" stroke="#5f33e1" strokeWidth="2" />
      {points.split(' ').map((point) => {
        const [x, y] = point.split(',');
        return <circle key={point} cx={x} cy={y} r="2.4" fill="#5f33e1" />;
      })}
    </svg>
  );
}

function RecentActivity() {
  return (
    <Card>
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="text-xl font-black text-ink">Recent Activity</h2>
          <p className="mt-2 text-sm font-medium text-[#405082]">What happened in your pipeline recently.</p>
        </div>
        <Link to="/employer/hiring-pipeline" className="inline-flex items-center gap-2 text-sm font-black text-primary">
          View all activity
          <ArrowRight size={15} />
        </Link>
      </div>
      <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
        {activities.map(([initial, text, time, tone]) => (
          <div key={text} className="flex items-center gap-4 border-slate-100 md:border-l md:first:border-l-0 md:first:pl-0 md:pl-5">
            <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-full border text-sm font-black ${toneClasses(tone)}`}>
              {initial === 'check' ? <CheckCheck size={20} /> : initial}
            </span>
            <div>
              <div className="text-sm font-black text-[#24366f]">{text}</div>
              <div className="mt-1 text-xs font-medium text-muted">{time}</div>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}

function TalentAlerts() {
  return (
    <Card>
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="text-xl font-black text-ink">Talent Alerts</h2>
          <p className="mt-2 text-sm font-medium text-[#405082]">AI-powered insights and opportunities.</p>
        </div>
        <Link to="/employer/smart-matching" className="inline-flex items-center gap-2 text-sm font-black text-primary">
          View all alerts
          <ArrowRight size={15} />
        </Link>
      </div>
      <div className="mt-5 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white p-4">
        <div className="flex items-center gap-4">
          <span className="grid h-12 w-12 place-items-center rounded-full bg-orange-50 text-orange-500">
            <Star size={23} />
          </span>
          <div>
            <div className="font-black text-ink">High match talent found</div>
            <div className="mt-1 text-sm font-medium text-[#405082]">12 new candidates match AI Engineer Intern with 85%+ score</div>
          </div>
        </div>
        <Button variant="outline" className="rounded-lg px-5 py-2.5">Review Now</Button>
      </div>
    </Card>
  );
}

export default function Dashboard() {
  const { talent } = useEmployerPortal();
  const talentById = Object.fromEntries(talent.map((candidate) => [candidate.id, candidate]));

  return (
    <div className="space-y-6">
      <CommandCenter />

      <div className="grid grid-cols-1 gap-6 2xl:grid-cols-[1.28fr_0.82fr]">
        <PipelineHealth />
        <RecommendedActions talentById={talentById} />
      </div>

      <RolePerformance />

      <div className="grid grid-cols-1 gap-6 2xl:grid-cols-[1fr_1fr]">
        <RecentActivity />
        <TalentAlerts />
      </div>
    </div>
  );
}
