import {
  BadgeCheck,
  Bookmark,
  BriefcaseBusiness,
  ChevronDown,
  ChevronRight,
  Grid2X2,
  Link2,
  Mail,
  MapPin,
  Search,
  SlidersHorizontal,
  Sparkles,
  X,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useOutletContext } from 'react-router-dom';
import Avatar from '../../components/Avatar.jsx';
import Badge from '../../components/Badge.jsx';
import Button from '../../components/Button.jsx';
import Card from '../../components/Card.jsx';
import { useEmployerPortal } from '../../context/EmployerPortalContext.jsx';

const tabs = ['Overview', 'Skills & Evidence', 'Projects', 'Experience', 'Notes'];
const perPage = 3;

function toneClass(tone) {
  if (tone === 'orange') return 'text-orange-500';
  if (tone === 'blue') return 'text-blue-600';
  return 'text-emerald-600';
}

function matchPillClass(tone) {
  if (tone === 'orange') return 'bg-orange-50 text-orange-600';
  if (tone === 'blue') return 'bg-blue-50 text-blue-700';
  return 'bg-emerald-50 text-emerald-700';
}

function MatchPill({ candidate }) {
  return <span className={`inline-flex rounded-md px-2.5 py-1 text-xs font-bold ${matchPillClass(candidate.matchTone)}`}>{candidate.matchLabel}</span>;
}

function ContactIcons() {
  return (
    <div className="flex items-center gap-3 text-[#24366f]">
      <Link2 size={16} />
      <BadgeCheck size={16} className="text-[#0a66c2]" />
      <Mail size={16} />
    </div>
  );
}

function DotStat({ label, value, helper, tone }) {
  const color = tone === 'green' ? 'bg-emerald-500' : tone === 'blue' ? 'bg-blue-500' : tone === 'orange' ? 'bg-orange-500' : 'bg-rose-500';
  return (
    <div className="grid grid-cols-[10px_1fr_auto] items-center gap-3 text-sm">
      <span className={`h-2.5 w-2.5 rounded-full ${color}`} />
      <span className="font-medium text-[#24366f]">{label}</span>
      <span className="font-black text-ink">{value} <span className="font-medium text-muted">({helper})</span></span>
    </div>
  );
}

function RoleMatchCard({ summary }) {
  return (
    <Card className="border-primary/15 bg-gradient-to-r from-white via-violetSoft/35 to-white">
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-[0.9fr_1.05fr_0.75fr]">
        <div className="border-slate-200 xl:border-r xl:pr-7">
          <div className="text-sm font-black text-[#405082]">Select Role</div>
          <button className="mt-3 flex h-16 w-full items-center justify-between rounded-xl border border-primary/40 bg-gradient-to-r from-primary to-[#7c3aed] px-5 text-left text-white shadow-lg shadow-primary/20 transition hover:-translate-y-0.5 hover:shadow-primary/25">
            <span className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-lg bg-white/18 text-white ring-1 ring-white/25">
                <BriefcaseBusiness size={20} />
              </span>
              <span className="font-black text-white">{summary.title}</span>
            </span>
            <ChevronDown size={18} className="text-white/85" />
          </button>
          <p className="mt-4 text-sm font-medium text-[#405082]">{summary.company} &bull; {summary.type} &bull; {summary.location} / Remote</p>
          <Link to="/employer/jobs" className="mt-6 inline-flex items-center gap-2 text-sm font-black text-primary">
            View Role Details
            <ChevronRight size={15} />
          </Link>
        </div>

        <div className="border-slate-200 xl:border-r xl:px-7">
          <h3 className="text-sm font-black text-ink">Role Snapshot</h3>
          <div className="mt-4">
            <div className="text-xs font-bold text-[#405082]">Must-have Skills</div>
            <div className="mt-2 flex flex-wrap gap-2">
              {['Python', 'LLM / RAG', 'FastAPI', 'API Integration'].map((skill) => <Badge key={skill} tone="gray">{skill}</Badge>)}
              <Badge tone="gray">+4</Badge>
            </div>
          </div>
          <div className="mt-5">
            <div className="text-xs font-bold text-[#405082]">Trajectory Target</div>
            <Badge className="mt-2">AI Application Developer</Badge>
          </div>
          <div className="mt-5">
            <div className="text-xs font-bold text-[#405082]">Matching Strategy</div>
            <p className="mt-2 text-sm font-medium text-[#405082]">
              Current Skill Fit <span className="font-black text-primary">60%</span>
              <span className="mx-2">&bull;</span>
              Trajectory Fit <span className="font-black text-primary">40%</span>
            </p>
          </div>
        </div>

        <div>
          <h3 className="text-sm font-black text-ink">Match Overview</h3>
          <p className="mt-2 text-sm font-medium text-[#405082]">Total Candidates</p>
          <div className="mt-1 text-3xl font-black text-ink">{summary.totalCandidates}</div>
          <div className="mt-5 space-y-3">
            <DotStat label="Strong Matches" value={summary.strongMatches} helper="22%" tone="green" />
            <DotStat label="Good Matches" value={summary.goodMatches} helper="52%" tone="blue" />
            <DotStat label="Partial Matches" value={summary.partialMatches} helper="20%" tone="orange" />
            <DotStat label="Low Matches" value={summary.lowMatches} helper="6%" tone="red" />
          </div>
        </div>
      </div>
    </Card>
  );
}

function FiltersBar({ search, setSearch, sortBy, setSortBy, filterCount, setFilterCount, view, setView }) {
  return (
    <div className="grid gap-3 xl:grid-cols-[minmax(0,1fr)_120px_150px_170px_150px_88px]">
      <label className="flex h-12 items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 text-sm text-muted shadow-sm">
        <Search size={18} />
        <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search by skills, keyword, university..." className="w-full border-0 bg-transparent outline-none" />
      </label>
      <Button variant="outline" className="h-12 rounded-xl px-4 py-0" onClick={() => setFilterCount((count) => (count === 2 ? 3 : 2))}>
        <SlidersHorizontal size={16} />
        Filters
        <span className="rounded-full bg-violetSoft px-2 py-0.5 text-xs">{filterCount}</span>
      </Button>
      <SelectBox value="80%+" label="Match" />
      <SelectBox value="Evidence Source" />
      <div className="relative">
        <select value={sortBy} onChange={(event) => setSortBy(event.target.value)} className="h-12 w-full appearance-none rounded-xl border border-slate-200 bg-white px-4 pr-9 text-sm font-black text-ink shadow-sm outline-none">
          {['Best Match', 'Newest', 'Readiness'].map((item) => <option key={item}>{item}</option>)}
        </select>
        <ChevronDown className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400" size={17} />
      </div>
      <div className="flex h-12 rounded-xl border border-slate-200 bg-white p-1 shadow-sm">
        <button type="button" onClick={() => setView('List')} className={`flex-1 rounded-lg ${view === 'List' ? 'bg-violetSoft text-primary' : 'text-muted hover:text-primary'}`}>
          <svg width="18" height="18" viewBox="0 0 18 18" className="mx-auto"><path d="M4 5h10M4 9h10M4 13h10" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>
        </button>
        <button type="button" onClick={() => setView('Grid')} className={`flex-1 rounded-lg ${view === 'Grid' ? 'bg-violetSoft text-primary' : 'text-muted hover:text-primary'}`}>
          <Grid2X2 size={18} className="mx-auto" />
        </button>
      </div>
    </div>
  );
}

function SelectBox({ label, value }) {
  return (
    <button className="flex h-12 items-center justify-between rounded-xl border border-slate-200 bg-white px-4 text-sm font-black text-ink shadow-sm">
      <span>{label ? `${label}: ${value}` : value}</span>
      <ChevronDown size={16} className="text-slate-400" />
    </button>
  );
}

function CandidateCard({ candidate, selected, onSelect, onOpen, onShortlist, application }) {
  return (
    <div
      role="button"
      tabIndex={0}
      onClick={onSelect}
      onKeyDown={(event) => {
        if (event.key === 'Enter' || event.key === ' ') onSelect();
      }}
      className={`focus-ring rounded-xl border bg-white px-4 py-3.5 text-left shadow-sm transition hover:border-primary/45 hover:shadow-card ${selected ? 'border-primary ring-1 ring-primary/25' : 'border-slate-200'}`}
    >
      <div className="grid items-center gap-4 2xl:grid-cols-[310px_minmax(0,1fr)_205px]">
        <div className="grid grid-cols-[64px_minmax(0,1fr)] gap-4 border-r border-slate-200 pr-5">
          <Avatar src={candidate.avatar} name={candidate.name} size="lg" className="h-16 w-16 ring-2 ring-white" />
          <div className="min-w-0">
            <button type="button" onClick={(event) => { event.stopPropagation(); onOpen(); }} className="flex min-w-0 items-center gap-2 text-left text-lg font-black leading-tight text-ink">
              {candidate.name}
              <span className="shrink-0 text-primary">&#10022;</span>
            </button>
            <div className="mt-1 text-sm font-medium leading-5 text-[#405082]">{candidate.year} &bull; {candidate.university}</div>
            <div className="mt-2 flex items-center gap-2 text-sm text-[#405082]"><MapPin size={14} />{candidate.location}</div>
            <div className="mt-1 text-sm text-[#405082]">{candidate.preference}</div>
            <div className="mt-3 flex items-end gap-2">
              <span className={`text-3xl font-black leading-none ${toneClass(candidate.matchTone)}`}>{candidate.matchScore}%</span>
              <span className="translate-y-0.5"><MatchPill candidate={candidate} /></span>
            </div>
          </div>
        </div>

        <div className="min-w-0">
          <div className="text-xs font-black text-[#405082]">Top Skills</div>
          <div className="mt-1.5 flex flex-wrap gap-2">
            {candidate.tags.slice(0, 5).map((tag) => <Badge key={tag} tone="gray">{tag}</Badge>)}
            {candidate.extraTags ? <Badge tone="gray">+{candidate.extraTags}</Badge> : null}
          </div>
          <div className="mt-3 text-xs font-black text-[#405082]">Top Evidence</div>
          <ul className="mt-1.5 list-disc space-y-0.5 pl-5 text-sm font-medium leading-5 text-[#405082]">
            {candidate.topEvidenceHighlights.slice(0, 3).map((item) => <li key={item}>{item}</li>)}
          </ul>
          <div className="mt-2 flex items-center gap-4">
            <ContactIcons />
            {application ? <Badge tone="blue">{application.stage}</Badge> : null}
          </div>
        </div>

        <div className="flex items-end justify-end gap-3 self-end pb-1">
          <Button variant="outline" className="h-10 whitespace-nowrap rounded-lg px-5 py-0" onClick={(event) => { event.stopPropagation(); onOpen(); }}>View Profile</Button>
          <Button className="h-10 rounded-lg px-5 py-0" onClick={(event) => { event.stopPropagation(); onShortlist(); }}>Shortlist</Button>
        </div>
      </div>
    </div>
  );
}
function CandidatePanel({ selected, tab, setTab, onShortlist, onInvite, onOpen }) {
  return (
    <Card padded={false} className="sticky top-28 max-h-[calc(100vh-8rem)] overflow-hidden rounded-2xl">
      <div className="flex items-center justify-end px-6 pt-5">
        <button type="button" className="text-slate-400 hover:text-primary"><X size={18} /></button>
      </div>
      <div className="px-6 pb-5">
        <div className="flex items-start gap-4">
          <Avatar src={selected.avatar} name={selected.name} size="lg" className="h-20 w-20 ring-2 ring-white" />
          <div className="min-w-0 flex-1">
            <button type="button" onClick={onOpen} className="flex items-center gap-2 text-left text-2xl font-black text-ink">
              {selected.name}
              <span className="text-primary">&#10022;</span>
            </button>
            <div className="mt-2 text-sm text-[#405082]">{selected.year} &bull; {selected.university}</div>
            <div className="mt-2 text-sm font-black text-primary">AI Application Developer direction</div>
          </div>
          <div className="text-right">
            <div className={`text-4xl font-black leading-none ${toneClass(selected.matchTone)}`}>{selected.matchScore}%</div>
            <div className="mt-2"><MatchPill candidate={selected} /></div>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap gap-4 text-sm text-[#405082]">
          <span className="flex items-center gap-1"><MapPin size={14} />{selected.location}</span>
          <span>{selected.preference}</span>
        </div>
        <div className="mt-4"><ContactIcons /></div>
        <div className="mt-5 grid grid-cols-2 gap-3">
          <Button variant="outline" className="rounded-xl px-4 py-3" onClick={onShortlist}>
            <Bookmark size={16} />
            Shortlist
          </Button>
          <Button className="rounded-xl px-4 py-3" onClick={onInvite}>Invite to Apply</Button>
        </div>
      </div>

      <div className="border-t border-slate-200 px-4">
        <div className="flex overflow-x-auto custom-scroll">
          {tabs.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setTab(item)}
              className={`shrink-0 border-b-2 px-4 py-4 text-sm font-bold ${tab === item ? 'border-primary text-primary' : 'border-transparent text-muted hover:text-primary'}`}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      <div className="max-h-[calc(100vh-30rem)] space-y-6 overflow-y-auto px-6 py-6 custom-scroll">
        <section>
          <h3 className="flex items-center gap-2 text-lg font-black text-ink"><Sparkles size={16} className="text-primary" />AI Match Explanation</h3>
          <p className="mt-3 text-sm font-medium leading-7 text-[#405082]">{selected.explanation}</p>
        </section>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-emerald-100 bg-emerald-50 p-4">
            <h3 className="text-sm font-black text-ink">Key Strengths</h3>
            <div className="mt-4 space-y-2">
              {selected.strengths.slice(0, 4).map((item) => <div key={item} className="text-xs font-medium leading-5 text-[#405082]">&#10003; {item}</div>)}
            </div>
          </div>
          <div className="rounded-xl border border-orange-100 bg-orange-50 p-4">
            <h3 className="text-sm font-black text-ink">Potential Areas</h3>
            <div className="mt-4 space-y-2">
              {selected.gaps.slice(0, 3).map((item) => <div key={item} className="text-xs font-medium leading-5 text-[#405082]">&#9675; {item}</div>)}
            </div>
          </div>
        </div>

        <section>
          <h3 className="text-lg font-black text-ink">Evidence Used</h3>
          <div className="mt-4 space-y-3">
            {selected.evidence.slice(0, 3).map((item) => (
              <div key={item.title} className="flex items-start justify-between gap-3 text-sm">
                <div className="font-medium text-[#405082]">{item.title}</div>
                <span className="text-xs font-medium text-muted">Source: {item.source || item.impact.replace(' Impact', '')}</span>
              </div>
            ))}
          </div>
          <button type="button" className="mt-4 text-sm font-black text-primary">View all evidence (6)</button>
        </section>

        <section className="border-t border-slate-100 pt-5">
          <h3 className="text-lg font-black text-ink">Recent Activity</h3>
          <div className="mt-4 space-y-3 text-sm font-medium text-[#405082]">
            <div className="flex justify-between"><span>Applied for this role</span><span>2 days ago</span></div>
            <div className="flex justify-between"><span>Profile viewed</span><span>3 days ago</span></div>
            <div className="flex justify-between"><span>Skill match updated</span><span>5 days ago</span></div>
          </div>
        </section>
      </div>
    </Card>
  );
}

export default function SmartTalentMatching() {
  const navigate = useNavigate();
  const { setHeaderConfig, setHeaderMessage } = useOutletContext();
  const { applications, inviteCandidateToApply, shortlistCandidateForJob, smartMatchingJob, smartMatchingSummary, talent } = useEmployerPortal();
  const [selectedId, setSelectedId] = useState('cand-101');
  const [tab, setTab] = useState('Overview');
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState('Best Match');
  const [view, setView] = useState('List');
  const [filterCount, setFilterCount] = useState(2);
  const [page, setPage] = useState(1);

  useEffect(() => {
    setHeaderConfig({
      actions: (
        <div className="flex items-center gap-3">
          <Button variant="outline" className="rounded-xl px-4 py-2.5" onClick={() => setHeaderMessage('Smart Matching search saved.')}>
            <Bookmark size={16} />
            Save Search
          </Button>
          <Button className="rounded-xl px-4 py-2.5" onClick={() => setHeaderMessage('Match results export queued.')}>
            Export Results
          </Button>
        </div>
      ),
    });
    return () => setHeaderConfig(null);
  }, [setHeaderConfig, setHeaderMessage]);

  const rankedCandidates = useMemo(() => {
    const results = talent.filter((candidate) => {
      if (!search) return true;
      return `${candidate.name} ${candidate.university} ${candidate.summary} ${candidate.tags.join(' ')}`.toLowerCase().includes(search.toLowerCase());
    });

    const sorted = [...results];
    if (sortBy === 'Best Match') sorted.sort((a, b) => b.matchScore - a.matchScore);
    else if (sortBy === 'Newest') sorted.sort((a, b) => b.id.localeCompare(a.id));
    else sorted.sort((a, b) => b.readiness[0][1] - a.readiness[0][1]);
    return sorted;
  }, [search, sortBy, talent]);

  const selected = rankedCandidates.find((candidate) => candidate.id === selectedId) || rankedCandidates[0];
  const pagedCandidates = rankedCandidates.slice((page - 1) * perPage, page * perPage);
  const pageCount = Math.max(1, Math.ceil(rankedCandidates.length / perPage));
  const applicationByCandidate = useMemo(
    () => Object.fromEntries(applications.filter((application) => application.jobId === smartMatchingJob?.id).map((application) => [application.candidate.id, application])),
    [applications, smartMatchingJob],
  );

  useEffect(() => {
    if (!selected && rankedCandidates[0]) setSelectedId(rankedCandidates[0].id);
  }, [rankedCandidates, selected]);

  useEffect(() => {
    setPage(1);
  }, [search, sortBy]);

  function openCandidate(candidateId) {
    navigate(`/employer/smart-matching/candidate/${candidateId}`);
  }

  function handleShortlist(candidateId) {
    shortlistCandidateForJob(candidateId, smartMatchingJob.id);
    setHeaderMessage('Candidate moved to Shortlisted.');
  }

  function handleInvite(candidateId) {
    inviteCandidateToApply(candidateId, smartMatchingJob.id);
    setHeaderMessage('Candidate added to Applicants with Invited status.');
  }

  return (
    <div className="space-y-6">
      <RoleMatchCard summary={smartMatchingSummary} />

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_420px]">
        <div className="min-w-0 space-y-6">
        <FiltersBar search={search} setSearch={setSearch} sortBy={sortBy} setSortBy={setSortBy} filterCount={filterCount} setFilterCount={setFilterCount} view={view} setView={setView} />

        <div>
          <h2 className="mb-4 flex items-center gap-2 text-lg font-black text-ink">
            Matching Candidates ({smartMatchingSummary.totalCandidates})
          </h2>
          <div className="space-y-4">
            {pagedCandidates.map((candidate) => (
              <CandidateCard
                key={candidate.id}
                candidate={candidate}
                selected={selected?.id === candidate.id}
                application={applicationByCandidate[candidate.id]}
                onSelect={() => setSelectedId(candidate.id)}
                onOpen={() => openCandidate(candidate.id)}
                onShortlist={() => handleShortlist(candidate.id)}
              />
            ))}
          </div>

          <div className="mt-5 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="text-sm font-medium text-[#405082]">Showing 1 to {pagedCandidates.length} of {rankedCandidates.length} candidates</div>
            <div className="flex items-center gap-2">
              <button type="button" onClick={() => setPage((value) => Math.max(value - 1, 1))} className="grid h-10 w-10 place-items-center rounded-xl border border-slate-200 bg-white text-muted">&lsaquo;</button>
              {Array.from({ length: Math.min(pageCount, 3) }, (_, index) => index + 1).map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setPage(item)}
                  className={`grid h-10 w-10 place-items-center rounded-xl border text-sm font-bold ${item === page ? 'border-primary bg-primary text-white' : 'border-slate-200 bg-white text-ink'}`}
                >
                  {item}
                </button>
              ))}
              <span className="px-2 text-muted">...</span>
              <button type="button" onClick={() => setPage(pageCount)} className="grid h-10 w-10 place-items-center rounded-xl border border-slate-200 bg-white text-ink">{pageCount}</button>
              <button type="button" onClick={() => setPage((value) => Math.min(value + 1, pageCount))} className="grid h-10 w-10 place-items-center rounded-xl border border-slate-200 bg-white text-muted">&rsaquo;</button>
            </div>
          </div>
        </div>
        </div>

        {selected ? (
          <CandidatePanel
            selected={selected}
            tab={tab}
            setTab={setTab}
            onOpen={() => openCandidate(selected.id)}
            onShortlist={() => handleShortlist(selected.id)}
            onInvite={() => handleInvite(selected.id)}
          />
        ) : null}
      </div>
    </div>
  );
}
