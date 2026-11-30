import { useState } from 'react';
import { MessageSquare, Vote, Plus } from 'lucide-react';
import PageHeader from '../components/ui/PageHeader.jsx';
import PostCard from '../components/community/PostCard.jsx';
import PollCard from '../components/community/PollCard.jsx';
import HeatTopics from '../components/community/HeatTopics.jsx';
import { useApp } from '../context/AppContext.jsx';
import { CATEGORIES } from '../data/categories';

export default function Community() {
  const { posts, polls, complaints, addPost } = useApp();
  const [tab, setTab] = useState('discussions');
  const [form, setForm] = useState({ title: '', body: '', category: 'other' });

  const submit = (e) => {
    e.preventDefault();
    if (!form.title.trim() || !form.body.trim()) return;
    addPost({ ...form, title: form.title.trim(), body: form.body.trim(), author: 'You' });
    setForm({ title: '', body: '', category: 'other' });
  };

  const sorted = [...posts].sort((a, b) => b.upvotes - a.upvotes);

  return (
    <>
      <PageHeader eyebrow="Community" title="Discuss. Debate. Decide." subtitle="Join public discussions and polls shaping your district's priorities." />
      <div className="section py-8">
        <div className="mb-6 inline-flex rounded-xl bg-slate-200 p-1 text-sm font-semibold">
          {[['discussions', 'Discussions', MessageSquare], ['polls', 'Public polls', Vote]].map(([k, l, Icon]) => (
            <button key={k} onClick={() => setTab(k)} className={`flex items-center gap-2 rounded-lg px-5 py-2 transition ${tab === k ? 'bg-white text-navy-900 shadow' : 'text-slate-600'}`}>
              <Icon size={16} /> {l}
            </button>
          ))}
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          <div className="space-y-4 lg:col-span-2">
            {tab === 'discussions' ? (
              <>
                <form onSubmit={submit} className="card space-y-3 p-5">
                  <h2 className="text-lg font-bold">Start a discussion</h2>
                  <input className="input" placeholder="Topic title" aria-label="Topic title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
                  <textarea className="input" rows={3} placeholder="Share your opinion or idea..." aria-label="Your opinion" value={form.body} onChange={(e) => setForm({ ...form, body: e.target.value })} />
                  <div className="flex flex-wrap gap-3">
                    <select className="input !w-auto" aria-label="Category" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
                      {CATEGORIES.map((c) => <option key={c.id} value={c.id}>{c.label}</option>)}
                    </select>
                    <button className="btn-saffron"><Plus size={16} /> Post</button>
                  </div>
                </form>
                {sorted.map((p) => <PostCard key={p.id} post={p} />)}
              </>
            ) : (
              polls.map((p) => <PollCard key={p.id} poll={p} />)
            )}
          </div>
          <aside><HeatTopics complaints={complaints} /></aside>
        </div>
      </div>
    </>
  );
}
