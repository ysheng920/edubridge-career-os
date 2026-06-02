import logoImg from './logo.jpg';

export default function Logo({ compact = false }) {
  return (
    <div className="flex items-center gap-3">
      {compact ? (
        // 紧凑模式：裁剪只保留最左侧的图形 Icon，微调大到 h-12 (48px)
        <img
          src={logoImg}
          alt="EduBridge Icon"
          className="h-12 w-12 rounded-xl object-cover object-left ring-1 ring-slate-100 shadow-sm shrink-0"
        />
      ) : (
        // 完整模式：横向完整展示 Logo，调大到 h-14 (56px)
        <img
          src={logoImg}
          alt="EduBridge Career OS Logo"
          className="h-14 w-auto object-contain shrink-0"
        />
      )}
    </div>
  );
}
