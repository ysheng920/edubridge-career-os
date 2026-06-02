import { useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { BarChart3, BookOpenCheck, FileText, GitCompare, GraduationCap, HelpCircle, Home, LogOut, Settings, ShieldCheck, Target } from 'lucide-react';
import Sidebar from '../components/Sidebar.jsx';
import TopHeader from '../components/TopHeader.jsx';

const items = [
  ['Overview', Home, '/university/overview'],
  ['Alignment Overview', GraduationCap, '/university/alignment-overview'],
  ['Syllabus Review', BookOpenCheck, '/university/syllabus-review'],
  ['Course Compare', GitCompare, '/university/course-compare'],
  ['Skill Gaps', Target, '/university/skill-gaps'],
  ['Reports', FileText, '/university/reports'],
  ['Settings', Settings, '/university/settings'],
  ['Help & Support', HelpCircle, '/university/help'],
  ['Log Out', LogOut, '/login'],
].map(([label, icon, to]) => ({ label, icon, to }));

const routeInfo = {
  '/university/overview': {
    title: 'Overview Dashboard',
    subtitle: 'Manage degree programs, department alignment, and curriculum review stats.',
  },
  '/university/alignment-overview': {
    title: 'Curriculum vs Market Alignment',
    subtitle: 'Compare your current program with market demand and get clear update recommendations.',
  },
  '/university/syllabus-review': {
    title: 'Syllabus Review',
    subtitle: 'Deconstruct course outline modules, syllabus texts, and match covered capabilities.',
  },
  '/university/course-compare': {
    title: 'Course Compare',
    subtitle: 'Benchmark programs against other institutions, certifications, and industry criteria.',
  },
  '/university/skill-gaps': {
    title: 'Syllabus Skill Gaps',
    subtitle: 'Identify key market skills omitted in your syllabus to update module guidelines.',
  },
  '/university/reports': {
    title: 'Alignment Reports',
    subtitle: 'Generate accreditation charts, syllabus coverage audits, and improvement drafts.',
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
  const location = useLocation();
  const currentPath = location.pathname;
  const currentRoute = routeInfo[currentPath] || { title: 'University Portal', subtitle: 'Career OS' };

  return (
    <div>
      <Sidebar
        title="Sunway University"
        subtitle="Career OS"
        label=""
        items={items}
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
        footer={<div className="rounded-xl bg-violetSoft p-4 text-sm"><ShieldCheck className="mb-3 text-primary" /><b>Need help?</b><p className="mt-2 text-muted">Learn how alignment scores are calculated.</p></div>}
      />
      <main className="lg:ml-64 min-h-screen transition-all duration-300">
        <TopHeader
          user={{ name: 'Dr. Elaine Tan', subtitle: 'Programme Lead', avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=240&q=80' }}
          actionLabel="Export"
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

