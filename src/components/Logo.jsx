import logoImg from './logo.jpg';

export default function Logo({ compact = false }) {
  return (
    <div className="flex items-center gap-3">
      {compact ? (
        // 紧凑模式：裁剪只保留最左侧的图形 Icon
        <img
          src={logoImg}
          alt="EduBridge Icon"
          className="h-11 w-11 rounded-xl object-cover object-left ring-1 ring-slate-100 shadow-sm shrink-0"
        />
      ) : (
        // 完整模式：直接展示整张带有文字的横向 Logo 图片，不再渲染重复的右侧文字
        <img
          src={logoImg}
          alt="EduBridge Career OS Logo"
          className="h-11 w-auto object-contain shrink-0"
        />
      )}
    </div>
  );
}
