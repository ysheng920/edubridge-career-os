import { Building2, GraduationCap, UserRound } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Button from '../components/Button.jsx';
import Card from '../components/Card.jsx';
import Logo from '../components/Logo.jsx';

const roles = [
  { title: 'Candidate / Student', icon: UserRound, description: 'Build evidence-backed readiness profiles and discover opportunities.', to: '/student/readiness-profile' },
  { title: 'Employer', icon: Building2, description: 'Find job-ready talent with AI match explanations and evidence highlights.', to: '/employer/smart-matching' },
  { title: 'University', icon: GraduationCap, description: 'Compare syllabus coverage with market demand and prioritize updates.', to: '/university/alignment-overview' },
];

export default function RoleSelectionPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen px-10 py-8">
      <Logo />
      <div className="mx-auto mt-20 max-w-5xl text-center">
        <div className="text-sm font-bold uppercase tracking-wide text-primary">Choose your workspace</div>
        <h1 className="mt-3 text-5xl font-black text-ink">Where should EduBridge take you?</h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-muted">Each portal shares the same evidence engine, but the workflows are tuned for different users.</p>
        <div className="mt-12 grid grid-cols-3 gap-6 text-left">
          {roles.map(({ title, icon: Icon, description, to }) => (
            <Card key={title} className="group hover:-translate-y-1 hover:border-primary/35">
              <div className="grid h-16 w-16 place-items-center rounded-xl bg-violetSoft text-primary transition group-hover:scale-105"><Icon size={30} /></div>
              <h2 className="mt-8 text-2xl font-black text-ink">{title}</h2>
              <p className="mt-3 min-h-16 leading-7 text-muted">{description}</p>
              <Button onClick={() => navigate(to)} className="mt-8 w-full">Open Portal</Button>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
