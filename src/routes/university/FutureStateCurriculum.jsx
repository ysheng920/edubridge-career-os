import {
  AlertTriangle,
  ArrowRight,
  BarChart3,
  BookOpenCheck,
  CalendarDays,
  ChevronDown,
  Cloud,
  Code2,
  Database,
  Download,
  GraduationCap,
  Info,
  RefreshCw,
  Sparkles,
  UsersRound,
} from 'lucide-react';
import Badge from '../../components/Badge.jsx';
import Button from '../../components/Button.jsx';
import Card from '../../components/Card.jsx';

const coverageRows = [
  ['Programming Fundamentals', 85, 82, 3, 'Good'],
  ['Database & SQL', 78, 76, 2, 'Good'],
  ['AI / LLM / RAG', 80, 45, 35, 'High'],
  ['Cloud Deployment', 76, 38, 38, 'High'],
  ['DevOps / CI-CD', 70, 30, 40, 'High'],
  ['Testing & QA', 65, 35, 30, 'High'],
  ['Cybersecurity Basics', 58, 56, 2, 'Medium'],
  ['Soft Skills & Communication', 73, 66, 7, 'Good'],
];

const priorityGaps = [
  ['DevOps / CI-CD', '70%', '30%', '40%', '+40% vs last year', UsersRound],
  ['Cloud Deployment', '76%', '38%', '38%', '+35% vs last year', Cloud],
  ['AI / LLM / RAG', '80%', '45%', '35%', '+28% vs last year', Sparkles],
  ['Testing & QA', '65%', '35%', '30%', '+22% vs last year', Code2],
];

const courseRecommendations = [
  ['Server-Side Web Applications', 'Backend dev, MVC, database integration', 'Deployment, API testing, CI/CD workflow', 'Add Docker deployment, API testing, and GitHub Actions mini assignment.', 'High', 4],
  ['Distributed Systems', 'System concepts, networked apps, distributed architecture', 'Cloud-native deployment and scalability', 'Add cloud service lab and scalability case study using AWS/Azure/Firebase.', 'High', 4],
  ['Database Technology', 'Relational DB, SQL queries, normalization', 'NoSQL, vector database, modern retrieval systems', 'Add MongoDB or Chroma vector DB mini lab for AI applications.', 'Medium', 3],
  ['AI / Data Science', 'AI concepts, basic model understanding', 'Applied LLM workflow, RAG, evaluation', 'Add RAG assistant mini project with retrieval, prompt design, evaluation.', 'High', 3],
  ['Software Engineering', 'SDLC, documentation, project management', 'Automated testing, CI/CD, code review', 'Add unit testing, CI/CD pipeline, and code review checklist to rubric.', 'High', 3],
];

const aiActions = [
  ['Add Cloud Deployment & DevOps Lab', 'High industry demand for deployment, CI/CD, and cloud-native applications.', 'High', Cloud],
  ['Add RAG & Vector Database Mini Project', 'Applied AI skills are increasingly required in job postings.', 'High', Sparkles],
  ['Update Final Year Project Rubric', 'Require deployment, testing evidence, documentation, and GitHub portfolio readiness.', 'Medium', BookOpenCheck],
  ['Integrate Employer-Backed Case Studies', 'Increase real-world relevance and improve project quality and problem-solving.', 'Medium', UsersRound],
];

export default function FutureStateCurriculum() {
  return (
    <div className="space-y-6">
      <div className="flex justify-end gap-3">
        <SelectBox value="2025/2026 Academic Year" />
        <Button variant="outline" className="h-11 border-primary/30 bg-white px-5 text-primary shadow-sm">
          <Download size={15} /> Export Report
        </Button>
      </div>

      <Card className="p-0">
        <div className="grid grid-cols-1 overflow-hidden xl:grid-cols-[1.06fr_0.78fr_1.3fr]">
          <div className="p-7">
            <div className="flex items-start gap-5">
              <span className="grid h-16 w-16 shrink-0 place-items-center rounded-full bg-gradient-to-br from-[#5f33e1] to-[#8b5cf6] text-white shadow-lg shadow-primary/20">
                <GraduationCap size={32} />
              </span>
              <div>
                <div className="text-sm font-black text-[#24366f]">Programme</div>
                <h2 className="mt-1 text-2xl font-black text-ink">Bachelor of Computer Science</h2>
                <div className="mt-1 text-sm font-bold text-[#405082]">UTAR</div>
                <Badge tone="purple" className="mt-2">Final Year Cohort</Badge>
              </div>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-5 lg:grid-cols-4">
              <ProgrammeMeta icon={UsersRound} label="Market Data Source" value="10,000+" helper="Job Postings Analyzed" />
              <ProgrammeMeta icon={RefreshCw} label="Last Updated" value="30 May 2026" />
              <ProgrammeMeta icon={CalendarDays} label="Curriculum Version" value="2025.1" />
              <ProgrammeMeta icon={BarChart3} label="Compared To" value="2024 Cohort" />
            </div>
          </div>

          <div className="border-y border-slate-100 p-7 xl:border-x xl:border-y-0">
            <div className="flex items-center gap-2 text-sm font-black text-primary">
              <Sparkles size={16} /> AI Insight
            </div>
            <p className="mt-4 text-sm font-medium leading-6 text-[#24366f]">
              The programme has strong coverage in programming, database, and web development. Key gaps exist in applied AI, cloud deployment, DevOps/CI-CD, testing, and production-level practices.
            </p>
            <Button variant="outline" className="mt-6 h-11 rounded-lg border-primary/35 px-6 text-primary">
              View AI Analysis Details
            </Button>
          </div>

          <div className="grid grid-cols-2 divide-x divide-y divide-slate-100 p-0 lg:grid-cols-4 lg:divide-y-0">
            <SummaryMetric label="Overall Alignment Score" value="68%" helper="+6% vs last year" tone="green" progress />
            <SummaryMetric label="High Priority Gaps" value="7" helper="Areas to address" tone="red" icon={AlertTriangle} />
            <SummaryMetric label="Recommended Course Updates" value="4" helper="High impact" tone="green" icon={BookOpenCheck} />
            <SummaryMetric label="Skills Monitored" value="28" helper="Across core domains" tone="blue" icon={BarChart3} />
          </div>
        </div>
      </Card>

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-[1fr_1.08fr]">
        <Card>
          <h2 className="flex items-center gap-2 text-lg font-black text-ink">Market Demand vs Curriculum Coverage <Info size={14} className="text-muted" /></h2>
          <p className="mt-1 text-xs font-semibold text-muted">Comparison of industry demand and current curriculum coverage by skill area.</p>
          <div className="mt-5 flex items-center justify-center gap-8 text-xs font-bold text-[#405082]">
            <LegendDot color="#5f33e1" label="Market Demand (Industry)" />
            <LegendDot color="#c4a6ff" label="Current Curriculum Coverage" />
          </div>
          <div className="mt-6 space-y-4">
            {coverageRows.map(([skill, market, current, gap, status]) => (
              <CoverageRow key={skill} skill={skill} market={market} current={current} gap={gap} status={status} />
            ))}
          </div>
          <div className="mt-6 grid grid-cols-6 text-center text-xs font-bold text-[#60709a]">
            <span>0%</span><span>20%</span><span>40%</span><span>60%</span><span>80%</span><span>100%</span>
          </div>
        </Card>

        <Card>
          <h2 className="flex items-center gap-2 text-lg font-black text-ink">High-Priority Curriculum Gaps <Info size={14} className="text-muted" /></h2>
          <p className="mt-1 text-xs font-semibold text-muted">Top skill areas with the largest gaps between industry demand and curriculum coverage.</p>
          <div className="mt-5 overflow-hidden rounded-xl border border-slate-200">
            {priorityGaps.map(([skill, demand, coverage, gap, trend, Icon]) => (
              <div key={skill} className="grid grid-cols-[56px_1.2fr_0.95fr_0.72fr_0.72fr_28px] items-center gap-4 border-b border-slate-100 px-4 py-5 last:border-0">
                <span className="grid h-12 w-12 place-items-center rounded-full bg-violetSoft text-primary">
                  <Icon size={22} />
                </span>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-black text-ink">{skill}</h3>
                    <Badge tone="red" className="text-[10px]">High</Badge>
                  </div>
                  <div className="mt-3 text-xs font-bold text-muted">Market Demand</div>
                  <div className="text-lg font-black text-ink">{demand}</div>
                </div>
                <div className="border-l border-slate-100 pl-5">
                  <div className="text-xs font-bold text-muted">Current Coverage</div>
                  <div className="mt-2 text-lg font-black text-ink">{coverage}</div>
                </div>
                <div className="border-l border-slate-100 pl-5">
                  <div className="text-xs font-bold text-muted">Gap</div>
                  <div className="mt-1 text-2xl font-black text-rose-600">{gap}</div>
                  <div className="text-xs font-bold text-muted">{trend}</div>
                </div>
                <div className="border-l border-slate-100 pl-5">
                  <div className="text-xs font-bold text-muted">Impact on Graduates</div>
                  <Badge tone="red" className="mt-2">High</Badge>
                </div>
                <ArrowRight size={18} className="text-primary" />
              </div>
            ))}
          </div>
          <button className="mt-3 flex w-full items-center justify-center gap-2 text-sm font-black text-primary">
            View All Gaps <ArrowRight size={14} />
          </button>
        </Card>
      </div>

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-[1.28fr_0.82fr]">
        <Card>
          <h2 className="text-lg font-black text-ink">Course-Level Improvement Recommendations</h2>
          <p className="mt-1 text-xs font-semibold text-muted">Actionable suggestions to update courses and close skill gaps.</p>
          <div className="mt-5 overflow-x-auto">
            <table className="w-full min-w-[920px] text-left text-sm">
              <thead>
                <tr className="bg-violetSoft/40 text-xs font-black text-[#405082]">
                  <th className="px-3 py-3">Course</th>
                  <th className="px-3 py-3">Current Coverage</th>
                  <th className="px-3 py-3">Market Gap</th>
                  <th className="px-3 py-3">Recommended Update</th>
                  <th className="px-3 py-3 text-center">Priority</th>
                  <th className="px-3 py-3 text-center">Impact</th>
                  <th className="px-3 py-3" />
                </tr>
              </thead>
              <tbody>
                {courseRecommendations.map(([course, current, gap, update, priority, impact]) => (
                  <tr key={course} className="border-b border-slate-100 last:border-0">
                    <td className="px-3 py-4 font-black text-ink">{course}</td>
                    <td className="px-3 py-4 font-semibold text-[#24366f]">{current}</td>
                    <td className="px-3 py-4 font-semibold text-[#24366f]">{gap}</td>
                    <td className="px-3 py-4 font-semibold text-[#24366f]">{update}</td>
                    <td className="px-3 py-4 text-center"><Badge tone={priority === 'High' ? 'red' : 'orange'}>{priority}</Badge></td>
                    <td className="px-3 py-4">
                      <div className="mx-auto flex w-16 gap-1">
                        {Array.from({ length: 4 }).map((_, index) => (
                          <span key={index} className={`h-2 flex-1 rounded-full ${index < impact ? 'bg-emerald-500' : 'bg-slate-100'}`} />
                        ))}
                      </div>
                    </td>
                    <td className="px-3 py-4 text-right"><ArrowRight size={16} className="text-primary" /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <button className="mt-5 flex w-full items-center justify-center gap-2 text-sm font-black text-primary">
            View All Courses <ArrowRight size={14} />
          </button>
        </Card>

        <Card>
          <h2 className="text-lg font-black text-ink">AI Recommended Curriculum Actions</h2>
          <p className="mt-1 text-xs font-semibold text-muted">Top actions to future-proof the curriculum and improve graduate readiness.</p>
          <div className="mt-5 overflow-hidden rounded-xl border border-slate-200">
            {aiActions.map(([title, text, priority, Icon]) => (
              <div key={title} className="flex items-center gap-4 border-b border-slate-100 px-4 py-4 last:border-0">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-violetSoft text-primary">
                  <Icon size={22} />
                </span>
                <div className="min-w-0 flex-1">
                  <h3 className="font-black text-ink">{title}</h3>
                  <p className="mt-1 text-sm font-medium leading-5 text-[#405082]">{text}</p>
                </div>
                <Badge tone={priority === 'High' ? 'red' : 'orange'}>{priority}</Badge>
                <ArrowRight size={16} className="text-primary" />
              </div>
            ))}
          </div>
          <button className="mt-5 flex w-full items-center justify-center gap-2 text-sm font-black text-primary">
            View Full Action Plan <ArrowRight size={14} />
          </button>
        </Card>
      </div>
    </div>
  );
}

function SelectBox({ value }) {
  return (
    <button className="inline-flex h-11 min-w-[220px] items-center justify-between gap-5 rounded-lg border border-slate-200 bg-white px-5 text-sm font-bold text-[#24366f] shadow-sm">
      {value}
      <ChevronDown size={15} />
    </button>
  );
}

function ProgrammeMeta({ icon: Icon, label, value, helper }) {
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

function SummaryMetric({ label, value, helper, tone, icon: Icon, progress = false }) {
  const iconClasses = {
    green: 'bg-emerald-50 text-emerald-600',
    red: 'bg-rose-50 text-rose-500',
    blue: 'bg-blue-50 text-blue-600',
  };

  return (
    <div className="p-6">
      <div className="text-xs font-black text-[#24366f]">{label}</div>
      <div className={`mt-4 text-4xl font-black ${tone === 'green' ? 'text-emerald-600' : 'text-ink'}`}>{value}</div>
      <div className="mt-2 text-sm font-bold text-[#24366f]">{helper}</div>
      {progress ? (
        <div className="mt-7 h-1.5 overflow-hidden rounded-full bg-slate-200">
          <div className="h-full w-[68%] rounded-full bg-primary" />
        </div>
      ) : (
        Icon && <span className={`mt-7 grid h-9 w-9 place-items-center rounded-lg ${iconClasses[tone]}`}><Icon size={18} /></span>
      )}
    </div>
  );
}

function CoverageRow({ skill, market, current, gap, status }) {
  return (
    <div className="grid grid-cols-[190px_1fr_54px_64px] items-center gap-4 text-sm">
      <div className="font-bold text-[#24366f]">{skill}</div>
      <div className="relative h-6">
        <div className="absolute left-0 right-0 top-1 h-2.5 rounded-full bg-slate-100" />
        <div className="absolute left-0 top-1 h-2.5 rounded-full bg-primary" style={{ width: `${market}%` }} />
        <div className="absolute left-0 top-3.5 h-2 rounded-full bg-[#c4a6ff]" style={{ width: `${current}%` }} />
        <div className="absolute -bottom-4 left-0 right-0 grid grid-cols-5">
          {Array.from({ length: 5 }).map((_, index) => <span key={index} className="h-6 border-l border-slate-100 last:border-r" />)}
        </div>
      </div>
      <div className="text-right text-sm font-black text-ink">{gap}%</div>
      <Badge tone={status === 'Good' ? 'green' : status === 'High' ? 'red' : 'orange'} className="justify-center">{status}</Badge>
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
