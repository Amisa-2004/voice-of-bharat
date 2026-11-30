import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X, Globe, Mic } from 'lucide-react';
import { useApp } from '../../context/AppContext.jsx';
import { LANGUAGES } from '../../data/languages';

const LINKS = [
  { to: '/', label: 'Home', end: true },
  { to: '/dashboard', label: 'Dashboard' },
  { to: '/report', label: 'Report Issue' },
  { to: '/track', label: 'Track' },
  { to: '/community', label: 'Community' },
  { to: '/admin', label: 'Admin' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { language, setLanguage } = useApp();

  const linkClass = ({ isActive }) =>
    `rounded-lg px-3 py-2 text-sm font-medium transition ${isActive ? 'bg-white/15 text-saffron' : 'text-slate-200 hover:bg-white/10 hover:text-white'}`;

  return (
    <header className="sticky top-0 z-40 bg-navy-900/95 backdrop-blur">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-2 focus:top-2 focus:rounded focus:bg-white focus:px-3 focus:py-1">Skip to content</a>
      <nav className="section flex h-16 items-center justify-between" aria-label="Main navigation">
        <Link to="/" className="flex items-center gap-2" onClick={() => setOpen(false)}>
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-saffron text-navy-900"><Mic size={20} aria-hidden="true" /></span>
          <span className="font-display text-lg font-bold text-white">Voice of <span className="text-saffron">Bharat</span></span>
        </Link>

        <div className="hidden items-center gap-1 lg:flex">
          {LINKS.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.end} className={linkClass}>{l.label}</NavLink>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <label className="flex items-center gap-1.5 rounded-lg border border-white/20 px-2 py-1.5 text-slate-200">
            <Globe size={16} aria-hidden="true" />
            <span className="sr-only">Select language</span>
            <select value={language} onChange={(e) => setLanguage(e.target.value)} className="bg-transparent text-sm focus:outline-none">
              {LANGUAGES.map((l) => (
                <option key={l.code} value={l.name} className="text-slate-900">{l.native}</option>
              ))}
            </select>
          </label>
          <button className="rounded-lg p-2 text-white hover:bg-white/10 lg:hidden" onClick={() => setOpen((o) => !o)} aria-label="Toggle menu" aria-expanded={open}>
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="border-t border-white/10 px-4 pb-4 lg:hidden">
          <div className="mt-2 flex flex-col gap-1">
            {LINKS.map((l) => (
              <NavLink key={l.to} to={l.to} end={l.end} className={linkClass} onClick={() => setOpen(false)}>{l.label}</NavLink>
            ))}
          </div>
        </div>
      )}
      <div className="tricolor h-0.5" />
    </header>
  );
}
