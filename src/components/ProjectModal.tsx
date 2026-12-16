import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Check, Link2, X } from './icons';
import type { Project } from '../api/types';
import { useI18n } from '../lib/i18n';
import { hostOf, pad } from '../lib/utils';
import { SafeImage } from './SafeImage';
import { ART_VARIANTS, VisualCanvas } from './VisualCanvas';

export function ProjectModal({
  project,
  index,
  onClose,
  onDiscuss,
}: {
  project: Project;
  index: number;
  onClose: () => void;
  onDiscuss: (title: string) => void;
}) {
  const { t } = useI18n();
  const images = project.photos.length ? project.photos : project.logo ? [project.logo] : [];
  const [active, setActive] = useState(0);
  const [copied, setCopied] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard ruxsat berilmagan */
    }
  };

  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null;
    const dialog = dialogRef.current;
    dialog?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') return onClose();
      if (e.key !== 'Tab' || !dialog) return;
      // Fokus modal ichida aylanib turadi
      const items = [...dialog.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), input, textarea, [tabindex]:not([tabindex="-1"])')];
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      const current = document.activeElement;
      if (e.shiftKey && (current === first || current === dialog)) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && current === last) {
        e.preventDefault();
        first.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
      // Yopilganda fokus modalni ochgan tugmaga qaytadi
      if (opener && document.contains(opener)) opener.focus();
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/75 backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightbox-title"
    >
      <div
        ref={dialogRef}
        tabIndex={-1}
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto outline-none bg-[#111111] text-[#F5F5F7] border border-[#27272A] rounded-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 px-6 py-5 border-b border-zinc-800">
          <div className="text-xs font-mono-tabular text-zinc-400">
            {pad(index + 1)}
            {project.link ? ` · ${hostOf(project.link)}` : ''}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.close}
            className="w-11 h-11 flex items-center justify-center rounded-full bg-zinc-900 text-zinc-200 border border-zinc-700 hover:border-[#F2B705] hover:text-[#F2B705] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 sm:p-8 space-y-8">
          <div className="space-y-3">
            <h2 id="lightbox-title" className="text-2xl sm:text-4xl font-semibold font-display tracking-tight [text-wrap:balance]">
              {project.name}
            </h2>
            <p className="text-base leading-relaxed max-w-2xl text-zinc-400 whitespace-pre-line">{project.izoh}</p>
          </div>

          <div className="space-y-3">
            <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl border border-zinc-800 bg-[#0A0A0C]">
              <SafeImage
                src={images[active]}
                alt={project.name}
                className="absolute inset-0 w-full h-full object-contain"
                fallback={<VisualCanvas variant={ART_VARIANTS[index % ART_VARIANTS.length]} className="absolute inset-0" />}
              />
            </div>
            {images.length > 1 && (
              <div className="flex gap-2 overflow-x-auto" role="group" aria-label={t.photos}>
                {images.map((src, i) => (
                  <button
                    key={src}
                    type="button"
                    onClick={() => setActive(i)}
                    aria-label={`${t.photos} ${i + 1}`}
                    aria-pressed={i === active}
                    className={`shrink-0 w-20 h-14 rounded-lg overflow-hidden border cursor-pointer ${
                      i === active ? 'border-[#F2B705]' : 'border-zinc-800 opacity-70 hover:opacity-100'
                    }`}
                  >
                    <SafeImage
                      src={project.thumbnails[i] || src}
                      alt=""
                      loading="lazy"
                      className="w-full h-full object-cover"
                      fallback={<span className="block w-full h-full bg-zinc-900" />}
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="pt-6 border-t border-zinc-800 flex flex-wrap items-center justify-between gap-4">
            <span className="text-sm text-zinc-400">{t.discussQ}</span>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={copyLink}
                className="inline-flex items-center gap-2 px-5 py-3 border border-[#27272A] text-zinc-200 rounded-lg hover:border-zinc-500 transition-colors whitespace-nowrap cursor-pointer"
              >
                {copied ? <Check className="w-4 h-4 text-[#F2B705]" aria-hidden="true" /> : <Link2 className="w-4 h-4" aria-hidden="true" />}
                <span role="status">{copied ? t.copied : t.copyLink}</span>
              </button>
              {project.link && (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 border border-[#27272A] text-zinc-200 rounded-lg hover:border-zinc-500 transition-colors whitespace-nowrap"
                >
                  <span>{t.visit}</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              )}
              <button
                type="button"
                onClick={() => onDiscuss(project.name)}
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#F2B705] text-[#050505] font-semibold rounded-lg hover:bg-amber-400 transition-colors whitespace-nowrap cursor-pointer"
              >
                <span>{t.discuss}</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
