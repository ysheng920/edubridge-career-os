export default function Button({ children, variant = 'primary', className = '', ...props }) {
  const variants = {
    primary: 'purple-gradient text-white shadow-lg shadow-primary/20 hover:-translate-y-0.5',
    outline: 'border border-primary/35 bg-white text-primary hover:bg-violetSoft',
    ghost: 'text-primary hover:bg-violetSoft',
    subtle: 'bg-violetSoft text-primary hover:bg-primary/10',
    danger: 'bg-rose-50 text-rose-600 border border-rose-100',
  };

  return (
    <button
      className={`focus-ring inline-flex items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-bold transition ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
