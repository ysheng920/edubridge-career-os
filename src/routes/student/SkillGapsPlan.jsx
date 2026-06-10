import {
  ArrowRight,
  Brain,
  BriefcaseBusiness,
  Check,
  ChevronDown,
  Cloud,
  Code2,
  Database,
  Flag,
  Layers,
  RefreshCw,
  Shield,
  ShieldCheck,
  Sparkles,
  Target,
} from 'lucide-react';
import Badge from '../../components/Badge.jsx';
import Button from '../../components/Button.jsx';
import Card from '../../components/Card.jsx';
import ProgressBar from '../../components/ProgressBar.jsx';

const gaps = [
  {
    skill: 'Cloud & Deployment',
    sub: 'AWS, Docker, CI/CD',
    icon: Cloud,
    why: 'Essential for deploying scalable AI applications in production environments.',
    current: 25,
    target: 75,
    gap: 50,
    priority: 'High',
  },
  {
    skill: 'Software Testing',
    sub: 'Unit Test, Integration Test',
    icon: Target,
    why: 'Foundation for building reliable, production-grade applications.',
    current: 30,
    target: 75,
    gap: 45,
    priority: 'High',
  },
  {
    skill: 'Advanced SQL',
    sub: 'Joins, Window Functions, CTE',
    icon: Database,
    why: 'Critical for data analysis and optimizing AI data pipelines.',
    current: 40,
    target: 75,
    gap: 35,
    priority: 'Medium',
  },
  {
    skill: 'LLM & RAG',
    sub: 'Prompting, Vector DB, Retrieval',
    icon: Brain,
    why: 'Core skill for building intelligent AI applications.',
    current: 50,
    target: 80,
    gap: 30,
    priority: 'Medium',
  },
  {
    skill: 'System Design',
    sub: 'Scalability, Architecture',
    icon: Layers,
    why: 'Helps you design scalable and maintainable systems.',
    current: 45,
    target: 70,
    gap: 25,
    priority: 'Medium',
  },
];

const plans = [
  {
    period: '30 Days',
    title: 'Build Foundations',
    text: 'Strengthen core fundamentals and fill critical knowledge gaps.',
    tone: 'green',
    items: [
      'Learn unit testing with Jest / PyTest',
      'Master SQL joins, subqueries, and CTE',
      'Understand Docker basics and containers',
      'Complete 2-3 coding challenges weekly',
    ],
    milestone: 'Testing + Basic SQL',
  },
  {
    period: '60 Days',
    title: 'Build & Practice',
    text: 'Apply skills in real projects and deepen your hands-on experience.',
    tone: 'blue',
    items: [
      'Build an AI RAG application end-to-end',
      'Integrate vector DB (Pinecone / Chroma)',
      'Deploy application using Docker/Firebase',
      'Create a data dashboard with SQL',
    ],
    milestone: 'AI Project + SQL Dashboard',
  },
  {
    period: '90 Days',
    title: 'Showcase & Apply',
    text: 'Polish your portfolio and position yourself for opportunities.',
    tone: 'purple',
    items: [
      'Improve GitHub README & docs',
      'Add CI/CD pipeline to your projects',
      'Write case study / project blog post',
      'Apply to jobs with match score > 80%',
    ],
    milestone: 'Portfolio Ready',
  },
];

const strengths = [
  {
    icon: Code2,
    title: 'Strong Full-stack Development',
    score: 85,
    text: 'You have solid experience building full-stack applications with modern frameworks and databases.',
    badge: 'High Impact Advantage',
    tone: 'purple',
  },
  {
    icon: Brain,
    title: 'AI Project Experience',
    score: 78,
    text: 'RAG Assistant project shows strong understanding of LLMs, retrieval pipelines, and AI workflows.',
    badge: 'High Impact Advantage',
    tone: 'green',
  },
  {
    icon: BriefcaseBusiness,
    title: 'Real-world Internship Exposure',
    score: 75,
    text: 'Jabil Malaysia internship shows industry experience in dashboard development and data analytics.',
    badge: 'Strong Advantage',
    tone: 'orange',
  },
];

export default function SkillGapsPlan() {
  return (
    <div className="space-y-7">
      <TargetRoleSummary />
      <SkillGapTable />
      <ImprovementPlan />
      <Strengths />
      <ProTip />
    </div>
  );
}

function TargetRoleSummary() {
  return (
    <Card>
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-[1.35fr_1.15fr_280px]">
        <div className="flex gap-5 xl:border-r xl:border-slate-200 xl:pr-8">
          <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-violetSoft text-primary">
            <ShieldCheck size={30} />
          </span>
          <div>
            <div className="text-sm font-black text-primary">Target Role</div>
            <h2 className="mt-2 text-2xl font-black text-ink">AI Application Developer</h2>
            <p className="mt-6 max-w-[520px] text-sm font-medium leading-7 text-[#24366f]">
              Your profile shows a strong transition from Full-stack Development toward AI Application Engineering.
            </p>
            <Badge className="mt-4 px-3 py-2">{'Full-stack Developer -> AI Application Developer'}</Badge>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-0 rounded-xl border border-slate-100 bg-white md:grid-cols-4 xl:border-0">
          <SummaryMetric type="donut" label="Role Readiness" value="72%" helper="Good" />
          <SummaryMetric label="High Priority Gaps" value="3" valueClass="text-orange-500" />
          <SummaryMetric label="Evidence Sources Used" value="5" valueClass="text-blue-600" />
          <SummaryMetric label="Days Plan Duration" value="90" valueClass="text-emerald-600" />
        </div>

        <div className="xl:border-l xl:border-slate-200 xl:pl-6">
          <div className="text-sm font-black text-primary">Change Target Role</div>
          <button className="mt-4 flex h-14 w-full items-center justify-between rounded-lg border border-slate-200 bg-white px-4 text-sm font-black text-ink shadow-sm">
            AI Application Developer
            <ChevronDown size={16} className="text-[#405082]" />
          </button>
          <Button className="mt-5 w-full py-4">
            <RefreshCw size={17} />
            Recalculate Plan
          </Button>
          <div className="mt-7 text-xs font-medium text-muted">Last updated: 30 May 2026, 2:30 PM</div>
        </div>
      </div>

      <div className="mt-7 flex items-center gap-2 border-t border-slate-100 pt-5 text-sm font-medium text-[#405082]">
        <Shield size={16} className="text-[#526795]" />
        This plan is generated based on your selected target role and evidence-backed profile.
      </div>
    </Card>
  );
}

function SummaryMetric({ type, label, value, helper, valueClass = 'text-primary' }) {
  return (
    <div className="flex min-h-[150px] flex-col items-center justify-center border-r border-slate-100 px-5 text-center last:border-r-0">
      {type === 'donut' ? (
        <div className="grid h-20 w-20 place-items-center rounded-full bg-[conic-gradient(#5f33e1_0_72%,#eee8ff_72%_100%)]">
          <div className="grid h-14 w-14 place-items-center rounded-full bg-white text-xl font-black text-ink">{value}</div>
        </div>
      ) : (
        <div className={`text-3xl font-black ${valueClass}`}>{value}</div>
      )}
      <div className="mt-3 text-sm font-black text-ink">{label}</div>
      {helper ? <div className="mt-2 text-sm font-black text-emerald-600">{helper}</div> : null}
    </div>
  );
}

function SkillGapTable() {
  return (
    <Card>
      <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <div>
          <div className="flex items-center gap-3">
            <Shield size={24} className="text-primary" />
            <h2 className="text-2xl font-black text-ink">Top Skill Gaps to Address</h2>
          </div>
          <p className="mt-3 text-sm font-medium text-[#24366f]">Focus on these high-impact gaps first to become job-ready faster.</p>
        </div>
        <div className="flex gap-5 text-sm font-black text-[#405082]">
          <Legend color="bg-rose-500" label="High" />
          <Legend color="bg-orange-500" label="Medium" />
          <Legend color="bg-yellow-500" label="Low" />
        </div>
      </div>

      <div className="mt-7 overflow-x-auto">
        <table className="w-full min-w-[1040px] border-collapse text-left">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50/60 text-sm font-black text-[#405082]">
              <th className="px-5 py-4">Skill Gap</th>
              <th className="px-5 py-4">Why It Matters</th>
              <th className="px-5 py-4">Current Level</th>
              <th className="px-5 py-4"></th>
              <th className="px-5 py-4">Target Level</th>
              <th className="px-5 py-4">Gap</th>
              <th className="px-5 py-4">Priority</th>
              <th className="px-5 py-4"></th>
            </tr>
          </thead>
          <tbody>
            {gaps.map((gap) => <GapRow key={gap.skill} gap={gap} />)}
          </tbody>
        </table>
      </div>

      <button className="mx-auto mt-5 flex items-center gap-2 text-base font-black text-primary">
        View All Skill Gaps
        <ChevronDown size={18} />
      </button>
    </Card>
  );
}

function GapRow({ gap }) {
  const Icon = gap.icon;
  const priorityTone = gap.priority === 'High' ? 'red' : 'orange';

  return (
    <tr className="border-b border-slate-100 last:border-b-0">
      <td className="px-5 py-5">
        <div className="flex items-center gap-4">
          <span className="grid h-12 w-12 shrink-0 place-items-center rounded-lg bg-violetSoft text-primary">
            <Icon size={24} />
          </span>
          <div>
            <div className="font-black text-ink">{gap.skill}</div>
            <div className="mt-1 text-sm font-medium text-[#405082]">{gap.sub}</div>
          </div>
        </div>
      </td>
      <td className="max-w-[310px] px-5 py-5 text-sm font-medium leading-6 text-[#14245a]">{gap.why}</td>
      <td className="px-5 py-5">
        <LevelBar value={gap.current} tone="primary" />
      </td>
      <td className="px-2 py-5 text-center text-lg font-black text-[#405082]">{'->'}</td>
      <td className="px-5 py-5">
        <LevelBar value={gap.target} tone="green" />
      </td>
      <td className={`px-5 py-5 text-lg font-black ${gap.priority === 'High' ? 'text-rose-600' : 'text-orange-500'}`}>{gap.gap}%</td>
      <td className="px-5 py-5">
        <Badge tone={priorityTone} className="px-4 py-2">{gap.priority}</Badge>
      </td>
      <td className="px-5 py-5 text-primary"><ChevronDown size={18} /></td>
    </tr>
  );
}

function ImprovementPlan() {
  return (
    <Card>
      <div className="flex items-start gap-3">
        <SectionNumber number="2" />
        <div>
          <h2 className="text-2xl font-black text-ink">Your 30 / 60 / 90 Day Improvement Plan</h2>
          <p className="mt-2 text-sm font-medium text-[#24366f]">A structured roadmap to close your skill gaps and achieve your target role.</p>
        </div>
      </div>

      <div className="mt-7 grid grid-cols-1 gap-7 xl:grid-cols-3">
        {plans.map((plan) => <PlanCard key={plan.period} plan={plan} />)}
      </div>
    </Card>
  );
}

function PlanCard({ plan }) {
  const styles = {
    green: {
      card: 'border-emerald-200 bg-gradient-to-b from-white to-emerald-50/85',
      text: 'text-emerald-700',
      badge: 'bg-emerald-50 text-emerald-700 border border-emerald-200',
      bullet: 'text-emerald-600',
      footer: 'bg-emerald-50/90 text-emerald-700',
    },
    blue: {
      card: 'border-blue-200 bg-gradient-to-b from-white to-blue-50/85',
      text: 'text-blue-600',
      badge: 'bg-blue-50 text-blue-600 border border-blue-200',
      bullet: 'text-blue-600',
      footer: 'bg-blue-50/90 text-blue-600',
    },
    purple: {
      card: 'border-primary/25 bg-gradient-to-b from-white to-violetSoft/85',
      text: 'text-primary',
      badge: 'bg-violetSoft text-primary border border-primary/20',
      bullet: 'text-primary',
      footer: 'bg-violetSoft/90 text-primary',
    },
  }[plan.tone];

  return (
    <div className={`overflow-hidden rounded-xl border shadow-sm ${styles.card}`}>
      <div className="p-6">
        <span className={`inline-flex rounded-full px-4 py-2 text-sm font-black ${styles.badge}`}>{plan.period}</span>
        <h3 className="mt-6 text-xl font-black text-ink">{plan.title}</h3>
        <p className="mt-3 min-h-[48px] text-sm font-medium leading-6 text-[#24366f]">{plan.text}</p>
        <ul className="mt-6 space-y-3">
          {plan.items.map((item) => (
            <li key={item} className="flex items-start gap-3 text-sm font-semibold leading-6 text-[#14245a]">
              <Check size={17} className={`mt-0.5 shrink-0 ${styles.bullet}`} />
              {item}
            </li>
          ))}
        </ul>
      </div>
      <div className={`flex items-center gap-3 px-6 py-5 ${styles.footer}`}>
        <Flag size={24} />
        <div>
          <div className="text-xs font-black">Milestone</div>
          <div className="mt-1 text-base font-black text-ink">{plan.milestone}</div>
        </div>
      </div>
    </div>
  );
}

function Strengths() {
  return (
    <Card>
      <div className="flex items-start gap-3">
        <SectionNumber number="3" />
        <div>
          <h2 className="text-2xl font-black text-ink">Strengths to Leverage</h2>
          <p className="mt-2 text-sm font-medium text-[#24366f]">Use your existing strengths to accelerate your growth.</p>
        </div>
      </div>

      <div className="mt-7 grid grid-cols-1 gap-5 xl:grid-cols-3">
        {strengths.map((strength) => <StrengthCard key={strength.title} strength={strength} />)}
      </div>
    </Card>
  );
}

function StrengthCard({ strength }) {
  const Icon = strength.icon;
  const iconTone = {
    purple: 'bg-violetSoft text-primary',
    green: 'bg-emerald-50 text-emerald-600',
    orange: 'bg-orange-50 text-orange-500',
  }[strength.tone];

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="grid grid-cols-[56px_1fr_auto] gap-4">
        <span className={`grid h-14 w-14 place-items-center rounded-xl ${iconTone}`}>
          <Icon size={28} />
        </span>
        <div>
          <h3 className="font-black text-ink">{strength.title}</h3>
          <p className="mt-3 text-sm font-medium leading-6 text-[#405082]">{strength.text}</p>
          <Badge className="mt-4 px-3 py-2">{strength.badge}</Badge>
        </div>
        <div className="text-xl font-black text-emerald-600">{strength.score}%</div>
      </div>
    </div>
  );
}

function ProTip() {
  return (
    <Card className="bg-violetSoft/60">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-center gap-4">
          <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-white text-primary">
            <Sparkles size={24} />
          </span>
          <div className="flex flex-col gap-1 lg:flex-row lg:items-center lg:gap-5">
            <h3 className="text-lg font-black text-ink">Pro Tip</h3>
            <p className="text-sm font-medium text-[#405082]">Consistent progress over the next 90 days can improve your role readiness to 85%+.</p>
          </div>
        </div>
        <Button className="px-8 py-4">
          View Opportunities
          <ArrowRight size={18} />
        </Button>
      </div>
    </Card>
  );
}

function SectionNumber({ number }) {
  return (
    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-primary bg-white text-base font-black text-primary">
      {number}
    </span>
  );
}

function LevelBar({ value, tone }) {
  return (
    <div className="min-w-[105px]">
      <div className="mb-2 text-sm font-black text-ink">{value}%</div>
      <ProgressBar value={value} tone={tone} className="h-2 w-24 bg-slate-200" />
    </div>
  );
}

function Legend({ color, label }) {
  return (
    <span className="flex items-center gap-2">
      <span className={`h-2.5 w-2.5 rounded-full ${color}`} />
      {label}
    </span>
  );
}
