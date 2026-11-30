import { Flame, TrendingUp } from 'lucide-react';
import CategoryIcon from '../ui/CategoryIcon.jsx';
import { UrgencyBadge } from '../ui/Badges.jsx';
import { heatTopics } from '../../utils/format';

export default function HeatTopics({ complaints, limit = 4 }) {
  const topics = heatTopics(complaints).slice(0, limit);
  return (
    <div className="card p-5">
      <h2 className="mb-4 flex items-center gap-2 text-lg font-bold"><Flame className="text-saffron" size={20} aria-hidden="true" /> Heat Topics</h2>
      <ul className="space-y-3">
        {topics.map((t, i) => (
          <li key={t.cluster} className="flex items-center gap-3 rounded-xl bg-slate-50 p-3">
            <span className="w-5 text-center font-display font-bold text-slate-400">{i + 1}</span>
            <CategoryIcon category={t.category} />
            <div className="min-w-0 flex-1">
              <p className="truncate font-semibold text-navy-900">{t.cluster}</p>
              <p className="text-xs text-slate-500">{t.count} reports clustered</p>
            </div>
            <div className="text-right">
              <p className="flex items-center justify-end gap-1 font-display font-bold text-navy-900"><TrendingUp size={14} className="text-india" />{t.votes}</p>
              <UrgencyBadge urgency={t.urgency} />
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
