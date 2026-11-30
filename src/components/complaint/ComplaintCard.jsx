import { Link } from 'react-router-dom';
import { ThumbsUp, MapPin, Clock } from 'lucide-react';
import CategoryIcon from '../ui/CategoryIcon.jsx';
import { StatusBadge, UrgencyBadge } from '../ui/Badges.jsx';
import { useApp } from '../../context/AppContext.jsx';
import { timeAgo } from '../../utils/format';

export default function ComplaintCard({ complaint: c }) {
  const { upvoted, toggleUpvote } = useApp();
  const voted = upvoted.includes(c.id);
  return (
    <article className="card flex gap-4 p-4 transition hover:shadow-lg">
      <CategoryIcon category={c.category} box="h-12 w-12" />
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <Link to={`/track/${c.id}`} className="font-semibold text-navy-900 hover:text-saffron-600">{c.title}</Link>
          {c.mine && <span className="badge bg-navy-50 text-navy-700">Yours</span>}
        </div>
        <p className="mt-1 text-sm text-slate-600">{c.summary}</p>
        <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-slate-500">
          <StatusBadge status={c.status} />
          <UrgencyBadge urgency={c.urgency} />
          <span className="flex items-center gap-1"><MapPin size={12} />{c.district}, {c.state}</span>
          <span className="flex items-center gap-1"><Clock size={12} />{timeAgo(c.createdAt)}</span>
        </div>
      </div>
      <button
        onClick={() => toggleUpvote(c.id)}
        aria-pressed={voted}
        aria-label={`Upvote complaint, ${c.upvotes} votes`}
        className={`flex h-14 w-14 shrink-0 flex-col items-center justify-center rounded-xl border text-xs font-semibold transition ${voted ? 'border-india bg-india-50 text-india-600' : 'border-slate-200 text-slate-500 hover:border-india'}`}
      >
        <ThumbsUp size={16} />
        {c.upvotes}
      </button>
    </article>
  );
}
