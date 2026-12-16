import { useCallback, useEffect, useRef, useState } from 'react';
import { api } from './api/client';
import type { Project } from './api/types';
import { ContactSection, emptyForm, type FormState } from './components/ContactSection';
import { ExperienceAndStack } from './components/Experience';
import { Header } from './components/Header';
import { LoadingScreen } from './components/LoadingScreen';
import { Hero } from './components/Hero';
import { ProjectModal } from './components/ProjectModal';
import { Projects } from './components/Projects';
import { Reveal } from './components/Reveal';
import { useApi } from './hooks/useApi';
import { useI18n } from './lib/i18n';
import { yearsOfExperience } from './lib/utils';

const SITE_NAME = 'sanakulov-tech.uz';
const projectKey = (p: Project) => p.slug || p._id;
const paramKey = () => new URLSearchParams(window.location.search).get('project');

export default function App() {
  const { lang, t } = useI18n();
  const [retry, setRetry] = useState({ profile: 0, projects: 0, skills: 0, experience: 0 });
  const bump = (k: keyof typeof retry) => () => setRetry((r) => ({ ...r, [k]: r[k] + 1 }));

  // Hamma soʻrov parallel ketadi. Qaysi biri birinchi kelsa, oʻsha oʻz joyida darrov chiqadi,
  // kelmaganlarining oʻrnida skelet (yaltirab turuvchi shakl) turadi.
  const profile = useApi(() => api.profile(lang), [lang, retry.profile], { key: `profile:${lang}` });
  const projects = useApi(() => api.projects(lang), [lang, retry.projects], { key: `projects:${lang}` });
  const skills = useApi(() => api.skills(), [retry.skills], { key: 'skills' });
  const experience = useApi(() => api.experience(lang), [lang, retry.experience], { key: `experience:${lang}` });
  const contact = useApi(() => api.contact(), [], { key: 'contact' });

  // Toʻliq ekran animatsiyasi faqat hech qaysi maʼlumot hali kelmagan vaqtda turadi
  const nothingYet = [profile, projects, skills, experience, contact].every((r) => r.loading);

  const [selected, setSelected] = useState<{ project: Project; index: number } | null>(null);
  const [form, setForm] = useState<FormState>(emptyForm);
  const nameRef = useRef<HTMLInputElement>(null);
  const pushed = useRef(false); // modal ochilganda tarixga yozuv qoʻshilganmi

  const p = profile.data;
  const fullName = p ? `${p.ism} ${p.familyam}` : SITE_NAME;

  useEffect(() => {
    if (!p) return; // yuklanguncha index.html dagi sarlavha turadi
    document.title = `${fullName} — Software Engineer`;
    const desc = `${fullName}, Software Engineer. ${p.shior}`.slice(0, 160);
    const set = (sel: string, value: string) =>
      document.head.querySelector(sel)?.setAttribute('content', value);
    set('meta[name="description"]', desc);
    set('meta[property="og:title"]', `${fullName} — Software Engineer`);
    set('meta[property="og:description"]', desc);
    if (p.rasm) set('meta[property="og:image"]', p.rasm);
  }, [p, fullName]);

  const list = projects.data?.data;

  // Havola (?project=slug) boʻyicha modalni ochish: sahifa yuklanganda va orqaga/oldinga bosilganda
  useEffect(() => {
    if (!list) return;
    const sync = () => {
      const key = paramKey();
      const index = key ? list.findIndex((x) => projectKey(x) === key) : -1;
      setSelected(index >= 0 ? { project: list[index], index } : null);
    };
    sync();
    window.addEventListener('popstate', sync);
    return () => window.removeEventListener('popstate', sync);
  }, [list]);

  const openProject = (project: Project, index: number) => {
    setSelected({ project, index });
    history.pushState(null, '', `?project=${encodeURIComponent(projectKey(project))}${window.location.hash}`);
    pushed.current = true;
  };

  const closeModal = useCallback(() => {
    setSelected(null);
    if (!paramKey()) return;
    if (pushed.current) {
      pushed.current = false;
      history.back();
    } else {
      history.replaceState(null, '', window.location.pathname + window.location.hash);
    }
  }, []);

  const scrollToContact = (projectTitle?: string) => {
    if (selected) closeModal();
    if (projectTitle) setForm((f) => ({ ...f, message: t.prefill(projectTitle) }));
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
    setTimeout(() => nameRef.current?.focus({ preventScroll: true }), 350);
  };

  const skillList = skills.data ?? [];
  const years = experience.data ? yearsOfExperience(experience.data) : null;
  // null qiymat Hero'da skelet sifatida chiqadi
  const pending = (loading: boolean, v: string) => (loading ? null : v);
  const stats = [
    { label: t.statProjects, value: pending(projects.loading, String(projects.data?.pagination.total ?? '–')) },
    { label: t.statSkills, value: pending(skills.loading, String(skills.data?.length ?? '–')) },
    { label: t.statPositions, value: pending(experience.loading, String(experience.data?.length ?? '–')) },
    { label: t.statYears, value: pending(experience.loading, years ? `${years}+` : '–'), accent: true },
  ];

  return (
    <div className="min-h-screen bg-[#050505] text-[#F5F5F7]">
      <LoadingScreen visible={nothingYet} />
      <Header name={fullName} onContact={() => scrollToContact()} />

      <main>
        <Hero
          profile={p}
          loading={profile.loading}
          stats={stats}
          topSkills={skillList.slice(0, 4).map((s) => s.name)}
          contact={contact.data}
          contactLoading={contact.loading}
        />
        {profile.error && (
          <p role="alert" className="max-w-[1280px] mx-auto px-6 lg:px-10 -mt-8 mb-8 text-sm text-red-400">
            {t.loadError}: {profile.error.message === 'NETWORK' ? t.errNetwork : profile.error.message}{' '}
            <button type="button" onClick={bump('profile')} className="underline cursor-pointer">
              {t.retry}
            </button>
          </p>
        )}

        <Reveal>
        <Projects
          projects={projects.data?.data ?? []}
          loading={projects.loading}
          error={projects.error}
          onRetry={bump('projects')}
          onOpen={openProject}
        />
        </Reveal>

        <Reveal>
        <ExperienceAndStack
          experience={{ data: experience.data ?? [], loading: experience.loading, error: experience.error, onRetry: bump('experience') }}
          skills={{ data: skillList, loading: skills.loading, error: skills.error, onRetry: bump('skills') }}
        />
        </Reveal>

        <Reveal>
          <ContactSection contact={contact.data} contactLoading={contact.loading} form={form} setForm={setForm} nameRef={nameRef} />
        </Reveal>
      </main>

      <footer className="max-w-[1280px] mx-auto px-6 lg:px-10 py-8 border-t border-[#27272A] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#A1A1AA]">
        <span>
          © {new Date().getFullYear()} {fullName}
        </span>
        <span>{t.footerNote}</span>
      </footer>

      {selected && (
        <ProjectModal
          key={selected.project._id}
          project={selected.project}
          index={selected.index}
          onClose={closeModal}
          onDiscuss={scrollToContact}
        />
      )}
    </div>
  );
}
