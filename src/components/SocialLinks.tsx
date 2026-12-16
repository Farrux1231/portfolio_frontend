import { Mail, Phone } from './icons';
import { SkillIcon } from './SkillIcon';
import type { Contact } from '../api/types';
import { linkedinHref, telegramHref } from '../lib/utils';

const cls =
  'w-11 h-11 inline-flex items-center justify-center rounded-lg border border-[#27272A] text-zinc-300 hover:border-[#F2B705] hover:text-[#F2B705] transition-colors';

export function SocialLinks({ contact }: { contact: Contact | null }) {
  if (!contact) return null;
  const links = [
    contact.telegram && { label: 'Telegram', href: telegramHref(contact.telegram), icon: <SkillIcon name="FaTelegram" className="w-[18px] h-[18px]" />, ext: true },
    contact.linkedin && { label: 'LinkedIn', href: linkedinHref(contact.linkedin), icon: <SkillIcon name="FaLinkedin" className="w-[18px] h-[18px]" />, ext: true },
    contact.email && { label: 'Email', href: `mailto:${contact.email}`, icon: <Mail className="w-[18px] h-[18px]" /> },
    contact.phone && { label: 'Tel', href: `tel:${contact.phone.replace(/[^\d+]/g, '')}`, icon: <Phone className="w-[18px] h-[18px]" /> },
  ].filter(Boolean) as { label: string; href: string; icon: React.ReactNode; ext?: boolean }[];

  if (!links.length) return null;
  return (
    <ul className="flex items-center gap-2">
      {links.map((l) => (
        <li key={l.label}>
          <a
            href={l.href}
            aria-label={l.label}
            title={l.label}
            className={cls}
            {...(l.ext && { target: '_blank', rel: 'noopener noreferrer' })}
          >
            {l.icon}
          </a>
        </li>
      ))}
    </ul>
  );
}
