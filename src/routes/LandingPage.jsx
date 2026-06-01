import { ArrowRight, BarChart3, Briefcase, CheckCircle2, ChevronDown, FileText, Landmark, PlayCircle, SearchCheck, Sparkles, Target, TrendingUp } from 'lucide-react';
import { Link } from 'react-router-dom';
import Button from '../components/Button.jsx';
import Card from '../components/Card.jsx';
import Logo from '../components/Logo.jsx';
import ProgressBar from '../components/ProgressBar.jsx';
import Badge from '../components/Badge.jsx';

function DashboardPreview() {
  return (
    <div className="glass-card rounded-2xl p-6">
      <div className="flex gap-5">
        <div className="w-44 border-r border-slate-200 pr-5">
          <Logo compact />
          {['Dashboard', 'My Profile', 'Evidence Hub', 'Readiness Profile', 'Growth Trajectory', 'Skill Gaps & Plan', 'Opportunities'].map((item, index) => (
            <div key={item} className={`mt-3 rounded-lg px-3 py-2 text-xs font-bold ${index === 0 ? 'bg-violetSoft text-primary' : 'text-muted'}`}>{item}</div>
          ))}
        </div>
        <div className="flex-1">
          <div className="flex items-center justify-between">
            <div><h3 className="text-xl font-black text-ink">Welcome back, Vianne!</h3><p className="text-xs text-muted">Career readiness overview for today.</p></div>
            <div className="h-10 w-10 rounded-full bg-[url('https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=120&q=80')] bg-cover" />
          </div>
          <div className="mt-5 grid grid-cols-3 gap-4">
            <Card className="p-4"><div className="text-xs font-bold">Overall Readiness</div><div className="mt-2 text-4xl font-black text-primary">72%</div><Badge tone="green">Good</Badge></Card>
            <Card className="p-4"><div className="text-xs font-bold">Career Direction</div><div className="mt-3 text-xl font-black text-primary">AI Application Developer</div><Button variant="subtle" className="mt-4 px-3 py-2 text-xs">View Paths <ArrowRight size={14} /></Button></Card>
            <Card className="p-4"><div className="text-xs font-bold">Evidence Sources</div><div className="mt-2 text-2xl font-black">5 <span className="text-xs text-emerald-600">Active</span></div><div className="mt-4 flex gap-3 text-primary"><FileText /><Briefcase /><Landmark /></div></Card>
          </div>
          <div className="mt-4 grid grid-cols-3 gap-4">
            <Card className="col-span-2 p-4"><div className="text-xs font-bold">Growth Trajectory</div><div className="mt-8 flex items-center gap-2"><span className="h-3 w-3 rounded-full bg-emerald-500" /><ProgressBar value={72} /><span className="h-3 w-3 rounded-full bg-slate-300" /></div><div className="mt-4 grid grid-cols-4 text-center text-[10px] font-bold text-muted"><span>Fundamentals</span><span>Full Stack</span><span className="text-primary">AI Transition</span><span>AI Engineer</span></div></Card>
            <Card className="p-4"><div className="text-xs font-bold">Top Strengths</div>{['Hands-on projects', 'Full-stack dev', 'LLM/RAG'].map((s) => <div key={s} className="mt-3 flex items-center gap-2 text-xs"><CheckCircle2 size={14} className="text-emerald-500" />{s}</div>)}</Card>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function LandingPage() {
  const logos = ['UTAR', "TAYLOR'S", 'Microsoft', 'Grab', 'aws', 'Shopee', 'MDEC', 'PETRONAS'];
  const features = [
    ['AI-Driven Insights', Sparkles, 'AI analyzes evidence to assess skills and readiness.'],
    ['Evidence-Based Profiles', FileText, 'Showcase projects, code, certificates and experience.'],
    ['Growth Trajectory', TrendingUp, 'Track your learning journey over time.'],
    ['Smart Opportunities', Briefcase, 'Get matched with internships that fit your skills.'],
    ['Skill Gap & Plan', Target, 'Discover gaps and level up faster.'],
  ];
  const audiences = [
    ['For Students', 'Build your profile. Track your growth. Get noticed by top employers.', 'Get Started Free'],
    ['For Universities', 'Empower students with data-driven insights and career readiness.', 'Learn More'],
    ['For Employers', 'Discover job-ready talent with verified skills and real evidence.', 'Hire Talent'],
  ];

  return (
    <div className="min-h-screen bg-white/50">
      <header className="mx-auto flex max-w-[1760px] items-center justify-between px-16 py-7">
        <Logo />
        <nav className="flex items-center gap-11 text-sm font-black text-ink">
          {['For Students', 'For Universities', 'For Employers', 'Resources'].map((item) => <span key={item} className="flex items-center gap-2">{item}<ChevronDown size={15} /></span>)}
          <span>About Us</span>
        </nav>
        <div className="flex gap-4"><Link to="/login"><Button variant="outline">Login</Button></Link><Link to="/select-role"><Button>Sign Up Free</Button></Link></div>
      </header>

      <section className="mx-auto grid max-w-[1760px] grid-cols-[0.9fr_1.35fr] gap-10 px-16 pb-8 pt-6">
        <div className="pt-10">
          <Badge>AI-Powered Career Readiness Platform</Badge>
          <h1 className="mt-8 text-6xl font-black leading-[1.08] text-ink">Build Capability.<br />Show Evidence.<br /><span className="text-primary">Unlock Opportunities.</span></h1>
          <p className="mt-7 max-w-xl text-xl leading-8 text-[#24366f]">EduBridge helps students build real-world skills, track their growth, and stand out to employers with evidence-backed readiness profiles.</p>
          <div className="mt-9 flex gap-5"><Link to="/select-role"><Button className="px-8">Get Started for Free <ArrowRight size={19} /></Button></Link><Button variant="outline" className="px-8">See How It Works <PlayCircle size={19} /></Button></div>
          <div className="mt-10 flex items-center gap-7"><div className="flex -space-x-3">{[1,2,3,4].map((n) => <div key={n} className="h-11 w-11 rounded-full border-2 border-white bg-slate-200 bg-cover" style={{backgroundImage:`url(https://i.pravatar.cc/80?img=${n+20})`}} />)}<div className="grid h-11 w-11 place-items-center rounded-full border-2 border-white bg-primary text-sm font-black text-white">+2K</div></div><div className="text-sm font-bold text-ink"><div className="text-amber-400">★★★★★</div>Trusted by 10,000+ students,<br />universities and employers</div></div>
        </div>
        <DashboardPreview />
      </section>

      <section className="border-y border-slate-200 bg-white/80 py-6 text-center">
        <div className="text-xs font-black uppercase tracking-[0.24em] text-[#536195]">Trusted by leading universities & companies</div>
        <div className="mx-auto mt-5 flex max-w-[1400px] items-center justify-between text-2xl font-black text-slate-500">{logos.map((logo) => <span key={logo}>{logo}</span>)}</div>
      </section>

      <section className="mx-auto max-w-[1600px] px-16 py-10">
        <div className="grid grid-cols-5 gap-7">{features.map(([title, Icon, text]) => <div key={title} className="flex gap-4"><div className="grid h-14 w-14 shrink-0 place-items-center rounded-xl bg-violetSoft text-primary"><Icon /></div><div><h3 className="font-black">{title}</h3><p className="mt-2 text-sm leading-6 text-muted">{text}</p></div></div>)}</div>
        <div className="mt-10 grid grid-cols-3 gap-7">
          {audiences.map(([title, text, cta], i) => (
            <Card key={title} className={`relative min-h-56 overflow-hidden ${i === 0 ? 'bg-violetSoft' : i === 1 ? 'bg-emerald-50' : 'bg-orange-50'}`}>
              <h3 className="text-2xl font-black text-ink">{title}</h3><p className="mt-3 max-w-xs leading-7 text-[#24366f]">{text}</p><Button variant={i === 2 ? 'outline' : i === 1 ? 'outline' : 'primary'} className="mt-7">{cta} <ArrowRight size={17} /></Button>
              <div className="absolute bottom-0 right-0 h-48 w-44 rounded-tl-[70px] bg-cover bg-center" style={{backgroundImage:`url(https://images.unsplash.com/photo-${i === 0 ? '1522202176988-66273c2fd55f' : i === 1 ? '1552664730-d307ca884978' : '1560250097-0b93528c311a'}?auto=format&fit=crop&w=420&q=80)`}} />
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
