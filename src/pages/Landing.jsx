import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Mic, ArrowRight, Languages, Sparkles, Flame, FileText, MessageSquare, ClipboardCheck, BarChart3, Heart, Users, MapPin, CheckCircle2 } from 'lucide-react';
import { LANGUAGES } from '../data/languages';
import { useApp } from '../context/AppContext.jsx';
import HeatTopics from '../components/community/HeatTopics.jsx';

const FEATURES = [
  { icon: Languages, title: 'Multilingual Support', text: 'Speak or write in Hindi, English, Odia, Bengali, Tamil or Telugu.' },
  { icon: Mic, title: 'Voice & Text Input', text: 'Voice-first reporting designed for people who find forms difficult.' },
  { icon: Sparkles, title: 'AI Categorization', text: 'Complaints are auto-tagged by domain, urgency and sentiment.' },
  { icon: FileText, title: 'AI Summaries', text: 'Raw text becomes concise, translated summaries for officials.' },
  { icon: ClipboardCheck, title: 'Unique Tracking IDs', text: 'Follow every complaint through a clear status timeline.' },
  { icon: Flame, title: 'Heat Topics', text: 'Similar complaints cluster into collective community priorities.' },
  { icon: MessageSquare, title: 'Discussions & Polls', text: 'Debate local issues and vote on what matters to your district.' },
  { icon: BarChart3, title: 'Admin Analytics', text: 'Dashboards and AI policy briefs for decision makers.' },
];

const STEPS = ['Speak or type', 'AI translates', 'Auto-categorize', 'Cluster & prioritize', 'Authorities act'];

export default function Landing() {
  const { complaints } = useApp();
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((x) => (x + 1) % LANGUAGES.length), 2500);
    return () => clearInterval(t);
  }, []);

  const resolved = complaints.filter((c) => c.status === 'Resolved').length;
  const districts = new Set(complaints.map((c) => c.district)).size;
  const stats = [
    { icon: FileText, value: complaints.length, label: 'Voices heard' },
    { icon: CheckCircle2, value: resolved, label: 'Issues resolved' },
    { icon: MapPin, value: districts, label: 'Districts covered' },
    { icon: Languages, value: LANGUAGES.length, label: 'Languages supported' },
  ];

  return (
    <>
      <section className="relative overflow-hidden bg-navy-900 text-white">
        <div className="absolute -left-24 top-10 h-80 w-80 rounded-full bg-saffron/25 blur-3xl" />
        <div className="absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-india/30 blur-3xl" />
        <div className="section relative grid items-center gap-12 py-16 lg:grid-cols-2 lg:py-24">
          <div className="animate-fade-up">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-saffron">
              <Sparkles size={14} /> AI Parliament of Citizens
            </span>
            <h1 className="mt-5 font-display text-4xl font-extrabold leading-tight text-white sm:text-6xl">
              Voice of <span className="text-saffron">Bharat</span>
            </h1>
            <p key={i} className="mt-4 animate-fade-up text-2xl font-semibold text-india-100 sm:text-3xl" lang={LANGUAGES[i].code}>
              {LANGUAGES[i].tagline}
            </p>
            <p className="mt-5 max-w-xl text-lg text-slate-300">
              Report real-world problems, share opinions and take part in governance - in your own language. AI turns scattered citizen voices into structured public intelligence.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/report" className="btn-saffron px-6 py-3"><Mic size={18} /> Report a problem</Link>
              <Link to="/dashboard" className="btn-ghost-light px-6 py-3">View dashboard <ArrowRight size={18} /></Link>
            </div>
            <div className="mt-8 flex flex-wrap gap-2">
              {LANGUAGES.map((l) => (
                <span key={l.code} className="rounded-full bg-white/10 px-3 py-1 text-sm text-slate-200">{l.native}</span>
              ))}
            </div>
          </div>

          <div className="animate-float">
            <div className="card overflow-hidden text-slate-800">
              <div className="flex items-center gap-2 bg-navy-800 px-5 py-3 text-white">
                <Sparkles size={16} className="text-saffron" /> <span className="text-sm font-semibold">Live AI pipeline demo</span>
              </div>
              <div className="space-y-4 p-5">
                <div>
                  <p className="text-xs font-semibold uppercase text-slate-400">Voice input (Hindi)</p>
                  <p className="mt-1 rounded-xl bg-saffron-50 p-3 text-lg font-medium text-navy-900" lang="hi">{LANGUAGES[0].sample}</p>
                </div>
                <div className="grid grid-cols-2 gap-3 text-sm">
                  {[['Language', 'Hindi'], ['Category', 'Agriculture'], ['Sentiment', 'Frustrated'], ['Urgency', 'High']].map(([k, v]) => (
                    <div key={k} className="rounded-xl border border-slate-100 p-3">
                      <p className="text-xs text-slate-400">{k}</p>
                      <p className="font-semibold text-navy-900">{v}</p>
                    </div>
                  ))}
                </div>
                <p className="rounded-xl bg-india-50 p-3 text-sm text-india-600"><strong>Cluster:</strong> Water and Irrigation Problems<br /><strong>Summary:</strong> Citizens are reporting insufficient irrigation infrastructure.</p>
              </div>
            </div>
          </div>
        </div>
        <div className="tricolor h-1" />
      </section>

      <section className="section -mt-8 relative z-10">
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="card flex items-center gap-4 p-5">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy-50 text-navy-700"><s.icon size={22} /></span>
              <div>
                <p className="font-display text-2xl font-bold text-navy-900">{s.value}</p>
                <p className="text-xs text-slate-500">{s.label}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="section mt-20">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-saffron-600">The solution</p>
          <h2 className="mt-2 font-display text-3xl font-bold">Turning individual complaints into collective priorities</h2>
        </div>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((f) => (
            <div key={f.title} className="card p-5 transition hover:-translate-y-1 hover:shadow-lg">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-saffron-100 text-orange-700"><f.icon size={22} /></span>
              <h3 className="mt-4 font-semibold">{f.title}</h3>
              <p className="mt-1 text-sm text-slate-600">{f.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section mt-20 grid gap-8 lg:grid-cols-2">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-saffron-600">How it works</p>
          <h2 className="mt-2 font-display text-3xl font-bold">From citizen voice to actionable intelligence</h2>
          <ol className="mt-6 space-y-3">
            {STEPS.map((s, n) => (
              <li key={s} className="card flex items-center gap-4 p-4">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-navy-800 font-display font-bold text-white">{n + 1}</span>
                <span className="font-medium text-navy-900">{s}</span>
              </li>
            ))}
          </ol>
        </div>
        <HeatTopics complaints={complaints} limit={5} />
      </section>

      <section className="section mt-20">
        <div className="relative overflow-hidden rounded-3xl bg-navy-800 p-10 text-center text-white">
          <div className="absolute -right-10 -top-10 h-48 w-48 rounded-full bg-saffron/30 blur-3xl" />
          <Heart className="mx-auto text-saffron" />
          <h2 className="relative mt-3 font-display text-3xl font-bold text-white">Your voice can change your district</h2>
          <p className="relative mx-auto mt-2 max-w-xl text-slate-300">It takes less than a minute to report an issue and get a tracking ID.</p>
          <div className="relative mt-6 flex flex-wrap justify-center gap-3">
            <Link to="/report" className="btn-saffron px-6 py-3">Start reporting</Link>
            <Link to="/community" className="btn-ghost-light px-6 py-3"><Users size={18} /> Join community</Link>
          </div>
        </div>
      </section>
    </>
  );
}
