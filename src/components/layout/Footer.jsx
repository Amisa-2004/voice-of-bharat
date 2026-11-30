import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="mt-16 bg-navy-900 text-slate-300">
      <div className="tricolor h-1" />
      <div className="section flex flex-col gap-6 py-10 md:flex-row md:justify-between">
        <div className="max-w-sm">
          <p className="font-display text-lg font-bold text-white">Voice of <span className="text-saffron">Bharat</span></p>
          <p className="mt-2 text-sm">Every voice matters. Every problem deserves attention. An AI Parliament of Citizens.</p>
        </div>
        <div className="flex gap-10 text-sm">
          <div className="flex flex-col gap-2">
            <Link to="/report" className="hover:text-saffron">Report Issue</Link>
            <Link to="/track" className="hover:text-saffron">Track Complaint</Link>
            <Link to="/community" className="hover:text-saffron">Community</Link>
          </div>
          <div className="flex flex-col gap-2">
            <Link to="/dashboard" className="hover:text-saffron">Dashboard</Link>
            <Link to="/admin" className="hover:text-saffron">Admin</Link>
          </div>
        </div>
      </div>
      <p className="border-t border-white/10 py-4 text-center text-xs text-slate-400">Hackathon prototype - demo data stored in your browser only.</p>
    </footer>
  );
}
