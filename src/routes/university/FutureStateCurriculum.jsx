import React, { useState, useEffect } from 'react';
import { 
  AlertTriangle, 
  TrendingUp, 
  BookOpen, 
  RefreshCw, 
  Info, 
  ChevronDown, 
  Download, 
  Code2, 
  Cloud, 
  Cpu, 
  Database, 
  ShieldAlert, 
  ArrowRight,
  ArrowUpRight,
  Sparkles,
  Target,
  UsersRound
} from 'lucide-react';
import { 
  PolarAngleAxis, 
  PolarGrid, 
  PolarRadiusAxis, 
  Radar, 
  RadarChart, 
  ResponsiveContainer, 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  Tooltip
} from 'recharts';
import Card from '../../components/Card.jsx';
import Badge from '../../components/Badge.jsx';
import ProgressBar from '../../components/ProgressBar.jsx';
import Button from '../../components/Button.jsx';

// Icon Map for skills in the table
const skillIconMap = {
  'RAG / Vector Database': Database,
  'Cloud Deployment': Cloud,
  'DevOps & CI/CD': Cpu,
  'REST API & Auth': Code2,
  'Data Engineering': Database,
  'Testing & Quality Assurance': Code2,
  'Cybersecurity Essentials': ShieldAlert,
};

const radarData = [
  { subject: 'AI / Machine Learning & LLM', market: 95, coverage: 15 },
  { subject: 'Cloud & DevOps', market: 85, coverage: 30 },
  { subject: 'Data Engineering & Analytics', market: 78, coverage: 35 },
  { subject: 'Cybersecurity', market: 72, coverage: 50 },
  { subject: 'Software Engineering Practices', market: 65, coverage: 25 },
  { subject: 'Modern Web Development', market: 80, coverage: 25 },
];

const trendData = [
  { name: 'Dec 2025', score: 48 },
  { name: 'Jan 2026', score: 52 },
  { name: 'Feb 2026', score: 55 },
  { name: 'Mar 2026', score: 58 },
  { name: 'Apr 2026', score: 60 },
  { name: 'May 2026', score: 62 },
];

const skillGapsData = [
  {
    skill: 'RAG / Vector Database',
    subtext: 'LangChain, Pinecone, FAISS',
    demand: 'Very High',
    coverage: 15,
    gap: 85,
    priority: 'High',
  },
  {
    skill: 'Cloud Deployment',
    subtext: 'AWS, GCP, Serverless',
    demand: 'Very High',
    coverage: 30,
    gap: 70,
    priority: 'High',
  },
  {
    skill: 'DevOps & CI/CD',
    subtext: 'Docker, Kubernetes, GitHub Actions',
    demand: 'High',
    coverage: 25,
    gap: 75,
    priority: 'High',
  },
  {
    skill: 'REST API & Auth',
    subtext: 'RESTful API, JWT, OAuth',
    demand: 'High',
    coverage: 40,
    gap: 60,
    priority: 'High',
  },
  {
    skill: 'Data Engineering',
    subtext: 'ETL, Data Pipeline, SQL Optimization',
    demand: 'High',
    coverage: 35,
    gap: 65,
    priority: 'Medium',
  },
  {
    skill: 'Testing & Quality Assurance',
    subtext: 'Unit Test, Integration Test, TDD',
    demand: 'Medium',
    coverage: 45,
    gap: 55,
    priority: 'Medium',
  },
  {
    skill: 'Cybersecurity Essentials',
    subtext: 'OWASP, Network Security, IAM',
    demand: 'Medium',
    coverage: 50,
    gap: 50,
    priority: 'Medium',
  },
];

const recommendationsData = [
  {
    title: 'Add Vector Database & RAG Application Module',
    impact: 'High Impact',
    impactTone: 'green',
    description: 'Market demand for RAG applications is surging. Students should learn retrieval pipelines, embeddings, and vector search.',
    suggestion: 'AI Elective / Data Engineering',
    num: 1,
  },
  {
    title: 'Enhance Cloud Deployment Laboratory',
    impact: 'High Impact',
    impactTone: 'green',
    description: 'Strengthen hands-on cloud deployment using AWS/GCP, containerization and serverless architectures.',
    suggestion: 'Distributed Systems Lab',
    num: 2,
  },
  {
    title: 'Integrate DevOps & CI/CD Practices in Projects',
    impact: 'Medium Impact',
    impactTone: 'orange',
    description: 'Introduce CI/CD pipelines, automated testing and version control workflows in final year projects.',
    suggestion: 'Final Year Project',
    num: 3,
  },
];

export default function FutureStateCurriculum() {
  const [programme, setProgramme] = useState('Bachelor of Computer Science');
  const [dataSource, setDataSource] = useState('Jobs & Industry Data (Talentbank)');
  const [activeTab, setActiveTab] = useState('Market vs Curriculum Overview');
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const tabs = [
    'Market vs Curriculum Overview',
    'Skill Gap Analysis',
    'Course Impact',
    'Teaching Recommendations',
    'Future Curriculum Plan'
  ];

  return (
    <div className="space-y-7">
      {/* Header Panel */}
      <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black text-ink">Future-State Curriculum Dashboard</h1>
          <p className="mt-1 text-sm sm:text-base text-muted">Align your curriculum with real-time market demand and design future-ready programs.</p>
        </div>
        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <div className="flex items-center justify-between rounded-lg border border-slate-200 bg-white shadow-sm h-14 w-60 px-4">
            <div>
              <div className="text-[10px] font-bold text-muted uppercase tracking-wider">Programme</div>
              <div className="mt-0.5 text-xs font-black text-ink">{programme}</div>
            </div>
            <ChevronDown size={16} className="text-muted shrink-0" />
          </div>
          <div className="flex items-center justify-between rounded-lg border border-slate-200 bg-white shadow-sm h-14 w-64 px-4">
            <div>
              <div className="text-[10px] font-bold text-muted uppercase tracking-wider">Data Source</div>
              <div className="mt-0.5 text-xs font-black text-ink">{dataSource}</div>
            </div>
            <ChevronDown size={16} className="text-muted shrink-0" />
          </div>
          <Button variant="outline" className="flex items-center gap-2 h-14 px-5 border-slate-200 text-ink text-sm font-bold shadow-sm bg-white hover:bg-slate-50">
            <Download size={16} className="text-muted" />
            <span>Export</span>
          </Button>
        </div>
      </div>

      {/* Top 5 Metrics Cards Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
        {/* Card 1: Overall Alignment Score */}
        <Card className="flex items-center gap-4 hover:shadow-md transition-shadow duration-300">
          {/* Custom SVG Circular Progress Ring */}
          <div className="relative w-16 h-16 shrink-0 flex items-center justify-center">
            <svg className="w-full h-full transform -rotate-90">
              <circle
                cx="32"
                cy="32"
                r="26"
                className="stroke-slate-100 fill-none"
                strokeWidth="5"
              />
              <circle
                cx="32"
                cy="32"
                r="26"
                className="stroke-primary fill-none"
                strokeWidth="5"
                strokeDasharray={2 * Math.PI * 26}
                strokeDashoffset={2 * Math.PI * 26 * (1 - 0.62)}
                strokeLinecap="round"
              />
            </svg>
            <span className="absolute text-[13px] font-black text-ink">62%</span>
          </div>
          <div className="min-w-0 flex-1">
            <div className="text-xs font-bold text-slate-500 uppercase tracking-wider leading-tight">Overall Alignment Score</div>
            <div className="mt-1 flex items-center gap-1.5">
              <span className="text-xs font-bold bg-amber-50 text-amber-600 px-2 py-0.5 rounded">Moderate</span>
            </div>
            <div className="mt-1.5 text-[11px] font-semibold text-emerald-600 flex items-center gap-0.5">
              <span>↑ 8% vs last review</span>
            </div>
          </div>
        </Card>

        {/* Card 2: High Priority Gaps */}
        <Card className="flex items-center gap-4 hover:shadow-md transition-shadow duration-300">
          <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-rose-50 text-rose-500">
            <AlertTriangle size={24} />
          </div>
          <div className="min-w-0 flex-1">
            <div className="text-4xl font-black text-ink leading-none">8</div>
            <div className="mt-1 text-xs font-bold text-slate-500 uppercase tracking-wider leading-tight">High Priority Gaps</div>
            <div className="mt-1.5 text-[11px] font-bold text-rose-600">Require immediate action</div>
          </div>
        </Card>

        {/* Card 3: Market Skills Rising */}
        <Card className="flex items-center gap-4 hover:shadow-md transition-shadow duration-300">
          <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-amber-50 text-amber-500">
            <TrendingUp size={24} />
          </div>
          <div className="min-w-0 flex-1">
            <div className="text-4xl font-black text-ink leading-none">12</div>
            <div className="mt-1 text-xs font-bold text-slate-500 uppercase tracking-wider leading-tight">Market Skills Rising</div>
            <div className="mt-1.5 text-[11px] font-semibold text-slate-500">High growth demand</div>
          </div>
        </Card>

        {/* Card 4: Recommended Updates */}
        <Card className="flex items-center gap-4 hover:shadow-md transition-shadow duration-300">
          <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-emerald-50 text-emerald-500">
            <BookOpen size={24} />
          </div>
          <div className="min-w-0 flex-1">
            <div className="text-4xl font-black text-ink leading-none">5</div>
            <div className="mt-1 text-xs font-bold text-slate-500 uppercase tracking-wider leading-tight">Recommended Updates</div>
            <div className="mt-1.5 text-[11px] font-semibold text-slate-500">Across 7 courses</div>
          </div>
        </Card>

        {/* Card 5: Active Job Postings */}
        <Card className="flex items-center gap-4 hover:shadow-md transition-shadow duration-300">
          <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-blue-50 text-blue-500">
            <UsersRound size={24} />
          </div>
          <div className="min-w-0 flex-1">
            <div className="text-4xl font-black text-ink leading-none">243</div>
            <div className="mt-1 text-xs font-bold text-slate-500 uppercase tracking-wider leading-tight">Active Job Postings</div>
            <div className="mt-1.5 text-[11px] font-semibold text-slate-500">Analyzed this month</div>
          </div>
        </Card>
      </div>

      {/* Sub-Tabs Nav Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white/90 p-1.5 shadow-sm">
        <div className="flex flex-wrap items-center gap-x-1.5 gap-y-1">
          {tabs.map((tab) => {
            const active = activeTab === tab;
            return (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`relative rounded-lg px-4 py-2.5 text-xs sm:text-sm font-bold transition-all duration-300 focus:outline-none ${
                  active 
                    ? 'bg-white text-primary shadow-sm after:absolute after:bottom-0 after:left-4 after:right-4 after:h-0.5 after:rounded-full after:bg-primary' 
                    : 'text-slate-500 hover:text-primary hover:bg-slate-50'
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>
        <div className="flex items-center gap-2 self-end sm:self-center shrink-0 pr-1">
          <span className="rounded-lg bg-slate-50 px-3 py-2 text-xs font-bold text-slate-500">Last updated: 30 May 2026</span>
          <button className="p-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 transition-colors shadow-sm text-slate-500">
            <RefreshCw size={12} />
          </button>
        </div>
      </div>

      {/* Tab Contents */}
      {activeTab === 'Market vs Curriculum Overview' ? (
        <div className="grid grid-cols-1 xl:grid-cols-[1.1fr_1.3fr] gap-7 items-start">
          {/* Left Column: Charts */}
          <div className="space-y-7 min-w-0">
            {/* Supply-Demand Gap Radar Chart */}
            <Card>
              <div className="flex items-start gap-2.5">
                <div>
                  <h2 className="flex items-center gap-1.5 text-lg font-bold text-ink leading-snug">
                    Supply-Demand Gap Radar
                    <Info size={14} className="text-slate-300 cursor-help" />
                  </h2>
                  <p className="text-xs text-muted mt-0.5">Compare market demand vs current syllabus coverage</p>
                </div>
              </div>

              {/* Radar Chart Visual */}
              <div className="mt-8 w-full relative" style={{ height: '360px' }}>
                {isMounted && (
                  <ResponsiveContainer width="100%" height="100%">
                    <RadarChart cx="50%" cy="50%" outerRadius="75%" data={radarData}>
                      <PolarGrid stroke="#e2e8f0" />
                      <PolarAngleAxis 
                        dataKey="subject" 
                        tick={{ fill: '#64748b', fontSize: 10, fontWeight: '600' }}
                      />
                      <PolarRadiusAxis 
                        angle={30} 
                        domain={[0, 100]} 
                        tick={{ fill: '#94a3b8', fontSize: 8 }}
                      />
                      <Radar 
                        name="Market Demand" 
                        dataKey="market" 
                        stroke="#5f33e1" 
                        fill="#5f33e1" 
                        fillOpacity={0.08}
                        strokeWidth={2}
                        isAnimationActive={false}
                      />
                      <Radar 
                        name="Current Syllabus Coverage" 
                        dataKey="coverage" 
                        stroke="#ec4899" 
                        fill="#ec4899" 
                        fillOpacity={0.12} 
                        strokeWidth={2}
                        strokeDasharray="4 4"
                        isAnimationActive={false}
                      />
                    </RadarChart>
                  </ResponsiveContainer>
                )}
              </div>

              {/* Legend Row */}
              <div className="mt-4 flex justify-center items-center gap-8 text-xs font-semibold text-slate-500">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-0.5 bg-[#5f33e1] relative flex items-center justify-center shrink-0">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#5f33e1] absolute" />
                  </span>
                  <span>Market Demand</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-3 h-0.5 border-t-2 border-dashed border-[#ec4899] relative flex items-center justify-center shrink-0">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#ec4899] absolute" />
                  </span>
                  <span>Current Syllabus Coverage</span>
                </div>
              </div>
            </Card>

            {/* Alignment Trend Line Chart */}
            <Card>
              <div className="flex items-center justify-between gap-4">
                <div>
                  <h2 className="flex items-center gap-1.5 text-lg font-bold text-ink leading-snug">
                    Alignment Trend
                    <Info size={14} className="text-slate-300 cursor-help" />
                  </h2>
                </div>
                <div className="flex items-center justify-between rounded-lg border border-slate-200 bg-white shadow-sm px-3 py-1.5 text-xs font-bold gap-2 select-none">
                  <span className="text-slate-600">Last 6 months</span>
                  <ChevronDown size={14} className="text-muted" />
                </div>
              </div>

              {/* Line Chart Visual */}
              <div className="mt-8 w-full relative" style={{ height: '240px' }}>
                {isMounted && (
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={trendData} margin={{ top: 15, right: 15, left: -25, bottom: 5 }}>
                      <XAxis 
                        dataKey="name" 
                        axisLine={false} 
                        tickLine={false} 
                        tick={{ fill: '#64748b', fontSize: 11, fontWeight: '600' }}
                      />
                      <YAxis 
                        domain={[0, 100]} 
                        axisLine={false} 
                        tickLine={false} 
                        tick={{ fill: '#94a3b8', fontSize: 10 }}
                        tickFormatter={(v) => `${v}%`}
                      />
                      <Tooltip 
                        formatter={(v) => [`${v}%`, 'Alignment Score']}
                        contentStyle={{ borderRadius: '12px', border: '1px solid #e2e8f0', boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}
                      />
                      <Line 
                        type="monotone" 
                        dataKey="score" 
                        stroke="#5f33e1" 
                        strokeWidth={3}
                        dot={{ r: 5, fill: '#5f33e1', stroke: '#ffffff', strokeWidth: 2 }}
                        activeDot={{ r: 7 }}
                        isAnimationActive={false}
                        label={({ x, y, value }) => (
                          <text x={x} y={y - 10} fill="#5f33e1" fontSize={11} fontWeight="bold" textAnchor="middle">
                            {value}%
                          </text>
                        )}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                )}
              </div>

              {/* Legend Below */}
              <div className="mt-4 flex justify-center items-center gap-2 text-xs font-semibold text-slate-500">
                <span className="w-3 h-0.5 bg-[#5f33e1] relative flex items-center justify-center shrink-0">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#5f33e1] absolute" />
                </span>
                <span>Overall Alignment Score</span>
              </div>
            </Card>
          </div>

          {/* Right Column: Tables and recommendations */}
          <div className="space-y-7 min-w-0">
            {/* Top Skill Gaps Widget Card */}
            <Card className="overflow-hidden">
              <div className="flex items-center justify-between pb-4">
                <div>
                  <h2 className="flex items-center gap-1.5 text-lg font-bold text-ink leading-snug">
                    Top Skill Gaps (Market Demand vs Current Coverage)
                    <Info size={14} className="text-slate-300 cursor-help" />
                  </h2>
                </div>
                <button className="text-xs font-bold text-primary hover:underline flex items-center gap-0.5">
                  <span>View all gaps</span>
                  <ArrowUpRight size={14} />
                </button>
              </div>

              {/* Custom High-Fidelity Table */}
              <div className="mt-3 overflow-x-auto">
                <table className="w-full border-collapse text-left text-xs sm:text-sm">
                  <thead>
                    <tr className="border-b border-slate-100 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                      <th className="pb-3 text-left">Skill / Competency</th>
                      <th className="pb-3 text-center">Market Demand</th>
                      <th className="pb-3 text-left pl-4">Current Coverage</th>
                      <th className="pb-3 text-center">Gap</th>
                      <th className="pb-3 text-center">Priority</th>
                    </tr>
                  </thead>
                  <tbody>
                    {skillGapsData.map((row) => {
                      const Icon = skillIconMap[row.skill] || Code2;
                      return (
                        <tr key={row.skill} className="border-b border-slate-100/50 last:border-b-0 hover:bg-slate-50/50 transition-colors">
                          {/* Skill Name Column */}
                          <td className="py-3.5 pr-2">
                            <div className="flex items-start gap-2.5">
                              <span className="flex items-center justify-center w-7 h-7 rounded-lg bg-violetSoft text-primary shrink-0 mt-0.5">
                                <Icon size={14} />
                              </span>
                              <div className="min-w-0">
                                <div className="font-bold text-ink leading-tight">{row.skill}</div>
                                <div className="text-[11px] text-slate-400 mt-0.5 truncate max-w-[150px] sm:max-w-xs">{row.subtext}</div>
                              </div>
                            </div>
                          </td>
                          {/* Market Demand Column */}
                          <td className="py-3.5 text-center">
                            <Badge 
                              tone={
                                row.demand === 'Very High' 
                                  ? 'red' 
                                  : row.demand === 'High' 
                                    ? 'orange' 
                                    : 'gray'
                              }
                              className="text-[10px]"
                            >
                              {row.demand}
                            </Badge>
                          </td>
                          {/* Current Coverage Progress bar */}
                          <td className="py-3.5 pl-4 pr-3 min-w-[120px]">
                            <div className="flex items-center gap-3">
                              <ProgressBar value={row.coverage} tone="primary" className="h-1.5 flex-1" />
                              <span className="font-bold text-xs text-slate-600 shrink-0">{row.coverage}%</span>
                            </div>
                          </td>
                          {/* Gap Column */}
                          <td className="py-3.5 text-center">
                            <span className="font-black text-rose-600">{row.gap}%</span>
                          </td>
                          {/* Priority Column */}
                          <td className="py-3.5 text-center">
                            <Badge 
                              tone={row.priority === 'High' ? 'red' : 'orange'}
                              className="text-[10px] uppercase font-black"
                            >
                              {row.priority}
                            </Badge>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </Card>

            {/* AI-Powered Teaching Recommendations */}
            <Card>
              <div className="flex items-center justify-between pb-4">
                <div>
                  <h2 className="flex items-center gap-1.5 text-lg font-bold text-ink leading-snug">
                    AI-Powered Teaching Recommendations
                    <Info size={14} className="text-slate-300 cursor-help" />
                  </h2>
                </div>
                <button className="text-xs font-bold text-primary hover:underline flex items-center gap-0.5">
                  <span>View all recommendations</span>
                  <ArrowUpRight size={14} />
                </button>
              </div>

              {/* 3 recommendations layout grid */}
              <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4">
                {recommendationsData.map((item) => (
                  <div key={item.title} className="rounded-xl border border-slate-100 bg-white p-4 shadow-[0_4px_16px_rgba(21,17,65,0.02)] hover:shadow-md transition-shadow duration-300 flex flex-col justify-between">
                    <div>
                      {/* Top Row: Numeric Bubble, Impact Badge */}
                      <div className="flex items-center justify-between gap-2">
                        <span className={`grid h-7 w-7 place-items-center rounded-full text-xs font-black ${
                          item.num === 1 
                            ? 'bg-emerald-50 text-emerald-700' 
                            : item.num === 2 
                              ? 'bg-blue-50 text-blue-700' 
                              : 'bg-amber-50 text-amber-700'
                        }`}>
                          {item.num}
                        </span>
                        <Badge tone={item.impactTone} className="text-[9px] py-0.5 px-2">
                          {item.impact}
                        </Badge>
                      </div>

                      {/* Title */}
                      <h3 className="mt-3.5 text-[13px] font-black text-ink leading-snug min-h-[36px]">
                        {item.title}
                      </h3>
                      {/* Description */}
                      <p className="mt-2 text-xs text-muted leading-relaxed min-h-[72px]">
                        {item.description}
                      </p>
                    </div>

                    {/* Bottom: Recommendation Source link */}
                    <div className="mt-4 pt-3 border-t border-slate-50 flex items-center justify-between text-[10px] font-bold text-primary hover:underline cursor-pointer group">
                      <span>Suggested in: <span className="text-ink font-semibold group-hover:text-primary">{item.suggestion}</span></span>
                      <ArrowRight size={10} className="text-primary shrink-0 transition-transform group-hover:translate-x-0.5" />
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>
      ) : (
        <ComingSoonTab tabName={activeTab} />
      )}

      {/* Footer Info Box */}
      <Card className="border-primary/10 bg-gradient-to-r from-violetSoft/80 via-white to-white">
        <div className="flex flex-col md:flex-row items-center justify-between gap-5">
          <div className="flex items-center gap-3.5">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-violetSoft text-primary shadow-sm">
              <Target size={20} />
            </span>
            <div>
              <h4 className="text-sm font-black text-ink">How It Works</h4>
              <p className="mt-0.5 text-xs sm:text-sm text-slate-500">We analyze 10,000+ active job postings from Talentbank and map required skills to your current syllabus using AI.</p>
            </div>
          </div>
          <Button className="w-full md:w-auto text-xs sm:text-sm font-black flex items-center justify-center gap-1.5 py-3.5 px-6 shadow-md shadow-primary/20 shrink-0">
            <span>Learn More About Methodology</span>
            <ArrowRight size={16} />
          </Button>
        </div>
      </Card>
    </div>
  );
}

function ComingSoonTab({ tabName }) {
  return (
    <Card className="p-12 text-center flex flex-col items-center justify-center min-h-[300px]">
      <Sparkles size={40} className="text-primary/40 animate-bounce" />
      <h3 className="mt-4 text-lg font-black text-ink">{tabName}</h3>
      <p className="mt-1 text-sm text-muted">We are finalizing the capability analysis engine. This tab is coming soon.</p>
    </Card>
  );
}
