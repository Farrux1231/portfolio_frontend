import { Download, Terminal } from './icons';
import { api } from '../api/client';
import type { Contact, Profile } from '../api/types';
import { useI18n } from '../lib/i18n';
import { SafeImage } from './SafeImage';
import { SocialLinks } from './SocialLinks';
import { VisualCanvas } from './VisualCanvas';

const ROLE = 'Software Engineer';

interface Stat {
  label: string;
  value: string | null;
  accent?: boolean;
}

export function Hero({
  profile,
  loading,
  stats,
  topSkills,
  contact,
  contactLoading,
}: {
  profile: Profile | null;
  loading: boolean;
  stats: Stat[];
  topSkills: string[];
  contact: Contact | null;
  contactLoading: boolean;
}) {
  const { t } = useI18n();

  return (
    <section id="hero" className="max-w-[1280px] mx-auto px-6 lg:px-10 pt-12 pb-16 lg:pt-20 lg:pb-20">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
        <div className="lg:col-span-5 flex flex-col justify-between py-2">
          <div className="space-y-6">
            {loading ? (
              <div className="space-y-5" aria-busy="true">
                <div className="skeleton h-4 w-48 rounded" />
                <div className="space-y-3">
                  <div className="skeleton h-10 sm:h-12 w-full rounded-lg" />
                  <div className="skeleton h-10 sm:h-12 w-4/5 rounded-lg" />
                  <div className="skeleton h-10 sm:h-12 w-3/5 rounded-lg" />
                </div>
                <div className="space-y-2.5">
                  <div className="skeleton h-4 w-full rounded" />
                  <div className="skeleton h-4 w-full rounded" />
                  <div className="skeleton h-4 w-2/3 rounded" />
                </div>
              </div>
            ) : (
              profile && (
                <div className="space-y-6 fade-in">
                  <p className="text-xs font-mono-tabular text-[#F2B705]">
                    {profile.ism} {profile.familyam} · {ROLE}
                  </p>
                  <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold leading-[1.06] tracking-tight text-white [text-wrap:balance]">
                    {profile.shior}
                  </h1>
                  <p className="text-base leading-relaxed tracking-[0.01em] text-[#A1A1AA] whitespace-pre-line">
                    {profile.aboutMe}
                  </p>
                </div>
              )
            )}
          </div>

          <div className="pt-10 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-[#F2B705] text-[#050505] font-semibold text-sm rounded-lg hover:bg-amber-400 transition-colors whitespace-nowrap min-h-[44px]"
            >
              <Terminal className="w-4 h-4" aria-hidden="true" />
              <span>{t.viewProjects}</span>
            </a>
            {profile?.resume && (
              <a
                href={api.resumeUrl}
                className="inline-flex items-center gap-2 px-5 py-3.5 text-sm font-medium text-zinc-200 border border-[#27272A] rounded-lg hover:border-zinc-500 transition-colors whitespace-nowrap min-h-[44px]"
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                {t.downloadResume}
              </a>
            )}
          </div>
          <div className="pt-6">
            {contactLoading ? (
              <div className="flex gap-2" aria-busy="true">
                {[0, 1, 2].map((i) => (
                  <div key={i} className="skeleton w-11 h-11 rounded-lg" />
                ))}
              </div>
            ) : (
              <div className="fade-in">
                <SocialLinks contact={contact} />
              </div>
            )}
          </div>
        </div>

        <div className="lg:col-span-7 min-h-[320px] lg:min-h-[450px]">
          <div className="relative w-full h-full min-h-[320px] rounded-2xl overflow-hidden border border-[#27272A] bg-[#111111]">
            {loading ? (
              <div className="skeleton absolute inset-0" aria-busy="true" />
            ) : (
              <SafeImage
                src={profile?.rasm}
                alt={profile ? `${profile.ism} ${profile.familyam}` : ''}
                className="absolute inset-0 w-full h-full object-cover object-top fade-in"
                fetchPriority="high"
                fallback={<VisualCanvas variant="workstation" className="absolute inset-0" />}
              />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />
            {topSkills.length > 0 && (
              <div className="absolute bottom-5 left-6 right-6 text-xs font-mono-tabular text-zinc-300 uppercase">
                {topSkills.join(' · ')}
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="mt-14 pt-8 border-t border-[#27272A] grid grid-cols-2 sm:grid-cols-4 gap-8">
        {stats.map((s) => (
          <div key={s.label}>
            {s.value === null ? (
              <div className="skeleton h-8 sm:h-9 w-24 rounded" aria-busy="true" />
            ) : (
              <p className={`font-display text-2xl sm:text-3xl font-semibold font-mono-tabular fade-in ${s.accent ? 'text-[#F2B705]' : 'text-white'}`}>
                {s.value}
              </p>
            )}
            <p className="text-xs text-[#A1A1AA] mt-1 tracking-[0.01em]">{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
