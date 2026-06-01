export default function Avatar({ src, name = 'User', size = 'md', className = '' }) {
  const sizes = {
    sm: 'h-9 w-9 text-sm',
    md: 'h-12 w-12 text-base',
    lg: 'h-20 w-20 text-xl',
    xl: 'h-24 w-24 text-2xl',
  };
  const initials = name.split(' ').map((part) => part[0]).join('').slice(0, 2);

  return src ? (
    <img src={src} alt={name} className={`${sizes[size]} rounded-full object-cover ring-4 ring-white ${className}`} />
  ) : (
    <div className={`${sizes[size]} grid place-items-center rounded-full bg-primary text-white ring-4 ring-white ${className}`}>{initials}</div>
  );
}
