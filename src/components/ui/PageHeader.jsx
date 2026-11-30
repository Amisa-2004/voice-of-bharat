export default function PageHeader({ eyebrow, title, subtitle, children }) {
  return (
    <div className="relative overflow-hidden bg-navy-900 text-white">
      <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-saffron/20 blur-3xl" />
      <div className="absolute -bottom-24 left-10 h-64 w-64 rounded-full bg-india/20 blur-3xl" />
      <div className="section relative flex flex-col gap-4 py-10 sm:flex-row sm:items-end sm:justify-between">
        <div className="animate-fade-up">
          {eyebrow && <p className="mb-2 text-xs font-bold uppercase tracking-widest text-saffron">{eyebrow}</p>}
          <h1 className="font-display text-3xl font-bold text-white sm:text-4xl">{title}</h1>
          {subtitle && <p className="mt-2 max-w-2xl text-slate-300">{subtitle}</p>}
        </div>
        {children}
      </div>
      <div className="tricolor h-1" />
    </div>
  );
}
