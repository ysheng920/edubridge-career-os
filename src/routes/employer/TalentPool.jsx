import { useMemo, useState } from 'react';
import {
  ArrowRight,
  Bookmark,
  ChevronDown,
  Grid2X2,
  Heart,
  List,
  MapPin,
  MessageSquare,
  MoreVertical,
  Plus,
  Search,
  SlidersHorizontal,
  Star,
  ThumbsUp,
  Users,
  X,
} from 'lucide-react';
import Avatar from '../../components/Avatar.jsx';
import Badge from '../../components/Badge.jsx';
import Button from '../../components/Button.jsx';
import Card from '../../components/Card.jsx';
import { useEmployerPortal } from '../../context/EmployerPortalContext.jsx';

const poolMeta = {
  'cand-101': {
    label: 'High Potential',
    career: 'AI Application Developer',
    added: '25 May 2025',
    status: 'selected',
    fit: 86,
    skills: ['Python', 'LLM / RAG', 'React', 'Firebase', 'GitHub'],
  },
  'cand-106': {
    label: 'Engaged',
    career: 'Backend Developer',
    added: '22 May 2025',
    fit: 79,
    skills: ['Java', 'Spring Boot', 'MySQL', 'AWS', 'Docker'],
  },
  'cand-103': {
    label: 'Recommended',
    career: 'Data / AI Analyst',
    added: '20 May 2025',
    fit: 74,
    skills: ['Python', 'SQL', 'Tableau', 'Pandas', 'Statistics'],
  },
  'cand-102': {
    label: 'New',
    career: 'Full-stack Developer',
    added: '29 May 2025',
    fit: 68,
    skills: ['React', 'Node.js', 'MongoDB', 'AWS', 'Git'],
  },
  'cand-105': {
    label: 'Engaged',
    career: 'Software Engineer',
    added: '18 May 2025',
    fit: 66,
    skills: ['C++', 'Python', 'OpenCV', 'Linux', 'GitHub'],
  },
};

function metaFor(candidate) {
  return poolMeta[candidate.id] || {
    label: candidate.matchScore >= 85 ? 'High Potential' : candidate.matchScore >= 76 ? 'Engaged' : 'Recommended',
    career: candidate.workPreferences?.[0] || 'Software Engineer',
    added: '24 May 2025',
    fit: candidate.matchScore,
    skills: candidate.tags.slice(0, 5),
  };
}

function labelTone(label) {
  if (label === 'High Potential') return 'green';
  if (label === 'Engaged') return 'blue';
  if (label === 'Recommended') return 'orange';
  if (label === 'New') return 'gray';
  return 'purple';
}

function StatCard({ label, value, delta, icon: Icon, tone }) {
  const tones = {
    purple: 'bg-violetSoft text-primary',
    orange: 'bg-orange-50 text-orange-500',
    pink: 'bg-rose-50 text-rose-500',
    blue: 'bg-blue-50 text-blue-600',
  };

  return (
    <Card className="rounded-2xl p-5">
      <div className="flex items-center gap-5">
        <div className={`grid h-14 w-14 place-items-center rounded-xl ${tones[tone]}`}>
          <Icon size={28} />
        </div>
        <div>
          <p className="text-3xl font-black text-ink">{value}</p>
          <p className="mt-1 text-xs font-black text-muted">{label}</p>
          <p className="mt-3 text-xs font-bold text-emerald-600">↗ {delta}</p>
        </div>
      </div>
    </Card>
  );
}

function Stars({ score }) {
  const filled = Math.max(3, Math.round(score / 20));
  return (
    <div className="mt-2 flex gap-1">
      {Array.from({ length: 5 }).map((_, index) => (
        <Star key={index} size={14} className={index < filled ? 'text-emerald-500' : 'text-slate-300'} fill="currentColor" />
      ))}
    </div>
  );
}

function CandidateRow({ candidate, selected, onSelect }) {
  const meta = metaFor(candidate);

  return (
    <button
      type="button"
      onClick={() => onSelect(candidate.id)}
      className={`focus-ring grid w-full grid-cols-[34px_1.8fr_150px_1fr_140px_46px] items-center gap-5 rounded-xl border bg-white p-5 text-left transition hover:border-primary/40 hover:shadow-card ${
        selected ? 'border-primary shadow-card ring-1 ring-primary/20' : 'border-slate-200'
      }`}
    >
      <span className={`grid h-5 w-5 place-items-center rounded border ${selected ? 'border-primary bg-primary text-white' : 'border-slate-300 bg-white'}`}>
        {selected ? '✓' : ''}
      </span>
      <div className="flex min-w-0 gap-4">
        <Avatar src={candidate.avatar} name={candidate.name} size="lg" className="ring-2" />
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-3">
            <h3 className="truncate text-lg font-black text-ink">{candidate.name}</h3>
            <Badge tone={labelTone(meta.label)}>{meta.label}</Badge>
          </div>
          <p className="mt-2 text-sm font-black text-[#24366f]">{candidate.university.split('(')[0].trim()}</p>
          <p className="mt-2 text-xs font-medium text-muted">{candidate.year} - {candidate.headline.replace('AI Engineer and ', '')}</p>
          <p className="mt-2 flex items-center gap-1 text-xs font-medium text-muted"><MapPin size={13} /> {candidate.location}</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {meta.skills.slice(0, 5).map((skill) => <Badge key={skill}>{skill}</Badge>)}
            <Badge tone="gray">+3 more</Badge>
          </div>
        </div>
      </div>
      <div className="border-l border-slate-200 pl-5">
        <p className="text-xs font-medium text-muted">Overall Fit</p>
        <p className="mt-2 text-2xl font-black text-emerald-600">{meta.fit}%</p>
        <Stars score={meta.fit} />
      </div>
      <div className="border-l border-slate-200 pl-5">
        <p className="text-xs font-medium text-muted">Career Direction</p>
        <p className="mt-3 font-black text-ink">{meta.career}</p>
        <p className="mt-4 text-xs font-medium text-muted">Added to Pool</p>
        <p className="mt-1 text-xs font-black text-[#24366f]">{meta.added}</p>
      </div>
      <div className="flex justify-end gap-3">
        <Button variant="outline" className="rounded-lg px-4 py-2.5 text-xs">View Profile</Button>
        <button className="grid h-10 w-10 place-items-center rounded-lg border border-slate-200 text-primary hover:bg-violetSoft"><MessageSquare size={17} /></button>
        <button className="grid h-10 w-10 place-items-center rounded-lg border border-slate-200 text-primary hover:bg-violetSoft"><Bookmark size={17} /></button>
      </div>
      <MoreVertical size={20} className="text-ink" />
    </button>
  );
}

function Donut() {
  return (
    <div className="relative h-24 w-24 rounded-full bg-[conic-gradient(#5f33e1_0_62%,#22c55e_62%_86%,#e7e9f5_86%_100%)]">
      <div className="absolute inset-5 rounded-full bg-white" />
    </div>
  );
}

function DetailPanel({ candidate, onClose }) {
  const meta = metaFor(candidate);

  return (
    <aside className="sticky top-6 h-fit overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-soft">
      <div className="flex justify-end p-4 pb-0">
        <button className="rounded-lg p-1.5 text-ink hover:bg-slate-50" onClick={onClose} aria-label="Close talent detail">
          <X size={18} />
        </button>
      </div>
      <div className="px-6 pb-5">
        <div className="flex gap-4">
          <Avatar src={candidate.avatar} name={candidate.name} size="lg" />
          <div className="min-w-0 flex-1">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="text-xl font-black text-ink">{candidate.name}</h2>
                <p className="mt-2 text-sm font-semibold text-muted">{candidate.year} - {candidate.university.split('(')[0].trim()}</p>
                <p className="mt-1 text-sm font-semibold text-muted">Computer Science</p>
                <p className="mt-3 flex items-center gap-1 text-xs text-muted"><MapPin size={13} /> {candidate.location}</p>
              </div>
              <Badge tone="green">High Potential</Badge>
            </div>
          </div>
          <div className="text-right">
            <p className="text-xs font-medium text-muted">Overall Fit</p>
            <p className="mt-1 text-3xl font-black text-emerald-600">{meta.fit}%</p>
            <Stars score={meta.fit} />
            <p className="mt-1 text-xs font-bold text-muted">Excellent Fit</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-5 border-y border-slate-200 text-center text-xs font-black text-muted">
        {['Overview', 'Skills & Evidence', 'Career Trajectory', 'Engagement', 'Notes'].map((tab, index) => (
          <button key={tab} className={`py-4 ${index === 0 ? 'border-b-2 border-primary text-primary' : 'hover:bg-slate-50'}`}>{tab}</button>
        ))}
      </div>

      <div className="space-y-6 p-6">
        <section>
          <h3 className="font-black text-ink">About</h3>
          <p className="mt-3 text-sm font-medium leading-7 text-[#24366f]">
            Passionate final year CS student with strong interest in AI application development. Built real-world projects involving LLMs, RAG, and data-driven systems. Actively seeking internship opportunities in AI/ML engineering.
          </p>
        </section>

        <section className="grid grid-cols-2 gap-x-8 gap-y-5 border-t border-slate-100 pt-5 text-sm">
          {[
            ['Availability', 'June 2025'],
            ['Preferred Work Mode', 'Hybrid / On-site'],
            ['Preferred Location', 'Kuala Lumpur / Selangor'],
            ['Expected Role', 'AI Engineer Intern'],
            ['Preferred Industries', 'Technology, AI/ML, Software'],
            ['Career Interest', meta.career],
          ].map(([label, value]) => (
            <div key={label}>
              <p className="font-medium text-muted">{label}</p>
              <p className="mt-2 font-black text-[#24366f]">{value}</p>
            </div>
          ))}
        </section>

        <section>
          <div className="mb-4 flex items-center justify-between">
            <h3 className="font-black text-ink">Match Summary</h3>
            <button className="inline-flex items-center gap-1 text-xs font-black text-primary">View match details <ArrowRight size={13} /></button>
          </div>
          <div className="grid grid-cols-[120px_1fr] items-center gap-5">
            <Donut />
            <div>
              <p className="text-3xl font-black text-emerald-600">{meta.fit}%</p>
              <p className="text-xs font-bold text-muted">Overall Fit</p>
              <div className="mt-4 space-y-3">
                {[
                  ['Skills Match', 88],
                  ['Experience & Projects', 84],
                  ['Trajectory Alignment', 90],
                  ['Culture & Role Fit', 80],
                ].map(([label, value]) => (
                  <div key={label} className="grid grid-cols-[140px_1fr_36px] items-center gap-3 text-xs">
                    <span className="font-medium text-muted">{label}</span>
                    <span className="h-2 rounded-full bg-slate-100"><span className="block h-full rounded-full bg-emerald-500" style={{ width: `${value}%` }} /></span>
                    <span className="text-right font-black text-ink">{value}%</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section>
          <h3 className="font-black text-ink">Top Strengths</h3>
          <div className="mt-3 flex flex-wrap gap-2">
            {['LLM / RAG Project Experience', 'Strong Python Developer', 'API Integration', 'Real-world Project Builder', 'Quick Learner'].map((item) => (
              <Badge key={item}>{item}</Badge>
            ))}
          </div>
        </section>

        <section>
          <div className="mb-3 flex items-center justify-between">
            <h3 className="font-black text-ink">Recent Engagement</h3>
            <button className="inline-flex items-center gap-1 text-xs font-black text-primary">View all <ArrowRight size={13} /></button>
          </div>
          <div className="space-y-3 text-sm">
            {[
              ['Profile viewed', 'John Tan', '25 May 2025'],
              ['Added to AI Engineer Intern pipeline', 'Amanda Lim', '25 May 2025'],
              ['Talent tagged as High Potential', 'Amanda Lim', '24 May 2025'],
            ].map(([event, person, date]) => (
              <div key={event} className="grid grid-cols-[1fr_auto] gap-3">
                <div className="font-black text-ink">{event}<span className="ml-4 font-medium text-muted">{person}</span></div>
                <div className="font-medium text-muted">{date}</div>
              </div>
            ))}
          </div>
        </section>
      </div>

      <div className="space-y-3 border-t border-slate-200 p-6">
        <Button className="w-full justify-center rounded-xl">
          Move to Pipeline
          <ArrowRight size={16} />
        </Button>
        <div className="grid grid-cols-2 gap-3">
          <Button variant="outline" className="rounded-xl px-3 py-3 text-xs"><MessageSquare size={15} /> Send Message</Button>
          <Button variant="outline" className="rounded-xl px-3 py-3 text-xs"><Bookmark size={15} /> Add Note</Button>
        </div>
      </div>
    </aside>
  );
}

export default function TalentPool() {
  const { talent } = useEmployerPortal();
  const [activeTab, setActiveTab] = useState('All Talent');
  const [search, setSearch] = useState('');
  const [selectedId, setSelectedId] = useState('cand-101');

  const poolCandidates = useMemo(() => talent.slice(0, 5), [talent]);
  const filtered = useMemo(() => {
    return poolCandidates.filter((candidate) => {
      const meta = metaFor(candidate);
      const matchesTab =
        activeTab === 'All Talent' ||
        (activeTab === 'High Potential' && meta.label === 'High Potential') ||
        (activeTab === 'Engaged' && meta.label === 'Engaged') ||
        (activeTab === 'Recommended' && meta.label === 'Recommended') ||
        (activeTab === 'Ready to Hire' && meta.fit >= 80);
      const matchesSearch = !search || `${candidate.name} ${candidate.university} ${meta.skills.join(' ')}`.toLowerCase().includes(search.toLowerCase());
      return matchesTab && matchesSearch;
    });
  }, [activeTab, poolCandidates, search]);

  const selectedCandidate = poolCandidates.find((candidate) => candidate.id === selectedId) || poolCandidates[0];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-4xl font-black tracking-[-0.03em] text-ink">Talent Pool</h1>
          <p className="mt-3 text-[15px] font-medium text-[#24366f]">
            Build and manage your pipeline of potential talent for current and future hiring needs.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <label className="flex h-12 w-[320px] items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 text-sm text-muted shadow-sm">
            <Search size={18} />
            <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search candidates..." className="w-full border-0 bg-transparent outline-none" />
          </label>
          <Button variant="outline" className="rounded-xl px-5 py-3"><SlidersHorizontal size={16} /> Filters</Button>
          <button className="focus-ring inline-flex h-12 items-center gap-8 rounded-xl border border-slate-200 bg-white px-5 text-sm font-black text-primary shadow-sm">
            Saved Views <ChevronDown size={16} />
          </button>
          <Button className="rounded-xl px-5 py-3"><Plus size={18} /> Add to Pool <ArrowRight size={16} /></Button>
        </div>
      </div>

      <div className="grid gap-4 xl:grid-cols-5">
        <StatCard label="Total in Pool" value="348" delta="24 new this month" icon={Users} tone="purple" />
        <StatCard label="High Potential" value="92" delta="18% this month" icon={Star} tone="orange" />
        <StatCard label="Engaged" value="76" delta="12% this month" icon={Heart} tone="purple" />
        <StatCard label="Recommended" value="45" delta="9% this month" icon={ThumbsUp} tone="blue" />
        <StatCard label="Ready to Hire" value="12" delta="4% this month" icon={BriefcaseIcon} tone="pink" />
      </div>

      <div className="grid gap-6 2xl:grid-cols-[minmax(820px,1fr)_560px]">
        <div className="min-w-0 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200">
            <div className="flex gap-2">
              {[
                ['All Talent', 348],
                ['High Potential', 92],
                ['Engaged', 76],
                ['Recommended', 45],
                ['Ready to Hire', 12],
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
          </div>

          <div className="grid gap-3 xl:grid-cols-[1fr_180px_220px_190px_auto]">
            <label className="flex h-12 items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 text-sm text-muted shadow-sm">
              <Search size={18} />
              <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search by name, skills, university..." className="w-full border-0 bg-transparent outline-none" />
            </label>
            <button className="focus-ring inline-flex h-12 items-center justify-between rounded-xl border border-slate-200 bg-white px-4 text-sm font-bold text-ink">All Skills <ChevronDown size={15} /></button>
            <button className="focus-ring inline-flex h-12 items-center justify-between rounded-xl border border-slate-200 bg-white px-4 text-sm font-bold text-ink">All Career Interests <ChevronDown size={15} /></button>
            <button className="focus-ring inline-flex h-12 items-center justify-between rounded-xl border border-slate-200 bg-white px-4 text-sm font-bold text-ink">Sort: Recently Added <ChevronDown size={15} /></button>
            <div className="flex gap-2">
              <button className="grid h-12 w-12 place-items-center rounded-xl border border-slate-200 bg-violetSoft text-primary"><List size={18} /></button>
              <button className="grid h-12 w-12 place-items-center rounded-xl border border-slate-200 bg-white text-ink"><Grid2X2 size={18} /></button>
            </div>
          </div>

          <div className="space-y-3">
            {filtered.map((candidate) => (
              <CandidateRow
                key={candidate.id}
                candidate={candidate}
                selected={candidate.id === selectedCandidate.id}
                onSelect={setSelectedId}
              />
            ))}
          </div>

          <div className="flex items-center justify-between pt-3 text-sm font-medium text-muted">
            <span>Showing 1 to {filtered.length} of 348 candidates</span>
            <div className="flex items-center gap-3">
              <button className="grid h-10 w-10 place-items-center rounded-lg border border-slate-200 bg-white text-muted hover:text-primary">‹</button>
              <button className="grid h-10 w-10 place-items-center rounded-lg bg-violetSoft text-sm font-black text-primary">1</button>
              <button className="grid h-10 w-10 place-items-center rounded-lg border border-slate-200 bg-white text-ink">2</button>
              <button className="grid h-10 w-10 place-items-center rounded-lg border border-slate-200 bg-white text-ink">3</button>
              <span className="px-2">...</span>
              <button className="grid h-10 w-10 place-items-center rounded-lg border border-slate-200 bg-white text-ink">70</button>
              <button className="grid h-10 w-10 place-items-center rounded-lg border border-slate-200 bg-white text-muted hover:text-primary">›</button>
            </div>
          </div>
        </div>

        <DetailPanel candidate={selectedCandidate} onClose={() => setSelectedId('cand-101')} />
      </div>
    </div>
  );
}

function BriefcaseIcon(props) {
  return <Bookmark {...props} />;
}
