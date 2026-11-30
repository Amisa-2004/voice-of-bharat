export const timeAgo = (iso) => {
  const s = Math.floor((Date.now() - new Date(iso).getTime()) / 1000);
  if (s < 60) return 'just now';
  const m = Math.floor(s / 60);
  if (m < 60) return `${m}m ago`;
  const h = Math.floor(m / 60);
  if (h < 24) return `${h}h ago`;
  return `${Math.floor(h / 24)}d ago`;
};

export const formatDate = (iso) =>
  new Date(iso).toLocaleString('en-IN', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });

export const countBy = (list, fn) =>
  list.reduce((acc, item) => {
    const k = fn(item);
    acc[k] = (acc[k] || 0) + 1;
    return acc;
  }, {});

// Group complaints into "Heat Topics" by AI cluster.
export const heatTopics = (complaints) => {
  const map = {};
  complaints.forEach((c) => {
    if (!map[c.cluster]) map[c.cluster] = { cluster: c.cluster, category: c.category, votes: 0, count: 0, high: 0 };
    const t = map[c.cluster];
    t.votes += c.upvotes;
    t.count += 1;
    if (c.urgency === 'High') t.high += 1;
  });
  return Object.values(map)
    .map((t) => ({ ...t, urgency: t.high >= 2 ? 'High' : t.high === 1 ? 'Medium' : 'Low' }))
    .sort((a, b) => b.votes - a.votes);
};
