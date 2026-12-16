import type { Experience as Exp, Skill } from '../api/types';
import { useI18n } from '../lib/i18n';
import { levelGroup, type LevelGroup } from '../lib/utils';
import { Empty, ErrorBox } from './Status';
import { SkillIcon } from './SkillIcon';

interface Slice<T> {
  data: T[];
  loading: boolean;
  error: Error | null;
  onRetry: () => void;
}

const GROUP_ORDER: LevelGroup[] = ['senior', 'middle', 'junior', 'language', 'other'];
const GROUP_DOTS: Record<LevelGroup, number> = { senior: 3, middle: 2, junior: 1, language: 0, other: 0 };

function Dots({ n }: { n: number }) {
  if (!n) return null;
  return (
    <span className="inline-flex gap-1" aria-hidden="true">
      {[0, 1, 2].map((i) => (
        <span key={i} className={`w-1.5 h-1.5 rounded-full ${i < n ? 'bg-[#F2B705]' : 'bg-[#27272A]'}`} />
      ))}
    </span>
  );
}

export function ExperienceAndStack({ experience, skills }: { experience: Slice<Exp>; skills: Slice<Skill> }) {
  const { t } = useI18n();

  return (
    <section id="experience" className="max-w-[1280px] mx-auto px-6 lg:px-10 py-16 border-t border-[#27272A]">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-7">
          <p className="text-xs font-mono-tabular text-[#F2B705] mb-2">{t.experienceEyebrow}</p>
          <h2 className="font-display text-3xl font-semibold tracking-tight text-white mb-8">{t.experienceTitle}</h2>

          {experience.error ? (
            <ErrorBox error={experience.error} onRetry={experience.onRetry} />
          ) : experience.loading ? (
            <div className="space-y-3" aria-busy="true">
              {[0, 1, 2].map((i) => (
                <div key={i} className="skeleton h-16 rounded-lg" />
              ))}
            </div>
          ) : experience.data.length === 0 ? (
            <Empty />
          ) : (
            <div className="border-t border-[#27272A] fade-in">
              {experience.data.map((item) => (
                <div key={item._id} className="py-4 border-b border-[#27272A] grid grid-cols-12 gap-x-4 gap-y-2 items-start text-sm">
                  <span className="col-span-12 sm:col-span-3 font-mono-tabular text-xs text-[#A1A1AA] pt-0.5">{item.year}</span>
                  <div className="col-span-12 sm:col-span-9">
                    <p className="font-medium text-white">{item.name}</p>
                    <p className="text-xs text-[#F2B705] mt-0.5">{item.work}</p>
                    <p className="text-xs text-[#A1A1AA] mt-2 leading-relaxed whitespace-pre-line">{item.qisqaIzoh}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div id="stack" className="lg:col-span-5 self-start bg-[#111111] border border-[#27272A] rounded-2xl p-7 space-y-6">
          <div>
            <p className="text-xs font-mono-tabular text-[#F2B705] mb-2">{t.stackEyebrow}</p>
            <h3 className="font-display text-2xl font-semibold text-white">{t.stackTitle}</h3>
          </div>

          {skills.error ? (
            <ErrorBox error={skills.error} onRetry={skills.onRetry} />
          ) : skills.loading ? (
            <div className="flex flex-wrap gap-2" aria-busy="true">
              {[0, 1, 2, 3, 4, 5].map((i) => (
                <div key={i} className="skeleton h-9 w-24 rounded-lg" />
              ))}
            </div>
          ) : skills.data.length === 0 ? (
            <Empty />
          ) : (
            <div className="space-y-5 fade-in">
              {GROUP_ORDER.map((g) => {
                const items = skills.data.filter((s) => levelGroup(s.level) === g);
                if (!items.length) return null;
                const title = {
                  senior: t.levelSenior,
                  middle: t.levelMiddle,
                  junior: t.levelJunior,
                  language: t.levelLanguage,
                  other: t.levelOther,
                }[g];
                return (
                  <div key={g}>
                    <p className="flex items-center gap-2 text-xs font-mono-tabular text-[#A1A1AA] mb-2.5">
                      <Dots n={GROUP_DOTS[g]} />
                      <span className="uppercase">{title}</span>
                    </p>
                    <ul className="flex flex-wrap gap-2">
                      {items.map((s) => (
                        <li
                          key={s._id}
                          className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-[#050505] border border-[#27272A] text-sm text-white"
                        >
                          <SkillIcon name={s.icon} className="w-4 h-4 text-[#F2B705] shrink-0" />
                          <span>{s.name}</span>
                          {(g === 'language' || g === 'other') && s.level && (
                            <span className="font-mono-tabular text-xs text-[#A1A1AA]">{s.level}</span>
                          )}
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
