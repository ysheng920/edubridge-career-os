import { useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { BarChart3, Bell, Briefcase, Building2, CreditCard, HelpCircle, Home, LogOut, Search, Settings, ShieldCheck, Sparkles, UsersRound } from 'lucide-react';
import Sidebar from '../components/Sidebar.jsx';
import TopHeader from '../components/TopHeader.jsx';

const items = [
  ['Dashboard', Home, '/employer/dashboard'],
  ['Jobs', Briefcase, '/employer/jobs'],
  ['Talent Search', Search, '/employer/talent-search'],
  ['Smart Matching', Sparkles, '/employer/smart-matching', 'New'],
  ['Applicants', UsersRound, '/employer/applicants'],
  ['Shortlisted', ShieldCheck, '/employer/shortlisted'],
  ['Interviews', Bell, '/employer/interviews'],
  ['Hired', Building2, '/employer/hired'],
  ['Analytics', BarChart3, '/employer/analytics'],
  ['Company Profile', Building2, '/employer/company-profile'],
  ['Settings', Settings, '/employer/settings'],
  ['Billing', CreditCard, '/employer/billing'],
  ['Help & Support', HelpCircle, '/employer/help'],
  ['Log Out', LogOut, '/login'],
].map(([label, icon, to, badge]) => ({ label, icon, to, badge }));

const routeInfo = {
  '/employer/dashboard': {
    title: 'Dashboard',
    subtitle: 'Overview of recruiting activities, candidate searches, and matching jobs.',
  },
  '/employer/jobs': {
    title: 'Job Management',
    subtitle: 'Create and edit job postings, track applicant pipelines, and requirement tags.',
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
  '/employer/company-profile': {
    title: 'Company Profile',
    subtitle: 'Edit brand assets, website links, descriptions, and recruitment videos.',
  },
  '/employer/settings': {
    title: 'Settings',
    subtitle: 'Manage portal configurations, security credentials, and teammate invite flows.',
  },
  '/employer/billing': {
    title: 'Billing & Plans',
    subtitle: 'View billing history, update payment options, and upgrade subscription tiers.',
  },
  '/employer/help': {
    title: 'Help & Support',
    subtitle: 'Review recruiter toolkits, API documentation, or contact account managers.',
  },
};

export default function EmployerLayout() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const location = useLocation();
  const currentPath = location.pathname;
  const currentRoute = routeInfo[currentPath] || { title: 'Employer Portal', subtitle: 'Career OS' };

  return (
    <div>
      <Sidebar
        label="Employer Portal"
        items={items}
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
        footer={<div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm"><b>Upgrade to Pro</b><p className="mt-2 text-muted">Get advanced filters and AI insights.</p></div>}
      />
      <main className="lg:ml-64 min-h-screen transition-all duration-300">
        <TopHeader
          user={{ name: 'TechNova Solutions', subtitle: 'Employer' }}
          actionLabel="Export Results"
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

