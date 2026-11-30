import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FileText, Clock, CheckCircle2, AlertTriangle, Sparkles, Loader2, RotateCcw } from 'lucide-react';
import PageHeader from '../components/ui/PageHeader.jsx';
import StatCard from '../components/ui/StatCard.jsx';
import HBarChart from '../components/charts/HBarChart.jsx';
import DonutChart from '../components/charts/DonutChart.jsx';
import TrendBars from '../components/charts/TrendBars.jsx';
import HeatTopics from '../components/community/HeatTopics.jsx';
import CategoryIcon from '../components/ui/CategoryIcon.jsx';
import { UrgencyBadge } from '../components/ui/Badges.jsx';
import { useApp } from '../context/AppContext.jsx';
import { generatePolicyBrief } from '../services/aiService';
import { CATEGORIES, STATUSES, URGENCIES } from '../data/categories';
import { LANGUAGES } from '../data/languages';
import { countBy } from '../utils/format';

export default function Admin() {
  const { complaints, updateStatus, resetDemo } = useApp();
  const [fStatus, setFStatus] = useState('All');
  const [fCat, setFCat] = useState('All');
  const [brief, setBrief] = useState('');
  const [loading, setLoading] = useState(false);

  const total = complaints.length;
  const pending = complaints.filter((c) => c.status !== 'Resolved').length;
  const resolved = total - pending;
  const high = complaints.filter((c) => c.urgency === 'High' && c.status !== 'Resolved').length;

  const days = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() - (6 - i));
    const next = new Date(d); next.setDate(d.getDate() + 1);
    return { label: d.toLocaleDateString('en-IN', { weekday: 'short' }), value: complaints.filter((c) => { const t = new Date(c.createdAt); return t >= d && t < next; }).length };
  });

  const urgencyColors = { High: '#ef4444', Medium: '#FF9933', Low: '#138808' };
  const urgencyCounts = countBy(complaints, (c) => c.urgency);
  const sentimentCounts = Object.entries(countBy(complaints, (c) => c.sentiment)).map(([label, value]) => ({ label, value, color: '#1f3a75' }));
  const langCounts = LANGUAGES.map((l) => ({ label: l.name, value: complaints.filter((c) => c.language === l.name).length, color: '#138808' }));
  const catCounts = CATEGORIES.map((c) => ({ label: c.label, color: c.color, value: complaints.filter((x) => x.category === c.id).length })).filter((x) => x.value).sort((a, b) => b.value - a.value);

  const rows = complaints.filter((c) => (fStatus === 'All' || c.status === fStatus) && (fCat === 'All' || c.category === fCat));

  const makeBrief = async () => {
    setLoading(true);
    setBrief(await generatePolicyBrief(complaints));
    setLoading(false);
  };

  return (
    <>
      <PageHeader eyebrow="Admin dashboard" title="Governance analytics" subtitle="Monitor complaints, spot trends and update statuses. Demo mode - no login required.">
        <button onClick={() => { if (window.confirm('Reset all demo data?')) resetDemo(); }} className="btn-ghost-light"><RotateCcw size={16} /> Reset demo data</button>
      </PageHeader>

      <div className="section space-y-8 py-8">
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          <StatCard icon={FileText} label="Total received" value={total} />
          <StatCard icon={Clock} label="Pending" value={pending} tone="saffron" />
          <StatCard icon={CheckCircle2} label="Resolved" value={resolved} tone="green" />
          <StatCard icon={AlertTriangle} label="High urgency open" value={high} tone="red" />
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          <div className="card p-5"><h2 className="mb-4 text-lg font-bold">Complaints (last 7 days)</h2><TrendBars days={days} /></div>
          <div className="card p-5"><h2 className="mb-4 text-lg font-bold">Urgency split</h2>
            <DonutChart centerValue={total} centerLabel="total" segments={URGENCIES.map((u) => ({ label: u, value: urgencyCounts[u] || 0, color: urgencyColors[u] }))} />
          </div>
          <div className="card p-5"><h2 className="mb-4 text-lg font-bold">By category</h2><HBarChart items={catCounts} /></div>
          <div className="card p-5"><h2 className="mb-4 text-lg font-bold">Sentiment</h2><HBarChart items={sentimentCounts} /></div>
          <div className="card p-5"><h2 className="mb-4 text-lg font-bold">By language</h2><HBarChart items={langCounts} /></div>
          <HeatTopics complaints={complaints} />
        </div>

        <div className="card p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="flex items-center gap-2 text-lg font-bold"><Sparkles size={18} className="text-saffron" /> AI policy brief</h2>
              <p className="text-sm text-slate-500">Auto-generated summary of the top priority issue cluster.</p>
            </div>
            <button onClick={makeBrief} disabled={loading} className="btn-primary">{loading && <Loader2 size={16} className="animate-spin" />} Generate brief</button>
          </div>
          {brief && <pre className="mt-4 whitespace-pre-wrap rounded-xl bg-slate-50 p-4 font-sans text-sm text-slate-700">{brief}</pre>}
        </div>

        <div className="card overflow-hidden">
          <div className="flex flex-wrap items-center gap-3 border-b border-slate-100 p-5">
            <h2 className="mr-auto text-lg font-bold">All complaints ({rows.length})</h2>
            <select className="input !w-auto" aria-label="Filter by status" value={fStatus} onChange={(e) => setFStatus(e.target.value)}>
              <option>All</option>{STATUSES.map((s) => <option key={s}>{s}</option>)}
            </select>
            <select className="input !w-auto" aria-label="Filter by category" value={fCat} onChange={(e) => setFCat(e.target.value)}>
              <option value="All">All categories</option>{CATEGORIES.map((c) => <option key={c.id} value={c.id}>{c.label}</option>)}
            </select>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] text-left text-sm">
              <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                <tr><th className="px-5 py-3">ID</th><th className="px-3 py-3">Issue</th><th className="px-3 py-3">Location</th><th className="px-3 py-3">Urgency</th><th className="px-3 py-3">Votes</th><th className="px-3 py-3">Status</th></tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {rows.map((c) => (
                  <tr key={c.id} className="hover:bg-slate-50">
                    <td className="px-5 py-3 font-medium"><Link to={`/track/${c.id}`} className="text-navy-700 hover:text-saffron-600">{c.id}</Link></td>
                    <td className="px-3 py-3"><span className="flex items-center gap-2"><CategoryIcon category={c.category} size={14} box="h-7 w-7" />{c.title}</span></td>
                    <td className="px-3 py-3 text-slate-600">{c.district}</td>
                    <td className="px-3 py-3"><UrgencyBadge urgency={c.urgency} /></td>
                    <td className="px-3 py-3 font-semibold">{c.upvotes}</td>
                    <td className="px-3 py-3">
                      <select className="input !py-1.5" aria-label={`Status for ${c.id}`} value={c.status} onChange={(e) => updateStatus(c.id, e.target.value)}>
                        {STATUSES.map((s) => <option key={s}>{s}</option>)}
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  );
}
