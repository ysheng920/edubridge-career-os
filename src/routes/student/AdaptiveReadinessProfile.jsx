import { ChevronRight, Info, Lightbulb, UserRound } from 'lucide-react';
import { PolarAngleAxis, PolarGrid, PolarRadiusAxis, Radar, RadarChart, ResponsiveContainer } from 'recharts';
import Avatar from '../../components/Avatar.jsx';
import Badge from '../../components/Badge.jsx';
import Card from '../../components/Card.jsx';
import ProgressBar from '../../components/ProgressBar.jsx';
import { skills, student } from '../../data/mockStudent.js';
import { useState } from 'react';

export default function AdaptiveReadinessProfile() {
  const [selectedKey, setSelectedKey] = useState('fullstack');
  const selected = skills.find((skill) => skill.key === selectedKey);
  const radarData = skills.map((skill) => ({ subject: skill.name.replace(' Development', '').replace('Programming ', 'Prog. '), value: skill.score, key: skill.key }));

  return (
    <div>
      <div className="mb-7">
        <h1 className="text-4xl font-black tracking-tight text-ink">Adaptive Readiness Profile</h1>
        <p className="mt-2 text-lg text-muted">AI-powered profile built from your real academic and project evidence.</p>
      </div>
      <div className="grid grid-cols-1 xl:grid-cols-[1.05fr_1fr] gap-7">
        <div className="space-y-7">
          <Card>
            <h2 className="flex items-center gap-3 text-2xl font-black text-ink"><UserRound className="text-primary" /> Candidate Summary</h2>
            <div className="mt-7 grid grid-cols-1 md:grid-cols-[1fr_320px] gap-7">
              <div className="flex flex-col items-center text-center sm:flex-row sm:items-start sm:text-left gap-5">
                <Avatar src={student.avatar} name={student.name} size="xl" className="shrink-0" />
                <div>
                  <h3 className="text-2xl font-black">{student.name}</h3>
                  <p className="mt-1 text-muted">{student.programme}</p>
                  <p className="text-muted">{student.university}</p>
                  <div className="mt-6 text-sm font-bold text-muted">Career Direction</div>
                  <Badge className="mt-2 text-base">AI Application Developer</Badge>
                  <div className="mt-5 text-sm font-bold text-muted">Employability Signal</div>
                  <Badge tone="green" className="mt-2 text-base">Growing ↗</Badge>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {[
                  ['Overall Readiness', `${student.readiness}%`, 'Good'],
                  ['Evidence Sources', student.evidenceSources, 'Active'],
                  ['Profile Confidence', student.confidence, `${student.confidenceScore}%`],
                  ['Last Updated', '30 May 2026', '2:30 PM'],
                ].map(([label, value, helper]) => (
                  <div key={label} className="rounded-lg border border-slate-200 p-4">
                    <div className="flex items-center gap-1 text-sm font-bold text-muted">{label}<Info size={13} /></div>
                    <div className="mt-2 text-2xl font-black">{value}</div>
                    <div className={`mt-2 text-sm font-bold ${helper === 'Good' ? 'text-orange-500' : 'text-emerald-600'}`}>{helper}</div>
                  </div>
                ))}
              </div>
            </div>
          </Card>

          <Card>
            <h2 className="text-2xl font-black">Ability Radar Chart</h2>
            <p className="mt-1 text-muted">Click any skill area to view evidence and AI analysis.</p>
            <div className="mt-4 grid grid-cols-1 md:grid-cols-[180px_1fr_180px] items-center gap-4">
              <div className="hidden md:block space-y-10">
                {skills.slice(4).map((skill) => <SkillButton key={skill.key} skill={skill} active={selectedKey === skill.key} onClick={() => setSelectedKey(skill.key)} />)}
              </div>
              <div className="h-[280px] sm:h-[360px] md:h-[430px]">
                <ResponsiveContainer>
                  <RadarChart data={radarData} outerRadius="72%">
                    <PolarGrid stroke="#e3e6f3" />
                    <PolarAngleAxis dataKey="subject" tick={({ payload, x, y, textAnchor, index }) => (
                      <text x={x} y={payload.value.includes('Cloud') ? y + 8 : y} textAnchor={textAnchor} fill="#60709a" fontSize={11} fontWeight="bold">
                        {payload.value}
                      </text>
                    )} />
                    <PolarRadiusAxis angle={90} domain={[0, 100]} tick={{ fill: '#7b86a8', fontSize: 10 }} />
                    <Radar dataKey="value" stroke="#6d54f7" fill="#6d54f7" fillOpacity={0.22} strokeWidth={2} />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
              <div className="hidden md:block space-y-8">
                {skills.slice(0, 4).map((skill) => <SkillButton key={skill.key} skill={skill} active={selectedKey === skill.key} onClick={() => setSelectedKey(skill.key)} />)}
              </div>
            </div>

            {/* Mobile Skill Selection Grid */}
            <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 gap-2.5 md:hidden">
              {skills.map((skill) => (
                <SkillButton
                  key={skill.key}
                  skill={skill}
                  active={selectedKey === skill.key}
                  onClick={() => setSelectedKey(skill.key)}
                />
              ))}
            </div>

            <div className="mt-5 flex flex-wrap justify-center gap-3 rounded-lg border border-slate-200 p-3 text-[11px] sm:text-xs font-bold text-muted">
              <span>● Strong (75-100%)</span><span>● Moderate (50-74%)</span><span>● Developing (25-49%)</span><span>● Needs Focus (0-24%)</span>
            </div>
          </Card>
        </div>

        <Card className="border-primary/25 bg-gradient-to-br from-white to-violetSoft/40 h-fit">
          <div className="flex flex-col sm:flex-row sm:items-center gap-3">
            <div className="flex items-center gap-3">
              <span className="h-5 w-5 rounded-full bg-primary shadow-lg shadow-primary/30 shrink-0" />
              <h2 className="text-2xl sm:text-3xl font-black text-primary leading-tight">{selected.name}</h2>
            </div>
            <div className="sm:ml-auto flex items-center justify-between sm:justify-end gap-3 text-xl sm:text-2xl font-black text-primary">
              <span>{selected.score}%</span>
              <Badge>{selected.badge}</Badge>
            </div>
          </div>
          <div className="mt-8 rounded-lg bg-violetSoft p-4 sm:p-5 leading-7 text-sm sm:text-base"><b>AI Summary:</b> {selected.summary}</div>
          <div className="mt-7 flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-base sm:text-lg font-black">
            <span>Evidence that supports this skill</span>
            <span className="text-xs sm:text-sm text-emerald-600 font-bold">• Confidence: High</span>
          </div>
          <div className="mt-5 space-y-4">
            {selected.evidence.map((item, index) => (
              <div key={item.title} className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
                <div className="hidden sm:block h-28 w-36 shrink-0 rounded-lg bg-gradient-to-br from-slate-900 to-slate-700 p-3 text-[10px] text-cyan-200">
                  <div className="mb-3 h-2 w-20 rounded bg-cyan-400" />{Array.from({ length: 5 }).map((_, i) => <div key={i} className="mt-2 h-1.5 rounded bg-white/20" />)}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-base sm:text-lg font-black leading-snug">{item.title}</h3>
                    <Badge tone={item.impact === 'High' ? 'green' : 'orange'} className="shrink-0">{item.impact}</Badge>
                  </div>
                  <p className="mt-2 leading-6 text-xs sm:text-sm text-muted">{item.description}</p>
                  <div className="mt-3 flex flex-wrap gap-1.5">{item.tags.map((tag) => <Badge key={tag} tone="gray" className="text-[10px]">{tag}</Badge>)}</div>
                </div>
                <ChevronRight className="hidden sm:block text-muted shrink-0" />
              </div>
            ))}
          </div>
          <div className="mt-7 rounded-xl border border-amber-200 bg-amber-50 p-4 sm:p-5">
            <h3 className="flex items-center justify-between text-base sm:text-lg font-black">What's missing? <Lightbulb className="text-amber-500" /></h3>
            <ul className="mt-3 space-y-2 text-xs sm:text-sm text-muted">{selected.missing.map((item) => <li key={item}>• {item}</li>)}</ul>
          </div>
        </Card>
      </div>
    </div>
  );
}

function SkillButton({ skill, active, onClick }) {
  return (
    <button onClick={onClick} className={`w-full rounded-lg border px-3 py-3 text-center font-black transition ${active ? 'border-primary bg-violetSoft text-primary shadow-sm' : 'border-transparent text-ink hover:border-primary/30 hover:bg-white'}`}>
      <span className="block text-sm">{skill.name}</span>
      <span className="block text-xl">{skill.score}%</span>
    </button>
  );
}
