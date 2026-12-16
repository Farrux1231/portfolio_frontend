import { ArrowUpRight } from './icons';
import type { Project } from '../api/types';
import { useI18n } from '../lib/i18n';
import { hostOf, pad } from '../lib/utils';
import { ART_VARIANTS, VisualCanvas } from './VisualCanvas';
import { SafeImage } from './SafeImage';
import { Empty, ErrorBox } from './Status';

export const projectCover = (p: Project) => p.thumbnails[0] || p.photos[0] || p.logo;

export function Projects({
  projects,
  loading,
  error,
  onRetry,
  onOpen,
}: {
  projects: Project[];
  loading: boolean;
  error: Error | null;
  onRetry: () => void;
  onOpen: (p: Project, index: number) => void;
}) {
  const { t } = useI18n();

  return (
    <section id="projects" className="max-w-[1280px] mx-auto px-6 lg:px-10 py-16 border-t border-[#27272A]">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
        <div>
          <p className="text-xs font-mono-tabular text-[#F2B705] mb-2">{t.projectsEyebrow}</p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-white">{t.projectsTitle}</h2>
        </div>
        <p className="text-sm text-[#A1A1AA] tracking-[0.01em]">{t.projectsHint}</p>
      </div>

      {error ? (
        <ErrorBox error={error} onRetry={onRetry} />
      ) : loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" aria-busy="true">
          {[0, 1, 2, 3].map((i) => (
            <div
              key={i}
              className={`skeleton rounded-2xl aspect-[4/3] ${
                i === 0 ? 'lg:col-span-2 lg:row-span-2 lg:aspect-auto lg:min-h-[420px]' : i === 3 ? 'lg:col-span-2' : ''
              }`}
            />
          ))}
        </div>
      ) : projects.length === 0 ? (
        <Empty />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 fade-in">
          {projects.map((project, idx) => {
            const isHero = idx === 0 && projects.length > 2;
            const isWide = idx === 3;
            const cover = projectCover(project);
            return (
              <article
                key={project._id}
                className={`group rounded-2xl bg-[#111111] border border-[#27272A] overflow-hidden hover:border-zinc-500 transition-colors ${
                  isHero ? 'lg:col-span-2 lg:row-span-2' : isWide ? 'lg:col-span-2' : ''
                }`}
              >
                <button
                  type="button"
                  onClick={() => onOpen(project, idx)}
                  className="w-full h-full text-left flex flex-col cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2B705]"
                >
                  <div className={`relative w-full overflow-hidden ${isHero ? 'aspect-[16/10] lg:flex-1' : 'aspect-[4/3]'}`}>
                    <SafeImage
                      src={cover}
                      alt=""
                      loading="lazy"
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                      fallback={
                        <VisualCanvas
                          variant={ART_VARIANTS[idx % ART_VARIANTS.length]}
                          className="absolute inset-0 transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                        />
                      }
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent pointer-events-none" />
                    <div className="absolute bottom-4 left-5 right-5 flex items-end justify-between gap-4">
                      <div className="min-w-0">
                        <p className="text-xs font-mono-tabular text-[#F2B705] truncate">
                          {pad(idx + 1)}
                          {project.link ? ` · ${hostOf(project.link)}` : ''}
                        </p>
                        <h3 className="font-display text-xl sm:text-2xl font-semibold text-white mt-1">{project.name}</h3>
                      </div>
                      <ArrowUpRight className="w-5 h-5 text-zinc-300 group-hover:text-[#F2B705] shrink-0 transition-colors" aria-hidden="true" />
                    </div>
                  </div>
                </button>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
