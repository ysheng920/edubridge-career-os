import {
  ArrowRight,
  CalendarDays,
  ChevronRight,
  Heart,
  Mail,
  MessageSquare,
  MoreHorizontal,
  Rocket,
  Sparkles,
  Star,
  Users,
} from 'lucide-react';
import Avatar from '../../components/Avatar.jsx';
import Badge from '../../components/Badge.jsx';
import Button from '../../components/Button.jsx';
import Card from '../../components/Card.jsx';
import { useEmployerPortal } from '../../context/EmployerPortalContext.jsx';

const commandItems = [
  {
    icon: Mail,
    tone: 'purple',
    value: '8',
    title: 'First outreach due',
    subtitle: 'this week',
    action: 'View candidates',
  },
  {
    icon: MessageSquare,
    tone: 'green',
    value: '5',
    title: 'Follow-ups due',
    subtitle: 'in next 7 days',
    action: 'View follow-ups',
  },
  {
    icon: Users,
    tone: 'orange',
    value: '76',
    title: 'Candidates engaged',
    subtitle: 'across campaigns',
    action: 'View all',
  },
  {
    icon: Rocket,
    tone: 'blue',
    value: '3',
    title: 'Ready to move to',
    subtitle: 'hiring pipeline',
    action: 'Review now',
  },
];

const funnelSteps = [
  ['Added to Campaign', 112, '100%', Sparkles],
  ['Invited', 78, '69%', Mail],
  ['Responded', 42, '54%', MessageSquare],
  ['Engaged', 26, '33%', Rocket],
  ['Ready to Apply', 12, '15%', Heart],
];

const campaigns = [
  {
    title: 'AI Internship Early Access Program',
    status: 'Active',
    tone: 'purple',
    icon: Star,
    description: 'Invite high-potential AI/ML talent to early internship opportunities and tech challenges.',
    candidates: 24,
    chart: '67%',
    chartLabel: 'Engaged',
    metrics: [
      ['Invited', 24],
      ['Responded', 16],
      ['Engaged', 10],
      ['Ready to Apply', 3],
    ],
    nextAction: 'Send technical challenge invitation to 5 candidates',
    action: 'View Campaign',
  },
  {
    title: 'Cloud & Backend Talent Nurture',
    status: 'Active',
    tone: 'blue',
    icon: MessageSquare,
    description: 'Nurture backend, cloud and DevOps talent through content and mini projects.',
    candidates: 18,
    chart: '56%',
    chartLabel: 'Engaged',
    metrics: [
      ['Invited', 18],
      ['Responded', 10],
      ['Engaged', 7],
      ['Ready to Apply', 2],
    ],
    nextAction: 'Follow up with 3 candidates who opened email',
    action: 'View Campaign',
  },
  {
    title: 'Campus Tech Talk Invitation',
    status: 'Upcoming',
    tone: 'blue',
    icon: Sparkles,
    description: 'Event invitation to final year CS students across universities.',
    candidates: 35,
    chart: '51%',
    chartLabel: 'RSVP',
    event: 'Event on 15 Jun 2026',
    metrics: [
      ['Invited', 35],
      ['RSVP', 18],
      ['Interested', 12],
      ['Not Responded', 5],
    ],
    nextAction: 'Send reminder to 12 interested candidates',
    action: 'Manage Event',
  },
];

const followUps = [
  ['cand-101', 'Vianne Chong', 'UTAR &bull; Final Year', 'AI Internship Early Access Program', 'Invite Drafted', 'Profile viewed<br />25 May 2025', 'Send Invite', 'Today', 'Amanda Lim'],
  ['cand-102', 'Tan Wei Ming', "Taylor's &bull; Final Year", 'Cloud & Backend Talent Nurture', 'Follow-up Due', 'Email opened<br />28 May 2025', 'Send Follow-up', '2 days', 'Amanda Lim'],
  ['cand-103', 'Nur Aina', 'UM &bull; Final Year', 'AI Internship Early Access Program', 'No Response', 'Invite sent<br />26 May 2025', 'Send Alternate Outreach', '3 days', 'John Tan'],
  ['cand-105', 'Alicia Wong', 'Sunway &bull; Third Year', 'Campus Tech Talk Invitation', 'Reminder Due', 'RSVP pending<br />23 May 2025', 'Send Reminder', '3 days', 'Mei Chen'],
  ['cand-106', 'Daniel Ng', 'UKM &bull; Final Year', 'Cloud & Backend Talent Nurture', 'Engaged', 'Replied to email<br />27 May 2025', 'Invite to Mini Project', '5 days', 'John Tan'],
];

function toneClasses(tone) {
  const tones = {
    purple: 'bg-violetSoft text-primary',
    green: 'bg-emerald-50 text-emerald-600',
    orange: 'bg-orange-50 text-orange-500',
    blue: 'bg-blue-50 text-blue-600',
  };
  return tones[tone] || tones.purple;
}

function stageTone(stage) {
  if (stage === 'Engaged') return 'green';
  if (stage === 'Follow-up Due') return 'orange';
  if (stage === 'No Response') return 'red';
  if (stage === 'Reminder Due') return 'blue';
  return 'purple';
}

function Donut({ value, label, size = 'md' }) {
  const numeric = Number.parseInt(value, 10);
  const box = size === 'sm' ? 'h-16 w-16' : 'h-20 w-20';
  const inner = size === 'sm' ? 'h-11 w-11' : 'h-14 w-14';
  const valueClass = size === 'sm' ? 'text-sm' : 'text-lg';
  const labelClass = size === 'sm' ? 'text-[9px]' : 'text-[10px]';
  return (
    <div className="flex items-center gap-4">
      <div
        className={`grid ${box} place-items-center rounded-full`}
        style={{ background: `conic-gradient(#5f33e1 ${numeric}%, #22c55e ${numeric}% ${Math.min(numeric + 22, 100)}%, #e8ebf4 0)` }}
      >
        <div className={`grid ${inner} place-items-center rounded-full bg-white text-center`}>
          <div>
            <div className={`${valueClass} font-black text-ink`}>{value}</div>
            <div className={`${labelClass} font-bold leading-none text-[#405082]`}>{label}</div>
          </div>
        </div>
      </div>
    </div>
  );
}

function CommandCenter() {
  return (
    <Card className="rounded-2xl p-6">
      <div className="flex items-center gap-3">
        <Sparkles size={18} className="text-primary" />
        <h2 className="text-xl font-black text-ink">Engagement Command Center</h2>
      </div>
      <p className="mt-3 text-sm font-medium text-[#405082]">AI recommends the actions below to maximize talent engagement.</p>
      <div className="mt-6 grid gap-5 lg:grid-cols-4">
        {commandItems.map(({ icon: Icon, tone, value, title, subtitle, action }, index) => (
          <div key={title} className={`flex gap-4 ${index > 0 ? 'lg:border-l lg:border-slate-200 lg:pl-5' : ''}`}>
            <span className={`grid h-12 w-12 shrink-0 place-items-center rounded-xl ${toneClasses(tone)}`}>
              <Icon size={22} />
            </span>
            <div>
              <div className="text-3xl font-black leading-none text-ink">{value}</div>
              <div className="mt-2 text-sm font-black text-ink">{title}</div>
              <div className="text-sm font-medium text-[#405082]">{subtitle}</div>
              <button className="mt-4 inline-flex items-center gap-2 text-sm font-black text-primary">
                {action}
                <ArrowRight size={14} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}

function FunnelCard() {
  return (
    <Card className="rounded-2xl p-6">
      <h2 className="text-lg font-black text-primary">Engagement Funnel (All Campaigns)</h2>
      <div className="mt-7 grid grid-cols-5 items-start gap-3">
        {funnelSteps.map(([label, value, rate, Icon], index) => (
          <div key={label} className="relative text-center">
            <span className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-violetSoft text-primary">
              <Icon size={20} />
            </span>
            {index < funnelSteps.length - 1 ? <ChevronRight className="absolute right-[-16px] top-4 text-primary/55" size={18} /> : null}
            <div className="mt-4 text-xs font-bold text-[#405082]">{label}</div>
            <div className="mt-2 text-3xl font-black text-ink">{value}</div>
            <div className="text-sm font-bold text-[#405082]">{rate}</div>
          </div>
        ))}
      </div>
    </Card>
  );
}

function CampaignCard({ campaign, active }) {
  const Icon = campaign.icon;
  return (
    <div className={`rounded-xl border bg-white p-5 shadow-sm ${active ? 'border-primary ring-1 ring-primary/20' : 'border-slate-200'}`}>
      <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_auto_auto]">
        <div className="flex min-w-0 items-start gap-4">
        <span className={`grid h-14 w-14 shrink-0 place-items-center rounded-xl ${active ? 'bg-primary text-white shadow-primary/20 shadow-md' : toneClasses(campaign.tone)}`}>
          <Icon size={24} />
        </span>
        <div className="min-w-0">
          <Badge tone={campaign.status === 'Active' ? 'green' : 'blue'}>{campaign.status}</Badge>
          <h3 className="mt-2 text-lg font-black leading-tight text-ink">{campaign.title}</h3>
          <p className="mt-4 text-sm font-medium leading-6 text-[#405082]">{campaign.description}</p>
        </div>
        </div>
        <div className="self-center">
          <Donut value={campaign.chart} label={campaign.chartLabel} size="sm" />
        </div>
        <div className="self-center">
          <div className="space-y-1.5">
            {campaign.metrics.map(([label, count], index) => (
              <div key={label} className="flex min-w-[92px] items-center justify-between gap-3 text-[11px] font-bold text-[#405082]">
                <span className="flex items-center gap-1.5">
                  <span className={`h-1.5 w-1.5 rounded-full ${index === 0 ? 'bg-blue-500' : index === 1 ? 'bg-emerald-500' : index === 2 ? 'bg-cyan-500' : 'bg-orange-500'}`} />
                  {label}
                </span>
                <span className="text-ink">{count}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
      {campaign.event ? (
        <div className="mt-3 flex items-center gap-2 text-sm font-black text-primary">
          <CalendarDays size={15} />
          {campaign.event}
        </div>
      ) : null}
      <div className="mt-4 flex items-center gap-2 text-sm font-black text-[#405082]">
        <Users size={15} />
        {campaign.candidates} Candidates
      </div>

      <div className="mt-5 border-t border-slate-100 pt-4">
        <div className="text-xs font-bold text-[#405082]">Next Action</div>
        <div className="mt-2 flex items-center gap-3">
          <p className="min-w-0 flex-1 text-sm font-black leading-5 text-ink">{campaign.nextAction}</p>
          <Button variant="outline" className="h-10 shrink-0 rounded-lg px-4 py-0 text-sm">{campaign.action}</Button>
          <button className="grid h-10 w-10 place-items-center rounded-lg bg-slate-50 text-[#405082]">
            <MoreHorizontal size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}

function FollowUpQueue({ talentById }) {
  return (
    <Card className="rounded-2xl p-0">
      <div className="flex items-start justify-between px-6 py-5">
        <div>
          <h2 className="text-xl font-black text-ink">Follow-up Queue <Badge className="ml-2">5</Badge></h2>
          <p className="mt-2 text-sm font-medium text-[#405082]">Candidates who need your attention next.</p>
        </div>
        <button className="inline-flex items-center gap-2 text-sm font-black text-primary">
          View all follow-ups
          <ArrowRight size={15} />
        </button>
      </div>
      <div className="px-5 pb-2">
        <table className="w-full table-fixed text-left">
          <colgroup>
            <col className="w-[18%]" />
            <col className="w-[16%]" />
            <col className="w-[12%]" />
            <col className="w-[13%]" />
            <col className="w-[20%]" />
            <col className="w-[7%]" />
            <col className="w-[11%]" />
            <col className="w-[3%]" />
          </colgroup>
          <thead className="bg-violetSoft/35 text-xs font-black text-[#405082]">
            <tr>
              {['Candidate', 'Campaign', 'Stage', 'Last Touchpoint', 'Next Action', 'Due Date', 'Owner', ''].map((heading) => (
                <th key={heading} className="px-3 py-3">{heading}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {followUps.map(([id, name, meta, campaign, stage, touchpoint, action, due, owner]) => {
              const candidate = talentById[id];
              return (
                <tr key={`${id}-${action}`} className="border-b border-slate-100 last:border-b-0">
                  <td className="px-3 py-4">
                    <div className="flex items-center gap-3">
                      <Avatar src={candidate?.avatar} name={name} size="sm" />
                      <div className="min-w-0">
                        <div className="truncate font-black text-ink">{name}</div>
                        <div className="text-xs font-medium text-[#405082]" dangerouslySetInnerHTML={{ __html: meta.replace(' &bull; ', '<br class=\"sm:hidden\" /> &bull; ') }} />
                      </div>
                    </div>
                  </td>
                  <td className="px-3 py-4 text-sm font-medium leading-5 text-[#405082]">{campaign}</td>
                  <td className="px-3 py-4"><Badge tone={stageTone(stage)} className="px-3 py-1 text-xs">{stage}</Badge></td>
                  <td className="px-3 py-4 text-sm font-medium leading-5 text-[#405082]" dangerouslySetInnerHTML={{ __html: touchpoint }} />
                  <td className="px-3 py-4">
                    <button className="flex h-9 w-full min-w-0 items-center justify-center whitespace-nowrap rounded-lg border border-primary bg-gradient-to-r from-primary to-[#7c3aed] px-2 py-0 text-sm font-black text-white shadow-[0_8px_18px_rgba(95,51,225,0.2)] transition hover:from-[#4b22c8] hover:to-primary">
                      {action}
                    </button>
                  </td>
                  <td className="px-3 py-4 text-sm font-black text-orange-600">{due}</td>
                  <td className="px-3 py-4">
                    <div className="flex items-center gap-2">
                      <Avatar src={owner === 'Amanda Lim' ? 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=80&q=80' : undefined} name={owner} size="sm" className="h-8 w-8 ring-2" />
                      <span className="truncate text-sm font-medium text-[#405082]">{owner}</span>
                    </div>
                  </td>
                  <td className="px-2 py-4"><MoreHorizontal size={18} className="text-[#405082]" /></td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <div className="px-6 py-4 text-sm font-medium text-[#405082]">Showing 1 to 5 of 5 follow-ups</div>
    </Card>
  );
}

function OutreachAssistant() {
  return (
    <Card className="rounded-2xl p-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-black text-ink">AI Outreach Assistant <Badge className="ml-2">New</Badge></h2>
        <Button variant="outline" className="h-10 rounded-lg px-4 py-0 text-sm">
          <Sparkles size={15} />
          Generate Message
        </Button>
      </div>
      <p className="mt-3 text-sm font-medium leading-6 text-[#405082]">Generate personalized messages or follow-ups in seconds with AI.</p>
      <div className="mt-5 rounded-xl bg-white p-5 shadow-sm">
        <p className="text-sm font-medium leading-7 text-[#405082]">
          Hi Vianne, we noticed your interest in AI Application Development and your impressive RAG project...
        </p>
        <button className="mt-4 inline-flex items-center gap-2 text-sm font-black text-primary">
          Use this message
          <ArrowRight size={15} />
        </button>
      </div>
    </Card>
  );
}

export default function TalentLockIn() {
  const { talent } = useEmployerPortal();
  const talentById = Object.fromEntries(talent.map((candidate) => [candidate.id, candidate]));

  return (
    <div className="space-y-6">
      <div className="grid gap-6 xl:grid-cols-[minmax(0,1.55fr)_minmax(420px,1fr)]">
        <CommandCenter />
        <FunnelCard />
      </div>

      <Card className="rounded-2xl p-0">
        <div className="flex items-center justify-between px-6 py-5">
          <h2 className="text-xl font-black text-ink">Active Campaigns</h2>
          <button className="inline-flex items-center gap-2 text-sm font-black text-primary">
            View all campaigns
            <ArrowRight size={15} />
          </button>
        </div>
        <div className="grid gap-4 px-5 pb-5 lg:grid-cols-3">
          {campaigns.map((campaign, index) => <CampaignCard key={campaign.title} campaign={campaign} active={index === 0} />)}
        </div>
      </Card>

      <div className="grid gap-6 2xl:grid-cols-[minmax(0,1fr)_430px]">
        <FollowUpQueue talentById={talentById} />
        <OutreachAssistant />
      </div>
    </div>
  );
}
