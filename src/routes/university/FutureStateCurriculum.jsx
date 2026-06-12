import {
  AlertTriangle,
  ArrowRight,
  BarChart3,
  BookOpenCheck,
  CalendarDays,
  ChevronDown,
  ChevronRight,
  Cloud,
  Code2,
  Database,
  GraduationCap,
  Info,
  RefreshCw,
  Sparkles,
  User,
  UsersRound,
  X,
} from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import Badge from '../../components/Badge.jsx';
import Button from '../../components/Button.jsx';
import Card from '../../components/Card.jsx';

const coverageRows = [
  ['Programming Fundamentals', 85, 82, 3, 'Good'],
  ['Database & SQL', 78, 76, 2, 'Good'],
  ['AI / LLM / RAG', 80, 45, 35, 'High'],
  ['Cloud Deployment', 76, 38, 38, 'High'],
  ['DevOps / CI-CD', 70, 30, 40, 'High'],
  ['Testing & QA', 65, 35, 30, 'High'],
  ['Cybersecurity Basics', 58, 56, 2, 'Medium'],
  ['Soft Skills & Communication', 73, 66, 7, 'Good'],
];

const priorityGaps = [
  ['DevOps / CI-CD', '70%', '30%', '40%', '↑ 40% vs last year', User],
  ['Cloud Deployment', '76%', '38%', '38%', '↑ 35% vs last year', Cloud],
  ['AI / LLM / RAG', '80%', '45%', '35%', '↑ 28% vs last year', Sparkles],
  ['Testing & QA', '65%', '35%', '30%', '↑ 22% vs last year', Code2],
];

const courseAlignmentData = [
  {
    id: 'course-1',
    title: 'Distributed Computer Systems',
    code: 'UCCD3113',
    year: 'Year 3',
    marketDemand: 'Very High',
    alignment: 25,
    gaps: ['Cloud', 'Microservices', 'Docker', 'Kubernetes', 'Real-time Systems'],
    extraGapsCount: 2,
    updates: [
      'Add cloud-native architecture, microservices design, and containerization.',
      'Include real-time system development using WebSocket / message queues.'
    ],
    assessments: [
      'Build and deploy a microservices application using Docker & Kubernetes.',
      'Implement real-time feature and monitor system performance.'
    ],
    skillsAddressed: ['Cloud', 'Microservices', 'Docker', 'Kubernetes', 'Real-time Systems', 'System Monitoring', 'Scalability'],
    priority: 'Very High',
    impact: 'High'
  },
  {
    id: 'course-2',
    title: 'Server-Side Web Applications Development',
    code: 'UCCD3243',
    year: 'Year 3',
    marketDemand: 'Very High',
    alignment: 30,
    gaps: ['REST API', 'Authentication (JWT)', 'DevOps', 'CI/CD'],
    extraGapsCount: 1,
    updates: [
      'Integrate RESTful API design standards and JWT token authentication.',
      'Add basic CI/CD pipeline automation setups to assignments.'
    ],
    assessments: [
      'Develop and deploy a secure backend API featuring token authentication.',
      'Create automated GitHub Actions to test and lint application code.'
    ],
    skillsAddressed: ['REST API', 'Authentication', 'JWT', 'DevOps', 'CI/CD', 'Automated Testing'],
    priority: 'Very High',
    impact: 'High'
  },
  {
    id: 'course-3',
    title: 'Algorithms Analysis',
    code: 'UCCC2063',
    year: 'Year 2',
    marketDemand: 'High',
    alignment: 55,
    gaps: ['LeetCode Style Problem Solving', 'System Design'],
    extraGapsCount: 0,
    updates: [
      'Incorporate algorithmic problem-solving patterns (sliding window, two pointers).',
      'Add foundational system design principles and trade-offs.'
    ],
    assessments: [
      'Implement optimized algorithms for data-heavy structures.',
      'Conduct code optimization exercises on complexity bounds.'
    ],
    skillsAddressed: ['LeetCode', 'Problem Solving', 'Algorithms', 'System Design', 'Optimization'],
    priority: 'High',
    impact: 'High'
  },
  {
    id: 'course-4',
    title: 'Database Technology',
    code: 'UCCD2303',
    year: 'Year 2',
    marketDemand: 'High',
    alignment: 60,
    gaps: ['NoSQL', 'MongoDB', 'Redis', 'Data Modeling'],
    extraGapsCount: 0,
    updates: [
      'Introduce NoSQL schema design alongside relational database paradigms.',
      'Cover vector databases and memory caching concepts.'
    ],
    assessments: [
      'Design a hybrid data model using both SQL and NoSQL database layers.',
      'Implement query optimization and caching using Redis.'
    ],
    skillsAddressed: ['NoSQL', 'MongoDB', 'Redis', 'Data Modeling', 'SQL', 'Caching'],
    priority: 'High',
    impact: 'Medium'
  },
  {
    id: 'course-5',
    title: 'Cybersecurity',
    code: 'UCCN1223',
    year: 'Year 2',
    marketDemand: 'High',
    alignment: 70,
    gaps: ['Ethical Hacking', 'Network Security', 'Cloud Security'],
    extraGapsCount: 0,
    updates: [
      'Add cloud environment security controls and compliance practices.',
      'Introduce penetration testing fundamentals and network firewall configs.'
    ],
    assessments: [
      'Perform security vulnerability scanning and patch implementation.',
      'Configure secure VPC networks and IAM policies in a lab simulation.'
    ],
    skillsAddressed: ['Ethical Hacking', 'Network Security', 'Cloud Security', 'IAM', 'Vulnerability'],
    priority: 'Medium',
    impact: 'High'
  },
  {
    id: 'course-6',
    title: 'Object-Oriented Programming',
    code: 'UCCD2044',
    year: 'Year 2',
    marketDemand: 'Medium',
    alignment: 80,
    gaps: ['Clean Code', 'Design Patterns'],
    extraGapsCount: 0,
    updates: [
      'Enforce SOLID principles and common structural/creational design patterns.',
      'Incorporate refactoring techniques into weekly laboratory classes.'
    ],
    assessments: [
      'Refactor legacy spaghetti code into extensible OOP code structures.',
      'Design a UML diagram mapping appropriate architectural patterns.'
    ],
    skillsAddressed: ['Clean Code', 'Design Patterns', 'OOP', 'SOLID', 'Refactoring'],
    priority: 'Medium',
    impact: 'Medium'
  },
  {
    id: 'course-7',
    title: 'Programming Concepts & Practices',
    code: 'UCCD1004',
    year: 'Year 1',
    marketDemand: 'Medium',
    alignment: 90,
    gaps: ['- No major missing skills'],
    extraGapsCount: 0,
    updates: [
      'Provide introductory debugging techniques and git fundamentals.'
    ],
    assessments: [
      'Demonstrate basic debugging skills and submit code via local Git repositories.'
    ],
    skillsAddressed: ['Programming', 'Debugging', 'Git', 'Clean Code'],
    priority: 'Low',
    impact: 'Low'
  }
];

export default function FutureStateCurriculum() {
  const [selectedCourseId, setSelectedCourseId] = useState('course-1');
  const selectedCourse = courseAlignmentData.find((c) => c.id === selectedCourseId);

  return (
    <div className="space-y-6">
      <Card className="p-0">
        <div className="grid grid-cols-1 overflow-hidden xl:grid-cols-[1.08fr_1.42fr]">
          <div className="p-7">
            <div className="flex items-start gap-5">
              <span className="grid h-16 w-16 shrink-0 place-items-center rounded-full bg-gradient-to-br from-[#5f33e1] to-[#8b5cf6] text-white shadow-lg shadow-primary/20">
                <GraduationCap size={32} />
              </span>
              <div>
                <div className="text-sm font-black text-[#24366f]">Programme</div>
                <h2 className="mt-1 text-2xl font-black text-ink">Bachelor of Computer Science</h2>
                <div className="mt-1 text-sm font-bold text-[#405082]">UTAR</div>
                <Badge tone="purple" className="mt-2">Final Year Cohort</Badge>
              </div>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-5 lg:grid-cols-4">
              <ProgrammeMeta icon={UsersRound} label="Market Data Source" value="10,000+" helper="Job Postings Analyzed" />
              <ProgrammeMeta icon={RefreshCw} label="Last Updated" value="30 May" helper="2026" />
              <ProgrammeMeta icon={CalendarDays} label="Curriculum Version" value="2025.1" />
              <ProgrammeMeta icon={BarChart3} label="Compared To" value="2024" helper="Cohort" />
            </div>
          </div>

          <div className="grid grid-cols-2 divide-x divide-y divide-slate-100 p-0 lg:grid-cols-4 lg:divide-y-0">
            <SummaryMetric label="Overall Alignment Score" value="68%" helper="+6% vs last year" tone="green" progress />
            <SummaryMetric label="High Priority Gaps" value="7" helper="Areas to address" tone="red" icon={AlertTriangle} />
            <SummaryMetric label="Recommended Course Updates" value="4" helper="High impact" tone="green" icon={BookOpenCheck} />
            <SummaryMetric label="Skills Monitored" value="28" helper="Across core domains" tone="blue" icon={BarChart3} />
          </div>
        </div>
      </Card>

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-[1fr_1.08fr]">
        <Card>
          <h2 className="flex items-center gap-2 text-lg font-black text-ink">Market Demand vs Curriculum Coverage <Info size={14} className="text-muted" /></h2>
          <p className="mt-1 text-xs font-semibold text-muted">Comparison of industry demand and current curriculum coverage by skill area.</p>
          <div className="mt-5 flex items-center justify-center gap-8 text-xs font-bold text-[#405082]">
            <LegendDot color="#5f33e1" label="Market Demand (Industry)" />
            <LegendDot color="#c4a6ff" label="Current Curriculum Coverage" />
          </div>
          <div className="mt-6 space-y-4">
            {coverageRows.map(([skill, market, current, gap, status]) => (
              <CoverageRow key={skill} skill={skill} market={market} current={current} gap={gap} status={status} />
            ))}
          </div>
          <div className="mt-6 grid grid-cols-6 text-center text-xs font-bold text-[#60709a]">
            <span>0%</span><span>20%</span><span>40%</span><span>60%</span><span>80%</span><span>100%</span>
          </div>
        </Card>

        <Card>
          <h2 className="flex items-center gap-2 text-lg font-black text-ink">High-Priority Curriculum Gaps <Info size={14} className="text-muted" /></h2>
          <p className="mt-1 text-xs font-semibold text-muted">Top skill areas with the largest gaps between industry demand and curriculum coverage.</p>
          <div className="mt-5 overflow-hidden rounded-xl border border-slate-200 bg-white">
            {priorityGaps.map(([skill, demand, coverage, gap, trend, Icon]) => (
              <div key={skill} className="grid grid-cols-[48px_1.5fr_1px_0.7fr_1px_0.8fr_24px] items-center gap-6 border-b border-slate-100 px-6 py-5 last:border-0 hover:bg-slate-50/20 transition-colors">
                <span className="grid h-12 w-12 place-items-center rounded-full bg-violetSoft/40 border border-violet-100 text-primary">
                  <Icon size={20} />
                </span>
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <h3 className="font-black text-ink text-sm leading-none">{skill}</h3>
                    <Badge tone="red" className="text-[10px] py-0.5 px-1.5 font-bold leading-none">High</Badge>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <div className="text-[11px] font-bold text-muted uppercase tracking-wider">Market Demand</div>
                      <div className="text-sm font-black text-ink mt-1 leading-none">{demand}</div>
                    </div>
                    <div>
                      <div className="text-[11px] font-bold text-muted uppercase tracking-wider">Current Coverage</div>
                      <div className="text-sm font-black text-ink mt-1 leading-none">{coverage}</div>
                    </div>
                  </div>
                </div>
                <div className="h-10 border-l border-slate-150" />
                <div className="pl-2">
                  <div className="text-[11px] font-bold text-muted uppercase tracking-wider">Gap</div>
                  <div className="text-lg font-black text-rose-600 mt-1 leading-none">{gap}</div>
                  <div className="text-[10px] font-bold text-emerald-600 flex items-center gap-0.5 mt-2">
                    {trend}
                  </div>
                </div>
                <div className="h-10 border-l border-slate-150" />
                <div className="pl-2">
                  <div className="text-[11px] font-bold text-muted uppercase tracking-wider">Impact on Graduates</div>
                  <div className="mt-2.5">
                    <Badge tone="red" className="font-bold py-1 px-3">High</Badge>
                  </div>
                </div>
                <ChevronRight size={18} className="text-primary/70 hover:text-primary cursor-pointer hover:translate-x-0.5 transition-all" />
              </div>
            ))}
          </div>
          <button className="mt-3 flex w-full items-center justify-center gap-2 text-sm font-black text-primary">
            View All Gaps <ArrowRight size={14} />
          </button>
        </Card>
      </div>

      <div className={`grid grid-cols-1 gap-5 ${selectedCourse ? 'xl:grid-cols-[minmax(0,1fr)_380px]' : 'xl:grid-cols-1'}`}>
        <Card padded={false} className="p-6">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h2 className="flex items-center gap-2 text-lg font-black text-ink">
                Course Alignment Comparison <Info size={14} className="text-muted" />
              </h2>
              <p className="mt-1 text-xs font-semibold text-muted">
                Compare each course in your curriculum against current market demand.
              </p>
            </div>
          </div>

          <div className="mt-6 overflow-x-auto">
            <table className="w-full min-w-[750px] text-left text-sm">
              <thead>
                <tr className="border-b border-slate-100 text-sm font-black text-[#405082]">
                  <th className="pb-3">Course (Your Curriculum)</th>
                  <th className="pb-3">Market Demand</th>
                  <th className="pb-3 pr-8">Alignment</th>
                  <th className="pb-3 pl-4">Gap / Missing Skills</th>
                  <th className="pb-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody>
                {courseAlignmentData.map((course) => {
                  const isSelected = selectedCourseId === course.id;
                  return (
                    <tr
                      key={course.id}
                      onClick={() => setSelectedCourseId(course.id)}
                      className={`border-b border-slate-100 last:border-0 hover:bg-slate-50/50 cursor-pointer transition-colors ${
                        isSelected ? 'bg-violetSoft/40' : ''
                      }`}
                    >
                      <td className="py-4 pr-3">
                        <div className="font-black text-ink text-sm sm:text-base leading-snug">{course.title}</div>
                        <div className="mt-1 text-xs text-muted font-semibold">
                          {course.code} • {course.year}
                        </div>
                      </td>
                      <td className="py-4">
                        <Badge
                          tone={
                            course.marketDemand === 'Very High'
                              ? 'red'
                              : 'orange'
                          }
                          className="font-bold text-xs"
                        >
                          {course.marketDemand}
                        </Badge>
                      </td>
                      <td className="py-4 pr-8">
                        <div className="flex flex-col gap-1.5 justify-center">
                          <span className="text-sm font-black text-ink leading-none">{course.alignment}%</span>
                          <div className="w-20 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                            <div
                              className={`h-full ${
                                course.alignment < 40
                                  ? 'bg-rose-500'
                                  : course.alignment < 70
                                  ? 'bg-orange-500'
                                  : 'bg-emerald-500'
                              }`}
                              style={{ width: `${course.alignment}%` }}
                            />
                          </div>
                        </div>
                      </td>
                      <td className="py-4 pl-4">
                        <div className="text-sm font-semibold text-[#24366f] leading-relaxed">
                          {course.gaps.join(', ')}
                        </div>
                        {course.extraGapsCount > 0 && (
                          <div className="text-xs font-bold text-primary mt-0.5">
                            +{course.extraGapsCount} more
                          </div>
                        )}
                      </td>
                      <td className="py-4 text-right" onClick={(e) => e.stopPropagation()}>
                        <button
                          type="button"
                          onClick={() => setSelectedCourseId(course.id)}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-sm font-black text-[#24366f] hover:bg-slate-50 shadow-sm"
                        >
                          Review Update
                          <ChevronDown size={13} />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="mt-5 border-t border-slate-100 pt-4 flex justify-center">
            <button className="flex items-center gap-2 text-sm font-black text-primary hover:underline">
              View All Courses (32) <ArrowRight size={14} />
            </button>
          </div>
        </Card>

        {selectedCourse && (
          <Card padded={false} className="overflow-hidden rounded-[24px] border border-slate-200 bg-white p-5 xl:sticky xl:top-28 xl:self-start shadow-sm">
            <div className="flex items-start justify-between gap-3">
              <div className="flex gap-3 items-center">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-violetSoft text-primary">
                  <BookOpenCheck size={20} />
                </span>
                <div className="min-w-0">
                  <h3 className="font-black text-ink text-sm leading-snug" title={selectedCourse.title}>
                    {selectedCourse.title}
                  </h3>
                  <p className="text-[11px] font-semibold text-muted mt-0.5">
                    {selectedCourse.code} • {selectedCourse.year}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedCourseId(null)}
                className="text-slate-400 hover:text-primary shrink-0"
              >
                <X size={18} />
              </button>
            </div>

            <div className="mt-5 space-y-5">
              <div>
                <h4 className="text-xs font-black text-ink uppercase tracking-wider">Recommended Syllabus Update</h4>
                <ul className="mt-2.5 space-y-2">
                  {selectedCourse.updates.map((update, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-[11px] font-semibold leading-relaxed text-[#24366f]">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                      {update}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="text-xs font-black text-ink uppercase tracking-wider">Suggested Assessment</h4>
                <ul className="mt-2.5 space-y-2">
                  {selectedCourse.assessments.map((assessment, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-[11px] font-semibold leading-relaxed text-[#24366f]">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" />
                      {assessment}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="text-xs font-black text-ink uppercase tracking-wider">Market Skills Addressed</h4>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {selectedCourse.skillsAddressed.map((tag) => (
                    <span key={tag} className="rounded-lg bg-slate-50 border border-slate-100 px-2 py-1 text-[10px] font-bold text-[#405082]">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 pt-2 border-t border-slate-100">
                <div>
                  <div className="text-[10px] font-bold text-muted uppercase tracking-wider">Priority</div>
                  <Badge tone={selectedCourse.priority === 'Very High' ? 'red' : 'orange'} className="mt-1.5 font-bold">
                    {selectedCourse.priority}
                  </Badge>
                </div>
                <div>
                  <div className="text-[10px] font-bold text-muted uppercase tracking-wider">Impact on Graduates</div>
                  <Badge tone={selectedCourse.impact === 'High' ? 'orange' : 'purple'} className="mt-1.5 font-bold">
                    {selectedCourse.impact}
                  </Badge>
                </div>
              </div>

              <div className="pt-2">
                <Link to={`/university/future-state-curriculum/${selectedCourse.id}`} className="block w-full">
                  <Button className="w-full rounded-xl py-3 text-xs justify-center gap-2">
                    View Full Improvement Plan <ArrowRight size={14} />
                  </Button>
                </Link>
              </div>
            </div>
          </Card>
        )}
      </div>
    </div>
  );
}

function ProgrammeMeta({ icon: Icon, label, value, helper }) {
  return (
    <div className="flex gap-3">
      <span className="mt-1 grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-violetSoft text-primary">
        <Icon size={15} />
      </span>
      <div className="min-w-0">
        <div className="text-xs font-black text-muted min-h-[32px] flex items-center leading-tight">{label}</div>
        <div className="mt-1.5 text-sm font-black text-ink whitespace-nowrap">{value}</div>
        {helper && <div className="text-xs font-bold text-muted whitespace-nowrap mt-0.5">{helper}</div>}
      </div>
    </div>
  );
}

function SummaryMetric({ label, value, helper, tone, icon: Icon, progress = false }) {
  const iconClasses = {
    green: 'bg-emerald-50 text-emerald-600',
    red: 'bg-rose-50 text-rose-500',
    blue: 'bg-blue-50 text-blue-600',
  };

  return (
    <div className="py-8 px-6 flex flex-col justify-center h-full">
      <div>
        <div className="text-xs font-black text-[#24366f] min-h-[32px] flex items-center leading-tight">{label}</div>
        <div className={`mt-4 text-4xl font-black ${tone === 'green' ? 'text-emerald-600' : 'text-ink'}`}>{value}</div>
        <div className="mt-2 text-sm font-bold text-[#24366f]">{helper}</div>
      </div>
      <div>
        {progress ? (
          <div className="mt-6 h-1.5 overflow-hidden rounded-full bg-slate-200 w-full">
            <div className="h-full w-[68%] rounded-full bg-primary" />
          </div>
        ) : (
          Icon ? (
            <span className={`mt-4 grid h-9 w-9 place-items-center rounded-lg ${iconClasses[tone]}`}><Icon size={18} /></span>
          ) : (
            <div className="h-9" />
          )
        )}
      </div>
    </div>
  );
}

function CoverageRow({ skill, market, current, gap, status }) {
  return (
    <div className="grid grid-cols-[190px_1fr_54px_64px] items-center gap-4 text-sm">
      <div className="font-bold text-[#24366f]">{skill}</div>
      <div className="relative h-6">
        <div className="absolute left-0 right-0 top-1 h-2.5 rounded-full bg-slate-100" />
        <div className="absolute left-0 top-1 h-2.5 rounded-full bg-primary" style={{ width: `${market}%` }} />
        <div className="absolute left-0 top-3.5 h-2 rounded-full bg-[#c4a6ff]" style={{ width: `${current}%` }} />
        <div className="absolute -bottom-4 left-0 right-0 grid grid-cols-5">
          {Array.from({ length: 5 }).map((_, index) => <span key={index} className="h-6 border-l border-slate-100 last:border-r" />)}
        </div>
      </div>
      <div className="text-right text-sm font-black text-ink">{gap}%</div>
      <Badge tone={status === 'Good' ? 'green' : status === 'High' ? 'red' : 'orange'} className="justify-center">{status}</Badge>
    </div>
  );
}

function LegendDot({ color, label }) {
  return (
    <span className="inline-flex items-center gap-2">
      <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: color }} />
      {label}
    </span>
  );
}
