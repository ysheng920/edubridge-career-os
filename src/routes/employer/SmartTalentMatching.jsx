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
import StatusBadge from '../../components/employer/StatusBadge.jsx';
import { useEmployerPortal } from '../../context/EmployerPortalContext.jsx';

const tabs = ['Overview', 'Skills & Evidence', 'Projects', 'Experience', 'Education'];
const perPage = 4;

function toneClass(tone) {
  return tone === 'orange' ? 'text-orange-500' : tone === 'blue' ? 'text-blue-600' : 'text-emerald-600';
}

function MatchPill({ candidate }) {
  return (
    <div className={`inline-flex rounded-full px-2.5 py-1 text-xs font-bold ${
      candidate.matchTone === 'orange'
        ? 'bg-orange-50 text-orange-600'
        : candidate.matchTone === 'blue'
          ? 'bg-blue-50 text-blue-700'
          : 'bg-emerald-50 text-emerald-700'
    }`}>
      {candidate.matchLabel}
    </div>
  );
}

function ContactIcons() {
  return (
    <div className="flex items-center gap-3 text-ink">
      <CodeIcon />
      <BadgeCheck size={17} className="text-[#0a66c2]" />
      <Mail size={17} />
    </div>
  );
}

function CodeIcon() {
  return <Link2 size={17} />;
}

export default function SmartTalentMatching() {
  const navigate = useNavigate();
  const { setHeaderConfig, setHeaderMessage } = useOutletContext();
  const {
    applications,
    inviteCandidateToApply,
    shortlistCandidateForJob,
    smartMatchingJob,
    smartMatchingSummary,
    talent,
  } = useEmployerPortal();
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
            Save Search
          </Button>
          <Button variant="outline" className="rounded-xl px-4 py-2.5" onClick={() => setHeaderMessage('Match results export queued.')}>
            Export Results
          </Button>
        </div>
      ),
    });

    return () => setHeaderConfig(null);
  }, [setHeaderConfig, setHeaderMessage]);

  const rankedCandidates = useMemo(() => {
    const results = talent.filter((candidate) => {
      if (!search) {
        return true;
      }

      return `${candidate.name} ${candidate.university} ${candidate.summary} ${candidate.tags.join(' ')}`
        .toLowerCase()
        .includes(search.toLowerCase());
    });

    const sorted = [...results];
    if (sortBy === 'Best Match') {
      sorted.sort((a, b) => b.matchScore - a.matchScore);
    } else if (sortBy === 'Newest') {
      sorted.sort((a, b) => b.id.localeCompare(a.id));
    } else {
      sorted.sort((a, b) => b.readiness[0][1] - a.readiness[0][1]);
    }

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
    if (!selected && rankedCandidates[0]) {
      setSelectedId(rankedCandidates[0].id);
    }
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

  function renderPreviewContent() {
    if (!selected) {
      return null;
    }

    if (tab === 'Skills & Evidence') {
      return (
        <>
          <section>
            <h3 className="text-lg font-black text-ink">Top Matching Skills</h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {selected.tags.map((tag) => <Badge key={tag} tone="green">{tag}</Badge>)}
              {selected.extraTags ? <Badge tone="gray">+{selected.extraTags}</Badge> : null}
            </div>
          </section>
          <section>
            <h3 className="text-lg font-black text-ink">Evidence Highlights</h3>
            <div className="mt-4 space-y-4">
              {selected.evidence.slice(0, 3).map((item) => (
                <div key={item.title} className="flex items-start justify-between gap-3 text-sm">
                  <div>
                    <div className="font-bold text-ink">{item.title}</div>
                    <div className="mt-1 text-muted">{item.tags.join(', ')}</div>
                  </div>
                  <Badge tone={item.impact === 'High Impact' ? 'green' : 'orange'}>{item.impact}</Badge>
                </div>
              ))}
            </div>
          </section>
        </>
      );
    }

    if (tab === 'Projects') {
      return (
        <section>
          <h3 className="text-lg font-black text-ink">Projects</h3>
          <div className="mt-4 space-y-4">
            {selected.projects.slice(0, 3).map((project) => (
              <div key={project.title} className="rounded-[20px] border border-slate-200 px-4 py-4">
                <div className="font-black text-ink">{project.title}</div>
                <div className="mt-2 text-sm text-muted">{project.description}</div>
              </div>
            ))}
          </div>
        </section>
      );
    }

    if (tab === 'Experience') {
      return (
        <section>
          <h3 className="text-lg font-black text-ink">Experience</h3>
          <div className="mt-4 space-y-4">
            {selected.experienceTimeline.map((item) => (
              <div key={`${item.company}-${item.role}`} className="rounded-[20px] border border-slate-200 px-4 py-4">
                <div className="font-black text-ink">{item.role}</div>
                <div className="mt-1 text-sm text-muted">{item.company} • {item.timeline}</div>
                <div className="mt-2 text-sm text-muted">{item.summary}</div>
              </div>
            ))}
          </div>
        </section>
      );
    }

    if (tab === 'Education') {
      return (
        <section>
          <h3 className="text-lg font-black text-ink">Education</h3>
          <div className="mt-4 space-y-4">
            {selected.education.map((item) => (
              <div key={item.school} className="rounded-[20px] border border-slate-200 px-4 py-4">
                <div className="font-black text-ink">{item.school}</div>
                <div className="mt-1 text-sm text-muted">{item.degree}</div>
                <div className="mt-1 text-sm text-muted">{item.timeline}</div>
              </div>
            ))}
          </div>
        </section>
      );
    }

    return (
      <>
        <section>
          <h3 className="flex items-center gap-2 text-lg font-black text-ink"><Sparkles size={16} className="text-primary" />AI Match Explanation</h3>
          <p className="mt-3 text-sm leading-7 text-muted">{selected.explanation}</p>
        </section>
        <section>
          <h3 className="text-lg font-black text-ink">Top Matching Skills</h3>
          <div className="mt-4 flex flex-wrap gap-2">
            {selected.tags.map((tag) => <Badge key={tag} tone="green">{tag}</Badge>)}
            {selected.extraTags ? <Badge tone="gray">+{selected.extraTags}</Badge> : null}
          </div>
        </section>
        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-[22px] border border-emerald-100 bg-emerald-50 px-4 py-4">
            <h3 className="text-sm font-black text-ink">Key Strengths</h3>
            <div className="mt-4 space-y-3">
              {selected.strengths.map((item) => <div key={item} className="text-xs leading-6 text-muted">{item}</div>)}
            </div>
          </div>
          <div className="rounded-[22px] border border-orange-100 bg-orange-50 px-4 py-4">
            <h3 className="text-sm font-black text-ink">Potential Areas</h3>
            <div className="mt-4 space-y-3">
              {selected.gaps.map((item) => <div key={item} className="text-xs leading-6 text-muted">{item}</div>)}
            </div>
          </div>
        </div>
        <section>
          <h3 className="text-lg font-black text-ink">Evidence Highlights</h3>
          <div className="mt-4 space-y-4">
            {selected.evidence.slice(0, 3).map((item) => (
              <div key={item.title} className="flex items-start justify-between gap-3 text-sm">
                <div>
                  <div className="font-bold text-ink">{item.title}</div>
                  <div className="mt-1 text-muted">{item.tags.join(', ')}</div>
                </div>
                <Badge tone={item.impact === 'High Impact' ? 'green' : 'orange'}>{item.impact}</Badge>
              </div>
            ))}
          </div>
          <button type="button" className="mt-4 text-sm font-bold text-primary">View All Evidence</button>
        </section>
      </>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="flex items-center gap-3 text-[2rem] font-black tracking-[-0.03em] text-ink"><Sparkles className="text-primary" size={24} />Smart Talent Matching</h1>
        <p className="mt-2 text-[15px] text-muted">AI-powered matches based on your job requirements and candidate evidence.</p>
      </div>

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_360px]">
        <div className="space-y-6">
          <Card className="rounded-[28px] p-0">
            <div className="grid gap-0 lg:grid-cols-[360px_minmax(0,1fr)]">
              <div className="border-b border-slate-200 p-6 lg:border-b-0 lg:border-r">
                <div className="flex gap-4">
                  <div className="grid h-16 w-16 place-items-center rounded-2xl bg-violetSoft text-primary"><BriefcaseBusiness size={28} /></div>
                  <div>
                    <h2 className="text-[1.65rem] font-black tracking-[-0.03em] text-ink">{smartMatchingSummary.title}</h2>
                    <p className="mt-2 text-sm text-muted">{smartMatchingSummary.company} • {smartMatchingSummary.type}</p>
                    <p className="mt-1 text-sm text-muted">{smartMatchingSummary.location} • {smartMatchingSummary.mode}</p>
                    <Link to="/employer/jobs" className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-primary">
                      View Job Details
                      <ChevronRight size={14} />
                    </Link>
                  </div>
                </div>
              </div>
              <div className="grid gap-4 p-6 sm:grid-cols-5">
                {[
                  ['Total Candidates', smartMatchingSummary.totalCandidates, '', 'text-ink'],
                  ['Strong Matches', smartMatchingSummary.strongMatches, '22%', 'text-emerald-600'],
                  ['Good Matches', smartMatchingSummary.goodMatches, '52%', 'text-blue-600'],
                  ['Partial Matches', smartMatchingSummary.partialMatches, '20%', 'text-orange-500'],
                  ['Low Matches', smartMatchingSummary.lowMatches, '6%', 'text-rose-500'],
                ].map(([label, value, helper, helperClass]) => (
                  <div key={label}>
                    <div className="text-xs font-bold text-muted">{label}</div>
                    <div className="mt-3 text-[2rem] font-black leading-none text-ink">{value}</div>
                    {helper ? <div className={`mt-3 text-xs font-bold ${helperClass}`}>{helper}</div> : null}
                  </div>
                ))}
              </div>
            </div>
          </Card>

          <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_120px_170px_170px_130px]">
            <label className="flex h-12 items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 text-sm text-muted shadow-sm">
              <Search size={18} />
              <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search by skills, keyword, university..." className="w-full border-0 bg-transparent outline-none" />
            </label>
            <Button variant="outline" className="h-12 rounded-2xl px-4 py-0" onClick={() => setFilterCount((count) => (count === 2 ? 3 : 2))}>
              <SlidersHorizontal size={16} />
              Filters
              <span className="rounded-full bg-violetSoft px-2 py-0.5 text-xs">{filterCount}</span>
            </Button>
            <div className="relative">
              <select value={sortBy} onChange={(event) => setSortBy(event.target.value)} className="focus-ring h-12 w-full appearance-none rounded-2xl border border-slate-200 bg-white px-4 pr-10 text-sm font-bold text-ink shadow-sm">
                {['Best Match', 'Newest', 'Readiness'].map((item) => <option key={item}>{item}</option>)}
              </select>
              <ChevronDown className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            </div>
            <div className="flex h-12 items-center rounded-2xl border border-slate-200 bg-white px-4 text-sm font-bold text-ink shadow-sm">View: {view}</div>
            <div className="flex h-12 rounded-2xl border border-slate-200 bg-white p-1 shadow-sm">
              <button type="button" onClick={() => setView('List')} className={`flex-1 rounded-xl ${view === 'List' ? 'bg-violetSoft text-primary' : 'text-muted hover:text-primary'}`}>
                <svg width="18" height="18" viewBox="0 0 18 18" className="mx-auto"><path d="M4 5h10M4 9h10M4 13h10" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>
              </button>
              <button type="button" onClick={() => setView('Grid')} className={`flex-1 rounded-xl ${view === 'Grid' ? 'bg-violetSoft text-primary' : 'text-muted hover:text-primary'}`}>
                <Grid2X2 size={18} className="mx-auto" />
              </button>
            </div>
          </div>

          <div>
            <h2 className="mb-4 flex items-center gap-2 text-lg font-black text-ink"><Sparkles size={15} className="text-primary" />Matching Candidates ({smartMatchingSummary.totalCandidates})</h2>
            <div className={view === 'Grid' ? 'grid gap-4 md:grid-cols-2' : 'space-y-4'}>
              {pagedCandidates.map((candidate) => {
                const application = applicationByCandidate[candidate.id];

                return (
                  <div
                    key={candidate.id}
                    className={`rounded-[24px] border bg-white p-5 shadow-sm transition ${selectedId === candidate.id ? 'border-primary/35 ring-2 ring-primary/10' : 'border-slate-200'} ${view === 'Grid' ? '' : ''}`}
                  >
                    <div className={`${view === 'Grid' ? 'space-y-4' : 'grid gap-5 xl:grid-cols-[32px_320px_minmax(0,1fr)_140px]'}`}>
                      <button type="button" onClick={() => setSelectedId(candidate.id)} className="flex items-start justify-center pt-3">
                        <span className={`grid h-5 w-5 place-items-center rounded-md border ${selectedId === candidate.id ? 'border-primary bg-primary text-white' : 'border-slate-300 text-transparent'}`}>✓</span>
                      </button>

                      <div className={`${view === 'Grid' ? 'flex gap-4' : 'flex gap-4 border-r border-slate-200 pr-5'}`}>
                        <button type="button" onClick={() => openCandidate(candidate.id)}>
                          <Avatar src={candidate.avatar} name={candidate.name} size="lg" className="h-16 w-16 ring-2 ring-white" />
                        </button>
                        <div className="min-w-0">
                          <button type="button" onClick={() => openCandidate(candidate.id)} className="flex items-center gap-2 text-left text-[1.65rem] font-black tracking-[-0.03em] text-ink">
                            {candidate.name}
                            <span className="text-primary">✦</span>
                          </button>
                          <div className="mt-2 text-sm text-muted">{candidate.year} • {candidate.university}</div>
                          <div className="mt-3 flex flex-wrap gap-4 text-sm text-muted">
                            <span className="flex items-center gap-1"><MapPin size={14} />{candidate.location}</span>
                            <span>{candidate.preference}</span>
                          </div>
                          <div className="mt-4">
                            <div className={`text-[2rem] font-black leading-none ${toneClass(candidate.matchTone)}`}>{candidate.matchScore}%</div>
                            <div className="mt-2"><MatchPill candidate={candidate} /></div>
                          </div>
                        </div>
                      </div>

                      <div className="min-w-0">
                        <div className="flex flex-wrap gap-2">
                          {candidate.tags.map((tag) => <Badge key={tag} tone="gray">{tag}</Badge>)}
                          {candidate.extraTags ? <Badge tone="gray">+{candidate.extraTags}</Badge> : null}
                        </div>
                        <div className="mt-4 text-sm leading-7 text-muted">
                          {candidate.summary}
                          <span className="mx-2">•</span>
                          {candidate.experience}
                        </div>
                        <div className="mt-3 text-sm leading-7 text-muted">
                          {candidate.topEvidenceHighlights.join(' • ')}
                        </div>
                        <div className="mt-4 flex items-center gap-4">
                          <ContactIcons />
                          {application ? <StatusBadge status={application.stage} /> : null}
                        </div>
                      </div>

                      <div className={`${view === 'Grid' ? 'flex items-center justify-between' : 'text-right'}`}>
                        <div>
                          <div className="text-xs font-bold text-muted">Match Score</div>
                          <div className={`mt-2 text-[2.2rem] font-black leading-none ${toneClass(candidate.matchTone)}`}>{candidate.matchScore}%</div>
                        </div>
                        <div className="mt-4 flex flex-wrap justify-end gap-2">
                          <Button variant="outline" className="rounded-xl px-4 py-2.5" onClick={() => openCandidate(candidate.id)}>
                            View Profile
                            <ChevronRight size={16} />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-5 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <button type="button" className="inline-flex h-10 items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 text-sm font-bold text-ink">
                <span className="grid h-4 w-4 place-items-center rounded-sm border border-primary/50 text-[10px] text-primary">✓</span>
                Select All ({smartMatchingSummary.totalCandidates})
              </button>
              <div className="flex items-center gap-2">
                <button type="button" onClick={() => setPage((value) => Math.max(value - 1, 1))} className="grid h-10 w-10 place-items-center rounded-xl border border-slate-200 bg-white text-muted">‹</button>
                {Array.from({ length: pageCount }, (_, index) => index + 1).map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setPage(item)}
                    className={`grid h-10 w-10 place-items-center rounded-xl border text-sm font-bold ${item === page ? 'border-primary bg-primary text-white' : 'border-slate-200 bg-white text-ink'}`}
                  >
                    {item}
                  </button>
                ))}
                <button type="button" onClick={() => setPage((value) => Math.min(value + 1, pageCount))} className="grid h-10 w-10 place-items-center rounded-xl border border-slate-200 bg-white text-muted">›</button>
              </div>
            </div>
          </div>
        </div>

        {selected ? (
          <Card padded={false} className="overflow-hidden rounded-[28px] xl:sticky xl:top-28 xl:h-[calc(100vh-8rem)] xl:self-start">
            <div className="flex items-center justify-end px-6 pt-5">
              <button type="button" className="text-slate-400 hover:text-primary"><X size={18} /></button>
            </div>
            <div className="px-6 pb-5">
              <div className="flex items-start gap-4">
                <Avatar src={selected.avatar} name={selected.name} size="lg" className="h-18 w-18 ring-2 ring-white" />
                <div className="min-w-0 flex-1">
                  <button type="button" onClick={() => openCandidate(selected.id)} className="flex items-center gap-2 text-left text-[1.65rem] font-black tracking-[-0.03em] text-ink">
                    {selected.name}
                    <span className="text-primary">✦</span>
                  </button>
                  <div className="mt-2 text-sm text-muted">{selected.year} {selected.headline}</div>
                  <div className="mt-1 text-sm text-muted">{selected.university}</div>
                </div>
                <div className="text-right">
                  <div className="text-xs font-bold text-muted">Overall Match</div>
                  <div className={`mt-3 text-[3.2rem] font-black leading-none ${toneClass(selected.matchTone)}`}>{selected.matchScore}%</div>
                  <div className="mt-2"><MatchPill candidate={selected} /></div>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap gap-4 text-sm text-muted">
                <span className="flex items-center gap-1"><MapPin size={14} />{selected.location}</span>
                <span>{selected.preference}</span>
                <span>{selected.preferredWorkType}</span>
              </div>
              <div className="mt-4 flex items-center gap-3">
                <ContactIcons />
              </div>
              <div className="mt-5 grid grid-cols-2 gap-3">
                <Button variant="outline" className="rounded-xl px-4 py-3" onClick={() => handleShortlist(selected.id)}>
                  <Bookmark size={16} />
                  Shortlist
                </Button>
                <Button className="rounded-xl px-4 py-3" onClick={() => handleInvite(selected.id)}>Invite to Apply</Button>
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

            <div className="custom-scroll space-y-6 overflow-y-auto px-6 py-6">
              {renderPreviewContent()}
              <section>
                <h3 className="text-lg font-black text-ink">Growth Trajectory</h3>
                <div className="mt-5">
                  <div className="relative h-3 rounded-full bg-slate-100">
                    <div className="absolute left-[12%] top-1/2 h-2 w-2 -translate-y-1/2 rounded-full bg-emerald-500" />
                    <div className="absolute left-[40%] top-1/2 h-2 w-2 -translate-y-1/2 rounded-full bg-emerald-500" />
                    <div className="absolute left-[66%] top-1/2 h-3.5 w-3.5 -translate-y-1/2 rounded-full border-2 border-primary bg-white" />
                    <div className="absolute left-[90%] top-1/2 h-2 w-2 -translate-y-1/2 rounded-full bg-slate-300" />
                    <div className="absolute left-[12%] right-[10%] top-1/2 h-0.5 -translate-y-1/2 bg-primary/30" />
                  </div>
                  <div className="mt-4 grid grid-cols-4 gap-3 text-center text-[11px] font-bold text-muted">
                    <span>Full Stack Developer</span>
                    <span>AI Transition</span>
                    <span className="text-primary">AI Application Builder</span>
                    <span>AI Engineer (Next)</span>
                  </div>
                </div>
              </section>
            </div>
          </Card>
        ) : null}
      </div>
    </div>
  );
}
