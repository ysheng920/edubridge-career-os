import { Navigate, Route, Routes } from 'react-router-dom';
import LandingPage from './routes/LandingPage.jsx';
import LoginPage from './routes/LoginPage.jsx';
import RoleSelectionPage from './routes/RoleSelectionPage.jsx';
import AdaptiveReadinessProfile from './routes/student/AdaptiveReadinessProfile.jsx';
import Applications from './routes/student/Applications.jsx';
import EvidenceHub from './routes/student/EvidenceHub.jsx';
import GrowthTrajectory from './routes/student/GrowthTrajectory.jsx';
import GrowthTrajectoryOld from './routes/student/GrowthTrajectoryOld.jsx';
import Opportunities from './routes/student/Opportunities.jsx';
import SkillGapsPlan from './routes/student/SkillGapsPlan.jsx';
import Analytics from './routes/employer/Analytics.jsx';
import Applicants from './routes/employer/Applicants.jsx';
import Dashboard from './routes/employer/Dashboard.jsx';
import HiringPipeline from './routes/employer/HiringPipeline.jsx';
import JobsManagement from './routes/employer/JobsManagement.jsx';
import SmartTalentCandidateDetail from './routes/employer/SmartTalentCandidateDetail.jsx';
import SmartTalentMatching from './routes/employer/SmartTalentMatching.jsx';
import TalentLockIn from './routes/employer/TalentLockIn.jsx';
import TalentPool from './routes/employer/TalentPool.jsx';
import TalentSearch from './routes/employer/TalentSearch.jsx';
import CurriculumAlignment from './routes/university/CurriculumAlignment.jsx';
import FutureStateCurriculum from './routes/university/FutureStateCurriculum.jsx';
import StudentCohortAnalytics from './routes/university/StudentCohortAnalytics.jsx';
import StudentLayout from './layouts/StudentLayout.jsx';
import EmployerLayout from './layouts/EmployerLayout.jsx';
import UniversityLayout from './layouts/UniversityLayout.jsx';
import ComingSoon from './routes/ComingSoon.jsx';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/select-role" element={<RoleSelectionPage />} />
      <Route path="/student" element={<StudentLayout />}>
        <Route index element={<Navigate to="/student/readiness-profile" replace />} />
        <Route path="readiness-profile" element={<AdaptiveReadinessProfile />} />
        <Route path="evidence-hub" element={<EvidenceHub />} />
        <Route path="growth-trajectory" element={<GrowthTrajectory />} />
        <Route path="growth-trajectory-old" element={<GrowthTrajectoryOld />} />
        <Route path="skill-gaps-plan" element={<SkillGapsPlan />} />
        <Route path="opportunities" element={<Opportunities />} />
        <Route path="applications" element={<Applications />} />
        <Route path="*" element={<ComingSoon area="Student Portal" />} />
      </Route>
      <Route path="/employer" element={<EmployerLayout />}>
        <Route index element={<Navigate to="/employer/dashboard" replace />} />
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="jobs" element={<JobsManagement />} />
        <Route path="talent-search" element={<TalentSearch />} />
        <Route path="smart-matching" element={<SmartTalentMatching />} />
        <Route path="smart-matching/candidate/:candidateId" element={<SmartTalentCandidateDetail />} />
        <Route path="talent-pool" element={<TalentPool />} />
        <Route path="early-engagement" element={<TalentLockIn />} />
        <Route path="applicants" element={<Applicants />} />
        <Route path="hiring-pipeline" element={<HiringPipeline />} />
        <Route path="shortlisted" element={<Navigate to="/employer/hiring-pipeline" replace />} />
        <Route path="interviews" element={<Navigate to="/employer/hiring-pipeline" replace />} />
        <Route path="hired" element={<Navigate to="/employer/hiring-pipeline" replace />} />
        <Route path="analytics" element={<Analytics />} />
        <Route path="*" element={<ComingSoon area="Employer Portal" />} />
      </Route>
      <Route path="/university" element={<UniversityLayout />}>
        <Route index element={<Navigate to="/university/future-state-curriculum" replace />} />
        <Route path="cohort-analytics" element={<StudentCohortAnalytics />} />
        <Route path="future-state-curriculum" element={<FutureStateCurriculum />} />
        <Route path="alignment-overview" element={<CurriculumAlignment />} />
        <Route path="*" element={<ComingSoon area="University Portal" />} />
      </Route>
    </Routes>
  );
}
