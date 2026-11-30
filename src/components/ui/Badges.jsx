const STATUS_STYLES = {
  Submitted: 'bg-slate-100 text-slate-700',
  'Under Review': 'bg-amber-100 text-amber-800',
  'In Progress': 'bg-blue-100 text-blue-800',
  Resolved: 'bg-india-100 text-india-600',
};
const URGENCY_STYLES = {
  High: 'bg-red-100 text-red-700',
  Medium: 'bg-saffron-100 text-orange-700',
  Low: 'bg-india-100 text-india-600',
};

export const StatusBadge = ({ status }) => (
  <span className={`badge ${STATUS_STYLES[status] || STATUS_STYLES.Submitted}`}>{status}</span>
);

export const UrgencyBadge = ({ urgency }) => (
  <span className={`badge ${URGENCY_STYLES[urgency] || URGENCY_STYLES.Medium}`}>{urgency} urgency</span>
);
