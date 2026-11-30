import { CheckCircle2 } from 'lucide-react';
import { useApp } from '../../context/AppContext.jsx';

export default function PollCard({ poll }) {
  const { votedPolls, votePoll } = useApp();
  const chosen = votedPolls[poll.id];
  const total = poll.options.reduce((s, o) => s + o.votes, 0);

  return (
    <article className="card p-5">
      <h3 className="text-lg font-semibold">{poll.question}</h3>
      <div className="mt-4 space-y-2">
        {poll.options.map((o) => {
          const pct = Math.round((o.votes / total) * 100);
          return (
            <button
              key={o.id}
              disabled={Boolean(chosen)}
              onClick={() => votePoll(poll.id, o.id)}
              className={`relative w-full overflow-hidden rounded-xl border px-4 py-3 text-left text-sm transition ${chosen === o.id ? 'border-india' : 'border-slate-200 hover:border-navy-500'} disabled:cursor-default`}
            >
              {chosen && <span className="absolute inset-y-0 left-0 bg-india-100 transition-all duration-700" style={{ width: `${pct}%` }} />}
              <span className="relative flex items-center justify-between gap-2 font-medium text-navy-900">
                <span className="flex items-center gap-2">{chosen === o.id && <CheckCircle2 size={16} className="text-india" />}{o.text}</span>
                {chosen && <span>{pct}%</span>}
              </span>
            </button>
          );
        })}
      </div>
      <p className="mt-3 text-xs text-slate-500">{total.toLocaleString('en-IN')} votes {chosen ? '- thanks for voting!' : '- tap an option to vote'}</p>
    </article>
  );
}
