import { useState } from 'react';
import {
  Bookmark,
  BriefcaseBusiness,
  CalendarDays,
  ChevronDown,
  CheckCircle2,
  Filter,
  LayoutGrid,
  MapPin,
  MoreHorizontal,
  Send,
  Sparkles,
  Star,
  X,
} from 'lucide-react';
import Badge from '../../components/Badge.jsx';
import Button from '../../components/Button.jsx';
import Card from '../../components/Card.jsx';
import ProgressBar from '../../components/ProgressBar.jsx';

const opportunities = [
  {
    id: 1,
    title: 'Junior AI Engineer Intern',
    company: 'Microsoft Malaysia',
    logo: 'microsoft',
    verified: true,
    location: 'Kuala Lumpur',
    type: 'Internship',
    mode: 'On-site/Hybrid',
    date: 'Aug 2026',
    score: 86,
    match: 'High Match',
    tags: ['Python', 'LLM', 'RAG', 'API Integration', 'Azure', '+2 more'],
    top: true,
  },
  {
    id: 2,
    title: 'AI Application Developer Intern',
    company: 'Grab Malaysia',
    logo: 'Grab',
    verified: true,
    location: 'Petaling Jaya',
    type: 'Internship',
    mode: 'Hybrid',
    date: 'Jul 2026',
    score: 79,
    match: 'Good Match',
    tags: ['Python', 'LLM', 'Backend', 'Cloud', 'Microservices', '+2 more'],
  },
  {
    id: 3,
    title: 'Cloud & AI Solutions Intern',
    company: 'Amazon Web Services (AWS)',
    logo: 'aws',
    location: 'Kuala Lumpur',
    type: 'Internship',
    mode: 'Hybrid',
    date: 'Jun 2026',
    score: 75,
    match: 'Good Match',
    tags: ['AWS', 'Python', 'Serverless', 'LLM', 'SQL', '+3 more'],
  },
  {
    id: 4,
    title: 'Data Analyst Intern',
    company: 'Malayan Banking Berhad (Maybank)',
    logo: 'maybank',
    verified: true,
    location: 'Kuala Lumpur',
    type: 'Internship',
    mode: 'Hybrid',
    date: 'Jun 2026',
    score: 72,
    match: 'Good Match',
    tags: ['SQL', 'Data Analysis', 'Power BI', 'Python', 'Statistics', '+1 more'],
  },
  {
    id: 5,
    title: 'Business Intelligence Intern',
    company: 'AirAsia Digital',
    logo: 'airasia',
    verified: true,
    location: 'Sepang',
    type: 'Internship',
    mode: 'Hybrid',
    date: 'Jul 2026',
    score: 68,
    match: 'Good Match',
    tags: ['Dashboard', 'SQL', 'Analytics', 'Reporting'],
  },
];

const matchReasons = [
  ['Strong LLM & RAG experience', 'Your RAG Assistant project shows hands-on experience with LLM integration and retrieval pipelines.'],
  ['Full-stack & Cloud Exposure', 'FYP dashboard using Firebase and cloud services matches the role requirements.'],
  ['Good Programming Foundation', 'Strong in Python and data structures, which are essential for this role.'],
  ['Growth Trajectory Alignment', 'You are progressing towards AI Engineering, which fits the team career path.'],
];

const skillGaps = [
  ['Azure Services', 'Basic', 'Learn Azure Functions / Azure OpenAI'],
  ['Testing & Documentation', 'Basic', 'Add unit tests and improve documentation'],
  ['Model Evaluation', 'Basic', 'Practice evaluation metrics for LLM apps'],
];

const relevantEvidence = [
  ['RAG Assistant (GitHub Project)', 'LLM, RAG, API', 'High Impact'],
  ['Smart Agriculture Dashboard (FYP)', 'Firebase, Cloud', 'High Impact'],
  ['Jabil Internship Dashboard', 'Data Analysis, Power BI', 'Medium Impact'],
];

export default function Opportunities() {
  const [selectedId, setSelectedId] = useState(1);
  const selected = opportunities.find((item) => item.id === selectedId);
  const [activeTab, setActiveTab] = useState(0);

  const tabs = [
    { name: 'Recommended for You', icon: Sparkles },
    { name: 'Saved (5)', icon: Bookmark },
    { name: 'Applied (2)', icon: Send },
    { name: 'All Opportunities', icon: LayoutGrid },
  ];

  return (
    <div className="grid grid-cols-1 gap-7 xl:grid-cols-[1fr_560px]">
      <div className="space-y-6">
        <Card padded={false} className="border-slate-200/60 overflow-hidden">
          <div className="flex border-b border-slate-100 bg-white px-6">
            {tabs.map((tab, index) => {
              const isActive = index === activeTab;
              return (
                <button
                  key={tab.name}
                  onClick={() => setActiveTab(index)}
                  className={`flex items-center gap-2.5 px-6 py-5 text-sm font-black transition relative ${isActive ? 'text-primary' : 'text-slate-500 hover:text-ink'}`}
                >
                  <tab.icon size={17} className={isActive ? 'text-primary' : 'text-slate-400'} />
                  {tab.name}
                  {isActive ? (
                    <span className="absolute bottom-0 left-4 right-4 h-[3px] rounded-t-full bg-primary" />
                  ) : null}
                </button>
              );
            })}
          </div>
        </Card>

        {activeTab === 0 && (
          <Card className="border-slate-200/60">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-4">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-violetSoft text-primary">
                  <Sparkles size={22} />
                </span>
                <div>
                  <h3 className="text-base font-black text-ink">AI found 8 strong opportunities for you</h3>
                  <p className="mt-1 text-xs font-semibold text-slate-500 leading-normal">
                    Based on your LLM/RAG project, full-stack experience, cloud basics, and internship evidence.
                  </p>
                </div>
              </div>
              <div className="flex shrink-0 items-center gap-2 sm:ml-auto">
                <span className="text-xs font-bold text-slate-400">Sort:</span>
                <button className="flex items-center justify-between gap-3 rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-black text-ink shadow-sm hover:border-slate-300">
                  Best Match
                  <ChevronDown size={14} className="text-[#405082]" />
                </button>
              </div>
            </div>
          </Card>
        )}

        <div className="flex flex-wrap items-center gap-3">
          <button className="flex items-center gap-2 rounded-full border border-slate-200/80 bg-white px-5 py-3 text-sm font-black text-ink shadow-sm hover:bg-slate-50">
            <MapPin size={16} className="text-slate-400" />
            Location: All
            <ChevronDown size={15} className="ml-1 text-slate-400" />
          </button>
          <button className="flex items-center gap-2 rounded-full border border-slate-200/80 bg-white px-5 py-3 text-sm font-black text-ink shadow-sm hover:bg-slate-50">
            <BriefcaseBusiness size={16} className="text-slate-400" />
            Type: Internship
            <ChevronDown size={15} className="ml-1 text-slate-400" />
          </button>
          <button className="flex items-center gap-2 rounded-full border border-slate-200/80 bg-white px-5 py-3 text-sm font-black text-ink shadow-sm hover:bg-slate-50">
            <Filter size={16} className="text-slate-400" />
            More Filters
            <ChevronDown size={15} className="ml-1 text-slate-400" />
          </button>
        </div>

        <div className="text-sm font-semibold text-slate-500">
          Showing 8 recommended opportunities
        </div>

        <div className="space-y-4">
          {opportunities.map((opportunity) => (
            <OpportunityCard
              key={opportunity.id}
              opportunity={opportunity}
              active={selectedId === opportunity.id}
              onClick={() => setSelectedId(opportunity.id)}
            />
          ))}
        </div>
      </div>

      <div className="hidden xl:block" aria-hidden="true" />
      <OpportunityDetail opportunity={selected} />
    </div>
  );
}

function FilterSelect({ label, value, compact = false }) {
  return (
    <div className={`rounded-lg border border-slate-200 bg-white px-4 shadow-sm ${compact ? 'h-10 min-w-36 py-2' : 'h-16 py-2.5'}`}>
      {label ? <div className="text-xs font-bold text-muted">{label}</div> : null}
      <div className="flex items-center justify-between gap-4">
        <span className="text-sm font-black text-ink">{value}</span>
        <ChevronDown size={16} className="text-[#405082]" />
      </div>
    </div>
  );
}

function OpportunityCard({ opportunity, active, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`block w-full rounded-xl border bg-white p-5 text-left shadow-sm transition hover:-translate-y-0.5 ${active ? 'border-primary/55 ring-1 ring-primary/20' : 'border-slate-200'}`}
    >
      <div className="grid grid-cols-[82px_1fr_125px] gap-5">
        <LogoBox logo={opportunity.logo} />
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="text-xl font-black text-ink">{opportunity.title}</h3>
            {opportunity.top ? <Badge>Top Match</Badge> : null}
          </div>
          <div className="mt-2 flex items-center gap-2 text-base font-black text-ink">
            {opportunity.company}
            {opportunity.verified ? <CheckCircle2 size={16} className="text-primary" /> : null}
          </div>
          <MetaRow opportunity={opportunity} />
          <div className="mt-4 flex flex-wrap gap-2">
            {opportunity.tags.map((tag) => <Badge key={tag} tone="gray" className="text-sm px-3 py-1.5">{tag}</Badge>)}
          </div>
        </div>
        <div className="text-right">
          <div className="text-sm font-medium text-[#405082]">Match Score</div>
          <div className="mt-1 text-3xl font-black text-primary">{opportunity.score}%</div>
          <Badge tone={opportunity.score >= 80 ? 'green' : 'green'} className="mt-2">{opportunity.match}</Badge>
          <div className="mt-5 flex items-center justify-end gap-2 text-sm font-black text-primary">
            Why matched?
            <ChevronDown size={16} />
          </div>
        </div>
      </div>
    </button>
  );
}

function OpportunityDetail({ opportunity }) {
  return (
    <Card className="xl:fixed xl:right-24 xl:top-28 xl:z-20 xl:max-h-[calc(100vh-8.5rem)] xl:w-[560px] xl:overflow-y-auto border-primary/35 2xl:right-40">
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-4">
          <LogoBox logo={opportunity.logo} small />
          <div>
            <h2 className="text-2xl font-black text-ink">{opportunity.title}</h2>
            <div className="mt-2 flex items-center gap-2 text-base font-black text-[#405082]">
              {opportunity.company}
              <CheckCircle2 size={16} className="text-primary" />
            </div>
          </div>
        </div>
        <X size={22} className="text-primary" />
      </div>

      <MetaRow opportunity={opportunity} pills />

      <div className="mt-7 grid grid-cols-[120px_1fr] gap-5">
        <div className="rounded-xl border border-slate-200 bg-white p-5 text-center">
          <div className="text-sm font-medium text-[#405082]">Match Score</div>
          <div className="mt-2 text-5xl font-black text-primary">{opportunity.score}%</div>
          <Badge tone="green" className="mt-3">High Match</Badge>
        </div>
        <div className="rounded-xl border border-emerald-100 bg-emerald-50/30 p-5">
          <h3 className="font-black text-emerald-700">Overall Fit</h3>
          <p className="mt-3 text-sm font-medium leading-6 text-ink">Excellent fit! Your skills and growth trajectory align very well with this role.</p>
          <ProgressBar value={86} className="mt-5 h-2" />
        </div>
      </div>

      <div className="mt-7">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-black text-ink">Why this is a good match</h3>
          <button className="text-sm font-black text-primary">View details</button>
        </div>
        <div className="mt-5 space-y-5">
          {matchReasons.map(([title, text]) => (
            <div key={title} className="flex gap-4">
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-emerald-50 text-emerald-600"><CheckCircle2 size={18} /></span>
              <div>
                <h4 className="font-black text-ink">{title}</h4>
                <p className="mt-1 text-sm leading-6 text-[#405082]">{text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-7">
        <h3 className="text-lg font-black text-ink">Skills Gap</h3>
        <div className="mt-4 space-y-4">
          {skillGaps.map(([skill, level, suggestion]) => (
            <div key={skill} className="grid grid-cols-[150px_70px_1fr_90px] items-center gap-3 text-sm">
              <div className="font-black text-ink">{skill}</div>
              <Badge tone="gray">{level}</Badge>
              <div className="font-medium text-[#405082]">{suggestion}</div>
              <Badge tone="green">Suggested</Badge>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-7">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-black text-ink">Your Relevant Evidence</h3>
          <button className="text-sm font-black text-primary">View all (5)</button>
        </div>
        <div className="mt-4 grid grid-cols-4 gap-3">
          {relevantEvidence.map(([title, sub, impact]) => (
            <div key={title} className="rounded-xl border border-slate-200 bg-white p-3 shadow-sm">
              <BriefcaseBusiness size={22} className="text-ink" />
              <h4 className="mt-3 text-xs font-black leading-snug text-ink">{title}</h4>
              <p className="mt-2 text-xs text-[#405082]">{sub}</p>
              <Badge tone={impact === 'High Impact' ? 'green' : 'orange'} className="mt-3 text-[10px]">{impact}</Badge>
            </div>
          ))}
          <div className="grid place-items-center rounded-xl border border-slate-200 bg-white p-3 text-center text-primary shadow-sm">
            <div className="text-xl font-black">+2</div>
            <div className="text-xs font-black">View all</div>
          </div>
        </div>
      </div>

      <div className="mt-7 grid grid-cols-2 gap-4">
        <Button variant="outline" className="py-4"><Bookmark size={17} />Save Opportunity</Button>
        <Button className="py-4">View & Apply <ChevronDown className="-rotate-90" size={18} /></Button>
      </div>
    </Card>
  );
}

function MetaRow({ opportunity, pills = false }) {
  const cls = pills
    ? 'mt-5 flex flex-wrap gap-3 text-sm font-semibold text-[#405082]'
    : 'mt-4 flex flex-wrap gap-5 text-sm font-semibold text-[#405082]';
  const itemCls = pills ? 'rounded-lg bg-slate-100 px-3 py-2' : '';
  return (
    <div className={cls}>
      <span className={`flex items-center gap-1.5 ${itemCls}`}><MapPin size={14} />{opportunity.location}</span>
      <span className={`flex items-center gap-1.5 ${itemCls}`}><BriefcaseBusiness size={14} />{opportunity.type}</span>
      <span className={`flex items-center gap-1.5 ${itemCls}`}><MapPin size={14} />{opportunity.mode}</span>
      <span className={`flex items-center gap-1.5 ${itemCls}`}><CalendarDays size={14} />{opportunity.date}</span>
    </div>
  );
}

function LogoBox({ logo, small = false }) {
  const size = small ? 'h-16 w-16' : 'h-20 w-20';
  if (logo === 'microsoft') {
    return (
      <div className={`${size} grid grid-cols-2 gap-1 rounded-xl border border-slate-200 bg-white p-4 shadow-sm`}>
        <span className="bg-orange-500" /><span className="bg-green-500" /><span className="bg-blue-500" /><span className="bg-yellow-400" />
      </div>
    );
  }
  const styles = {
    Grab: 'text-emerald-600',
    aws: 'text-ink',
    maybank: 'bg-yellow-400 text-ink',
    airasia: 'bg-red-600 text-white',
  };
  return (
    <div className={`${size} grid place-items-center rounded-xl border border-slate-200 bg-white text-2xl font-black shadow-sm ${styles[logo] || ''}`}>
      {logo === 'aws' ? 'aws' : logo === 'maybank' ? '虎' : logo === 'airasia' ? 'AirAsia' : logo}
    </div>
  );
}
