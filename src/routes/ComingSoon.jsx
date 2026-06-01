import Card from '../components/Card.jsx';
import Button from '../components/Button.jsx';
import { Link } from 'react-router-dom';

export default function ComingSoon({ area = 'EduBridge' }) {
  return (
    <Card className="mx-auto mt-20 max-w-xl text-center">
      <div className="text-sm font-bold uppercase tracking-wide text-primary">{area}</div>
      <h1 className="mt-3 text-4xl font-black text-ink">Coming Soon</h1>
      <p className="mt-3 text-muted">This route is wired into the prototype so another teammate can extend it without changing the shell.</p>
      <Button as={Link} className="mt-6" onClick={() => history.back()}>Go Back</Button>
    </Card>
  );
}
