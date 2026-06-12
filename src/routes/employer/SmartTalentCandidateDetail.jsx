import { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Bookmark,
  Brain,
  BriefcaseBusiness,
  Check,
  ChevronDown,
  ChevronRight,
  Cloud,
  Code2,
  Cpu,
  Database,
  Download,
  Eye,
  Globe,
  GraduationCap,
  Link2,
  Mail,
  MapPin,
  Radar as RadarIcon,
  Send,
  Sparkles,
  Star,
  Target,
  Terminal,
  Trophy,
  UserPlus,
  UserRound,
  UsersRound,
} from 'lucide-react';
import { Link, useNavigate, useOutletContext, useParams } from 'react-router-dom';
import { PolarAngleAxis, PolarGrid, PolarRadiusAxis, Radar, RadarChart, ResponsiveContainer } from 'recharts';
import Avatar from '../../components/Avatar.jsx';
import Badge from '../../components/Badge.jsx';
import Button from '../../components/Button.jsx';
import Card from '../../components/Card.jsx';
import ProgressBar from '../../components/ProgressBar.jsx';
import { useEmployerPortal } from '../../context/EmployerPortalContext.jsx';
import { skills } from '../../data/mockStudent.js';

const evidenceThumbs = [
  'bg-[linear-gradient(135deg,#111827,#1e1b4b_50%,#2563eb)]',
  'bg-[linear-gradient(135deg,#0f172a,#312e81_55%,#0891b2)]',
  'bg-[linear-gradient(135deg,#450a0a,#1e1b4b_48%,#111827)]',
];

const universalSkills = [
  {
    key: 'domain',
    name: 'Domain Knowledge',
    score: 74,
    badge: 'Moderate',
    summary: 'The candidate connects academic foundations with applied AI, dashboard, and business analytics contexts across multiple evidence sources.',
    evidence: [
      { title: 'Smart Agriculture Dashboard (FYP)', impact: 'High', description: 'Applied domain understanding to IoT monitoring, user workflows, and data interpretation.', tags: ['IoT', 'Analytics', 'Domain'] },
      { title: 'MNC AI Analytics Intern', impact: 'Medium', description: 'Translated operational data into dashboard insights and reporting views.', tags: ['Business Analytics', 'Reporting'] },
    ],
    missing: ['More industry-specific case studies', 'Clearer stakeholder requirement notes'],
  },
  {
    key: 'analytical',
    name: 'Analytical Thinking',
    score: 78,
    badge: 'Strong',
    summary: 'Projects show structured problem solving, data interpretation, and the ability to break complex systems into workable parts.',
    evidence: [
      { title: 'Algorithms Analysis', impact: 'High', description: 'Completed algorithm analysis with complexity reasoning and implementation comparisons.', tags: ['Algorithms', 'C++'] },
      { title: 'Power BI Internship Dashboard', impact: 'Medium', description: 'Built reporting views to compare trends, identify patterns, and summarize operational metrics.', tags: ['Power BI', 'Data Analysis'] },
    ],
    missing: ['More experiment comparison tables', 'Quantified project outcomes'],
  },
  {
    key: 'digital',
    name: 'Digital & Tool Skills',
    score: 82,
    badge: 'Strong',
    summary: 'Strong tool fluency across GitHub, Firebase, SQL, Power BI, FastAPI, and modern frontend development.',
    evidence: [
      { title: 'RAG Assistant (GitHub Project)', impact: 'High', description: 'Integrated LLM tooling, vector retrieval, APIs, and a responsive interface.', tags: ['FastAPI', 'RAG', 'GitHub'] },
      { title: 'Smart Agriculture Dashboard (FYP)', impact: 'High', description: 'Used Firebase, React, charts, and real-time data flows to build a practical dashboard.', tags: ['React', 'Firebase'] },
    ],
    missing: ['More deployment evidence', 'Automated testing tools'],
  },
  {
    key: 'workEvidence',
    name: 'Project / Work Evidence',
    score: 80,
    badge: 'Strong',
    summary: 'Readiness is supported by visible projects, uploaded work, internship evidence, and public GitHub activity.',
    evidence: [
      { title: 'RAG Assistant (GitHub Project)', impact: 'High', description: 'Public project evidence shows implementation detail, code artifacts, and AI application direction.', tags: ['Project Evidence', 'GitHub'] },
      { title: 'Jabil Internship Dashboard', impact: 'Medium', description: 'Internship work shows workplace exposure and dashboard delivery in an organization.', tags: ['Internship', 'Dashboard'] },
    ],
    missing: ['More project README detail', 'Demo links or screenshots'],
  },
  {
    key: 'collaboration',
    name: 'Communication & Collaboration',
    score: 70,
    badge: 'Moderate',
    summary: 'Hackathon and internship signals show collaboration and presentation ability, with room for stronger leadership documentation.',
    evidence: [
      { title: 'Hackathon - Best Practices Award', impact: 'High', description: 'Collaborated in a team setting and presented AI innovation outcomes to judges.', tags: ['Teamwork', 'Presentation'] },
      { title: 'Internship Collaboration Notes', impact: 'Medium', description: 'Worked with stakeholders on dashboard requirements and reporting needs.', tags: ['Stakeholders', 'Communication'] },
    ],
    missing: ['Peer feedback', 'Leadership examples'],
  },
  {
    key: 'career',
    name: 'Career Readiness',
    score: 76,
    badge: 'Strong',
    summary: 'The profile shows a clear AI application direction and a strong match with internship-level technical roles.',
    evidence: [
      { title: 'Career Direction: AI Application Developer', impact: 'High', description: 'Projects and trajectory align with applied AI, full-stack development, and analytics roles.', tags: ['Career Fit', 'AI Application'] },
      { title: 'Opportunity Match Evidence', impact: 'Medium', description: 'Current evidence supports strong matches for AI engineering internship opportunities.', tags: ['Match Score', 'Internship'] },
    ],
    missing: ['More interview preparation evidence', 'Updated portfolio case studies'],
  },
];

const requirements = [
  ['LLM / RAG Experience', 'Work with LLMs, retrieval, and RAG systems', 'High', 'RAG Assistant (GitHub Project)', 'Built retrieval pipeline with LangChain, Vector DB, and FastAPI', 'Strong', 'High', 5],
  ['API Integration', 'Build and integrate RESTful APIs', 'High', 'FastAPI backend + retrieval pipeline', 'Multiple endpoints, authentication, and integration', 'Strong', 'High', 5],
  ['Python Programming', 'Strong Python development skills', 'High', 'Coursework + 4 projects on GitHub', 'Consistent Python usage across projects', 'Strong', 'High', 5],
  ['Cloud / Deployment', 'Deploy and manage applications', 'Medium', 'Firebase + basic cloud project', 'Real-time database and hosting experience', 'Medium', 'Medium', 2],
  ['Testing / CI-CD', 'Testing, automation, CI/CD practices', 'Medium', 'Limited evidence found', 'No clear CI/CD pipeline or automated testing', 'Needs Review', 'Low', 1],
];

function scoreTone(score) {
  return score >= 80 ? 'text-emerald-600' : score >= 65 ? 'text-blue-600' : 'text-orange-500';
}

function shortRadarName(key, fallback) {
  const names = {
    programming: 'Programming',
    fullstack: 'Full-stack',
    aidata: 'AI / Data',
    cloud: 'Cloud',
    software: 'Software Eng.',
    communication: 'Soft Skills',
    domain: 'Domain',
    analytical: 'Analytical',
    digital: 'Digital Tools',
    workEvidence: 'Evidence',
    collaboration: 'Collaboration',
    career: 'Career Ready',
  };
  return names[key] || fallback;
}

function skillIcon(key) {
  const icons = {
    programming: Code2,
    fullstack: Terminal,
    aidata: Brain,
    cloud: Cloud,
    software: Cpu,
    communication: UserRound,
    domain: GraduationCap,
    analytical: Brain,
    digital: Database,
    workEvidence: BriefcaseBusiness,
    collaboration: UsersRound,
    career: Target,
  };
  return icons[key] || Code2;
}

function ProfileHero({ candidate, job }) {
  return (
    <Card className="rounded-2xl p-0">
      <div className="grid gap-0 lg:grid-cols-[minmax(380px,1.25fr)_minmax(320px,1fr)_minmax(280px,0.82fr)]">
        <div className="flex gap-6 border-b border-slate-100 p-6 lg:border-b-0 lg:border-r">
          <Avatar src={candidate.avatar} name={candidate.name} className="h-24 w-24 ring-4 ring-white" />
          <div className="min-w-0">
            <h1 className="whitespace-nowrap text-3xl font-black tracking-[-0.03em] text-ink">{candidate.name}</h1>
            <p className="mt-2 whitespace-nowrap text-sm font-black text-[#24366f]">{candidate.year} - Computer Science</p>
            <p className="mt-1 text-sm font-bold text-[#24366f]">{candidate.university}</p>
            <div className="mt-4 flex flex-wrap gap-4 text-sm font-medium text-[#405082]">
              <span className="inline-flex items-center gap-1"><MapPin size={15} />{candidate.location}</span>
              <span>{candidate.preference}</span>
              <span>Available June 2026</span>
            </div>
            <div className="mt-6 flex items-center gap-5 text-[#0b1747]">
              <a href="#" aria-label="GitHub">
                <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true">
                  <path fill="#0b102f" d="M12 1.8A10.2 10.2 0 0 0 8.78 21.68c.51.09.7-.22.7-.49v-1.74c-2.85.62-3.45-1.22-3.45-1.22-.47-1.18-1.14-1.5-1.14-1.5-.93-.64.07-.62.07-.62 1.03.07 1.57 1.06 1.57 1.06.91 1.56 2.39 1.11 2.98.85.09-.66.36-1.11.65-1.36-2.28-.26-4.67-1.14-4.67-5.07 0-1.12.4-2.03 1.05-2.75-.11-.26-.46-1.31.1-2.71 0 0 .86-.28 2.8 1.05A9.7 9.7 0 0 1 12 6.84c.87 0 1.73.12 2.55.34 1.94-1.33 2.79-1.05 2.79-1.05.56 1.4.21 2.45.1 2.71.66.72 1.05 1.63 1.05 2.75 0 3.94-2.4 4.81-4.68 5.06.37.32.69.94.69 1.9v2.64c0 .27.19.59.71.49A10.2 10.2 0 0 0 12 1.8Z" />
                </svg>
              </a>
              <a href="#" aria-label="LinkedIn">
                <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true">
                  <rect x="2.5" y="2.5" width="19" height="19" rx="2.5" fill="#0A66C2" />
                  <path fill="#fff" d="M7.18 9.62h2.54v7.84H7.18V9.62Zm1.27-3.9a1.47 1.47 0 1 1 0 2.94 1.47 1.47 0 0 1 0-2.94Zm3.02 3.9h2.43v1.07h.03c.34-.64 1.17-1.32 2.4-1.32 2.57 0 3.05 1.69 3.05 3.9v4.19h-2.54v-3.72c0-.89-.02-2.03-1.24-2.03-1.24 0-1.43.97-1.43 1.97v3.78h-2.54V9.62Z" />
                </svg>
              </a>
              <Link2 size={22} />
            </div>
          </div>
        </div>

        <div className="border-b border-slate-100 p-6 lg:border-b-0 lg:border-r">
          <div className="text-sm font-bold text-muted">Matching Against</div>
          <div className="mt-2 text-lg font-black text-primary">{job?.title || 'AI Application Developer (Intern)'}</div>
          <div className="mt-5 text-sm font-bold text-muted">Matching Strategy</div>
          <div className="mt-2 text-sm font-black text-[#24366f]">
            Current Skill Fit <span className="text-primary">60%</span>
            <span className="px-2 text-muted">-</span>
            Trajectory Fit <span className="text-primary">40%</span>
          </div>
          <div className="mt-6 rounded-xl bg-violetSoft p-4">
            <div className="flex items-center gap-2 text-sm font-black text-primary">
              <Sparkles size={16} />
              Recommended Action
            </div>
            <p className="mt-2 text-sm font-medium text-[#24366f]">High-potential candidate. Strong technical trajectory.</p>
          </div>
        </div>

        <div className="p-6">
          <div className="text-sm font-bold text-muted">Role Match Score</div>
          <div className={`mt-2 text-5xl font-black leading-none ${scoreTone(candidate.matchScore)}`}>{candidate.matchScore}%</div>
          <div className="mt-2 inline-flex rounded-md bg-emerald-50 px-3 py-1 text-sm font-black text-emerald-700">{candidate.matchLabel}</div>
          <div className="mt-4 flex text-emerald-500">{Array.from({ length: 5 }).map((_, index) => <Star key={index} size={18} fill="currentColor" />)}</div>
          <div className="mt-5 space-y-3 text-sm">
            {[
              ['Current Skill Fit', 60, '60%'],
              ['Trajectory Fit', 40, '40%'],
              ['Confidence', 86, 'High'],
            ].map(([label, value, text]) => (
              <div key={label} className="grid grid-cols-[130px_1fr_48px] items-center gap-3">
                <span className="font-medium text-[#24366f]">- {label}</span>
                <ProgressBar value={value} />
                <span className="text-right font-black text-[#24366f]">{text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Card>
  );
}

function RequirementTable() {
  return (
    <Card className="rounded-2xl p-0">
      <div className="px-5 py-4">
        <h2 className="text-lg font-black text-ink">Requirement vs Evidence <span className="ml-2 text-sm font-medium text-[#405082]">How this candidate meets the key requirements for AI Application Developer (Intern).</span></h2>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[980px] text-left">
          <thead className="bg-violetSoft/45 text-xs font-black text-[#405082]">
            <tr>
              {['Role Requirement', 'Importance', 'Candidate Evidence', 'Strength', 'Confidence'].map((heading) => (
                <th key={heading} className="px-5 py-3">{heading}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {requirements.map(([role, desc, importance, evidence, detail, strength, confidence, dots]) => (
              <tr key={role} className="border-b border-slate-100 last:border-b-0">
                <td className="px-5 py-3">
                  <div className="font-black text-ink">{role}</div>
                  <div className="text-xs font-medium text-[#405082]">{desc}</div>
                </td>
                <td className="px-5 py-3"><Badge tone={importance === 'High' ? 'red' : 'orange'}>{importance}</Badge></td>
                <td className="px-5 py-3">
                  <div className="font-black text-[#24366f]">{evidence}</div>
                  <div className="text-xs font-medium text-[#405082]">{detail}</div>
                </td>
                <td className="px-5 py-3"><Badge tone={strength === 'Strong' ? 'green' : strength === 'Medium' ? 'orange' : 'red'}>{strength}</Badge></td>
                <td className="px-5 py-3">
                  <div className="flex items-center gap-3">
                    <span className="w-14 text-sm font-bold text-[#405082]">{confidence}</span>
                    <span className="flex gap-1">
                      {Array.from({ length: 5 }).map((_, index) => (
                        <span key={index} className={`h-1.5 w-3 rounded-full ${index < dots ? (confidence === 'Low' ? 'bg-rose-500' : confidence === 'Medium' ? 'bg-orange-500' : 'bg-emerald-600') : 'bg-slate-200'}`} />
                      ))}
                    </span>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <button className="mx-auto flex items-center gap-2 py-4 text-sm font-black text-primary">
        View full requirement breakdown
        <ArrowRight size={15} />
      </button>
    </Card>
  );
}

function ProfileTabs({ profileView, onChange }) {
  const tabs = [
    ['programme', GraduationCap, 'Programme-Specific Ability'],
    ['universal', Globe, 'Universal Readiness'],
  ];

  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {tabs.map(([key, Icon, label]) => (
        <button
          key={key}
          type="button"
          onClick={() => onChange(key)}
          className={`flex h-12 items-center justify-center gap-2 rounded-lg border text-sm font-black transition ${profileView === key ? 'border-primary/25 bg-violetSoft text-primary shadow-sm' : 'border-slate-200 bg-white text-ink hover:border-primary/30 hover:text-primary'}`}
        >
          <Icon size={16} />
          {label}
        </button>
      ))}
    </div>
  );
}

function AbilityRadar({ activeSkills, selectedKey, setSelectedKey, profileView, setProfileView }) {
  const radarData = activeSkills.map((skill) => ({
    subject: shortRadarName(skill.key, skill.name),
    value: skill.score,
  }));

  function handleProfileViewChange(nextView) {
    setProfileView(nextView);
    setSelectedKey(nextView === 'programme' ? 'fullstack' : universalSkills[0].key);
  }

  return (
    <Card className="rounded-2xl">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h2 className="flex items-center gap-2 text-xl font-black text-ink"><RadarIcon size={18} className="text-primary" />Evidence-backed Readiness Profile</h2>
          <p className="mt-2 text-sm font-medium text-[#405082]">Click any readiness area to view supporting evidence and missing signals.</p>
        </div>
        <button className="flex h-10 items-center gap-2 rounded-lg bg-violetSoft px-4 text-sm font-black text-primary">
          Computer Science
          <ChevronDown size={15} />
        </button>
      </div>
      <div className="mt-5"><ProfileTabs profileView={profileView} onChange={handleProfileViewChange} /></div>

      <div className="relative mt-6 h-[420px] overflow-visible">
        <ResponsiveContainer>
          <RadarChart data={radarData} outerRadius={98} className="overflow-visible" style={{ outline: 'none', overflow: 'visible' }}>
            <PolarGrid stroke="#e3e6f3" />
            <PolarAngleAxis
              dataKey="subject"
              tick={({ payload, x, y, index, textAnchor }) => {
                const skill = activeSkills[index];
                if (!skill) return null;
                const active = selectedKey === skill.key;
                const Icon = skillIcon(skill.key);
                const labelLines = {
                  programming: ['Programming', 'Fundamentals'],
                  fullstack: ['Full-stack', 'Development'],
                  aidata: ['AI / Data'],
                  cloud: ['Cloud & Deployment'],
                  software: ['Software', 'Engineering'],
                  communication: ['Communication &', 'Leadership'],
                  domain: ['Domain', 'Knowledge'],
                  analytical: ['Analytical', 'Thinking'],
                  digital: ['Digital &', 'Tool Skills'],
                  workEvidence: ['Project / Work', 'Evidence'],
                  collaboration: ['Communication &', 'Collaboration'],
                  career: ['Career', 'Readiness'],
                }[skill.key] || [skill.name];

                let labelPositionClass = '';
                let tailClass = '';
                if (index === 0) {
                  labelPositionClass = 'absolute bottom-full mb-3 left-1/2 -translate-x-1/2';
                  tailClass = 'absolute top-full left-1/2 -translate-x-1/2 -mt-1 h-2 w-2 rotate-45 border-b border-r border-primary/40 bg-violetSoft';
                } else if (index === 1 || index === 2) {
                  labelPositionClass = 'absolute left-1/2 ml-6 top-1/2 -translate-y-1/2';
                  tailClass = 'absolute right-full top-1/2 -translate-y-1/2 -mr-1 h-2 w-2 rotate-45 border-b border-l border-primary/40 bg-violetSoft';
                } else if (index === 3) {
                  labelPositionClass = 'absolute top-full mt-3 left-1/2 -translate-x-1/2';
                  tailClass = 'absolute bottom-full left-1/2 -translate-x-1/2 -mb-1 h-2 w-2 rotate-45 border-l border-t border-primary/40 bg-violetSoft';
                } else {
                  labelPositionClass = 'absolute right-full mr-3 top-1/2 -translate-y-1/2';
                  tailClass = 'absolute left-full top-1/2 -translate-y-1/2 -ml-1 h-2 w-2 rotate-45 border-r border-t border-primary/40 bg-violetSoft';
                }

                return (
                  <foreignObject x={x - 125} y={y - 92} width={250} height={184} className="overflow-visible">
                    <div className="relative h-full w-full overflow-visible pointer-events-none">
                      <div className="absolute left-[125px] top-[92px] flex h-8 w-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center pointer-events-auto">
                        <button
                          type="button"
                          onClick={() => setSelectedKey(skill.key)}
                          className={`flex h-7 w-7 items-center justify-center rounded-full border bg-white shadow-sm transition ${active ? 'scale-110 border-primary bg-violetSoft text-primary' : 'border-slate-200 text-slate-400 hover:border-primary hover:text-primary'}`}
                        >
                          <Icon size={13} />
                        </button>
                        <div className={`${labelPositionClass} pointer-events-auto`}>
                          {active ? (
                            <div className="relative">
                              <button type="button" onClick={() => setSelectedKey(skill.key)} className="min-w-[112px] rounded-xl border border-primary/40 bg-violetSoft px-3 py-2 text-center text-primary shadow-sm">
                                {labelLines.map((line) => <div key={line} className="whitespace-nowrap text-xs font-black leading-snug">{line}</div>)}
                                <div className="mt-1 text-sm font-black">{skill.score}%</div>
                              </button>
                              <div className={tailClass} />
                            </div>
                          ) : (
                            <button type="button" onClick={() => setSelectedKey(skill.key)} className="text-center text-[#080a2f] transition hover:text-primary">
                              {labelLines.map((line) => <div key={line} className="whitespace-nowrap text-[11px] font-bold leading-snug">{line}</div>)}
                              <div className="mt-1 text-sm font-black">{skill.score}%</div>
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  </foreignObject>
                );
              }}
            />
            <PolarRadiusAxis angle={90} domain={[0, 100]} tick={{ fill: '#7b86a8', fontSize: 10 }} />
            <Radar dataKey="value" stroke="#5f33e1" fill="#5f33e1" fillOpacity={0.22} strokeWidth={2} dot={{ r: 4, fill: '#5f33e1', stroke: '#fff', strokeWidth: 1.5 }} />
          </RadarChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-3 flex flex-wrap justify-center gap-x-7 gap-y-3 rounded-xl border border-slate-200 bg-white p-3 text-xs font-semibold text-[#405082]">
        <LegendDot color="#5f33e1" label="Strong (75-100%)" />
        <LegendDot color="#2563eb" label="Moderate (50-74%)" ring />
        <LegendDot color="#f97316" label="Developing (25-49%)" ring />
        <LegendDot color="#e11d48" label="Needs Focus (0-24%)" ring />
      </div>
    </Card>
  );
}

function LegendDot({ color, label, ring = false }) {
  return (
    <span className="flex items-center gap-2">
      <span className={`h-3 w-3 rounded-full ${ring ? 'border-2 bg-white' : ''}`} style={{ backgroundColor: ring ? '#fff' : color, borderColor: color }} />
      {label}
    </span>
  );
}

function EvidencePanel({ selected }) {
  return (
    <Card className="rounded-2xl">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h2 className="flex items-center gap-3 text-xl font-black text-ink">
          <span className="h-4 w-4 rounded-full bg-violet-400" />
          Skill Evidence: <span className="text-primary">{selected.name}</span>
        </h2>
        <div className="flex items-center gap-3 text-xl font-black text-primary">
          <span>{selected.score}%</span>
          <span className="text-sm">{selected.badge}</span>
        </div>
      </div>

      <div className="mt-5 rounded-lg bg-violetSoft p-4 text-sm leading-6 text-[#14245a]">
        <b>AI Summary:</b> {selected.summary}
      </div>

      <div className="mt-5 flex items-center justify-between gap-4">
        <h3 className="text-base font-black text-ink">Evidence that supports this skill</h3>
        <span className="flex items-center gap-2 text-sm font-black text-emerald-600">
          <span className="h-2 w-2 rounded-full bg-emerald-600" />
          Confidence: High
        </span>
      </div>

      <div className="mt-4 space-y-4">
        {selected.evidence.map((item, index) => (
          <div key={item.title} className="flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
            <div className={`hidden h-24 w-32 shrink-0 rounded-lg p-3 sm:block ${evidenceThumbs[index % evidenceThumbs.length]}`}>
              <div className="mb-3 h-2 w-20 rounded bg-cyan-400" />
              {Array.from({ length: 5 }).map((_, line) => <div key={line} className="mt-2 h-1.5 rounded bg-white/20" />)}
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-start justify-between gap-4">
                <h4 className="text-lg font-black text-ink">{item.title}</h4>
                <Badge tone={item.impact === 'High' ? 'green' : 'orange'} className="shrink-0">{item.impact}</Badge>
              </div>
              <p className="mt-2 text-sm leading-6 text-[#405082]">{item.description}</p>
              <div className="mt-3 flex flex-wrap gap-2">{item.tags.map((tag) => <Badge key={tag} tone="gray" className="text-xs">{tag}</Badge>)}</div>
            </div>
            <ChevronRight className="text-primary" />
          </div>
        ))}
      </div>

      <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-4">
        <h3 className="flex items-center justify-between text-base font-black text-ink">
          What's missing?
          <AlertTriangle className="text-amber-500" size={18} />
        </h3>
        <ul className="mt-2 space-y-1 text-sm font-medium text-[#405082]">
          {selected.missing.map((item) => <li key={item}>- {item}</li>)}
        </ul>
      </div>
    </Card>
  );
}

function ActionsPanel({ onShortlist, onInvite, onExport }) {
  return (
    <Card className="rounded-2xl">
      <h2 className="text-lg font-black text-ink">Actions</h2>
      <div className="mt-4 space-y-3">
        <Button className="w-full justify-center rounded-lg py-3" onClick={onShortlist}><Bookmark size={16} />Shortlist</Button>
        <Button variant="outline" className="w-full justify-center rounded-lg py-3" onClick={onInvite}><Send size={16} />Invite to Apply</Button>
        <Button variant="outline" className="w-full justify-center rounded-lg py-3"><UserPlus size={16} />Add to Talent Pool</Button>
        <Button variant="outline" className="w-full justify-center rounded-lg py-3">Schedule Interview</Button>
        <Button variant="outline" className="w-full justify-center rounded-lg py-3" onClick={onExport}>More Actions <ChevronDown size={16} /></Button>
      </div>
    </Card>
  );
}

function QuickSummary({ candidate }) {
  return (
    <Card className="rounded-2xl">
      <h2 className="text-lg font-black text-ink">Quick Summary</h2>
      <div className="mt-4 text-sm font-black text-[#24366f]">Top Skills</div>
      <div className="mt-2 flex flex-wrap gap-2">{candidate.tags.slice(0, 5).map((tag) => <Badge key={tag} tone="gray">{tag}</Badge>)}</div>

      <div className="mt-5 text-sm font-black text-[#24366f]">Key Strengths</div>
      <div className="mt-3 space-y-2 text-sm font-medium text-[#405082]">
        {candidate.strengths.slice(0, 4).map((item) => (
          <div key={item} className="flex gap-2"><Check size={16} className="mt-0.5 text-emerald-600" />{item}</div>
        ))}
      </div>

      <div className="mt-5 text-sm font-black text-[#24366f]">Potential Gaps</div>
      <div className="mt-3 space-y-2 text-sm font-medium text-[#405082]">
        {['Cloud deployment depth', 'Testing / CI-CD experience', 'AI model evaluation & monitoring'].map((item) => (
          <div key={item} className="flex gap-2"><AlertTriangle size={15} className="mt-0.5 text-orange-500" />{item}</div>
        ))}
      </div>
    </Card>
  );
}

function GrowthSnapshot() {
  return (
    <Card className="rounded-2xl">
      <h2 className="flex items-center gap-2 text-lg font-black text-ink"><Sparkles size={18} className="text-primary" />Growth Trajectory Snapshot</h2>
      <div className="mt-4 text-sm font-medium text-[#405082]">You are transitioning from:</div>
      <div className="mt-3 flex flex-wrap items-center gap-3">
        <Badge>Full-stack Developer</Badge>
        <ArrowRight size={16} className="text-primary" />
        <Badge>AI Application Developer</Badge>
      </div>
      <div className="mt-6 space-y-4">
        {[
          ['Trajectory Strength', 'Strong', 86],
          ['Direction Clarity', 'High', 90],
          ['AI Confidence', '86%', 86],
        ].map(([label, text, value]) => (
          <div key={label}>
            <div className="flex items-center justify-between text-sm">
              <span className="font-medium text-[#405082]">{label}</span>
              <span className="font-black text-primary">{text}</span>
            </div>
            <ProgressBar value={value} tone="green" />
          </div>
        ))}
      </div>
      <div className="mt-5 rounded-xl bg-violetSoft/65 p-4">
        <div className="text-sm font-black text-ink">Next Focus Areas</div>
        <ul className="mt-2 space-y-1 text-sm font-medium text-[#405082]">
          <li>- Cloud Deployment</li>
          <li>- AI Evaluation & Monitoring</li>
        </ul>
      </div>
    </Card>
  );
}

function InterviewFocus() {
  return (
    <Card className="rounded-2xl">
      <h2 className="text-lg font-black text-ink">AI Interview Focus <span className="ml-2 text-sm font-medium text-[#405082]">Areas to explore in interviews based on gaps and role requirements.</span></h2>
      <div className="mt-5 grid gap-5 lg:grid-cols-[0.7fr_1fr]">
        <div>
          <div className="text-sm font-black text-[#24366f]">Potential Gaps to Validate</div>
          <ul className="mt-3 space-y-2 text-sm font-medium text-[#405082]">
            {['Cloud deployment depth', 'Testing / CI-CD experience', 'AI model evaluation & monitoring'].map((item) => (
              <li key={item} className="flex gap-2"><AlertTriangle size={15} className="text-orange-500" />{item}</li>
            ))}
          </ul>
        </div>
        <div className="border-l border-slate-200 pl-5">
          <div className="text-sm font-black text-[#24366f]">Suggested Interview Questions</div>
          <ol className="mt-3 space-y-2 text-sm font-medium text-[#405082]">
            <li>1. Can you explain how your RAG pipeline retrieves and ranks context?</li>
            <li>2. How would you deploy your AI application for real users?</li>
            <li>3. How do you evaluate whether an LLM response is reliable?</li>
            <li>4. What challenges did you face when integrating LLMs with external data sources?</li>
          </ol>
          <button className="mt-4 inline-flex items-center gap-2 text-sm font-black text-primary">View more questions <ArrowRight size={15} /></button>
        </div>
      </div>
    </Card>
  );
}

export default function SmartTalentCandidateDetail() {
  const navigate = useNavigate();
  const { candidateId } = useParams();
  const { setHeaderConfig, setHeaderMessage } = useOutletContext();
  const { applications, inviteCandidateToApply, shortlistCandidateForJob, smartMatchingJob, talent } = useEmployerPortal();
  const [profileView, setProfileView] = useState('programme');
  const [selectedKey, setSelectedKey] = useState('fullstack');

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
      <Card className="rounded-2xl text-center">
        <div className="text-xl font-black text-ink">Candidate not found</div>
        <Link to="/employer/smart-matching" className="mt-3 inline-flex text-sm font-bold text-primary">Back to Smart Matching</Link>
      </Card>
    );
  }

  const activeSkills = profileView === 'programme' ? skills : universalSkills;
  const selectedSkill = activeSkills.find((skill) => skill.key === selectedKey) || activeSkills[0];

  function handleShortlist() {
    shortlistCandidateForJob(candidate.id, smartMatchingJob.id);
    setHeaderMessage('Candidate moved to Shortlisted.');
  }

  function handleInvite() {
    inviteCandidateToApply(candidate.id, smartMatchingJob.id);
    setHeaderMessage('Candidate added to Applicants with Invited status.');
  }

  function handleExport() {
    setHeaderMessage('Candidate profile export queued.');
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <button type="button" onClick={() => navigate('/employer/smart-matching')} className="inline-flex items-center gap-2 text-sm font-black text-[#405082]">
          <ArrowLeft size={16} />
          Back to Smart Matching
        </button>
        <div className="flex flex-wrap gap-3">
          <Button variant="outline" className="rounded-lg px-5 py-2.5"><Eye size={16} />View as Student</Button>
          <Button className="rounded-lg px-5 py-2.5" onClick={handleExport}><Download size={16} />Export Profile</Button>
        </div>
      </div>

      <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_340px]">
        <div className="min-w-0 space-y-5">
          <ProfileHero candidate={candidate} job={smartMatchingJob} application={application} />
          <RequirementTable />
          <div className="grid gap-5 2xl:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)]">
            <AbilityRadar
              activeSkills={activeSkills}
              selectedKey={selectedSkill.key}
              setSelectedKey={setSelectedKey}
              profileView={profileView}
              setProfileView={setProfileView}
            />
            <EvidencePanel selected={selectedSkill} />
          </div>
          <InterviewFocus />
        </div>

        <aside className="space-y-5 xl:sticky xl:top-24 xl:self-start">
          <ActionsPanel onShortlist={handleShortlist} onInvite={handleInvite} onExport={handleExport} />
          <QuickSummary candidate={candidate} />
          <GrowthSnapshot />
        </aside>
      </div>
    </div>
  );
}
