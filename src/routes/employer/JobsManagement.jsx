import { useEffect, useMemo, useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  BarChart3,
  Brain,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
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

const cardMetadata = [
  { title: 'Paste Job Description', subtitle: 'Provide your role job description. Our AI will analyze and structure it.' },
  { title: 'AI JD Parser Results', subtitle: 'AI has extracted the most important role requirements.', badge: 'AI Analyzed' },
  { title: 'Trajectory Target', subtitle: 'Define the future direction and growth signals you value in candidates beyond current job requirements.' },
  { title: 'Review & Publish', subtitle: 'Review the final role trajectory model before publishing it to candidate matching.' },
];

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
    <section className="relative overflow-hidden py-4 px-12">
      {/* Left and Right Fade Overlays */}
      <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-[#dbdaef] to-transparent pointer-events-none z-20" />
      <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-[#dbdaef] to-transparent pointer-events-none z-20" />

      {/* Centered viewport of 760px width with overflow-visible */}
      <div className="relative w-[760px] mx-auto overflow-visible">
        
        {/* Left Chevron Button */}
        <button
          type="button"
          disabled={activeStep === 0}
          onClick={goBack}
          className="absolute left-[-28px] top-[325px] -translate-y-1/2 -translate-x-full z-30 grid h-11 w-11 place-items-center rounded-full border border-slate-100 bg-white text-slate-400 shadow-lg transition hover:bg-slate-50 hover:text-primary disabled:opacity-0 disabled:pointer-events-none cursor-pointer"
          aria-label="Previous step"
        >
          <ChevronLeft size={20} strokeWidth={2.5} />
        </button>

        {/* Right Chevron Button */}
        <button
          type="button"
          disabled={activeStep === workflowSteps.length - 1}
          onClick={goNext}
          className="absolute right-[-28px] top-[325px] -translate-y-1/2 translate-x-full z-30 grid h-11 w-11 place-items-center rounded-full border border-slate-100 bg-white text-slate-400 shadow-lg transition hover:bg-slate-50 hover:text-primary disabled:opacity-0 disabled:pointer-events-none cursor-pointer"
          aria-label="Next step"
        >
          <ChevronRight size={20} strokeWidth={2.5} />
        </button>

        {/* Flat Horizontal Cards row */}
        <div 
          className="flex gap-6 transition-transform duration-500 ease-out"
          style={{ transform: `translateX(-${activeStep * (760 + 24)}px)` }}
        >
          {cards.map((card, index) => (
            <div key={index} className="w-[760px] shrink-0">
              <StepCardFrame
                stepIndex={index}
                isActive={index === activeStep}
              >
                {card}
              </StepCardFrame>
            </div>
          ))}
        </div>
      </div>

      {/* Pagination indicators */}
      <div className="mt-8 flex justify-center items-center gap-2">
        {workflowSteps.map((_, index) => {
          const isActive = index === activeStep;
          return (
            <button
              key={index}
              type="button"
              onClick={() => setActiveStep(index)}
              className={`h-2 rounded-full transition-all duration-300 focus:outline-none ${
                isActive ? 'w-6 bg-primary' : 'w-2 bg-slate-200 hover:bg-slate-300'
              }`}
              aria-label={`Go to step ${index + 1}`}
            />
          );
        })}
      </div>
    </section>
  );
}

function StepCardFrame({ stepIndex, isActive, children }) {
  const metadata = cardMetadata[stepIndex] || workflowSteps[stepIndex];
  return (
    <Card 
      className={`h-[650px] flex flex-col border border-slate-100 p-6 rounded-[24px] transition-all duration-500 ${
        isActive 
          ? 'bg-white ring-1 ring-primary/20 shadow-2xl shadow-primary/5 opacity-100 scale-100 pointer-events-auto' 
          : 'bg-slate-100/50 border-slate-100 opacity-35 scale-[0.97] pointer-events-none select-none blur-[0.5px] grayscale'
      }`}
    >
      <div className="flex items-start justify-between gap-3 mb-6 shrink-0">
        <div>
          <h2 className="text-lg font-black text-ink leading-tight">
            <span className="text-primary mr-1.5">{stepIndex + 1}.</span>
            {metadata.title}
          </h2>
          <p className="mt-2 text-[13px] font-semibold text-slate-500 leading-normal">
            {metadata.subtitle}
          </p>
        </div>
        {metadata.badge && (
          <Badge tone="green" className="text-[10px] shrink-0 py-0.5 px-2">
            {metadata.badge}
          </Badge>
        )}
      </div>

      <div className="flex-1 overflow-y-auto custom-scroll pr-1">
        {children}
      </div>
    </Card>
  );
}

function PasteJobDescription() {
  return (
    <div>
      <div className="space-y-5">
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
              className="min-h-[220px] w-full resize-none rounded-lg border-0 bg-white px-4 py-4 text-sm font-medium leading-7 text-ink outline-none"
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
    <div className="space-y-6">
      {/* Role Summary */}
      <div className="rounded-xl border border-primary/10 bg-violetSoft/30 p-5">
        <h3 className="text-sm font-black text-ink">Role Summary</h3>
        <div className="mt-3 flex gap-3">
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-white text-primary shadow-sm">
            <Sparkles size={18} />
          </span>
          <p className="text-xs font-semibold leading-relaxed text-ink/80">
            This is a Junior AI Engineer role focused on building AI applications with LLMs, RAG, API integration, and cloud services. Ideal for graduates who want to grow skills and advance in applied AI.
          </p>
        </div>
      </div>

      {/* Skill Requirements */}
      <div>
        <h3 className="text-sm font-black text-ink">Skill Requirements</h3>
        <div className="mt-3 flex items-center gap-2 text-[11px] font-bold text-slate-400">
          <span className="text-primary">Must-have</span>
          <span>|</span>
          <span className="text-blue-500">Nice-to-have</span>
          <span>|</span>
          <span className="text-slate-400">Technical / Bonus</span>
        </div>
        <SkillGroup title="Must-have" skills={mustHaveSkills} tone="purple" />
        <SkillGroup title="Nice-to-have" skills={niceSkills} tone="blue" />
        <SkillGroup title="Trainable / Bonus" skills={bonusSkills} tone="gray" />
      </div>

      {/* Role Intelligence */}
      <div className="rounded-xl border border-slate-200 bg-white p-5">
        <h3 className="text-sm font-black text-ink">Role Intelligence</h3>
        <div className="mt-4 space-y-3">
          {roleInfo.map(([label, value]) => (
            <div key={label} className="grid grid-cols-[140px_1fr] gap-3 text-xs">
              <div className="flex items-center gap-2 font-bold text-slate-500">
                <CheckCircle2 size={14} className="text-primary" />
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
    <div className="space-y-6">
      <section>
        <h3 className="text-sm font-black text-ink">Future Role Direction <span className="text-xs font-medium text-slate-400">(Next 6-12 Months)</span></h3>
        <div className="mt-3 grid grid-cols-3 gap-3">
          {directions.map(([label, icon, active]) => {
            const Icon = icon;
            return (
              <button key={label} className={`relative min-h-[90px] rounded-xl border p-3 text-center shadow-[0_2px_8px_rgba(21,17,65,0.02)] transition-all ${active ? 'border-primary bg-violetSoft/50 text-primary ring-1 ring-primary/20' : 'border-slate-100 bg-white text-ink hover:border-slate-200'}`}>
                {active ? <span className="absolute right-1.5 top-1.5 grid h-4 w-4 place-items-center rounded bg-primary text-white"><Check size={11} strokeWidth={4} /></span> : null}
                <Icon size={22} className="mx-auto text-slate-400 group-hover:text-primary" />
                <div className="mt-2 text-[10px] font-black leading-tight">{label}</div>
              </button>
            );
          })}
        </div>
      </section>

      <section>
        <h3 className="text-sm font-black text-ink">Target Growth Signals</h3>
        <p className="mt-1.5 text-xs font-semibold text-slate-400">Select the learning trends and evidence signals you want in ideal candidates.</p>
        <div className="mt-3 grid grid-cols-3 gap-2">
          {signals.map(([label, checked]) => (
            <label key={label} className="flex h-11 items-center gap-2.5 rounded-xl border border-slate-100 bg-white px-3 text-[10px] font-black text-[#24366f] shadow-[0_2px_8px_rgba(21,17,65,0.02)] cursor-pointer hover:border-slate-200 transition-colors">
              <span className={`grid h-4.5 w-4.5 shrink-0 place-items-center rounded-md border transition ${checked ? 'border-primary bg-primary text-white' : 'border-slate-200 bg-white text-transparent'}`}>
                <Check size={10} strokeWidth={4} />
              </span>
              {label}
            </label>
          ))}
        </div>
      </section>

      <section className="space-y-2">
        <h3 className="text-sm font-black text-ink">Matching Strategy</h3>
        <p className="text-xs font-semibold text-slate-400">Balance factor between current skills and future trajectory potential.</p>
        <div className="mt-2 grid grid-cols-[100px_1fr_100px] items-center gap-5">
          <div>
            <div className="text-xs font-black text-primary">Current Skill</div>
            <div className="mt-0.5 text-xl font-black text-ink">60%</div>
          </div>
          <div className="relative h-2.5 rounded-full bg-gradient-to-r from-primary via-primary to-emerald-500">
            <span className="absolute left-[60%] top-1/2 h-5 w-5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white bg-primary shadow-md" />
          </div>
          <div className="text-right">
            <div className="text-xs font-black text-emerald-700">Trajectory</div>
            <div className="mt-0.5 text-xl font-black text-emerald-700">40%</div>
          </div>
        </div>
        <div className="mt-3 flex gap-2.5 rounded-lg bg-violetSoft/50 p-3.5 text-xs font-medium leading-relaxed text-[#405082]">
          <Info size={16} className="mt-0.5 shrink-0 text-primary" />
          The system will prioritize candidates who have solid foundational skills today, while also showing strong growth potential toward the future direction you set.
        </div>
      </section>

      <section className="space-y-2">
        <h3 className="text-sm font-black text-ink">Notes <span className="text-xs font-medium text-slate-400">(Optional)</span></h3>
        <div className="rounded-xl border border-slate-200 bg-white">
          <textarea
            readOnly
            placeholder="Add any specific notes about the role, team, or expectations..."
            className="min-h-[50px] h-[50px] w-full resize-none rounded-lg border-0 px-4 py-2.5 text-xs outline-none placeholder:text-slate-400"
          />
          <div className="border-t border-slate-100 px-4 py-1.5 text-right text-[10px] font-bold text-slate-400">0 / 300</div>
        </div>
      </section>
    </div>
  );
}

function ReviewPublish() {
  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-slate-100 bg-white p-5 shadow-[0_2px_8px_rgba(21,17,65,0.02)]">
        <div className="flex items-center gap-3">
          <Sparkles className="text-primary" size={20} />
          <div>
            <h3 className="text-base font-black text-ink">AI Role Trajectory Summary</h3>
            <p className="mt-0.5 text-xs font-semibold text-slate-400">How we will evaluate and match candidates for this role.</p>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-6 sm:grid-cols-[140px_1fr] items-center">
          <div className="flex justify-center">
            <DonutScore />
          </div>
          <div className="space-y-3">
            {dimensions.map(([label, value, tone]) => (
              <div key={label} className="grid grid-cols-[1fr_48px] items-center gap-3 text-xs">
                <div className="flex items-center gap-2 font-bold text-slate-500">
                  <span className={`h-2.5 w-2.5 rounded-full ${tone === 'primary' ? 'bg-primary' : tone === 'blue' ? 'bg-blue-500' : tone === 'orange' ? 'bg-orange-400' : 'bg-emerald-400'}`} />
                  {label}
                </div>
                <div className="text-right font-black text-ink">{value}%</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="rounded-xl border border-slate-100 bg-white p-5 shadow-[0_2px_8px_rgba(21,17,65,0.02)]">
          <h3 className="text-sm font-black text-ink">What this means</h3>
          <p className="mt-2 text-xs font-medium leading-relaxed text-[#24366f]">
            We will look for candidates who meet the technical requirements today and show learning momentum in AI application development and cloud technologies.
          </p>
          <div className="mt-4 inline-flex items-center gap-2 rounded-lg bg-emerald-50 px-3 py-2 text-xs font-black text-emerald-700">
            <CheckCircle2 size={15} />
            Trajectory-aligned hiring for long-term impact.
          </div>
        </div>

        <div className="rounded-xl border border-slate-100 bg-white p-5 shadow-[0_2px_8px_rgba(21,17,65,0.02)]">
          <h3 className="text-sm font-black text-ink">Ideal candidate signals</h3>
          <ul className="mt-3 space-y-2.5">
            {idealSignals.map((signal) => (
              <li key={signal} className="flex items-start gap-3 text-xs font-bold leading-relaxed text-[#24366f]">
                <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-emerald-50 text-emerald-600">
                  <Check size={12} strokeWidth={4} />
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
