import { useEffect, useState } from 'react';
import {
  ChevronDown,
  ChevronRight,
  Cloud,
  Code2,
  Cpu,
  Database,
  FileCode2,
  Globe,
  GraduationCap,
  Info,
  Lightbulb,
  MapPin,
  Brain,
  Radar as RadarIcon,
  ShieldCheck,
  Target,
  Terminal,
  Trophy,
  UserRound,
  UsersRound,
} from 'lucide-react';
import { PolarAngleAxis, PolarGrid, PolarRadiusAxis, Radar, RadarChart, ResponsiveContainer } from 'recharts';
import Avatar from '../../components/Avatar.jsx';
import Badge from '../../components/Badge.jsx';
import Button from '../../components/Button.jsx';
import Card from '../../components/Card.jsx';
import ProgressBar from '../../components/ProgressBar.jsx';
import { skills, student } from '../../data/mockStudent.js';

const profileStats = [
  ['4', 'Projects'],
  ['1', 'Internship'],
  ['3', 'Certifications'],
  ['6', 'Skills Tracked'],
];

const strengths = [
  {
    icon: Code2,
    title: 'Strong Full-stack Development',
    score: 85,
    label: 'Strong',
    text: 'You have solid experience in building full-stack applications with modern frameworks.',
    tone: 'purple',
  },
  {
    icon: UsersRound,
    title: 'AI Project Experience',
    score: 78,
    label: 'Strong',
    text: 'Your RAG Assistant project shows strong understanding of LLMs and real-world AI applications.',
    tone: 'orange',
  },
  {
    icon: UsersRound,
    title: 'Real-world Internship Exposure',
    score: 75,
    label: 'Strong',
    text: 'Internship at Jabil Malaysia gives you industry experience in dashboard development and analytics.',
    tone: 'green',
  },
];

const evidenceThumbs = [
  'bg-[linear-gradient(135deg,#082f49,#1d4ed8_55%,#111827)]',
  'bg-[linear-gradient(135deg,#111827,#1e1b4b_50%,#075985)]',
  'bg-[linear-gradient(135deg,#450a0a,#1e1b4b_50%,#111827)]',
];

export default function AdaptiveReadinessProfile() {
  const [selectedKey, setSelectedKey] = useState('fullstack');
  const [isDesktop, setIsDesktop] = useState(window.innerWidth >= 768);

  useEffect(() => {
    const handleResize = () => setIsDesktop(window.innerWidth >= 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const selected = skills.find((skill) => skill.key === selectedKey);
  const radarData = skills.map((skill) => {
    const shortNames = {
      programming: 'Programming',
      fullstack: 'Full-stack',
      aidata: 'AI / Data',
      cloud: 'Cloud',
      software: 'Software Eng.',
      communication: 'Soft Skills',
    };
    return {
      subject: shortNames[skill.key] || skill.name,
      value: skill.score,
      key: skill.key,
    };
  });

  return (
    <div className="space-y-7">
      <div>
        <CandidateSummary />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-[1fr_1.08fr] gap-7 items-start">
        <RadarPanel radarData={radarData} selectedKey={selectedKey} setSelectedKey={setSelectedKey} isDesktop={isDesktop} />
        <EvidencePanel selected={selected} />
      </div>
    </div>
  );
}

function CandidateSummary() {
  return (
    <Card className="min-h-[330px]">
      <div className="flex items-start justify-between gap-4">
        <h2 className="flex items-center gap-2 text-xl font-black text-ink">
          <UsersRound size={20} className="text-primary" />
          Candidate Summary
        </h2>
        <span className="text-sm font-semibold text-[#24366f]">Last updated: 30 May 2026, 2:30 PM</span>
      </div>

      <div className="mt-7 grid grid-cols-1 lg:grid-cols-[1fr_1.28fr] gap-7">
        <div>
          <div className="flex items-center gap-5">
            <Avatar src={student.avatar} name={student.name} size="xl" />
            <div>
              <h3 className="text-2xl font-black text-ink">{student.name}</h3>
              <p className="mt-1 text-base font-medium text-[#24366f]">Final Year, Computer Science</p>
              <p className="mt-1 text-base font-medium text-[#24366f]">{student.university}</p>
            </div>
          </div>

          <div className="mt-6 flex items-center gap-2 text-base font-semibold text-[#24366f]">
            <MapPin size={18} className="text-primary" />
            Kampar, Perak, Malaysia
          </div>

          <div className="mt-6 flex flex-wrap gap-6 text-base font-black text-primary">
            <span className="flex items-center gap-2"><Code2 size={18} />GitHub</span>
            <span className="flex items-center gap-2"><Globe size={18} />LinkedIn</span>
            <span className="flex items-center gap-2"><FileCode2 size={18} />Portfolio</span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <ReadinessMiniCard />
          <MiniMetric icon={<ShieldCheck size={24} />} label="Profile Confidence" value="Medium-High" helper="85%" />
          <MiniMetric icon={<Database size={24} />} label="Evidence Sources" value="5" helper="Active" />
        </div>
      </div>

      <TopStrengths />
      <AboutProfile />
    </Card>
  );
}

function ReadinessMiniCard() {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="mx-auto grid h-24 w-24 place-items-center rounded-full bg-[conic-gradient(#5f33e1_0_72%,#eee8ff_72%_100%)]">
        <div className="grid h-16 w-16 place-items-center rounded-full bg-white text-center">
          <span className="text-2xl font-black text-ink">72%</span>
        </div>
      </div>
      <div className="mt-3 text-center text-sm font-black text-ink">Overall Readiness</div>
      <div className="mt-2 text-center text-sm font-black text-emerald-600">Good</div>
    </div>
  );
}

function MiniMetric({ icon, label, value, helper }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="text-primary">{icon}</div>
      <div className="mt-5 text-sm font-black text-ink">{value}</div>
      <div className="mt-2 text-xs font-bold text-[#405082]">{label}</div>
      <div className="mt-4 text-lg font-black text-emerald-600">{helper}</div>
    </div>
  );
}

function AboutProfile() {
  return (
    <div className="mt-6 rounded-xl bg-violetSoft/70 p-4">
      <div className="grid grid-cols-1 items-center gap-4 lg:grid-cols-[1fr_1.4fr]">
        <div className="flex gap-3">
          <Info size={18} className="mt-0.5 text-primary" />
          <div>
            <div className="font-black text-ink">About This Profile</div>
            <p className="mt-1 text-sm leading-6 text-[#24366f]">This profile is built from academic records, 4 projects, 1 internship, and continuous activity.</p>
          </div>
        </div>
        <div className="grid grid-cols-4 gap-3">
          {profileStats.map(([value, label]) => (
            <div key={label} className="rounded-lg bg-white/70 px-3 py-3 text-center">
              <div className="text-xl font-black text-primary">{value}</div>
              <div className="mt-1 text-xs font-bold text-ink">{label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function ProfileViewTabs() {
  return (
    <div className="grid grid-cols-3 gap-4">
      <ProfileTab active icon={<GraduationCap size={17} />} label="Programme-Specific" />
      <ProfileTab icon={<Globe size={17} />} label="Universal Readiness" />
      <ProfileTab icon={<Target size={17} />} label="Target Role Fit" />
    </div>
  );
}

function TopStrengths() {
  return (
    <div className="mt-6 rounded-xl border border-slate-200 bg-white p-5">
      <h3 className="flex items-center gap-2 text-xl font-black text-ink">
        <Trophy size={20} className="text-primary" />
        Top Strengths
      </h3>
      <p className="mt-2 text-base font-medium text-[#24366f]">Leverage your strengths to stand out in your career journey.</p>

      <div className="mt-7 grid grid-cols-1 gap-5 lg:grid-cols-3">
        {strengths.map((item) => {
          const Icon = item.icon;
          const tone = {
            purple: 'bg-violetSoft text-primary',
            orange: 'bg-orange-50 text-orange-500',
            green: 'bg-emerald-50 text-emerald-600',
          }[item.tone];

          return (
            <div key={item.title} className="flex gap-4">
              <span className={`grid h-14 w-14 shrink-0 place-items-center rounded-lg ${tone}`}>
                <Icon size={28} />
              </span>
              <div>
                <div className="grid grid-cols-[1fr_auto] items-start gap-3">
                  <h4 className="font-black leading-snug text-ink">{item.title}</h4>
                  <div className="text-right">
                    <div className="text-lg font-black text-emerald-600">{item.score}%</div>
                    <div className="text-xs font-black text-emerald-700">{item.label}</div>
                  </div>
                </div>
                <p className="mt-3 text-sm leading-6 text-[#24366f]">{item.text}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function ProfileTab({ active = false, icon, label }) {
  return (
    <button className={`flex h-14 items-center justify-center gap-2 rounded-lg border text-sm font-black transition ${active ? 'border-primary/20 bg-violetSoft text-primary shadow-sm' : 'border-slate-200 bg-white text-ink hover:border-primary/25 hover:text-primary'}`}>
      {icon}
      {label}
    </button>
  );
}

function RadarPanel({ radarData, selectedKey, setSelectedKey, isDesktop }) {
  return (
    <Card className="min-h-[690px]">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="flex items-center gap-2 text-2xl font-black text-ink">
            <RadarIcon size={22} className="text-primary" />
            Ability Radar Chart
          </h2>
          <p className="mt-2 text-sm font-medium text-[#24366f]">Click any skill area to see evidence and AI analysis.</p>
        </div>
        <button className="flex h-11 items-center gap-3 rounded-lg bg-violetSoft px-4 text-sm font-black text-primary">
          Computer Science
          <ChevronDown size={16} />
        </button>
      </div>

      <div className="mt-5">
        <ProfileViewTabs />
      </div>

      <div className="mt-8 h-[300px] sm:h-[400px] md:h-[520px] w-full relative">
        <ResponsiveContainer>
          <RadarChart
            data={radarData}
            outerRadius={isDesktop ? 148 : '72%'}
            className="overflow-visible"
            style={{ outline: 'none', overflow: 'visible' }}
          >
            <PolarGrid stroke="#e3e6f3" />
            <PolarAngleAxis
              dataKey="subject"
              tick={({ payload, x, y, index, textAnchor }) => {
                if (!isDesktop) {
                  return (
                    <text
                      x={x}
                      y={payload.value === 'Cloud' ? y + 10 : y}
                      textAnchor={textAnchor}
                      fill="#60709a"
                      fontSize={10}
                      fontWeight="bold"
                    >
                      {payload.value}
                    </text>
                  );
                }

                const skill = skills[index];
                if (!skill) return null;

                const active = selectedKey === skill.key;
                const labelLines = {
                  programming: ['Programming', 'Fundamentals'],
                  fullstack: ['Full-stack', 'Development'],
                  aidata: ['AI / Data'],
                  cloud: ['Cloud & Deployment'],
                  software: ['Software', 'Engineering'],
                  communication: ['Communication &', 'Leadership'],
                };
                const lines = labelLines[skill.key] || [skill.name];
                const skillIcons = {
                  programming: Code2,
                  fullstack: Terminal,
                  aidata: Brain,
                  cloud: Cloud,
                  software: Cpu,
                  communication: UserRound,
                };
                const IconComponent = skillIcons[skill.key] || Code2;

                let labelPositionClass = '';
                let tailClass = '';
                if (index === 0) {
                  labelPositionClass = 'absolute bottom-full mb-3 left-1/2 -translate-x-1/2';
                  tailClass = 'absolute top-full left-1/2 -translate-x-1/2 -mt-1 w-2 h-2 bg-violetSoft border-r border-b border-primary/40 rotate-45';
                } else if (index === 1 || index === 2) {
                  labelPositionClass = 'absolute left-full ml-3 top-1/2 -translate-y-1/2';
                  tailClass = 'absolute right-full top-1/2 -translate-y-1/2 -mr-1 w-2 h-2 bg-violetSoft border-l border-b border-primary/40 rotate-45';
                } else if (index === 3) {
                  labelPositionClass = 'absolute top-full mt-3 left-1/2 -translate-x-1/2';
                  tailClass = 'absolute bottom-full left-1/2 -translate-x-1/2 -mb-1 w-2 h-2 bg-violetSoft border-l border-t border-primary/40 rotate-45';
                } else if (index === 4 || index === 5) {
                  labelPositionClass = 'absolute right-full mr-3 top-1/2 -translate-y-1/2';
                  tailClass = 'absolute left-full top-1/2 -translate-y-1/2 -ml-1 w-2 h-2 bg-violetSoft border-r border-t border-primary/40 rotate-45';
                }

                return (
                  <foreignObject x={x - 160} y={y - 110} width={320} height={220} className="overflow-visible">
                    <div className="w-full h-full relative overflow-visible pointer-events-none">
                      <div className="absolute left-[160px] top-[110px] -translate-x-1/2 -translate-y-1/2 w-8 h-8 flex items-center justify-center pointer-events-auto">
                        <button
                          onClick={() => setSelectedKey(skill.key)}
                          className={`w-7 h-7 rounded-full border flex items-center justify-center shadow-[0_2px_8px_rgba(21,17,65,0.06)] transition-all duration-300 focus:outline-none focus-visible:outline-none ${
                            active
                              ? 'bg-violetSoft border-primary text-primary scale-110 shadow-primary/20'
                              : 'bg-white border-slate-200 text-slate-400 hover:border-primary hover:text-primary'
                          }`}
                        >
                          <IconComponent size={13} />
                        </button>

                        <div className={`${labelPositionClass} pointer-events-auto`}>
                          {active ? (
                            <div className="relative">
                              <div
                                onClick={() => setSelectedKey(skill.key)}
                                className="cursor-pointer bg-violetSoft border border-primary/40 text-primary px-4 py-2 rounded-xl shadow-[0_6px_18px_rgba(95,51,225,0.1)] min-w-[140px] text-center"
                              >
                                {lines.map((line) => (
                                  <div key={line} className="text-sm font-bold tracking-tight leading-snug whitespace-nowrap">
                                    {line}
                                  </div>
                                ))}
                                <div className="text-base font-black mt-1 leading-none text-primary">{skill.score}%</div>
                              </div>
                              <div className={tailClass} />
                            </div>
                          ) : (
                            <div
                              onClick={() => setSelectedKey(skill.key)}
                              className="cursor-pointer text-[#080a2f] hover:text-primary transition-colors duration-200 text-center group"
                            >
                              {lines.map((line) => (
                                <div key={line} className="text-sm font-semibold tracking-tight leading-snug text-slate-600 group-hover:text-primary transition-colors duration-200 whitespace-nowrap">
                                  {line}
                                </div>
                              ))}
                              <div className="text-base font-black mt-1 leading-none text-ink group-hover:text-primary transition-colors duration-200">{skill.score}%</div>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </foreignObject>
                );
              }}
            />
            <PolarRadiusAxis
              angle={90}
              domain={[0, 100]}
              tick={({ payload, x, y }) => {
                if (payload.value === 100) return null;
                return (
                  <text x={x} y={y + 3} fill="#7b86a8" fontSize={10} textAnchor="middle">
                    {payload.value}
                  </text>
                );
              }}
            />
            <Radar
              dataKey="value"
              stroke="#5f33e1"
              fill="#5f33e1"
              fillOpacity={0.22}
              strokeWidth={2}
              dot={{ r: 4.5, fill: '#5f33e1', stroke: '#fff', strokeWidth: 1.5 }}
              activeDot={{ r: 6, fill: '#5f33e1', stroke: '#fff', strokeWidth: 2 }}
            />
          </RadarChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3 md:hidden">
        {skills.map((skill) => (
          <SkillButton key={skill.key} skill={skill} active={selectedKey === skill.key} onClick={() => setSelectedKey(skill.key)} />
        ))}
      </div>

      <div className="mt-4 flex flex-wrap justify-center gap-x-8 gap-y-3 rounded-xl border border-slate-200 bg-white p-4 text-sm font-semibold text-[#405082]">
        <LegendDot color="#5f33e1" label="Strong (75-100%)" />
        <LegendDot color="#2563eb" label="Moderate (50-74%)" ring />
        <LegendDot color="#f97316" label="Developing (25-49%)" ring />
        <LegendDot color="#e11d48" label="Needs Focus (0-24%)" ring />
      </div>
    </Card>
  );
}

function SkillButton({ skill, active, onClick }) {
  const skillIcons = {
    programming: Code2,
    fullstack: Terminal,
    aidata: Brain,
    cloud: Cloud,
    software: Cpu,
    communication: UserRound,
  };
  const IconComponent = skillIcons[skill.key] || Code2;

  return (
    <button
      onClick={onClick}
      className={`w-full flex items-center gap-3 rounded-xl border p-3 text-left transition-all duration-300 ${
        active
          ? 'border-primary bg-[#efeaff] text-primary shadow-sm ring-1 ring-primary/10'
          : 'border-slate-100 bg-white text-ink hover:border-primary/20 hover:bg-slate-50'
      }`}
    >
      <div className={`grid h-10 w-10 shrink-0 place-items-center rounded-full border transition ${active ? 'bg-white border-primary/20 text-primary' : 'bg-slate-50 border-slate-100 text-muted'}`}>
        <IconComponent size={18} />
      </div>
      <div className="min-w-0 flex-1">
        <span className={`block text-[10px] font-bold uppercase tracking-wider truncate ${active ? 'text-primary/75' : 'text-slate-400'}`}>{skill.name.replace(' Fundamentals', '').replace(' Development', '')}</span>
        <span className={`block text-lg font-black mt-0.5 leading-none ${active ? 'text-primary' : 'text-ink'}`}>{skill.score}%</span>
      </div>
    </button>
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
    <Card className="min-h-[690px]">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h2 className="flex items-center gap-3 text-2xl font-black text-ink">
          <span className="h-5 w-5 rounded-full bg-violet-300" />
          Skill Evidence: <span className="text-primary">{selected.name}</span>
        </h2>
        <div className="flex items-center gap-3 text-2xl font-black text-primary">
          <span>{selected.score}%</span>
          <span className="text-base font-black">{selected.badge}</span>
        </div>
      </div>

      <div className="mt-6 rounded-lg bg-violetSoft p-5 text-base leading-7 text-[#14245a]">
        <b>AI Summary:</b> {selected.summary}
      </div>

      <div className="mt-6 flex items-center justify-between gap-4">
        <h3 className="text-lg font-black text-ink">Evidence that supports this skill</h3>
        <span className="flex items-center gap-2 text-sm font-black text-emerald-600">
          <span className="h-2 w-2 rounded-full bg-emerald-600" />
          Confidence: High
        </span>
      </div>

      <div className="mt-5 space-y-4">
        {selected.evidence.map((item, index) => (
          <div
            key={item.title}
            className="relative flex items-center gap-5 rounded-xl border border-slate-200 bg-white p-4 shadow-sm before:absolute before:-left-[14px] before:top-1/2 before:-translate-y-1/2 before:border-y-[10px] before:border-r-[14px] before:border-y-transparent before:border-r-slate-200 after:absolute after:-left-[12px] after:top-1/2 after:-translate-y-1/2 after:border-y-[9px] after:border-r-[13px] after:border-y-transparent after:border-r-white"
          >
            <div className={`hidden h-24 w-36 shrink-0 rounded-lg p-3 sm:block ${evidenceThumbs[index % evidenceThumbs.length]}`}>
              <div className="mb-3 h-2 w-20 rounded bg-cyan-400" />
              {Array.from({ length: 5 }).map((_, line) => <div key={line} className="mt-2 h-1.5 rounded bg-white/20" />)}
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-start justify-between gap-4">
                <h4 className="text-lg font-black text-ink">{item.title}</h4>
                <Badge tone={item.impact === 'High' ? 'green' : 'orange'} className="shrink-0 text-sm px-3 py-1.5">{item.impact}</Badge>
              </div>
              <p className="mt-2 text-sm leading-6 text-[#405082]">{item.description}</p>
              <div className="mt-3 flex flex-wrap gap-2">{item.tags.map((tag) => <Badge key={tag} tone="gray" className="text-xs">{tag}</Badge>)}</div>
            </div>
            <ChevronRight className="text-primary" />
          </div>
        ))}
      </div>

      <div className="mt-5 rounded-xl border border-amber-200 bg-amber-50 p-5">
        <h3 className="flex items-center justify-between text-lg font-black text-ink">
          What's missing?
          <Lightbulb className="text-amber-500" />
        </h3>
        <ul className="mt-3 space-y-2 text-sm font-medium text-[#405082]">
          {selected.missing.map((item) => <li key={item}>- {item}</li>)}
        </ul>
      </div>
    </Card>
  );
}
