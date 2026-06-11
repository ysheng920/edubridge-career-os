import {
  ArrowRight,
  Brain,
  BriefcaseBusiness,
  Check,
  ChevronLeft,
  ChevronRight,
  Cloud,
  Code2,
  Database,
  Download,
  FileCode2,
  Globe,
  HelpCircle,
  LineChart,
  PlayCircle,
  RefreshCw,
  Rocket,
  Sparkles,
  Star,
  Target,
  Trophy,
} from 'lucide-react';
import { useState, useEffect } from 'react';
import Badge from '../../components/Badge.jsx';
import Button from '../../components/Button.jsx';
import Card from '../../components/Card.jsx';

const milestones = [
  {
    title: 'Programming Foundation',
    date: 'Aug 2022',
    year: '2022',
    yearLabel: 'Year 1',
    icon: Code2,
    tone: 'purple',
    tag: 'Academic',
    summary: 'Learned Python, C++ and programming fundamentals.',
    skills: ['Python', 'C++', 'Problem Solving'],
    evidence: 'Programming coursework',
  },
  {
    title: 'Data Structures & Algorithms',
    date: 'Jan 2023',
    year: '',
    icon: FileCode2,
    tone: 'orange',
    tag: 'Academic',
    summary: 'Strengthened problem solving and algorithmic thinking.',
    skills: ['Data Structures', 'Algorithms', 'Complexity'],
    evidence: 'Algorithm assignments',
  },
  {
    title: 'Database & SQL',
    date: 'May 2023',
    year: '2023',
    yearLabel: 'Year 2',
    icon: Database,
    tone: 'green',
    tag: 'Academic',
    summary: 'Learned database design and SQL querying.',
    skills: ['SQL', 'Schema Design', 'Reporting'],
    evidence: 'Database project',
  },
  {
    title: 'Web Development (PHP / MVC)',
    date: 'Sep 2023',
    year: '',
    icon: Globe,
    tone: 'blue',
    tag: 'Project',
    summary: 'Built web applications using PHP and MVC architecture.',
    skills: ['PHP', 'MVC', 'Backend'],
    evidence: 'PHP mini project',
  },
  {
    title: 'Cloud & Firebase Exploration',
    date: 'Mar 2024',
    year: '2024',
    yearLabel: 'Year 3',
    icon: Cloud,
    tone: 'purple',
    tag: 'Project',
    summary: 'Implemented real-time features and cloud services.',
    skills: ['Firebase', 'Cloud Services', 'Realtime Data'],
    evidence: 'Smart Agriculture Dashboard',
  },
  {
    title: 'Hackathon Experience',
    date: 'Aug 2024',
    year: '',
    icon: Trophy,
    tone: 'orange',
    tag: 'Achievement',
    summary: 'Won award for best documentation and teamwork.',
    skills: ['Teamwork', 'Presentation', 'Innovation'],
    evidence: 'Best Practices Award',
  },
  {
    title: 'LLM / RAG Project',
    date: 'Dec 2024',
    year: '',
    icon: Brain,
    tone: 'purple',
    tag: 'Project',
    summary: 'Built a Retrieval-Augmented Generation application that answers user queries based on uploaded documents using LLM.',
    skills: ['LLM Workflow', 'RAG Pipeline', 'Vector Database', 'FastAPI', 'LangChain', 'Prompt Engineering'],
    evidence: 'GitHub Repository',
    source: 'viannechong/rag-assistant',
    current: true,
  },
  {
    title: 'Internship (Jabil Malaysia)',
    date: 'Jan - Apr 2026',
    year: 'Now',
    yearLabel: '2026',
    icon: BriefcaseBusiness,
    tone: 'green',
    tag: 'Internship',
    summary: 'Worked on dashboard development and analytics.',
    skills: ['Power BI', 'SQL', 'Business Analytics'],
    evidence: 'Internship dashboard',
  },
];

const analysisCards = [
  {
    title: 'Trajectory Signal',
    icon: LineChart,
    tone: 'purple',
    text: 'Clear transition from programming foundation to full-stack system building and AI application development.',
    badge: 'Strong Progress',
  },
  {
    title: 'Strength Pattern',
    icon: Star,
    tone: 'green',
    items: [
      'Consistent project-based learning',
      'Strong hands-on builder profile',
      'Connects frontend, backend, cloud, and AI tools',
      'Good internship exposure in real-world analytics',
    ],
    badge: 'Strong Foundation',
  },
  {
    title: 'Next Risk Flag',
    icon: Target,
    tone: 'orange',
    items: [
      'AI model evaluation & metrics',
      'Cloud deployment & DevOps',
      'System design and scalability experience',
    ],
    badge: 'Needs Focus',
  },
];

const careerPaths = [
  ['AI Application Developer', 'Build AI-powered applications with LLMs, APIs and intelligent systems.', 86, Rocket],
  ['Data / AI Analyst', 'Analyze data and build dashboards to drive business and product decisions.', 78, Sparkles],
  ['Full-stack Developer', 'Design and build end-to-end web applications and system solutions.', 75, Code2],
];

const toneStyles = {
  purple: {
    icon: 'bg-violetSoft text-primary border-primary/10',
    badge: 'purple',
    dot: 'bg-primary',
  },
  orange: {
    icon: 'bg-orange-50 text-orange-500 border-orange-100',
    badge: 'orange',
    dot: 'bg-orange-400',
  },
  green: {
    icon: 'bg-emerald-50 text-emerald-600 border-emerald-100',
    badge: 'green',
    dot: 'bg-emerald-500',
  },
  blue: {
    icon: 'bg-blue-50 text-blue-600 border-blue-100',
    badge: 'blue',
    dot: 'bg-blue-500',
  },
};

export default function GrowthTrajectory() {
  const [selectedIndex, setSelectedIndex] = useState(6);
  const selected = milestones[selectedIndex];
  const [startIndex, setStartIndex] = useState(0);
  const visibleItems = 4;

  const handleNext = () => {
    setStartIndex((prev) => {
      const nextIndex = prev + 1;
      if (nextIndex <= milestones.length - visibleItems) {
        return nextIndex;
      }
      return prev;
    });
  };

  const handlePrev = () => {
    setStartIndex((prev) => {
      const nextIndex = prev - 1;
      if (nextIndex >= 0) {
        return nextIndex;
      }
      return prev;
    });
  };

  const handleMilestoneClick = (index) => {
    setSelectedIndex(index);
    setStartIndex((prev) => {
      const maxStart = milestones.length - visibleItems;
      const isRightEdgeItem = index >= prev + visibleItems - 1;
      const hasMoreAfterSelection = index < milestones.length - 1;

      if (isRightEdgeItem && hasMoreAfterSelection && prev < maxStart) {
        return prev + 1;
      }

      return prev;
    });
  };

  return (
    <div className="space-y-7">
      <Card className="border-primary/15 bg-gradient-to-r from-white via-violetSoft/45 to-white shadow-lg shadow-primary/5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 className="flex items-center gap-3 text-xl font-black text-ink">
            <Sparkles size={20} className="text-primary" />
            AI Trajectory Summary
          </h2>
          <div className="flex items-center gap-2 text-sm font-black text-[#405082]">
            Last updated: 30 May 2026, 2:30 PM
            <RefreshCw size={15} className="text-primary" />
          </div>
        </div>

        <div className="mt-5 rounded-xl border border-primary/10 bg-white/80 p-6">
          <p className="text-xl font-black text-ink">
            You are transitioning from <span className="text-primary">Full-stack Developer</span> toward <span className="text-primary">AI Application Developer</span>.
          </p>
          <div className="mt-6 grid grid-cols-1 gap-5 lg:grid-cols-3">
            <SummarySignal icon={LineChart} label="Trajectory Strength" value="Strong" text="Your growth shows consistent progress and clear direction." tone="purple" />
            <SummarySignal icon={Target} label="Direction Clarity" value="High" text="AI is confident about your current career direction." tone="green" />
            <SummarySignal icon={Rocket} label="Next Focus Area" value="AI Model Evaluation Cloud Deployment" text="Strengthen these areas to accelerate your career growth." tone="purple" />
          </div>
        </div>
      </Card>

      <div className="grid grid-cols-1 gap-7 xl:grid-cols-[minmax(0,1fr)_390px]">
        <div className="space-y-7">
          <Card className="overflow-hidden" padded={false}>
            <div className="flex flex-col gap-4 border-b border-slate-100 p-6 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <h2 className="flex items-center gap-2 text-xl font-black text-ink">
                  Your Growth Timeline
                  <HelpCircle size={16} className="text-muted" />
                </h2>
                <p className="mt-2 text-sm font-medium text-[#405082]">Key milestones based on your academic, project, and work evidence.</p>
              </div>
              <div className="flex rounded-lg border border-slate-200 bg-white p-1 shadow-sm">
                <button className="rounded-md bg-violetSoft px-7 py-3 text-sm font-black text-primary">Timeline View</button>
                <button className="rounded-md px-7 py-3 text-sm font-black text-[#405082]">Skills Trend</button>
              </div>
            </div>

            <div className="relative px-12 pb-6 pt-8 select-none">
              {/* Left Arrow Button */}
              <button 
                onClick={handlePrev}
                disabled={startIndex === 0}
                className="absolute left-3 top-[calc(50%+10px)] -translate-y-1/2 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-primary shadow-md transition hover:bg-slate-50 hover:scale-105 active:scale-95 disabled:opacity-30 disabled:pointer-events-none"
              >
                <ChevronLeft size={20} className="stroke-[2.5]" />
              </button>

              {/* Right Arrow Button */}
              <button 
                onClick={handleNext}
                disabled={startIndex >= milestones.length - visibleItems}
                className="absolute right-3 top-[calc(50%+10px)] -translate-y-1/2 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-primary shadow-md transition hover:bg-slate-50 hover:scale-105 active:scale-95 disabled:opacity-30 disabled:pointer-events-none"
              >
                <ChevronRight size={20} className="stroke-[2.5]" />
              </button>

              {/* Viewport */}
              <div className="overflow-hidden">
                <div 
                  className="relative flex transition-transform duration-500 ease-out"
                  style={{
                    transform: `translateX(-${startIndex * (100 / milestones.length)}%)`,
                    width: `${(milestones.length / visibleItems) * 100}%`
                  }}
                >
                  {/* Connecting Line */}
                  <div 
                    className="absolute top-[78px] h-[3px] rounded-full bg-gradient-to-r from-violet-200 via-primary/40 to-emerald-200"
                    style={{
                      left: `${50 / milestones.length}%`,
                      right: `${50 / milestones.length}%`
                    }}
                  />

                  {milestones.map((milestone, index) => (
                    <div 
                      key={milestone.title} 
                      style={{ width: `${100 / milestones.length}%` }}
                      className="flex-shrink-0 px-4"
                    >
                      <TimelineMilestone
                        milestone={milestone}
                        active={selectedIndex === index}
                        onClick={() => handleMilestoneClick(index)}
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Card>

          <div className="grid grid-cols-1 gap-7 2xl:grid-cols-[1.05fr_0.95fr]">
            <Card>
              <h2 className="text-xl font-black text-ink">AI Trajectory Analysis</h2>
              <div className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-3">
                {analysisCards.map((card) => <AnalysisCard key={card.title} card={card} />)}
              </div>
              <Button variant="outline" className="mx-auto mt-6 flex w-full max-w-[340px] justify-center py-3">
                View Skill Gaps & 90-Day Plan
                <ArrowRight size={17} />
              </Button>
            </Card>

            <Card>
              <div className="flex items-center justify-between gap-4">
                <div>
                  <h2 className="text-xl font-black text-ink">Recommended Career Paths</h2>
                  <p className="mt-2 text-sm font-medium text-[#405082]">Based on your growth trajectory and current skills.</p>
                </div>
                <button className="text-sm font-black text-primary">View all paths</button>
              </div>
              <div className="mt-5 space-y-3">
                {careerPaths.map(([title, text, score, icon]) => (
                  <CareerPath key={title} title={title} text={text} score={score} icon={icon} />
                ))}
              </div>
              <div className="mt-5 flex items-center gap-2 text-xs font-medium text-muted">
                <HelpCircle size={14} />
                Match % is calculated based on your skills, evidence, and trajectory.
              </div>
            </Card>
          </div>
        </div>

        <SelectedMilestonePanel milestone={selected} />
      </div>
    </div>
  );
}

function SummarySignal({ icon: Icon, label, value, text, tone }) {
  const styles = toneStyles[tone];
  return (
    <div className="grid grid-cols-[64px_1fr] gap-4">
      <span className={`grid h-16 w-16 place-items-center rounded-xl border ${styles.icon}`}>
        <Icon size={30} />
      </span>
      <div>
        <div className="text-sm font-black text-[#405082]">{label}</div>
        <div className={`mt-2 text-lg font-black ${tone === 'green' ? 'text-emerald-600' : 'text-primary'}`}>{value}</div>
        <p className="mt-2 text-sm font-medium leading-6 text-[#405082]">{text}</p>
      </div>
    </div>
  );
}

function TimelineMilestone({ milestone, active, onClick }) {
  const Icon = milestone.icon;
  const styles = toneStyles[milestone.tone];

  return (
    <button onClick={onClick} className="relative min-w-0 text-center">
      <div className="h-[52px] text-left">
        {milestone.year ? (
          <div className="text-sm font-black text-[#405082]">
            {milestone.year}
            {milestone.yearLabel ? <div className="mt-1 text-xs font-medium text-[#405082]">{milestone.yearLabel}</div> : null}
          </div>
        ) : null}
      </div>
      <div className={`relative z-10 mx-auto grid h-14 w-14 place-items-center rounded-full border-2 shadow-sm transition ${
        active
          ? 'border-primary bg-primary text-white shadow-primary/25 ring-4 ring-primary/20'
          : 'border-slate-200 bg-white text-[#405082]'
      }`}>
        <span className={`absolute -top-1 -right-1 h-3.5 w-3.5 rounded-full border-2 border-white ${active ? 'bg-primary' : styles.dot}`} />
        <Icon size={26} />
      </div>
      <h3 className={`mx-auto mt-4 min-h-[58px] max-w-[160px] rounded-xl px-2 py-1.5 text-sm font-black leading-5 transition ${
        active ? 'bg-violetSoft text-primary ring-1 ring-primary/20' : 'text-ink'
      }`}>{milestone.title}</h3>
      <div className="mt-2 text-xs font-bold text-[#405082]">{milestone.date}</div>
      <p className="mx-auto mt-4 min-h-[72px] max-w-[150px] text-xs font-medium leading-5 text-[#405082]">{milestone.summary}</p>
      <Badge tone={styles.badge} className="mt-3">{milestone.tag}</Badge>
    </button>
  );
}

function SelectedMilestonePanel({ milestone }) {
  const Icon = milestone.icon;
  const styles = toneStyles[milestone.tone];

  return (
    <Card className="sticky top-28 h-fit">
      <div className="flex items-start justify-between gap-4">
        <h2 className="text-lg font-black text-ink">Selected Milestone</h2>
        <button className="text-primary">x</button>
      </div>

      <div className="mt-7 flex items-center gap-4">
        <span className={`grid h-14 w-14 place-items-center rounded-full border ${styles.icon}`}>
          <Icon size={26} />
        </span>
        <div>
          <h3 className="text-base font-black text-ink">{milestone.title}</h3>
          <div className="mt-2 flex items-center gap-3">
            <Badge tone={styles.badge}>{milestone.tag}</Badge>
            <span className="text-xs font-bold text-muted">{milestone.date}</span>
          </div>
        </div>
      </div>

      <section className="mt-7">
        <h4 className="text-sm font-black text-ink">About this milestone</h4>
        <p className="mt-3 text-sm font-medium leading-7 text-[#405082]">{milestone.summary}</p>
      </section>

      <section className="mt-7">
        <h4 className="text-sm font-black text-ink">Skills Extracted</h4>
        <div className="mt-3 flex flex-wrap gap-2">
          {milestone.skills.map((skill) => <Badge key={skill}>{skill}</Badge>)}
        </div>
      </section>

      <section className="mt-7">
        <h4 className="text-sm font-black text-ink">Career Signal</h4>
        <p className="mt-3 text-sm font-medium leading-7 text-[#405082]">This milestone shows your transition from traditional web development to AI-powered application development.</p>
        <Badge tone="green" className="mt-3">High Impact</Badge>
      </section>

      <section className="mt-7">
        <h4 className="text-sm font-black text-ink">Evidence Source</h4>
        <div className="mt-3 flex items-center justify-between rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <div className="flex items-center gap-3">
            <Code2 size={24} className="text-ink" />
            <div>
              <div className="text-sm font-black text-ink">{milestone.evidence}</div>
              <div className="mt-1 text-xs font-medium text-[#405082]">{milestone.source || milestone.title}</div>
            </div>
          </div>
          <ChevronRight size={18} className="text-primary" />
        </div>
      </section>

      <section className="mt-7">
        <h4 className="text-sm font-black text-ink">Related to Career Path</h4>
        <div className="mt-3 rounded-xl border border-slate-200 bg-white p-4 text-sm font-black text-ink shadow-sm">
          AI Application Developer <span className="float-right text-emerald-600">86% match</span>
        </div>
      </section>

      <Button variant="outline" className="mt-8 w-full justify-center py-4">
        View Full Evidence
        <ArrowRight size={17} />
      </Button>
    </Card>
  );
}

function AnalysisCard({ card }) {
  const Icon = card.icon;
  const styles = toneStyles[card.tone];

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex items-center gap-3">
        <span className={`grid h-11 w-11 place-items-center rounded-lg border ${styles.icon}`}>
          <Icon size={22} />
        </span>
        <h3 className="font-black text-ink">{card.title}</h3>
      </div>
      {card.items ? (
        <ul className="mt-5 space-y-2 text-sm font-medium leading-6 text-[#405082]">
          {card.items.map((item) => (
            <li key={item} className="flex items-start gap-2">
              <Check size={15} className="mt-1 shrink-0 text-emerald-600" />
              {item}
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-5 text-sm font-medium leading-7 text-[#405082]">{card.text}</p>
      )}
      <Badge tone={styles.badge} className="mt-5">{card.badge}</Badge>
    </div>
  );
}

function CareerPath({ title, text, score, icon: Icon }) {
  return (
    <div className="grid grid-cols-[44px_1fr_auto] items-center gap-4 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <span className="grid h-11 w-11 place-items-center rounded-lg bg-violetSoft text-primary">
        <Icon size={22} />
      </span>
      <div>
        <h3 className="font-black text-ink">{title}</h3>
        <p className="mt-1 text-xs font-medium leading-5 text-[#405082]">{text}</p>
      </div>
      <div className="text-right">
        <div className="text-lg font-black text-emerald-600">{score}%</div>
        <div className="text-xs font-black text-emerald-600">Match</div>
      </div>
    </div>
  );
}
