const tones = {
  purple: 'bg-violetSoft text-primary',
  green: 'bg-emerald-50 text-emerald-700',
  orange: 'bg-orange-50 text-orange-600',
  red: 'bg-rose-50 text-rose-600',
  blue: 'bg-blue-50 text-blue-700',
  gray: 'bg-slate-100 text-slate-600',
};

export default function Badge({ children, tone = 'purple', className = '' }) {
  const hasCustomSize = className.includes('text-');
  const hasCustomPadding = className.includes('px-') || className.includes('py-') || className.includes('p-');
  const defaultSizeClass = hasCustomSize ? '' : 'text-xs';
  const defaultPaddingClass = hasCustomPadding ? '' : 'px-2.5 py-1';

  return (
    <span className={`inline-flex items-center rounded-md font-bold ${defaultPaddingClass} ${defaultSizeClass} ${tones[tone]} ${className}`}>
      {children}
    </span>
  );
}
