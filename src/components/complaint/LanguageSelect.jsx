import { LANGUAGES } from '../../data/languages';

export default function LanguageSelect({ value, onChange }) {
  return (
    <div role="radiogroup" aria-label="Complaint language" className="flex flex-wrap gap-2">
      {LANGUAGES.map((l) => (
        <button
          key={l.code}
          type="button"
          role="radio"
          aria-checked={value === l.name}
          onClick={() => onChange(l.name)}
          className={`rounded-xl border px-3 py-2 text-sm font-medium transition ${value === l.name ? 'border-saffron bg-saffron-50 text-navy-900 ring-2 ring-saffron/40' : 'border-slate-300 bg-white text-slate-600 hover:border-navy-500'}`}
        >
          {l.native}
        </button>
      ))}
    </div>
  );
}
