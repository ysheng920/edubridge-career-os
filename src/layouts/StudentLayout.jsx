import { useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { BarChart3, BriefcaseBusiness, ClipboardCheck, Download, Gauge, HelpCircle, Home, LogOut, Settings, Target, TrendingUp, UserRound } from 'lucide-react';
import Button from '../components/Button.jsx';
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

const routeInfo = {
  '/student/dashboard': {
    title: 'Dashboard',
    subtitle: 'Welcome to your student overview and progress hub.',
  },
  '/student/my-profile': {
    title: 'My Profile',
    subtitle: 'Manage your student details, degree status, and career interests.',
  },
  '/student/evidence-hub': {
    title: 'Evidence Hub',
    subtitle: 'Submit and organize academic assignments, certifications, and project proof.',
  },
  '/student/readiness-profile': {
    title: 'Adaptive Readiness Profile',
    subtitle: 'AI-powered profile built from your real academic and project evidence.',
  },
  '/student/growth-trajectory': {
    title: 'Growth Trajectory',
    subtitle: 'Visualize your skill evolution, course progression, and milestone gains.',
  },
  '/student/skill-gaps-plan': {
    title: 'Skill Gaps & Improvement Plan',
    subtitle: 'AI-powered analysis of your skill gaps and a personalized plan to reach your career goals.',
  },
  '/student/opportunities': {
    title: 'Opportunities',
    subtitle: 'Discover internships, full-time positions, and project briefs matching your profile.',
  },
  '/student/applications': {
    title: 'Applications Tracker',
    subtitle: 'Monitor your job applications, interview invitations, and employer offers.',
  },
  '/student/settings': {
    title: 'Settings',
    subtitle: 'Customize your portal notification preferences, credentials, and visibility.',
  },
  '/student/help': {
    title: 'Help & Support',
    subtitle: 'Browse student tutorials, system guides, or contact user support.',
  },
};

export default function StudentLayout() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const location = useLocation();
  const currentPath = location.pathname;
  const currentRoute = routeInfo[currentPath] || { title: 'Student Portal', subtitle: 'Career OS' };
  const skillGapsActions = (
    <>
      <Button variant="outline" className="hidden items-center gap-2 border-primary/30 bg-white px-5 py-3 text-sm font-black text-primary shadow-sm sm:inline-flex">
        <Download size={16} />
        Download Plan
      </Button>
      <div className="hidden h-14 min-w-[210px] rounded-lg border border-slate-200 bg-white px-5 py-2 shadow-sm md:block">
        <div className="text-xs font-bold text-muted">Target Role</div>
        <div className="mt-1 text-sm font-black text-ink">AI Application Developer</div>
      </div>
    </>
  );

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
          actionLabel={currentPath === '/student/skill-gaps-plan' ? null : 'Export Profile'}
          actions={currentPath === '/student/skill-gaps-plan' ? skillGapsActions : undefined}
          onMenuClick={() => setIsSidebarOpen(true)}
          title={currentRoute.title}
          subtitle={currentRoute.subtitle}
        />
        <div className="p-4 sm:p-6 lg:p-8">
          <Outlet />
        </div>
      </main>
    </div>
  );
}

