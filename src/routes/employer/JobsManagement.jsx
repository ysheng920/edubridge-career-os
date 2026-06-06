import {
  ArrowRight,
  BarChart3,
  Brain,
  Check,
  CheckCircle2,
  Cloud,
  Code2,
  Database,
  GitBranch,
  Info,
  Layers3,
  Lightbulb,
  Network,
  Sparkles,
  Target,
  X,
} from 'lucide-react';
import Badge from '../../components/Badge.jsx';
import Button from '../../components/Button.jsx';
import Card from '../../components/Card.jsx';
import ProgressBar from '../../components/ProgressBar.jsx';

const steps = [
  ['Paste JD', 'Input job description'],
  ['AI JD Parser', 'Extract skills & insights'],
  ['Trajectory Target', 'Set future direction'],
  ['Review & Publish', 'Confirm & go live'],
];

const mustHaveSkills = ['Python', 'LLM / RAG', 'API Integration', 'FastAPI', 'Git', 'Data Structures', 'Problem Solving', 'RESTful APIs'];
const niceSkills = ['Azure (Basic)', 'SQL / NoSQL', 'Docker', 'Vector DB (FAISS, Pinecone)', 'LangChain / LlamaIndex', 'GitHub'];
const bonusSkills = ['MLOps Basics', 'CI/CD', 'Kubernetes', 'Monitoring', 'Unit Testing'];

const directions = [
  ['AI Application Developer', Brain, true],
  ['Cloud-native Developer', Cloud],
  ['Data Engineer', BarChart3],
  ['Product Engineer', Layers3],
  ['DevOps Engineer', Network],
];

const signals = [
  ['LLM / RAG Project Exposure', true],
  ['API Integration Experience', true],
  ['Cloud / Azure Experience', true],
  ['Real-world Project Building', true],
  ['GitHub Code Quality', true],
  ['Technical Documentation', true],
  ['Hackathon / Competition', false],
  ['Open Source Contribution', false],
  ['Research / Publications', false],
];

const dimensions = [
  ['Current Web/Backend Skills', 35, 'primary'],
  ['AI / LLM / RAG Experience', 25, 'primary'],
  ['Cloud / Deployment Skills', 15, 'blue'],
  ['Problem Solving & Coding', 15, 'orange'],
  ['Learning Agility & Potential', 10, 'green'],
];

const roleInfo = [
  ['Role Category', 'AI Engineer / Developer'],
  ['Seniority Level', 'Internship / Junior'],
  ['Primary Function', 'Engineering'],
  ['Work Mode', 'Hybrid / On-site'],
  ['Industry', 'Technology / Software'],
];

const idealSignals = [
  'Built an AI or RAG project on GitHub',
  'Integrated APIs and real data sources',
  'Deployed apps on cloud or serverless platforms',
  'Active learner in AI/ML communities',
  'Strong problem solving in DSA / algorithms',
];

export default function JobsManagement() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 xl:flex-row xl:items-start xl:justify-between">
        <div>
          <h1 className="text-[2rem] font-black tracking-[-0.03em] text-ink">Create Role & Trajectory Targeter</h1>
          <p className="mt-2 text-[15px] font-medium text-[#24366f]">Define what the role needs today and where the talent should grow next.</p>
        </div>
        <button className="hidden rounded-lg p-2 text-ink hover:bg-slate-50 xl:block" aria-label="Close">
          <X size={24} />
        </button>
      </div>

      <Stepper />

      <div className="grid grid-cols-1 gap-6 2xl:grid-cols-[0.95fr_0.95fr_1.35fr]">
        <PasteJobDescription />
        <ParserResults />
        <TrajectoryTarget />
      </div>

      <RoleSummary />
    </div>
  );
}

function Stepper() {
  return (
    <Card className="px-5 py-4">
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-4">
        {steps.map(([title, subtitle], index) => (
          <div key={title} className="relative flex items-center gap-4">
            <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-full text-base font-black shadow-sm ${index === 0 ? 'bg-primary text-white' : 'bg-slate-100 text-[#405082]'}`}>
              {index + 1}
            </span>
            <div>
              <div className="text-base font-black text-ink">{title}</div>
              <div className="mt-1 text-xs font-semibold text-[#405082]">{subtitle}</div>
            </div>
            {index < steps.length - 1 ? <ArrowRight className="ml-auto hidden text-slate-300 lg:block" size={24} /> : null}
          </div>
        ))}
      </div>
    </Card>
  );
}

function PasteJobDescription() {
  return (
    <Card>
      <div className="flex items-center gap-3">
        <SectionBadge number="1." />
        <h2 className="text-xl font-black text-ink">Paste Job Description</h2>
      </div>
      <p className="mt-3 text-sm font-medium text-[#405082]">Paste your existing job description. Our AI will analyze and structure it.</p>

      <div className="mt-7 space-y-6">
        <label className="block">
          <div className="mb-2 text-sm font-black text-ink">Job Title</div>
          <input
            value="Junior AI Engineer Intern"
            readOnly
            className="h-12 w-full rounded-lg border border-slate-200 bg-white px-4 text-sm font-semibold text-ink shadow-sm outline-none"
          />
        </label>

        <label className="block">
          <div className="mb-2 text-sm font-black text-ink">Job Description</div>
          <div className="rounded-lg border border-slate-200 bg-white shadow-sm">
            <textarea
              readOnly
              value={`We are looking for a passionate and curious Junior AI Engineer Intern to join our team. You will build AI-powered features, work with LLMs and RAG, integrate APIs, and develop backend services.\n\nResponsibilities:\n- Develop and maintain AI applications and tools\n- Implement RAG pipelines and integrate with vector databases\n- Work with Python, FastAPI, and cloud services (Azure preferred)\n- Collaborate with cross-functional teams\n- Write clean code and good documentation`}
              className="min-h-[330px] w-full resize-none rounded-lg border-0 bg-white px-4 py-4 text-sm font-medium leading-7 text-ink outline-none"
            />
            <div className="border-t border-slate-100 px-4 py-3 text-right text-xs font-bold text-slate-400">612 / 5000</div>
          </div>
        </label>

        <Button variant="outline" className="w-full py-4">
          <Sparkles size={17} />
          Analyze JD with AI
        </Button>

        <div className="rounded-lg bg-violetSoft/70 p-5">
          <div className="flex items-center gap-2 text-sm font-black text-ink">
            <Lightbulb size={17} className="text-primary" />
            Tips to get better results
          </div>
          <ul className="mt-3 space-y-2 text-sm font-medium leading-6 text-[#405082]">
            <li>- Include responsibilities, must-have and nice-to-have skills.</li>
            <li>- Mention tools, frameworks, and technologies used.</li>
            <li>- Share future plan or team direction if available.</li>
          </ul>
        </div>
      </div>
    </Card>
  );
}

function ParserResults() {
  return (
    <Card>
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-3">
          <SectionBadge number="2." />
          <h2 className="text-xl font-black text-ink">AI JD Parser Results</h2>
        </div>
        <Badge tone="green">AI Analyzed</Badge>
      </div>
      <p className="mt-3 text-sm font-medium text-[#405082]">AI has extracted structured requirements and role intelligence.</p>

      <div className="mt-7 rounded-xl border border-emerald-100 bg-emerald-50/50 p-5">
        <h3 className="text-base font-black text-ink">Role Summary</h3>
        <div className="mt-4 flex gap-4">
          <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-white text-primary">
            <Sparkles size={24} />
          </span>
          <p className="text-sm font-medium leading-7 text-ink">
            This is a Junior AI Engineer role focused on building AI applications with LLMs/RAG, API integration, and cloud services. Ideal for students with strong Python skills and interest in applied AI.
          </p>
        </div>
      </div>

      <div className="mt-7">
        <h3 className="text-base font-black text-ink">Skill Requirements</h3>
        <div className="mt-4 flex flex-wrap gap-5 text-sm font-semibold text-[#405082]">
          <LegendDot label="Must-have" color="bg-primary" />
          <LegendDot label="Nice-to-have" color="bg-blue-500" />
          <LegendDot label="Trainable / Bonus" color="bg-slate-300" />
        </div>
        <SkillGroup title="Must-have" skills={mustHaveSkills} tone="purple" />
        <SkillGroup title="Nice-to-have" skills={niceSkills} tone="blue" />
        <SkillGroup title="Trainable / Bonus" skills={bonusSkills} tone="gray" />
      </div>

      <div className="mt-7">
        <h3 className="text-base font-black text-ink">Role Intelligence</h3>
        <div className="mt-4 space-y-3">
          {roleInfo.map(([label, value]) => (
            <div key={label} className="grid grid-cols-[170px_1fr] gap-3 text-sm">
              <div className="flex items-center gap-2 font-semibold text-[#405082]">
                <CheckCircle2 size={15} className="text-primary" />
                {label}
              </div>
              <div className="font-black text-ink">{value}</div>
            </div>
          ))}
        </div>
      </div>
    </Card>
  );
}

function TrajectoryTarget() {
  return (
    <Card>
      <div className="flex items-center gap-3">
        <SectionBadge number="3." />
        <h2 className="text-xl font-black text-ink">Trajectory Target</h2>
      </div>
      <p className="mt-3 text-sm font-medium text-[#405082]">Define the future direction and growth signals you value.</p>

      <section className="mt-7">
        <h3 className="text-base font-black text-ink">Future Role Direction <span className="font-medium text-muted">(Next 6-12 Months)</span></h3>
        <div className="mt-4 grid grid-cols-2 gap-4 xl:grid-cols-5">
          {directions.map(([label, icon, active]) => {
            const Icon = icon;
            return (
              <button key={label} className={`relative min-h-[116px] rounded-lg border p-4 text-center shadow-sm ${active ? 'border-primary bg-violetSoft/60 text-primary ring-1 ring-primary/25' : 'border-slate-200 bg-white text-ink'}`}>
                {active ? <span className="absolute right-2 top-2 grid h-5 w-5 place-items-center rounded bg-primary text-white"><Check size={13} strokeWidth={4} /></span> : null}
                <Icon size={30} className="mx-auto" />
                <div className="mt-4 text-sm font-black leading-5">{label}</div>
              </button>
            );
          })}
        </div>
      </section>

      <section className="mt-7">
        <h3 className="text-base font-black text-ink">Target Growth Signals</h3>
        <p className="mt-2 text-sm font-medium text-[#405082]">Select the learning trends and evidence signals you want in ideal candidates.</p>
        <div className="mt-4 grid grid-cols-1 gap-3 xl:grid-cols-3">
          {signals.map(([label, checked]) => (
            <label key={label} className="flex h-11 items-center gap-3 rounded-lg border border-slate-200 bg-white px-3 text-sm font-black text-[#24366f] shadow-sm">
              <span className={`grid h-5 w-5 shrink-0 place-items-center rounded border ${checked ? 'border-primary bg-primary text-white' : 'border-slate-300 bg-white text-white'}`}>
                <Check size={13} strokeWidth={4} />
              </span>
              {label}
            </label>
          ))}
        </div>
      </section>

      <section className="mt-7">
        <h3 className="text-base font-black text-ink">Matching Strategy</h3>
        <p className="mt-2 text-sm font-medium text-[#405082]">Balance factor between current skills and future trajectory potential.</p>
        <div className="mt-5 grid grid-cols-[110px_1fr_110px] items-center gap-5">
          <div>
            <div className="text-sm font-black text-primary">Current Skill Fit</div>
            <div className="mt-1 text-2xl font-black text-ink">60%</div>
          </div>
          <div className="relative h-3 rounded-full bg-gradient-to-r from-primary via-primary to-emerald-500">
            <span className="absolute left-[60%] top-1/2 h-6 w-6 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white bg-primary shadow-md" />
          </div>
          <div className="text-right">
            <div className="text-sm font-black text-emerald-700">Trajectory Fit</div>
            <div className="mt-1 text-2xl font-black text-emerald-700">40%</div>
          </div>
        </div>
        <div className="mt-5 flex gap-3 rounded-lg bg-violetSoft/70 p-4 text-sm font-medium leading-6 text-[#405082]">
          <Info size={18} className="mt-0.5 shrink-0 text-primary" />
          This means the system will prioritize candidates who have solid foundational skills today, while also showing strong growth potential toward the future direction you set.
        </div>
      </section>

      <section className="mt-7">
        <h3 className="text-base font-black text-ink">Notes <span className="font-medium text-muted">(Optional)</span></h3>
        <div className="mt-3 rounded-lg border border-slate-200 bg-white">
          <textarea
            readOnly
            placeholder="Add any specific notes about the role, team, or expectations..."
            className="min-h-[76px] w-full resize-none rounded-lg border-0 px-4 py-3 text-sm outline-none placeholder:text-slate-400"
          />
          <div className="border-t border-slate-100 px-4 py-2 text-right text-xs font-bold text-slate-400">0 / 300</div>
        </div>
      </section>
    </Card>
  );
}

function RoleSummary() {
  return (
    <Card>
      <div className="flex items-center gap-3">
        <SectionBadge number="4." />
        <div>
          <h2 className="text-xl font-black text-ink">AI Role Trajectory Summary <span className="text-sm font-medium text-muted">(Preview)</span></h2>
          <p className="mt-1 text-sm font-medium text-[#405082]">How we will evaluate and match candidates for this role.</p>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-7 xl:grid-cols-[1.05fr_1.4fr_1.15fr]">
        <div className="grid grid-cols-[150px_1fr] items-center gap-7">
          <DonutScore />
          <div className="space-y-3">
            {dimensions.map(([label, value, tone]) => (
              <div key={label} className="grid grid-cols-[1fr_44px] items-center gap-3 text-sm">
                <div className="flex items-center gap-2 font-semibold text-[#24366f]">
                  <span className={`h-3 w-3 rounded-full ${tone === 'primary' ? 'bg-primary' : tone === 'blue' ? 'bg-blue-500' : tone === 'orange' ? 'bg-orange-400' : 'bg-emerald-400'}`} />
                  {label}
                </div>
                <div className="text-right font-black text-ink">{value}%</div>
              </div>
            ))}
          </div>
        </div>

        <div className="border-y border-slate-100 py-5 xl:border-x xl:border-y-0 xl:px-8 xl:py-0">
          <h3 className="text-base font-black text-ink">What this means</h3>
          <p className="mt-3 text-sm font-medium leading-7 text-[#24366f]">
            We will look for candidates who not only meet the technical requirements today, but also show learning momentum in AI application development and cloud technologies.
          </p>
          <div className="mt-5 inline-flex items-center gap-2 rounded-lg bg-emerald-50 px-4 py-3 text-sm font-black text-emerald-700">
            <CheckCircle2 size={17} />
            Trajectory-aligned hiring for long-term impact.
          </div>
        </div>

        <div>
          <h3 className="text-base font-black text-ink">Examples of ideal candidate signals</h3>
          <ul className="mt-4 space-y-3">
            {idealSignals.map((signal) => (
              <li key={signal} className="flex items-start gap-3 text-sm font-semibold leading-6 text-[#24366f]">
                <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-emerald-50 text-emerald-600">
                  <Check size={14} strokeWidth={4} />
                </span>
                {signal}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Card>
  );
}

function SectionBadge({ number }) {
  return <span className="rounded-md bg-violetSoft px-2.5 py-1 text-base font-black text-primary">{number}</span>;
}

function LegendDot({ label, color }) {
  return (
    <span className="flex items-center gap-2">
      <span className={`h-2.5 w-2.5 rounded-full ${color}`} />
      {label}
    </span>
  );
}

function SkillGroup({ title, skills, tone }) {
  return (
    <div className="mt-5">
      <div className={`mb-2 text-sm font-black ${tone === 'purple' ? 'text-primary' : tone === 'blue' ? 'text-blue-600' : 'text-[#405082]'}`}>{title}</div>
      <div className="flex flex-wrap gap-2">
        {skills.map((skill) => <Badge key={skill} tone={tone} className="px-3 py-1.5">{skill}</Badge>)}
      </div>
    </div>
  );
}

function DonutScore() {
  return (
    <div className="relative h-36 w-36 rounded-full bg-[conic-gradient(#5f33e1_0_35%,#6c4fd8_35%_60%,#3b82f6_60%_75%,#fb923c_75%_90%,#5eead4_90%_100%)]">
      <div className="absolute inset-6 grid place-items-center rounded-full bg-white">
        <div className="text-2xl font-black text-ink">100%</div>
      </div>
    </div>
  );
}
