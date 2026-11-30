import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { Search, SearchX, MapPin } from 'lucide-react';
import PageHeader from '../components/ui/PageHeader.jsx';
import Timeline from '../components/complaint/Timeline.jsx';
import AIAnalysisCard from '../components/complaint/AIAnalysisCard.jsx';
import { StatusBadge } from '../components/ui/Badges.jsx';
import CategoryIcon from '../components/ui/CategoryIcon.jsx';
import { useApp } from '../context/AppContext.jsx';
import { formatDate } from '../utils/format';

export default function TrackComplaint() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { complaints } = useApp();
  const [query, setQuery] = useState(id || '');

  const complaint = id ? complaints.find((c) => c.id.toLowerCase() === id.toLowerCase()) : null;
  const mine = complaints.filter((c) => c.mine);
  const samples = complaints.filter((c) => !c.mine).slice(0, 3);

  const search = (e) => {
    e.preventDefault();
    if (query.trim()) navigate(`/track/${query.trim().toUpperCase()}`);
  };

  return (
    <>
      <PageHeader eyebrow="Track complaint" title="Where is my complaint?" subtitle="Enter your unique complaint ID to see its live status timeline." />
      <div className="section py-8">
        <form onSubmit={search} className="mx-auto flex max-w-xl gap-2">
          <input className="input" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="e.g. VOB-2026-2202" aria-label="Complaint ID" />
          <button className="btn-primary"><Search size={18} /> Track</button>
        </form>

        {!id && (
          <div className="mx-auto mt-8 grid max-w-3xl gap-6 md:grid-cols-2">
            <div>
              <h2 className="mb-3 text-lg font-bold">Your complaints</h2>
              {mine.length ? mine.map((c) => (
                <Link key={c.id} to={`/track/${c.id}`} className="card mb-2 block p-3 hover:shadow-lg"><p className="font-semibold text-navy-900">{c.title}</p><p className="text-xs text-slate-500">{c.id}</p></Link>
              )) : <p className="text-sm text-slate-500">None yet. <Link to="/report" className="font-semibold text-saffron-600">Report an issue</Link>.</p>}
            </div>
            <div>
              <h2 className="mb-3 text-lg font-bold">Try a demo ID</h2>
              {samples.map((c) => (
                <Link key={c.id} to={`/track/${c.id}`} className="card mb-2 block p-3 hover:shadow-lg"><p className="font-semibold text-navy-900">{c.id}</p><p className="text-xs text-slate-500">{c.title}</p></Link>
              ))}
            </div>
          </div>
        )}

        {id && !complaint && (
          <div className="card mx-auto mt-8 max-w-xl p-8 text-center">
            <SearchX className="mx-auto text-slate-400" size={44} />
            <h2 className="mt-3 text-xl font-bold">No complaint found</h2>
            <p className="mt-1 text-slate-600">We could not find ID <strong>{id}</strong>. Please check and try again.</p>
          </div>
        )}

        {complaint && (
          <div className="mt-8 grid gap-6 lg:grid-cols-5">
            <div className="space-y-6 lg:col-span-3">
              <div className="card p-6">
                <div className="flex items-start gap-4">
                  <CategoryIcon category={complaint.category} box="h-12 w-12" />
                  <div className="flex-1">
                    <p className="text-xs font-semibold text-slate-400">{complaint.id}</p>
                    <h2 className="text-xl font-bold">{complaint.title}</h2>
                    <div className="mt-2 flex flex-wrap items-center gap-3 text-xs text-slate-500">
                      <StatusBadge status={complaint.status} />
                      <span className="flex items-center gap-1"><MapPin size={12} />{complaint.district}, {complaint.state}</span>
                      <span>{formatDate(complaint.createdAt)}</span>
                    </div>
                  </div>
                </div>
                <p className="mt-4 rounded-xl bg-slate-50 p-4 text-slate-700" lang="und">{complaint.text}</p>
                <p className="mt-1 text-xs text-slate-400">Original ({complaint.language})</p>
              </div>
              <div className="card p-6">
                <h2 className="mb-5 text-lg font-bold">Status timeline</h2>
                <Timeline timeline={complaint.timeline} />
              </div>
            </div>
            <div className="lg:col-span-2">
              <AIAnalysisCard analysis={{ ...complaint, keywords: [] }} />
            </div>
          </div>
        )}
      </div>
    </>
  );
}
