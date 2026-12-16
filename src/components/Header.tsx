import { useEffect, useState } from 'react';
import { Menu, X } from './icons';
import type { Lang } from '../api/types';
import { useActiveSection } from '../hooks/useActiveSection';
import { useI18n } from '../lib/i18n';

export function Header({ name, onContact }: { name: string; onContact: () => void }) {
  const { t, lang, setLang } = useI18n();
  const [open, setOpen] = useState(false);
  const active = useActiveSection(['projects', 'experience', 'stack', 'contact']);
  const links = [
    ['#projects', t.navProjects],
    ['#experience', t.navExperience],
    ['#stack', t.navStack],
    ['#contact', t.navContact],
  ];

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header className="border-b border-[#27272A] bg-[#050505]/90 backdrop-blur-md sticky top-0 z-30">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10 h-16 flex items-center justify-between gap-4 md:gap-8">
        <a href="#hero" className="flex items-baseline gap-3 whitespace-nowrap min-w-0">
          <span className="font-display text-lg font-semibold tracking-tight text-white truncate">{name}</span>
          <span className="hidden lg:inline text-xs font-mono-tabular text-[#F2B705]">Software Engineer</span>
        </a>

        <nav className="hidden md:flex items-center gap-8 text-sm text-[#A1A1AA]" aria-label={t.navAria}>
          {links.map(([href, label]) => (
            <a
              key={href}
              href={href}
              aria-current={active === href.slice(1) ? 'true' : undefined}
              className={`hover:text-white hover:underline underline-offset-4 transition-colors whitespace-nowrap ${
                active === href.slice(1) ? 'text-[#F2B705] underline' : ''
              }`}
            >
              {label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <div role="group" aria-label={t.langLabel} className="flex rounded-lg border border-[#27272A] overflow-hidden text-xs font-mono-tabular">
            {(['uz', 'en'] as Lang[]).map((l) => (
              <button
                key={l}
                type="button"
                onClick={() => setLang(l)}
                aria-pressed={lang === l}
                className={`px-2.5 py-2 uppercase cursor-pointer transition-colors ${
                  lang === l ? 'bg-[#F2B705] text-[#050505] font-semibold' : 'text-[#A1A1AA] hover:text-white'
                }`}
              >
                {l}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={onContact}
            className="hidden md:block px-4 py-2 bg-[#F2B705] text-[#050505] text-xs font-semibold rounded-lg hover:bg-amber-400 transition-colors whitespace-nowrap cursor-pointer min-h-[40px]"
          >
            {t.connect}
          </button>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? t.close : t.menu}
            className="md:hidden w-10 h-10 inline-flex items-center justify-center rounded-lg border border-[#27272A] text-zinc-200 cursor-pointer"
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-menu" aria-label={t.navAria} className="md:hidden border-t border-[#27272A] bg-[#050505] px-6 py-4 flex flex-col">
          {links.map(([href, label]) => (
            <a
              key={href}
              href={href}
              onClick={() => setOpen(false)}
              aria-current={active === href.slice(1) ? 'true' : undefined}
              className={`py-3 text-base border-b border-[#27272A] hover:text-[#F2B705] ${
                active === href.slice(1) ? 'text-[#F2B705]' : 'text-zinc-200'
              }`}
            >
              {label}
            </a>
          ))}
          <button
            type="button"
            onClick={() => {
              setOpen(false);
              onContact();
            }}
            className="mt-4 px-4 py-3 bg-[#F2B705] text-[#050505] text-sm font-semibold rounded-lg cursor-pointer min-h-[44px]"
          >
            {t.connect}
          </button>
        </nav>
      )}
    </header>
  );
}
