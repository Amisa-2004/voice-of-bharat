import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FileText, CheckCircle2, Loader2, AlertTriangle, PlusCircle } from 'lucide-react';
import PageHeader from '../components/ui/PageHeader.jsx';
import StatCard from '../components/ui/StatCard.jsx';
import HBarChart from '../components/charts/HBarChart.jsx';
import DonutChart from '../components/charts/DonutChart.jsx';
import ComplaintCard from '../components/complaint/ComplaintCard.jsx';
import HeatTopics from '../components/community/HeatTopics.jsx';
import { useApp } from '../context/AppContext.jsx';
import { CATEGORIES } from '../data/categories';

export default function Dashboard() {
  const { complaints } = useApp();
  const [tab, setTab] = useState('all');

  const total = complaints.length;
  const resolved = complaints.filter((c) => c.status === 'Resolved').length;
  const inProgress = complaints.filter((c) => c.status === 'In Progress').length;
  const high = complaints.filter((c) => c.urgency === 'High' && c.status !== 'Resolved').length;

  const byCategory = CATEGORIES.map((c) => ({ label: c.label, color: c.color, value: complaints.filter((x) => x.category === c.id).length }))
    .filter((x) => x.value > 0)
    .sort((a, b) => b.value - a.value);

  const statusSegments = [
    { label: 'Submitted', color: '#94a3b8', value: complaints.filter((c) => c.status === 'Submitted').length },
    { label: 'Under Review', color: '#FF9933', value: complaints.filter((c) => c.status === 'Under Review').length },
    { label: 'In Progress', color: '#1f3a75', value: inProgress },
    { label: 'Resolved', color: '#138808', value: resolved },
  ];

  const list = (tab === 'mine' ? complaints.filter((c) => c.mine) : complaints).slice(0, 8);

  return (
    <>
      <PageHeader eyebrow="Citizen dashboard" title="Your community at a glance" subtitle="Live complaint statistics, heat topics and recent reports across Bharat.">
        <Link to="/report" className="btn-saffron"><PlusCircle size={18} /> New complaint</Link>
      </PageHeader>

      <div className="section space-y-8 py-8">
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          <StatCard icon={FileText} label="Total complaints" value={total} hint="Across all districts" />
          <StatCard icon={CheckCircle2} label="Resolved" value={resolved} hint={`${total ? Math.round((resolved / total) * 100) : 0}% resolution rate`} tone="green" />
          <StatCard icon={Loader2} label="In progress" value={inProgress} hint="Teams working on-ground" tone="saffron" />
          <StatCard icon={AlertTriangle} label="High urgency open" value={high} hint="Needs quick action" tone="red" />
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          <div className="card p-5">
            <h2 className="mb-4 text-lg font-bold">Complaints by category</h2>
            <HBarChart items={byCategory} />
          </div>
          <div className="card p-5">
            <h2 className="mb-4 text-lg font-bold">Status overview</h2>
            <DonutChart segments={statusSegments} centerValue={total} centerLabel="complaints" />
          </div>
          <HeatTopics complaints={complaints} />
        </div>

        <section>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-xl font-bold">Recent complaints</h2>
            <div className="flex rounded-xl bg-slate-200 p-1 text-sm font-medium">
              {[['all', 'All'], ['mine', 'My complaints']].map(([k, l]) => (
                <button key={k} onClick={() => setTab(k)} className={`rounded-lg px-4 py-1.5 transition ${tab === k ? 'bg-white text-navy-900 shadow' : 'text-slate-600'}`}>{l}</button>
              ))}
            </div>
          </div>
          <div className="space-y-3">
            {list.length ? list.map((c) => <ComplaintCard key={c.id} complaint={c} />) : (
              <div className="card p-8 text-center text-slate-500">You have not submitted any complaints yet. <Link to="/report" className="font-semibold text-saffron-600">Report one now</Link>.</div>
            )}
          </div>
        </section>
      </div>
    </>
  );
}
