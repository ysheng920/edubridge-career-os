import { useEffect, useMemo, useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import {
  ArrowLeft,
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
} from 'lucide-react';
import Badge from '../../components/Badge.jsx';
import Button from '../../components/Button.jsx';
import Card from '../../components/Card.jsx';

const workflowSteps = [
  { title: 'Paste JD', subtitle: 'Role job description' },
  { title: 'AI JD Parser', subtitle: 'Extract skills & insights' },
  { title: 'Trajectory Target', subtitle: 'Set future direction' },
  { title: 'Review & Publish', subtitle: 'Confirm & go live' },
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
  const outletContext = useOutletContext();
  const setHeaderConfig = outletContext?.setHeaderConfig;
  const setHeaderMessage = outletContext?.setHeaderMessage;
  const [activeStep, setActiveStep] = useState(0);

  const nextLabel = activeStep === workflowSteps.length - 1
    ? 'Publish Role'
    : `Next: ${workflowSteps[activeStep + 1].title}`;

  const handleNext = useMemo(() => () => {
    if (activeStep === workflowSteps.length - 1) {
      setHeaderMessage?.('Role published and ready for matching.');
      return;
    }
    setActiveStep((current) => Math.min(current + 1, workflowSteps.length - 1));
  }, [activeStep, setHeaderMessage]);

  useEffect(() => {
    setHeaderConfig?.({
      nextLabel,
      onNext: handleNext,
      onSaveDraft: () => setHeaderMessage?.('Draft saved.'),
    });

    return () => setHeaderConfig?.(null);
  }, [handleNext, nextLabel, setHeaderConfig, setHeaderMessage]);

  return (
    <div className="space-y-6 overflow-hidden">
      <div>
        <h1 className="text-[2rem] font-black tracking-[-0.03em] text-ink">Create Role & Trajectory Targeter</h1>
        <p className="mt-2 text-[15px] font-medium text-[#24366f]">Define what the role needs today and where the talent should grow next.</p>
      </div>

      <WorkflowStepper activeStep={activeStep} setActiveStep={setActiveStep} />

      <SlidingRoleWorkflow activeStep={activeStep} setActiveStep={setActiveStep} />
    </div>
  );
}

function WorkflowStepper({ activeStep, setActiveStep }) {
  return (
    <Card className="px-5 py-4">
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-4">
        {workflowSteps.map((step, index) => {
          const isActive = index === activeStep;
          const isComplete = index < activeStep;

          return (
            <button
              key={step.title}
              type="button"
              onClick={() => setActiveStep(index)}
              className="relative flex items-center gap-4 rounded-xl px-2 py-2 text-left transition hover:bg-violetSoft/45"
            >
              <span
                className={`grid h-10 w-10 shrink-0 place-items-center rounded-full text-base font-black shadow-sm transition ${
                  isActive
                    ? 'bg-primary text-white shadow-primary/20'
                    : isComplete
                      ? 'bg-emerald-50 text-emerald-600'
                      : 'bg-slate-100 text-[#8b94b6]'
                }`}
              >
                {isComplete ? <Check size={17} strokeWidth={4} /> : index + 1}
              </span>
              <span>
                <span className={`block text-base font-black ${isActive ? 'text-primary' : isComplete ? 'text-ink' : 'text-[#7580a5]'}`}>
                  {step.title}
                </span>
                <span className={`mt-1 block text-xs font-semibold ${isActive ? 'text-[#24366f]' : 'text-[#8b94b6]'}`}>
                  {step.subtitle}
                </span>
              </span>
              {index < workflowSteps.length - 1 ? <ArrowRight className="ml-auto hidden text-slate-300 lg:block" size={22} /> : null}
            </button>
          );
        })}
      </div>
    </Card>
  );
}

function SlidingRoleWorkflow({ activeStep, setActiveStep }) {
  const cards = [
    <PasteJobDescription key="paste" />,
    <ParserResults key="parser" />,
    <TrajectoryTarget key="trajectory" />,
    <ReviewPublish key="review" />,
  ];

  const goBack = () => setActiveStep((current) => Math.max(current - 1, 0));
  const goNext = () => setActiveStep((current) => Math.min(current + 1, workflowSteps.length - 1));

  return (
    <section className="relative min-h-[735px] overflow-visible py-2">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-30 w-12 bg-gradient-to-r from-[#f5f2ff] to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-30 w-12 bg-gradient-to-l from-[#f5f2ff] to-transparent" />

      {cards.map((card, index) => {
        const offset = index - activeStep;
        const isActive = offset === 0;
        const isPreview = Math.abs(offset) === 1;
        const opacity = isActive ? 1 : isPreview ? (offset < 0 ? 0.42 : 0.35) : 0;
        const scale = isActive ? 1 : isPreview ? 0.88 : 0.78;
        const translate = offset * 610;
        const zIndex = isActive ? 20 : isPreview ? 10 : 0;

        return (
          <div
            key={workflowSteps[index].title}
            className={`absolute left-1/2 top-0 w-[min(760px,calc(100vw-32px))] transition-all duration-500 ease-out ${
              isActive ? 'pointer-events-auto' : 'pointer-events-none blur-[0.2px]'
            }`}
            style={{
              opacity,
              zIndex,
              transform: `translateX(calc(-50% + ${translate}px)) scale(${scale})`,
            }}
          >
            <StepCardFrame
              stepIndex={index}
              isActive={isActive}
              onBack={goBack}
              onNext={goNext}
            >
              {card}
            </StepCardFrame>
          </div>
        );
      })}
    </section>
  );
}

function StepCardFrame({ stepIndex, isActive, onBack, onNext, children }) {
  const isLast = stepIndex === workflowSteps.length - 1;

  return (
    <Card className={`min-h-[705px] border-primary/10 bg-white/95 p-0 shadow-2xl shadow-primary/10 ${isActive ? 'ring-1 ring-primary/10' : ''}`}>
      <div className="border-b border-slate-100 bg-gradient-to-r from-white via-violetSoft/70 to-white px-7 py-5">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-start gap-3">
            <SectionBadge number={`${stepIndex + 1}.`} />
            <div>
              <h2 className="text-xl font-black text-ink">{workflowSteps[stepIndex].title}</h2>
              <p className="mt-1 text-sm font-semibold text-[#405082]">{workflowSteps[stepIndex].subtitle}</p>
            </div>
          </div>
          {stepIndex > 0 ? <Badge tone="purple">Step {stepIndex + 1} of 4</Badge> : <Badge tone="green">Start here</Badge>}
        </div>
      </div>

      <div className="px-7 py-6">{children}</div>

      <div className="mt-auto flex items-center justify-between border-t border-slate-100 px-7 py-5">
        <Button
          variant="outline"
          className={`rounded-xl px-5 py-2.5 ${stepIndex === 0 ? 'invisible' : ''}`}
          onClick={onBack}
        >
          <ArrowLeft size={16} />
          Back
        </Button>
        <Button className="rounded-xl px-6 py-2.5" onClick={onNext}>
          {isLast ? 'Publish Role' : `Next: ${workflowSteps[stepIndex + 1].title}`}
          <ArrowRight size={16} />
        </Button>
      </div>
    </Card>
  );
}

function PasteJobDescription() {
  return (
    <div>
      <p className="text-sm font-medium text-[#405082]">Paste your existing job description. Our AI will analyze and structure it before moving into trajectory targeting.</p>

      <div className="mt-6 space-y-5">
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
              className="min-h-[310px] w-full resize-none rounded-lg border-0 bg-white px-4 py-4 text-sm font-medium leading-7 text-ink outline-none"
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
    </div>
  );
}

function ParserResults() {
  return (
    <div>
      <div className="flex items-start justify-between gap-4">
        <p className="text-sm font-medium text-[#405082]">AI has extracted structured requirements and role intelligence from the pasted job description.</p>
        <Badge tone="green">AI Analyzed</Badge>
      </div>

      <div className="mt-6 rounded-xl border border-emerald-100 bg-emerald-50/50 p-5">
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

      <div className="mt-6">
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

      <div className="mt-6 rounded-xl border border-slate-200 bg-white p-5">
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
    </div>
  );
}

function TrajectoryTarget() {
  return (
    <div>
      <p className="text-sm font-medium text-[#405082]">Define the future direction and growth signals you value in candidates beyond current job requirements.</p>

      <section className="mt-6">
        <h3 className="text-base font-black text-ink">Future Role Direction <span className="font-medium text-muted">(Next 6-12 Months)</span></h3>
        <div className="mt-4 grid grid-cols-2 gap-4 lg:grid-cols-5">
          {directions.map(([label, icon, active]) => {
            const Icon = icon;
            return (
              <button key={label} className={`relative min-h-[110px] rounded-lg border p-4 text-center shadow-sm ${active ? 'border-primary bg-violetSoft/60 text-primary ring-1 ring-primary/25' : 'border-slate-200 bg-white text-ink'}`}>
                {active ? <span className="absolute right-2 top-2 grid h-5 w-5 place-items-center rounded bg-primary text-white"><Check size={13} strokeWidth={4} /></span> : null}
                <Icon size={28} className="mx-auto" />
                <div className="mt-3 text-xs font-black leading-5">{label}</div>
              </button>
            );
          })}
        </div>
      </section>

      <section className="mt-6">
        <h3 className="text-base font-black text-ink">Target Growth Signals</h3>
        <p className="mt-2 text-sm font-medium text-[#405082]">Select the learning trends and evidence signals you want in ideal candidates.</p>
        <div className="mt-4 grid grid-cols-1 gap-3 lg:grid-cols-3">
          {signals.map(([label, checked]) => (
            <label key={label} className="flex h-11 items-center gap-3 rounded-lg border border-slate-200 bg-white px-3 text-xs font-black text-[#24366f] shadow-sm">
              <span className={`grid h-5 w-5 shrink-0 place-items-center rounded border ${checked ? 'border-primary bg-primary text-white' : 'border-slate-300 bg-white text-white'}`}>
                <Check size={13} strokeWidth={4} />
              </span>
              {label}
            </label>
          ))}
        </div>
      </section>

      <section className="mt-6">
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
          The system will prioritize candidates who have solid foundational skills today, while also showing strong growth potential toward the future direction you set.
        </div>
      </section>

      <section className="mt-6">
        <h3 className="text-base font-black text-ink">Notes <span className="font-medium text-muted">(Optional)</span></h3>
        <div className="mt-3 rounded-lg border border-slate-200 bg-white">
          <textarea
            readOnly
            placeholder="Add any specific notes about the role, team, or expectations..."
            className="min-h-[70px] w-full resize-none rounded-lg border-0 px-4 py-3 text-sm outline-none placeholder:text-slate-400"
          />
          <div className="border-t border-slate-100 px-4 py-2 text-right text-xs font-bold text-slate-400">0 / 300</div>
        </div>
      </section>
    </div>
  );
}

function ReviewPublish() {
  return (
    <div>
      <p className="text-sm font-medium text-[#405082]">Review the final role trajectory model before publishing it to candidate matching.</p>

      <div className="mt-6 rounded-xl border border-slate-200 bg-white p-5">
        <div className="flex items-center gap-3">
          <Sparkles className="text-primary" size={22} />
          <div>
            <h3 className="text-lg font-black text-ink">AI Role Trajectory Summary</h3>
            <p className="mt-1 text-sm font-medium text-[#405082]">How we will evaluate and match candidates for this role.</p>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-[150px_1fr]">
          <DonutScore />
          <div className="space-y-3">
            {dimensions.map(([label, value, tone]) => (
              <div key={label} className="grid grid-cols-[1fr_48px] items-center gap-3 text-sm">
                <div className="flex items-center gap-2 font-semibold text-[#24366f]">
                  <span className={`h-3 w-3 rounded-full ${tone === 'primary' ? 'bg-primary' : tone === 'blue' ? 'bg-blue-500' : tone === 'orange' ? 'bg-orange-400' : 'bg-emerald-400'}`} />
                  {label}
                </div>
                <div className="text-right font-black text-ink">{value}%</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-5 lg:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <h3 className="text-base font-black text-ink">What this means</h3>
          <p className="mt-3 text-sm font-medium leading-7 text-[#24366f]">
            We will look for candidates who meet the technical requirements today and show learning momentum in AI application development and cloud technologies.
          </p>
          <div className="mt-5 inline-flex items-center gap-2 rounded-lg bg-emerald-50 px-4 py-3 text-sm font-black text-emerald-700">
            <CheckCircle2 size={17} />
            Trajectory-aligned hiring for long-term impact.
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <h3 className="text-base font-black text-ink">Ideal candidate signals</h3>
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

      <div className="mt-6 rounded-xl border border-primary/15 bg-violetSoft/70 p-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="text-sm font-black text-primary">Ready to publish</div>
            <p className="mt-1 text-sm font-medium text-[#405082]">This role will use current skill fit and trajectory fit in Smart Matching.</p>
          </div>
          <Button className="rounded-xl px-6 py-3">
            Publish Role
            <ArrowRight size={16} />
          </Button>
        </div>
      </div>
    </div>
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
