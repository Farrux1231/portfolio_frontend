import { useState, type RefObject } from 'react';
import { Check } from './icons';
import { api, ApiError } from '../api/client';
import type { Contact } from '../api/types';
import { useI18n } from '../lib/i18n';
import { linkedinHref, telegramHref } from '../lib/utils';

export interface FormState {
  name: string;
  phone: string;
  email: string;
  message: string;
}

export const emptyForm: FormState = { name: '', phone: '', email: '', message: '' };

const inputCls =
  'w-full px-3.5 py-2.5 text-sm rounded-lg bg-[#050505] border border-[#27272A] text-white focus:outline-none focus:border-[#F2B705]';

export function ContactSection({
  contact,
  contactLoading,
  form,
  setForm,
  nameRef,
}: {
  contact: Contact | null;
  contactLoading: boolean;
  form: FormState;
  setForm: (f: FormState) => void;
  nameRef: RefObject<HTMLInputElement | null>;
}) {
  const { t } = useI18n();
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');
  const [trap, setTrap] = useState(''); // honeypot: odam koʻrmaydi, botlar toʻldiradi

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (trap) {
      // Bot: muvaffaqiyatli koʻrinadi, lekin hech narsa yuborilmaydi
      setSent(true);
      setForm(emptyForm);
      return;
    }
    setSending(true);
    setError('');
    try {
      await api.sendMessage({
        name: form.name.trim(),
        phone: form.phone.trim(),
        message: form.message.trim(),
        ...(form.email.trim() && { email: form.email.trim() }),
      });
      setSent(true);
      setForm(emptyForm);
    } catch (err) {
      if (err instanceof ApiError) {
        setError(err.status === 0 ? t.errNetwork : err.status === 429 ? t.errRateLimit : err.message || t.errGeneric);
      } else {
        setError(t.errGeneric);
      }
    } finally {
      setSending(false);
    }
  };

  const set = (k: keyof FormState) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm({ ...form, [k]: e.target.value });

  const items: { label: string; text: string; href?: string }[] = [];
  if (contact?.email) items.push({ label: 'Email', text: contact.email, href: `mailto:${contact.email}` });
  if (contact?.phone) items.push({ label: 'Tel', text: contact.phone, href: `tel:${contact.phone.replace(/[^\d+]/g, '')}` });
  if (contact?.telegram) items.push({ label: 'Telegram', text: contact.telegram, href: telegramHref(contact.telegram) });
  if (contact?.linkedin) items.push({ label: 'LinkedIn', text: contact.linkedin, href: linkedinHref(contact.linkedin) });

  return (
    <section id="contact" className="max-w-[1280px] mx-auto px-6 lg:px-10 py-16 border-t border-[#27272A]">
      <div className="bg-[#111111] border border-[#27272A] rounded-2xl p-8 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-5 space-y-4">
          <p className="text-xs font-mono-tabular text-[#F2B705]">{t.contactEyebrow}</p>
          <h2 className="font-display text-3xl font-semibold tracking-tight text-white [text-wrap:balance]">{t.contactTitle}</h2>
          <p className="text-sm leading-relaxed tracking-[0.01em] text-[#A1A1AA]">{t.contactText}</p>
          {contactLoading && (
            <div className="pt-2 space-y-2.5" aria-busy="true">
              <div className="skeleton h-4 w-56 rounded" />
              <div className="skeleton h-4 w-44 rounded" />
              <div className="skeleton h-4 w-52 rounded" />
            </div>
          )}
          {items.length > 0 && (
            <ul className="pt-2 fade-in space-y-1.5 text-sm font-mono-tabular text-zinc-200">
              {items.map((i) => (
                <li key={i.label}>
                  <span className="text-[#A1A1AA] inline-block w-20">{i.label}</span>
                  <a href={i.href} target="_blank" rel="noopener noreferrer" className="hover:text-[#F2B705] break-all">
                    {i.text}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="lg:col-span-7">
          {sent ? (
            <div className="p-6 rounded-xl bg-[#050505] border border-[#27272A] space-y-3" role="status">
              <div className="inline-flex items-center gap-2 text-sm font-semibold text-[#F2B705]">
                <Check className="w-4 h-4" aria-hidden="true" />
                <span>{t.sentTitle}</span>
              </div>
              <p className="text-sm text-[#A1A1AA]">{t.sentText}</p>
              <button
                type="button"
                onClick={() => setSent(false)}
                className="text-xs font-medium text-white underline underline-offset-4 cursor-pointer"
              >
                {t.sendAnother}
              </button>
            </div>
          ) : (
            <form onSubmit={onSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="c-name" className="block text-xs text-[#A1A1AA] mb-1.5">{t.labelName}</label>
                  <input ref={nameRef} id="c-name" type="text" required maxLength={100} value={form.name} onChange={set('name')} placeholder={t.phName} className={inputCls} />
                </div>
                <div>
                  <label htmlFor="c-phone" className="block text-xs text-[#A1A1AA] mb-1.5">{t.labelPhone}</label>
                  <input id="c-phone" type="tel" required pattern="[+\d\s()\-]{5,30}" value={form.phone} onChange={set('phone')} placeholder={t.phPhone} className={inputCls} />
                </div>
              </div>
              <div>
                <label htmlFor="c-email" className="block text-xs text-[#A1A1AA] mb-1.5">{t.labelEmail}</label>
                <input id="c-email" type="email" maxLength={120} value={form.email} onChange={set('email')} placeholder={t.phEmail} className={inputCls} />
              </div>
              <div>
                <label htmlFor="c-message" className="block text-xs text-[#A1A1AA] mb-1.5">{t.labelMessage}</label>
                <textarea id="c-message" rows={4} required maxLength={2000} value={form.message} onChange={set('message')} placeholder={t.phMessage} className={inputCls} />
              </div>
              <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
                <label htmlFor="c-website">Website</label>
                <input id="c-website" type="text" name="website" tabIndex={-1} autoComplete="off" value={trap} onChange={(e) => setTrap(e.target.value)} />
              </div>
              {error && (
                <p role="alert" className="text-sm text-red-400">{error}</p>
              )}
              <button
                type="submit"
                disabled={sending}
                className="px-6 py-3 bg-[#F2B705] text-[#050505] text-sm font-semibold rounded-lg hover:bg-amber-400 transition-colors cursor-pointer min-h-[44px] disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {sending ? t.sending : t.send}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
