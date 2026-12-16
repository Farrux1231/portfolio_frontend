import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import type { Lang } from '../api/types';

const dict = {
  uz: {
    navProjects: 'Loyihalar',
    navExperience: 'Tajriba',
    navStack: 'Stek',
    navContact: 'Aloqa',
    navAria: 'Asosiy navigatsiya',
    connect: 'Bogʻlanish',
    viewProjects: 'Loyihalarni koʻrish',
    downloadResume: 'Rezyumeni yuklab olish',
    statProjects: 'Loyihalar',
    statSkills: 'Koʻnikmalar',
    statExperience: 'Ish tajribasi',
    statYears: 'Yillik tajriba',
    statPositions: 'Ish joylari',
    projectsEyebrow: '01. Ishlar',
    projectsTitle: 'Tanlangan loyihalar',
    projectsHint: 'Batafsil maʼlumot uchun loyihani oching',
    experienceEyebrow: '02. Tajriba',
    experienceTitle: 'Muhandislik faoliyati xronologiyasi',
    stackEyebrow: '03. Texnik stek',
    stackTitle: 'Koʻnikmalar va texnologiyalar',
    contactEyebrow: '04. Aloqa',
    contactTitle: 'Loyiha yoki hamkorlik uchun bogʻlaning',
    contactText: 'Xabaringizni qoldiring, imkon qadar tez javob beraman.',
    labelName: 'Ismingiz',
    labelPhone: 'Telefon',
    labelEmail: 'Email (ixtiyoriy)',
    labelMessage: 'Xabar',
    phName: 'Ism yoki jamoa',
    phPhone: '+998 90 123 45 67',
    phEmail: 'siz@kompaniya.uz',
    phMessage: 'Loyiha, vazifa yoki savolingiz...',
    send: 'Yuborish',
    sending: 'Yuborilmoqda...',
    sentTitle: 'Xabaringiz yuborildi',
    sentText: 'Rahmat! Tez orada siz bilan bogʻlanaman.',
    sendAnother: 'Yana xabar qoldirish',
    errNetwork: 'Serverga ulanib boʻlmadi. Internetni tekshirib, qayta urinib koʻring.',
    errGeneric: 'Xatolik yuz berdi. Qayta urinib koʻring.',
    errRateLimit: 'Juda koʻp xabar yuborildi. Birozdan keyin qayta urinib koʻring.',
    loadError: 'Maʼlumotni yuklab boʻlmadi',
    retry: 'Qayta urinish',
    empty: 'Hozircha maʼlumot yoʻq',
    close: 'Yopish',
    visit: 'Loyihaga oʻtish',
    photos: 'Rasmlar',
    discuss: 'Loyiha muhokamasi',
    discussQ: 'Ushbu loyiha boʻyicha savolingiz bormi?',
    prefill: (t: string) => `"${t}" loyihasiga oʻxshash loyiha boʻyicha murojaat.`,
    footerNote: 'Barcha huquqlar himoyalangan',
    langLabel: 'Til',
    menu: 'Menyu',
    copyLink: 'Havolani nusxalash',
    copied: 'Nusxalandi',
    levelSenior: 'Senior',
    levelMiddle: 'Middle',
    levelJunior: 'Junior',
    levelLanguage: 'Tillar',
    levelOther: 'Boshqa',
  },
  en: {
    navProjects: 'Projects',
    navExperience: 'Experience',
    navStack: 'Stack',
    navContact: 'Contact',
    navAria: 'Main navigation',
    connect: 'Get in touch',
    viewProjects: 'View projects',
    downloadResume: 'Download resume',
    statProjects: 'Projects',
    statSkills: 'Skills',
    statExperience: 'Work history',
    statYears: 'Years of experience',
    statPositions: 'Positions held',
    projectsEyebrow: '01. Work',
    projectsTitle: 'Selected projects',
    projectsHint: 'Open a project for more details',
    experienceEyebrow: '02. Experience',
    experienceTitle: 'Engineering timeline',
    stackEyebrow: '03. Tech stack',
    stackTitle: 'Skills and technologies',
    contactEyebrow: '04. Contact',
    contactTitle: 'Get in touch about a project or collaboration',
    contactText: 'Leave a message and I will get back to you as soon as I can.',
    labelName: 'Your name',
    labelPhone: 'Phone',
    labelEmail: 'Email (optional)',
    labelMessage: 'Message',
    phName: 'Name or team',
    phPhone: '+998 90 123 45 67',
    phEmail: 'you@company.com',
    phMessage: 'Your project, task or question...',
    send: 'Send',
    sending: 'Sending...',
    sentTitle: 'Message sent',
    sentText: 'Thank you! I will be in touch soon.',
    sendAnother: 'Send another message',
    errNetwork: 'Could not reach the server. Check your connection and try again.',
    errGeneric: 'Something went wrong. Please try again.',
    errRateLimit: 'Too many messages sent. Please try again later.',
    loadError: 'Could not load data',
    retry: 'Try again',
    empty: 'Nothing here yet',
    close: 'Close',
    visit: 'Visit project',
    photos: 'Photos',
    discuss: 'Discuss this project',
    discussQ: 'Have a question about this project?',
    prefill: (t: string) => `Inquiry about a project similar to "${t}".`,
    footerNote: 'All rights reserved',
    langLabel: 'Language',
    menu: 'Menu',
    copyLink: 'Copy link',
    copied: 'Copied',
    levelSenior: 'Senior',
    levelMiddle: 'Middle',
    levelJunior: 'Junior',
    levelLanguage: 'Languages',
    levelOther: 'Other',
  },
} as const;

export type Dict = (typeof dict)['uz'];

interface I18n {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: Dict;
}

const Ctx = createContext<I18n | null>(null);

const initialLang = (): Lang => {
  const saved = localStorage.getItem('lang');
  return saved === 'en' || saved === 'uz' ? saved : 'uz';
};

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(initialLang);

  useEffect(() => {
    localStorage.setItem('lang', lang);
    document.documentElement.lang = lang;
  }, [lang]);

  const value = useMemo(() => ({ lang, setLang, t: dict[lang] as Dict }), [lang]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useI18n() {
  const v = useContext(Ctx);
  if (!v) throw new Error('useI18n I18nProvider ichida ishlatilishi kerak');
  return v;
}
