import { ArrowRight, Bookmark, BriefcaseBusiness, CheckCircle2, Code2, Link2, MapPin, Sparkles } from 'lucide-react';
import { useState } from 'react';
import Avatar from '../../components/Avatar.jsx';
import Badge from '../../components/Badge.jsx';
import Button from '../../components/Button.jsx';
import Card from '../../components/Card.jsx';
import ProgressBar from '../../components/ProgressBar.jsx';
import SearchFilterBar from '../../components/SearchFilterBar.jsx';
import Tabs from '../../components/Tabs.jsx';
import { candidates, jobSummary } from '../../data/mockEmployer.js';

export default function SmartTalentMatching() {
  const [selectedId, setSelectedId] = useState(1);
  const [tab, setTab] = useState('Overview');
  const selected = candidates.find((candidate) => candidate.id === selectedId);

  return (
    <div>
      <div className="mb-7 lg:hidden">
        <h1 className="flex items-center gap-3 text-4xl font-black text-ink"><Sparkles className="text-primary" />Smart Talent Matching</h1>
        <p className="mt-2 text-lg text-muted">AI-powered matches based on your job requirements and candidate evidence.</p>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_420px] gap-7">
        <div className="space-y-7">
          <Card>
            <div className="grid grid-cols-1 xl:grid-cols-[380px_1fr] gap-6">
              <div className="flex gap-4 border-b pb-6 border-slate-200 xl:border-b-0 xl:border-r xl:pr-6 xl:pb-0">
                <div className="grid h-16 w-16 shrink-0 place-items-center rounded-xl bg-violetSoft text-primary"><BriefcaseBusiness size={30} /></div>
                <div><h2 className="text-xl font-black">{jobSummary.title}</h2><p className="mt-1 text-muted">{jobSummary.company} • {jobSummary.type}</p><p className="mt-1 text-muted">{jobSummary.location} • {jobSummary.mode}</p><button className="mt-3 text-sm font-black text-primary">View Job Details →</button></div>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-5 gap-4">
                {jobSummary.stats.map(([label, value, percent]) => <div key={label}><div className="text-xs font-bold text-muted">{label}</div><div className="mt-2 text-xl sm:text-2xl font-black">{value}</div>{percent && <div className="mt-1 text-xs font-bold text-emerald-600">{percent}</div>}</div>)}
              </div>
            </div>
          </Card>
          <SearchFilterBar placeholder="Search by skills, keyword, university..." filters={[{ label: 'Sort by', options: ['Best Match', 'Newest', 'Readiness'] }]} />
          <div>
            <h2 className="mb-4 flex items-center gap-2 font-black"><Sparkles size={16} className="text-primary" />Matching Candidates (28)</h2>
            <div className="space-y-4">
              {candidates.map((candidate) => (
                <button key={candidate.id} onClick={() => setSelectedId(candidate.id)} className={`block w-full rounded-xl border bg-white p-5 text-left shadow-sm transition hover:-translate-y-0.5 ${selectedId === candidate.id ? 'border-primary/45 ring-2 ring-primary/10' : 'border-slate-200'}`}>
                  <div className="grid grid-cols-1 md:grid-cols-[32px_130px_1.2fr_1fr_120px] items-start md:items-center gap-5">
                    <input type="checkbox" checked={selectedId === candidate.id} readOnly className="hidden md:block h-5 w-5 accent-primary" />
                    <div className="text-center w-full md:w-auto"><Avatar src={candidate.avatar} name={candidate.name} size="lg" className="mx-auto" /><div className={`mt-2 text-2xl font-black ${candidate.tone === 'orange' ? 'text-orange-500' : candidate.tone === 'blue' ? 'text-blue-600' : 'text-emerald-600'}`}>{candidate.score}%</div><Badge tone={candidate.tone} className="mt-1">{candidate.status}</Badge></div>
                    <div className="min-w-0 md:border-r border-slate-200 md:pr-5 w-full">
                      <h3 className="text-xl font-black">{candidate.name} <span className="text-primary">✦</span></h3>
                      <p className="mt-2 text-sm text-muted">{candidate.year} • {candidate.university}</p>
                      <p className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted"><span className="flex items-center gap-1"><MapPin size={14} />{candidate.location}</span><span>{candidate.preference}</span></p>
                      <div className="mt-4 flex gap-3 text-ink"><Code2 size={17} /><Link2 size={17} /></div>
                    </div>
                    <div className="w-full">
                      <div className="flex flex-wrap gap-1.5">{candidate.tags.map((tag) => <Badge key={tag} tone="gray" className="text-[10px]">{tag}</Badge>)}</div>
                      <p className="mt-3 text-sm leading-6 text-muted">{candidate.summary}</p>
                    </div>
                    <div className="text-left md:text-right w-full md:w-auto">
                      <div className="text-xs font-bold text-muted">Match Score</div>
                      <div className={`mt-1 text-3xl font-black ${candidate.tone === 'orange' ? 'text-orange-500' : candidate.tone === 'blue' ? 'text-blue-600' : 'text-emerald-600'}`}>{candidate.score}%</div>
                      <Button variant="outline" className="mt-4 w-full md:w-auto px-4 py-2 flex items-center justify-center gap-1 text-xs">View Profile <ArrowRight size={15} /></Button>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>

        <Card padded={false} className="overflow-hidden h-fit">
          <div className="p-6 text-center">
            <Avatar src={selected.avatar} name={selected.name} size="xl" className="mx-auto" />
            <h2 className="mt-4 text-xl font-black">{selected.name} <span className="text-primary">✦</span></h2>
            <p className="mt-1 text-sm text-muted">{selected.year} Computer Science</p>
            <p className="text-sm text-muted">{selected.university}</p>
            <div className="mt-4 text-sm text-muted">Overall Match</div>
            <div className="text-5xl font-black text-emerald-600">{selected.score}%</div>
            <Badge tone={selected.tone} className="mt-1">{selected.status}</Badge>
            <div className="mt-6 grid grid-cols-2 gap-3"><Button variant="outline" className="text-xs"><Bookmark size={16} />Shortlist</Button><Button className="text-xs">Invite to Apply</Button></div>
          </div>
          <Tabs tabs={['Overview', 'Skills & Evidence', 'Projects', 'Experience', 'Education']} active={tab} onChange={setTab} />
          <div className="space-y-6 p-6">
            <section><h3 className="flex items-center gap-2 font-black"><Sparkles size={17} className="text-primary" />AI Match Explanation</h3><p className="mt-3 leading-7 text-muted text-sm">{selected.explanation}</p></section>
            <section><h3 className="font-black">Top Matching Skills</h3><div className="mt-3 flex flex-wrap gap-2">{selected.tags.slice(0, 5).map((tag) => <Badge key={tag} tone="green">● {tag}</Badge>)}</div></section>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Card className="bg-emerald-50 p-4"><h3 className="font-black">Key Strengths</h3>{selected.strengths.map((item) => <p key={item} className="mt-3 flex gap-2 text-xs text-muted leading-relaxed"><CheckCircle2 size={14} className="text-emerald-500 shrink-0" />{item}</p>)}</Card>
              <Card className="bg-orange-50 p-4"><h3 className="font-black">Potential Areas</h3>{selected.gaps.map((item) => <p key={item} className="mt-3 text-xs text-muted leading-relaxed">● {item}</p>)}</Card>
            </div>
            <section><h3 className="font-black">Evidence Highlights</h3>{selected.evidence.map((item) => <div key={item} className="mt-3 flex justify-between items-center text-xs sm:text-sm gap-2"><span>{item}</span><Badge tone={item.includes('Intern') ? 'orange' : 'green'} className="shrink-0">{item.includes('Intern') ? 'Medium Impact' : 'High Impact'}</Badge></div>)}</section>
            <section><h3 className="font-black">Growth Trajectory</h3><div className="mt-5"><ProgressBar value={82} /><div className="mt-2 grid grid-cols-4 text-center text-[10px] sm:text-[11px] font-bold text-muted"><span>Full Stack</span><span>AI Transition</span><span className="text-primary">AI Builder</span><span>AI Engineer</span></div></div></section>
          </div>
        </Card>
      </div>
    </div>
  );
}
