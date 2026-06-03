import Badge from '../Badge.jsx';

const toneMap = {
  Draft: 'gray',
  Published: 'purple',
  Active: 'green',
  Closed: 'orange',
  Archived: 'red',
  Applied: 'blue',
  Invited: 'purple',
  Shortlisted: 'purple',
  Interview: 'orange',
  Hired: 'green',
};

export default function StatusBadge({ status, className = '' }) {
  return (
    <Badge tone={toneMap[status] || 'gray'} className={className}>
      {status}
    </Badge>
  );
}
