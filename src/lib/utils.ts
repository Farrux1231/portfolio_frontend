export const pad = (n: number) => String(n).padStart(2, '0');

export const hostOf = (url?: string) => {
  if (!url) return '';
  try {
    return new URL(url).host.replace(/^www\./, '');
  } catch {
    return url;
  }
};

const isUrl = (v: string) => /^https?:\/\//i.test(v);

export const telegramHref = (v: string) =>
  isUrl(v) ? v : `https://t.me/${v.replace(/^@/, '').replace(/^t\.me\//, '')}`;

export const linkedinHref = (v: string) => {
  if (isUrl(v)) return v;
  const clean = v.replace(/^\/+/, '');
  return /^(www\.)?linkedin\.com/i.test(clean) ? `https://${clean}` : `https://www.linkedin.com/in/${clean}`;
};

/** Tajriba yozuvlaridagi yillardan ("2024 – hozir", "2025 - 2026") eng erta yilni topib, necha yil ekanini hisoblaydi. */
export const yearsOfExperience = (items: { year: string }[]): number | null => {
  const years = items.flatMap((i) => (i.year.match(/\b(19|20)\d{2}\b/g) ?? []).map(Number));
  if (!years.length) return null;
  return Math.max(1, new Date().getFullYear() - Math.min(...years));
};

export type LevelGroup = 'senior' | 'middle' | 'junior' | 'language' | 'other';

/** Koʻnikmaning `level` matnini guruhga ajratadi (senior/middle/junior, til darajasi A1-C2, boshqa). */
export const levelGroup = (level?: string): LevelGroup => {
  const l = (level ?? '').trim().toLowerCase();
  if (/^(senior|advanced|expert)/.test(l)) return 'senior';
  if (/^(middle|mid|intermediate)/.test(l)) return 'middle';
  if (/^(junior|beginner|basic)/.test(l)) return 'junior';
  if (/^[abc][12]$/.test(l)) return 'language';
  return 'other';
};
