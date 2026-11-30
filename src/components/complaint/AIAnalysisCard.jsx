import { Sparkles } from 'lucide-react';
import CategoryIcon from '../ui/CategoryIcon.jsx';
import { UrgencyBadge } from '../ui/Badges.jsx';
import { getCategory } from '../../data/categories';

export default function AIAnalysisCard({ analysis }) {
  const cat = getCategory(analysis.category);
  const rows = [
    ['Detected language', analysis.language],
    ['Sentiment', analysis.sentiment],
    ['Issue cluster', analysis.cluster],
    ['Routed to', analysis.department],
  ];
  return (
    <div className="card overflow-hidden">
      <div className="flex items-center gap-2 bg-navy-900 px-5 py-3 text-white">
        <Sparkles size={18} className="text-saffron" aria-hidden="true" />
        <span className="font-semibold">AI Analysis</span>
        <span className="ml-auto text-xs text-slate-300">{analysis.confidence}% confidence</span>
      </div>
      <div className="space-y-4 p-5">
        <div className="flex items-center gap-3">
          <CategoryIcon category={analysis.category} />
          <div>
            <p className="font-semibold text-navy-900">{cat.label}</p>
            <UrgencyBadge urgency={analysis.urgency} />
          </div>
        </div>
        <p className="rounded-xl bg-slate-50 p-3 text-sm text-slate-700"><strong>AI summary:</strong> {analysis.summary}</p>
        <dl className="grid grid-cols-1 gap-2 text-sm sm:grid-cols-2">
          {rows.map(([k, v]) => (
            <div key={k} className="rounded-lg border border-slate-100 p-2.5">
              <dt className="text-xs text-slate-500">{k}</dt>
              <dd className="font-medium text-navy-900">{v}</dd>
            </div>
          ))}
        </dl>
        {analysis.keywords.length > 0 && (
          <p className="text-xs text-slate-500">Keywords matched: {analysis.keywords.join(', ')}</p>
        )}
      </div>
    </div>
  );
}
