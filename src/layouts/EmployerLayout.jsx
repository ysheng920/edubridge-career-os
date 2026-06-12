import { useEffect, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import {
  ArrowRight,
  Briefcase,
  BriefcaseBusiness,
  Home,
  LogOut,
  Search,
  Settings,
  Sparkles,
  Users,
  X,
  Megaphone,
  Calendar,
  MessageSquare,
  LineChart,
} from 'lucide-react';
import Button from '../components/Button.jsx';
import Sidebar from '../components/Sidebar.jsx';
import TopHeader from '../components/TopHeader.jsx';

const sections = [
  {
    label: 'Employer Portal',
    items: [
      ['Dashboard', Home, '/employer/dashboard'],
      ['Create Role', Sparkles, '/employer/jobs'],
      ['My Job Roles', Briefcase, '/employer/talent-search'],
      ['Smart Matching', Sparkles, '/employer/smart-matching'],
      ['Hiring Pipeline', BriefcaseBusiness, '/employer/hiring-pipeline'],
      ['Talent Pool', Users, '/employer/talent-pool'],
      ['Talent Lock-In', LockIcon, '/employer/early-engagement', 'New'],
    ].map(([label, icon, to, badge]) => ({ label, icon, to, badge })),
  },
  {
    label: 'Engagement',
    items: [
      ['Campaigns', Megaphone, '/employer/campaigns'],
      ['Events', Calendar, '/employer/events'],
      ['Communication', MessageSquare, '/employer/communication'],
      ['Analytics', LineChart, '/employer/analytics'],
    ].map(([label, icon, to]) => ({ label, icon, to })),
  },
  {
    label: 'Account',
    items: [
      ['Company Profile', BriefcaseBusiness, '/employer/company-profile'],
      ['Team Members', Users, '/employer/team-members'],
      ['Settings', Settings, '/employer/settings'],
      ['Log Out', LogOut, '/login'],
    ].map(([label, icon, to]) => ({ label, icon, to })),
  },
];

const routeInfo = {
  '/employer/dashboard': {
    title: 'Dashboard',
    subtitle: 'Overview of recruiting activities, candidate searches, and matching jobs.',
  },
  '/employer/jobs': {
    title: 'Create Role & Trajectory Targeter',
    subtitle: 'Define what the role needs today and where the talent should grow next.',
  },
  '/employer/talent-search': {
    title: 'My Job Roles',
    subtitle: 'Manage all job roles published by TechNova Solutions and track your hiring pipeline.',
  },
  '/employer/smart-matching': {
    title: 'Smart Talent Matching',
    subtitle: 'AI-powered matches based on your job requirements and candidate evidence.',
  },
  '/employer/talent-pool': {
    title: 'Talent Pool',
    subtitle: 'Discover high-potential talent and build relationships early.',
  },
  '/employer/applicants': {
    title: 'Applicants',
    subtitle: 'Review incoming active candidate applications and resumes.',
  },
  '/employer/hiring-pipeline': {
    title: 'Hiring Pipeline',
    subtitle: 'Manage candidates across all stages of your hiring workflow.',
  },
  '/employer/early-engagement': {
    title: 'Talent Lock-In / Early Engagement',
    subtitle: 'Engage promising talent early, build relationships and stay top-of-mind.',
  },
  '/employer/analytics': {
    title: 'Talent Analytics',
    subtitle: 'Inspect hiring conversion metrics, pipeline speed, and alignment reports.',
  },
};

export default function EmployerLayout() {
  const location = useLocation();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [headerMessage, setHeaderMessage] = useState('');
  const [headerConfig, setHeaderConfig] = useState(null);
  const isJobsPage = location.pathname.startsWith('/employer/jobs');
  const isSmartMatchingPage = location.pathname.startsWith('/employer/smart-matching');
  const currentRoute = routeInfo[location.pathname] || { title: 'Employer Portal', subtitle: 'Career OS' };

  useEffect(() => {
    if (!headerMessage) {
      return undefined;
    }
    const timer = setTimeout(() => setHeaderMessage(''), 1800);
    return () => clearTimeout(timer);
  }, [headerMessage]);

  const actions = isJobsPage ? (
    <div className="flex items-center gap-3">
      <Button variant="outline" className="rounded-xl px-5 py-2.5" onClick={() => headerConfig?.onSaveDraft?.()}>
        Save Draft
      </Button>
      <Button className="rounded-xl px-6 py-2.5" onClick={() => headerConfig?.onNext?.() || headerConfig?.onPublish?.()}>
        {headerConfig?.nextLabel || 'Next: AI JD Parser'}
        <ArrowRight size={16} />
      </Button>
      <button className="grid h-10 w-10 place-items-center rounded-lg text-ink hover:bg-slate-50" aria-label="Close">
        <X size={22} />
      </button>
    </div>
  ) : headerConfig?.actions || null;

  return (
    <div>
      <Sidebar
        sections={sections}
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
        showDefaultFooter={false}
        footer={
          <div className="rounded-2xl bg-violetSoft/70 p-4 border border-primary/5 flex flex-col gap-1 shadow-sm">
            <span className="text-xs font-bold text-ink">Need help?</span>
            <a href="#help" className="text-xs font-black text-primary hover:underline flex items-center justify-between">
              Visit our Help Center <ArrowRight size={13} />
            </a>
          </div>
        }
      />
      <main className="min-h-screen transition-all duration-300 lg:ml-64">
        <TopHeader
          user={{ name: 'TechNova Solutions', subtitle: 'Employer' }}
          title={currentRoute.title}
          subtitle={currentRoute.subtitle}
          onMenuClick={() => setIsSidebarOpen(true)}
          actionLabel={isJobsPage || isSmartMatchingPage || headerConfig?.actions ? undefined : 'Export Results'}
          actions={actions}
          notificationCount={isJobsPage || isSmartMatchingPage ? 3 : 2}
        />
        <div className="px-4 py-4 sm:px-6 sm:py-6 lg:px-8 lg:py-8 2xl:px-8">
          {headerMessage ? (
            <div className="mb-4 rounded-2xl border border-primary/15 bg-violetSoft px-4 py-3 text-sm font-medium text-primary">
              {headerMessage}
            </div>
          ) : null}
          <Outlet context={{ setHeaderConfig, setHeaderMessage }} />
        </div>
      </main>
    </div>
  );
}

function LockIcon(props) {
  return <Sparkles {...props} />;
}
