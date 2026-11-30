import { Droplets, Route, HeartPulse, GraduationCap, Wheat, Trash2, Zap, ShieldAlert, Bus, Landmark } from 'lucide-react';
import { getCategory } from '../../data/categories';

const ICONS = { Droplets, Route, HeartPulse, GraduationCap, Wheat, Trash2, Zap, ShieldAlert, Bus, Landmark };

export default function CategoryIcon({ category, size = 20, box = 'h-10 w-10' }) {
  const cat = getCategory(category);
  const Icon = ICONS[cat.icon] || Landmark;
  return (
    <span className={`inline-flex ${box} shrink-0 items-center justify-center rounded-xl`} style={{ background: `${cat.color}1f`, color: cat.color }} title={cat.label}>
      <Icon size={size} aria-hidden="true" />
    </span>
  );
}
