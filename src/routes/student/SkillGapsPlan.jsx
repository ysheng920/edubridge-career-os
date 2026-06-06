import {
  ArrowRight,
  Check,
  Cloud,
  Code2,
  Database,
  Lock,
  Rocket,
  ShieldCheck,
  Sprout,
  Target,
  UsersRound,
  Wrench,
} from 'lucide-react';
import Badge from '../../components/Badge.jsx';
import Card from '../../components/Card.jsx';
import ProgressBar from '../../components/ProgressBar.jsx';

const gaps = [
  {
    skill: 'Cloud & Deployment',
    sub: 'AWS, Docker, CI/CD',
    icon: Cloud,
    iconClass: 'bg-blue-500 text-white',
    why: 'Essential for deploying scalable AI apps in production environments.',
    current: 25,
    target: 75,
    gap: 50,
    priority: 'High',
  },
  {
    skill: 'Software Testing',
    sub: 'Unit Test, Integration Test',
    icon: ShieldCheck,
    iconClass: 'bg-teal-500 text-white',
    why: 'Foundation for building reliable, production-grade applications.',
    current: 30,
    target: 75,
    gap: 45,
    priority: 'High',
  },
  {
    skill: 'Advanced SQL',
    sub: 'Joins, Window Func, CTE',
    icon: Database,
    iconClass: 'bg-orange-400 text-white',
    why: 'Critical for data analysis and optimizing AI data pipelines.',
    current: 40,
    target: 75,
    gap: 35,
    priority: 'Medium',
  },
  {
    skill: 'LLM & RAG',
    sub: 'Prompting, Vector DB',
    icon: Code2,
    iconClass: 'bg-purple-500 text-white',
    why: 'Core skill for building intelligent AI applications.',
    current: 50,
    target: 80,
    gap: 30,
    priority: 'Medium',
  },
  {
    skill: 'System Design',
    sub: 'Scalability, Architecture',
    icon: Lock,
    iconClass: 'bg-amber-400 text-white',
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
    icon: Sprout,
    tone: 'green',
    items: [
      'Learn Unit Testing with Jest / PyTest',
      'Master SQL (Joins, Subqueries, CTE)',
      'Understand Docker basics & containers',
      'Complete 2-3 coding challenges weekly',
    ],
    milestone: 'Testing + Basic SQL',
  },
  {
    period: '60 Days',
    title: 'Build & Practice',
    icon: Wrench,
    tone: 'blue',
    items: [
      'Build an AI RAG application end-to-end',
      'Integrate Vector DB (Pinecone / Chroma)',
      'Deploy application using Docker',
      'Create a data dashboard with SQL',
    ],
    milestone: 'AI Project + SQL Dashboard',
  },
  {
    period: '90 Days',
    title: 'Showcase & Apply',
    icon: Rocket,
    tone: 'purple',
    items: [
      'Improve GitHub README & documentation',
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
    description: 'You have solid experience in building full-stack applications with modern frameworks.',
    score: 85,
    label: 'Strong',
    tone: 'green',
  },
  {
    icon: Rocket,
    title: 'AI Project Experience',
    description: 'Your RAG Assistant project shows strong understanding of LLMs and real-world AI apps.',
    score: 78,
    label: 'Strong',
    tone: 'green',
  },
  {
    icon: UsersRound,
    title: 'Real-world Internship Exposure',
    description: 'Internship at Jabil Malaysia gives you industry experience in dashboard development.',
    score: 75,
    label: 'Good',
    tone: 'green',
  },
];

export default function SkillGapsPlan() {
  return (
    <div className="space-y-7">
      <Card>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <div className="flex items-center gap-3">
              <SectionNumber number="1" />
              <h2 className="text-2xl font-black text-ink">Top Skill Gaps to Address</h2>
              <Target size={16} className="text-muted" />
            </div>
            <p className="mt-3 text-base font-medium text-[#24366f]">These are the most important skills you need to close to match your target role.</p>
          </div>
          <div className="flex items-center gap-4 rounded-lg border border-slate-200 bg-white px-5 py-3 shadow-sm">
            <span className="text-sm font-semibold text-muted">Overall Readiness</span>
            <span className="text-lg font-black text-emerald-600">72%</span>
            <Badge tone="green" className="text-sm px-3 py-1.5">Good</Badge>
          </div>
        </div>

        <div className="mt-7 overflow-x-auto">
          <table className="w-full min-w-[980px] border-collapse text-left">
            <thead>
              <tr className="border-b border-slate-200 text-sm font-black text-ink">
                <th className="pb-4">Skill</th>
                <th className="pb-4">Why It Matters</th>
                <th className="pb-4">Current Level</th>
                <th className="pb-4">Target Level</th>
                <th className="pb-4">Gap</th>
                <th className="pb-4 text-center">Priority</th>
              </tr>
            </thead>
            <tbody>
              {gaps.map((gap) => {
                const Icon = gap.icon;
                return (
                  <tr key={gap.skill} className="border-b border-slate-100 last:border-b-0">
                    <td className="py-4 pr-5">
                      <div className="flex items-center gap-4">
                        <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-lg shadow-sm ${gap.iconClass}`}>
                          <Icon size={22} />
                        </span>
                        <div>
                          <div className="text-base font-black text-ink">{gap.skill}</div>
                          <div className="mt-1 text-sm font-medium text-[#405082]">{gap.sub}</div>
                        </div>
                      </div>
                    </td>
                    <td className="max-w-[330px] py-4 pr-8 text-base font-medium leading-7 text-[#14245a]">{gap.why}</td>
                    <td className="py-4 pr-8">
                      <LevelBar value={gap.current} tone="blue" />
                    </td>
                    <td className="py-4 pr-8">
                      <LevelBar value={gap.target} tone="primary" />
                    </td>
                    <td className="py-4 pr-8 text-lg font-black text-rose-600">{gap.gap}%</td>
                    <td className="py-4 text-center">
                      <Badge tone={gap.priority === 'High' ? 'red' : 'orange'} className="text-base px-4 py-2">{gap.priority}</Badge>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Card>

      <Card>
        <div className="flex items-center gap-3">
          <SectionNumber number="2" />
          <div>
            <h2 className="text-2xl font-black text-ink">Your 30/60/90 Day Improvement Plan</h2>
            <p className="mt-2 text-base text-[#24366f]">A step-by-step roadmap to help you close gaps and reach your career goal.</p>
          </div>
        </div>

        <div className="mt-7 grid grid-cols-1 gap-6 xl:grid-cols-[1fr_44px_1fr_44px_1fr]">
          {plans.map((plan, index) => (
            <PlanSegment key={plan.period} plan={plan} showArrow={index < plans.length - 1} />
          ))}
        </div>
      </Card>

      <Card>
        <div className="flex items-center gap-3">
          <SectionNumber number="3" />
          <div>
            <h2 className="text-2xl font-black text-ink">Your Strengths to Leverage</h2>
            <p className="mt-2 text-base text-[#24366f]">Build on your existing strengths to stand out.</p>
          </div>
        </div>

        <div className="mt-7 grid grid-cols-1 gap-5 xl:grid-cols-3">
          {strengths.map((strength) => {
            const Icon = strength.icon;
            return (
              <div key={strength.title} className="flex items-center gap-5 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
                <span className="grid h-16 w-16 shrink-0 place-items-center rounded-full bg-emerald-50 text-emerald-600">
                  <Icon size={30} />
                </span>
                <div className="min-w-0 flex-1">
                  <h3 className="text-base font-black text-ink">{strength.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-[#405082]">{strength.description}</p>
                </div>
                <div className="shrink-0 text-right">
                  <div className="text-2xl font-black text-emerald-600">{strength.score}%</div>
                  <div className="mt-1 text-sm font-black text-emerald-700">{strength.label}</div>
                </div>
              </div>
            );
          })}
        </div>
      </Card>
    </div>
  );
}

function SectionNumber({ number }) {
  return (
    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-primary text-base font-black text-white shadow-lg shadow-primary/20">
      {number}
    </span>
  );
}

function LevelBar({ value, tone }) {
  return (
    <div className="min-w-[170px]">
      <div className="mb-2 text-base font-black text-ink">{value}%</div>
      <ProgressBar value={value} tone={tone} className="h-2 w-40 bg-slate-200" />
    </div>
  );
}

function PlanSegment({ plan, showArrow }) {
  const Icon = plan.icon;
  const toneStyles = {
    green: {
      card: 'border-emerald-100 bg-gradient-to-br from-emerald-50/60 to-white',
      text: 'text-emerald-600',
      bullet: 'bg-emerald-500 text-white',
      milestone: 'border-emerald-200 bg-emerald-50 text-ink',
    },
    blue: {
      card: 'border-blue-100 bg-gradient-to-br from-blue-50/60 to-white',
      text: 'text-blue-600',
      bullet: 'bg-blue-500 text-white',
      milestone: 'border-blue-200 bg-blue-50 text-ink',
    },
    purple: {
      card: 'border-primary/20 bg-gradient-to-br from-violetSoft/80 to-white',
      text: 'text-primary',
      bullet: 'bg-primary text-white',
      milestone: 'border-primary/20 bg-violetSoft text-ink',
    },
  }[plan.tone];

  return (
    <>
      <div className={`rounded-xl border p-6 shadow-sm ${toneStyles.card}`}>
        <div className="flex items-start gap-4">
          <span className={`grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-white ${toneStyles.text}`}>
            <Icon size={28} />
          </span>
          <div>
            <h3 className={`text-2xl font-black ${toneStyles.text}`}>{plan.period}</h3>
            <div className={`mt-1 text-lg font-black ${toneStyles.text}`}>{plan.title}</div>
          </div>
        </div>
        <ul className="mt-6 space-y-4">
          {plan.items.map((item) => (
            <li key={item} className="flex items-start gap-3 text-sm font-semibold leading-6 text-[#14245a]">
              <span className={`mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full ${toneStyles.bullet}`}>
                <Check size={13} strokeWidth={4} />
              </span>
              {item}
            </li>
          ))}
        </ul>
        <div className={`mt-7 flex items-center gap-4 rounded-lg border p-4 ${toneStyles.milestone}`}>
          <Target size={26} className={toneStyles.text} />
          <div>
            <div className={`text-xs font-black ${toneStyles.text}`}>Milestone Goal</div>
            <div className="mt-1 text-lg font-black">{plan.milestone}</div>
          </div>
        </div>
      </div>
      {showArrow ? (
        <div className="hidden place-items-center xl:grid">
          <span className="grid h-14 w-14 place-items-center rounded-full border border-slate-200 bg-white text-primary shadow-sm">
            <ArrowRight size={24} />
          </span>
        </div>
      ) : null}
    </>
  );
}
