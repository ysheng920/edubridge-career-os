import { useEffect, useMemo, useState } from 'react';
import { useParams, useNavigate, Link, useOutletContext } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  ChevronRight,
  ChevronDown,
  Download,
  Check,
  AlertTriangle,
  Sparkles,
  BookOpenCheck,
  Info,
  CalendarDays,
  UsersRound,
  GraduationCap,
  TrendingUp,
  FileText,
  Send,
  Bookmark,
  Share2,
  PlayCircle,
  Database
} from 'lucide-react';
import Badge from '../../components/Badge.jsx';
import Button from '../../components/Button.jsx';
import Card from '../../components/Card.jsx';

// Comprehensive mock data for all courses to provide a rich experience
const detailedCourseData = {
  'course-1': {
    id: 'course-1',
    title: 'Distributed Computer Systems',
    code: 'UCCD3113',
    year: 'Year 3',
    credits: '3 Credit Hours',
    marketDemand: 'Very High',
    alignment: 25,
    gapSeverity: 'Critical',
    demandTrend: '↑ 28% vs last year',
    priority: 'Very High',
    aiDiagnosis: 'The course covers distributed system concepts, but current market demand expects stronger evidence in cloud-native architecture, microservices, Docker, Kubernetes, and real-time system deployment.',
    coveredSkills: [
      'Distributed system concepts',
      'Client-server communication',
      'Networked applications',
      'Basic system coordination',
      'Concurrency & synchronization'
    ],
    missingSkills: [
      'Cloud-native architecture',
      'Microservices design',
      'Docker containerization',
      'Kubernetes orchestration',
      'Real-time system monitoring',
      'Deployment & scalability testing'
    ],
    syllabusModule: 'Add New Applied Module: Cloud-Native Distributed Applications',
    syllabusWeeks: [
      { weeks: 'Week 1-2', topic: 'Microservices architecture fundamentals' },
      { weeks: 'Week 3', topic: 'Docker containerization & docker-compose' },
      { weeks: 'Week 4', topic: 'Service communication (REST API, gRPC)' },
      { weeks: 'Week 5', topic: 'Kubernetes deployment basics' },
      { weeks: 'Week 6', topic: 'Real-time system monitoring & logging' },
      { weeks: 'Week 7', topic: 'Scalability, reliability & fault tolerance case study' },
      { weeks: 'Week 8', topic: 'Project integration & deployment review' }
    ],
    assessmentTitle: 'New Assignment',
    assessmentDesc: 'Build and deploy a microservices-based application using Docker & Kubernetes.',
    assessmentSubmissions: [
      'GitHub repository with clean code',
      'Dockerfile / docker-compose / Kubernetes manifest',
      'API documentation & service communication diagram',
      'Deployment screenshot / live demo (cloud or local)',
      'Monitoring & logging evidence (Grafana/Prometheus etc.)',
      'Reflection report & architecture explanation'
    ],
    assessmentNote: 'This assignment will produce strong evidence for cloud, deployment, and system design skills.',
    marketSkills: [
      { name: 'Cloud Architecture', demand: 'High', current: 20, after: 70 },
      { name: 'Microservices', demand: 'Very High', current: 15, after: 75 },
      { name: 'Docker', demand: 'High', current: 25, after: 80 },
      { name: 'Kubernetes', demand: 'High', current: 10, after: 60 },
      { name: 'Real-time Systems', demand: 'Medium', current: 30, after: 65 },
      { name: 'System Monitoring', demand: 'Medium', current: 25, after: 65 },
      { name: 'Scalability', demand: 'High', current: 20, after: 70 }
    ],
    readinessImpact: [
      { label: 'Cloud & Deployment Readiness', role: '(Cloud Engineer)', value: '+18-25%', subtitle: 'Cohort Improvement' },
      { label: 'Industry Role Fit', role: '(Cloud Engineer)', value: 'Significant', subtitle: 'Improvement' },
      { label: 'Overall Alignment Increase', role: '', value: '+25-30%', subtitle: '' }
    ],
    topRoles: ['Cloud Engineer', 'Backend Developer', 'DevOps Engineer', 'AI Application Developer', 'Software Engineer'],
    implementationPlan: [
      { phase: 'Phase 1: Planning (Week 1-2)', desc: 'Finalize syllabus update & lab resources' },
      { phase: 'Phase 2: Pilot (Week 3-8)', desc: 'Run pilot with one class section' },
      { phase: 'Phase 3: Evaluate (Week 9-10)', desc: 'Collect feedback & refine content' },
      { phase: 'Phase 4: Full Rollout (Next Trimester)', desc: 'Apply to all relevant sections' }
    ],
    effort: 'Medium',
    rollout: 'Next Trimester Pilot',
    sparklineData: [35, 42, 38, 48, 54, 62, 70]
  },
  'course-2': {
    id: 'course-2',
    title: 'Server-Side Web Applications Development',
    code: 'UCCD3243',
    year: 'Year 3',
    credits: '3 Credit Hours',
    marketDemand: 'Very High',
    alignment: 30,
    gapSeverity: 'Critical',
    demandTrend: '↑ 22% vs last year',
    priority: 'Very High',
    aiDiagnosis: 'The course establishes general server-side patterns, but requires modern API design workflows including JWT authorization middleware, automated test frameworks, and Dockerized dev environments.',
    coveredSkills: [
      'HTTP protocol & routing',
      'Database integration (SQL)',
      'MVC architecture patterns',
      'Session management',
      'Server-side templating engines'
    ],
    missingSkills: [
      'REST API standards',
      'Authentication (JWT)',
      'DevOps automation workflows',
      'CI/CD pipeline triggers',
      'Unit & integration testing tools'
    ],
    syllabusModule: 'Add New Applied Module: Secure API Engineering & CI/CD Pipelines',
    syllabusWeeks: [
      { weeks: 'Week 1-2', topic: 'RESTful API best practices & design criteria' },
      { weeks: 'Week 3', topic: 'JWT auth workflow & secure endpoints implementation' },
      { weeks: 'Week 4', topic: 'Middleware development for request/response cycles' },
      { weeks: 'Week 5', topic: 'Introduction to automated testing suites' },
      { weeks: 'Week 6', topic: 'Setting up Git triggers & GitHub Actions' },
      { weeks: 'Week 7', topic: 'Basic container deployment setups' },
      { weeks: 'Week 8', topic: 'API documentation standardizing (OpenAPI/Swagger)' }
    ],
    assessmentTitle: 'New Practical Assignment',
    assessmentDesc: 'Develop a secure backend API featuring token authentication and automated pipeline testing.',
    assessmentSubmissions: [
      'GitHub repository featuring clean API structures',
      'JWT authorization middleware modules',
      'Automated testing workflows run on GitHub Actions',
      'Comprehensive Swagger/OpenAPI documentation schema',
      'Dockerized backend container configs'
    ],
    assessmentNote: 'This assignment will build strong evidence for API, DevOps, and testing competencies.',
    marketSkills: [
      { name: 'REST API', demand: 'Very High', current: 35, after: 85 },
      { name: 'Authentication', demand: 'Very High', current: 20, after: 75 },
      { name: 'JWT Secure Keys', demand: 'High', current: 15, after: 70 },
      { name: 'DevOps', demand: 'High', current: 10, after: 55 },
      { name: 'CI/CD Pipelines', demand: 'High', current: 5, after: 50 },
      { name: 'Automated Testing', demand: 'Medium', current: 15, after: 60 }
    ],
    readinessImpact: [
      { label: 'DevOps & API Readiness', role: '(Backend Engineer)', value: '+20-28%', subtitle: 'Cohort Improvement' },
      { label: 'Industry Role Fit', role: '(API/Backend Developer)', value: 'High', subtitle: 'Improvement' },
      { label: 'Overall Alignment Increase', role: '', value: '+30-35%', subtitle: '' }
    ],
    topRoles: ['Backend Developer', 'API Engineer', 'Full-stack Developer', 'DevOps Analyst'],
    implementationPlan: [
      { phase: 'Phase 1: Planning (Week 1-2)', desc: 'Draft REST API test schemas & repository templates' },
      { phase: 'Phase 2: Pilot (Week 3-8)', desc: 'Run practical tutorials with pilot class' },
      { phase: 'Phase 3: Evaluate (Week 9-10)', desc: 'Analyze GitHub Actions success rates' },
      { phase: 'Phase 4: Full Rollout (Next Trimester)', desc: 'Roll out secure API requirements fully' }
    ],
    effort: 'Medium',
    rollout: 'Next Trimester Pilot',
    sparklineData: [40, 43, 41, 50, 56, 61, 68]
  },
  'course-3': {
    id: 'course-3',
    title: 'Algorithms Analysis',
    code: 'UCCC2063',
    year: 'Year 2',
    credits: '3 Credit Hours',
    marketDemand: 'High',
    alignment: 55,
    gapSeverity: 'Moderate',
    demandTrend: '↑ 15% vs last year',
    priority: 'High',
    aiDiagnosis: 'Students learn abstract asymptotic complexity, but lack practice in standard coding pattern application (sliding window, graph search) and foundational system design tradeoffs.',
    coveredSkills: [
      'Asymptotic notations (Big O)',
      'Sorting & searching mechanisms',
      'Divide and conquer paradigms',
      'Dynamic programming theory',
      'Graph theory basics'
    ],
    missingSkills: [
      'LeetCode-style coding patterns',
      'Sliding window & two-pointer techniques',
      'System design trade-offs',
      'Scalable data structures application',
      'Practical mock interviews'
    ],
    syllabusModule: 'Add Module: Applied Problem Solving & System Architecture Trade-offs',
    syllabusWeeks: [
      { weeks: 'Week 1-2', topic: 'Array & string manipulation techniques' },
      { weeks: 'Week 3', topic: 'Sliding window & two-pointer patterns' },
      { weeks: 'Week 4', topic: 'BFS, DFS & recursive backtracking practices' },
      { weeks: 'Week 5', topic: 'Introduction to vector caching & cache locality' },
      { weeks: 'Week 6', topic: 'System scalability: load balancing & partitioning' },
      { weeks: 'Week 7', topic: 'Technical coding test simulation & evaluation' }
    ],
    assessmentTitle: 'Algorithm Lab Challenge',
    assessmentDesc: 'Complete optimized programming challenges featuring sliding window, DFS/BFS and runtime evaluations.',
    assessmentSubmissions: [
      'GitHub repository with algorithm implementations',
      'Detailed complexity analysis tables',
      'System design case study report',
      'Mock interview coding logs'
    ],
    assessmentNote: 'This assignment directly increases success rates in technical screening interviews.',
    marketSkills: [
      { name: 'Problem Solving', demand: 'Very High', current: 50, after: 85 },
      { name: 'LeetCode Patterns', demand: 'High', current: 20, after: 75 },
      { name: 'Algorithms', demand: 'Very High', current: 60, after: 90 },
      { name: 'System Design', demand: 'High', current: 15, after: 50 },
      { name: 'Optimization', demand: 'Medium', current: 40, after: 75 }
    ],
    readinessImpact: [
      { label: 'Technical Assessment Pass Rate', role: '(All Roles)', value: '+25-35%', subtitle: 'Cohort Improvement' },
      { label: 'Industry Interview Fit', role: '(Software Engineer)', value: 'Significant', subtitle: 'Improvement' },
      { label: 'Overall Alignment Increase', role: '', value: '+20-25%', subtitle: '' }
    ],
    topRoles: ['Software Engineer', 'Frontend Developer', 'Backend Developer', 'AI Analyst'],
    implementationPlan: [
      { phase: 'Phase 1: Planning (Week 1-2)', desc: 'Curate coding platform assignment questions' },
      { phase: 'Phase 2: Pilot (Week 3-8)', desc: 'Integrate weekly coding labs into existing classes' },
      { phase: 'Phase 3: Evaluate (Week 9)', desc: 'Assess test pass rates on platform logs' },
      { phase: 'Phase 4: Full Rollout (Next Trimester)', desc: 'Replace traditional theory exams with coding challenges' }
    ],
    effort: 'Low',
    rollout: 'Next Trimester Pilot',
    sparklineData: [30, 32, 35, 41, 46, 50, 55]
  }
};

// Fallback template for courses that do not have explicitly detailed data yet
const getFallbackCourseData = (courseId, title, code, year, marketDemand, alignment, priority, impact) => ({
  id: courseId,
  title: title || 'Course Alignment Analysis',
  code: code || 'UCCC0000',
  year: year || 'Year 2',
  credits: '3 Credit Hours',
  marketDemand: marketDemand || 'High',
  alignment: alignment || 50,
  gapSeverity: alignment < 40 ? 'Critical' : alignment < 70 ? 'Moderate' : 'Low',
  demandTrend: '↑ 12% vs last year',
  priority: priority || 'Medium',
  aiDiagnosis: `This course covers foundational parameters for ${title}, but gaps remain in applied tool ecosystems, workflow automation, and mock project evidence targeting active industry listings.`,
  coveredSkills: [
    'Foundational concepts',
    'Standard tool flows',
    'Basic calculations & theory',
    'Classroom project work',
    'Academic testing cycles'
  ],
  missingSkills: [
    'Advanced tool chains',
    'Real-world sandbox implementations',
    'Automated evidence collection',
    'Collaboration workflows (Git/PRs)',
    'Scalability validation metrics'
  ],
  syllabusModule: 'Add Module: Modern Applied Industry Implementations',
  syllabusWeeks: [
    { weeks: 'Week 1-2', topic: 'Modern industry workflow standard setups' },
    { weeks: 'Week 3-4', topic: 'Applied tools sandbox lab practical sessions' },
    { weeks: 'Week 5-6', topic: 'Automated testing and QA configurations' },
    { weeks: 'Week 7-8', topic: 'Comprehensive group case study & presentations' }
  ],
  assessmentTitle: 'Applied Lab Evaluation',
  assessmentDesc: 'Build, deploy, and document an industry-relevant project addressing targeted skills.',
  assessmentSubmissions: [
    'GitHub repository with code evidence',
    'Project documentation and architecture diagram',
    'Local execution recording or hosting link'
  ],
  assessmentNote: 'Completing this assignment increases student portfolio evidence score.',
  marketSkills: [
    { name: 'Core Theory', demand: 'High', current: 70, after: 90 },
    { name: 'Applied Tooling', demand: 'High', current: 30, after: 70 },
    { name: 'Team Git Workflows', demand: 'Medium', current: 25, after: 65 },
    { name: 'Modern Frameworks', demand: 'High', current: 20, after: 60 }
  ],
  readinessImpact: [
    { label: 'Applied Project Competence', role: '(Role Readiness)', value: '+15-20%', subtitle: 'Cohort Improvement' },
    { label: 'Portfolio Readiness', role: '(Evidence Hub)', value: 'High', subtitle: 'Improvement' },
    { label: 'Overall Alignment Increase', role: '', value: '+15-20%', subtitle: '' }
  ],
  topRoles: ['Software Engineer', 'Frontend Developer', 'Data Analyst'],
  implementationPlan: [
    { phase: 'Phase 1: Planning', desc: 'Revise curriculum syllabus topics and lab resources' },
    { phase: 'Phase 2: Pilot', desc: 'Introduce sandbox tool labs in upcoming class cohorts' },
    { phase: 'Phase 3: Review', desc: 'Review student feedback logs and grade distributions' }
  ],
  effort: 'Medium',
  rollout: 'Next Trimester Pilot',
  sparklineData: [20, 22, 28, 33, 39, 45, 48]
});

// A fallback course alignment list for local reference if needed
const courseAlignmentData = [
  { id: 'course-1', title: 'Distributed Computer Systems', code: 'UCCD3113', year: 'Year 3', marketDemand: 'Very High', alignment: 25, priority: 'Very High', impact: 'High' },
  { id: 'course-2', title: 'Server-Side Web Applications Development', code: 'UCCD3243', year: 'Year 3', marketDemand: 'Very High', alignment: 30, priority: 'Very High', impact: 'High' },
  { id: 'course-3', title: 'Algorithms Analysis', code: 'UCCC2063', year: 'Year 2', marketDemand: 'High', alignment: 55, priority: 'High', impact: 'High' },
  { id: 'course-4', title: 'Database Technology', code: 'UCCD2303', year: 'Year 2', marketDemand: 'High', alignment: 60, priority: 'High', impact: 'Medium' },
  { id: 'course-5', title: 'Cybersecurity', code: 'UCCN1223', year: 'Year 2', marketDemand: 'High', alignment: 70, priority: 'Medium', impact: 'High' },
  { id: 'course-6', title: 'Object-Oriented Programming', code: 'UCCD2044', year: 'Year 2', marketDemand: 'Medium', alignment: 80, priority: 'Medium', impact: 'Medium' },
  { id: 'course-7', title: 'Programming Concepts & Practices', code: 'UCCD1004', year: 'Year 1', marketDemand: 'Medium', alignment: 90, priority: 'Low', impact: 'Low' }
];

export default function CourseAlignmentDetail() {
  const navigate = useNavigate();
  const { courseId } = useParams();
  const { setHeaderConfig, setHeaderMessage } = useOutletContext();
  
  // Find or compile course details
  const course = localStorage.getItem('course-detail-state')
    ? JSON.parse(localStorage.getItem('course-detail-state'))[courseId]
    : null;
    
  const activeCourse = useMemo(() => {
    return detailedCourseData[courseId] || (() => {
      const rawMeta = courseAlignmentData.find(c => c.id === courseId) || courseAlignmentData[0];
      return getFallbackCourseData(rawMeta.id, rawMeta.title, rawMeta.code, rawMeta.year, rawMeta.marketDemand, rawMeta.alignment, rawMeta.priority, rawMeta.impact);
    })();
  }, [courseId]);

  const [isMarkedPlanned, setIsMarkedPlanned] = useState(
    localStorage.getItem(`course-planned-${courseId}`) === 'true'
  );

  // Set the TopHeader configurations dynamically
  useEffect(() => {
    setHeaderConfig({
      title: (
        <div className="flex flex-wrap items-center gap-1 text-[11px] font-black text-muted uppercase tracking-wider">
          <Link to="/university/future-state-curriculum" className="hover:text-primary transition">Future-State Curriculum</Link>
          <ChevronRight size={10} className="text-slate-350" />
          <span>Course Alignment</span>
          <ChevronRight size={10} className="text-slate-350" />
          <span className="text-primary">{activeCourse.title}</span>
        </div>
      ),
      subtitle: null,
      actions: (
        <div className="flex items-center gap-3">
          <div className="relative hidden sm:block">
            <select className="appearance-none bg-slate-50 border border-slate-200 rounded-xl pl-4 pr-9 py-2 text-xs font-black text-[#24366f] focus:outline-none hover:bg-slate-100 transition cursor-pointer">
              <option>2025/2026 Academic Year</option>
              <option>2024/2025 Academic Year</option>
            </select>
            <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted pointer-events-none" />
          </div>
          <Button variant="outline" className="rounded-xl px-4 py-2.5 text-xs font-black flex items-center gap-1.5" onClick={() => setHeaderMessage('Syllabus update draft exported successfully.')}>
            <Download size={14} />
            Export Plan
          </Button>
        </div>
      )
    });
    return () => setHeaderConfig(null);
  }, [setHeaderConfig, activeCourse]);

  const handleMarkPlanned = () => {
    const nextVal = !isMarkedPlanned;
    setIsMarkedPlanned(nextVal);
    localStorage.setItem(`course-planned-${courseId}`, String(nextVal));
    setHeaderMessage(nextVal ? 'Course marked as planned for next syllabus update.' : 'Course removed from planned list.');
  };

  const handleActionClick = (actionName) => {
    setHeaderMessage(`Action "${actionName}" triggered successfully.`);
  };

  // Calculate dynamic sparkline coordinates
  const sparkPoints = activeCourse.sparklineData || [35, 42, 38, 48, 54, 62, 70];
  const minSparkVal = Math.min(...sparkPoints);
  const maxSparkVal = Math.max(...sparkPoints);
  const sparkRange = maxSparkVal - minSparkVal || 1;
  const sparkYCoords = sparkPoints.map(val => 25 - ((val - minSparkVal) / sparkRange) * 20);

  return (
    <div className="space-y-6">
      {/* Master Card containing course name, details and combined metrics */}
      <Card className="p-6 bg-white border border-slate-200 rounded-[24px] shadow-sm hover:shadow transition-shadow">
        {/* Top Header Row within the card */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b border-slate-150">
          <div className="flex items-start gap-4">
            <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-[#f5f3ff] text-[#8b5cf6] border border-violet-100">
              <Database size={26} />
            </span>
            <div>
              <div className="flex items-center gap-2.5 flex-wrap">
                <h2 className="text-xl sm:text-2xl font-black text-ink tracking-tight leading-none mt-1">{activeCourse.title}</h2>
                <Badge tone={activeCourse.priority === 'Very High' ? 'red' : activeCourse.priority === 'High' ? 'orange' : 'purple'} className="font-bold py-0.5 px-2 text-xs">
                  {activeCourse.priority} Priority
                </Badge>
              </div>
              <p className="text-xs font-bold text-[#405082] mt-1">{activeCourse.code} &bull; {activeCourse.year} &bull; {activeCourse.credits}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate('/university/future-state-curriculum')}
              className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-black text-[#405082] hover:bg-slate-50 hover:border-slate-350 transition-all flex items-center gap-1.5 shadow-sm"
            >
              <ArrowLeft size={14} />
              Back to Course List
            </button>
            <button
              onClick={handleMarkPlanned}
              className={`rounded-xl px-4 py-2.5 text-xs font-black flex items-center gap-1.5 shadow-md shadow-primary/10 transition-all ${
                isMarkedPlanned 
                  ? 'bg-emerald-600 hover:bg-emerald-700 text-white'
                  : 'bg-primary hover:bg-primary/95 text-white'
              }`}
            >
              <Bookmark size={14} fill={isMarkedPlanned ? 'currentColor' : 'none'} />
              {isMarkedPlanned ? 'Marked as Planned' : 'Mark as Planned'}
            </button>
          </div>
        </div>

        {/* Bottom Metrics Row within the card */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-slate-150 pt-5">
          {/* Market Demand */}
          <div className="pb-4 lg:pb-0 lg:pr-6 flex items-center gap-3.5">
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-rose-50 text-rose-500 border border-rose-100">
              <TrendingUp size={24} />
            </span>
            <div>
              <span className="text-xs font-bold text-[#405082] block">Market Demand</span>
              <span className={`text-xl font-black block mt-0.5 ${activeCourse.marketDemand === 'Very High' ? 'text-rose-600' : 'text-orange-500'}`}>
                {activeCourse.marketDemand}
              </span>
            </div>
          </div>

          {/* Current Alignment */}
          <div className="py-4 lg:py-0 lg:px-6 flex flex-col justify-center">
            <span className="text-xs font-bold text-[#405082]">Current Alignment</span>
            <span className="text-xl font-black text-ink mt-0.5">{activeCourse.alignment}%</span>
            <div className="mt-2 h-2 w-full bg-slate-100 rounded-full overflow-hidden">
              <div 
                className="h-full rounded-full bg-rose-500" 
                style={{ width: `${activeCourse.alignment}%` }} 
              />
            </div>
          </div>

          {/* Gap Severity */}
          <div className="py-4 lg:py-0 lg:px-6 flex flex-col justify-center">
            <span className="text-xs font-bold text-[#405082]">Gap Severity</span>
            <div className="flex items-center gap-2 mt-1.5">
              <span className={`text-xl font-black ${activeCourse.gapSeverity === 'Critical' ? 'text-rose-600' : 'text-orange-500'}`}>
                {activeCourse.gapSeverity}
              </span>
              <span className="grid h-7 w-7 place-items-center rounded-lg bg-rose-50 text-rose-500 border border-rose-100">
                <AlertTriangle size={15} />
              </span>
            </div>
          </div>

          {/* Industry Demand Trend */}
          <div className="pt-4 lg:pt-0 lg:pl-6 flex items-center justify-between gap-4">
            <div>
              <span className="text-xs font-bold text-[#405082] block">Industry Demand Trend</span>
              <span className="text-sm font-black text-emerald-600 block mt-1">{activeCourse.demandTrend}</span>
            </div>
            <div className="w-24 h-12 flex items-end">
              <svg viewBox="0 0 70 30" className="w-full h-full text-emerald-500">
                <defs>
                  <linearGradient id="sparkline-grad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#10b981" stopOpacity="0.25" />
                    <stop offset="100%" stopColor="#10b981" stopOpacity="0.0" />
                  </linearGradient>
                </defs>
                <path
                  fill="url(#sparkline-grad)"
                  d={`M 5 30 
                     L 5 ${sparkYCoords[0]} 
                     L 15 ${sparkYCoords[1]} 
                     L 25 ${sparkYCoords[2]} 
                     L 35 ${sparkYCoords[3]} 
                     L 45 ${sparkYCoords[4]} 
                     L 55 ${sparkYCoords[5]} 
                     L 65 ${sparkYCoords[6]} 
                     L 65 30 Z`}
                />
                <path
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d={`M 5 ${sparkYCoords[0]} L 15 ${sparkYCoords[1]} L 25 ${sparkYCoords[2]} L 35 ${sparkYCoords[3]} L 45 ${sparkYCoords[4]} L 55 ${sparkYCoords[5]} L 65 ${sparkYCoords[6]}`}
                />
                <circle cx="5" cy={sparkYCoords[0]} r="2" className="fill-white stroke-emerald-500" strokeWidth="1.5" />
                <circle cx="15" cy={sparkYCoords[1]} r="2" className="fill-white stroke-emerald-500" strokeWidth="1.5" />
                <circle cx="25" cy={sparkYCoords[2]} r="2" className="fill-white stroke-emerald-500" strokeWidth="1.5" />
                <circle cx="35" cy={sparkYCoords[3]} r="2" className="fill-white stroke-emerald-500" strokeWidth="1.5" />
                <circle cx="45" cy={sparkYCoords[4]} r="2" className="fill-white stroke-emerald-500" strokeWidth="1.5" />
                <circle cx="55" cy={sparkYCoords[5]} r="2" className="fill-white stroke-emerald-500" strokeWidth="1.5" />
                <circle cx="65" cy={sparkYCoords[6]} r="2.5" className="fill-emerald-500" />
              </svg>
            </div>
          </div>
        </div>
      </Card>

      {/* Main Grid: Left major section, Right course sidebar summary */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-[1fr_360px]">
        {/* Left Side Components */}
        <div className="space-y-6 min-w-0">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            
            {/* AI Diagnosis */}
            <Card className="rounded-[24px] bg-white border border-slate-200 p-6 flex flex-col justify-between hover:shadow-md transition-shadow">
              <div>
                <div className="flex items-center gap-2">
                  <span className="grid h-8 w-8 place-items-center rounded-lg bg-violetSoft text-primary">
                    <Sparkles size={16} />
                  </span>
                  <h3 className="text-base font-black text-ink">AI Diagnosis & Insight</h3>
                </div>
                <p className="mt-4 text-sm font-medium leading-relaxed text-[#24366f]">
                  {activeCourse.aiDiagnosis}
                </p>
              </div>
              <div className="mt-6 border-t border-slate-100 pt-4">
                <span className="inline-flex items-center gap-2 text-sm font-semibold text-muted">
                  <Info size={14} /> Analyzed against 12 active job requirements
                </span>
              </div>
            </Card>

            {/* Covered vs Missing Skills */}
            <Card className="rounded-[24px] bg-white border border-slate-200 p-6 hover:shadow-md transition-shadow">
              <div className="flex items-center gap-2">
                <span className="grid h-8 w-8 place-items-center rounded-lg bg-emerald-50 text-emerald-600">
                  <BookOpenCheck size={16} />
                </span>
                <h3 className="text-base font-black text-ink">Current Coverage vs Missing Skills</h3>
              </div>
              
              <div className="grid grid-cols-1 gap-5 mt-5 sm:grid-cols-2">
                {/* Covered */}
                <div className="space-y-3 bg-slate-50/50 rounded-2xl p-4 border border-slate-100">
                  <h4 className="text-sm font-black text-emerald-700 uppercase tracking-wider flex items-center gap-1.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" />
                    Currently Covered
                  </h4>
                  <ul className="space-y-2">
                    {activeCourse.coveredSkills.map((skill, index) => (
                      <li key={index} className="flex items-start gap-2 text-xs font-semibold text-[#24366f] leading-relaxed">
                        <Check size={13} className="text-emerald-500 mt-0.5 shrink-0" />
                        <span>{skill}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Missing */}
                <div className="space-y-3 bg-rose-50/30 rounded-2xl p-4 border border-rose-100/40">
                  <h4 className="text-sm font-black text-rose-700 uppercase tracking-wider flex items-center gap-1.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-rose-600" />
                    Missing Market Skills
                  </h4>
                  <ul className="space-y-2">
                    {activeCourse.missingSkills.map((skill, index) => (
                      <li key={index} className="flex items-start gap-2 text-xs font-semibold text-rose-950 leading-relaxed">
                        <AlertTriangle size={13} className="text-rose-500 mt-0.5 shrink-0" />
                        <span>{skill}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Card>
          </div>

          {/* Recommended Syllabus and Suggested Assessment Update */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            
            {/* Recommended Syllabus */}
            <Card className="rounded-[24px] bg-white border border-slate-200 p-6 hover:shadow-md transition-shadow">
              <div className="flex items-center gap-2">
                <span className="grid h-8 w-8 place-items-center rounded-lg bg-violetSoft text-primary">
                  <CalendarDays size={16} />
                </span>
                <h3 className="text-base font-black text-ink">Recommended Syllabus Update</h3>
              </div>
              <p className="mt-2.5 text-sm font-black text-primary bg-violetSoft/40 px-3 py-1.5 rounded-lg inline-block">
                {activeCourse.syllabusModule}
              </p>

              <div className="mt-4 border border-slate-150 rounded-xl overflow-hidden shadow-sm">
                <table className="w-full text-left text-sm">
                  <thead className="bg-slate-50 text-[#405082] font-black border-b border-slate-150">
                    <tr>
                      <th className="px-4 py-2.5">Week</th>
                      <th className="px-4 py-2.5">Suggested Topics</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 font-semibold text-[#24366f]">
                    {activeCourse.syllabusWeeks.map((row, index) => (
                      <tr key={index} className="hover:bg-slate-50/50 transition-colors">
                        <td className="px-4 py-2.5 text-slate-500 font-bold whitespace-nowrap">{row.weeks}</td>
                        <td className="px-4 py-2.5">{row.topic}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>

            {/* Suggested Assessment */}
            <Card className="rounded-[24px] bg-white border border-slate-200 p-6 flex flex-col justify-between hover:shadow-md transition-shadow">
              <div>
                <div className="flex items-center gap-2">
                  <span className="grid h-8 w-8 place-items-center rounded-lg bg-emerald-50 text-emerald-600">
                    <FileText size={16} />
                  </span>
                  <h3 className="text-base font-black text-ink">Suggested Assessment Update</h3>
                </div>
                
                <div className="mt-4 bg-slate-50 border border-slate-150 rounded-xl p-4 flex gap-4 items-center">
                  <div className="min-w-0 flex-1">
                    <div className="text-xs font-black uppercase tracking-wider text-muted">Assessment format</div>
                    <div className="text-sm font-black text-ink mt-0.5">{activeCourse.assessmentTitle}</div>
                    <div className="text-xs font-semibold text-[#24366f] mt-1 leading-normal">
                      {activeCourse.assessmentDesc}
                    </div>
                  </div>
                  {/* Decorative Cloud deployment illustration */}
                  <div className="hidden sm:flex relative h-16 w-20 bg-gradient-to-br from-violetSoft/40 to-blue-50/30 border border-slate-200 rounded-xl shrink-0 items-center justify-center overflow-hidden">
                    <svg viewBox="0 0 60 50" className="w-12 h-12 text-primary">
                      <path fill="currentColor" fillOpacity="0.1" d="M35 15a8 8 0 0 1 14.2 4.2A5 5 0 0 1 49 29H13a5 5 0 0 1-1.3-9.8A8 8 0 0 1 25 15c2.3-4.3 8.3-4.3 10 0z" />
                      <circle cx="15" cy="35" r="4" fill="#3b82f6" />
                      <circle cx="30" cy="35" r="4" fill="#8b5cf6" />
                      <circle cx="45" cy="35" r="4" fill="#10b981" />
                      <path d="M15 35h30" stroke="#cbd5e1" strokeWidth="1" />
                    </svg>
                  </div>
                </div>

                <div className="mt-5 space-y-2">
                  <span className="text-xs font-black uppercase tracking-wider text-muted block">Students must submit:</span>
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {activeCourse.assessmentSubmissions.map((item, index) => (
                      <div key={index} className="flex items-start gap-1.5 text-xs font-bold text-[#405082]">
                        <Check size={12} className="text-emerald-500 mt-0.5 shrink-0" />
                        <span className="leading-snug">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-5 border-t border-slate-100 pt-4 bg-violetSoft/35 border border-primary/5 rounded-xl p-3 flex gap-2 items-start">
                <Info size={14} className="text-primary shrink-0 mt-0.5" />
                <p className="text-xs font-bold text-primary leading-normal">{activeCourse.assessmentNote}</p>
              </div>
            </Card>
          </div>

          {/* Market Skills Addressed & (Readiness Impact + Plan) */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            
            {/* Market Skills Addressed */}
            <Card className="rounded-[24px] bg-white border border-slate-200 p-6 hover:shadow-md transition-shadow">
              <div className="flex items-center gap-2">
                <span className="grid h-8 w-8 place-items-center rounded-lg bg-violetSoft text-primary">
                  <TrendingUp size={16} />
                </span>
                <h3 className="text-base font-black text-ink">Market Skills Addressed</h3>
              </div>
              
              <div className="mt-5 space-y-4">
                <div className="grid grid-cols-[130px_70px_1fr] text-xs font-black text-muted uppercase tracking-wider border-b border-slate-100 pb-2">
                  <span>Market Skills</span>
                  <span>Demand</span>
                  <div className="flex justify-between px-2">
                    <span>Current</span>
                    <span>After Update</span>
                  </div>
                </div>

                {activeCourse.marketSkills.map((skill, index) => (
                  <div key={index} className="grid grid-cols-[130px_70px_1fr] items-center gap-1.5 text-sm font-bold">
                    <span className="text-ink truncate font-black">{skill.name}</span>
                    <div>
                      <Badge tone={skill.demand === 'Very High' ? 'red' : skill.demand === 'High' ? 'orange' : 'gray'} className="text-[10px] py-0 px-1.5">
                        {skill.demand}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-3 px-2">
                      <div className="flex-1 flex gap-1 items-center">
                        <span className="text-[10px] text-muted font-bold min-w-[20px]">{skill.current}%</span>
                        <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden">
                          <div className="h-full bg-rose-500" style={{ width: `${skill.current}%` }} />
                        </div>
                      </div>
                      
                      <div className="flex-1 flex gap-1 items-center">
                        <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden">
                          <div className="h-full bg-emerald-500" style={{ width: `${skill.after}%` }} />
                        </div>
                        <span className="text-[10px] text-emerald-600 font-black min-w-[32px]">{skill.after}% ↑</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            {/* Graduate Readiness Impact & Implementation Plan Container */}
            <div className="space-y-6">
              
              {/* Graduate Readiness Impact */}
              <Card className="rounded-[24px] bg-white border border-slate-200 p-5 hover:shadow-md transition-shadow">
                <div className="flex items-center gap-2">
                  <span className="grid h-8 w-8 place-items-center rounded-lg bg-emerald-50 text-emerald-600">
                    <UsersRound size={16} />
                  </span>
                  <h3 className="text-sm font-black text-ink">Graduate Readiness Impact</h3>
                </div>
                <p className="mt-1.5 text-xs font-bold text-muted uppercase tracking-wider">After implementing this update, expected improvement:</p>
                
                <div className="grid grid-cols-3 gap-3 mt-4 text-center">
                  {activeCourse.readinessImpact.map((item, index) => (
                    <div key={index} className="bg-slate-50 border border-slate-100 rounded-xl p-3 flex flex-col justify-between">
                      <div className="text-[10px] font-bold text-[#405082] leading-tight min-h-[24px] flex items-center justify-center">
                        {item.label} <br/> {item.role}
                      </div>
                      <div className="text-lg font-black text-emerald-600 mt-2">{item.value}</div>
                      <div className="text-[10px] font-bold text-muted mt-1 leading-none">{item.subtitle}</div>
                    </div>
                  ))}
                </div>

                <div className="mt-4 border-t border-slate-100 pt-3">
                  <div className="text-xs font-black text-[#405082] uppercase tracking-wider mb-2">Top Roles Supported:</div>
                  <div className="flex flex-wrap gap-1.5">
                    {activeCourse.topRoles.map((role, idx) => (
                      <span key={idx} className="bg-slate-100 border border-slate-200/50 rounded-lg px-2 py-0.5 text-[10px] font-bold text-[#405082] hover:bg-slate-200 transition">
                        {role}
                      </span>
                    ))}
                  </div>
                </div>
              </Card>

              {/* Implementation Plan */}
              <Card className="rounded-[24px] bg-white border border-slate-200 p-5 hover:shadow-md transition-shadow">
                <div className="flex items-center gap-2">
                  <span className="grid h-8 w-8 place-items-center rounded-lg bg-violetSoft text-primary">
                    <CalendarDays size={16} />
                  </span>
                  <h3 className="text-sm font-black text-ink">Implementation Plan</h3>
                </div>
                
                <div className="mt-4 space-y-3 relative before:absolute before:left-[11px] before:top-2 before:bottom-2 before:w-[1.5px] before:bg-slate-150 pl-7">
                  {activeCourse.implementationPlan.map((step, idx) => (
                    <div key={idx} className="relative text-xs font-bold text-[#24366f] leading-snug">
                      <span className="absolute -left-[20px] top-1.5 h-2 w-2 rounded-full bg-primary border-2 border-white ring-4 ring-slate-100" />
                      <div className="text-ink font-black">{step.phase}</div>
                      <div className="text-xs text-[#405082] mt-0.5">{step.desc}</div>
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          </div>
        </div>

        {/* Right Sidebar Components - Combined into a single sticky card */}
        <aside className="xl:sticky xl:top-28 xl:self-start">
          <Card className="rounded-[24px] bg-white border border-slate-200 p-5 shadow-sm space-y-6">
            
            {/* Course Snapshot */}
            <div>
              <h3 className="text-xs font-black text-[#454d66] uppercase tracking-wider flex items-center gap-1.5 border-b border-slate-100 pb-3">
                <BookOpenCheck size={15} className="text-primary" />
                Course Snapshot
              </h3>
              
              <div className="mt-4 bg-slate-50 border border-slate-150 rounded-xl p-4 text-center">
                <div className="text-xs font-bold text-[#405082]">{activeCourse.code} &bull; {activeCourse.year}</div>
                <div className="text-base font-black text-ink mt-1">{activeCourse.title}</div>
              </div>

              <div className="mt-5 space-y-4">
                <div>
                  <div className="flex items-center justify-between text-xs font-black text-[#24366f] mb-1.5">
                    <span>Alignment Score</span>
                    <span className="text-rose-500 font-bold">{activeCourse.alignment}%</span>
                  </div>
                  <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div 
                      className={`h-full ${activeCourse.alignment < 40 ? 'bg-rose-500' : activeCourse.alignment < 70 ? 'bg-orange-500' : 'bg-emerald-500'}`} 
                      style={{ width: `${activeCourse.alignment}%` }} 
                    />
                  </div>
                  <div className="flex justify-between text-[10px] font-bold text-muted mt-1">
                    <span>0%</span>
                    <span>50%</span>
                    <span>100%</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 pt-3 border-t border-slate-100 text-xs">
                  <div>
                    <div className="text-xs font-bold text-muted uppercase tracking-wider">Market Demand</div>
                    <div className={`mt-1 font-black ${activeCourse.marketDemand === 'Very High' ? 'text-rose-600' : 'text-orange-500'}`}>{activeCourse.marketDemand}</div>
                  </div>
                  <div>
                    <div className="text-xs font-bold text-muted uppercase tracking-wider">Priority Level</div>
                    <div className="mt-1 font-black text-primary">{activeCourse.priority}</div>
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-100">
                  <div className="text-xs font-bold text-muted uppercase tracking-wider">Gap Severity</div>
                  <div className="mt-1.5 flex items-center gap-1.5 text-xs font-black text-rose-600">
                    <AlertTriangle size={14} className="text-rose-500 shrink-0" />
                    <span>{activeCourse.gapSeverity}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Top Missing Skills */}
            <div className="border-t border-slate-100 pt-5">
              <h3 className="text-xs font-black text-[#454d66] uppercase tracking-wider flex items-center gap-1.5 border-b border-slate-100 pb-3">
                <Sparkles size={15} className="text-primary" />
                Top Missing Skills
              </h3>
              
              <div className="mt-4 flex flex-wrap gap-2">
                {activeCourse.missingSkills.slice(0, 6).map((tag, idx) => (
                  <span key={idx} className="bg-rose-50 text-rose-700 border border-rose-100/50 rounded-xl px-3 py-1.5 text-xs font-bold flex items-center gap-1">
                    <span className="h-1.5 w-1.5 rounded-full bg-rose-500 shrink-0" />
                    {tag.split(' ')[0]}
                  </span>
                ))}
              </div>
            </div>

            {/* Expected Impact on Graduates */}
            <div className="border-t border-slate-100 pt-5">
              <h3 className="text-xs font-black text-[#454d66] uppercase tracking-wider flex items-center gap-1.5 border-b border-slate-100 pb-3">
                <UsersRound size={15} className="text-primary" />
                Expected Impact
              </h3>
              
              <ul className="mt-4 space-y-3">
                <li className="flex items-start gap-2.5 text-xs font-semibold text-[#24366f] leading-normal">
                  <Check size={16} className="text-emerald-500 shrink-0 mt-0.5" />
                  <span>Stronger cloud/deployment evidence</span>
                </li>
                <li className="flex items-start gap-2.5 text-xs font-semibold text-[#24366f] leading-normal">
                  <Check size={16} className="text-emerald-500 shrink-0 mt-0.5" />
                  <span>Better readiness for high-demand roles</span>
                </li>
                <li className="flex items-start gap-2.5 text-xs font-semibold text-[#24366f] leading-normal">
                  <Check size={16} className="text-emerald-500 shrink-0 mt-0.5" />
                  <span>Improve cohort Cloud & DevOps readiness</span>
                </li>
                <li className="flex items-start gap-2.5 text-xs font-semibold text-[#24366f] leading-normal">
                  <Check size={16} className="text-emerald-500 shrink-0 mt-0.5" />
                  <span>Higher employability in tech industry</span>
                </li>
              </ul>
            </div>

            {/* Action Center */}
            <div className="border-t border-slate-100 pt-5">
              <h3 className="text-xs font-black text-[#454d66] uppercase tracking-wider flex items-center gap-1.5 border-b border-slate-100 pb-3">
                <PlayCircle size={15} className="text-primary" />
                Action Center
              </h3>
              
              <div className="mt-4 space-y-3">
                <Button className="w-full rounded-xl py-3 text-xs justify-center gap-2" onClick={() => handleActionClick('Generate Syllabus Draft')}>
                  <FileText size={14} />
                  Generate Syllabus Draft
                </Button>
                <Button variant="outline" className="w-full rounded-xl py-3 text-xs justify-center gap-2 border-slate-200 hover:border-slate-350" onClick={() => handleActionClick('Export Improvement Plan')}>
                  <Download size={14} />
                  Export Improvement Plan
                </Button>
                <Button variant="outline" className="w-full rounded-xl py-3 text-xs justify-center gap-2 border-slate-200 hover:border-slate-350" onClick={() => handleActionClick('Send to Curriculum Committee')}>
                  <Send size={14} />
                  Send to Curriculum Committee
                </Button>
                <Button variant="outline" className="w-full rounded-xl py-3 text-xs justify-center gap-2 border-slate-200 hover:border-slate-350" onClick={handleMarkPlanned}>
                  <Bookmark size={14} fill={isMarkedPlanned ? 'currentColor' : 'none'} />
                  {isMarkedPlanned ? 'Marked as Implementation Plan' : 'Mark as Implementation Plan'}
                </Button>
              </div>

              <div className="mt-5 pt-4 border-t border-slate-100 space-y-3 text-xs font-bold text-[#24366f]">
                <div className="flex justify-between items-center">
                  <span className="text-muted font-semibold">Implementation Effort</span>
                  <span className="text-orange-500 bg-orange-50 border border-orange-100/40 rounded-lg px-2.5 py-0.5 text-xs font-black uppercase">
                    {activeCourse.effort}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-muted font-semibold">Suggested Rollout</span>
                  <span className="text-emerald-600 bg-emerald-50 border border-emerald-100/40 rounded-lg px-2.5 py-0.5 text-xs font-black uppercase">
                    {activeCourse.rollout}
                  </span>
                </div>
              </div>
            </div>

          </Card>
        </aside>
      </div>
    </div>
  );
}
