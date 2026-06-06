import { useEffect, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { ArrowRight, BarChart3, Briefcase, BriefcaseBusiness, Home, LogOut, Megaphone, Search, Settings, ShieldCheck, Sparkles, UserRoundCheck, Users, UsersRound, X } from 'lucide-react';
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
      ['Talent Lock-In', UserRoundCheck, '/employer/talent-lock-in', 'New'],
      ['Talent Pool', UsersRound, '/employer/applicants'],
      ['Shortlisted', ShieldCheck, '/employer/shortlisted'],
      ['Interviews', Users, '/employer/interviews'],
      ['Hired', BriefcaseBusiness, '/employer/hired'],
      ['Analytics & Reports', BarChart3, '/employer/analytics'],
    ].map(([label, icon, to, badge]) => ({ label, icon, to, badge })),
  },
  {
    label: 'Engagement',
    items: [
      ['Campaigns', Megaphone, '/employer/campaigns'],
      ['Early Engagement', Sparkles, '/employer/early-engagement'],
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
    title: 'Talent Search',
    subtitle: 'Query candidate databases using granular skills, degrees, and certified evidence.',
  },
  '/employer/smart-matching': {
    title: 'Smart Talent Matching',
    subtitle: 'AI-powered matches based on your job requirements and candidate evidence.',
  },
  '/employer/applicants': {
    title: 'Applicants',
    subtitle: 'Review incoming active candidate applications and resumes.',
  },
  '/employer/shortlisted': {
    title: 'Shortlisted Talent',
    subtitle: 'Manage candidate pools and tag favorites for team review.',
  },
  '/employer/interviews': {
    title: 'Interviews & Schedules',
    subtitle: 'Manage upcoming candidate evaluations, bookings, and panel feedback.',
  },
  '/employer/hired': {
    title: 'Hired Candidates',
    subtitle: 'Track hiring results, program offers, and accepted candidate sign-offs.',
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
      <Button className="rounded-xl px-6 py-2.5" onClick={() => headerConfig?.onPublish?.()}>
        Next: Set Trajectory Target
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
        footer={(
          <div className="rounded-2xl border border-primary/10 bg-gradient-to-br from-violetSoft via-white to-violetSoft p-4 shadow-card">
            <div className="mb-3 grid h-8 w-8 place-items-center rounded-full bg-amber-100 text-amber-500">
              <Sparkles size={16} />
            </div>
            <div className="text-sm font-black text-ink">Upgrade to Pro</div>
            <p className="mt-2 text-xs leading-5 text-muted">Unlock advanced matching, automation and insights.</p>
            <Button className="mt-4 w-full justify-center rounded-xl px-4 py-2.5 text-xs">Upgrade Now</Button>
          </div>
        )}
      />
      <main className="min-h-screen transition-all duration-300 lg:ml-64">
        <TopHeader
          user={{ name: 'TechNova Solutions', subtitle: 'Employer' }}
          title={isJobsPage ? null : currentRoute.title}
          subtitle={isJobsPage ? null : currentRoute.subtitle}
          onMenuClick={() => setIsSidebarOpen(true)}
          actionLabel={isJobsPage || isSmartMatchingPage || headerConfig?.actions ? undefined : 'Export Results'}
          actions={actions}
          notificationCount={isJobsPage || isSmartMatchingPage ? 3 : 2}
        />
        <div className="p-4 sm:p-6 lg:p-8">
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
