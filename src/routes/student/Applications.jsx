import { useState } from 'react';
import {
  BellRing,
  BriefcaseBusiness,
  CalendarDays,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock3,
  FileText,
  Folder,
  MoreVertical,
  NotebookPen,
  Search,
  Send,
  ShieldAlert,
  Star,
  Target,
  TrendingUp,
  X,
  ArrowUpDown,
} from 'lucide-react';
import Badge from '../../components/Badge.jsx';
import Button from '../../components/Button.jsx';
import Card from '../../components/Card.jsx';
import ProgressBar from '../../components/ProgressBar.jsx';

const stats = [
  ['Active Applications', '6', '2 this month', BriefcaseBusiness, 'purple'],
  ['Inbound Invitations', '3', '1 new', Send, 'green'],
  ['Interviews Scheduled', '2', 'Next: 29 May 2025', CalendarDays, 'orange'],
  ['Avg. Match Score', '82%', '6% vs last month', TrendingUp, 'blue'],
];

const applications = [
  {
    id: 1,
    company: 'Microsoft Malaysia',
    role: 'Junior AI Engineer Intern',
    logo: 'microsoft',
    status: 'Interview Scheduled',
    statusTone: 'purple',
    applied: '29 Apr 2025',
    updated: '26 May 2025',
    score: 86,
    nextTitle: 'Technical Interview',
    nextMeta: '29 May 2025, 10:00 AM',
    active: true,
  },
  {
    id: 2,
    company: 'Grab Malaysia',
    role: 'Software Engineer (Backend)',
    logo: 'Grab',
    status: 'Under Review',
    statusTone: 'blue',
    applied: '18 Apr 2025',
    updated: '20 May 2025',
    score: 79,
    nextTitle: 'Recruiter Screening',
    nextMeta: 'Pending',
  },
  {
    id: 3,
    company: 'Amazon Web Services',
    role: 'Solutions Architect Intern',
    logo: 'aws',
    status: 'Under Review',
    statusTone: 'orange',
    applied: '12 Apr 2025',
    updated: '19 May 2025',
    score: 72,
    nextTitle: 'Technical Assessment',
    nextMeta: 'Pending',
  },
  {
    id: 4,
    company: 'PETRONAS Digital',
    role: 'Data Analyst Intern',
    logo: 'petronas',
    status: 'Application Submitted',
    statusTone: 'gray',
    applied: '10 Apr 2025',
    updated: '10 Apr 2025',
    score: 68,
    nextTitle: 'Under Review',
    nextMeta: '-',
  },
  {
    id: 5,
    company: 'Shopee Malaysia',
    role: 'Associate Data Scientist',
    logo: 'shopee',
    status: 'Rejected',
    statusTone: 'red',
    applied: '02 Apr 2025',
    updated: '15 Apr 2025',
    score: 61,
    outcome: 'Not Selected',
    nextTitle: 'View Feedback',
    nextMeta: '',
  },
];

const nextStepToneStyles = {
  purple: {
    card: 'bg-violetSoft/45 border-primary/20 text-primary',
    label: 'text-primary',
  },
  blue: {
    card: 'bg-blue-50/70 border-blue-200 text-blue-700',
    label: 'text-blue-700',
  },
  orange: {
    card: 'bg-orange-50/70 border-orange-200 text-orange-600',
    label: 'text-orange-600',
  },
  gray: {
    card: 'bg-slate-50 border-slate-200 text-slate-600',
    label: 'text-slate-600',
  },
  red: {
    card: 'bg-rose-50/70 border-rose-200 text-rose-600',
    label: 'text-rose-600',
  },
};

const tabs = ['Overview', 'Evidence Alignment', 'AI Prep & Coach', 'Messages'];

const timeline = [
  ['Applied', '29 Apr', 'done'],
  ['Under Review', '05 May', 'done'],
  ['Interview', '26 May', 'active'],
  ['Offer', '-', 'next'],
  ['Hired', '-', 'next'],
];

const prepItems = [
  {
    icon: Target,
    title: 'Focus Areas',
    text: 'LLM & RAG, System Design, API Integration, Cloud (Azure), Problem Solving',
    tone: 'purple',
  },
  {
    icon: Folder,
    title: 'Evidence HR Viewed',
    text: 'HR spent the most time on your RAG Assistant and Smart Agriculture Dashboard.',
    tone: 'green',
  },
  {
    icon: ShieldAlert,
    title: 'Skill Gap Alert',
    text: 'Azure Cloud is marked as Basic. Brush up before the interview to boost confidence.',
    tone: 'red',
    action: 'Start Learning',
  },
];

export default function Applications() {
  const [selectedId, setSelectedId] = useState(1);
  const selected = applications.find((application) => application.id === selectedId);
  const [activeTab, setActiveTab] = useState(0);

  const appTabs = [
    { name: 'My Applications (6)', icon: BriefcaseBusiness },
    { name: 'Inbound Invitations (3)', icon: Send, badge: true },
  ];

  return (
    <div className="grid grid-cols-1 gap-7 xl:grid-cols-[1fr_560px]">
      <div className="space-y-6">
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4">
          {stats.map(([label, value, meta, icon, tone]) => (
            <StatTile key={label} label={label} value={value} meta={meta} icon={icon} tone={tone} />
          ))}
        </div>

        <div className="space-y-3">
          <Card padded={false} className="border-slate-200/60 overflow-hidden">
            <div className="flex border-b border-slate-100 bg-white px-6">
              {appTabs.map((tab, index) => {
                const isActive = index === activeTab;
                return (
                  <button
                    key={tab.name}
                    onClick={() => setActiveTab(index)}
                    className={`flex items-center gap-2.5 px-6 py-5 text-sm font-black transition relative ${isActive ? 'text-primary' : 'text-slate-500 hover:text-ink'}`}
                  >
                    <tab.icon size={17} className={isActive ? 'text-primary' : 'text-slate-400'} />
                    {tab.name}
                    {tab.badge && (
                      <span className="h-1.5 w-1.5 rounded-full bg-rose-500 shrink-0" style={{ transform: 'translateY(-4px)' }} />
                    )}
                    {isActive ? (
                      <span className="absolute bottom-0 left-4 right-4 h-[3px] rounded-t-full bg-primary" />
                    ) : null}
                  </button>
                );
              })}
            </div>
          </Card>

          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2.5 rounded-full border border-slate-200/80 bg-white px-5 py-2.5 text-sm font-semibold text-ink shadow-sm w-full md:w-80">
              <Search size={16} className="text-slate-400" />
              <input 
                className="w-full bg-transparent text-sm font-semibold outline-none text-ink placeholder-slate-400" 
                placeholder="Search company or role..." 
              />
            </div>
            <button className="flex items-center gap-2 rounded-full border border-slate-200/80 bg-white px-5 py-3 text-sm font-black text-ink shadow-sm hover:bg-slate-50">
              <CheckCircle2 size={16} className="text-slate-400" />
              All Status
              <ChevronDown size={15} className="ml-1 text-slate-400" />
            </button>
            <button className="flex items-center gap-2 rounded-full border border-slate-200/80 bg-white px-5 py-3 text-sm font-black text-ink shadow-sm hover:bg-slate-50">
              <ArrowUpDown size={16} className="text-slate-400" />
              Latest Update
              <ChevronDown size={15} className="ml-1 text-slate-400" />
            </button>
          </div>
        </div>

        <div className="text-sm font-semibold text-slate-500">
          {activeTab === 0 ? 'Showing 6 active applications' : 'Showing 3 inbound invitations'}
        </div>

        <div className="space-y-4">
          {applications.map((application) => (
            <ApplicationCard
              key={application.id}
              application={application}
              active={selectedId === application.id}
              onClick={() => setSelectedId(application.id)}
            />
          ))}
        </div>

        <div className="flex flex-col gap-4 text-sm font-medium text-[#405082] sm:flex-row sm:items-center sm:justify-between">
          <span>Showing 1 to 5 of 6 applications</span>
          <div className="flex items-center gap-3">
            <button className="grid h-10 w-10 place-items-center rounded-lg border border-slate-200 bg-white text-muted"><ChevronLeft size={18} /></button>
            <button className="grid h-10 w-10 place-items-center rounded-lg bg-violetSoft text-sm font-black text-primary">1</button>
            <button className="grid h-10 w-10 place-items-center rounded-lg border border-slate-200 bg-white text-sm font-black text-ink">2</button>
            <button className="grid h-10 w-10 place-items-center rounded-lg border border-slate-200 bg-white text-primary"><ChevronRight size={18} /></button>
          </div>
        </div>
      </div>

      <div className="hidden xl:block" aria-hidden="true" />
      <ApplicationDetail application={selected} />
    </div>
  );
}

function StatTile({ label, value, meta, icon, tone }) {
  const Icon = icon;
  const styles = {
    purple: 'bg-violetSoft text-primary',
    green: 'bg-emerald-50 text-emerald-600',
    orange: 'bg-orange-50 text-orange-500',
    blue: 'bg-blue-50 text-blue-600',
  }[tone];

  return (
    <Card className="min-h-[116px]">
      <div className="flex items-center gap-5">
        <span className={`grid h-14 w-14 shrink-0 place-items-center rounded-xl ${styles}`}>
          <Icon size={26} />
        </span>
        <div>
          <div className="text-3xl font-black text-ink">{value}</div>
          <div className="mt-1 text-sm font-black text-[#24366f]">{label}</div>
          <div className={`mt-2 flex items-center gap-1 text-xs font-bold ${tone === 'orange' ? 'text-[#405082]' : 'text-emerald-600'}`}>
            {tone === 'orange' ? null : <TrendingUp size={12} />}
            {meta}
          </div>
        </div>
      </div>
    </Card>
  );
}



function ApplicationCard({ application, active, onClick }) {
  const isOutcome = !!application.outcome;
  const labelText = isOutcome ? 'Outcome' : 'Next Step';
  const detailText = isOutcome ? application.outcome : application.nextTitle;
  const nextStepTone = nextStepToneStyles[application.statusTone] || nextStepToneStyles.purple;

  return (
    <button
      onClick={onClick}
      className={`relative block w-full rounded-xl border bg-white p-5 text-left shadow-sm transition hover:-translate-y-0.5 ${active ? 'border-primary ring-1 ring-primary/25' : 'border-slate-200'}`}
    >
      {active ? <span className="absolute -left-1 top-1/2 h-3 w-3 -translate-y-1/2 rounded-full bg-primary" /> : null}
      
      <div className="grid grid-cols-[80px_1fr_220px_140px] gap-6 items-center">
        <LogoBox logo={application.logo} />
        
        <div className="min-w-0 overflow-hidden">
          <div className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1">
            <h3 className="min-w-0 max-w-full truncate text-xl font-black text-ink">{application.company}</h3>
            <Badge tone={application.statusTone} className="shrink-0">{application.status}</Badge>
          </div>
          
          <div className="mt-1 truncate text-base font-black text-ink">{application.role}</div>
          
          <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm font-semibold text-[#405082]">
            <span className="flex items-center gap-1.5"><CalendarDays size={14} />Applied: {application.applied}</span>
            <span className="flex items-center gap-1.5"><Clock3 size={14} />Updated: {application.updated}</span>
          </div>
        </div>

        <div className="flex justify-start">
          <div className={`w-full max-w-[210px] rounded-xl border p-4 ${nextStepTone.card}`}>
            <div className={`text-[10px] font-black uppercase tracking-wider ${nextStepTone.label}`}>
              {labelText}
            </div>
            <div className="mt-1.5 text-sm font-black text-ink leading-tight">
              {detailText}
            </div>
            {application.nextMeta && application.nextMeta !== '-' && (
              <div className="mt-1 text-xs font-semibold text-[#405082]">
                {application.nextMeta}
              </div>
            )}
          </div>
        </div>

        <div className="text-right">
          <div className="text-sm font-medium text-[#405082]">Match Score</div>
          <div className="mt-1 text-2xl font-black text-emerald-600">{application.score}%</div>
          <StarRating score={application.score} />
          
          <div className="mt-6 flex items-center justify-end gap-1 text-sm font-black text-primary">
            View Details
            <ChevronRight size={16} />
          </div>
        </div>
      </div>
    </button>
  );
}

function ApplicationDetail({ application }) {
  return (
    <Card className="overflow-hidden p-0 xl:fixed xl:right-24 xl:top-28 xl:z-20 xl:max-h-[calc(100vh-8.5rem)] xl:w-[560px] xl:overflow-y-auto border-primary/35 2xl:right-40">
      <div className="p-6">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-5">
            <LogoBox logo={application.logo} />
            <div>
              <h2 className="text-xl font-black text-ink">{application.company}</h2>
              <div className="mt-2 text-base font-black text-[#24366f]">{application.role}</div>
              <Badge className="mt-5 px-4 py-2" tone="purple"><BriefcaseBusiness size={14} />Interview Scheduled</Badge>
            </div>
          </div>
          <X size={22} className="text-primary" />
        </div>
        <div className="mt-5 text-right text-xl font-black text-emerald-600">{application.score}% Match</div>
      </div>

      <div className="grid grid-cols-4 border-b border-slate-200">
        {tabs.map((tab, index) => (
          <button key={tab} className={`h-14 border-b-4 text-sm font-black ${index === 0 ? 'border-primary text-primary' : 'border-transparent text-[#405082]'}`}>{tab}</button>
        ))}
      </div>

      <div className="space-y-7 p-6">
        <section>
          <h3 className="text-lg font-black text-ink">Application Timeline</h3>
          <div className="relative mt-7 px-5">
            <div className="absolute left-12 right-12 top-5 h-0.5 bg-gradient-to-r from-emerald-300 via-primary to-slate-200" />
            <div className="relative grid grid-cols-5 gap-3">
              {timeline.map(([label, date, state]) => (
                <div key={label} className="text-center">
                  <span className={`mx-auto grid h-10 w-10 place-items-center rounded-full border-4 border-white shadow-sm ${state === 'done' ? 'bg-emerald-100 text-emerald-600' : state === 'active' ? 'bg-violetSoft text-primary ring-2 ring-primary' : 'bg-slate-100 text-slate-400'}`}>
                    {state === 'next' ? <BriefcaseBusiness size={16} /> : <CheckCircle2 size={16} />}
                  </span>
                  <div className="mt-3 text-sm font-black text-ink">{label}</div>
                  <div className="mt-2 text-xs font-semibold text-[#526795]">{date}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="mt-6 rounded-lg border border-emerald-100 bg-emerald-50 px-4 py-3 text-sm font-black text-emerald-700">
            Technical Interview scheduled on 29 May 2025, 10:00 AM (Online)
          </div>
        </section>

        <section className="grid grid-cols-1 gap-5 xl:grid-cols-[1fr_220px]">
          <div>
            <h3 className="text-lg font-black text-ink">Role & Company Need</h3>
            <p className="mt-3 text-sm font-medium leading-7 text-[#24366f]">
              Microsoft is looking for someone with strong skills in LLM/RAG, API integration, cloud deployment, and data-driven application development.
            </p>
            <button className="mt-5 flex items-center gap-2 text-sm font-black text-primary">View Full Job Description <ChevronRight size={16} /></button>
          </div>
          <div className="rounded-xl bg-violetSoft p-5">
            <h4 className="font-black text-primary">Why you stand out</h4>
            <ul className="mt-4 space-y-3 text-sm font-semibold text-[#24366f]">
              {['Strong project evidence', 'Relevant AI/RAG skills', 'Real-world impact projects'].map((item) => (
                <li key={item} className="flex gap-2"><Check size={16} className="text-emerald-600" />{item}</li>
              ))}
            </ul>
          </div>
        </section>

        <section>
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-lg font-black text-ink">AI Interview Prep & Recommendations</h3>
            <Badge>AI Coach</Badge>
          </div>
          <div className="rounded-xl bg-gradient-to-br from-violetSoft/60 to-white p-5">
            <div className="space-y-5">
              {prepItems.map((item) => <PrepItem key={item.title} item={item} />)}
            </div>
          </div>
        </section>

        <Button className="w-full py-4">View Interview Tips & Suggested Questions <ChevronRight size={17} /></Button>
        <Button variant="outline" className="w-full py-3"><NotebookPen size={16} />Add Note</Button>
      </div>
    </Card>
  );
}

function PrepItem({ item }) {
  const Icon = item.icon;
  const styles = {
    purple: 'bg-violetSoft text-primary',
    green: 'bg-emerald-50 text-emerald-600',
    red: 'bg-rose-50 text-rose-600',
  }[item.tone];

  return (
    <div className="grid grid-cols-[52px_1fr_auto] gap-4">
      <span className={`grid h-12 w-12 place-items-center rounded-xl ${styles}`}>
        <Icon size={24} />
      </span>
      <div>
        <h4 className="font-black text-ink">{item.title}</h4>
        <p className="mt-1 text-sm font-medium leading-6 text-[#405082]">{item.text}</p>
      </div>
      {item.action ? <Button variant="outline" className="h-10 self-center px-4 py-0 text-xs">{item.action}</Button> : null}
    </div>
  );
}

function StarRating({ score }) {
  const fullStars = score >= 80 ? 4 : score >= 70 ? 3 : 2;
  return (
    <div className="mt-3 flex justify-end gap-1">
      {[0, 1, 2, 3, 4].map((star) => (
        <Star key={star} size={14} className={star < fullStars ? 'fill-emerald-500 text-emerald-500' : 'fill-slate-200 text-slate-200'} />
      ))}
    </div>
  );
}

function LogoBox({ logo }) {
  if (logo === 'microsoft') {
    return (
      <div className="grid h-20 w-20 shrink-0 grid-cols-2 gap-1 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
        <span className="bg-orange-500" />
        <span className="bg-green-500" />
        <span className="bg-blue-500" />
        <span className="bg-yellow-400" />
      </div>
    );
  }

  const styles = {
    Grab: 'text-emerald-600 text-3xl',
    aws: 'text-ink text-3xl',
    petronas: 'text-emerald-600 text-sm',
    shopee: 'text-orange-600 text-sm',
  };

  const labels = {
    Grab: 'Grab',
    aws: 'aws',
    petronas: 'PETRONAS',
    shopee: 'Shopee',
  };

  return (
    <div className={`grid h-20 w-20 shrink-0 place-items-center rounded-xl border border-slate-200 bg-white p-2 text-center font-black shadow-sm ${styles[logo] || ''}`}>
      {labels[logo] || logo}
    </div>
  );
}
