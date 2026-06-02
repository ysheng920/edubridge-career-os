import { useState } from 'react';
import { Outlet } from 'react-router-dom';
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

export default function UniversityLayout() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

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
        />
        <div className="p-4 sm:p-6 lg:p-8">
          <Outlet />
        </div>
      </main>
    </div>
  );
}

