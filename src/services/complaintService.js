import { STATUSES } from '../data/categories';

const NOTES = {
  Submitted: 'Complaint received and auto-tagged by the AI engine.',
  'In Progress': 'Field team assigned and work has started.',
  Resolved: 'Issue resolved and closed. Citizen feedback requested.',
};

export const generateComplaintId = () =>
  `VOB-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;

export function buildTimeline(createdAt, status, department) {
  const idx = STATUSES.indexOf(status);
  const start = new Date(createdAt).getTime();
  return STATUSES.slice(0, idx + 1).map((s, i) => ({
    status: s,
    at: new Date(start + i * 18 * 3600 * 1000).toISOString(),
    note: s === 'Under Review' ? `Forwarded to ${department}.` : NOTES[s],
  }));
}

export function createComplaint({ text, title, language, state, district, analysis }) {
  const createdAt = new Date().toISOString();
  return {
    id: generateComplaintId(),
    title: title || analysis.title,
    text,
    language,
    state: state || 'Other',
    district: district || 'Unspecified',
    category: analysis.category,
    urgency: analysis.urgency,
    sentiment: analysis.sentiment,
    summary: analysis.summary,
    cluster: analysis.cluster,
    department: analysis.department,
    confidence: analysis.confidence,
    status: 'Submitted',
    createdAt,
    upvotes: 1,
    mine: true,
    timeline: buildTimeline(createdAt, 'Submitted', analysis.department),
  };
}

export function withStatus(complaint, status) {
  if (complaint.status === status) return complaint;
  const idx = STATUSES.indexOf(status);
  const goingBack = idx < STATUSES.indexOf(complaint.status);
  const note = status === 'Under Review' ? `Forwarded to ${complaint.department}.` : NOTES[status] || `Status changed to ${status}.`;
  const base = goingBack ? complaint.timeline.filter((t) => STATUSES.indexOf(t.status) <= idx) : complaint.timeline;
  const alreadyThere = base.some((t) => t.status === status);
  return {
    ...complaint,
    status,
    timeline: alreadyThere ? base : [...base, { status, at: new Date().toISOString(), note }],
  };
}
