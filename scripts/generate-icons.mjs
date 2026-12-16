// Backend'dagi koʻnikmalar (`icon` maydoni) uchun react-icons ikonkalarini SVG qilib
// `src/lib/skillIcons.generated.ts` ga yozadi. Shunda brauzer butun react-icons paketlarini
// (har biri 1-5 MB) yuklamaydi, faqat kerakli ikonkalar SVG sifatida kodning ichida turadi.
//
// Ishlatish: `npm run icons` (va `npm run build` oldidan avtomatik). Backend ishlamasa,
// mavjud fayl oʻzgarishsiz qoladi.
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

const OUT = new URL('../src/lib/skillIcons.generated.ts', import.meta.url);

// Interfeysning oʻzida ishlatiladigan ikonkalar (koʻnikmalarga bogʻliq emas)
const ALWAYS = ['FaTelegram', 'FaLinkedin'];

const PACKS = {
  Fa: ['fa', 'fa6'], Si: ['si'], Di: ['di'], Bi: ['bi'], Io: ['io5', 'io'], Ri: ['ri'],
  Tb: ['tb'], Md: ['md'], Bs: ['bs'], Ai: ['ai'], Gr: ['gr'], Vsc: ['vsc'],
};

const readEnvUrl = () => {
  if (process.env.VITE_API_URL) return process.env.VITE_API_URL;
  const envFile = new URL('../.env', import.meta.url);
  if (!existsSync(envFile)) return 'http://localhost:4000';
  const m = readFileSync(envFile, 'utf8').match(/^VITE_API_URL=(.+)$/m);
  return (m?.[1] ?? 'http://localhost:4000').trim();
};

const fetchSkillIcons = async () => {
  const url = `${readEnvUrl().replace(/\/$/, '')}/api/skills`;
  const res = await fetch(url, { signal: AbortSignal.timeout(90_000) });
  if (!res.ok) throw new Error(`${url} -> ${res.status}`);
  return (await res.json()).map((s) => s.icon).filter(Boolean);
};

const findIcon = async (name) => {
  const prefix = /^[A-Z][a-z]*/.exec(name)?.[0];
  for (const pack of PACKS[prefix] ?? []) {
    const mod = await import(`react-icons/${pack}`);
    if (typeof mod[name] === 'function') return mod[name];
  }
  return null;
};

let names;
try {
  names = [...new Set([...ALWAYS, ...(await fetchSkillIcons())])].sort();
} catch (err) {
  console.warn(`[icons] Backend'dan oʻqib boʻlmadi (${err.message}). Mavjud fayl oʻzgarishsiz qoldi.`);
  if (!existsSync(OUT)) writeFileSync(OUT, 'export const ICONS: Record<string, string> = {};\n');
  process.exit(0);
}

const icons = {};
for (const name of names) {
  const Icon = await findIcon(name);
  if (!Icon) {
    console.warn(`[icons] "${name}" hech bir paketda topilmadi, oʻtkazib yuborildi`);
    continue;
  }
  icons[name] = renderToStaticMarkup(createElement(Icon));
}

const body = Object.entries(icons)
  .map(([k, v]) => `  ${k}: ${JSON.stringify(v)},`)
  .join('\n');
writeFileSync(
  OUT,
  `// AVTOMATIK YARATILGAN: \`npm run icons\`. Qoʻlda tahrirlamang.\nexport const ICONS: Record<string, string> = {\n${body}\n};\n`,
);
console.log(`[icons] ${Object.keys(icons).length} ta ikonka yozildi: ${Object.keys(icons).join(', ')}`);
