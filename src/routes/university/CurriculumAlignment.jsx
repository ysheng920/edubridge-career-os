import { AlertTriangle, ArrowRight, ChevronDown, Info, Search, ShieldCheck, Target, TimerReset } from 'lucide-react';
import Badge from '../../components/Badge.jsx';
import Button from '../../components/Button.jsx';
import Card from '../../components/Card.jsx';
import DataTable from '../../components/DataTable.jsx';
import ProgressBar from '../../components/ProgressBar.jsx';
import StatCard from '../../components/StatCard.jsx';
import { courses, recommendations, skillGaps } from '../../data/mockUniversity.js';

export default function CurriculumAlignment() {
  return (
    <div className="space-y-7">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="lg:hidden">
          <h1 className="text-4xl font-black text-ink">Curriculum vs Market Alignment</h1>
          <p className="mt-2 text-lg text-muted">Compare your current program with market demand and get clear update recommendations.</p>
        </div>
        <div className="flex flex-wrap sm:flex-nowrap gap-3 shrink-0 lg:ml-auto">
          <SelectBox label="Programme" value="Bachelor of Computer Science" />
          <SelectBox label="Data Source" value="Jobs & Industry Data" />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard icon={<AlertTriangle size={30} />} label="Misaligned Skills" value="15" helper="High priority gaps" tone="red" />
        <StatCard icon={<TimerReset size={30} />} label="Partially Aligned" value="23" helper="Need improvement" tone="orange" />
        <StatCard icon={<ShieldCheck size={30} />} label="Well Aligned" value="31" helper="Good coverage" tone="green" />
        <StatCard icon={<Target size={30} />} label="Overall Alignment Score" value="62%" helper="Moderate" tone="primary" progress={62} />
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <div className="flex flex-wrap gap-2.5">
          {[
            ['View By', 'Course'],
            ['Year', 'All Years'],
            ['Alignment', 'All'],
            ['Category', 'All'],
            ['Sort By', 'Priority (High)'],
          ].map(([label, value]) => <SelectBox key={label} label={label} value={value} compact />)}
        </div>
        <label className="flex-1 min-w-[280px] md:max-w-xs md:ml-auto flex h-12 items-center gap-3 rounded-lg border border-slate-200 bg-white px-4 text-muted shadow-sm"><Search size={18} /><input className="w-full outline-none text-ink" placeholder="Search course or skill..." /></label>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-[1fr_560px] gap-7">
        <Card className="overflow-hidden">
          <h2 className="mb-5 flex items-center gap-2 text-2xl font-black">Course Alignment Comparison <Info size={16} className="text-muted" /></h2>
          <div className="overflow-x-auto">
            <DataTable
              columns={['Course (Your Curriculum)', 'Market Demand', 'Alignment', 'Gap / Missing Skills', 'Action']}
              rows={courses}
              renderRow={(row) => (
                <tr key={row.code} className="border-b border-slate-100 last:border-b-0">
                  <td className="px-5 py-4"><div className="font-black">{row.course}</div><div className="text-sm text-muted">{row.code} • {row.year}</div></td>
                  <td className="px-5 py-4"><Badge tone={row.demand === 'Very High' ? 'red' : row.demand === 'High' ? 'orange' : 'gray'}>{row.demand}</Badge></td>
                  <td className="px-5 py-4"><div className="font-black">{row.alignment}%</div><ProgressBar value={row.alignment} tone={row.tone} className="mt-2 w-28" /></td>
                  <td className="px-5 py-4 text-sm leading-6 text-ink/80 min-w-[240px] break-words whitespace-normal">{row.gaps}</td>
                  <td className="px-5 py-4"><Button variant="outline" className="px-4 py-2">View</Button></td>
                </tr>
              )}
            />
          </div>
          <div className="mt-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-muted"><span>Showing 1 to 7 of 21 courses</span><div className="flex gap-2"><Button variant="subtle" className="px-3 py-2">1</Button><Button variant="outline" className="px-3 py-2">2</Button><Button variant="outline" className="px-3 py-2">3</Button></div></div>
        </Card>

        <div className="space-y-7">
          <Card>
            <h2 className="flex items-center justify-between text-2xl font-black">Top Skills Gaps <span className="text-sm text-primary cursor-pointer hover:underline">View all (15)</span></h2>
            <div className="mt-5 space-y-4">
              {skillGaps.map(([name, value]) => (
                <div key={name} className="grid grid-cols-[1fr_46px] sm:grid-cols-[1fr_220px_46px] items-center gap-4">
                  <div className="font-black text-sm sm:text-base">{name}</div>
                  <ProgressBar value={value} tone="red" className="hidden sm:block w-full" />
                  <div className="text-right font-black">{value}%</div>
                </div>
              ))}
            </div>
          </Card>
          <Card>
            <h2 className="mb-5 flex items-center gap-2 text-2xl font-black">Recommended Updates <Info size={16} className="text-muted" /></h2>
            <div className="space-y-3">
              {recommendations.map(([text, priority], index) => (
                <div key={text} className="grid grid-cols-[34px_1fr_80px] items-center gap-4">
                  <div className={`grid h-7 w-7 place-items-center rounded-md text-sm font-black ${index < 3 ? 'bg-violetSoft text-primary' : 'bg-emerald-100 text-emerald-700'}`}>{index + 1}</div>
                  <div className="font-bold text-xs sm:text-sm">{text}</div>
                  <Badge tone={priority === 'High' ? 'red' : 'orange'} className="justify-center">{priority}</Badge>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>

      <Card className="bg-gradient-to-r from-violetSoft to-white">
        <div className="flex flex-col md:flex-row items-start md:items-center gap-5">
          <div className="grid h-14 w-14 shrink-0 place-items-center rounded-xl bg-white text-primary shadow-sm"><Target size={32} /></div>
          <div className="flex-1"><h2 className="text-2xl font-black">AI Recommendation</h2><p className="mt-1 text-base sm:text-lg text-ink leading-relaxed">Based on market trends and job postings, focus on cloud, DevOps, and real-world projects to improve graduate employability.</p></div>
          <Button className="w-full md:w-auto text-xs sm:text-sm flex items-center justify-center gap-1.5 py-3">View Detailed Recommendations <ArrowRight size={18} /></Button>
        </div>
      </Card>
    </div>
  );
}

function SelectBox({ label, value, compact = false }) {
  return (
    <div className={`flex items-center justify-between rounded-lg border border-slate-200 bg-white shadow-sm ${compact ? 'h-12 min-w-36 px-4' : 'h-16 w-72 px-5'}`}>
      <div><div className="text-xs font-bold text-muted">{label}</div><div className="mt-1 text-sm font-black">{value}</div></div><ChevronDown size={17} />
    </div>
  );
}
