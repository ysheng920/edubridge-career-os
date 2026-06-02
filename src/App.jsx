import { Navigate, Route, Routes } from 'react-router-dom';
import LandingPage from './routes/LandingPage.jsx';
import LoginPage from './routes/LoginPage.jsx';
import RoleSelectionPage from './routes/RoleSelectionPage.jsx';
import AdaptiveReadinessProfile from './routes/student/AdaptiveReadinessProfile.jsx';
import SkillGapsPlan from './routes/student/SkillGapsPlan.jsx';
import SmartTalentMatching from './routes/employer/SmartTalentMatching.jsx';
import CurriculumAlignment from './routes/university/CurriculumAlignment.jsx';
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
        <Route path="skill-gaps-plan" element={<SkillGapsPlan />} />
        <Route path="*" element={<ComingSoon area="Student Portal" />} />
      </Route>
      <Route path="/employer" element={<EmployerLayout />}>
        <Route index element={<Navigate to="/employer/smart-matching" replace />} />
        <Route path="smart-matching" element={<SmartTalentMatching />} />
        <Route path="*" element={<ComingSoon area="Employer Portal" />} />
      </Route>
      <Route path="/university" element={<UniversityLayout />}>
        <Route index element={<Navigate to="/university/alignment-overview" replace />} />
        <Route path="alignment-overview" element={<CurriculumAlignment />} />
        <Route path="*" element={<ComingSoon area="University Portal" />} />
      </Route>
    </Routes>
  );
}
