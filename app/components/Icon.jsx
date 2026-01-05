// components/Icon.jsx
import * as Lucide from 'lucide-react';

export default function Icon({ name, size = 20, color = 'var(--text-muted)' }) {
  const LucideIcon = Lucide[name];
  if (!LucideIcon) return null;
  return <LucideIcon size={size} strokeWidth={2} color={color} />;
}