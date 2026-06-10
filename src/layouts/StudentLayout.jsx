import { useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { BarChart3, BriefcaseBusiness, CalendarDays, ClipboardCheck, Download, Eye, Gauge, HelpCircle, LogOut, Plus, PlayCircle, RefreshCw, Settings, Star, Target, TrendingUp } from 'lucide-react';
import Button from '../components/Button.jsx';
import Sidebar from '../components/Sidebar.jsx';
import TopHeader from '../components/TopHeader.jsx';
import { student } from '../data/mockStudent.js';

const items = [
  ['Career Profile', Gauge, '/student/readiness-profile'],
  ['Evidence Hub', ClipboardCheck, '/student/evidence-hub'],
  ['Growth Trajectory', TrendingUp, '/student/growth-trajectory'],
  ['Growth Trajectory Old', TrendingUp, '/student/growth-trajectory-old'],
  ['Skill Gaps & Plan', Target, '/student/skill-gaps-plan'],
  ['Opportunities', BriefcaseBusiness, '/student/opportunities'],
  ['Applications & Invitations', BarChart3, '/student/applications'],
  ['Settings', Settings, '/student/settings'],
  ['Help & Support', HelpCircle, '/student/help'],
  ['Log Out', LogOut, '/login'],
].map(([label, icon, to]) => ({ label, icon, to }));

const routeInfo = {
  '/student/evidence-hub': {
    title: 'Evidence Hub',
    subtitle: 'Connect your accounts and upload your academic & project evidence.',
  },
  '/student/readiness-profile': {
    title: 'Career Profile',
    subtitle: 'Your evidence-backed readiness profile built from your academic, project, and career activity.',
  },
  '/student/growth-trajectory': {
    title: 'Growth Trajectory',
    subtitle: "See how your skills have evolved over time and where you're headed next.",
  },
  '/student/growth-trajectory-old': {
    title: 'Growth Trajectory Old',
    subtitle: 'Previous timeline view kept for comparison.',
  },
  '/student/skill-gaps-plan': {
    title: 'Skill Gaps & Improvement Plan',
    subtitle: 'AI-powered analysis of your skill gaps and a personalized plan to reach your career goals.',
  },
  '/student/opportunities': {
    title: 'Opportunity Recommendations',
    subtitle: 'AI-powered matches based on your skills, evidence and growth trajectory.',
  },
  '/student/applications': {
    title: 'Applications & Invitations',
    subtitle: 'Track your applications, inbound matches, and next steps in your career journey.',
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
  const careerProfileActions = (
    <>
      <Button variant="outline" className="hidden items-center gap-2 border-primary/30 bg-white px-5 py-3 text-sm font-black text-primary shadow-sm sm:inline-flex">
        <Eye size={16} />
        View as Employer
      </Button>
      <Button className="hidden items-center gap-2 px-5 py-3 text-sm font-black sm:inline-flex">
        <Download size={16} />
        Export Profile
      </Button>
    </>
  );
  const evidenceHubActions = (
    <>
      <Button variant="outline" className="hidden items-center gap-2 border-primary/30 bg-white px-5 py-3 text-sm font-black text-primary shadow-sm sm:inline-flex">
        <PlayCircle size={16} />
        How it works
      </Button>
      <Button className="hidden items-center gap-2 px-5 py-3 text-sm font-black sm:inline-flex">
        <Plus size={16} />
        Add Evidence
      </Button>
    </>
  );
  const opportunitiesActions = (
    <Button variant="outline" className="hidden items-center gap-2 border-primary/30 bg-white px-5 py-3 text-sm font-black text-primary shadow-sm sm:inline-flex">
      <Star size={16} />
      Save Search
    </Button>
  );
  const growthActions = (
    <>
      <Button variant="outline" className="hidden items-center gap-2 border-primary/30 bg-white px-5 py-3 text-sm font-black text-primary shadow-sm sm:inline-flex">
        <CalendarDays size={16} />
        Last updated: 30 May 2026
      </Button>
      <Button variant="outline" className="hidden h-11 w-11 items-center justify-center border-primary/30 bg-white p-0 text-primary shadow-sm sm:inline-flex">
        <RefreshCw size={16} />
      </Button>
    </>
  );
  const applicationsActions = <></>;
  const routeActions = currentPath === '/student/skill-gaps-plan'
    ? skillGapsActions
    : currentPath === '/student/readiness-profile'
      ? careerProfileActions
      : currentPath === '/student/evidence-hub'
        ? evidenceHubActions
        : currentPath === '/student/opportunities'
          ? opportunitiesActions
          : currentPath === '/student/growth-trajectory' || currentPath === '/student/growth-trajectory-old'
            ? growthActions
            : currentPath === '/student/applications'
              ? applicationsActions
      : undefined;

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
          actionLabel={routeActions ? null : 'Export Profile'}
          actions={routeActions}
          onMenuClick={() => setIsSidebarOpen(true)}
          title={currentRoute.title}
          subtitle={currentRoute.subtitle}
        />
        <div className="px-4 py-4 sm:px-6 sm:py-6 lg:px-24 lg:py-8 2xl:px-40">
          <Outlet />
        </div>
      </main>
    </div>
  );
}

