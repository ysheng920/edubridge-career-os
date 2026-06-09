import { useMemo, useState } from 'react';
import {
  ArrowRight,
  Bookmark,
  CalendarDays,
  Check,
  ChevronDown,
  Download,
  FileText,
  Filter,
  Grid3X3,
  List,
  MapPin,
  MessageSquare,
  Search,
  ShieldCheck,
  Star,
  Users,
  X,
} from 'lucide-react';
import Avatar from '../../components/Avatar.jsx';
import Badge from '../../components/Badge.jsx';
import Button from '../../components/Button.jsx';
import Card from '../../components/Card.jsx';
import { useEmployerPortal } from '../../context/EmployerPortalContext.jsx';

const stages = [
  { key: 'Applied', label: 'Applicants', count: 128, tone: 'primary', bg: 'bg-white', border: 'border-primary/25' },
  { key: 'Shortlisted', label: 'Shortlisted', count: 28, tone: 'orange', bg: 'bg-orange-50/45', border: 'border-orange-200' },
  { key: 'Interview', label: 'Interviews', count: 12, tone: 'blue', bg: 'bg-blue-50/45', border: 'border-blue-200' },
  { key: 'Offer', label: 'Offers', count: 3, tone: 'green', bg: 'bg-emerald-50/45', border: 'border-emerald-200' },
  { key: 'Hired', label: 'Hired', count: 2, tone: 'primary', bg: 'bg-white', border: 'border-primary/20' },
];

const supplementalCards = [
  ['app-s1', 'cand-104', 'Applied', 'Applied 3 days ago', ['Python', 'PyTorch', 'AWS'], 89],
  ['app-s2', 'cand-103', 'Applied', 'Applied 4 days ago', ['SQL', 'Python', 'Tableau'], 78],
  ['app-s3', 'cand-102', 'Applied', 'Applied 5 days ago', ['Java', 'Spring Boot', 'MySQL'], 72],
  ['app-s4', 'cand-102', 'Shortlisted', 'Shortlisted 1 day ago', ['Python', 'RAG', 'LangChain'], 89],
  ['app-s5', 'cand-106', 'Shortlisted', 'Shortlisted 2 days ago', ['Java', 'Spring Boot', 'AWS'], 84],
  ['app-s6', 'cand-103', 'Shortlisted', 'Shortlisted 3 days ago', ['SQL', 'Python', 'Power BI'], 80],
  ['app-s7', 'cand-104', 'Shortlisted', 'Shortlisted 3 days ago', ['Python', 'LLM', 'FastAPI'], 76],
  ['app-s8', 'cand-102', 'Interview', 'Interview on 27 May, 10:00 AM', ['Round 1'], 82],
  ['app-s9', 'cand-101', 'Interview', 'Interview on 27 May, 2:00 PM', ['Round 1'], 78],
  ['app-s10', 'cand-106', 'Interview', 'Interview on 28 May, 11:00 AM', ['Round 1'], 75],
  ['app-s11', 'cand-104', 'Offer', 'Offer sent on 23 May', ['Pending Response'], 86],
  ['app-s12', 'cand-102', 'Offer', 'Offer sent on 22 May', ['Pending Response'], 82],
  ['app-s13', 'cand-103', 'Offer', 'Offer sent on 21 May', ['Pending Response'], 79],
  ['app-s14', 'cand-102', 'Hired', 'Hired on 15 May 2025', ['Hired'], 88],
  ['app-s15', 'cand-101', 'Hired', 'Hired on 12 May 2025', ['Hired'], 81],
].map(([id, candidateId, stage, note, tags, score]) => ({ id, candidateId, stage, note, tags, score }));

function toneClass(tone) {
  const tones = {
    primary: 'text-primary bg-violetSoft border-primary/20',
    orange: 'text-orange-600 bg-orange-50 border-orange-200',
    blue: 'text-blue-600 bg-blue-50 border-blue-200',
    green: 'text-emerald-700 bg-emerald-50 border-emerald-200',
  };
  return tones[tone] || tones.primary;
}

function MetricCard({ label, value, icon: Icon, tone, delta }) {
  return (
    <Card className="rounded-2xl p-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-black text-ink">{label}</p>
          <p className="mt-4 text-3xl font-black text-ink">{value}</p>
          <p className="mt-3 text-xs font-bold text-emerald-600">↗ {delta} vs last month</p>
        </div>
        <div className={`grid h-12 w-12 place-items-center rounded-xl border ${toneClass(tone)}`}>
          <Icon size={24} />
        </div>
      </div>
    </Card>
  );
}

function FilterButton({ children, icon: Icon }) {
  return (
    <button className="focus-ring inline-flex h-12 items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 text-sm font-bold text-ink hover:border-primary/30 hover:bg-violetSoft">
      {Icon ? <Icon size={16} /> : null}
      {children}
      <ChevronDown size={15} className="text-muted" />
    </button>
  );
}

function CandidateCard({ card, candidate, selected, onSelect }) {
  return (
    <button
      type="button"
      onClick={() => onSelect(candidate)}
      className={`focus-ring w-full rounded-xl border bg-white p-4 text-left shadow-card transition hover:-translate-y-0.5 hover:border-primary/30 ${
        selected ? 'border-primary ring-2 ring-primary/15' : 'border-slate-200'
      }`}
    >
      <div className="flex items-start gap-3">
        <Avatar src={candidate.avatar} name={candidate.name} size="sm" className="ring-2" />
        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-2">
            <div>
              <p className="truncate text-sm font-black text-ink">{candidate.name}</p>
              <p className="mt-1 truncate text-[11px] font-medium text-muted">{candidate.university.split('(')[0].trim()}</p>
            </div>
            <span className={`text-xs font-black ${card.score >= 85 ? 'text-emerald-600' : card.score >= 78 ? 'text-blue-600' : 'text-primary'}`}>
              {card.score}%
            </span>
          </div>
          <p className="mt-4 text-xs font-medium text-muted">{card.note}</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {card.tags.map((tag) => (
              <span key={tag} className="rounded-md bg-violetSoft px-2 py-1 text-[11px] font-black text-primary">
                {tag}
              </span>
            ))}
          </div>
        </div>
        <Bookmark size={16} className="mt-auto text-primary" />
      </div>
    </button>
  );
}

function PipelineColumn({ stage, cards, talentById, selectedId, onSelect }) {
  const visibleCards = cards.slice(0, 4);
  const overflow = stage.key === 'Applied' ? 124 : stage.key === 'Shortlisted' ? 24 : stage.key === 'Interview' ? 9 : 0;

  return (
    <section className={`min-h-[710px] rounded-2xl border ${stage.border} ${stage.bg} p-3`}>
      <div className="mb-4 flex items-center justify-between px-1 pt-1">
        <h3 className={`text-sm font-black ${stage.tone === 'orange' ? 'text-orange-600' : stage.tone === 'blue' ? 'text-blue-600' : stage.tone === 'green' ? 'text-emerald-700' : 'text-ink'}`}>
          {stage.label} ({stage.count})
        </h3>
        <ArrowRight size={16} className={stage.tone === 'orange' ? 'text-orange-500' : stage.tone === 'blue' ? 'text-blue-500' : stage.tone === 'green' ? 'text-emerald-600' : 'text-primary'} />
      </div>
      <div className="space-y-3">
        {visibleCards.map((card) => {
          const candidate = talentById[card.candidateId];
          if (!candidate) return null;
          return (
            <CandidateCard
              key={card.id}
              card={card}
              candidate={candidate}
              selected={selectedId === candidate.id}
              onSelect={onSelect}
            />
          );
        })}
      </div>
      <button className="focus-ring mt-5 w-full rounded-xl px-3 py-2 text-sm font-bold text-primary hover:bg-white/70">
        + {overflow} more candidates
      </button>
    </section>
  );
}

function DetailPanel({ candidate, onClose }) {
  if (!candidate) return null;

  return (
    <aside className="sticky top-6 h-fit rounded-2xl border border-slate-200 bg-white shadow-soft">
      <div className="flex justify-end p-4 pb-0">
        <button className="rounded-lg p-1.5 text-primary hover:bg-violetSoft" onClick={onClose} aria-label="Close candidate detail">
          <X size={18} />
        </button>
      </div>
      <div className="px-6 pb-5">
        <div className="flex gap-4">
          <Avatar src={candidate.avatar} name={candidate.name} size="lg" />
          <div className="min-w-0 flex-1">
            <div className="flex items-start justify-between gap-2">
              <div>
                <h2 className="text-lg font-black text-ink">{candidate.name}</h2>
                <p className="mt-1 text-xs font-semibold text-primary">AI Engineer Intern</p>
              </div>
              <span className="rounded-md bg-emerald-50 px-2 py-1 text-[11px] font-black text-emerald-700">High Potential</span>
            </div>
            <p className="mt-2 text-xs text-muted">UTAR • {candidate.year} • Computer Science</p>
            <p className="mt-3 flex items-center gap-1 text-xs text-muted"><MapPin size={13} /> {candidate.location}</p>
          </div>
        </div>
        <div className="mt-4 flex items-end justify-between">
          <div>
            <p className="text-xs font-bold text-muted">Overall Match</p>
            <div className="mt-1 flex text-emerald-500">{Array.from({ length: 5 }).map((_, index) => <Star key={index} size={14} fill="currentColor" />)}</div>
            <p className="mt-1 text-[11px] font-bold text-muted">Excellent Fit</p>
          </div>
          <p className="text-4xl font-black text-emerald-600">{candidate.matchScore}%</p>
        </div>
      </div>

      <div className="grid grid-cols-5 border-y border-slate-200 text-center text-xs font-black text-muted">
        {['Overview', 'Evidence', 'Timeline', 'Notes', 'Activity'].map((tab, index) => (
          <button key={tab} className={`py-4 ${index === 0 ? 'border-b-2 border-primary text-primary' : 'hover:bg-slate-50'}`}>
            {tab}
          </button>
        ))}
      </div>

      <div className="space-y-6 p-6">
        <section>
          <h3 className="text-sm font-black text-ink">AI Match Summary</h3>
          <p className="mt-3 text-sm leading-7 text-muted">
            {candidate.name.split(' ')[0]} has strong experience in AI application development with hands-on projects in LLMs and RAG systems. Their skills and growth trajectory align closely with the role&apos;s future direction.
          </p>
        </section>

        <section>
          <h3 className="text-sm font-black text-ink">Top Matching Skills</h3>
          <div className="mt-3 flex flex-wrap gap-2">
            {candidate.tags.slice(0, 4).map((tag) => (
              <span key={tag} className="rounded-md bg-violetSoft px-3 py-1.5 text-xs font-black text-primary">{tag}</span>
            ))}
            <span className="rounded-md bg-slate-100 px-3 py-1.5 text-xs font-black text-muted">+3 more</span>
          </div>
        </section>

        <section>
          <h3 className="text-sm font-black text-ink">Strengths</h3>
          <div className="mt-3 space-y-3">
            {candidate.strengths.slice(0, 4).map((item) => (
              <p key={item} className="flex gap-3 text-sm text-ink"><span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-emerald-50 text-emerald-600"><Check size={13} /></span>{item}</p>
            ))}
          </div>
        </section>

        <section>
          <h3 className="text-sm font-black text-ink">Growth Areas</h3>
          <div className="mt-3 space-y-3">
            {candidate.gaps.slice(0, 2).map((item) => (
              <p key={item} className="flex gap-3 text-sm text-ink"><span className="mt-0.5 h-5 w-5 shrink-0 rounded-full bg-orange-100 text-center text-orange-500">-</span>{item}</p>
            ))}
          </div>
        </section>

        <section>
          <h3 className="text-sm font-black text-ink">Career Trajectory</h3>
          <div className="mt-3 flex items-center gap-2 text-[11px] font-black text-primary">
            <span className="rounded-lg bg-slate-100 px-3 py-3 text-ink">Full-stack Developer</span>
            <ArrowRight size={14} />
            <span className="rounded-lg bg-violetSoft px-3 py-3">AI Application Developer</span>
            <ArrowRight size={14} />
            <span className="rounded-lg bg-slate-100 px-3 py-3 text-ink">AI Engineer</span>
          </div>
        </section>
      </div>

      <div className="border-t border-slate-200 p-6">
        <div className="mb-4 flex items-center justify-between text-sm">
          <span className="font-black text-ink">Current Stage</span>
          <Badge>Applicants</Badge>
        </div>
        <Button className="w-full justify-center rounded-xl" onClick={() => alert(`${candidate.name} moved to shortlist in prototype.`)}>
          Move to Shortlist
          <ArrowRight size={16} />
        </Button>
        <div className="mt-3 grid grid-cols-2 gap-3">
          <Button variant="outline" className="rounded-xl px-3 py-3 text-xs"><MessageSquare size={15} /> Send Message</Button>
          <Button variant="outline" className="rounded-xl px-3 py-3 text-xs"><FileText size={15} /> Add Note</Button>
        </div>
        <Button variant="outline" className="mt-3 w-full justify-center rounded-xl px-3 py-3 text-xs">
          More Actions
          <ChevronDown size={15} />
        </Button>
      </div>
    </aside>
  );
}

export default function HiringPipeline() {
  const { applications, talent, dashboardStats } = useEmployerPortal();
  const [search, setSearch] = useState('');
  const [selectedCandidateId, setSelectedCandidateId] = useState('cand-101');

  const talentById = useMemo(() => Object.fromEntries(talent.map((candidate) => [candidate.id, candidate])), [talent]);
  const realCards = useMemo(
    () =>
      applications.map((application) => ({
        id: application.id,
        candidateId: application.candidateId,
        stage: application.stage === 'Invited' ? 'Applied' : application.stage,
        note:
          application.stage === 'Interview'
            ? `Interview on ${application.interviewDate || 'TBD'}`
            : application.stage === 'Hired'
              ? `Hired on ${application.hiredOn || '2026-06-04'}`
              : application.stage === 'Shortlisted'
                ? 'Shortlisted from Talent Search'
                : `Applied ${application.appliedOn}`,
        tags: application.candidate?.tags?.slice(0, 3) || [],
        score: application.matchScore,
      })),
    [applications],
  );

  const allCards = useMemo(() => {
    const existing = new Set(realCards.map((card) => `${card.candidateId}-${card.stage}`));
    return [
      ...realCards,
      ...supplementalCards.filter((card) => {
        const key = `${card.candidateId}-${card.stage}`;
        if (existing.has(key)) return false;
        existing.add(key);
        return true;
      }),
    ].filter((card) => {
      const candidate = talentById[card.candidateId];
      if (!candidate || !search) return true;
      return `${candidate.name} ${candidate.university} ${candidate.tags.join(' ')}`.toLowerCase().includes(search.toLowerCase());
    });
  }, [realCards, search, talentById]);

  const selectedCandidate = talentById[selectedCandidateId] || talentById['cand-101'] || talent[0];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="grid gap-3 sm:grid-cols-2">
          <FilterButton icon={CalendarDays}>AI Engineer Intern</FilterButton>
          <FilterButton icon={CalendarDays}>1 May - 31 May 2025</FilterButton>
        </div>
        <Button variant="outline" className="rounded-xl px-5 py-3">
          Export Report
          <Download size={16} />
        </Button>
      </div>

      <div className="grid gap-4 xl:grid-cols-5">
        <MetricCard label="Total Applicants" value="128" icon={Users} tone="primary" delta="18%" />
        <MetricCard label="Shortlisted" value="28" icon={Star} tone="orange" delta="12%" />
        <MetricCard label="Interviews" value="12" icon={CalendarDays} tone="blue" delta="9%" />
        <MetricCard label="Offers" value="3" icon={FileText} tone="green" delta="50%" />
        <MetricCard label="Hired" value={dashboardStats.hired || 2} icon={ShieldCheck} tone="primary" delta="100%" />
      </div>

      <div className="grid gap-6 2xl:grid-cols-[1fr_430px]">
        <div className="min-w-0 space-y-5">
          <div className="grid gap-3 xl:grid-cols-[1fr_auto_auto_auto_auto]">
            <label className="flex h-12 items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 text-sm text-muted shadow-sm">
              <Search size={18} />
              <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search candidates..." className="w-full border-0 bg-transparent outline-none" />
            </label>
            <FilterButton>Match Score</FilterButton>
            <FilterButton>University</FilterButton>
            <FilterButton>Status</FilterButton>
            <button className="focus-ring inline-flex h-12 items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 text-sm font-bold text-ink hover:bg-violetSoft">
              <Filter size={16} /> More Filters
            </button>
          </div>

          <div className="flex justify-end">
            <div className="inline-flex rounded-xl border border-slate-200 bg-white p-1 shadow-sm">
              <button className="inline-flex items-center gap-2 rounded-lg bg-violetSoft px-5 py-2.5 text-sm font-black text-primary"><Grid3X3 size={16} /> Board View</button>
              <button className="inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-black text-ink hover:bg-slate-50"><List size={16} /> Table View</button>
            </div>
          </div>

          <div className="grid gap-3 xl:grid-cols-5">
            {stages.map((stage) => (
              <PipelineColumn
                key={stage.key}
                stage={stage}
                cards={allCards.filter((card) => card.stage === stage.key)}
                talentById={talentById}
                selectedId={selectedCandidate?.id}
                onSelect={(candidate) => setSelectedCandidateId(candidate.id)}
              />
            ))}
          </div>

          <div className="rounded-xl border border-dashed border-primary/45 bg-white px-5 py-4 text-center text-sm font-bold text-ink">
            <span className="text-primary">+</span> Drag and drop candidates between stages to update status
          </div>
        </div>

        <DetailPanel candidate={selectedCandidate} onClose={() => setSelectedCandidateId(null)} />
      </div>
    </div>
  );
}
