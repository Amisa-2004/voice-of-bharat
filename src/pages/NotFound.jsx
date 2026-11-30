import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="section py-24 text-center">
      <p className="font-display text-7xl font-extrabold text-saffron">404</p>
      <h1 className="mt-4 text-2xl font-bold">Page not found</h1>
      <p className="mt-2 text-slate-600">The page you are looking for does not exist.</p>
      <Link to="/" className="btn-primary mt-6">Back to home</Link>
    </div>
  );
}
