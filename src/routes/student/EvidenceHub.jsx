import {
  CheckCircle2,
  ChevronDown,
  Clock,
  Database,
  FileText,
  Filter,
  Info,
  MoreHorizontal,
  RefreshCw,
  Search,
  Settings,
  ShieldCheck,
  Sparkles,
  Upload,
} from 'lucide-react';
import Badge from '../../components/Badge.jsx';
import Button from '../../components/Button.jsx';
import Card from '../../components/Card.jsx';
import ProgressBar from '../../components/ProgressBar.jsx';

const sources = [
  {
    name: 'GitHub',
    handle: 'ys-developer',
    icon: GitHubIcon,
    connected: true,
    synced: '30 May 2026, 10:30 AM',
    stats: [['Repositories', 12], ['Commits', 247], ['Projects', 8]],
  },
  {
    name: 'LinkedIn',
    handle: 'linkedin.com/in/viannechong',
    icon: LinkedInIcon,
    connected: true,
    synced: '30 May 2026, 10:25 AM',
    stats: [['Posts', 18], ['Articles', 3], ['Achievements', 7]],
  },
];

const pipeline = [
  ['Data Collection', 'Connected sources scanned and new content fetched', 'Completed', '30 May, 10:25 AM'],
  ['Content Extraction', 'Text extracted from README, posts, documents, etc.', 'Completed', '30 May, 10:26 AM'],
  ['RAG & Embedding', 'Content chunked, embedded and stored in vector DB', 'Completed', '30 May, 10:27 AM'],
  ['AI Analysis & Skill Extraction', 'Gemini AI is analyzing and extracting skills...', 'Processing...', '30 May, 10:30 AM'],
];

const evidenceItems = [
  ['RAG Assistant (AI Chatbot)', 'Full-stack RAG application with LangChain, OpenAI API, ChromaDB and Next.js.', 'GitHub', 'ys-developer/RAG-Assistant', 'Project', '30 May 2026\n10:15 AM', 'Analyzed', 'High'],
  ['Smart Agriculture Dashboard', 'IoT dashboard with real-time sensor data, Firebase integration and analytics.', 'GitHub', 'ys-developer/smart-agri', 'Project', '28 May 2026\n03:40 PM', 'Analyzed', 'High'],
  ['Hackathon: Best Practices Award', 'Developed AI-based solution for document summarization. Awarded Best Practices.', 'LinkedIn', 'Post - 25 May 2026', 'Achievement', '25 May 2026\n07:20 PM', 'Analyzed', 'Medium'],
  ['Journey into LLM and RAG', 'Sharing my learning path and building a RAG system from scratch.', 'LinkedIn', 'Post - 20 May 2026', 'Post', '20 May 2026\n09:10 PM', 'Analyzed', 'Medium'],
  ['FYP Report - Smart Agriculture', 'Final Year Project report with system design, methodology and results.', 'Upload', 'PDF Document', 'Document', '15 May 2026\n11:05 AM', 'Analyzing', 'High'],
];

const extractedSkills = [
  ['Python', 85, 'Proficient', 'High', 6],
  ['Full-stack Development', 80, 'Proficient', 'High', 5],
  ['LLM & RAG', 78, 'Proficient', 'High', 4],
  ['Firebase', 75, 'Proficient', 'High', 3],
  ['Data Analysis', 65, 'Intermediate', 'Medium', 3],
  ['Database (MySQL)', 60, 'Intermediate', 'Medium', 3],
  ['Cloud (AWS / Firebase)', 50, 'Intermediate', 'Medium', 2],
  ['C++ Programming', 40, 'Basic', 'Low', 2],
];

export default function EvidenceHub() {
  return (
    <div className="-m-4 min-h-[calc(100vh-6rem)] space-y-7 bg-[#eeedf7] p-4 sm:-m-6 sm:p-6 lg:-m-8 lg:p-8">
      <div className="grid grid-cols-1 xl:grid-cols-[1.25fr_1fr] gap-7">
        <Card className="rounded-[22px]">
          <div>
            <h2 className="text-2xl font-black tracking-[-0.02em] text-[#080a2f]">Connect External Sources</h2>
            <p className="mt-2 text-sm font-medium text-[#405082]">Link your accounts to automatically sync projects, posts and achievements.</p>
          </div>
          <div className="mt-7 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {sources.map((source) => <SourceCard key={source.name} source={source} />)}
            <UploadSourceCard />
          </div>
          <div className="mt-7 flex flex-col gap-3 border-t border-slate-200 pt-5 text-sm font-medium text-[#405082] sm:flex-row sm:items-center sm:justify-between">
            <span className="flex items-center gap-2"><ShieldCheck size={16} className="text-muted" />We only read public content and your uploaded files. You can disconnect anytime.</span>
            <button className="flex items-center gap-2 text-sm font-black text-primary">Manage Connections <Settings size={15} /></button>
          </div>
        </Card>

        <Card>
          <div className="flex items-start justify-between gap-4">
            <div>
              <h2 className="text-2xl font-black tracking-[-0.02em] text-[#080a2f]">AI Processing Pipeline</h2>
              <p className="mt-2 text-sm font-medium text-[#405082]">Our AI system reads, understands and extracts skills from your evidence.</p>
            </div>
            <button className="text-sm font-black text-primary">Learn more</button>
          </div>
          <div className="mt-6 space-y-4">
            {pipeline.map(([title, desc, status, time], index) => (
              <div key={title} className={`relative rounded-xl border p-4 ${index === 3 ? 'border-primary/30 bg-violetSoft/30' : 'border-slate-200 bg-white'}`}>
                <div className="grid grid-cols-[28px_1fr_auto] items-start gap-3">
                  <span className={`mt-1 grid h-5 w-5 place-items-center rounded-full ${index === 3 ? 'bg-violetSoft text-primary' : 'bg-emerald-50 text-emerald-600'}`}>
                    {index === 3 ? <Sparkles size={13} /> : <CheckCircle2 size={13} />}
                  </span>
                  <div>
                    <div className="flex items-center gap-3">
                      <Badge tone="gray">Step {index + 1}</Badge>
                      <h3 className="font-black text-ink">{title}</h3>
                    </div>
                    <p className="mt-2 text-sm font-medium text-[#405082]">{desc}</p>
                  </div>
                  <div className="text-right">
                    <div className={`text-sm font-black ${index === 3 ? 'text-primary' : 'text-emerald-600'}`}>{status}</div>
                    <div className="mt-2 text-xs font-semibold text-muted">{time}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-5 flex items-center gap-2 text-sm font-medium text-[#405082]">
            <Info size={15} className="text-muted" />
            Processing may take a few minutes depending on content volume.
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-[1.5fr_0.85fr] gap-7">
        <Card>
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h2 className="text-2xl font-black tracking-[-0.02em] text-[#080a2f]">All Evidence Items (28)</h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {['All', 'Projects', 'Assignments', 'Posts', 'Achievements', 'Certificates', 'Internships'].map((tab, index) => (
                  <button key={tab} className={`rounded-lg px-4 py-2 text-sm font-bold ${index === 0 ? 'bg-violetSoft text-primary' : 'bg-slate-100 text-[#405082]'}`}>{tab}</button>
                ))}
              </div>
            </div>
            <div className="flex gap-3">
              <label className="flex h-11 w-72 items-center gap-3 rounded-lg border border-slate-200 bg-white px-4 text-muted shadow-sm">
                <Search size={17} />
                <input className="w-full bg-transparent text-sm outline-none" placeholder="Search evidence..." />
              </label>
              <Button variant="outline" className="h-11 px-4 py-0 text-sm"><Filter size={16} />Filter</Button>
            </div>
          </div>
          <div className="mt-5 overflow-x-auto">
            <table className="w-full min-w-[960px] border-collapse text-left">
              <thead>
                <tr className="border-b border-slate-100 text-xs font-black text-muted">
                  <th className="pb-3">Evidence</th>
                  <th className="pb-3">Source</th>
                  <th className="pb-3">Type</th>
                  <th className="pb-3">Added</th>
                  <th className="pb-3">AI Status</th>
                  <th className="pb-3">Impact</th>
                  <th className="pb-3"></th>
                </tr>
              </thead>
              <tbody>
                {evidenceItems.map((item) => <EvidenceRow key={item[0]} item={item} />)}
              </tbody>
            </table>
          </div>
          <button className="mx-auto mt-5 flex items-center gap-2 text-sm font-black text-primary">Load more evidence <ChevronDown size={16} /></button>
        </Card>

        <Card>
          <div className="flex items-start justify-between">
            <div>
              <h2 className="text-2xl font-black tracking-[-0.02em] text-[#080a2f]">AI Extracted Skills (Preview)</h2>
              <p className="mt-2 text-sm font-medium text-[#405082]">Skills extracted from your evidence so far.</p>
            </div>
            <button className="text-sm font-black text-primary">View all skills</button>
          </div>
          <div className="mt-6 space-y-5">
            {extractedSkills.map(([skill, value, level, impact, evidence]) => (
              <div key={skill} className="grid grid-cols-[1fr_160px_60px_36px] items-center gap-4 text-sm">
                <div className="font-black text-ink">{skill}</div>
                <div>
                  <div className="mb-1 text-xs font-semibold text-[#405082]">{level} ({value}%)</div>
                  <ProgressBar value={value} className="h-2" />
                </div>
                <div className="text-center font-semibold text-ink">{impact}</div>
                <div className="text-center font-semibold text-ink">{evidence}</div>
              </div>
            ))}
          </div>
          <div className="mt-8 flex justify-center">
            <Button variant="outline" className="w-72 justify-center">View Full Skills Ability</Button>
          </div>
        </Card>
      </div>

      <Card>
        <div className="grid grid-cols-1 gap-4 xl:grid-cols-[1.8fr_repeat(4,1fr)]">
          <div className="flex items-center gap-4 rounded-xl bg-violetSoft/70 p-4">
            <span className="grid h-12 w-12 place-items-center rounded-full bg-white text-primary"><Sparkles size={24} /></span>
            <div>
              <h3 className="text-lg font-black text-ink">More evidence = More accurate profile</h3>
              <p className="mt-1 text-sm font-medium text-[#405082]">Keep adding quality evidence to improve your readiness and get better opportunities.</p>
            </div>
          </div>
          <BottomStat label="Total Evidence" value="28 Items" />
          <BottomStat label="Last Updated" value="30 May 2026" />
          <BottomStat label="Profile Impact" value="High ↗" green />
          <BottomStat label="Data Quality" value="Good ◎" green />
        </div>
      </Card>
    </div>
  );
}

function SourceCard({ source }) {
  const Icon = source.icon;
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Icon className="h-11 w-11 shrink-0" />
          <h3 className="text-lg font-black text-ink">{source.name}</h3>
        </div>
        <Badge tone="green">Connected</Badge>
      </div>
      <div className="mt-5 font-black text-ink">{source.handle}</div>
      <div className="mt-2 text-sm font-medium text-muted">Last synced: {source.synced}</div>
      <div className="mt-7 grid grid-cols-3 divide-x divide-slate-200">
        {source.stats.map(([label, value]) => (
          <div key={label} className="px-1 first:pl-0">
            <div className="text-xs font-semibold text-muted">{label}</div>
            <div className="mt-2 text-2xl font-black text-ink">{value}</div>
          </div>
        ))}
      </div>
      <Button variant="subtle" className="mt-7 w-full rounded-lg py-3"><RefreshCw size={16} />Sync Now</Button>
    </div>
  );
}

function UploadSourceCard() {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
      <span className="grid h-14 w-14 place-items-center rounded-full bg-violetSoft text-primary"><Upload size={26} /></span>
      <h3 className="mt-7 text-lg font-black text-ink">Upload Files</h3>
      <Badge className="mt-2">Manual upload</Badge>
      <p className="mt-7 min-h-14 text-sm font-medium leading-6 text-[#405082]">Upload assignments, reports, certificates, slides, etc.</p>
      <Button variant="subtle" className="mt-7 w-full rounded-lg py-3"><Upload size={16} />Upload New Files</Button>
    </div>
  );
}

function EvidenceRow({ item }) {
  const [title, desc, source, sourceDetail, type, added, status, impact] = item;
  const sourceIcon = source === 'LinkedIn' ? LinkedInSmallIcon : source === 'Upload' ? FileText : GitHubSmallIcon;
  const SourceIcon = sourceIcon;
  const typeTone = { Project: 'green', Achievement: 'orange', Post: 'blue', Document: 'purple' }[type] || 'gray';
  return (
    <tr className="border-b border-slate-100 last:border-0">
      <td className="py-4 pr-5">
        <div className="flex items-start gap-3">
          <SourceIcon size={25} className={source === 'Upload' ? 'text-rose-500' : source === 'LinkedIn' ? 'text-blue-600' : 'text-ink'} />
          <div>
            <div className="font-black text-ink">{title}</div>
            <p className="mt-1 max-w-[360px] text-xs font-medium leading-5 text-[#405082]">{desc}</p>
          </div>
        </div>
      </td>
      <td className="py-4 pr-5">
        <div className="font-black text-ink">{source}</div>
        <div className="mt-1 text-xs font-medium text-muted">{sourceDetail}</div>
      </td>
      <td className="py-4 pr-5"><Badge tone={typeTone}>{type}</Badge></td>
      <td className="whitespace-pre-line py-4 pr-5 text-sm font-medium text-[#405082]">{added}</td>
      <td className="py-4 pr-5">
        <span className={`flex items-center gap-2 text-sm font-black ${status === 'Analyzed' ? 'text-emerald-600' : 'text-primary'}`}>
          {status === 'Analyzed' ? <CheckCircle2 size={15} /> : <Clock size={15} />}
          {status}
        </span>
      </td>
      <td className="py-4 pr-5">
        <div className="text-sm font-bold text-ink">{impact}</div>
        <ProgressBar value={impact === 'High' ? 78 : 55} tone={impact === 'High' ? 'green' : 'orange'} className="mt-2 h-1.5 w-20" />
      </td>
      <td className="py-4"><MoreHorizontal size={18} className="text-muted" /></td>
    </tr>
  );
}

function GitHubIcon({ className = '' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        fill="#0b102f"
        d="M12 1.8A10.2 10.2 0 0 0 8.78 21.68c.51.09.7-.22.7-.49v-1.74c-2.85.62-3.45-1.22-3.45-1.22-.47-1.18-1.14-1.5-1.14-1.5-.93-.64.07-.62.07-.62 1.03.07 1.57 1.06 1.57 1.06.91 1.56 2.39 1.11 2.98.85.09-.66.36-1.11.65-1.36-2.28-.26-4.67-1.14-4.67-5.07 0-1.12.4-2.03 1.05-2.75-.11-.26-.46-1.31.1-2.71 0 0 .86-.28 2.8 1.05A9.7 9.7 0 0 1 12 6.84c.87 0 1.73.12 2.55.34 1.94-1.33 2.79-1.05 2.79-1.05.56 1.4.21 2.45.1 2.71.66.72 1.05 1.63 1.05 2.75 0 3.94-2.4 4.81-4.68 5.06.37.32.69.94.69 1.9v2.64c0 .27.19.59.71.49A10.2 10.2 0 0 0 12 1.8Z"
      />
    </svg>
  );
}

function LinkedInIcon({ className = '' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <rect x="2.5" y="2.5" width="19" height="19" rx="2.5" fill="#0A66C2" />
      <path fill="#fff" d="M7.18 9.62h2.54v7.84H7.18V9.62Zm1.27-3.9a1.47 1.47 0 1 1 0 2.94 1.47 1.47 0 0 1 0-2.94Zm3.02 3.9h2.43v1.07h.03c.34-.64 1.17-1.32 2.4-1.32 2.57 0 3.05 1.69 3.05 3.9v4.19h-2.54v-3.72c0-.89-.02-2.03-1.24-2.03-1.24 0-1.43.97-1.43 1.97v3.78h-2.54V9.62Z" />
    </svg>
  );
}

function GitHubSmallIcon(props) {
  return <GitHubIcon className={props.className ? `h-6 w-6 ${props.className}` : 'h-6 w-6'} />;
}

function LinkedInSmallIcon(props) {
  return <LinkedInIcon className="h-6 w-6" />;
}

function BottomStat({ label, value, green = false }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="text-xs font-semibold text-muted">{label}</div>
      <div className={`mt-3 text-lg font-black ${green ? 'text-emerald-600' : 'text-ink'}`}>{value}</div>
    </div>
  );
}
