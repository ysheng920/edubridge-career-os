# EduBridge Career OS

An AI-powered career readiness and talent matching platform that connects **Students**, **Employers**, and **Universities** through evidence-based skill assessment, smart talent matching, and curriculum alignment analytics.

Built as a high-fidelity, fully interactive prototype with rich data visualizations, responsive layouts, and premium UI design.

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | React 19 + Vite |
| Styling | Tailwind CSS v4 |
| Routing | React Router DOM v7 |
| Charts | Recharts (Radar, Pie, Area, Bar) |
| Icons | Lucide React |
| State | React Context API + useState/useEffect |
| Data | Mock data layer (structured for future API integration) |

---

## Getting Started

```bash
npm install
npm run dev
```

The app runs on `http://localhost:5174/` by default.

---

## Platform Overview

EduBridge Career OS is a **three-portal platform** with role-based access:

| Portal | Target User | Key Focus |
|--------|------------|-----------|
| 🎓 Student Portal | Final-year university students | Career readiness tracking, skill gap analysis, evidence management |
| 🏢 Employer Portal | HR teams & hiring managers | AI-powered talent matching, pipeline management, early engagement |
| 🏫 University Portal | Programme leads & faculty | Cohort analytics, curriculum-market alignment, intervention planning |

Users select their role from a central **Role Selection Page** after login, which routes them into their respective portal with a dedicated sidebar, top header, and contextual navigation.

---

## 🎓 Student Portal

### Adaptive Readiness Profile (`/student/readiness-profile`)
- **Candidate Summary Card** — Full student profile with avatar, university, target role, availability, social links (GitHub, LinkedIn, Portfolio), and evidence source count.
- **Overall Readiness Score** — Circular progress indicator showing aggregate readiness percentage with confidence level.
- **Top Strengths** — Three highlighted strength areas with scores (e.g., Full-stack Development 85%, AI Project Experience 78%).
- **Interactive Radar Chart** — 6-axis radar visualization for skill assessment. Supports two views:
  - **Programme-Specific** — Programming Fundamentals, Full-stack Development, AI/Data, Cloud & Deployment, Software Engineering, Communication & Leadership.
  - **Universal Readiness** — Domain Knowledge, Analytical Thinking, Digital & Tool Skills, Project/Work Evidence, Communication & Collaboration, Career Readiness.
- **Click-to-Explore Skill Details** — Click any radar axis node to reveal the Evidence Panel showing AI-generated summaries, supporting evidence cards with impact badges, skill tags, and "What's Missing?" recommendations.
- **Evidence Profile Summary** — Counts of projects, internships, certifications, and tracked skills.

### Evidence Hub (`/student/evidence-hub`)
- **Evidence source management** — View and manage all uploaded evidence across GitHub projects, internships, certifications, hackathons, and coursework.
- **AI-powered evidence analysis** — Each piece of evidence is tagged with skill categories, impact levels, and confidence scores.
- **Upload and link management** — Interface to connect new evidence sources (GitHub repos, certificates, transcripts).

### Growth Trajectory (`/student/growth-trajectory`)
- **Career progression timeline** — Visual roadmap showing the student's growth path from current position to target role milestones.
- **Milestone tracking** — Track completed, in-progress, and upcoming skill development milestones.
- **AI-recommended next steps** — Personalized action items to accelerate career readiness.

### Skill Gaps & Plan (`/student/skill-gaps-plan`)
- **Gap analysis dashboard** — Detailed breakdown of skill gaps between current abilities and target role requirements.
- **Personalized learning plan** — AI-generated recommended courses, projects, and activities to close gaps.
- **Priority-ranked actions** — Gaps sorted by urgency and impact on career readiness.

### Opportunities (`/student/opportunities`)
- **Job and internship discovery** — Curated list of opportunities matched to the student's profile and readiness level.
- **Match scoring** — Each opportunity shows an AI-calculated match percentage based on skills, evidence, and career direction.
- **Filter and search** — Filter by role type, location, work model, and skill requirements.

### Applications (`/student/applications`)
- **Application tracker** — Monitor all submitted applications with real-time status updates (Applied, Screening, Interview, Offer, Rejected).
- **Pipeline visualization** — Kanban-style view of application progress across hiring stages.
- **Engagement analytics** — Track employer interactions, views, and response times.

---

## 🏢 Employer Portal

### Dashboard (`/employer/dashboard`)
- **Command Center Stats** — Real-time overview of Active Jobs, Total Candidates, Interviews Scheduled, and Hires with growth percentages.
- **Hiring Pipeline Funnel** — Visual funnel showing candidate flow from Applicants → Shortlisted → Interviews → Offers → Hired with stage-by-stage conversion rates.
- **Pipeline Performance Metrics** — Avg. Time to Hire, Pipeline Conversion Rate, and Offer Acceptance Rate with trend indicators.
- **Role-Level Breakdown Table** — Per-role view of openings, applicants, AI match scores, hires, and conversion rates.
- **Recent Activity Feed** — Timeline of latest hiring actions (new applications, interview completions, offer acceptances).
- **AI Hiring Insights** — AI-generated summary and recommendations for improving hiring performance.

### Jobs Management (`/employer/jobs`)
- **Job listing management** — Create, edit, and manage all active, draft, and closed job postings.
- **Analytics per job** — View count, applicant count, AI match score, and pipeline stage distribution per listing.
- **Search and filter** — Filter by status, department, location, and job type.

### Smart Talent Matching (`/employer/smart-matching`)
- **AI Match Engine** — Candidates ranked by AI match percentage based on skills, evidence quality, and career readiness alignment.
- **Candidate cards** — Rich profile previews with readiness scores, top skills, evidence highlights, and match breakdowns.
- **Shortlist and engagement actions** — One-click shortlist, schedule interview, and send engagement requests.

### Smart Talent Candidate Detail (`/employer/smart-matching/candidate/:candidateId`)
- **Full candidate deep dive** — Comprehensive candidate profile with 360° readiness radar, evidence portfolio, skill gap analysis, and AI-generated hiring recommendations.
- **Evidence verification** — View and verify all supporting evidence (projects, certifications, internship records).
- **Side-by-side comparison** — Compare candidate capabilities against job requirements.

### Talent Search (`/employer/talent-search`)
- **Advanced search** — Multi-criteria search across the entire talent pool by skills, university, readiness score, location, and availability.
- **Search filters and sorting** — Dynamic filter panels with real-time result updates.

### Talent Pool (`/employer/talent-pool`)
- **Curated talent database** — Browse and manage saved/bookmarked candidates across multiple job openings.
- **Pool segmentation** — Organize candidates by tags, readiness tiers, and engagement status.
- **Bulk actions** — Mass shortlist, reject, or send engagement requests.

### Early Talent Engagement (`/employer/early-engagement`)
- **Pre-hire engagement** — Lock in promising candidates before graduation through early engagement programs.
- **Engagement tracking** — Monitor candidate interest levels, response rates, and commitment status.
- **Program management** — Create and manage internship-to-hire conversion programs.

### Hiring Pipeline (`/employer/hiring-pipeline`)
- **End-to-end pipeline view** — Track all candidates across hiring stages: Applicants → Shortlisted → Interviews → Hired.
- **Stage management** — Move candidates between stages with drag-and-drop or action buttons.
- **Interview scheduling** — Schedule and manage interview sessions with calendar integration.
- **Offer management** — Generate, send, and track offer letters and acceptance status.

### Applicants (`/employer/applicants`)
- **Applicant review queue** — Review incoming applications with AI match scores and quick-action buttons.
- **Bulk screening** — Filter and sort applicants by match score, experience, and readiness level.

---

## 🏫 University Portal

### Student Cohort Analytics (`/university/cohort-analytics`)
- **Programme Header Card** — Faculty name, programme title, cohort badge, and key metadata (Cohort Size: 186, Course Duration: 3 Years, Year of Study: Final Year, Data as of: 30 May 2026).
- **AI Insight Summary** — AI-generated cohort overview highlighting strengths (programming, project evidence) and weaknesses (cloud deployment, testing, interview readiness).
- **Overview Metrics** — Average Readiness Score (72%), High Readiness (48 students), Moderate Readiness (107 students), Need Support (31 students) with color-coded progress indicators.
- **Readiness Distribution** — Interactive donut chart (Recharts PieChart) breaking down cohort into High/Moderate/Need Support tiers with student counts and percentages.
- **Career Path Readiness** — Horizontal bar chart showing average readiness for target career paths (Full-stack Developer 76%, Data/AI Analyst 70%, AI Application Developer 64%, Cloud Engineer 52%).
- **Cohort Skill Gap Heatmap** — Table with stacked bar visualization showing High/Moderate/Low readiness distribution across 8 skill areas (Programming, Database, AI/Data, Cloud, Testing, Software Engineering, Communication, Career Readiness) with Gap Severity badges.
- **AI Intervention Recommendations** — Prioritized action cards (Cloud Deployment Workshop, GitHub Portfolio Clinic, Mock Interview Week, AI/RAG Mini Project Challenge) with priority levels and "Create Action Plan" links.
- **Students Needing Support** — Comprehensive intervention module featuring:
  - **5 Summary Stat Cards** — Students Need Support (31), High Risk Students (12), Need Cloud Bootcamp (8), Need Mock Interview (6), Need Portfolio Clinic (5).
  - **Detailed Student Table** — Student name/ID, readiness score with progress bars, main gap with icon, evidence issue description, recommended support badges, owner assignment, risk status (High/Medium), and "Create Plan" action buttons.
  - **Pagination** — Page navigation with "Showing X to Y of 31 students" counter.

### Future-State Curriculum Dashboard (`/university/future-state-curriculum`)
- **Programme Metadata Card** — Programme details with key metrics (Total Students: 10,000+, Data as of: 30 May 2026, Curriculum Version: 2025.1, Cohort: 2024).
- **Skills Coverage Overview** — 8-row table showing Market Demand %, Current Coverage %, Gap %, and Impact on Graduates for each skill area.
- **Priority Skill Gap Cards** — Top 4 gaps (DevOps/CI-CD, Cloud Deployment, AI/LLM/RAG, Testing & QA) with market demand, coverage, gap percentages, and year-over-year trend indicators.
- **Course Alignment Comparison Table** — Interactive table listing all courses with Market Demand badges (Very High/High/Medium), Alignment Score with color-coded progress bars, and Gap/Missing Skills lists.
- **Selected Course Details Sidebar** — Click any course row to open a contextual details panel showing recommended updates, suggested assessments, market skills addressed, and a "View Full Improvement Plan" action.

### Course Alignment Detail (`/university/future-state-curriculum/:courseId`)
- **Master Card Header** — Unified horizontal card with course title, code, priority badge, navigation buttons (Back to Course List, Mark as Planned), and 4 inline metrics: Market Demand, Current Alignment Score, Gap Severity, and Industry Demand Trend with SVG sparkline.
- **AI Diagnosis & Insight** — AI-generated analysis of current course coverage vs. market expectations.
- **Current Coverage vs Missing Skills** — Side-by-side lists showing currently covered topics and missing market skills (Cloud-native, Microservices, Docker, Kubernetes, etc.).
- **Recommended Syllabus Update** — Week-by-week suggested topic schedule for a new applied module.
- **Suggested Assessment Update** — New assignment format with detailed submission requirements and deliverables.
- **Market Skills Addressed** — Table showing 7 market skills with demand level, current coverage bars, and projected "after update" coverage bars.
- **Graduate Readiness Impact** — 3-column metrics showing Cloud & Deployment Readiness improvement (+18-25%), Industry Role Fit, and Overall Alignment Increase (+25-30%).
- **Implementation Plan** — 4-phase timeline: Planning (Week 1-2), Pilot (Week 3-8), Evaluate (Week 9-10), Full Rollout (Next Trimester).
- **Sticky Sidebar Panel** — Always-visible sidebar containing Course Snapshot, Top Missing Skills badges, Expected Impact checklist, and Action Center (Generate Syllabus Draft, Export Improvement Plan, Send to Curriculum Committee, Mark as Implementation Plan).

---

## Shared Platform Features

### Authentication & Role Selection
- **Landing Page** (`/`) — Marketing homepage with platform overview, feature highlights, and dashboard preview mockup.
- **Login Page** (`/login`) — Simulated login screen (no real authentication, redirects to role selection).
- **Role Selection** (`/select-role`) — Card-based role picker for Student, Employer, and University portals.

### Design System & Components
- **Reusable Component Library** — `Avatar`, `Badge`, `Button`, `Card`, `DataTable`, `InsightCard`, `Logo`, `ProgressBar`, `SearchFilterBar`, `Sidebar`, `StatCard`, `Tabs`, `TopHeader`.
- **Responsive Sidebar Navigation** — Role-specific navigation with active state highlighting, icon labels, and collapsible sections.
- **Top Header** — Dynamic breadcrumbs, contextual actions (Export, Dropdown filters), user profile with avatar and role label, and notification bell.
- **Design Tokens** — Consistent color palette (`primary: #5f33e1`, `violetSoft`, `ink`, `muted`), typography (Inter/system stack), and spacing scale via Tailwind config.

### Data Architecture
- **Mock Data Layer** — All page data is sourced from structured mock files (`mockStudent.js`, `mockEmployer.js`, `mockEmployerPortal.js`, `mockEmployerJobs.js`, `mockUniversity.js`) and inline data constants, designed for clean replacement with API endpoints.
- **React Context** — `EmployerPortalContext` provides shared employer state (company profile, active jobs, candidates, pipeline data) across all employer portal pages.

---

## Routes Summary

| Route | Page |
|-------|------|
| `/` | Landing Page |
| `/login` | Login Screen |
| `/select-role` | Role Selection |
| `/student/readiness-profile` | Adaptive Readiness Profile |
| `/student/evidence-hub` | Evidence Hub |
| `/student/growth-trajectory` | Growth Trajectory |
| `/student/skill-gaps-plan` | Skill Gaps & Learning Plan |
| `/student/opportunities` | Opportunity Discovery |
| `/student/applications` | Application Tracker |
| `/employer/dashboard` | Employer Command Center |
| `/employer/jobs` | Jobs Management |
| `/employer/smart-matching` | Smart Talent Matching |
| `/employer/smart-matching/candidate/:id` | Candidate Detail |
| `/employer/talent-search` | Talent Search |
| `/employer/talent-pool` | Talent Pool |
| `/employer/early-engagement` | Early Talent Engagement |
| `/employer/hiring-pipeline` | Hiring Pipeline |
| `/employer/applicants` | Applicant Review |
| `/university/cohort-analytics` | Student Cohort Analytics |
| `/university/future-state-curriculum` | Future-State Curriculum Dashboard |
| `/university/future-state-curriculum/:courseId` | Course Alignment Detail |

---

## Extension Notes

- **Adding Pages** — Create route files under `src/routes/<portal>/` and register them as nested routes in `src/App.jsx`.
- **Data Layer** — Mock data in `src/data/` is structured for clean backend/API replacement. Each mock file exports arrays and objects that mirror expected API response shapes.
- **Context Providers** — Shared portal state lives in `src/context/`. Add new context providers for cross-page state management.
- **Component Reuse** — All UI components in `src/components/` are portal-agnostic and designed for reuse across all three portals.
- **AI Simulation** — All AI-generated content (insights, summaries, match scores, recommendations) is currently mocked through structured data objects. Future integration points are clearly delineated.
