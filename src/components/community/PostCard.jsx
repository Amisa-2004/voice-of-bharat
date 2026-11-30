import { useState } from 'react';
import { ThumbsUp, MessageSquare, Send } from 'lucide-react';
import CategoryIcon from '../ui/CategoryIcon.jsx';
import { useApp } from '../../context/AppContext.jsx';
import { timeAgo } from '../../utils/format';

export default function PostCard({ post }) {
  const { upvoted, upvotePost, addReply } = useApp();
  const [open, setOpen] = useState(false);
  const [reply, setReply] = useState('');
  const voted = upvoted.includes(`post-${post.id}`);

  const submit = (e) => {
    e.preventDefault();
    if (!reply.trim()) return;
    addReply(post.id, reply.trim());
    setReply('');
  };

  return (
    <article className="card p-5">
      <div className="flex gap-3">
        <CategoryIcon category={post.category} />
        <div className="flex-1">
          <h3 className="text-lg font-semibold">{post.title}</h3>
          <p className="mt-1 text-sm text-slate-600">{post.body}</p>
          <p className="mt-2 text-xs text-slate-400">{post.author} - {timeAgo(post.createdAt)}</p>
          <div className="mt-3 flex gap-2">
            <button onClick={() => upvotePost(post.id)} aria-pressed={voted} className={`btn-outline !px-3 !py-1.5 ${voted ? '!border-india !text-india-600' : ''}`}>
              <ThumbsUp size={14} /> {post.upvotes}
            </button>
            <button onClick={() => setOpen((o) => !o)} className="btn-outline !px-3 !py-1.5" aria-expanded={open}>
              <MessageSquare size={14} /> {post.replies.length} replies
            </button>
          </div>
        </div>
      </div>
      {open && (
        <div className="mt-4 space-y-3 border-t border-slate-100 pt-4">
          {post.replies.map((r, i) => (
            <p key={i} className="rounded-xl bg-slate-50 p-3 text-sm"><strong className="text-navy-800">{r.author}:</strong> {r.text}</p>
          ))}
          <form onSubmit={submit} className="flex gap-2">
            <input className="input" value={reply} onChange={(e) => setReply(e.target.value)} placeholder="Add your reply..." aria-label="Reply" />
            <button className="btn-primary" aria-label="Send reply"><Send size={16} /></button>
          </form>
        </div>
      )}
    </article>
  );
}
