import { ICONS } from '../lib/skillIcons.generated';

/**
 * Ikonka oldindan tayyorlangan SVG'lar orasidan olinadi (`npm run icons`, `npm run build` oldidan avtomatik).
 * Shuning uchun brauzer react-icons paketlarini (har biri 1-5 MB) yuklamaydi.
 * Backend'ga yangi ikonka qoʻshilsa: `npm run icons` ni ishga tushiring (aks holda joyi boʻsh qoladi).
 */
export function SkillIcon({ name, className = '' }: { name?: string; className?: string }) {
  const svg = name ? ICONS[name] : undefined;
  if (!svg) return <span className={`inline-block ${className}`} aria-hidden="true" />;

  return (
    <span
      aria-hidden="true"
      className={`inline-flex items-center justify-center [&>svg]:w-full [&>svg]:h-full ${className}`}
      // Kontent oʻz node_modules'imizdagi react-icons'dan build vaqtida yaratilgan
      dangerouslySetInnerHTML={{ __html: svg }}
    />
  );
}
