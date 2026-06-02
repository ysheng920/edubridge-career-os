import { useState } from 'react';
import { Outlet } from 'react-router-dom';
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

export default function EmployerLayout() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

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
        />
        <div className="p-4 sm:p-6 lg:p-8">
          <Outlet />
        </div>
      </main>
    </div>
  );
}

