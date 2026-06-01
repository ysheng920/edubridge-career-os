import { ArrowRight, Lock, Mail } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Button from '../components/Button.jsx';
import Logo from '../components/Logo.jsx';

export default function LoginPage() {
  const navigate = useNavigate();
  const login = () => navigate('/select-role');

  return (
    <div className="grid min-h-screen place-items-center px-6">
      <div className="glass-card w-full max-w-md rounded-2xl p-8">
        <Logo />
        <h1 className="mt-9 text-3xl font-black text-ink">Welcome back</h1>
        <p className="mt-2 text-muted">Sign in to continue to your EduBridge portal.</p>
        <div className="mt-8 space-y-4">
          <label className="flex items-center gap-3 rounded-lg border border-slate-200 bg-white px-4 py-3">
            <Mail size={18} className="text-muted" />
            <input className="w-full outline-none" placeholder="Email address" defaultValue="vianne@edubridge.demo" />
          </label>
          <label className="flex items-center gap-3 rounded-lg border border-slate-200 bg-white px-4 py-3">
            <Lock size={18} className="text-muted" />
            <input className="w-full outline-none" placeholder="Password" type="password" defaultValue="demo1234" />
          </label>
          <Button onClick={login} className="w-full">Login <ArrowRight size={18} /></Button>
          <Button onClick={login} variant="outline" className="w-full">Demo Login</Button>
        </div>
      </div>
    </div>
  );
}
