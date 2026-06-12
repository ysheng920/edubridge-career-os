import { useEffect, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { BookOpenCheck, HelpCircle, LogOut, Settings, ShieldCheck, Users } from 'lucide-react';
import Sidebar from '../components/Sidebar.jsx';
import TopHeader from '../components/TopHeader.jsx';

const items = [
  ['Student Cohort Analytics', Users, '/university/cohort-analytics'],
  ['Future-State Curriculum', BookOpenCheck, '/university/future-state-curriculum'],
  ['Settings', Settings, '/university/settings', true],
  ['Help & Support', HelpCircle, '/university/help'],
  ['Log Out', LogOut, '/login'],
].map(([label, icon, to, dividerBefore]) => ({ label, icon, to, dividerBefore }));

const routeInfo = {
  '/university/cohort-analytics': {
    title: 'Student Cohort Analytics',
    subtitle: 'Analyze student capabilities, alignment ratings, and hiring signals.',
  },
  '/university/future-state-curriculum': {
    title: 'Future-State Curriculum Dashboard',
    subtitle: 'Align your curriculum with real-time market demand and design future-ready programs.',
  },
  '/university/settings': {
    title: 'Settings',
    subtitle: 'Manage academic calendars, course configurations, and admin access keys.',
  },
  '/university/help': {
    title: 'Help & Support',
    subtitle: 'Read curriculum design articles, alignment guides, or contact user support.',
  },
};

export default function UniversityLayout() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [headerConfig, setHeaderConfig] = useState(null);
  const [headerMessage, setHeaderMessage] = useState('');
  const location = useLocation();
  const currentPath = location.pathname;

  useEffect(() => {
    if (!headerMessage) return;
    const timer = setTimeout(() => setHeaderMessage(''), 1800);
    return () => clearTimeout(timer);
  }, [headerMessage]);

  const currentRoute = routeInfo[currentPath] || { title: 'University Portal', subtitle: 'Career OS' };

  return (
    <div>
      <Sidebar
        title="Sunway University"
        subtitle="Career OS"
        label="University Portal"
        items={items}
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
        footer={<div className="rounded-xl bg-violetSoft p-4 text-sm"><ShieldCheck className="mb-3 text-primary" /><b>Need help?</b><p className="mt-2 text-muted">Learn how alignment scores are calculated.</p></div>}
      />
      <main className="lg:ml-64 min-h-screen transition-all duration-300">
        <TopHeader
          user={headerConfig?.user || { name: 'Dr. Elaine Tan', subtitle: 'Programme Lead', avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=240&q=80' }}
          actionLabel={headerConfig ? undefined : "Export"}
          onMenuClick={() => setIsSidebarOpen(true)}
          title={headerConfig?.title !== undefined ? headerConfig.title : currentRoute.title}
          subtitle={headerConfig?.subtitle !== undefined ? headerConfig.subtitle : currentRoute.subtitle}
          actions={headerConfig?.actions || null}
        />
        <div className="px-4 py-4 sm:px-6 sm:py-6 lg:px-24 lg:py-8 2xl:px-40">
          {headerMessage && (
            <div className="mb-4 rounded-2xl border border-primary/15 bg-violetSoft px-4 py-3 text-sm font-medium text-primary">
              {headerMessage}
            </div>
          )}
          <Outlet context={{ setHeaderConfig, setHeaderMessage }} />
        </div>
      </main>
    </div>
  );
}

