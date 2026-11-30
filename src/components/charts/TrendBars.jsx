export default function TrendBars({ days }) {
  const max = Math.max(1, ...days.map((d) => d.value));
  return (
    <div className="flex h-40 items-end gap-3">
      {days.map((d) => (
        <div key={d.label} className="flex flex-1 flex-col items-center gap-2">
          <span className="text-xs font-semibold text-navy-900">{d.value}</span>
          <div className="flex h-full w-full items-end">
            <div className="w-full rounded-t-lg bg-gradient-to-t from-navy-700 to-saffron transition-all duration-700" style={{ height: `${Math.max(6, (d.value / max) * 100)}%` }} />
          </div>
          <span className="text-xs text-slate-500">{d.label}</span>
        </div>
      ))}
    </div>
  );
}
