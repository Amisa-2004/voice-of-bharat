import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Send, Wand2, Loader2, CheckCircle2, Copy, Check, RotateCcw } from 'lucide-react';
import PageHeader from '../components/ui/PageHeader.jsx';
import LanguageSelect from '../components/complaint/LanguageSelect.jsx';
import VoiceInput from '../components/complaint/VoiceInput.jsx';
import AIAnalysisCard from '../components/complaint/AIAnalysisCard.jsx';
import { useApp } from '../context/AppContext.jsx';
import { analyzeComplaint, PIPELINE_STEPS } from '../services/aiService';
import { getLanguage } from '../data/languages';
import { STATES } from '../data/states';
import { CATEGORIES, getCategory } from '../data/categories';

export default function SubmitComplaint() {
  const { language, setLanguage, addComplaint } = useApp();
  const [text, setText] = useState('');
  const [state, setState] = useState('Odisha');
  const [district, setDistrict] = useState('');
  const [stage, setStage] = useState('form'); // form | analyzing | review | done
  const [step, setStep] = useState(0);
  const [analysis, setAnalysis] = useState(null);
  const [created, setCreated] = useState(null);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState('');

  const appendText = (chunk) => setText((t) => `${t}${t && !t.endsWith(' ') ? ' ' : ''}${chunk.trim()}`);

  const runAnalysis = async (e) => {
    e.preventDefault();
    if (text.trim().length < 10) {
      setError('Please describe the problem in at least a few words.');
      return;
    }
    setError('');
    setStage('analyzing');
    setStep(0);
    const timer = setInterval(() => setStep((s) => Math.min(s + 1, PIPELINE_STEPS.length - 1)), 360);
    const result = await analyzeComplaint(text, { district });
    clearInterval(timer);
    setAnalysis(result);
    setStage('review');
  };

  const confirm = () => {
    const c = addComplaint({ text: text.trim(), language, state, district: district.trim(), analysis });
    setCreated(c);
    setStage('done');
  };

  const changeCategory = (id) => {
    const cat = getCategory(id);
    setAnalysis((a) => ({ ...a, category: id, cluster: cat.cluster, department: cat.department, summary: `Citizens are reporting ${cat.issue} in ${district.trim() || 'the reported area'}.` }));
  };

  const reset = () => { setText(''); setDistrict(''); setAnalysis(null); setCreated(null); setStage('form'); };

  const copyId = async () => {
    try { await navigator.clipboard.writeText(created.id); setCopied(true); setTimeout(() => setCopied(false), 1500); } catch { /* ignore */ }
  };

  return (
    <>
      <PageHeader eyebrow="Report an issue" title="Speak up in your language" subtitle="Describe the problem by voice or text. Our AI will categorize and route it for you." />
      <div className="section py-8">
        {stage === 'done' && created ? (
          <div className="card mx-auto max-w-xl p-8 text-center">
            <CheckCircle2 className="mx-auto text-india" size={56} />
            <h2 className="mt-4 text-2xl font-bold">Complaint submitted!</h2>
            <p className="mt-1 text-slate-600">Save your unique tracking ID:</p>
            <div className="mx-auto mt-4 flex w-fit items-center gap-3 rounded-xl bg-navy-50 px-5 py-3">
              <span className="font-display text-xl font-bold text-navy-800">{created.id}</span>
              <button onClick={copyId} className="text-navy-600 hover:text-saffron-600" aria-label="Copy ID">{copied ? <Check size={18} /> : <Copy size={18} />}</button>
            </div>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Link to={`/track/${created.id}`} className="btn-primary">Track this complaint</Link>
              <button onClick={reset} className="btn-outline"><RotateCcw size={16} /> Report another</button>
            </div>
          </div>
        ) : (
          <div className="grid gap-8 lg:grid-cols-5">
            <form onSubmit={runAnalysis} className="card space-y-5 p-6 lg:col-span-3">
              <div>
                <span className="label">1. Choose your language</span>
                <LanguageSelect value={language} onChange={setLanguage} />
              </div>
              <div>
                <label htmlFor="text" className="label">2. Describe the problem</label>
                <textarea id="text" rows={6} className="input" lang={getLanguage(language).code} value={text} onChange={(e) => setText(e.target.value)} placeholder={`Type or speak in ${language}...`} disabled={stage !== 'form' && stage !== 'review'} />
                <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                  <VoiceInput language={language} onTranscript={appendText} />
                  <button type="button" className="text-sm font-semibold text-saffron-600 hover:underline" onClick={() => setText(getLanguage(language).sample)}>Use {language} sample</button>
                </div>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="state" className="label">State</label>
                  <select id="state" className="input" value={state} onChange={(e) => setState(e.target.value)}>
                    {STATES.map((s) => <option key={s}>{s}</option>)}
                  </select>
                </div>
                <div>
                  <label htmlFor="district" className="label">District / City</label>
                  <input id="district" className="input" value={district} onChange={(e) => setDistrict(e.target.value)} placeholder="e.g. Khordha" />
                </div>
              </div>
              {error && <p role="alert" className="text-sm font-medium text-red-600">{error}</p>}
              <button className="btn-saffron w-full py-3" disabled={stage === 'analyzing'}>
                {stage === 'analyzing' ? <Loader2 size={18} className="animate-spin" /> : <Wand2 size={18} />}
                {stage === 'review' ? 'Re-analyze with AI' : 'Analyze with AI'}
              </button>
            </form>

            <div className="lg:col-span-2">
              {stage === 'form' && (
                <div className="card border-dashed p-8 text-center text-slate-500">
                  <Wand2 className="mx-auto mb-3 text-saffron" />
                  AI analysis will appear here: category, urgency, sentiment and a translated summary.
                </div>
              )}
              {stage === 'analyzing' && (
                <div className="card p-6">
                  <h2 className="mb-4 text-lg font-bold">AI is working...</h2>
                  <ul className="space-y-3">
                    {PIPELINE_STEPS.map((s, n) => (
                      <li key={s} className={`flex items-center gap-3 text-sm transition ${n <= step ? 'text-navy-900' : 'text-slate-400'}`}>
                        {n < step ? <CheckCircle2 size={18} className="text-india" /> : n === step ? <Loader2 size={18} className="animate-spin text-saffron" /> : <span className="h-[18px] w-[18px] rounded-full border-2 border-slate-300" />}
                        {s}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              {stage === 'review' && analysis && (
                <div className="space-y-4 animate-fade-up">
                  <AIAnalysisCard analysis={analysis} />
                  <div className="card p-4">
                    <label htmlFor="cat" className="label">Not right? Change category</label>
                    <select id="cat" className="input" value={analysis.category} onChange={(e) => changeCategory(e.target.value)}>
                      {CATEGORIES.map((c) => <option key={c.id} value={c.id}>{c.label}</option>)}
                    </select>
                  </div>
                  <button onClick={confirm} className="btn-green w-full py-3"><Send size={18} /> Confirm & submit</button>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </>
  );
}
