export default function Card({ children, className = '', padded = true }) {
  return <section className={`thin-card rounded-xl ${padded ? 'p-6' : ''} ${className}`}>{children}</section>;
}
