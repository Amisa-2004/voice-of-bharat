import { Check, Circle } from 'lucide-react';
import { STATUSES } from '../../data/categories';
import { formatDate } from '../../utils/format';

export default function Timeline({ timeline }) {
  const done = Object.fromEntries(timeline.map((t) => [t.status, t]));
  return (
    <ol className="relative space-y-6 border-l-2 border-slate-200 pl-8">
      {STATUSES.map((s) => {
        const step = done[s];
        return (
          <li key={s} className="relative">
            <span className={`absolute -left-[45px] flex h-8 w-8 items-center justify-center rounded-full border-2 ${step ? 'border-india bg-india text-white' : 'border-slate-300 bg-white text-slate-300'}`}>
              {step ? <Check size={16} /> : <Circle size={10} />}
            </span>
            <p className={`font-semibold ${step ? 'text-navy-900' : 'text-slate-400'}`}>{s}</p>
            {step ? (
              <>
                <p className="text-sm text-slate-600">{step.note}</p>
                <p className="text-xs text-slate-400">{formatDate(step.at)}</p>
              </>
            ) : (
              <p className="text-sm text-slate-400">Pending</p>
            )}
          </li>
        );
      })}
    </ol>
  );
}
