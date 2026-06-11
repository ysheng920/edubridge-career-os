import { useEffect, useMemo, useState } from 'react';
import { Link, useOutletContext } from 'react-router-dom';
import {
  ArrowRight,
  BarChart3,
  Bot,
  BriefcaseBusiness,
  CalendarDays,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Cloud,
  Code2,
  Edit3,
  Filter,
  MoreVertical,
  Plus,
  Search,
  Send,
  ShieldCheck,
  Star,
  Users,
  X,
} from 'lucide-react';
import Badge from '../../components/Badge.jsx';
import Button from '../../components/Button.jsx';
import Card from '../../components/Card.jsx';
import { useEmployerPortal } from '../../context/EmployerPortalContext.jsx';

const roleCatalog = [
  {
    id: 'job-2001',
    title: 'Junior AI Engineer Intern',
    department: 'AI Engineering Department',
    status: 'Active',
    icon: Bot,
    iconTone: 'purple',
    created: '28 Apr 2025',
    updated: '26 May 2025',
    candidates: 42,
    shortlisted: 8,
    interviews: 3,
    offers: 0,
    matchScore: 86,
    jobType: 'Internship',
    experience: 'Junior',
    workMode: 'Hybrid',
    location: 'Kuala Lumpur',
    posted: '28 Apr 2025',
    targetStart: 'Jul 2025',
    skills: ['LLM / RAG', 'Python', 'API Integration', 'Cloud / Azure', 'GitHub'],
    overview:
      'We are looking for a passionate Junior AI Engineer Intern to build intelligent applications using LLMs, RAG, and modern AI technologies.',
  },
  {
    id: 'job-2002',
    title: 'Backend Developer Intern',
    department: 'Engineering Department',
    status: 'Active',
    icon: Code2,
    iconTone: 'green',
    created: '20 Apr 2025',
    updated: '24 May 2025',
    candidates: 36,
    shortlisted: 6,
    interviews: 2,
    offers: 0,
    matchScore: 79,
    jobType: 'Internship',
    experience: 'Junior',
    workMode: 'Hybrid',
    location: 'Petaling Jaya',
    posted: '20 Apr 2025',
    targetStart: 'Jul 2025',
    skills: ['Node.js', 'REST API', 'SQL', 'GitHub', 'AWS'],
    overview: 'Support API development, integrations, and database-backed services for employer-facing product workflows.',
  },
  {
    id: 'job-2003',
    title: 'Data Analyst Intern',
    department: 'Analytics Department',
    status: 'Draft',
    icon: BarChart3,
    iconTone: 'blue',
    created: '25 May 2025',
    updated: '25 May 2025',
    candidates: 0,
    shortlisted: 0,
    interviews: 0,
    offers: 0,
    matchScore: null,
    jobType: 'Internship',
    experience: 'Entry Level',
    workMode: 'Hybrid',
    location: 'Kuala Lumpur',
    posted: 'Draft',
    targetStart: 'Aug 2025',
    skills: ['SQL', 'Power BI', 'Python', 'Data Cleaning'],
    overview: 'Draft role for dashboarding, reporting, and analytics support across commercial teams.',
  },
  {
    id: 'job-2004',
    title: 'Cloud Engineer Intern',
    department: 'Infrastructure Department',
    status: 'Active',
    icon: Cloud,
    iconTone: 'orange',
    created: '15 Apr 2025',
    updated: '22 May 2025',
    candidates: 28,
    shortlisted: 5,
    interviews: 2,
    offers: 0,
    matchScore: 72,
    jobType: 'Internship',
    experience: 'Junior',
    workMode: 'On-site',
    location: 'Cyberjaya',
    posted: '15 Apr 2025',
    targetStart: 'Jul 2025',
    skills: ['Azure', 'Docker', 'CI/CD', 'Linux', 'Monitoring'],
    overview: 'Help maintain cloud environments, deployment workflows, monitoring, and infrastructure documentation.',
  },
  {
    id: 'job-2005',
    title: 'Product Analyst Intern',
    department: 'Product Department',
    status: 'Closed',
    icon: BriefcaseBusiness,
    iconTone: 'red',
    created: '10 Mar 2025',
    updated: '18 May 2025',
    candidates: 18,
    shortlisted: 3,
    interviews: 1,
    offers: 1,
    matchScore: 68,
    jobType: 'Internship',
    experience: 'Junior',
    workMode: 'Hybrid',
    location: 'Kuala Lumpur',
    posted: '10 Mar 2025',
    targetStart: 'Closed',
    skills: ['Product Analytics', 'SQL', 'Experimentation', 'Dashboards'],
    overview: 'Closed intake for product analytics, insight generation, and product experiment reporting.',
  },
  {
    id: 'job-2006',
    title: 'Software QA Intern',
    department: 'Engineering Department',
    status: 'Active',
    icon: ShieldCheck,
    iconTone: 'purple',
    created: '12 Apr 2025',
    updated: '19 May 2025',
    candidates: 20,
    shortlisted: 3,
    interviews: 1,
    offers: 0,
    matchScore: 75,
    jobType: 'Internship',
    experience: 'Junior',
    workMode: 'Hybrid',
    location: 'Kuala Lumpur',
    posted: '12 Apr 2025',
    targetStart: 'Jul 2025',
    skills: ['Testing', 'Automation', 'Selenium', 'GitHub', 'Bug Reports'],
    overview: 'Support test planning, QA automation, regression checks, and release readiness for product squads.',
  },
];

function statusTone(status) {
  if (status === 'Active') return 'green';
  if (status === 'Draft') return 'blue';
  if (status === 'Closed') return 'gray';
  return 'purple';
}

function iconToneClass(tone) {
  const tones = {
    purple: 'bg-violetSoft text-primary',
    green: 'bg-emerald-50 text-emerald-600',
    blue: 'bg-blue-50 text-blue-600',
    orange: 'bg-orange-50 text-orange-500',
    red: 'bg-rose-50 text-rose-500',
  };
  return tones[tone] || tones.purple;
}

function StatTile({ label, value, delta, icon: Icon, tone }) {
  return (
    <Card className="rounded-2xl p-5">
      <div className="flex items-center gap-4">
        <div className={`grid h-14 w-14 place-items-center rounded-xl ${iconToneClass(tone)}`}>
          <Icon size={27} />
        </div>
        <div>
          <p className="text-3xl font-black text-ink">{value}</p>
          <p className="mt-1 text-xs font-black text-muted">{label}</p>
          <p className="mt-3 text-xs font-bold text-emerald-600">↑ {delta}</p>
        </div>
      </div>
    </Card>
  );
}

function Donut({ value }) {
  const score = value || 0;
  return (
    <div className="relative h-16 w-16 rounded-full bg-[conic-gradient(#5f33e1_0_62%,#22c55e_62%_86%,#e8e9f4_86%_100%)]">
      <div className="absolute inset-3 rounded-full bg-white" />
      {!value ? <div className="absolute inset-0 rounded-full bg-[conic-gradient(#d9dbea_0_100%)]"><div className="absolute inset-3 rounded-full bg-white" /></div> : null}
      <span className="sr-only">{score}% match score</span>
    </div>
  );
}

function RatingStars({ score }) {
  const filled = score ? Math.max(3, Math.round(score / 20)) : 0;
  return (
    <div className="mt-1 flex gap-1">
      {Array.from({ length: 5 }).map((_, index) => (
        <Star key={index} size={13} className={index < filled ? 'text-emerald-500' : 'text-slate-300'} fill="currentColor" />
      ))}
    </div>
  );
}

function RoleRow({ role, selected, onSelect }) {
  const Icon = role.icon;

  return (
    <button
      type="button"
      onClick={() => onSelect(role)}
      className={`focus-ring grid w-full grid-cols-[58px_minmax(220px,1fr)_130px_repeat(4,76px)_26px] items-center gap-4 rounded-xl border bg-white p-4 text-left transition hover:border-primary/40 hover:shadow-card ${
        selected ? 'border-primary shadow-card ring-1 ring-primary/20' : 'border-slate-200'
      }`}
    >
      <div className={`grid h-14 w-14 place-items-center rounded-xl ${iconToneClass(role.iconTone)}`}>
        <Icon size={27} />
      </div>

      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-2">
          <h3 className="truncate text-lg font-black text-ink">{role.title}</h3>
          {role.status ? <Badge tone={statusTone(role.status)} className="shrink-0">{role.status}</Badge> : null}
        </div>
        <p className="mt-1.5 text-sm font-medium text-ink/80">{role.department}</p>
        <p className="mt-2 text-xs font-semibold text-muted">
          {role.status === 'Closed' ? `Closed ${role.updated}` : `Updated ${role.updated}`}
        </p>
      </div>

      <div className="border-l border-slate-200 pl-7">
        <p className="text-xs font-medium text-muted">Avg Match Score</p>
        {role.matchScore ? (
          <>
            <p className="mt-1 text-2xl font-black text-emerald-600">{role.matchScore}%</p>
            <div className="mt-2 h-1.5 w-20 rounded-full bg-slate-100">
              <div className="h-full rounded-full bg-emerald-500" style={{ width: `${role.matchScore}%` }} />
            </div>
          </>
        ) : (
          <>
            <p className="mt-3 text-2xl font-black text-ink">-</p>
            <p className="mt-2 text-xs font-medium text-muted">Not enough data yet</p>
          </>
        )}
      </div>

      {[
        ['Candidates', role.candidates],
        ['Shortlisted', role.shortlisted],
        ['Interviews', role.interviews],
        ['Offers', role.offers],
      ].map(([label, value]) => (
        <div key={label} className="border-l border-slate-200 text-center">
          <div className="text-lg font-black text-ink">{value}</div>
          <div className="mt-1 text-xs font-medium text-[#405082]">{label}</div>
        </div>
      ))}

      <ChevronRight size={21} className="text-primary" />
    </button>
  );
}

function PipelineSnapshot({ role }) {
  const values = [
    ['Applied', role.candidates, 'bg-primary'],
    ['Shortlisted', role.shortlisted, 'bg-blue-500'],
    ['Interviews', role.interviews, 'bg-orange-500'],
    ['Offers', role.offers, 'bg-emerald-500'],
  ];

  return (
    <div>
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-base font-black text-ink">Pipeline Snapshot</h3>
        <button className="inline-flex items-center gap-1 text-xs font-black text-primary hover:underline">View full pipeline <ArrowRight size={13} /></button>
      </div>
      <div className="relative mt-8 mb-4">
        {/* Horizontal track line */}
        <div className="absolute top-[8px] left-0 right-0 h-[2px] bg-slate-200" />
        
        <div className="relative flex justify-between">
          {values.map(([label, value, color]) => (
            <div key={label} className="relative flex flex-col items-center flex-1">
              {/* Value on top */}
              <span className="absolute -top-7 text-xs font-black text-ink">{value}</span>
              {/* The Dot centered on track */}
              <span className={`h-4 w-4 rounded-full border-2 border-white shadow-sm ${color} z-10`} />
              {/* Label below */}
              <span className="mt-3 text-[11px] font-bold text-muted">{label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function DetailPanel({ role, onClose }) {
  const Icon = role.icon;

  return (
    <aside className="sticky top-6 h-fit overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-soft">
      <div className="relative p-6 border-b border-slate-100">
        <button className="absolute right-4 top-4 rounded-lg p-1.5 text-slate-400 hover:bg-slate-50 hover:text-ink transition" onClick={onClose} aria-label="Close role panel">
          <X size={19} />
        </button>
        <div className="flex items-start gap-4 pr-8">
          <div className={`grid h-16 w-16 shrink-0 place-items-center rounded-xl ${iconToneClass(role.iconTone)} shadow-sm`}>
            <Icon size={34} />
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-xl font-black text-ink leading-tight">{role.title}</h2>
              <Badge tone={statusTone(role.status)} className="shrink-0">{role.status}</Badge>
            </div>
            <p className="mt-1 text-sm font-bold text-muted">{role.department}</p>
            <p className="mt-2 text-xs font-semibold text-slate-400">ID: TN-2025-001</p>
          </div>
        </div>
      </div>

      <div className="space-y-6 p-6">
        {/* Metrics Grid */}
        <div className="grid grid-cols-5 overflow-hidden rounded-xl border border-slate-100 bg-slate-50/30 text-center py-3">
          {[
            ['Avg Match Score', role.matchScore ? `${role.matchScore}%` : '-'],
            ['Total Candidates', role.candidates],
            ['Shortlisted', role.shortlisted],
            ['Interviews', role.interviews],
            ['Offers', role.offers],
          ].map(([label, value], index) => (
            <div key={label} className={`px-1 ${index === 0 ? '' : 'border-l border-slate-100'}`}>
              <div className="text-[10px] font-bold text-slate-400 tracking-tight leading-normal whitespace-normal min-h-[28px] flex items-center justify-center">{label}</div>
              <div className={`mt-1 text-xl font-black ${index === 0 && role.matchScore ? 'text-emerald-600' : 'text-ink'}`}>{value}</div>
            </div>
          ))}
        </div>

        <PipelineSnapshot role={role} />

        <section>
          <h3 className="text-base font-black text-ink">Top Skills Matched</h3>
          <div className="mt-3 flex flex-wrap gap-2">
            {role.skills.slice(0, 5).map((skill) => <Badge key={skill}>{skill}</Badge>)}
            <Badge tone="gray">+3 more</Badge>
          </div>
        </section>

        <section>
          <div className="mb-3 flex items-center justify-between">
            <h3 className="text-base font-black text-ink">Trajectory Direction</h3>
            <button className="inline-flex items-center gap-1 text-xs font-black text-primary hover:underline">View target <ArrowRight size={13} /></button>
          </div>
          <div className="grid gap-4 xl:grid-cols-[1fr_160px] rounded-xl border border-slate-100 bg-slate-50/20 p-4">
            <div className="flex gap-3">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-violetSoft text-primary shadow-sm">
                <Bot size={23} />
              </span>
              <div>
                <p className="font-black text-ink">AI Application Developer</p>
                <p className="mt-1.5 text-sm leading-6 text-muted font-medium">The role is expected to grow toward building AI-powered products and intelligent systems.</p>
              </div>
            </div>
            <div className="relative h-36">
              <svg viewBox="0 0 160 130" className="h-full w-full overflow-visible">
                <polygon points="80,15 130,50 118,108 44,108 30,50" fill="#f3efff" stroke="#ddd6fe" />
                <polygon points="80,28 112,54 104,96 54,96 45,60" fill="rgba(95,51,225,0.18)" stroke="#5f33e1" strokeWidth="2" />
                {[
                  [80, 28],
                  [112, 54],
                  [104, 96],
                  [54, 96],
                  [45, 60],
                ].map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r="4" fill="#5f33e1" />)}
                <text x="80" y="7" textAnchor="middle" className="fill-ink text-[9px] font-bold">AI / LLM</text>
                <text x="144" y="55" textAnchor="middle" className="fill-ink text-[9px] font-bold">Cloud</text>
                <text x="108" y="124" textAnchor="middle" className="fill-ink text-[9px] font-bold">Data</text>
                <text x="41" y="124" textAnchor="middle" className="fill-ink text-[9px] font-bold">Backend</text>
                <text x="14" y="58" textAnchor="middle" className="fill-ink text-[9px] font-bold">Problem</text>
              </svg>
            </div>
          </div>
        </section>

        <section>
          <h3 className="text-base font-black text-ink">Role Details</h3>
          <div className="mt-4 grid grid-cols-2 gap-x-8 gap-y-5 rounded-xl border border-slate-100 bg-slate-50/20 p-4">
            {[
              ['Job Type', role.jobType, BriefcaseBusiness],
              ['Location', role.location, Send],
              ['Experience Level', role.experience, Star],
              ['Posted On', role.posted, CalendarDays],
              ['Work Mode', role.workMode, Users],
              ['Target Start', role.targetStart, CalendarDays],
            ].map(([label, value, InfoIcon]) => (
              <div key={label} className="flex gap-3">
                <InfoIcon size={17} className="mt-0.5 text-slate-400" />
                <div>
                  <p className="text-xs font-semibold text-muted">{label}</p>
                  <p className="mt-1 text-sm font-black text-ink">{value}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section>
          <div className="mb-3 flex items-center justify-between">
            <h3 className="text-base font-black text-ink">Recent Activity</h3>
            <button className="inline-flex items-center gap-1 text-xs font-black text-primary hover:underline">View all activity <ArrowRight size={13} /></button>
          </div>
          <div className="space-y-3">
            {[
              ['New candidate shortlisted', 'Rachel Wong', 'Yesterday', 'bg-primary'],
              ['Interview scheduled', '3 candidates', '24 May 2025', 'bg-emerald-500'],
              ['Job updated', 'Amanda Lim', '22 May 2025', 'bg-emerald-500'],
            ].map(([event, actor, date, color]) => (
              <div key={event} className="flex items-center justify-between text-xs gap-3">
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${color}`} />
                  <span className="font-black text-ink truncate">{event}</span>
                  <span className="font-semibold text-muted truncate">{actor}</span>
                </div>
                <span className="font-semibold text-muted shrink-0">{date}</span>
              </div>
            ))}
          </div>
        </section>
      </div>

      <div className="space-y-3 border-t border-slate-200 p-5">
        <Button className="w-full justify-center rounded-xl">
          View Matching Candidates
          <ArrowRight size={16} />
        </Button>
        <Button variant="outline" className="w-full justify-center rounded-xl">
          <Edit3 size={16} />
          Edit Role Details
        </Button>
      </div>
    </aside>
  );
}

export default function TalentSearch() {
  const { jobs } = useEmployerPortal();
  const [activeTab, setActiveTab] = useState('All Roles');
  const [search, setSearch] = useState('');
  const [selectedRoleId, setSelectedRoleId] = useState(roleCatalog[0].id);
  const { setHeaderConfig } = useOutletContext();

  useEffect(() => {
    setHeaderConfig({
      actions: (
        <Link to="/employer/jobs">
          <Button className="rounded-xl px-5 py-3">
            <Plus size={18} />
            Create New Role
            <ChevronDown size={16} />
          </Button>
        </Link>
      ),
    });
    return () => setHeaderConfig(null);
  }, [setHeaderConfig]);

  const displayedRoles = useMemo(() => {
    return roleCatalog.filter((role) => {
      const matchesTab =
        activeTab === 'All Roles' ||
        (activeTab === 'Active' && role.status === 'Active') ||
        (activeTab === 'Draft' && role.status === 'Draft') ||
        (activeTab === 'Closed' && role.status === 'Closed');
      const matchesSearch = !search || `${role.title} ${role.department} ${role.skills.join(' ')}`.toLowerCase().includes(search.toLowerCase());
      return matchesTab && matchesSearch;
    });
  }, [activeTab, search]);

  const selectedRole = roleCatalog.find((role) => role.id === selectedRoleId) || displayedRoles[0] || roleCatalog[0];
  const activeCount = roleCatalog.filter((role) => role.status === 'Active').length;
  const draftCount = roleCatalog.filter((role) => role.status === 'Draft').length;
  const closedCount = roleCatalog.filter((role) => role.status === 'Closed').length;

  return (
    <div className="space-y-6">
      <div className="grid gap-4 xl:grid-cols-6">
        <StatTile label="Total Roles" value={roleCatalog.length} delta="2 this month" icon={BriefcaseBusiness} tone="purple" />
        <StatTile label="Active Roles" value={activeCount || jobs.length} delta="2 this month" icon={BriefcaseBusiness} tone="green" />
        <StatTile label="Total Candidates" value="124" delta="18% this month" icon={Send} tone="green" />
        <StatTile label="Shortlisted" value="23" delta="6 this month" icon={Star} tone="orange" />
        <StatTile label="Interviews" value="9" delta="3 this month" icon={CalendarDays} tone="blue" />
        <StatTile label="Offers" value="2" delta="1 this month" icon={CheckCircle2} tone="purple" />
      </div>

      <div className="grid gap-6 2xl:grid-cols-[minmax(820px,1fr)_500px]">
        <div className="min-w-0 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200">
            <div className="flex gap-2">
              {[
                ['All Roles', roleCatalog.length],
                ['Active', activeCount],
                ['Draft', draftCount],
                ['Closed', closedCount],
              ].map(([label, count]) => (
                <button
                  key={label}
                  onClick={() => setActiveTab(label)}
                  className={`focus-ring border-b-2 px-5 py-4 text-sm font-black ${
                    activeTab === label ? 'border-primary text-primary' : 'border-transparent text-muted hover:text-primary'
                  }`}
                >
                  {label} ({count})
                </button>
              ))}
            </div>
            <div className="flex gap-3 pb-3">
              <label className="flex h-12 w-[260px] items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 text-sm text-muted shadow-sm">
                <Search size={18} />
                <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search job roles..." className="w-full border-0 bg-transparent outline-none" />
              </label>
              <button className="focus-ring inline-flex h-12 items-center gap-2 rounded-xl border border-primary/35 bg-white px-5 text-sm font-black text-primary hover:bg-violetSoft">
                <Filter size={16} />
                Filter
              </button>
              <button className="focus-ring inline-flex h-12 items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 text-sm font-bold text-[#405082] hover:bg-slate-50">
                Status: All
                <ChevronDown size={15} />
              </button>
            </div>
          </div>

          <div className="space-y-3">
            {displayedRoles.map((role) => (
              <RoleRow key={role.id} role={role} selected={role.id === selectedRole.id} onSelect={(nextRole) => setSelectedRoleId(nextRole.id)} />
            ))}
          </div>

          <div className="flex items-center justify-between pt-3 text-sm font-medium text-muted">
            <span>Showing 1 to {displayedRoles.length} of {roleCatalog.length} roles</span>
            <div className="flex items-center gap-3">
              <button className="grid h-10 w-10 place-items-center rounded-lg border border-slate-200 bg-white text-muted hover:text-primary"><ChevronLeft size={18} /></button>
              <button className="grid h-10 w-10 place-items-center rounded-lg bg-violetSoft text-sm font-black text-primary">1</button>
              <button className="grid h-10 w-10 place-items-center rounded-lg border border-slate-200 bg-white text-muted hover:text-primary"><ChevronRight size={18} /></button>
            </div>
          </div>
        </div>

        <DetailPanel role={selectedRole} onClose={() => setSelectedRoleId(roleCatalog[0].id)} />
      </div>
    </div>
  );
}
