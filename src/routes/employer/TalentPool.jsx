import { useMemo, useState, useEffect } from 'react';
import { useOutletContext } from 'react-router-dom';
import {
  ArrowRight,
  Bookmark,
  ChevronDown,
  Grid2X2,
  Heart,
  List,
  MapPin,
  MessageSquare,
  MoreVertical,
  Plus,
  Search,
  SlidersHorizontal,
  Star,
  ThumbsUp,
  Users,
  X,
  Sparkles,
  Check,
  Mail,
  Calendar,
  Rocket,
  Eye,
  ChevronLeft,
  ChevronRight,
  MoreHorizontal,
  User,
} from 'lucide-react';
import Avatar from '../../components/Avatar.jsx';
import Badge from '../../components/Badge.jsx';
import Button from '../../components/Button.jsx';
import Card from '../../components/Card.jsx';
import { useEmployerPortal } from '../../context/EmployerPortalContext.jsx';

const poolMeta = {
  'cand-101': {
    label: 'High Potential',
    labelTone: 'green',
    career: 'AI Application Developer direction',
    added: '25 May 2025',
    fit: 86,
    skills: ['Python', 'LLM / RAG', 'FastAPI'],
    extraSkillsCount: 2,
    engagementStage: 'Not Contacted',
    engagementStageTone: 'blue',
    nextBestAction: {
      type: 'action',
      label: 'Next Best Action',
      text: 'Invite to Talent Lock-In',
    },
    lastTouchpointText: 'Added to pool 25 May 2025',
    owner: {
      name: 'Amanda Lim',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=80&q=80',
    },
    whyEngage: [
      'Strong LLM/RAG project and hackathon winner',
      'Clear growth trajectory towards AI application development',
      'Open to internship in June 2026',
      'Aligned with TechNova\'s AI & Cloud hiring direction',
    ],
    engagementStatus: {
      stage: 'Not Contacted',
      priority: 'High',
      priorityTone: 'green',
    },
    nextStepDetails: {
      title: 'Invite to Talent Lock-In',
      description: 'Invite to TechNova AI talent community and upcoming internship early access program.',
      buttonText: 'Start Talent Lock-In',
    },
    timeline: [
      { date: '25 May 2025', text: 'Added to Talent Pool', author: 'by Amanda Lim', type: 'completed' },
      { date: '26 May 2025', text: 'Profile viewed', author: 'by Amanda Lim', type: 'active' },
      { date: '', text: 'First outreach', author: 'Not sent yet', type: 'pending' },
      { date: '', text: 'Next follow-up', author: '3 June 2025', type: 'pending' },
    ],
    actionType: 'start_engagement',
  },
  'cand-102': {
    label: 'High Potential',
    labelTone: 'green',
    career: 'Full-stack Developer direction',
    added: '29 May 2025',
    fit: 68,
    skills: ['React', 'Node.js', 'AWS'],
    extraSkillsCount: 2,
    engagementStage: 'Engaged',
    engagementStageTone: 'green',
    nextBestAction: {
      type: 'activity',
      label: 'Last Activity',
      text: 'Replied to outreach',
      subtext: '2 days ago',
    },
    lastTouchpointText: 'Sent message 29 May 2025',
    owner: {
      name: 'Amanda Lim',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=80&q=80',
    },
    whyEngage: [
      'Experienced in containerized backend pipelines (Docker/AWS)',
      'Shipped full-stack React projects with Node.js',
      'Excellent engineering discipline and documentation habit',
      'High problem-solving score in core algorithmic trials',
    ],
    engagementStatus: {
      stage: 'Engaged',
      priority: 'Medium',
      priorityTone: 'orange',
    },
    nextStepDetails: {
      title: 'Invite to Technical Interview',
      description: 'Propose a technical round focus on fullstack integration and AWS system architecture.',
      buttonText: 'Schedule Technical Interview',
    },
    timeline: [
      { date: '22 May 2025', text: 'Added to Talent Pool', author: 'by Amanda Lim', type: 'completed' },
      { date: '25 May 2025', text: 'First outreach sent', author: 'by Amanda Lim', type: 'completed' },
      { date: '29 May 2025', text: 'Replied to outreach', author: 'Interested in internship', type: 'active' },
      { date: '2 days ago', text: 'Engagement session', author: 'by Amanda Lim', type: 'completed' },
    ],
    actionType: 'send_message',
  },
  'cand-103': {
    label: 'Medium Potential',
    labelTone: 'orange',
    career: 'Data / AI Analyst direction',
    added: '20 May 2025',
    fit: 74,
    skills: ['Python', 'SQL', 'Tableau'],
    extraSkillsCount: 2,
    engagementStage: 'Follow-up Due',
    engagementStageTone: 'orange',
    nextBestAction: {
      type: 'followup',
      label: 'Next Follow-up',
      text: 'In 2 days',
      subtext: '27 May 2025',
    },
    lastTouchpointText: 'Viewed email 20 May 2025',
    owner: {
      name: 'John Tan',
      avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=80&q=80',
    },
    whyEngage: [
      'Strong SQL database query optimization skills',
      'Created executive-level Tableau dashboards for decision making',
      'NLP pre-processing research assistant background at Universiti Malaya',
      'Solid understanding of statistics and predictive modeling',
    ],
    engagementStatus: {
      stage: 'Follow-up Due',
      priority: 'High',
      priorityTone: 'green',
    },
    nextStepDetails: {
      title: 'Send Follow-up Message',
      description: 'Re-engage regarding the Data Analyst vacancy details and next intake cycle.',
      buttonText: 'Send Follow-up',
    },
    timeline: [
      { date: '18 May 2025', text: 'Added to Talent Pool', author: 'by John Tan', type: 'completed' },
      { date: '20 May 2025', text: 'Email campaign sent', author: 'by John Tan', type: 'completed' },
      { date: '20 May 2025', text: 'Viewed email', author: 'within 2 hours of receipt', type: 'active' },
      { date: 'In 2 days', text: 'Scheduled follow-up outreach', author: 'due 27 May 2025', type: 'pending' },
    ],
    actionType: 'follow_up',
  },
  'cand-105': {
    label: 'High Potential',
    labelTone: 'green',
    career: 'Software Engineer direction',
    added: '18 May 2025',
    fit: 66,
    skills: ['C++', 'Python', 'OpenCV'],
    extraSkillsCount: 2,
    engagementStage: 'Engaged',
    engagementStageTone: 'green',
    nextBestAction: {
      type: 'activity',
      label: 'Last Activity',
      text: 'Attended webinar',
      subtext: '1 week ago',
    },
    lastTouchpointText: 'Webinar invite sent 18 May 2025',
    owner: {
      name: 'Mei Chen',
      avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=80&q=80',
    },
    whyEngage: [
      'Proficient in C++ and computer vision pipelines using OpenCV',
      'Strong academic performance and Dean\'s list holder at Sunway University',
      'Completed software engineering workshops with distinction',
      'Excellent technical presentation and communication skills',
    ],
    engagementStatus: {
      stage: 'Engaged',
      priority: 'Low',
      priorityTone: 'gray',
    },
    nextStepDetails: {
      title: 'Send Hackathon Invitation',
      description: 'Invite to TechNova\'s upcoming annual developer challenge in July.',
      buttonText: 'Send Invitation',
    },
    timeline: [
      { date: '10 May 2025', text: 'Added to Talent Pool', author: 'by Mei Chen', type: 'completed' },
      { date: '15 May 2025', text: 'Sent webinar invite', author: 'by Mei Chen', type: 'completed' },
      { date: '18 May 2025', text: 'Attended webinar', author: 'Career paths in AI/CV', type: 'active' },
      { date: '1 week ago', text: 'Feedback collected', author: 'Rated session 5/5', type: 'completed' },
    ],
    actionType: 'send_message',
  },
};

function metaFor(candidate) {
  return poolMeta[candidate.id] || {
    label: candidate.matchScore >= 85 ? 'High Potential' : candidate.matchScore >= 76 ? 'Engaged' : 'Recommended',
    labelTone: candidate.matchScore >= 85 ? 'green' : candidate.matchScore >= 76 ? 'blue' : 'orange',
    career: candidate.workPreferences?.[0] || 'Software Engineer',
    added: '24 May 2025',
    fit: candidate.matchScore,
    skills: candidate.tags.slice(0, 3),
    extraSkillsCount: Math.max(0, candidate.tags.length - 3),
    engagementStage: 'Not Contacted',
    engagementStageTone: 'blue',
    nextBestAction: {
      type: 'action',
      label: 'Next Best Action',
      text: 'Invite to outreach',
    },
    lastTouchpointText: 'Added to pool 24 May 2025',
    owner: {
      name: 'Amanda Lim',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=80&q=80',
    },
    whyEngage: [
      'Strong developer matching the core technology stack',
      'Solid education credentials and university reputation',
      'Relevant project history showcasing initiative',
    ],
    engagementStatus: {
      stage: 'Not Contacted',
      priority: 'Medium',
      priorityTone: 'orange',
    },
    nextStepDetails: {
      title: 'Introduce Company Portal',
      description: 'Send introductory email with highlights of our engineering culture.',
      buttonText: 'Send Intro Email',
    },
    timeline: [
      { date: '24 May 2025', text: 'Added to Talent Pool', author: 'by Amanda Lim', type: 'active' },
    ],
    actionType: 'send_message',
  };
}

function StatCard({ label, value, delta, icon: Icon, tone }) {
  const tones = {
    purple: 'bg-violetSoft text-primary',
    orange: 'bg-orange-50 text-orange-500',
    pink: 'bg-rose-50 text-rose-500',
    blue: 'bg-blue-50 text-blue-600',
  };

  return (
    <Card className="rounded-2xl p-5">
      <div className="flex items-center gap-5">
        <div className={`grid h-14 w-14 place-items-center rounded-xl ${tones[tone]}`}>
          <Icon size={28} />
        </div>
        <div>
          <p className="text-3xl font-black text-ink">{value}</p>
          <p className="mt-1 text-xs font-black text-muted">{label}</p>
          <p className="mt-3 text-xs font-bold text-emerald-600">↗ {delta}</p>
        </div>
      </div>
    </Card>
  );
}

function Stars({ score }) {
  const filled = Math.max(3, Math.round(score / 20));
  return (
    <div className="mt-1 flex gap-0.5">
      {Array.from({ length: 5 }).map((_, index) => (
        <Star key={index} size={12} className={index < filled ? 'text-emerald-500 fill-emerald-500' : 'text-slate-200'} />
      ))}
    </div>
  );
}

function CandidateRow({ candidate, selected, onSelect }) {
  const meta = metaFor(candidate);
  
  const handleActionClick = (e) => {
    e.stopPropagation();
  };

  const getStageIcon = (stage) => {
    if (stage === 'Not Contacted') return <Mail size={14} className="text-indigo-500" />;
    if (stage === 'Engaged') return <Check size={14} className="text-emerald-500" />;
    if (stage === 'Follow-up Due') return <Calendar size={14} className="text-orange-500" />;
    return <Mail size={14} className="text-slate-400" />;
  };

  return (
    <div
      onClick={() => onSelect(candidate.id)}
      className={`focus-ring grid w-full grid-cols-[24px_2fr_80px_1fr_1fr_130px_20px] items-center gap-4 rounded-2xl border bg-white p-5 text-left transition hover:border-primary/40 hover:shadow-card cursor-pointer ${
        selected ? 'border-primary ring-1 ring-primary/20 shadow-card bg-violetSoft/5' : 'border-slate-200'
      }`}
    >
      {/* Column 1: Checkbox */}
      <div className="flex items-center justify-center">
        <span className={`grid h-5 w-5 place-items-center rounded border transition-colors ${selected ? 'border-primary bg-primary text-white' : 'border-slate-300 bg-white'}`}>
          {selected && <Check size={14} className="stroke-[3]" />}
        </span>
      </div>

      {/* Column 2: Candidate Info */}
      <div className="flex min-w-0 gap-4">
        <Avatar src={candidate.avatar} name={candidate.name} size="lg" className="ring-2 ring-white shadow-sm shrink-0" />
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2 flex-wrap">
            <h3 className="truncate text-base font-black text-ink">{candidate.name}</h3>
            <span className={`inline-flex items-center rounded px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wider ${
              meta.labelTone === 'green' ? 'bg-emerald-50 text-emerald-700' : 'bg-orange-50 text-orange-700'
            }`}>
              {meta.label}
            </span>
          </div>
          <p className="mt-1 text-xs font-black text-primary truncate">{meta.career}</p>
          <p className="mt-0.5 text-xs font-semibold text-muted truncate">{candidate.university.split('(')[0].trim()}</p>
          <p className="mt-0.5 flex items-center gap-1 text-[11px] font-medium text-muted">
            <MapPin size={11} /> {candidate.location}
          </p>
          <div className="mt-2 flex flex-wrap gap-1">
            {meta.skills.map((skill) => (
              <Badge key={skill} tone="purple" className="text-[10px] px-1.5 py-0.5">{skill}</Badge>
            ))}
            {meta.extraSkillsCount > 0 && (
              <Badge tone="gray" className="text-[10px] px-1.5 py-0.5">+{meta.extraSkillsCount}</Badge>
            )}
          </div>
        </div>
      </div>

      {/* Column 3: Potential Score */}
      <div className="flex flex-col justify-center border-l border-slate-100 pl-4 h-full">
        <p className="text-[11px] font-bold text-muted leading-tight">Potential Score</p>
        <p className="mt-1.5 text-2xl font-black text-emerald-600 leading-none">{meta.fit}%</p>
        <Stars score={meta.fit} />
      </div>

      {/* Column 4: Engagement Stage */}
      <div className="flex flex-col justify-center border-l border-slate-100 pl-4 h-full">
        <p className="text-[11px] font-bold text-muted leading-tight">Engagement Stage</p>
        <div className="mt-1.5 flex items-center gap-1.5">
          {getStageIcon(meta.engagementStage)}
          <span className="text-xs font-black text-ink">{meta.engagementStage}</span>
        </div>
        
        {/* Next Best Action */}
        <p className="mt-2 text-[9px] font-bold text-muted uppercase tracking-wider">{meta.nextBestAction.label}</p>
        {meta.nextBestAction.type === 'action' ? (
          <p className="text-xs font-black text-primary hover:underline mt-0.5 leading-tight">{meta.nextBestAction.text}</p>
        ) : (
          <p className="text-xs font-black text-[#24366f] mt-0.5 leading-tight">
            {meta.nextBestAction.text}
            {meta.nextBestAction.subtext && <span className="block text-[9px] font-semibold text-muted mt-0.5">{meta.nextBestAction.subtext}</span>}
          </p>
        )}
      </div>

      {/* Column 5: Last Touchpoint & Owner */}
      <div className="flex flex-col justify-center border-l border-slate-100 pl-4 h-full">
        <p className="text-[11px] font-bold text-muted leading-tight">Last Touchpoint</p>
        <p className="mt-1 text-xs font-black text-[#24366f]">{meta.lastTouchpointText}</p>
        
        <p className="mt-2 text-[9px] font-bold text-muted uppercase tracking-wider">Owner</p>
        <div className="mt-1 flex items-center gap-1.5">
          <img src={meta.owner.avatar} alt={meta.owner.name} className="h-5 w-5 rounded-full object-cover ring-1 ring-slate-100 shrink-0" />
          <span className="text-xs font-bold text-muted truncate">{meta.owner.name}</span>
        </div>
      </div>

      {/* Column 6: Action Buttons */}
      <div className="flex flex-col gap-1.5 pl-2 w-full shrink-0" onClick={handleActionClick}>
        {meta.actionType === 'start_engagement' && (
          <button className="flex items-center justify-center rounded-lg border border-primary/35 bg-white px-1 py-1 text-[9px] font-black text-primary hover:bg-violetSoft transition h-7 w-full cursor-pointer whitespace-nowrap">
            Start Engagement
          </button>
        )}
        {meta.actionType === 'send_message' && (
          <button className="flex items-center justify-center rounded-lg border border-primary/35 bg-white px-1 py-1 text-[9px] font-black text-primary hover:bg-violetSoft transition h-7 w-full cursor-pointer whitespace-nowrap">
            Send Message
          </button>
        )}
        {meta.actionType === 'follow_up' && (
          <button className="flex items-center justify-center rounded-lg border border-primary/35 bg-white px-1 py-1 text-[9px] font-black text-primary hover:bg-violetSoft transition h-7 w-full cursor-pointer whitespace-nowrap">
            Follow Up
          </button>
        )}
        <button className="flex items-center justify-center rounded-lg border border-slate-200 bg-white px-1 py-1 text-[9px] font-black text-slate-500 hover:border-primary/35 hover:text-primary transition h-7 w-full cursor-pointer whitespace-nowrap">
          Move to Pipeline
        </button>
      </div>

      {/* Column 7: More vertical menu */}
      <div className="flex items-center justify-end" onClick={handleActionClick}>
        <button className="p-1 rounded hover:bg-slate-100 text-slate-400 hover:text-ink">
          <MoreVertical size={16} />
        </button>
      </div>
    </div>
  );
}

function DetailPanel({ candidate, onClose }) {
  const meta = metaFor(candidate);
  const [activeTab, setActiveTab] = useState('Engagement');

  const tabs = ['Engagement', 'Career Interest', 'Timeline', 'Notes & Files'];

  return (
    <aside className="sticky top-6 h-fit overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-soft">
      <div className="flex justify-end p-4 pb-0">
        <button className="rounded-lg p-1.5 text-slate-400 hover:text-ink hover:bg-slate-50 transition" onClick={onClose} aria-label="Close talent detail">
          <X size={18} />
        </button>
      </div>

      <div className="px-6 pb-5 border-b border-slate-100">
        <div className="flex items-start justify-between gap-4">
          <div className="flex gap-4 min-w-0">
            <Avatar src={candidate.avatar} name={candidate.name} size="lg" className="ring-2 ring-white shadow shrink-0" />
            <div className="min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <h2 className="text-xl font-black text-ink truncate">{candidate.name}</h2>
                <span className={`inline-flex items-center rounded px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wider ${
                  meta.labelTone === 'green' ? 'bg-emerald-50 text-emerald-700' : 'bg-orange-50 text-orange-700'
                }`}>
                  {meta.label}
                </span>
              </div>
              <p className="mt-1 text-xs font-black text-primary truncate">{meta.career}</p>
              <p className="mt-1 text-xs font-bold text-muted truncate">{candidate.year} · Computer Science</p>
              <p className="mt-0.5 text-xs font-semibold text-muted truncate">{candidate.university.split('(')[0].trim()}</p>
              <p className="mt-1.5 flex items-center gap-1 text-[11px] font-semibold text-muted">
                <MapPin size={12} className="text-slate-400" /> {candidate.location}
              </p>
            </div>
          </div>
          <div className="text-right shrink-0">
            <p className="text-[10px] font-bold text-muted uppercase tracking-wider">Potential Score</p>
            <p className="mt-0.5 text-3xl font-black text-emerald-600 leading-none">{meta.fit}%</p>
            <div className="mt-1 flex gap-0.5 justify-end">
              {Array.from({ length: 5 }).map((_, index) => (
                <Star key={index} size={11} className={index < Math.round(meta.fit / 20) ? 'text-emerald-500 fill-emerald-500' : 'text-slate-200'} />
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="p-6 bg-slate-50/50 border-b border-slate-100">
        <div className="rounded-xl border border-emerald-100 bg-emerald-50/20 p-4">
          <h4 className="text-xs font-black text-[#155e75] uppercase tracking-wider mb-2.5">Why Worth Engaging</h4>
          <ul className="space-y-2 text-xs font-medium text-slate-700">
            {meta.whyEngage.map((point, index) => (
              <li key={index} className="flex items-start gap-2">
                <Check size={14} className="text-emerald-500 shrink-0 mt-0.5" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="flex border-b border-slate-200 bg-white">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`flex-1 py-3 text-center text-xs font-black transition relative ${
              activeTab === tab ? 'text-primary' : 'text-muted hover:text-ink hover:bg-slate-50'
            }`}
          >
            {tab}
            {activeTab === tab && (
              <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary rounded-t-full" />
            )}
          </button>
        ))}
      </div>

      <div className="p-6 space-y-6">
        {activeTab === 'Engagement' && (
          <div className="space-y-6">
            <div>
              <h4 className="text-xs font-bold text-muted uppercase tracking-wider mb-3">Engagement Status</h4>
              <div className="grid grid-cols-2 gap-4">
                <div className="rounded-xl border border-slate-100 bg-white p-3.5 flex items-center gap-3 shadow-xs">
                  <div className="p-2 bg-indigo-50 text-indigo-600 rounded-lg shrink-0">
                    <Mail size={16} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[10px] font-bold text-muted uppercase">Stage</p>
                    <p className="text-xs font-black text-ink mt-0.5 truncate">{meta.engagementStatus.stage}</p>
                  </div>
                </div>
                <div className="rounded-xl border border-slate-100 bg-white p-3.5 flex items-center gap-3 shadow-xs">
                  <div className="p-2 bg-emerald-50 text-emerald-600 rounded-lg shrink-0">
                    <Check size={16} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[10px] font-bold text-muted uppercase">Priority</p>
                    <p className="text-xs font-black text-emerald-600 mt-0.5 truncate">{meta.engagementStatus.priority}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-slate-100 bg-white p-5 shadow-sm space-y-4">
              <div>
                <p className="text-[10px] font-bold text-muted uppercase tracking-wider">Recommended Next Step</p>
                <h4 className="text-sm font-black text-ink mt-1">{meta.nextStepDetails.title}</h4>
                <p className="text-xs font-medium text-muted mt-1 leading-relaxed">{meta.nextStepDetails.description}</p>
              </div>
              <Button className="w-full justify-center py-2 text-xs rounded-lg">{meta.nextStepDetails.buttonText}</Button>
              <div className="grid grid-cols-2 gap-3 pt-1">
                <Button variant="outline" className="py-2 text-xs rounded-lg h-9 border-slate-200 text-slate-600 hover:text-primary"><Mail size={13} /> Send Message</Button>
                <Button variant="outline" className="py-2 text-xs rounded-lg h-9 border-slate-200 text-slate-600 hover:text-primary"><Plus size={13} /> Add Note</Button>
              </div>
            </div>

            <div>
              <h4 className="text-xs font-bold text-muted uppercase tracking-wider mb-4">Engagement Timeline</h4>
              <div className="relative border-l border-slate-200 ml-2.5 pl-5 space-y-5">
                {meta.timeline.map((step, index) => {
                  let dotColor = 'border-slate-300 bg-white';
                  let textColor = 'text-muted';
                  let iconElement = null;

                  if (step.type === 'completed') {
                    dotColor = 'border-emerald-500 bg-emerald-500 text-white';
                    textColor = 'text-slate-700';
                    iconElement = <Check size={10} className="stroke-[3]" />;
                  } else if (step.type === 'active') {
                    dotColor = 'border-indigo-600 bg-indigo-600 text-white';
                    textColor = 'text-indigo-950 font-bold';
                  } else if (step.type === 'viewed') {
                    dotColor = 'border-indigo-500 bg-white text-indigo-500';
                    textColor = 'text-slate-600';
                  }

                  return (
                    <div key={index} className="relative group">
                      <span className={`absolute -left-[27px] top-0.5 grid h-3.5 w-3.5 place-items-center rounded-full border-2 transition-colors ${dotColor}`}>
                        {iconElement}
                      </span>
                      <div className="text-xs leading-normal">
                        {step.date && <span className="font-bold text-indigo-900 block mb-0.5">{step.date}</span>}
                        <p className={`${textColor} font-semibold`}>
                          {step.text} <span className="font-medium text-muted">{step.author}</span>
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'Career Interest' && (
          <div className="space-y-4">
            <h4 className="text-xs font-bold text-muted uppercase tracking-wider">Career Preferences</h4>
            <div className="grid grid-cols-2 gap-3 text-xs">
              {[
                ['Availability', 'June 2025'],
                ['Preferred Work Mode', 'Hybrid / On-site'],
                ['Preferred Location', 'Kuala Lumpur / Selangor'],
                ['Expected Role', 'AI Engineer Intern'],
                ['Preferred Industries', 'Technology, AI/ML, Software'],
                ['Career Interest', meta.career],
              ].map(([label, value]) => (
                <div key={label} className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                  <p className="font-bold text-muted text-[10px] uppercase tracking-wider">{label}</p>
                  <p className="mt-1 font-black text-[#24366f]">{value}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'Timeline' && (
          <div className="space-y-4">
            <h4 className="text-xs font-bold text-muted uppercase tracking-wider">Interaction History</h4>
            <div className="space-y-3">
              {[
                ['Profile viewed', 'John Tan', '25 May 2025'],
                ['Added to AI Engineer Intern pipeline', 'Amanda Lim', '25 May 2025'],
                ['Talent tagged as High Potential', 'Amanda Lim', '24 May 2025'],
              ].map(([event, person, date], idx) => (
                <div key={idx} className="flex justify-between items-center text-xs p-3 bg-slate-50 rounded-xl border border-slate-100">
                  <div>
                    <p className="font-black text-ink">{event}</p>
                    <p className="font-medium text-muted mt-0.5">by {person}</p>
                  </div>
                  <p className="font-bold text-muted">{date}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'Notes & Files' && (
          <div className="space-y-4">
            <h4 className="text-xs font-bold text-muted uppercase tracking-wider">Internal Notes</h4>
            <div className="p-4 bg-yellow-50/50 border border-yellow-100 rounded-xl space-y-2">
              <p className="text-xs font-medium text-slate-700 italic">"Candidate shows excellent response rates and has robust hands-on project portfolio. Early outreach recommended."</p>
              <p className="text-[10px] font-bold text-muted text-right">— Amanda Lim, 25 May 2025</p>
            </div>
            <textarea
              placeholder="Type a new internal note here..."
              className="w-full h-20 p-3 border border-slate-200 rounded-xl text-xs outline-none focus:border-primary/50 transition bg-slate-50/30 resize-none"
            />
            <Button className="py-2 text-xs rounded-lg w-full justify-center">Add Note</Button>
          </div>
        )}
      </div>

      <div className="border-t border-slate-200 p-5 bg-slate-50/50 space-y-3">
        <h4 className="text-xs font-bold text-muted uppercase tracking-wider">Quick Actions</h4>
        <div className="grid grid-cols-2 gap-2 text-xs">
          <Button variant="outline" className="py-2 text-xs rounded-lg h-9 border-slate-200 text-slate-700 hover:text-primary justify-center font-bold">Move to Pipeline</Button>
          <Button variant="outline" className="py-2 text-xs rounded-lg h-9 border-slate-200 text-slate-700 hover:text-primary justify-center font-bold">Add to Campaign</Button>
          <Button variant="outline" className="py-2 text-xs rounded-lg h-9 border-slate-200 text-slate-700 hover:text-primary justify-center font-bold">Schedule Event</Button>
          <Button variant="outline" className="py-2 text-xs rounded-lg h-9 border-slate-200 text-slate-700 hover:text-primary justify-center font-bold">More</Button>
        </div>
      </div>
    </aside>
  );
}

export default function TalentPool() {
  const { talent } = useEmployerPortal();
  const { setHeaderConfig } = useOutletContext();
  const [activeTab, setActiveTab] = useState('All Talent');
  const [search, setSearch] = useState('');
  const [selectedId, setSelectedId] = useState('cand-101');

  useEffect(() => {
    setHeaderConfig({
      actions: (
        <div className="flex items-center gap-3">
          <label className="flex h-10 w-[240px] items-center gap-2.5 rounded-xl border border-slate-200 bg-white px-3 text-xs text-muted shadow-sm focus-within:border-primary/50 transition">
            <Search size={15} />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search candidates..."
              className="w-full border-0 bg-transparent outline-none text-slate-800"
            />
          </label>
          <Button variant="outline" className="rounded-xl px-4 py-2 text-xs flex items-center gap-1.5 h-10 border-slate-200 text-slate-700 hover:text-primary">
            <SlidersHorizontal size={14} /> Filters
          </Button>
        </div>
      )
    });
    return () => setHeaderConfig(null);
  }, [setHeaderConfig, search]);

  const poolCandidates = useMemo(() => {
    return talent.filter(c => ['cand-101', 'cand-102', 'cand-103', 'cand-105'].includes(c.id));
  }, [talent]);

  const filtered = useMemo(() => {
    return poolCandidates.filter((candidate) => {
      const meta = metaFor(candidate);
      const matchesTab =
        activeTab === 'All Talent' ||
        (activeTab === 'High Potential' && meta.label === 'High Potential') ||
        (activeTab === 'Not Contacted' && meta.engagementStage === 'Not Contacted') ||
        (activeTab === 'Engaged' && meta.engagementStage === 'Engaged') ||
        (activeTab === 'Follow-up Due' && meta.engagementStage === 'Follow-up Due') ||
        (activeTab === 'Ready to Move' && meta.engagementStage === 'Ready to Move') ||
        (activeTab === 'Archived' && meta.engagementStage === 'Archived');

      const matchesSearch =
        !search ||
        `${candidate.name} ${candidate.university} ${meta.skills.join(' ')}`
          .toLowerCase()
          .includes(search.toLowerCase());
      return matchesTab && matchesSearch;
    });
  }, [activeTab, poolCandidates, search]);

  const selectedCandidate = poolCandidates.find((candidate) => candidate.id === selectedId) || poolCandidates[0];

  return (
    <div className="space-y-6">
      <div className="grid gap-6 lg:grid-cols-[4fr_1.8fr]">
        <Card className="rounded-2xl p-5 border border-slate-200/80 shadow-sm bg-white">
          <div className="flex items-center gap-2 mb-4">
            <Sparkles size={18} className="text-primary" />
            <h3 className="text-sm font-black text-ink">AI Engagement Insights</h3>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-xl border border-slate-100 bg-slate-50/50 p-3.5 flex items-start gap-3">
              <div className="grid h-9 w-9 place-items-center rounded-lg bg-violetSoft text-primary shrink-0 animate-pulse">
                <Users size={16} />
              </div>
              <div className="min-w-0 leading-tight">
                <p className="text-xs font-bold text-ink">
                  <span className="font-black">12 candidates</span> ready to move to pipeline
                </p>
                <button className="mt-2 text-[10px] font-black text-primary hover:underline flex items-center gap-0.5">
                  View now <ArrowRight size={10} />
                </button>
              </div>
            </div>

            <div className="rounded-xl border border-slate-100 bg-slate-50/50 p-3.5 flex items-start gap-3">
              <div className="grid h-9 w-9 place-items-center rounded-lg bg-emerald-50 text-emerald-600 shrink-0">
                <MessageSquare size={16} />
              </div>
              <div className="min-w-0 leading-tight">
                <p className="text-xs font-bold text-ink">
                  <span className="font-black">8 high-potential</span> candidates not contacted yet
                </p>
                <button className="mt-2 text-[10px] font-black text-primary hover:underline flex items-center gap-0.5">
                  Start engagement <ArrowRight size={10} />
                </button>
              </div>
            </div>

            <div className="rounded-xl border border-slate-100 bg-slate-50/50 p-3.5 flex items-start gap-3">
              <div className="grid h-9 w-9 place-items-center rounded-lg bg-orange-50 text-orange-500 shrink-0">
                <Calendar size={16} />
              </div>
              <div className="min-w-0 leading-tight">
                <p className="text-xs font-bold text-ink">
                  <span className="font-black">5 follow-ups due</span> this week
                </p>
                <button className="mt-2 text-[10px] font-black text-primary hover:underline flex items-center gap-0.5">
                  Review now <ArrowRight size={10} />
                </button>
              </div>
            </div>

            <div className="rounded-xl border border-slate-100 bg-slate-50/50 p-3.5 flex items-start gap-3">
              <div className="grid h-9 w-9 place-items-center rounded-lg bg-blue-50 text-blue-500 shrink-0">
                <Rocket size={16} />
              </div>
              <div className="min-w-0 leading-tight">
                <p className="text-xs font-bold text-ink">
                  AI suggests launching <span className="font-black">"AI Internship Early Access"</span>
                </p>
                <button className="mt-2 text-[10px] font-black text-primary hover:underline flex items-center gap-0.5">
                  View campaign <ArrowRight size={10} />
                </button>
              </div>
            </div>
          </div>
        </Card>

        <Card className="rounded-2xl p-5 border border-slate-200/80 shadow-sm bg-white">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-black text-ink">Talent Pool Overview</h3>
            <span className="text-[11px] font-bold text-muted uppercase">Total 348</span>
          </div>
          <div className="grid grid-cols-4 gap-2">
            <div className="rounded-xl border border-slate-100 bg-slate-50/30 p-2.5 flex flex-col justify-between h-[88px] min-w-0 shadow-xs">
              <Star size={14} className="text-amber-500 fill-amber-500" />
              <div>
                <p className="text-[10px] font-bold text-muted leading-tight truncate">High Potential</p>
                <p className="text-lg font-black text-ink leading-tight mt-0.5">92</p>
              </div>
            </div>

            <div className="rounded-xl border border-slate-100 bg-slate-50/30 p-2.5 flex flex-col justify-between h-[88px] min-w-0 shadow-xs">
              <Users size={14} className="text-emerald-500" />
              <div>
                <p className="text-[10px] font-bold text-muted leading-tight truncate">Engaged</p>
                <p className="text-lg font-black text-ink leading-tight mt-0.5">76</p>
              </div>
            </div>

            <div className="rounded-xl border border-slate-100 bg-slate-50/30 p-2.5 flex flex-col justify-between h-[88px] min-w-0 shadow-xs">
              <Mail size={14} className="text-indigo-500" />
              <div>
                <p className="text-[10px] font-bold text-muted leading-tight truncate">Not Contacted</p>
                <p className="text-lg font-black text-ink leading-tight mt-0.5">98</p>
              </div>
            </div>

            <div className="rounded-xl border border-slate-100 bg-slate-50/30 p-2.5 flex flex-col justify-between h-[88px] min-w-0 shadow-xs">
              <Rocket size={14} className="text-purple-500" />
              <div>
                <p className="text-[10px] font-bold text-muted leading-tight truncate">Ready to Move</p>
                <p className="text-lg font-black text-ink leading-tight mt-0.5">12</p>
              </div>
            </div>
          </div>
        </Card>
      </div>

      <div className="grid gap-6 2xl:grid-cols-[minmax(820px,1fr)_480px]">
        <div className="min-w-0 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 bg-transparent">
            <div className="flex gap-1 overflow-x-auto custom-scroll pb-1">
              {[
                ['All Talent', 348],
                ['High Potential', 92],
                ['Not Contacted', 98],
                ['Engaged', 76],
                ['Follow-up Due', 26],
                ['Ready to Move', 12],
                ['Archived', 10],
              ].map(([label, count]) => {
                const isActive = activeTab === label;
                return (
                  <button
                    key={label}
                    onClick={() => setActiveTab(label)}
                    className={`focus-ring px-4 py-3 text-xs font-black rounded-t-xl transition relative flex items-center gap-1.5 shrink-0 ${
                      isActive
                        ? 'text-primary bg-white border-t border-x border-slate-200'
                        : 'text-muted hover:text-primary hover:bg-slate-50/50'
                    }`}
                  >
                    <span>{label}</span>
                    <span className={`inline-flex items-center justify-center px-1.5 py-0.5 rounded-full text-[10px] font-bold ${
                      isActive ? 'bg-violetSoft text-primary' : 'bg-slate-100 text-slate-500'
                    }`}>
                      {count}
                    </span>
                    {isActive && (
                      <span className="absolute -bottom-[1px] left-0 right-0 h-[1px] bg-white z-10" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex flex-wrap gap-3 items-center justify-between bg-white/50 p-2.5 rounded-2xl border border-slate-100">
            <div className="flex flex-wrap gap-2.5 items-center flex-1 min-w-0">
              <label className="flex h-10 w-[240px] items-center gap-2.5 rounded-xl border border-slate-200 bg-white px-3 text-xs text-muted shadow-sm focus-within:border-primary/50 transition">
                <Search size={15} />
                <input
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Search by name, skills, university..."
                  className="w-full border-0 bg-transparent outline-none text-slate-800"
                />
              </label>

              <button className="focus-ring inline-flex h-10 items-center justify-between rounded-xl border border-slate-200 bg-white px-3 text-xs font-bold text-slate-700 gap-1.5 hover:bg-slate-50">
                Career Interest <ChevronDown size={13} className="text-slate-400" />
              </button>

              <button className="focus-ring inline-flex h-10 items-center justify-between rounded-xl border border-slate-200 bg-white px-3 text-xs font-bold text-slate-700 gap-1.5 hover:bg-slate-50">
                Availability <ChevronDown size={13} className="text-slate-400" />
              </button>

              <button className="focus-ring inline-flex h-10 items-center justify-between rounded-xl border border-slate-200 bg-white px-3 text-xs font-bold text-slate-700 gap-1.5 hover:bg-slate-50">
                Engagement Owner <ChevronDown size={13} className="text-slate-400" />
              </button>

              <button className="focus-ring inline-flex h-10 items-center justify-between rounded-xl border border-slate-200 bg-white px-3 text-xs font-bold text-slate-700 gap-1.5 hover:bg-slate-50">
                <SlidersHorizontal size={13} className="text-slate-400" /> More Filters
              </button>
            </div>

            <button className="focus-ring inline-flex h-10 items-center justify-between rounded-xl border border-slate-200 bg-white px-3 text-xs font-bold text-slate-700 gap-1.5 hover:bg-slate-50 shrink-0">
              Sort: Last Added <ChevronDown size={13} className="text-slate-400" />
            </button>
          </div>

          <div className="space-y-3.5">
            {filtered.length > 0 ? (
              filtered.map((candidate) => (
                <CandidateRow
                  key={candidate.id}
                  candidate={candidate}
                  selected={candidate.id === selectedCandidate.id}
                  onSelect={setSelectedId}
                />
              ))
            ) : (
              <Card className="p-12 text-center text-slate-400 font-medium">
                No candidates match your current filter settings.
              </Card>
            )}
          </div>

          <div className="flex items-center justify-between pt-3 text-xs font-bold text-muted">
            <span>Showing 1 to {filtered.length} of 348 candidates</span>
            <div className="flex items-center gap-2">
              <button className="grid h-9 w-9 place-items-center rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-400 transition">
                <ChevronLeft size={15} />
              </button>
              <button className="grid h-9 w-9 place-items-center rounded-xl bg-primary text-white font-black shadow shadow-primary/20">1</button>
              <button className="grid h-9 w-9 place-items-center rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-ink transition">2</button>
              <button className="grid h-9 w-9 place-items-center rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-ink transition">3</button>
              <span className="px-1.5 text-slate-300">...</span>
              <button className="grid h-9 w-9 place-items-center rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-ink transition">35</button>
              <button className="grid h-9 w-9 place-items-center rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-400 transition">
                <ChevronRight size={15} />
              </button>
            </div>
          </div>
        </div>

        <div className="relative">
          <DetailPanel candidate={selectedCandidate} onClose={() => setSelectedId('cand-101')} />
        </div>
      </div>
    </div>
  );
}

function BriefcaseIcon(props) {
  return <Bookmark {...props} />;
}
