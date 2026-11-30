export default function StatCard({ icon: Icon, label, value, hint, tone = 'navy' }) {
  const tones = {
    navy: 'bg-navy-50 text-navy-700',
    saffron: 'bg-saffron-100 text-orange-700',
    green: 'bg-india-100 text-india-600',
    red: 'bg-red-100 text-red-600',
  };
  return (
    <div className="card p-5 transition hover:-translate-y-1 hover:shadow-lg">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-slate-500">{label}</p>
        <span className={`flex h-10 w-10 items-center justify-center rounded-xl ${tones[tone]}`}>
          <Icon size={20} aria-hidden="true" />
        </span>
      </div>
      <p className="mt-3 font-display text-3xl font-bold text-navy-900">{value}</p>
      {hint && <p className="mt-1 text-xs text-slate-500">{hint}</p>}
    </div>
  );
}
