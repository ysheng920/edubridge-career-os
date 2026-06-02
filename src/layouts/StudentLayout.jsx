import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { BarChart3, BriefcaseBusiness, ClipboardCheck, Gauge, HelpCircle, Home, LogOut, Settings, Target, TrendingUp, UserRound } from 'lucide-react';
import Sidebar from '../components/Sidebar.jsx';
import TopHeader from '../components/TopHeader.jsx';
import { student } from '../data/mockStudent.js';

const items = [
  ['Dashboard', Home, '/student/dashboard'],
  ['My Profile', UserRound, '/student/my-profile'],
  ['Evidence Hub', ClipboardCheck, '/student/evidence-hub'],
  ['Readiness Profile', Gauge, '/student/readiness-profile'],
  ['Growth Trajectory', TrendingUp, '/student/growth-trajectory'],
  ['Skill Gaps & Plan', Target, '/student/skill-gaps-plan'],
  ['Opportunities', BriefcaseBusiness, '/student/opportunities'],
  ['Applications', BarChart3, '/student/applications'],
  ['Settings', Settings, '/student/settings'],
  ['Help & Support', HelpCircle, '/student/help'],
  ['Log Out', LogOut, '/login'],
].map(([label, icon, to]) => ({ label, icon, to }));

export default function StudentLayout() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div>
      <Sidebar
        label="Student Portal"
        items={items}
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />
      <main className="lg:ml-64 min-h-screen transition-all duration-300">
        <TopHeader
          user={student}
          actionLabel="Export Profile"
          onMenuClick={() => setIsSidebarOpen(true)}
        />
        <div className="p-4 sm:p-6 lg:p-8">
          <Outlet />
        </div>
      </main>
    </div>
  );
}

