import { ChevronRight, ChevronDown, Info, Lightbulb, UserRound, Terminal, Code2, Network, Database, Globe, Cloud, Trophy, Brain, Cpu, Briefcase, Folder, Radar as RadarIcon } from 'lucide-react';
import { PolarAngleAxis, PolarGrid, PolarRadiusAxis, Radar, RadarChart, ResponsiveContainer } from 'recharts';
import Avatar from '../../components/Avatar.jsx';
import Badge from '../../components/Badge.jsx';
import Card from '../../components/Card.jsx';
import Button from '../../components/Button.jsx';
import ProgressBar from '../../components/ProgressBar.jsx';
import { skills, student, growthTimelineData } from '../../data/mockStudent.js';
import { useState, Fragment, useEffect } from 'react';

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
      key: skill.key
    };
  });

  return (
    <div>
      <div className="mb-7 lg:hidden">
        <h1 className="text-4xl font-black tracking-tight text-ink">Adaptive Readiness Profile</h1>
        <p className="mt-2 text-lg text-muted">AI-powered profile built from your real academic and project evidence.</p>
      </div>
      <div className="grid grid-cols-1 xl:grid-cols-[1.05fr_1fr] gap-7">
        <div className="space-y-7">
          <Card className="p-6">
            <h2 className="flex items-center gap-2.5 text-xl font-bold text-ink leading-tight"><UserRound size={22} className="text-primary shrink-0" /> Candidate Summary</h2>
            <div className="mt-6 grid grid-cols-1 lg:grid-cols-[1.1fr_1.3fr] gap-8 items-start">
              {/* Left Column: Candidate Info */}
              <div>
                <div className="flex items-center gap-4">
                  <Avatar src={student.avatar} name={student.name} size="lg" className="shrink-0" />
                  <div>
                    <h3 className="text-xl font-bold text-ink leading-tight">{student.name}</h3>
                    <p className="text-sm text-muted mt-1 leading-tight">{student.programme}</p>
                    <p className="text-sm text-muted mt-0.5 leading-tight">{student.university}</p>
                  </div>
                </div>

                <div className="mt-6 space-y-4">
                  <div>
                    <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Career Direction</div>
                    <Badge className="mt-1.5 text-sm py-1 px-3 rounded-full font-bold">AI Application Developer</Badge>
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Employability Signal</div>
                    <Badge tone="green" className="mt-1.5 text-sm py-1 px-3 rounded-full font-bold">Growing ↗</Badge>
                  </div>
                </div>
              </div>

              {/* Right Column: 4 Metrics Cards Grid */}
              <div className="grid grid-cols-2 gap-4">
                {[
                  ['Overall Readiness', `${student.readiness}%`, 'Good'],
                  ['Evidence Sources', student.evidenceSources, 'Active'],
                  ['Profile Confidence', student.confidence, `${student.confidenceScore}%`],
                  ['Last Updated', '30 May 2026', '2:30 PM'],
                ].map(([label, value, helper]) => {
                  const isLongValue = typeof value === 'string' && value.length > 5;
                  return (
                    <div key={label} className="rounded-xl border border-slate-100 bg-white p-4 shadow-[0_4px_16px_rgba(21,17,65,0.02)] hover:shadow-[0_6px_20px_rgba(21,17,65,0.05)] transition-all duration-300">
                      <div className="flex items-center gap-1.5 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                        {label}
                        <Info size={13} className="text-slate-300" />
                      </div>
                      <div className={`mt-2 font-bold text-ink ${isLongValue ? 'text-lg' : 'text-2xl'}`}>{value}</div>
                      <div className={`mt-1.5 text-sm font-semibold ${helper === 'Good' ? 'text-orange-500' :
                        helper === 'Active' ? 'text-emerald-600' :
                          helper.includes('%') ? 'text-slate-600' : 'text-slate-400'
                        }`}>{helper}</div>
                    </div>
                  );
                })}
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center gap-3">
              <RadarIcon size={22} className="text-primary shrink-0" />
              <div>
                <h2 className="text-xl font-bold text-ink leading-tight">Ability Radar Chart</h2>
                <p className="mt-1 text-sm text-muted">Click any skill area to view evidence and AI analysis.</p>
              </div>
            </div>

            {/* Center: Radar Chart with nodes dynamically rendered as interactive SkillButtons */}
            <div className="mt-6 h-[300px] sm:h-[400px] md:h-[520px] w-full relative">
              <ResponsiveContainer>
                <RadarChart
                  data={radarData}
                  outerRadius={isDesktop ? 148 : "72%"}
                  className="overflow-visible"
                  style={{ outline: 'none', overflow: 'visible' }}
                >
                  <PolarGrid stroke="#e3e6f3" />
                  <PolarAngleAxis
                    dataKey="subject"
                    tick={({ payload, x, y, cx, cy, index, textAnchor }) => {
                      if (!isDesktop) {
                        // Mobile: render simple clean text label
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

                      // Desktop: render interactive Skill Node (Icon Circle + Bubble Card / Label)
                      const skill = skills[index];
                      if (!skill) return null;

                      const active = selectedKey === skill.key;

                      // Map index to name line parts to control wrapping exactly like the sample image
                      const labelLines = {
                        programming: ['Programming', 'Fundamentals'],
                        fullstack: ['Full-stack', 'Development'],
                        aidata: ['AI / Data'],
                        cloud: ['Cloud & Deployment'],
                        software: ['Software', 'Engineering'],
                        communication: ['Communication &', 'Leadership']
                      };

                      const lines = labelLines[skill.key] || [skill.name];

                      // Define Lucide icons for the nodes
                      const skillIcons = {
                        programming: Code2,
                        fullstack: Terminal,
                        aidata: Brain,
                        cloud: Cloud,
                        software: Cpu,
                        communication: UserRound,
                      };
                      const IconComponent = skillIcons[skill.key] || Code2;

                      // Determine positioning class for the label relative to the icon center
                      // 0: Top, 1: Top-Right, 2: Bottom-Right, 3: Bottom, 4: Bottom-Left, 5: Top-Left
                      let labelPositionClass = '';
                      let textAlignmentClass = '';
                      let tailClass = '';

                      if (index === 0) { // Top (Programming)
                        labelPositionClass = 'absolute bottom-full mb-3 left-1/2 -translate-x-1/2';
                        textAlignmentClass = 'text-center';
                        tailClass = 'absolute top-full left-1/2 -translate-x-1/2 -mt-1 w-2 h-2 bg-violetSoft border-r border-b border-primary/40 rotate-45';
                      } else if (index === 1 || index === 2) { // Right-side (Full-stack, AI / Data)
                        labelPositionClass = 'absolute left-full ml-3 top-1/2 -translate-y-1/2';
                        textAlignmentClass = 'text-left';
                        tailClass = 'absolute right-full top-1/2 -translate-y-1/2 -mr-1 w-2 h-2 bg-violetSoft border-l border-b border-primary/40 rotate-45';
                      } else if (index === 3) { // Bottom (Cloud)
                        labelPositionClass = 'absolute top-full mt-3 left-1/2 -translate-x-1/2';
                        textAlignmentClass = 'text-center';
                        tailClass = 'absolute bottom-full left-1/2 -translate-x-1/2 -mb-1 w-2 h-2 bg-violetSoft border-l border-t border-primary/40 rotate-45';
                      } else if (index === 4 || index === 5) { // Left-side (Software Eng, Communication)
                        labelPositionClass = 'absolute right-full mr-3 top-1/2 -translate-y-1/2';
                        textAlignmentClass = 'text-right';
                        tailClass = 'absolute left-full top-1/2 -translate-y-1/2 -ml-1 w-2 h-2 bg-violetSoft border-r border-t border-primary/40 rotate-45';
                      }

                      return (
                        <foreignObject
                          x={x - 160}
                          y={y - 110}
                          width={320}
                          height={220}
                          className="overflow-visible"
                        >
                          <div className="w-full h-full relative overflow-visible pointer-events-none">
                            {/* Central node coordinate anchor */}
                            <div className="absolute left-[160px] top-[110px] -translate-x-1/2 -translate-y-1/2 w-8 h-8 flex items-center justify-center pointer-events-auto">
                              {/* Small Node Icon Circle */}
                              <button
                                onClick={() => setSelectedKey(skill.key)}
                                className={`w-7 h-7 rounded-full border flex items-center justify-center shadow-[0_2px_8px_rgba(21,17,65,0.06)] transition-all duration-300 focus:outline-none focus-visible:outline-none ${active
                                  ? 'bg-violetSoft border-primary text-primary scale-110 shadow-primary/20'
                                  : 'bg-white border-slate-200 text-slate-400 hover:border-primary hover:text-primary'
                                  }`}
                              >
                                <IconComponent size={13} />
                              </button>

                              {/* Label / Bubble card wrapper */}
                              <div className={`${labelPositionClass} pointer-events-auto`}>
                                {active ? (
                                  <div className="relative">
                                    <div
                                      onClick={() => setSelectedKey(skill.key)}
                                      className="cursor-pointer bg-violetSoft border border-primary/40 text-primary px-4 py-2 rounded-xl shadow-[0_6px_18px_rgba(95,51,225,0.1)] min-w-[140px] text-center"
                                    >
                                      {lines.map((line, idx) => (
                                        <div key={idx} className="text-sm font-bold tracking-tight leading-snug whitespace-nowrap">
                                          {line}
                                        </div>
                                      ))}
                                      <div className="text-base font-black mt-1 leading-none text-primary">
                                        {skill.score}%
                                      </div>
                                    </div>
                                    {/* Tail pointing to the node circle */}
                                    <div className={tailClass} />
                                  </div>
                                ) : (
                                  <div
                                    onClick={() => setSelectedKey(skill.key)}
                                    className="cursor-pointer text-[#080a2f] hover:text-primary transition-colors duration-200 text-center group"
                                  >
                                    {lines.map((line, idx) => (
                                      <div key={idx} className="text-sm font-semibold tracking-tight leading-snug text-slate-600 group-hover:text-primary transition-colors duration-200 whitespace-nowrap">
                                        {line}
                                      </div>
                                    ))}
                                    <div className="text-base font-black mt-1 leading-none text-ink group-hover:text-primary transition-colors duration-200">
                                      {skill.score}%
                                    </div>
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
                        <text
                          x={x}
                          y={y + 3}
                          fill="#7b86a8"
                          fontSize={10}
                          textAnchor="middle"
                        >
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

            {/* Mobile Skill Selection Grid */}
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3 md:hidden">
              {skills.map((skill) => (
                <SkillButton
                  key={skill.key}
                  skill={skill}
                  active={selectedKey === skill.key}
                  onClick={() => setSelectedKey(skill.key)}
                />
              ))}
            </div>

            <div className="mt-4 flex flex-wrap justify-center gap-x-6 gap-y-3 rounded-xl border border-slate-200/60 bg-[#f8fafc]/50 p-4 text-xs sm:text-[13px] font-semibold text-muted">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full border-2 border-[#5f33e1] bg-[#efeaff] shrink-0" />
                <span>Strong (75-100%)</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full border-2 border-[#64748b] bg-[#eef1f6] shrink-0" />
                <span>Moderate (50-74%)</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full border-2 border-[#eab308] bg-[#fef08a]/40 shrink-0" />
                <span>Developing (25-49%)</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full border-2 border-[#ec4899] bg-[#fbcfe8]/40 shrink-0" />
                <span>Needs Focus (0-24%)</span>
              </div>
            </div>
          </Card>
        </div>

        <Card className="border-primary/25 bg-gradient-to-br from-white to-violetSoft/40 h-fit">
          <div className="flex flex-col sm:flex-row sm:items-center gap-3">
            <div className="flex items-center gap-3">
              <span className="h-5 w-5 rounded-full bg-primary shadow-lg shadow-primary/30 shrink-0" />
              <h2 className="text-xl sm:text-2xl font-extrabold text-primary leading-tight">{selected.name}</h2>
            </div>
            <div className="sm:ml-auto flex items-center justify-between sm:justify-end gap-3 text-xl sm:text-2xl font-extrabold text-primary">
              <span>{selected.score}%</span>
              <Badge className="text-lg py-2 px-4">{selected.badge}</Badge>
            </div>
          </div>
          <div className="mt-8 rounded-lg bg-violetSoft p-4 sm:p-5 leading-7 text-sm sm:text-base"><b>AI Summary:</b> {selected.summary}</div>
          <div className="mt-7 flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-base sm:text-lg text-ink font-bold">
            <span>Evidence that supports this skill</span>
            <span className="flex items-center gap-2 text-sm sm:text-base text-emerald-600 font-medium">
              <span className="w-2 h-2 rounded-full bg-emerald-600 shrink-0" />
              <span>Confidence: High</span>
            </span>
          </div>
          <div className="mt-5 space-y-4">
            {selected.evidence.map((item, index) => (
              <div key={item.title} className="relative flex flex-col sm:flex-row items-stretch sm:items-center gap-4 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
                <div className="hidden sm:block h-28 w-36 shrink-0 rounded-lg bg-gradient-to-br from-slate-900 to-slate-700 p-3 text-[10px] text-cyan-200">
                  <div className="mb-3 h-2 w-20 rounded bg-cyan-400" />{Array.from({ length: 5 }).map((_, i) => <div key={i} className="mt-2 h-1.5 rounded bg-white/20" />)}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-base sm:text-lg font-bold text-ink leading-snug pr-16">{item.title}</h3>
                  </div>
                  <p className="mt-2 leading-6 text-xs sm:text-sm text-muted pr-16">{item.description}</p>
                  <div className="mt-3 flex flex-wrap gap-1.5">{item.tags.map((tag) => <Badge key={tag} tone="gray" className="text-[10px]">{tag}</Badge>)}</div>
                </div>
                <Badge tone={item.impact === 'High' ? 'green' : 'orange'} className="absolute top-4 right-4 text-sm py-1 px-3 shrink-0">{item.impact}</Badge>
                <ChevronRight className="hidden sm:block text-muted shrink-0" />
              </div>
            ))}
          </div>
          <div className="mt-7 rounded-xl border border-amber-200 bg-amber-50 p-4 sm:p-5">
            <h3 className="flex items-center justify-between text-base sm:text-lg font-bold text-ink">What's missing? <Lightbulb className="text-amber-500" /></h3>
            <ul className="mt-3 space-y-2 text-xs sm:text-sm text-muted">{selected.missing.map((item) => <li key={item}>• {item}</li>)}</ul>
          </div>
        </Card>
      </div>

      {/* Your Growth Timeline 板块 */}
      <Card className="mt-7 bg-white">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <h2 className="text-xl sm:text-2xl font-black text-ink">Your Growth Timeline</h2>
            <Info size={16} className="text-muted cursor-help" />
          </div>
          <div className="flex items-center gap-3 self-start sm:self-center shrink-0">
            {/* View by 下拉选框 */}
            <div className="flex items-center justify-between rounded-lg border border-slate-200 bg-white shadow-sm px-3 py-1.5 text-xs font-bold gap-2 select-none">
              <span className="text-muted font-medium">View by:</span>
              <span className="text-ink">Timeline</span>
              <ChevronDown size={14} className="text-muted" />
            </div>
            {/* All Evidence 按钮 */}
            <Button variant="outline" className="flex items-center gap-1.5 px-3 py-2 text-xs font-black transition-all hover:bg-slate-50 border-primary/25 text-primary">
              <Folder size={14} className="fill-violetSoft stroke-primary" />
              All Evidence (22)
            </Button>
          </div>
        </div>

        {/* 时间线大容器，支持大屏自适应横排及手机端横向滚动 */}
        <div className="mt-8 overflow-x-auto custom-scroll pb-4">
          <div className="min-w-[1360px] relative px-4">
            {/* 水平渐变指示线，穿过所有圆点中心 */}
            <div className="absolute left-[80px] right-[80px] top-[74px] h-0.5 bg-gradient-to-r from-emerald-400 via-blue-500 via-indigo-400 via-primary via-purple-500 to-rose-400" />
            {/* 虚线箭头指示未来/进行中 */}
            <div className="absolute right-[65px] top-[74px] -translate-y-1/2 text-rose-500 font-bold text-xs select-none">→</div>

            <div className="flex items-start justify-between">
              {growthTimelineData.map((item, index) => {
                // 根据图标映射动态获取组件
                const timelineIcons = {
                  Terminal,
                  Code2,
                  Network,
                  Database,
                  Globe,
                  Cloud,
                  Trophy,
                  Brain,
                  Cpu,
                  Briefcase,
                };
                const IconComponent = timelineIcons[item.icon] || Code2;

                return (
                  <Fragment key={index}>
                    <div className="flex-1 min-w-[110px] max-w-[125px] flex flex-col items-center text-center shrink-0">
                      {/* 1. 年份指示栏 */}
                      <div className="h-10 flex flex-col justify-end">
                        {item.yearLabel && <span className="text-[10px] font-bold text-muted uppercase tracking-wider leading-none">{item.yearLabel}</span>}
                        {item.yearValue && <span className="text-[11px] font-black text-ink mt-0.5 leading-none">{item.yearValue}</span>}
                      </div>

                      {/* 2. 节点指示圆点 */}
                      <div className="my-4 h-6 flex items-center justify-center">
                        <span
                          className="h-3 w-3 rounded-full border-2 border-white ring-4 transition hover:scale-125 cursor-pointer"
                          style={{
                            backgroundColor: item.dotColor,
                            boxShadow: `0 0 0 4px ${item.dotColor}20`
                          }}
                        />
                      </div>

                      {/* 3. 里程碑徽章图标 */}
                      <div className={`grid h-12 w-12 place-items-center rounded-full border ${item.bgClass} shadow-sm transition hover:scale-115`}>
                        <IconComponent size={20} />
                      </div>

                      {/* 4. 名称标题 */}
                      <h4 className="mt-3.5 text-xs font-black text-ink leading-snug min-h-[36px] flex items-center justify-center">
                        {item.title}
                      </h4>

                      {/* 5. 分类 Badge */}
                      <Badge tone={item.badgeTone} className="mt-2 text-[9px] px-2 py-0.5 shrink-0 justify-center">
                        {item.badge}
                      </Badge>

                      {/* 6. Key Evidence 证据打点 */}
                      <div className="mt-4 w-full text-left border-t border-slate-100 pt-3">
                        <span className="text-[10px] font-bold text-muted uppercase tracking-wider block">Key Evidence</span>
                        <ul className="mt-1.5 space-y-1.5 pr-1">
                          {item.evidence.map((ev, i) => (
                            <li key={i} className="text-[10px] leading-relaxed text-ink/75 flex items-start gap-1">
                              <span className="text-muted font-bold shrink-0">•</span>
                              <span>{ev}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* 卡片间连结箭头 */}
                    {index < growthTimelineData.length - 1 && (
                      <div className="h-[210px] flex items-center justify-center text-slate-300 font-bold shrink-0 self-start mt-2 px-1">
                        <ChevronRight size={14} className="stroke-[2.5]" />
                      </div>
                    )}
                  </Fragment>
                );
              })}
            </div>
          </div>
        </div>

        {/* 底部指示文字 */}
        <div className="text-center mt-3 text-[10px] sm:text-[11px] font-bold text-muted flex items-center justify-center gap-1 select-none">
          <span>Tap on any milestone to see details and evidence</span>
          <Info size={12} className="text-muted inline" />
        </div>
      </Card>
    </div>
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
      className={`w-full flex items-center gap-3 rounded-xl border p-3 text-left transition-all duration-300 ${active
        ? 'border-primary bg-[#efeaff] text-primary shadow-sm ring-1 ring-primary/10'
        : 'border-slate-100 bg-white text-ink hover:border-primary/20 hover:bg-slate-50'
        }`}
    >
      <div className={`grid h-10 w-10 shrink-0 place-items-center rounded-full border transition ${active ? 'bg-white border-primary/20 text-primary' : 'bg-slate-50 border-slate-100 text-muted'
        }`}>
        <IconComponent size={18} />
      </div>
      <div className="min-w-0 flex-1">
        <span className={`block text-[10px] font-bold uppercase tracking-wider truncate ${active ? 'text-primary/75' : 'text-slate-400'
          }`}>{skill.name.replace(' Fundamentals', '').replace(' Development', '')}</span>
        <span className={`block text-lg font-black mt-0.5 leading-none ${active ? 'text-primary' : 'text-ink'
          }`}>{skill.score}%</span>
      </div>
    </button>
  );
}
