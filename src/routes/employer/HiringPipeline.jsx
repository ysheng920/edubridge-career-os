import { useMemo, useRef, useState } from 'react';
import {
  BriefcaseBusiness,
  CalendarDays,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Download,
  FileText,
  Filter,
  Grid3X3,
  List,
  MapPin,
  MessageSquare,
  MoreHorizontal,
  Search,
  Send,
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
  { key: 'Applied', label: 'Applicants', count: 128, tone: 'purple', iconTone: 'bg-violetSoft text-primary border-primary/20' },
  { key: 'Shortlisted', label: 'Shortlisted', count: 28, tone: 'orange', iconTone: 'bg-orange-50 text-orange-600 border-orange-200' },
  { key: 'Interview', label: 'Interviews', count: 12, tone: 'blue', iconTone: 'bg-blue-50 text-blue-600 border-blue-200' },
  { key: 'Offer', label: 'Offers', count: 3, tone: 'green', iconTone: 'bg-emerald-50 text-emerald-700 border-emerald-200' },
  { key: 'Hired', label: 'Hired', count: 1, tone: 'purple', iconTone: 'bg-violetSoft text-primary border-primary/20' },
];

const stageColors = {
  purple: {
    text: 'text-primary',
    bg: 'bg-violetSoft/80',
    border: 'border-primary/20',
    dot: 'bg-primary',
    column: 'bg-violetSoft/35',
  },
  orange: {
    text: 'text-orange-600',
    bg: 'bg-orange-50',
    border: 'border-orange-200',
    dot: 'bg-orange-500',
    column: 'bg-orange-50/55',
  },
  blue: {
    text: 'text-blue-600',
    bg: 'bg-blue-50',
    border: 'border-blue-200',
    dot: 'bg-blue-500',
    column: 'bg-blue-50/55',
  },
  green: {
    text: 'text-emerald-700',
    bg: 'bg-emerald-50',
    border: 'border-emerald-200',
    dot: 'bg-emerald-500',
    column: 'bg-emerald-50/55',
  },
};

const supplementalCards = [
  ['app-s1', 'cand-101', 'Applied', 'Applied 2 days ago', ['Python', 'LLM / RAG', 'FastAPI', '+2'], 96],
  ['app-s2', 'cand-104', 'Applied', 'Applied 3 days ago', ['Python', 'PyTorch', 'AWS', '+1'], 89],
  ['app-s3', 'cand-103', 'Applied', 'Applied 5 days ago', ['Python', 'NLP', 'FastAPI'], 78],
  ['app-s4', 'cand-102', 'Shortlisted', 'Shortlisted 1 day ago', ['Python', 'TensorFlow', 'Docker'], 89],
  ['app-s5', 'cand-106', 'Shortlisted', 'Shortlisted 2 days ago', ['CRM', 'Onboarding', 'Support'], 80],
  ['app-s6', 'cand-103', 'Shortlisted', 'Shortlisted 3 days ago', ['SQL', 'Power BI', 'Excel'], 76],
  ['app-s7', 'cand-103', 'Interview', 'Interview on 6 Jun, 10:30 AM', ['Python', 'NLP', 'FastAPI'], 78],
  ['app-s8', 'cand-102', 'Interview', 'Interview on 8 Jun, 2:00 PM', ['Python', 'FastAPI', 'SQL'], 82],
  ['app-s9', 'cand-101', 'Interview', 'Interview on 10 Jun, 11:00 AM', ['Python', 'LLM / RAG', 'AWS'], 96],
  ['app-s10', 'cand-104', 'Offer', 'Offer sent on 23 May', ['Pending Response'], 86],
  ['app-s11', 'cand-106', 'Offer', 'Offer sent on 22 May', ['Pending Response'], 92],
  ['app-s12', 'cand-102', 'Offer', 'Offer sent on 21 May', ['Pending Response'], 88],
  ['app-s13', 'cand-106', 'Hired', 'Hired on 20 May 2025', ['Joined'], 92],
].map(([id, candidateId, stage, note, tags, score]) => ({ id, candidateId, stage, note, tags, score }));

function toneText(score) {
  if (score >= 85) return 'text-emerald-600';
  if (score >= 78) return 'text-blue-600';
  return 'text-primary';
}

function StatCard({ label, value, icon: Icon, tone, delta }) {
  const colors = stageColors[tone] || stageColors.purple;
  return (
    <div className="flex items-center gap-4 border-r border-slate-100 px-7 py-6 last:border-r-0">
      <span className={`grid h-12 w-12 place-items-center rounded-xl border ${colors.bg} ${colors.border} ${colors.text}`}>
        <Icon size={23} />
      </span>
      <div>
        <div className="text-3xl font-black leading-none text-ink">{value}</div>
        <div className="mt-2 text-sm font-black text-[#405082]">{label}</div>
        <div className="mt-2 text-xs font-bold text-emerald-600">+ {delta} vs last month</div>
      </div>
    </div>
  );
}

function SelectControl({ icon: Icon, children }) {
  return (
    <button className="focus-ring inline-flex h-12 items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 text-sm font-black text-ink shadow-sm hover:border-primary/30">
      {Icon ? (
        <span className="grid h-8 w-8 place-items-center rounded-lg bg-violetSoft text-primary">
          <Icon size={17} />
        </span>
      ) : null}
      <span>{children}</span>
      <ChevronDown size={15} className="text-[#405082]" />
    </button>
  );
}

function StageProgress({ activeStageIndex, onScrollLeft, onScrollRight, onStageSelect }) {
  return (
    <div className="relative rounded-2xl bg-transparent px-10 py-7">
      <button
        type="button"
        onClick={onScrollLeft}
        className="absolute left-0 top-1/2 z-20 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full border border-slate-200 bg-white text-primary shadow-card transition hover:-translate-x-0.5 hover:border-primary"
      >
        <ChevronLeft size={18} />
      </button>
      <button
        type="button"
        onClick={onScrollRight}
        className="absolute right-0 top-1/2 z-20 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full border border-slate-200 bg-white text-primary shadow-card transition hover:translate-x-0.5 hover:border-primary"
      >
        <ChevronRight size={18} />
      </button>
      <div className="relative mx-5 grid grid-cols-5">
        <div className="absolute left-0 right-0 top-4 h-1 rounded-full bg-slate-200" />
        <div className="absolute left-0 top-4 h-1 rounded-full bg-slate-300 transition-all" style={{ width: `${activeStageIndex * 22}%` }} />
        {stages.map((stage, index) => {
          const isActive = activeStageIndex === index;
          return (
            <button
              key={stage.key}
              type="button"
              onClick={() => onStageSelect(index)}
              className="relative z-10 text-center"
            >
              <span className={`mx-auto grid h-9 w-9 place-items-center rounded-full border-4 border-white shadow-card transition ${
                isActive ? 'bg-primary ring-4 ring-primary/15' : 'bg-white ring-1 ring-slate-300 hover:ring-primary/35'
              }`} />
              <div className={`mt-3 text-sm font-black transition ${isActive ? 'text-primary' : 'text-ink hover:text-primary'}`}>{stage.label} ({stage.count})</div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

function CandidateCard({ card, candidate, selected, onSelect }) {
  return (
    <button
      type="button"
      onClick={() => onSelect(candidate)}
      className={`focus-ring w-full rounded-xl border bg-white p-5 text-left shadow-sm transition hover:-translate-y-0.5 hover:border-primary/35 ${
        selected ? 'border-primary ring-2 ring-primary/10' : 'border-slate-200'
      }`}
    >
      <div className="flex items-start gap-4">
        <Avatar src={candidate.avatar} name={candidate.name} size="md" className="h-12 w-12 ring-2 ring-white" />
        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <p className="truncate text-base font-black text-ink">{candidate.name}</p>
              <p className="mt-1 truncate text-xs font-semibold text-[#405082]">{candidate.university.split('(')[0].trim()} &bull; {candidate.year}</p>
            </div>
            <span className={`text-base font-black ${toneText(card.score)}`}>{card.score}%</span>
          </div>
          <p className="mt-4 text-sm font-medium text-[#405082]">{card.note}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {card.tags.slice(0, 4).map((tag) => (
              <span key={tag} className="rounded-md bg-violetSoft px-2.5 py-1.5 text-xs font-black text-primary">
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </button>
  );
}

function PipelineColumn({ stage, cards, talentById, selectedId, onSelect }) {
  const colors = stageColors[stage.tone];
  const visibleCards = cards.slice(0, 3);
  const overflow = stage.key === 'Applied' ? 125 : stage.key === 'Shortlisted' ? 25 : stage.key === 'Interview' ? 9 : stage.key === 'Offer' ? 2 : 1;

  return (
    <section className={`min-h-[640px] w-[320px] shrink-0 rounded-2xl border ${colors.border} ${colors.column} p-4`}>
      <div className="mb-4 flex items-center justify-between px-1 pt-1">
        <h3 className={`text-base font-black ${colors.text}`}>{stage.label} ({stage.count})</h3>
        <MoreHorizontal size={20} className={colors.text} />
      </div>
      <div className="space-y-4">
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
      <button className="mt-6 w-full rounded-xl px-3 py-3 text-sm font-black text-primary hover:bg-white/70">
        + View all {overflow}
      </button>
    </section>
  );
}

function CandidateDetail({ candidate, onClose }) {
  if (!candidate) return null;

  return (
    <aside className="sticky top-6 h-fit overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-soft">
      <div className="flex justify-end px-5 pt-5">
        <button className="rounded-lg p-1.5 text-[#405082] hover:bg-violetSoft" onClick={onClose} aria-label="Close candidate detail">
          <X size={18} />
        </button>
      </div>

      <div className="px-6 pb-6">
        <div className="flex items-start gap-4">
          <Avatar src={candidate.avatar} name={candidate.name} size="lg" className="h-20 w-20 ring-2 ring-white" />
          <div className="min-w-0 flex-1">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="text-xl font-black text-ink">{candidate.name} <span className="text-primary">&#10022;</span></h2>
                <Badge tone="green" className="mt-2">High Potential</Badge>
              </div>
              <div className="text-right">
                <div className="text-xs font-medium text-[#405082]">Overall Match</div>
                <div className="mt-1 text-4xl font-black text-emerald-600">{candidate.matchScore}%</div>
                <div className="mt-1 text-xs font-black text-emerald-600">Excellent Fit</div>
              </div>
            </div>
            <p className="mt-3 text-sm font-black text-primary">AI Engineer Intern</p>
            <p className="mt-1 text-sm font-medium text-[#405082]">UTAR &bull; {candidate.year} &bull; Computer Science</p>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap gap-4 text-sm font-medium text-[#405082]">
          <span className="flex items-center gap-1"><MapPin size={14} />{candidate.location}</span>
          <span>Open to Remote</span>
        </div>
        <div className="mt-5 flex items-center gap-1 text-emerald-500">
          {Array.from({ length: 5 }).map((_, index) => <Star key={index} size={18} fill="currentColor" />)}
        </div>

        <div className="mt-6 grid grid-cols-[1fr_1fr_44px] gap-3">
          <Button className="rounded-xl px-4 py-3">
            <CalendarDays size={16} />
            Move Stage
            <ChevronDown size={15} />
          </Button>
          <Button variant="outline" className="rounded-xl px-4 py-3">
            <MessageSquare size={16} />
            Message
          </Button>
          <Button variant="outline" className="grid place-items-center rounded-xl p-0">
            <MoreHorizontal size={18} />
          </Button>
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
          <h3 className="text-lg font-black text-ink">AI Match Summary</h3>
          <p className="mt-3 text-sm font-medium leading-7 text-[#405082]">
            {candidate.name.split(' ')[0]} has strong experience in AI application development with hands-on projects in LLMs and RAG systems. Their skills and growth trajectory align closely with this role.
          </p>
        </section>

        <section>
          <h3 className="text-lg font-black text-ink">Top Matching Skills</h3>
          <div className="mt-3 flex flex-wrap gap-2">
            {candidate.tags.slice(0, 4).map((tag) => (
              <Badge key={tag}>{tag}</Badge>
            ))}
            <Badge tone="gray">+3 more</Badge>
          </div>
        </section>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-emerald-100 bg-emerald-50 p-4">
            <h3 className="text-sm font-black text-ink">Strengths</h3>
            <div className="mt-4 space-y-3">
              {candidate.strengths.slice(0, 4).map((item) => (
                <p key={item} className="flex gap-2 text-xs font-medium leading-5 text-[#405082]">
                  <Check size={14} className="mt-0.5 shrink-0 text-emerald-600" />
                  {item}
                </p>
              ))}
            </div>
          </div>
          <div className="rounded-xl border border-orange-100 bg-orange-50 p-4">
            <h3 className="text-sm font-black text-ink">Growth Areas</h3>
            <div className="mt-4 space-y-3">
              {candidate.gaps.slice(0, 2).map((item) => (
                <p key={item} className="flex gap-2 text-xs font-medium leading-5 text-[#405082]">
                  <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-orange-500" />
                  {item}
                </p>
              ))}
            </div>
          </div>
        </div>

        <section>
          <h3 className="text-lg font-black text-ink">Quick Actions</h3>
          <div className="mt-3 grid grid-cols-2 gap-3">
            <Button variant="outline" className="rounded-xl px-4 py-3">
              <CalendarDays size={16} />
              Schedule Interview
            </Button>
            <Button variant="outline" className="rounded-xl px-4 py-3">
              <Send size={16} />
              Invite to Apply
            </Button>
          </div>
        </section>
      </div>
    </aside>
  );
}

export default function HiringPipeline() {
  const { applications, talent, dashboardStats } = useEmployerPortal();
  const [search, setSearch] = useState('');
  const [selectedCandidateId, setSelectedCandidateId] = useState('cand-101');
  const [activeStageIndex, setActiveStageIndex] = useState(0);
  const pipelineScrollRef = useRef(null);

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
  const scrollToStage = (index) => {
    const node = pipelineScrollRef.current;
    const nextIndex = Math.max(0, Math.min(index, stages.length - 1));
    setActiveStageIndex(nextIndex);
    if (!node) return;
    const viewportWidth = node.clientWidth || 890;
    const scrollLeft = (nextIndex * 336 + 216) - (viewportWidth / 2);
    node.scrollTo({ left: scrollLeft, behavior: 'smooth' });
  };
  const scrollPipeline = (direction) => {
    scrollToStage(activeStageIndex + direction);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-5">
        <div className="flex flex-wrap gap-3">
          <SelectControl icon={BriefcaseBusiness}>AI Engineer Intern</SelectControl>
          <SelectControl icon={CalendarDays}>1 May - 31 May 2025</SelectControl>
        </div>
        <div className="flex flex-wrap gap-3">
          <Button variant="outline" className="rounded-xl px-5 py-3">
            <Grid3X3 size={16} />
            Pipeline Analytics
          </Button>
          <Button variant="outline" className="rounded-xl px-5 py-3">
            <Download size={16} />
            Export Results
          </Button>
        </div>
      </div>

      <Card padded={false} className="overflow-hidden">
        <div className="grid md:grid-cols-5">
          <StatCard label="Total Candidates" value="128" icon={Users} tone="purple" delta="18%" />
          <StatCard label="Shortlisted" value="28" icon={Star} tone="orange" delta="12%" />
          <StatCard label="Interviews" value="12" icon={CalendarDays} tone="blue" delta="9%" />
          <StatCard label="Offers" value="3" icon={FileText} tone="green" delta="50%" />
          <StatCard label="Hired" value={dashboardStats.hired || 1} icon={ShieldCheck} tone="purple" delta="100%" />
        </div>
      </Card>

      <div className="grid gap-6 2xl:grid-cols-[minmax(0,1fr)_430px]">
        <div className="min-w-0 space-y-5">
          <div className="grid gap-3 xl:grid-cols-[minmax(0,1fr)_120px_130px_110px_150px_190px]">
            <label className="flex h-12 items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 text-sm text-muted shadow-sm">
              <Search size={18} />
              <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search candidates by name, skills, university..." className="w-full border-0 bg-transparent outline-none" />
            </label>
            <SelectControl>70%+</SelectControl>
            <SelectControl>University</SelectControl>
            <SelectControl>Status</SelectControl>
            <button className="focus-ring inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 text-sm font-black text-primary shadow-sm hover:bg-violetSoft">
              <Filter size={16} />
              More Filters
            </button>
            <div className="inline-flex h-12 rounded-xl border border-slate-200 bg-white p-1 shadow-sm">
              <button className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-violetSoft px-4 text-sm font-black text-primary"><Grid3X3 size={16} /> Board View</button>
              <button className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg px-4 text-sm font-black text-[#405082] hover:bg-slate-50"><List size={16} /> Table View</button>
            </div>
          </div>

          <StageProgress
            activeStageIndex={activeStageIndex}
            onScrollLeft={() => scrollPipeline(-1)}
            onScrollRight={() => scrollPipeline(1)}
            onStageSelect={scrollToStage}
          />

          <div className="relative overflow-hidden">
            <div className="pointer-events-none absolute bottom-5 left-0 top-0 z-10 w-32 bg-gradient-to-r from-[#dbdaef] via-[#dbdaef]/85 to-transparent" />
            <div className="pointer-events-none absolute bottom-5 right-0 top-0 z-10 w-32 bg-gradient-to-l from-[#dbdaef] via-[#dbdaef]/85 to-transparent" />
            <div ref={pipelineScrollRef} className="overflow-x-scroll pb-5 custom-scroll pipeline-scroll">
              <div className="flex w-max gap-4 px-14">
                {stages.map((stage) => (
                  <PipelineColumn
                    key={stage.key}
                    stage={stage}
                    cards={allCards.filter((card) => card.stage === stage.key)}
                    talentById={talentById}
                    selectedId={selectedCandidate?.id}
                    onSelect={(candidate) => {
                      setSelectedCandidateId(candidate.id);
                      const stageIndex = stages.findIndex((s) => s.key === stage.key);
                      if (stageIndex !== -1) {
                        scrollToStage(stageIndex);
                      }
                    }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        <CandidateDetail candidate={selectedCandidate} onClose={() => setSelectedCandidateId(null)} />
      </div>
    </div>
  );
}
