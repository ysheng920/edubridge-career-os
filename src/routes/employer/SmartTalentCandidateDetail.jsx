import {
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  Bookmark,
  BriefcaseBusiness,
  CalendarDays,
  CheckCircle2,
  CircleDot,
  Link2,
  Download,
  Mail,
  MapPin,
  MoreHorizontal,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useOutletContext, useParams } from 'react-router-dom';
import Avatar from '../../components/Avatar.jsx';
import Badge from '../../components/Badge.jsx';
import Button from '../../components/Button.jsx';
import Card from '../../components/Card.jsx';
import StatusBadge from '../../components/employer/StatusBadge.jsx';
import ProgressBar from '../../components/ProgressBar.jsx';
import { useEmployerPortal } from '../../context/EmployerPortalContext.jsx';

const tabs = ['Overview', 'Evidence', 'Projects', 'Experience', 'Education', 'Skills', 'Achievements', 'Activity'];

function toneClass(tone) {
  return tone === 'orange' ? 'text-orange-500' : tone === 'blue' ? 'text-blue-600' : 'text-emerald-600';
}

function EvidenceIcon({ icon }) {
  if (icon === 'linkedin') return <BadgeCheck size={18} className="text-[#0a66c2]" />;
  if (icon === 'briefcase') return <BriefcaseBusiness size={18} className="text-[#c0791b]" />;
  if (icon === 'file') return <CalendarDays size={18} className="text-rose-500" />;
  return <Link2 size={18} className="text-ink" />;
}

function RadialMatch({ score }) {
  return (
    <div className="relative grid h-36 w-36 place-items-center rounded-full bg-[conic-gradient(#14b86b_0deg, #14b86b_calc(var(--score)*1deg), #e6f6ee_calc(var(--score)*1deg), #e6f6ee_360deg)]" style={{ '--score': score * 3.6 }}>
      <div className="grid h-24 w-24 place-items-center rounded-full bg-white text-center">
        <div className="text-[2rem] font-black leading-none text-ink">{score}%</div>
        <div className="mt-1 text-xs font-medium text-muted">Overall Match</div>
      </div>
    </div>
  );
}

function ReadinessPolygon({ items }) {
  const points = items
    .map(([, value], index) => {
      const angle = (-90 + index * (360 / items.length)) * (Math.PI / 180);
      const radius = (value / 100) * 90;
      const x = 120 + Math.cos(angle) * radius;
      const y = 120 + Math.sin(angle) * radius;
      return `${x},${y}`;
    })
    .join(' ');

  return (
    <svg viewBox="0 0 240 240" className="h-60 w-60">
      {[90, 70, 50, 30].map((radius) => (
        <polygon
          key={radius}
          points={items.map(([,], index) => {
            const angle = (-90 + index * (360 / items.length)) * (Math.PI / 180);
            const x = 120 + Math.cos(angle) * radius;
            const y = 120 + Math.sin(angle) * radius;
            return `${x},${y}`;
          }).join(' ')}
          fill="none"
          stroke="#e6e8f6"
        />
      ))}
      {items.map(([,], index) => {
        const angle = (-90 + index * (360 / items.length)) * (Math.PI / 180);
        const x = 120 + Math.cos(angle) * 90;
        const y = 120 + Math.sin(angle) * 90;
        return <line key={index} x1="120" y1="120" x2={x} y2={y} stroke="#e6e8f6" />;
      })}
      <polygon points={points} fill="rgba(91,53,245,0.18)" stroke="#5b35f5" strokeWidth="2" />
      {items.map(([, value], index) => {
        const angle = (-90 + index * (360 / items.length)) * (Math.PI / 180);
        const radius = (value / 100) * 90;
        const x = 120 + Math.cos(angle) * radius;
        const y = 120 + Math.sin(angle) * radius;
        return <circle key={index} cx={x} cy={y} r="4" fill="#5b35f5" />;
      })}
    </svg>
  );
}

export default function SmartTalentCandidateDetail() {
  const navigate = useNavigate();
  const { candidateId } = useParams();
  const { setHeaderConfig, setHeaderMessage } = useOutletContext();
  const { applications, inviteCandidateToApply, shortlistCandidateForJob, smartMatchingJob, talent } = useEmployerPortal();
  const [activeTab, setActiveTab] = useState('Overview');
  const candidate = useMemo(() => talent.find((item) => item.id === candidateId), [candidateId, talent]);
  const application = useMemo(
    () => applications.find((item) => item.jobId === smartMatchingJob?.id && item.candidate.id === candidateId),
    [applications, candidateId, smartMatchingJob],
  );

  useEffect(() => {
    setHeaderConfig({ actions: null });
    return () => setHeaderConfig(null);
  }, [setHeaderConfig]);

  if (!candidate) {
    return (
      <Card className="rounded-[28px] text-center">
        <div className="text-xl font-black text-ink">Candidate not found</div>
        <Link to="/employer/smart-matching" className="mt-3 inline-flex text-sm font-bold text-primary">Back to Smart Matching</Link>
      </Card>
    );
  }

  function handleShortlist() {
    shortlistCandidateForJob(candidate.id, smartMatchingJob.id);
    setHeaderMessage('Candidate moved to Shortlisted.');
  }

  function handleInvite() {
    inviteCandidateToApply(candidate.id, smartMatchingJob.id);
    setHeaderMessage('Candidate added to Applicants with Invited status.');
  }

  function renderMainContent() {
    if (activeTab === 'Evidence') {
      return (
        <Card className="rounded-[28px]">
          <h2 className="text-2xl font-black tracking-[-0.02em] text-ink">Evidence</h2>
          <div className="mt-5 grid gap-4 xl:grid-cols-2">
            {candidate.evidence.map((item) => (
              <div key={item.title} className="rounded-[22px] border border-slate-200 bg-white p-4">
                <div className="flex items-start gap-3">
                  <div className="grid h-9 w-9 place-items-center rounded-xl bg-slate-50"><EvidenceIcon icon={item.icon} /></div>
                  <div>
                    <div className="font-black text-ink">{item.title}</div>
                    <div className="mt-2 text-sm leading-6 text-muted">{item.description}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      );
    }

    if (activeTab === 'Projects') {
      return (
        <Card className="rounded-[28px]">
          <h2 className="text-2xl font-black tracking-[-0.02em] text-ink">Projects</h2>
          <div className="mt-5 grid gap-4 xl:grid-cols-2">
            {candidate.projects.map((project) => (
              <div key={project.title} className="rounded-[22px] border border-slate-200 bg-white p-4">
                <div className="font-black text-ink">{project.title}</div>
                <div className="mt-2 text-sm leading-6 text-muted">{project.description}</div>
              </div>
            ))}
          </div>
        </Card>
      );
    }

    if (activeTab === 'Experience') {
      return (
        <Card className="rounded-[28px]">
          <h2 className="text-2xl font-black tracking-[-0.02em] text-ink">Experience</h2>
          <div className="mt-5 space-y-4">
            {candidate.experienceTimeline.map((item) => (
              <div key={`${item.company}-${item.role}`} className="rounded-[22px] border border-slate-200 bg-white p-4">
                <div className="font-black text-ink">{item.role}</div>
                <div className="mt-1 text-sm text-muted">{item.company} • {item.timeline}</div>
                <div className="mt-2 text-sm text-muted">{item.summary}</div>
              </div>
            ))}
          </div>
        </Card>
      );
    }

    if (activeTab === 'Education') {
      return (
        <Card className="rounded-[28px]">
          <h2 className="text-2xl font-black tracking-[-0.02em] text-ink">Education</h2>
          <div className="mt-5 space-y-4">
            {candidate.education.map((item) => (
              <div key={item.school} className="rounded-[22px] border border-slate-200 bg-white p-4">
                <div className="font-black text-ink">{item.school}</div>
                <div className="mt-1 text-sm text-muted">{item.degree}</div>
                <div className="mt-1 text-sm text-muted">{item.timeline}</div>
              </div>
            ))}
          </div>
        </Card>
      );
    }

    if (activeTab === 'Skills') {
      return (
        <Card className="rounded-[28px]">
          <h2 className="text-2xl font-black tracking-[-0.02em] text-ink">Skills</h2>
          <div className="mt-5 space-y-4">
            {candidate.skillsOverview.map(([label, value]) => (
              <div key={label}>
                <div className="mb-2 flex items-center justify-between text-sm">
                  <span className="font-medium text-ink">{label}</span>
                  <span className="font-black text-ink">{value}%</span>
                </div>
                <ProgressBar value={value} tone="green" />
              </div>
            ))}
          </div>
        </Card>
      );
    }

    if (activeTab === 'Achievements') {
      return (
        <Card className="rounded-[28px]">
          <h2 className="text-2xl font-black tracking-[-0.02em] text-ink">Achievements</h2>
          <div className="mt-5 grid gap-4">
            {candidate.achievements.map((item) => (
              <div key={item} className="rounded-[22px] border border-slate-200 bg-white p-4 text-sm font-medium text-ink">{item}</div>
            ))}
          </div>
        </Card>
      );
    }

    if (activeTab === 'Activity') {
      return (
        <Card className="rounded-[28px]">
          <h2 className="text-2xl font-black tracking-[-0.02em] text-ink">Activity</h2>
          <div className="mt-5 space-y-4">
            {candidate.activity.map((item) => (
              <div key={item} className="flex gap-3 rounded-[22px] border border-slate-200 bg-white p-4 text-sm text-muted">
                <CircleDot size={16} className="mt-0.5 text-primary" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </Card>
      );
    }

    return (
      <>
        <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_380px]">
          <Card className="rounded-[28px]">
            <h2 className="flex items-center gap-2 text-2xl font-black tracking-[-0.02em] text-ink"><span className="text-primary">✦</span>Candidate Summary</h2>
            <p className="mt-5 text-sm leading-8 text-muted">{candidate.candidateSummary}</p>
            <div className="mt-6 grid gap-4 rounded-[22px] border border-slate-200 bg-white p-4 sm:grid-cols-4">
              <div>
                <div className="text-xs font-bold text-muted">GPA</div>
                <div className="mt-3 text-[1.5rem] font-black text-ink">{candidate.gpa}</div>
              </div>
              <div>
                <div className="text-xs font-bold text-muted">Languages</div>
                <div className="mt-3 text-sm font-bold leading-7 text-ink">{candidate.languages.join(', ')}</div>
              </div>
              <div>
                <div className="text-xs font-bold text-muted">Work Preferences</div>
                <div className="mt-3 text-sm font-bold leading-7 text-ink">{candidate.workPreferences.join(', ')}</div>
              </div>
              <div>
                <div className="text-xs font-bold text-muted">Notice Period</div>
                <div className="mt-3 text-[1.5rem] font-black text-ink">{candidate.noticePeriod}</div>
              </div>
            </div>
          </Card>

          <Card className="rounded-[28px]">
            <h2 className="text-2xl font-black tracking-[-0.02em] text-ink">Readiness Breakdown</h2>
            <div className="mt-4 flex items-center justify-center">
              <ReadinessPolygon items={candidate.readiness} />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {candidate.readiness.map(([label, value]) => (
                <div key={label} className="text-sm">
                  <div className="font-bold text-ink">{label}</div>
                  <div className="mt-1 text-[1.5rem] font-black text-ink">{value}%</div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        <Card className="rounded-[28px]">
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-2xl font-black tracking-[-0.02em] text-ink">Top Evidence Highlights</h2>
            <button type="button" className="inline-flex items-center gap-2 text-sm font-bold text-primary">
              View All Evidence
              <ArrowRight size={15} />
            </button>
          </div>
          <div className="mt-5 grid gap-4 xl:grid-cols-4">
            {candidate.evidence.map((item) => (
              <div key={item.title} className="rounded-[22px] border border-slate-200 bg-white p-4">
                <div className="flex items-start gap-3">
                  <div className="grid h-9 w-9 place-items-center rounded-xl bg-slate-50"><EvidenceIcon icon={item.icon} /></div>
                  <div className="min-w-0">
                    <div className="font-black text-ink">{item.title}</div>
                    <div className="mt-2 text-sm leading-6 text-muted">{item.description}</div>
                  </div>
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  {item.tags.map((tag) => <Badge key={tag} tone="gray">{tag}</Badge>)}
                </div>
                <div className="mt-4 inline-flex rounded-full px-3 py-1 text-xs font-bold text-emerald-700 bg-emerald-50">{item.impact}</div>
                <div className="mt-4 flex items-center justify-between text-xs text-muted">
                  <span>{item.stats[0]}</span>
                  <span>{item.stats[1]}</span>
                  <span>{item.date}</span>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card className="rounded-[28px]">
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-2xl font-black tracking-[-0.02em] text-ink">Projects ({candidate.projects.length})</h2>
            <button type="button" className="inline-flex items-center gap-2 text-sm font-bold text-primary">
              View All Projects
              <ArrowRight size={15} />
            </button>
          </div>
          <div className="mt-5 grid gap-4 xl:grid-cols-4">
            {candidate.projects.map((project) => (
              <div key={project.title} className="rounded-[22px] border border-slate-200 bg-white p-4">
                <div className="h-16 rounded-2xl bg-gradient-to-br from-slate-100 via-violetSoft to-white" />
                <div className="mt-4 font-black text-ink">{project.title}</div>
                <div className="mt-2 text-sm leading-6 text-muted">{project.description}</div>
                <div className="mt-3 flex flex-wrap gap-2">
                  {project.tags.map((tag) => <Badge key={tag} tone="gray">{tag}</Badge>)}
                </div>
                <div className="mt-4 flex items-center justify-between text-xs text-muted">
                  <span>{project.stats[0]}</span>
                  <span>{project.stats[1]}</span>
                  <span>{project.date}</span>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <button type="button" onClick={() => navigate('/employer/smart-matching')} className="inline-flex items-center gap-2 text-sm font-bold text-ink">
          <ArrowLeft size={16} />
          Back to Results
        </button>
        <div className="flex flex-wrap gap-3">
          <Button variant="outline" className="rounded-xl px-5 py-2.5" onClick={handleShortlist}>
            <Bookmark size={16} />
            Add to Shortlist
          </Button>
          <Button className="rounded-xl px-5 py-2.5" onClick={handleInvite}>Invite to Apply</Button>
          <Button variant="outline" className="rounded-xl px-5 py-2.5" onClick={() => setHeaderMessage('Candidate profile export queued.')}>
            <Download size={16} />
            Export Profile
          </Button>
          <button type="button" className="grid h-11 w-11 place-items-center rounded-xl border border-slate-200 bg-white text-muted"><MoreHorizontal size={18} /></button>
        </div>
      </div>

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_340px]">
        <div className="space-y-6">
          <Card className="rounded-[28px] p-0">
            <div className="grid gap-6 p-6 xl:grid-cols-[minmax(0,1.2fr)_140px_220px_170px]">
              <div className="flex gap-5">
                <Avatar src={candidate.avatar} name={candidate.name} size="xl" className="h-24 w-24 ring-2 ring-white" />
                <div className="min-w-0">
                  <div className="flex items-center gap-2 text-[2rem] font-black tracking-[-0.03em] text-ink">
                    {candidate.name}
                    <span className="text-primary">✦</span>
                  </div>
                  <div className="mt-2 text-sm text-muted">{candidate.year} • Computer Science</div>
                  <div className="mt-1 text-sm text-muted">{candidate.university}</div>
                  <div className="mt-4 flex flex-wrap gap-4 text-sm text-muted">
                    <span className="flex items-center gap-1"><MapPin size={14} />{candidate.location}</span>
                    <span>{candidate.preference}</span>
                  </div>
                  <div className="mt-5 flex items-center gap-3">
                    <Link2 size={20} />
                    <BadgeCheck size={20} className="text-[#0a66c2]" />
                    <Mail size={20} className="text-slate-500" />
                    <Button variant="outline" className="rounded-xl px-4 py-2 text-sm">View Contact Info</Button>
                  </div>
                </div>
              </div>

              <div className="rounded-[22px] border border-slate-200 px-4 py-4 text-center">
                <div className="text-sm font-bold text-muted">Match Score</div>
                <div className={`mt-3 text-[3rem] font-black leading-none ${toneClass(candidate.matchTone)}`}>{candidate.matchScore}%</div>
                <div className="mt-3 inline-flex rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700">{candidate.matchLabel}</div>
                <div className="mt-4 text-xs leading-5 text-muted">Excellent alignment with your job requirements</div>
              </div>

              <div className="border-l border-slate-200 pl-5">
                <div className="text-sm font-bold text-muted">Top Skills</div>
                <div className="mt-4 flex flex-wrap gap-2">
                  {candidate.tags.slice(0, 5).map((tag) => <Badge key={tag} tone="gray">{tag}</Badge>)}
                  {candidate.extraTags ? <Badge tone="gray">+{candidate.extraTags} more</Badge> : null}
                </div>
              </div>

              <div className="border-l border-slate-200 pl-5 text-sm">
                <div className="text-sm font-bold text-muted">Availability</div>
                <div className="mt-4 font-bold text-emerald-600">{candidate.availability}</div>
                <div className="mt-5 text-xs font-bold text-muted">Preferred Work Type</div>
                <div className="mt-2 font-bold text-ink">{candidate.preferredWorkType}</div>
                {application ? <div className="mt-5"><StatusBadge status={application.stage} /></div> : null}
              </div>
            </div>

            <div className="border-t border-slate-200 px-4">
              <div className="flex overflow-x-auto custom-scroll">
                {tabs.map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setActiveTab(tab)}
                    className={`shrink-0 border-b-2 px-5 py-4 text-sm font-bold ${activeTab === tab ? 'border-primary text-primary' : 'border-transparent text-muted hover:text-primary'}`}
                  >
                    {tab}
                    {tab === 'Evidence' ? <span className="ml-2 rounded-full bg-violetSoft px-2 py-0.5 text-xs text-primary">{candidate.evidence.length}</span> : null}
                    {tab === 'Projects' ? <span className="ml-2 rounded-full bg-violetSoft px-2 py-0.5 text-xs text-primary">{candidate.projects.length}</span> : null}
                    {tab === 'Experience' ? <span className="ml-2 rounded-full bg-violetSoft px-2 py-0.5 text-xs text-primary">{candidate.experienceTimeline.length}</span> : null}
                    {tab === 'Achievements' ? <span className="ml-2 rounded-full bg-violetSoft px-2 py-0.5 text-xs text-primary">{candidate.achievements.length}</span> : null}
                  </button>
                ))}
              </div>
            </div>
          </Card>

          {renderMainContent()}
        </div>

        <div className="space-y-5 xl:sticky xl:top-28 xl:self-start">
          <Card className="rounded-[28px]">
            <h2 className="text-2xl font-black tracking-[-0.02em] text-ink">Match Summary</h2>
            <div className="mt-5 flex items-center gap-5">
              <RadialMatch score={candidate.matchScore} />
              <div className="space-y-3 text-sm">
                {candidate.matchSummary.map(([label, value]) => (
                  <div key={label} className="flex items-center justify-between gap-6">
                    <span className="flex items-center gap-2 text-muted"><CircleDot size={14} className="text-primary" />{label}</span>
                    <span className="font-black text-ink">{value}%</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="mt-6 rounded-[22px] border border-emerald-200 bg-emerald-50 px-4 py-4 text-sm text-emerald-700">
              <div><span className="font-black">Great match!</span> {candidate.name.split(' ')[0]} meets 15 out of 16 must-have requirements for this role.</div>
              <button type="button" className="mt-4 inline-flex items-center gap-2 font-bold text-primary">View Match Details <ArrowRight size={14} /></button>
            </div>
          </Card>

          <Card className="rounded-[28px]">
            <h2 className="text-2xl font-black tracking-[-0.02em] text-ink">Key Strengths</h2>
            <div className="mt-5 space-y-4">
              {candidate.strengths.map((item) => (
                <div key={item} className="flex gap-3 text-sm text-muted">
                  <CheckCircle2 size={18} className="mt-0.5 text-emerald-500" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </Card>

          <Card className="rounded-[28px]">
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-2xl font-black tracking-[-0.02em] text-ink">Skills Overview</h2>
              <button type="button" className="inline-flex items-center gap-2 text-sm font-bold text-primary">View All Skills <ArrowRight size={14} /></button>
            </div>
            <div className="mt-5 space-y-4">
              {candidate.skillsOverview.map(([label, value]) => (
                <div key={label}>
                  <div className="mb-2 flex items-center justify-between text-sm">
                    <span className="font-medium text-ink">{label}</span>
                    <span className="font-black text-ink">{value}%</span>
                  </div>
                  <ProgressBar value={value} tone="green" />
                </div>
              ))}
            </div>
          </Card>

          <Card className="rounded-[28px]">
            <h2 className="text-2xl font-black tracking-[-0.02em] text-ink">Education</h2>
            <div className="mt-5 space-y-4">
              {candidate.education.map((item) => (
                <div key={item.school} className="flex gap-4">
                  <div className="grid h-14 w-14 place-items-center rounded-2xl bg-violetSoft text-primary font-black">UTAR</div>
                  <div>
                    <div className="font-black text-ink">{item.school}</div>
                    <div className="mt-1 text-sm text-muted">{item.degree}</div>
                    <div className="mt-1 text-sm text-muted">{item.timeline}</div>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          <div className="px-1 text-sm text-muted">Last updated: 29 May 2026</div>
        </div>
      </div>
    </div>
  );
}
