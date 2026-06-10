import { useEffect, useState } from 'react';
import {
  ChevronDown,
  ChevronRight,
  BriefcaseBusiness,
  Cloud,
  Code2,
  Cpu,
  Database,
  FileCode2,
  Folder,
  Globe,
  GraduationCap,
  Lightbulb,
  MapPin,
  Brain,
  Radar as RadarIcon,
  Clock,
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

const universalSkills = [
  {
    key: 'domain',
    name: 'Domain Knowledge',
    score: 74,
    badge: 'Moderate',
    summary: 'You connect academic foundations with applied AI, dashboard, and business analytics contexts across multiple evidence sources.',
    evidence: [
      { title: 'Smart Agriculture Dashboard (FYP)', impact: 'High', description: 'Applied domain understanding to IoT agriculture monitoring, data interpretation, and user workflow design.', tags: ['IoT', 'Agriculture', 'Analytics'] },
      { title: 'MNC AI Analytics Internship', impact: 'Medium', description: 'Worked with business reporting needs and translated operational data into dashboard insights.', tags: ['Business Analytics', 'Reporting'] },
    ],
    missing: ['More industry-specific case studies', 'Clearer domain research notes', 'Stakeholder requirement evidence'],
  },
  {
    key: 'analytical',
    name: 'Analytical Thinking',
    score: 78,
    badge: 'Strong',
    summary: 'Your projects show structured problem solving, data interpretation, and the ability to break complex systems into workable parts.',
    evidence: [
      { title: 'Algorithms Analysis', impact: 'High', description: 'Completed algorithm analysis with complexity reasoning and implementation comparisons.', tags: ['Algorithms', 'Complexity', 'C++'] },
      { title: 'Power BI Internship Dashboard', impact: 'Medium', description: 'Built reporting views to compare trends, identify patterns, and summarize operational metrics.', tags: ['Power BI', 'Data Analysis'] },
    ],
    missing: ['More decision logs', 'Experiment comparison tables', 'Quantified project outcomes'],
  },
  {
    key: 'digital',
    name: 'Digital & Tool Skills',
    score: 82,
    badge: 'Strong',
    summary: 'You demonstrate strong tool fluency across GitHub, Firebase, SQL, Power BI, FastAPI, and modern frontend development.',
    evidence: [
      { title: 'RAG Assistant (GitHub Project)', impact: 'High', description: 'Integrated LLM tooling, vector retrieval, APIs, and a responsive interface into one working application.', tags: ['GitHub', 'FastAPI', 'RAG'] },
      { title: 'Smart Agriculture Dashboard (FYP)', impact: 'High', description: 'Used Firebase, React, charts, and real-time data flows to build a practical dashboard.', tags: ['React', 'Firebase', 'Charts'] },
    ],
    missing: ['More deployment evidence', 'Automated testing tools', 'CI/CD tool usage'],
  },
  {
    key: 'workEvidence',
    name: 'Project / Work Evidence',
    score: 80,
    badge: 'Strong',
    summary: 'Your readiness is supported by visible projects, uploaded work, internship evidence, and public GitHub activity.',
    evidence: [
      { title: 'RAG Assistant (GitHub Project)', impact: 'High', description: 'Public project evidence shows implementation detail, code artifacts, and AI application direction.', tags: ['Project Evidence', 'GitHub'] },
      { title: 'Jabil Internship Dashboard', impact: 'Medium', description: 'Internship work shows workplace exposure and dashboard delivery in a real organizational setting.', tags: ['Internship', 'Dashboard'] },
    ],
    missing: ['More project README detail', 'Screenshots or demo links', 'Supervisor or peer feedback'],
  },
  {
    key: 'collaboration',
    name: 'Communication & Collaboration',
    score: 70,
    badge: 'Moderate',
    summary: 'Hackathon and internship signals show collaboration and presentation ability, with room for stronger leadership documentation.',
    evidence: [
      { title: 'Hackathon - Best Practices Award', impact: 'High', description: 'Collaborated in a team setting and presented AI innovation outcomes to judges.', tags: ['Teamwork', 'Presentation'] },
      { title: 'Internship Collaboration Notes', impact: 'Medium', description: 'Worked with cross-functional stakeholders on dashboard requirements and reporting needs.', tags: ['Stakeholders', 'Communication'] },
    ],
    missing: ['Peer feedback', 'Meeting or presentation artifacts', 'Leadership examples'],
  },
  {
    key: 'career',
    name: 'Career Readiness',
    score: 76,
    badge: 'Strong',
    summary: 'Your profile shows a clear AI application direction, improving evidence quality, and a strong match with internship-level technical roles.',
    evidence: [
      { title: 'Career Direction: AI Application Developer', impact: 'High', description: 'Your projects and growth trajectory align with applied AI, full-stack development, and analytics roles.', tags: ['Career Fit', 'AI Application'] },
      { title: 'Opportunity Match Evidence', impact: 'Medium', description: 'Your current evidence supports strong matches for AI engineering and software internship opportunities.', tags: ['Match Score', 'Internship'] },
    ],
    missing: ['More interview preparation evidence', 'Cloud deployment proof', 'Updated portfolio case studies'],
  },
];

export default function AdaptiveReadinessProfile() {
  const [profileView, setProfileView] = useState('programme');
  const [selectedKey, setSelectedKey] = useState('fullstack');
  const [isDesktop, setIsDesktop] = useState(window.innerWidth >= 768);

  useEffect(() => {
    const handleResize = () => setIsDesktop(window.innerWidth >= 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const activeSkills = profileView === 'programme' ? skills : universalSkills;
  const selected = activeSkills.find((skill) => skill.key === selectedKey) || activeSkills[0];
  const radarData = activeSkills.map((skill) => {
    const shortNames = {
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
        <RadarPanel
          radarData={radarData}
          radarSkills={activeSkills}
          profileView={profileView}
          setProfileView={setProfileView}
          selectedKey={selected.key}
          setSelectedKey={setSelectedKey}
          isDesktop={isDesktop}
        />
        <EvidencePanel selected={selected} />
      </div>
    </div>
  );
}

function CandidateSummary() {
  return (
    <Card className="min-h-[360px]">
      <div className="flex items-start justify-between gap-4">
        <h2 className="flex items-center gap-2 text-2xl font-black tracking-[-0.02em] text-[#400094]">
          <UsersRound size={20} className="text-primary" />
          Candidate Summary
        </h2>
        <span className="flex items-center gap-2 text-sm font-black text-[#24366f]">
          Last updated: 30 May 2026, 2:30 PM
          <Clock size={15} className="text-primary" />
        </span>
      </div>

      <div className="mt-7 grid grid-cols-1 gap-8 xl:grid-cols-[1fr_0.75fr_1.95fr]">
        <div className="flex xl:min-h-[300px] xl:border-r xl:border-slate-200 xl:pr-8">
          <div className="my-auto w-full">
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
        </div>

        <div className="space-y-6">
          <SummaryInfo icon={Target} label="Target Role" value="AI Application Developer" />
          <SummaryInfo icon={Clock} label="Availability" value="June 2026" />
          <SummaryInfo icon={Cloud} label="Open to" value="Internship • Hybrid • Remote" />
          <div className="pt-1 text-sm font-medium leading-6 text-[#24366f]">
            <div className="font-black text-emerald-600">AI profile is actively updated</div>
            from GitHub, LinkedIn, uploads, and internship evidence.
          </div>
        </div>

        <div>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            <ReadinessMiniCard />
            <MiniMetric icon={<ShieldCheck size={20} />} label="Profile Confidence" value="85%" helper="Medium-High" tone="orange" />
            <MiniMetric icon={<Database size={20} />} label="Evidence Sources" value="5" helper="Active" tone="green" />
          </div>
          <TopStrengths />
        </div>
      </div>

      <AboutProfile />
    </Card>
  );
}

function ReadinessMiniCard() {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-center gap-2 text-sm font-black text-ink">
        <RadarIcon size={18} className="text-primary" />
        Overall Readiness
      </div>
      <div className="mt-5 flex flex-col items-center">
        <div className="grid h-24 w-24 place-items-center rounded-full bg-[conic-gradient(#5f33e1_0_72%,#d8c8ff_72%_100%)]">
          <div className="grid h-16 w-16 place-items-center rounded-full bg-white text-center">
            <span className="text-2xl font-black text-ink">72%</span>
          </div>
        </div>
        <div className="mt-3 text-base font-black text-emerald-600">Good</div>
      </div>
    </div>
  );
}

function MiniMetric({ icon, label, value, helper, tone = 'green' }) {
  const helperClass = tone === 'orange' ? 'text-orange-500' : 'text-emerald-600';

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-center gap-2 text-sm font-black text-ink">
        <span className="text-primary">{icon}</span>
        {label}
      </div>
      <div className="mt-12 text-3xl font-black text-ink">{value}</div>
      <div className={`mt-4 text-xl font-black ${helperClass}`}>{helper}</div>
    </div>
  );
}

function SummaryInfo({ icon: Icon, label, value }) {
  return (
    <div className="flex items-start gap-4">
      <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full border border-slate-200 bg-white text-[#526795]">
        <Icon size={16} />
      </span>
      <div>
        <div className="text-base font-black text-ink">{label}</div>
        <div className="mt-1 text-base font-medium text-[#24366f]">{value}</div>
      </div>
    </div>
  );
}

function AboutProfile() {
  return (
    <div className="mt-8 rounded-xl bg-violetSoft/70 px-7 py-5">
      <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-[1fr_repeat(4,0.7fr)]">
        <div className="text-lg font-black text-ink">Evidence Profile Built From</div>
        <ProfileStat icon={Folder} value="4" label="Projects" />
        <ProfileStat icon={BriefcaseBusiness} value="1" label="Internship" />
        <ProfileStat icon={Trophy} value="3" label="Certifications" />
        <ProfileStat icon={BarMiniIcon} value="6" label="Skills Tracked" />
      </div>
    </div>
  );
}

function ProfileStat({ icon: Icon, value, label }) {
  return (
    <div className="flex items-center justify-center gap-3">
      <Icon size={30} className="text-primary" />
      <div>
        <div className="text-xl font-black text-primary">{value}</div>
        <div className="text-sm font-black text-ink">{label}</div>
      </div>
    </div>
  );
}

function ProfileViewTabs({ profileView, onChange }) {
  return (
    <div className="grid grid-cols-2 gap-4">
      <ProfileTab
        active={profileView === 'programme'}
        icon={<GraduationCap size={17} />}
        label="Programme-Specific"
        onClick={() => onChange('programme')}
      />
      <ProfileTab
        active={profileView === 'universal'}
        icon={<Globe size={17} />}
        label="Universal Readiness"
        onClick={() => onChange('universal')}
      />
    </div>
  );
}

function TopStrengths() {
  return (
    <div className="mt-6">
      <h3 className="flex items-center gap-2 text-xl font-black text-ink">
        <Trophy size={20} className="text-primary" />
        Top Strengths
      </h3>

      <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-3">
        {strengths.map((item) => {
          const Icon = item.icon;
          const tone = {
            purple: 'bg-violetSoft text-primary',
            orange: 'bg-orange-50 text-orange-500',
            green: 'bg-emerald-50 text-emerald-600',
          }[item.tone];

          return (
            <div key={item.title} className="flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
              <span className={`grid h-12 w-12 shrink-0 place-items-center rounded-lg ${tone}`}>
                <Icon size={24} />
              </span>
              <div className="min-w-0 flex-1">
                <div className="grid grid-cols-[1fr_auto] items-center gap-3">
                  <h4 className="text-sm font-black leading-snug text-ink">{item.title.replace('Strong ', '')}</h4>
                  <div className="text-lg font-black text-emerald-600">{item.score}%</div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function BarMiniIcon({ size = 30, className = '' }) {
  return (
    <span className={`inline-flex items-end gap-1 ${className}`} style={{ width: size, height: size }}>
      <span className="h-3 w-1.5 rounded bg-current" />
      <span className="h-5 w-1.5 rounded bg-current" />
      <span className="h-7 w-1.5 rounded bg-current" />
    </span>
  );
}

function ProfileTab({ active = false, icon, label, onClick }) {
  return (
    <button onClick={onClick} className={`flex h-14 items-center justify-center gap-2 rounded-lg border text-sm font-black transition ${active ? 'border-primary/20 bg-violetSoft text-primary shadow-sm' : 'border-slate-200 bg-white text-ink hover:border-primary/25 hover:text-primary'}`}>
      {icon}
      {label}
    </button>
  );
}

function RadarPanel({ radarData, radarSkills, profileView, setProfileView, selectedKey, setSelectedKey, isDesktop }) {
  function handleProfileViewChange(nextView) {
    setProfileView(nextView);
    const nextSkills = nextView === 'programme' ? skills : universalSkills;
    setSelectedKey(nextView === 'programme' ? 'fullstack' : nextSkills[0].key);
  }

  return (
    <Card className="min-h-[690px]">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="flex items-center gap-2 text-2xl font-black tracking-[-0.02em] text-[#400094]">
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
        <ProfileViewTabs profileView={profileView} onChange={handleProfileViewChange} />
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

                const skill = radarSkills[index];
                if (!skill) return null;

                const active = selectedKey === skill.key;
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
                };
                const lines = labelLines[skill.key] || [skill.name];
                const skillIcons = {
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
        {radarSkills.map((skill) => (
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
    domain: GraduationCap,
    analytical: Brain,
    digital: Database,
    workEvidence: BriefcaseBusiness,
    collaboration: UsersRound,
    career: Target,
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
