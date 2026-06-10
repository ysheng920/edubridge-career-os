import { useEffect, useRef } from 'react';
import {
  Brain,
  BriefcaseBusiness,
  CalendarDays,
  ChevronDown,
  ChevronRight,
  CircleDot,
  Cloud,
  Code2,
  Database,
  FileText,
  GitBranch,
  Globe2,
  Info,
  LineChart,
  RefreshCw,
  Server,
  Sparkles,
  Target,
  Terminal,
  Trophy,
} from 'lucide-react';
import Badge from '../../components/Badge.jsx';
import Button from '../../components/Button.jsx';
import Card from '../../components/Card.jsx';
import ProgressBar from '../../components/ProgressBar.jsx';

const milestones = [
  {
    year: 'Year 1',
    date: '2021',
    title: 'Python Programming',
    category: 'Fundamentals',
    icon: Terminal,
    tone: 'green',
    evidence: ['Python assignments', 'Basic programs'],
  },
  {
    title: 'C++ Programming',
    category: 'Fundamentals',
    icon: Code2,
    tone: 'green',
    evidence: ['OOP assignments', 'Data structures exercises'],
  },
  {
    year: 'Year 2',
    date: '2022',
    title: 'Data Structure & Algorithms',
    category: 'Fundamentals',
    icon: GitBranch,
    tone: 'green',
    evidence: ['Algorithm problems', 'Complexity analysis reports'],
  },
  {
    title: 'Database (MySQL)',
    category: 'Backend Basics',
    icon: Database,
    tone: 'blue',
    evidence: ['SQL assignments', 'Database design project'],
  },
  {
    year: 'Year 3',
    date: '2023',
    title: 'PHP & MVC',
    category: 'Web Development',
    icon: Globe2,
    tone: 'blue',
    evidence: ['PHP mini projects', 'MVC architecture implementation'],
  },
  {
    title: 'Cloud (Firebase)',
    category: 'Full Stack',
    icon: Cloud,
    tone: 'purple',
    evidence: ['Firebase integration', 'Real-time dashboard project'],
  },
  {
    year: '2024',
    title: 'Hackathon (Best Practices)',
    category: 'Real-world Challenge',
    icon: Trophy,
    tone: 'purple',
    evidence: ['Hackathon project', 'Team collaboration', 'Best Practices Award'],
  },
  {
    title: 'LLM & RAG',
    category: 'AI Exploration',
    icon: Brain,
    tone: 'purple',
    evidence: ['RAG Assistant (GitHub)', 'LangChain integration', 'Prompt engineering'],
  },
  {
    title: 'Deep Learning Fundamentals',
    category: 'AI Foundations',
    icon: Server,
    tone: 'rose',
    evidence: ['DL coursework', 'Model training', 'Evaluation metrics'],
  },
  {
    year: 'Now',
    date: '2026',
    title: 'Internship (MNC - AI Analytics)',
    category: 'Industry Exposure',
    icon: BriefcaseBusiness,
    tone: 'rose',
    evidence: ['Power BI dashboard', 'Data analytics', 'Business reporting'],
  },
];

const skillProgress = [
  ['Programming Fundamentals', 45, 82, 'Strong', 'green'],
  ['Full-stack Development', 20, 76, 'Strong', 'green'],
  ['AI / Data', 12, 71, 'Moderate', 'blue'],
  ['Cloud & Deployment', 5, 64, 'Moderate', 'blue'],
  ['Software Engineering', 28, 48, 'Developing', 'orange'],
];

const highlights = [
  ['Biggest Growth Area', 'Full-stack Development', '+56%', Code2, 'purple'],
  ['Newest Evidence', 'MNC AI Analytics Internship', '30 May 2026', FileText, 'green'],
  ['Career Direction', 'AI Application Developer', 'On track', Target, 'blue'],
  ['Evidence Coverage', '22 linked items', 'Good quality', CircleDot, 'orange'],
];

const nextSteps = [
  ['Cloud Deployment', 'Add AWS/GCP deployment evidence to strengthen production readiness.', 50, 'High'],
  ['Testing Practice', 'Include unit tests, integration tests, and documentation in projects.', 45, 'High'],
  ['Portfolio Storytelling', 'Write short case studies explaining your project decisions and results.', 32, 'Medium'],
];

const toneStyles = {
  green: {
    dot: 'bg-emerald-500',
    icon: 'bg-emerald-50 text-emerald-600 ring-emerald-100',
    badge: 'bg-emerald-50 text-emerald-700',
  },
  blue: {
    dot: 'bg-blue-500',
    icon: 'bg-blue-50 text-blue-600 ring-blue-100',
    badge: 'bg-blue-50 text-blue-700',
  },
  purple: {
    dot: 'bg-primary',
    icon: 'bg-violetSoft text-primary ring-primary/15',
    badge: 'bg-violetSoft text-primary',
  },
  rose: {
    dot: 'bg-rose-500',
    icon: 'bg-rose-50 text-rose-600 ring-rose-100',
    badge: 'bg-rose-50 text-rose-600',
  },
  orange: {
    dot: 'bg-orange-500',
    icon: 'bg-orange-50 text-orange-600 ring-orange-100',
    badge: 'bg-orange-50 text-orange-600',
  },
};

export default function GrowthTrajectory() {
  const timelineRef = useRef(null);
  const animationRef = useRef(null);
  const pausedRef = useRef(false);

  function scrollTimeline(direction) {
    pausedRef.current = true;
    timelineRef.current?.scrollBy({
      left: direction * 620,
      behavior: 'smooth',
    });
  }

  useEffect(() => {
    const timeline = timelineRef.current;
    if (!timeline) return undefined;

    timeline.scrollLeft = 0;
    const startDelay = window.setTimeout(() => {
      const glide = () => {
        if (!pausedRef.current && timeline.scrollLeft < timeline.scrollWidth - timeline.clientWidth - 2) {
          timeline.scrollLeft += 0.55;
          animationRef.current = window.requestAnimationFrame(glide);
        }
      };

      animationRef.current = window.requestAnimationFrame(glide);
    }, 650);

    return () => {
      window.clearTimeout(startDelay);
      if (animationRef.current) {
        window.cancelAnimationFrame(animationRef.current);
      }
    };
  }, []);

  return (
    <div className="space-y-7">
      <Card className="overflow-hidden" padded={false}>
        <div className="flex flex-col gap-5 border-b border-slate-100 p-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <div className="flex items-center gap-3">
              <h2 className="text-2xl font-black text-ink">Your Growth Timeline</h2>
              <Info size={17} className="text-muted" />
            </div>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button variant="outline" className="h-11 px-4 py-0 text-sm">
              View by:
              <span className="font-black text-ink">Timeline</span>
              <ChevronDown size={15} />
            </Button>
            <Button variant="outline" className="h-11 px-4 py-0 text-sm">
              <FileText size={16} />
              All Evidence (22)
            </Button>
          </div>
        </div>

        <div className="relative">
          <button
            onClick={() => scrollTimeline(-1)}
            className="absolute left-4 top-1/2 z-10 hidden h-12 w-12 -translate-y-1/2 place-items-center rounded-full border border-primary/20 bg-white text-primary shadow-lg shadow-primary/10 transition hover:-translate-x-0.5 hover:bg-violetSoft lg:grid"
            aria-label="Scroll timeline left"
          >
            <ChevronRight size={22} className="rotate-180" />
          </button>
          <button
            onClick={() => scrollTimeline(1)}
            className="absolute right-4 top-1/2 z-10 hidden h-12 w-12 -translate-y-1/2 place-items-center rounded-full border border-primary/20 bg-white text-primary shadow-lg shadow-primary/10 transition hover:translate-x-0.5 hover:bg-violetSoft lg:grid"
            aria-label="Scroll timeline right"
          >
            <ChevronRight size={22} />
          </button>

          <div
            ref={timelineRef}
            onMouseEnter={() => {
              pausedRef.current = true;
            }}
            onTouchStart={() => {
              pausedRef.current = true;
            }}
            className="custom-scroll overflow-x-auto px-7 pb-7 pt-10 scroll-smooth"
          >
            <div className="relative min-w-[2160px]">
              <div className="absolute left-[88px] right-[88px] top-[70px] h-[3px] rounded-full bg-gradient-to-r from-emerald-400 via-primary to-rose-400" />
              <div className="grid grid-cols-10 gap-8">
                {milestones.map((milestone, index) => (
                  <Milestone key={`${milestone.title}-${index}`} milestone={milestone} index={index} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </Card>

      <div className="grid grid-cols-1 gap-7 xl:grid-cols-[1.05fr_1fr]">
        <Card>
          <div className="flex items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-3">
                <h2 className="text-xl font-black text-ink">Readiness Growth</h2>
                <Info size={16} className="text-muted" />
              </div>
              <p className="mt-2 text-sm font-medium text-[#405082]">Your overall readiness score has steadily improved as more evidence was added.</p>
            </div>
            <Button variant="outline" className="h-10 px-4 py-0 text-sm">Last 6 months <ChevronDown size={15} /></Button>
          </div>
          <div className="mt-8">
            <TrendChart />
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-black text-ink">Skill Progression</h2>
              <p className="mt-2 text-sm font-medium text-[#405082]">How your core ability areas changed from early coursework to current evidence.</p>
            </div>
            <Badge tone="green" className="px-3 py-1.5">Growing</Badge>
          </div>
          <div className="mt-7 space-y-5">
            {skillProgress.map(([skill, start, current, label, tone]) => (
              <div key={skill}>
                <div className="mb-2 flex items-center justify-between gap-4">
                  <div className="text-base font-black text-ink">{skill}</div>
                  <div className={`text-sm font-black ${tone === 'green' ? 'text-emerald-600' : tone === 'orange' ? 'text-orange-600' : 'text-blue-600'}`}>
                    {current}% {label}
                  </div>
                </div>
                <div className="grid grid-cols-[52px_1fr_52px] items-center gap-3">
                  <span className="text-sm font-bold text-muted">{start}%</span>
                  <ProgressBar value={current} tone={tone === 'green' ? 'green' : tone === 'orange' ? 'orange' : 'blue'} className="h-3 bg-slate-100" />
                  <span className="text-right text-sm font-black text-ink">{current}%</span>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 gap-7 xl:grid-cols-[1fr_0.9fr]">
        <Card>
          <div className="flex items-center gap-3">
            <Sparkles size={21} className="text-primary" />
            <h2 className="text-xl font-black text-ink">Growth Highlights</h2>
          </div>
          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
            {highlights.map(([label, value, meta, icon, tone]) => (
              <HighlightCard key={label} label={label} value={value} meta={meta} icon={icon} tone={tone} />
            ))}
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-black text-ink">Next Growth Focus</h2>
              <p className="mt-2 text-sm font-medium text-[#405082]">Recommended areas to raise your opportunity match score.</p>
            </div>
            <LineChart size={22} className="text-primary" />
          </div>
          <div className="mt-6 space-y-4">
            {nextSteps.map(([title, desc, gap, priority]) => (
              <div key={title} className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-base font-black text-ink">{title}</h3>
                    <p className="mt-2 text-sm font-medium leading-6 text-[#405082]">{desc}</p>
                  </div>
                  <Badge tone={priority === 'High' ? 'red' : 'orange'}>{priority}</Badge>
                </div>
                <div className="mt-4 grid grid-cols-[1fr_50px] items-center gap-3">
                  <ProgressBar value={gap} tone={priority === 'High' ? 'red' : 'orange'} className="h-2 bg-slate-100" />
                  <span className="text-right text-sm font-black text-rose-600">{gap}%</span>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}

function Milestone({ milestone, index }) {
  const Icon = milestone.icon;
  const tone = toneStyles[milestone.tone];

  return (
    <div className="relative min-w-0 text-center">
      <div className="h-[52px]">
        {milestone.year ? (
          <div className="text-xs font-black uppercase tracking-wide text-[#405082]">
            {milestone.year}
            {milestone.date ? <div className="mt-0.5 text-sm text-ink">{milestone.date}</div> : null}
          </div>
        ) : null}
      </div>
      <div className="relative z-10 mx-auto grid h-7 w-7 place-items-center rounded-full bg-white shadow-sm ring-2 ring-slate-100">
        <span className={`h-3.5 w-3.5 rounded-full ${tone.dot}`} />
      </div>
      <div className="mt-5 flex items-center justify-center gap-4">
        <div className={`grid h-[74px] w-[74px] place-items-center rounded-full ring-1 ${tone.icon}`}>
          <Icon size={30} />
        </div>
        {index < milestones.length - 1 ? <ChevronRight size={20} className="text-slate-300" /> : null}
      </div>
      <h3 className="mx-auto mt-5 min-h-[56px] max-w-[190px] text-lg font-black leading-7 text-ink">{milestone.title}</h3>
      <span className={`mt-3 inline-flex rounded-md px-3 py-1.5 text-xs font-black ${tone.badge}`}>{milestone.category}</span>
      <div className="mt-6 border-t border-slate-100 pt-4 text-left">
        <div className="mb-3 text-xs font-black uppercase tracking-[0.16em] text-[#526795]">Key Evidence</div>
        <ul className="space-y-2">
          {milestone.evidence.map((item) => (
            <li key={item} className="flex items-start gap-2 text-[15px] font-semibold leading-6 text-[#24366f]">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#405082]" />
              {item}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function TrendChart() {
  const points = [
    ['Dec 2025', 48],
    ['Jan 2026', 52],
    ['Feb 2026', 55],
    ['Mar 2026', 58],
    ['Apr 2026', 60],
    ['May 2026', 62],
  ];
  const width = 680;
  const height = 250;
  const padX = 54;
  const padY = 28;
  const coords = points.map(([, value], index) => {
    const x = padX + index * ((width - padX * 2) / (points.length - 1));
    const y = height - padY - (value / 100) * (height - padY * 2);
    return [x, y, value];
  });
  const path = coords.map(([x, y], index) => `${index === 0 ? 'M' : 'L'} ${x} ${y}`).join(' ');

  return (
    <div className="overflow-x-auto">
      <svg viewBox={`0 0 ${width} ${height}`} className="min-w-[620px]">
        {[0, 25, 50, 75, 100].map((tick) => {
          const y = height - padY - (tick / 100) * (height - padY * 2);
          return (
            <g key={tick}>
              <line x1={padX} x2={width - padX} y1={y} y2={y} stroke="#e8ebf7" strokeWidth="1" />
              <text x="8" y={y + 4} className="fill-[#526795] text-[12px] font-bold">{tick}%</text>
            </g>
          );
        })}
        <path d={path} fill="none" stroke="#5f33e1" strokeWidth="4" strokeLinecap="round" />
        {coords.map(([x, y, value], index) => (
          <g key={points[index][0]}>
            <circle cx={x} cy={y} r="6" fill="#5f33e1" stroke="white" strokeWidth="3" />
            <text x={x} y={y - 18} textAnchor="middle" className="fill-[#17235a] text-[14px] font-black">{value}%</text>
            <text x={x} y={height - 5} textAnchor="middle" className="fill-[#526795] text-[12px] font-bold">{points[index][0]}</text>
          </g>
        ))}
      </svg>
      <div className="mt-2 flex items-center justify-center gap-2 text-sm font-semibold text-[#405082]">
        <span className="h-2.5 w-2.5 rounded-full bg-primary" />
        Overall Readiness Score
      </div>
    </div>
  );
}

function HighlightCard({ label, value, meta, icon, tone }) {
  const Icon = icon;
  const styles = toneStyles[tone];
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-center gap-4">
        <span className={`grid h-12 w-12 place-items-center rounded-full ring-1 ${styles.icon}`}>
          <Icon size={24} />
        </span>
        <div>
          <div className="text-sm font-black uppercase tracking-wide text-muted">{label}</div>
          <div className="mt-2 text-lg font-black text-ink">{value}</div>
          <div className="mt-1 text-sm font-bold text-primary">{meta}</div>
        </div>
      </div>
    </div>
  );
}
