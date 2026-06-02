import { useState, Fragment } from 'react';
import {
  Check,
  CheckSquare,
  BarChart2,
  Database,
  Cloud,
  GitBranch,
  Server,
  Cpu,
  FileText,
  Sparkles,
  ArrowRight,
  ArrowDown,
  Calendar,
  ChevronDown,
  ChevronUp,
  Download,
} from 'lucide-react';
import Card from '../../components/Card.jsx';
import Badge from '../../components/Badge.jsx';
import Button from '../../components/Button.jsx';
import ProgressBar from '../../components/ProgressBar.jsx';
import { skillGapsData, plan306090 } from '../../data/mockStudent.js';

// 图标组件映射
const icons = {
  CheckSquare,
  BarChart2,
  Database,
  Cloud,
  GitBranch,
  Server,
  Cpu,
  FileText,
};

// 预定义各类型图标的背景和文字样式
const getIconStyle = (iconName) => {
  switch (iconName) {
    case 'CheckSquare':
      return { bg: 'bg-violetSoft border-primary/10', text: 'text-primary' };
    case 'BarChart2':
      return { bg: 'bg-orange-50 border-orange-100', text: 'text-orange-600' };
    case 'Database':
      return { bg: 'bg-emerald-50 border-emerald-100', text: 'text-emerald-600' };
    case 'Cloud':
      return { bg: 'bg-sky-50 border-sky-100', text: 'text-sky-600' };
    case 'GitBranch':
      return { bg: 'bg-rose-50 border-rose-100', text: 'text-rose-600' };
    case 'Server':
      return { bg: 'bg-slate-100 border-slate-200', text: 'text-slate-600' };
    case 'Cpu':
      return { bg: 'bg-violetSoft border-primary/20', text: 'text-primary' };
    case 'FileText':
      return { bg: 'bg-indigo-50 border-indigo-100', text: 'text-indigo-600' };
    default:
      return { bg: 'bg-slate-50 border-slate-100', text: 'text-slate-500' };
  }
};

export default function SkillGapsPlan() {
  const [isExpanded, setIsExpanded] = useState(false);

  // 根据折叠状态截取显示的数据
  const visibleGaps = isExpanded ? skillGapsData : skillGapsData.slice(0, 3);

  return (
    <div className="space-y-7">
      {/* 顶部标题栏 */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="lg:hidden">
          <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-ink">Skill Gaps & Improvement Plan</h1>
          <p className="mt-2 text-sm sm:text-lg text-muted">AI-powered analysis of your skill gaps and a personalized plan to reach your career goals.</p>
        </div>
        <Button variant="outline" className="flex items-center gap-2 lg:ml-auto self-start sm:self-center px-5 py-2.5 text-sm font-black transition-all hover:bg-slate-50 shrink-0">
          <Download size={16} />
          Export Plan
        </Button>
      </div>

      {/* 综合就绪度 Banner 卡片 */}
      <Card className="bg-white">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-start gap-4">
            <div className="grid h-12 w-12 place-items-center rounded-xl bg-violetSoft text-primary shadow-sm shrink-0">
              <Sparkles size={24} />
            </div>
            <div>
              <div className="flex items-center gap-3">
                <span className="text-xl sm:text-2xl font-black text-ink">Overall Readiness: <span className="text-primary">72%</span></span>
                <Badge tone="green" className="text-xs">Growing ↗</Badge>
              </div>
              <p className="mt-1 text-xs sm:text-sm font-bold text-muted">You're on a strong path towards AI Application Developer.</p>
            </div>
          </div>

          {/* 右侧就绪状态水平指示器 */}
          <div className="relative flex w-full items-center justify-between lg:max-w-[460px] px-2 py-4">
            {/* 背景虚/实连线 */}
            <div className="absolute left-2 right-2 top-[26px] h-0.5 bg-slate-200" />
            {/* 绿色实线 - 表示 Fundamentals 到 Full Stack 已经走通 */}
            <div className="absolute left-2 top-[26px] h-0.5 w-[33%] bg-emerald-500" />
            {/* 紫色渐变线 - 表示从 Full Stack 指向当前 AI Transition 的成长历程 */}
            <div className="absolute left-[33%] top-[26px] h-0.5 w-[33%] bg-primary" />

            {/* 节点 1 */}
            <div className="relative z-10 flex flex-col items-center">
              <div className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-500 text-white shadow-sm shadow-emerald-200">
                <Check size={13} className="stroke-[3.5]" />
              </div>
              <span className="mt-2 text-[10px] sm:text-xs font-bold text-ink text-center">Fundamentals</span>
            </div>

            {/* 节点 2 */}
            <div className="relative z-10 flex flex-col items-center">
              <div className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-500 text-white shadow-sm shadow-emerald-200">
                <Check size={13} className="stroke-[3.5]" />
              </div>
              <span className="mt-2 text-[10px] sm:text-xs font-bold text-ink text-center">Full Stack</span>
            </div>

            {/* 节点 3 (Current) */}
            <div className="relative z-10 flex flex-col items-center">
              <div className="flex h-6 w-6 items-center justify-center rounded-full border-2 border-primary bg-white shadow-sm">
                <span className="h-2 w-2 rounded-full bg-primary" />
              </div>
              <span className="mt-2 text-[10px] sm:text-xs font-black text-primary text-center">AI Transition</span>
              <span className="text-[9px] font-bold text-primary text-center leading-none">(Current)</span>
            </div>

            {/* 节点 4 (Next) */}
            <div className="relative z-10 flex flex-col items-center">
              <div className="flex h-6 w-6 items-center justify-center rounded-full bg-slate-200 text-slate-400">
                <span className="h-1.5 w-1.5 rounded-full bg-slate-400" />
              </div>
              <span className="mt-2 text-[10px] sm:text-xs font-bold text-muted text-center">AI Engineer</span>
              <span className="text-[9px] font-bold text-muted text-center leading-none">(Next)</span>
            </div>
          </div>
        </div>
      </Card>

      {/* Top Skill Gaps 卡片 */}
      <Card className="bg-white">
        <div>
          <h2 className="text-xl font-black text-ink">Top Skill Gaps to Address</h2>
          <p className="mt-1 text-sm text-muted">Focus on these areas to unlock your next career level.</p>
        </div>

        {/* 技能缺口对比表格 */}
        <div className="mt-6 overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="border-b border-slate-100 text-xs font-bold uppercase tracking-wider text-muted">
                <th className="pb-3 pr-4 font-black">Gap</th>
                <th className="pb-3 px-4 font-black">Why It Matters</th>
                <th className="pb-3 px-4 font-black">Current Level</th>
                <th className="pb-3 px-4 font-black">Target Level</th>
                <th className="pb-3 pl-4 font-black text-right">Priority</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100/60">
              {visibleGaps.map((item, index) => {
                const IconComponent = icons[item.icon] || CheckSquare;
                const { bg, text } = getIconStyle(item.icon);

                return (
                  <tr key={index} className="transition-all hover:bg-slate-50/50">
                    {/* Gap 标题与标识 */}
                    <td className="py-5 pr-4 align-middle">
                      <div className="flex items-center gap-3.5">
                        <div className={`grid h-10 w-10 shrink-0 place-items-center rounded-lg border ${bg} ${text}`}>
                          <IconComponent size={20} />
                        </div>
                        <div>
                          <div className="font-black text-ink leading-tight">{item.gap}</div>
                          <Badge tone={item.impactTone} className="mt-1.5 text-[10px] py-0.5">
                            {item.impact}
                          </Badge>
                        </div>
                      </div>
                    </td>

                    {/* Why It Matters */}
                    <td className="py-5 px-4 text-sm leading-6 text-ink/75 max-w-[320px] align-middle min-w-[240px] break-words whitespace-normal">
                      {item.whyItMatters}
                    </td>

                    {/* Current Level */}
                    <td className="py-5 px-4 align-middle min-w-[140px]">
                      <div className="text-xs font-bold text-ink/80">{item.currentLevel}</div>
                      <div className="mt-1.5 flex items-center gap-2">
                        <span className="text-sm font-black text-primary w-9 shrink-0">{item.currentScore}%</span>
                        <ProgressBar value={item.currentScore} tone="blue" className="w-24 shrink-0" />
                      </div>
                    </td>

                    {/* Target Level */}
                    <td className="py-5 px-4 align-middle min-w-[140px]">
                      <div className="text-xs font-bold text-ink/80">{item.targetLevel}</div>
                      <div className="mt-1.5 flex items-center gap-2">
                        <span className="text-sm font-black text-emerald-600 w-9 shrink-0">{item.targetScore}%</span>
                        <ProgressBar value={item.targetScore} tone="green" className="w-24 shrink-0" />
                      </div>
                    </td>

                    {/* Priority */}
                    <td className="py-5 pl-4 text-right align-middle">
                      <Badge tone={item.priorityTone} className="px-3.5 py-1 text-xs">
                        {item.priority}
                      </Badge>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* 展开/收起按钮 */}
        <div className="mt-5 flex justify-center border-t border-slate-100/80 pt-4">
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="flex items-center gap-1.5 text-sm font-black text-primary transition hover:text-primary/80 focus:outline-none"
          >
            {isExpanded ? (
              <>
                Show less <ChevronUp size={16} />
              </>
            ) : (
              <>
                View all skill gaps ({skillGapsData.length}) <ChevronDown size={16} />
              </>
            )}
          </button>
        </div>
      </Card>

      {/* 30/60/90天 提升计划卡片 */}
      <Card className="bg-white">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-xl font-black text-ink">Your 30/60/90 Day Improvement Plan</h2>
            <p className="mt-1 text-sm text-muted">A step-by-step plan to bridge your skill gaps and reach your goal.</p>
          </div>
          <Button variant="outline" className="flex items-center gap-2 self-start px-4 py-2 text-xs font-black transition hover:bg-slate-50 sm:self-center">
            <Download size={14} />
            Download Plan
          </Button>
        </div>

        {/* 30/60/90 三栏流式布局 */}
        <div className="mt-8 flex flex-col lg:flex-row items-stretch lg:items-center gap-5">
          {plan306090.map((plan, index) => (
            <Fragment key={index}>
              {/* 计划卡片 */}
              <div className="flex flex-1 flex-col rounded-xl border border-slate-200/80 bg-white p-5 shadow-sm transition hover:shadow-md">
                {/* 头部标题区 */}
                <div className="flex items-center gap-3">
                  <div className={`grid h-9 w-9 place-items-center rounded-lg border ${plan.bgClass} ${plan.iconColor}`}>
                    <Calendar size={18} />
                  </div>
                  <div>
                    <h3 className={`text-lg font-black text-ink`}>{plan.phase}</h3>
                    <p className="text-[11px] font-bold text-muted uppercase tracking-wider">{plan.subtitle}</p>
                  </div>
                </div>

                {/* 计划任务列表 */}
                <ul className="mt-5 flex-1 space-y-3.5">
                  {plan.items.map((item, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-xs leading-5 text-ink/80">
                      <div className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-emerald-600`}>
                        <Check size={11} className="stroke-[3.5]" />
                      </div>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                {/* 底部里程碑指示 */}
                <div className={`mt-6 rounded-lg border text-center py-2 text-xs font-black tracking-wide ${plan.milestoneBg}`}>
                  {plan.milestone}
                </div>
              </div>

              {/* 箭头连接器 (除了最后一项) */}
              {index < plan306090.length - 1 && (
                <div className="flex lg:grid place-items-center justify-center text-slate-300 shrink-0">
                  <ArrowRight className="hidden lg:block" size={20} />
                  <ArrowDown className="block lg:hidden my-2" size={20} />
                </div>
              )}
            </Fragment>
          ))}
        </div>
      </Card>
    </div>
  );
}
