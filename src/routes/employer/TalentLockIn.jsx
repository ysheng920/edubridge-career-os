import { useMemo, useState } from 'react';
import {
  ArrowRight,
  BriefcaseBusiness,
  CalendarDays,
  Check,
  CheckCircle2,
  ChevronDown,
  Circle,
  FileText,
  Grid2X2,
  Heart,
  List,
  LockKeyhole,
  Mail,
  MessageCircle,
  MoreVertical,
  Plus,
  Search,
  Send,
  Sparkles,
  Star,
  TrendingUp,
  Users,
} from 'lucide-react';
import Avatar from '../../components/Avatar.jsx';
import Badge from '../../components/Badge.jsx';
import Button from '../../components/Button.jsx';
import Card from '../../components/Card.jsx';
import { useEmployerPortal } from '../../context/EmployerPortalContext.jsx';

const engagementRows = [
  {
    id: 'cand-101',
    status: 'Engaging',
    statusTone: 'blue',
    lastEngaged: '2 days ago',
    potentialFit: 96,
    nextStep: 'Send Message',
    skills: ['Python', 'LLM', 'RAG', '+3'],
  },
  {
    id: 'cand-102',
    status: 'Contacted',
    statusTone: 'blue',
    lastEngaged: '5 days ago',
    potentialFit: 89,
    nextStep: 'Follow Up',
    skills: ['AWS', 'Docker', 'SQL', '+2'],
  },
  {
    id: 'cand-103',
    status: 'Nurturing',
    statusTone: 'orange',
    lastEngaged: '1 week ago',
    potentialFit: 82,
    nextStep: 'Nurture',
    skills: ['Python', 'ML', 'SQL', '+3'],
  },
  {
    id: 'cand-104',
    status: 'Interested',
    statusTone: 'green',
    lastEngaged: '1 week ago',
    potentialFit: 78,
    nextStep: 'Invite to Event',
    skills: ['PyTorch', 'CV', 'DL', '+2'],
  },
  {
    id: 'cand-105',
    status: 'Newly Identified',
    statusTone: 'purple',
    lastEngaged: '2 weeks ago',
    potentialFit: 65,
    nextStep: 'Send Message',
    skills: ['Java', 'Spring', 'SQL', '+2'],
  },
];

const funnel = [
  ['Newly Identified', 36, Users, 'text-primary bg-violetSoft'],
  ['Contacted', 42, Mail, 'text-blue-600 bg-blue-50'],
  ['Engaging', 28, MessageCircle, 'text-primary bg-violetSoft'],
  ['Nurturing', 16, Heart, 'text-orange-500 bg-orange-50'],
  ['Interested', 6, Star, 'text-emerald-600 bg-emerald-50'],
  ['Converted', 12, CheckCircle2, 'text-emerald-600 bg-emerald-50'],
];

const campaigns = [
  {
    title: 'TechNova Internship 2025',
    status: 'Active',
    date: '1 May - 31 Aug 2025',
    copy: 'Engage and nurture top internship candidates for Summer 2025.',
    engaged: 65,
    response: '72%',
    converted: 8,
    progress: 'w-[72%]',
    action: 'View Campaign',
  },
  {
    title: 'AI Innovators Outreach',
    status: 'Draft',
    date: '15 May - 30 Sep 2025',
    copy: 'Connect with AI/ML talents and build early relationships.',
    engaged: 18,
    response: '55%',
    converted: 2,
    progress: 'w-[55%]',
    action: 'Continue Editing',
  },
  {
    title: 'Campus Connect 2025',
    status: 'Active',
    date: '1 Feb - 31 Dec 2025',
    copy: 'Year-round engagement with potential graduates.',
    engaged: 45,
    response: '68%',
    converted: 6,
    progress: 'w-[68%]',
    action: 'View Campaign',
  },
];

function metricTone(tone) {
  const tones = {
    purple: 'bg-violetSoft text-primary',
    green: 'bg-emerald-50 text-emerald-600',
    blue: 'bg-blue-50 text-blue-600',
    orange: 'bg-orange-50 text-orange-500',
  };
  return tones[tone] || tones.purple;
}

function StatCard({ label, value, delta, icon: Icon, tone }) {
  return (
    <Card className="rounded-2xl p-5">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-sm font-black text-ink">{label}</p>
          <p className="mt-3 text-3xl font-black text-ink">{value}</p>
          <p className="mt-3 text-xs font-bold text-emerald-600">↑ {delta} vs last month</p>
        </div>
        <div className={`grid h-16 w-16 place-items-center rounded-full ${metricTone(tone)}`}>
          <Icon size={30} />
        </div>
      </div>
    </Card>
  );
}

function TalentRow({ row, candidate, selected, onSelect }) {
  return (
    <tr
      className={`cursor-pointer border-b border-slate-100 text-sm last:border-b-0 hover:bg-violetSoft/30 ${selected ? 'bg-violetSoft/30' : ''}`}
      onClick={() => onSelect(candidate.id)}
    >
      <td className="px-4 py-4">
        <input type="checkbox" className="h-4 w-4 rounded border-slate-300 accent-primary" readOnly checked={selected} />
      </td>
      <td className="px-4 py-4">
        <div className="flex items-center gap-3">
          <Avatar src={candidate.avatar} name={candidate.name} size="sm" className="ring-2" />
          <div>
            <p className="font-black text-ink">{candidate.name}</p>
            <p className="mt-1 text-xs font-medium text-muted">{candidate.year} - {candidate.headline.replace('AI Engineer and ', '')}</p>
          </div>
        </div>
      </td>
      <td className="px-4 py-4">
        <p className="font-black text-[#24366f]">{candidate.university.split('(')[0].trim()}</p>
        <p className="mt-1 text-xs font-medium text-muted">{candidate.location.split(',')[0]}</p>
      </td>
      <td className="px-4 py-4">
        <div className="flex flex-wrap gap-2">
          {row.skills.map((skill) => <Badge key={skill}>{skill}</Badge>)}
        </div>
      </td>
      <td className="px-4 py-4">
        <Badge tone={row.statusTone}>{row.status}</Badge>
      </td>
      <td className="px-4 py-4 font-medium text-muted">{row.lastEngaged}</td>
      <td className="px-4 py-4 text-lg font-black text-emerald-600">{row.potentialFit}%</td>
      <td className="px-4 py-4">
        <Button variant="outline" className="rounded-lg px-4 py-2 text-xs">{row.nextStep}</Button>
      </td>
      <td className="px-4 py-4">
        <MoreVertical size={18} className="text-ink" />
      </td>
    </tr>
  );
}

function FunnelStrip() {
  return (
    <Card className="rounded-2xl p-4">
      <div className="grid gap-4 xl:grid-cols-6">
        {funnel.map(([label, value, Icon, tone], index) => (
          <div key={label} className="flex items-center gap-4">
            <div>
              <p className="text-xs font-black text-ink">{label}</p>
              <p className={`mt-1 text-2xl font-black ${label === 'Nurturing' ? 'text-orange-600' : label === 'Converted' || label === 'Interested' ? 'text-emerald-600' : 'text-primary'}`}>{value}</p>
            </div>
            <div className={`ml-auto grid h-12 w-12 place-items-center rounded-full ${tone}`}>
              <Icon size={22} />
            </div>
            {index < funnel.length - 1 ? <ArrowRight size={16} className="hidden text-primary xl:block" /> : null}
          </div>
        ))}
      </div>
    </Card>
  );
}

function CampaignCard({ campaign }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="font-black text-ink">{campaign.title}</h3>
          <p className="mt-2 flex items-center gap-2 text-xs font-medium text-muted"><CalendarDays size={14} /> {campaign.date}</p>
        </div>
        <Badge tone={campaign.status === 'Active' ? 'green' : 'blue'}>{campaign.status}</Badge>
      </div>
      <p className="mt-4 min-h-[44px] text-sm font-medium leading-6 text-[#24366f]">{campaign.copy}</p>
      <div className="mt-4 grid grid-cols-3 divide-x divide-slate-200 text-center">
        <div>
          <p className="text-xs font-medium text-muted">Engaged</p>
          <p className="mt-1 font-black text-ink">{campaign.engaged}</p>
        </div>
        <div>
          <p className="text-xs font-medium text-muted">Response Rate</p>
          <p className="mt-1 font-black text-ink">{campaign.response}</p>
        </div>
        <div>
          <p className="text-xs font-medium text-muted">Converted</p>
          <p className="mt-1 font-black text-ink">{campaign.converted}</p>
        </div>
      </div>
      <div className="mt-4 h-2 rounded-full bg-slate-100">
        <div className={`h-full rounded-full bg-emerald-500 ${campaign.progress}`} />
      </div>
      <Button variant="outline" className="mt-4 w-full justify-center rounded-lg py-2.5">{campaign.action}</Button>
    </div>
  );
}

function SelectedPanel({ candidate }) {
  return (
    <aside className="space-y-5">
      <Card className="rounded-2xl p-6">
        <h2 className="font-black text-ink">Selected Talent</h2>
        <div className="mt-6 flex items-center gap-4">
          <Avatar src={candidate.avatar} name={candidate.name} size="xl" />
          <div className="min-w-0">
            <h3 className="text-xl font-black text-ink">{candidate.name}</h3>
            <p className="mt-2 text-sm font-medium text-muted">{candidate.year} - Computer Science</p>
            <p className="mt-1 text-sm font-medium text-muted">UTAR - Kuala Lumpur</p>
            <p className="mt-2 flex items-center gap-2 text-sm font-medium text-muted"><Circle size={13} /> Open to Remote</p>
            <p className="mt-3 text-2xl font-black text-emerald-600">96% <span className="text-sm font-medium text-ink">Potential Fit</span></p>
          </div>
        </div>
        <Button variant="outline" className="mt-6 w-full justify-center rounded-lg">
          View Full Profile
          <ArrowRight size={16} />
        </Button>
      </Card>

      <Card className="rounded-2xl p-6">
        <h2 className="font-black text-ink">Engagement Timeline</h2>
        <div className="mt-5 space-y-5">
          {[
            ['Added to Pipeline', '10 May 2025', 'green', ''],
            ['Initial Email Sent', '11 May 2025', 'blue', 'Sent: Internship opportunity at TechNova Solutions'],
            ['Replied', '12 May 2025', 'orange', 'Interested in the role and asked for more information'],
            ['Invited to Webinar', '13 May 2025', 'blue', 'AI in Industry Webinar'],
            ['Follow Up Scheduled', '20 May 2025', 'gray', 'Personalized follow-up email'],
          ].map(([title, date, tone, note]) => (
            <div key={title} className="grid grid-cols-[32px_1fr_auto] gap-3">
              <span className={`grid h-7 w-7 place-items-center rounded-full ${tone === 'green' ? 'bg-emerald-50 text-emerald-600' : tone === 'orange' ? 'bg-orange-50 text-orange-500' : tone === 'blue' ? 'bg-blue-50 text-blue-600' : 'bg-slate-100 text-slate-400'}`}>
                {tone === 'green' ? <Check size={14} /> : tone === 'orange' ? <MessageCircle size={14} /> : tone === 'blue' ? <Mail size={14} /> : <Circle size={13} />}
              </span>
              <div>
                <p className="font-black text-ink">{title}</p>
                {note ? <p className="mt-2 text-sm font-medium leading-6 text-muted">{note}</p> : null}
              </div>
              <p className="text-xs font-medium text-muted">{date}</p>
            </div>
          ))}
        </div>
      </Card>

      <Card className="rounded-2xl p-6">
        <h2 className="font-black text-ink">Next Best Action</h2>
        <div className="mt-5 flex gap-4">
          <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-violetSoft text-primary">
            <FileText size={23} />
          </span>
          <div>
            <p className="font-black text-ink">Personalized Follow-Up</p>
            <p className="mt-2 text-sm font-medium leading-6 text-muted">Vianne showed interest in AI projects. Recommend sending role details and case study.</p>
          </div>
        </div>
        <Button variant="outline" className="mt-5 w-full justify-center rounded-lg">Send Follow-Up Email</Button>
      </Card>

      <Card className="rounded-2xl p-6">
        <h2 className="font-black text-ink">Notes</h2>
        <label className="mt-4 flex h-12 items-center gap-3 rounded-lg border border-slate-200 bg-white px-4 text-sm text-muted">
          <input placeholder="Add a note..." className="w-full border-0 bg-transparent outline-none" />
          <FileText size={16} />
        </label>
      </Card>
    </aside>
  );
}

export default function TalentLockIn() {
  const { talent } = useEmployerPortal();
  const [selectedId, setSelectedId] = useState('cand-101');
  const [search, setSearch] = useState('');
  const talentById = useMemo(() => Object.fromEntries(talent.map((candidate) => [candidate.id, candidate])), [talent]);
  const selectedTalent = talentById[selectedId] || talent[0];
  const rows = engagementRows.filter((row) => {
    const candidate = talentById[row.id];
    if (!candidate || !search) return true;
    return `${candidate.name} ${candidate.university} ${row.skills.join(' ')}`.toLowerCase().includes(search.toLowerCase());
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-4xl font-black tracking-[-0.03em] text-ink">Talent Lock-In / Early Engagement</h1>
          <p className="mt-3 text-[15px] font-medium text-[#24366f]">Engage promising talent early, build relationships and stay top-of-mind.</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" className="rounded-xl px-5 py-3"><FileText size={16} /> Engagement Templates</Button>
          <Button className="rounded-xl px-5 py-3"><Plus size={18} /> Create Campaign</Button>
        </div>
      </div>

      <div className="grid gap-5 xl:grid-cols-4">
        <StatCard label="Engaged Talent" value="128" delta="18%" icon={Users} tone="purple" />
        <StatCard label="Response Rate" value="68%" delta="12%" icon={TrendingUp} tone="green" />
        <StatCard label="Talent in Pipeline" value="45" delta="15%" icon={BriefcaseBusiness} tone="blue" />
        <StatCard label="Converted to Apply" value="12" delta="20%" icon={Send} tone="orange" />
      </div>

      <div className="grid gap-6 2xl:grid-cols-[1fr_430px]">
        <div className="min-w-0 space-y-5">
          <div className="border-b border-slate-200">
            {['My Engagements', 'All Talent in Pipeline'].map((tab, index) => (
              <button key={tab} className={`border-b-2 px-6 py-4 text-sm font-black ${index === 0 ? 'border-primary text-primary' : 'border-transparent text-muted'}`}>
                {tab}
              </button>
            ))}
          </div>

          <div className="grid gap-3 xl:grid-cols-[1fr_160px_180px_220px_auto]">
            <label className="flex h-12 items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 text-sm text-muted shadow-sm">
              <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search by name, school, skills..." className="w-full border-0 bg-transparent outline-none" />
              <Search size={18} />
            </label>
            <button className="focus-ring inline-flex h-12 items-center justify-between rounded-xl border border-slate-200 bg-white px-4 text-sm font-bold text-ink">All Status <ChevronDown size={15} /></button>
            <button className="focus-ring inline-flex h-12 items-center justify-between rounded-xl border border-slate-200 bg-white px-4 text-sm font-bold text-ink">All Campaigns <ChevronDown size={15} /></button>
            <button className="focus-ring inline-flex h-12 items-center justify-between rounded-xl border border-slate-200 bg-white px-4 text-sm font-bold text-ink">Sort by: Last Engaged <ChevronDown size={15} /></button>
            <div className="flex gap-2">
              <button className="grid h-12 w-12 place-items-center rounded-xl border border-slate-200 bg-violetSoft text-primary"><List size={18} /></button>
              <button className="grid h-12 w-12 place-items-center rounded-xl border border-slate-200 bg-white text-ink"><Grid2X2 size={18} /></button>
            </div>
          </div>

          <FunnelStrip />

          <Card className="rounded-2xl p-0">
            <div className="px-5 py-4">
              <h2 className="font-black text-ink">Talent in Pipeline <span className="font-medium text-muted">(128)</span></h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[980px] text-left">
                <thead className="border-y border-slate-100 bg-slate-50 text-xs font-black text-muted">
                  <tr>
                    <th className="px-4 py-3"><input type="checkbox" className="h-4 w-4 rounded border-slate-300" /></th>
                    <th className="px-4 py-3">Talent</th>
                    <th className="px-4 py-3">School / Program</th>
                    <th className="px-4 py-3">Skills</th>
                    <th className="px-4 py-3">Engagement Status</th>
                    <th className="px-4 py-3">Last Engaged</th>
                    <th className="px-4 py-3">Potential Fit</th>
                    <th className="px-4 py-3">Next Step</th>
                    <th className="px-4 py-3" />
                  </tr>
                </thead>
                <tbody>
                  {rows.map((row) => (
                    <TalentRow
                      key={row.id}
                      row={row}
                      candidate={talentById[row.id]}
                      selected={selectedTalent?.id === row.id}
                      onSelect={setSelectedId}
                    />
                  ))}
                </tbody>
              </table>
            </div>
            <div className="flex items-center justify-center gap-3 border-t border-slate-100 px-5 py-4 text-sm font-black">
              <button className="grid h-9 w-9 place-items-center rounded-lg border border-slate-200 text-muted">←</button>
              <button className="grid h-9 w-9 place-items-center rounded-lg bg-primary text-white">1</button>
              <button className="grid h-9 w-9 place-items-center rounded-lg border border-slate-200 text-ink">2</button>
              <button className="grid h-9 w-9 place-items-center rounded-lg border border-slate-200 text-ink">3</button>
              <span className="text-muted">...</span>
              <button className="grid h-9 w-9 place-items-center rounded-lg border border-slate-200 text-ink">9</button>
              <button className="grid h-9 w-9 place-items-center rounded-lg border border-slate-200 text-muted">→</button>
              <button className="ml-auto inline-flex items-center gap-6 rounded-lg border border-slate-200 px-4 py-2 font-medium text-ink">Show <strong>10</strong> per page <ChevronDown size={14} /></button>
            </div>
          </Card>

          <Card className="rounded-2xl">
            <h2 className="font-black text-ink">Engagement Campaigns</h2>
            <div className="mt-5 grid gap-4 xl:grid-cols-3">
              {campaigns.map((campaign) => <CampaignCard key={campaign.title} campaign={campaign} />)}
            </div>
          </Card>
        </div>

        <SelectedPanel candidate={selectedTalent} />
      </div>
    </div>
  );
}
