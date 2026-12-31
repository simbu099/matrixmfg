import { Globe, MapPin, Phone } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import type { Lang } from '../context/LanguageContext';
import { SITE_INFO } from '../data/siteData';

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current" aria-hidden="true">
      <path d="M13.5 22v-8.2h2.8l.4-3.2h-3.2V8.5c0-.9.3-1.6 1.6-1.6h1.7V4c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.4H7.1v3.2h2.8V22h3.6z" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current" aria-hidden="true">
      <path d="M6.9 8.5H3.6V20h3.3V8.5zM5.2 3.8a1.9 1.9 0 1 0 0 3.8 1.9 1.9 0 0 0 0-3.8zM20.4 13.1c0-3.2-1.7-4.9-4.2-4.9-1.9 0-2.8 1.1-3.3 1.8V8.5H9.6c0 .9 0 11.5 0 11.5h3.3v-6.4c0-.3 0-.7.1-.9.3-.7.9-1.4 2-1.4 1.4 0 2 1.1 2 2.7V20h3.4v-6.9z" />
    </svg>
  );
}

function YouTubeIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
      <path d="M21.6 7.2a2.9 2.9 0 0 0-2-2.1C17.8 4.6 12 4.6 12 4.6s-5.8 0-7.6.5a2.9 2.9 0 0 0-2 2.1A30.4 30.4 0 0 0 2 12a30.4 30.4 0 0 0 .4 4.8 2.9 2.9 0 0 0 2 2.1c1.8.5 7.6.5 7.6.5s5.8 0 7.6-.5a2.9 2.9 0 0 0 2-2.1A30.4 30.4 0 0 0 22 12a30.4 30.4 0 0 0-.4-4.8zM10 15.1V8.9l5.2 3.1-5.2 3.1z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current" aria-hidden="true">
      <path d="M7.8 2h8.4A5.8 5.8 0 0 1 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8A5.8 5.8 0 0 1 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2zm0 2A3.8 3.8 0 0 0 4 7.8v8.4A3.8 3.8 0 0 0 7.8 20h8.4a3.8 3.8 0 0 0 3.8-3.8V7.8A3.8 3.8 0 0 0 16.2 4H7.8zm9.6 1.5a1.1 1.1 0 1 1 0 2.2 1.1 1.1 0 0 1 0-2.2zM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6z" />
    </svg>
  );
}

const SOCIAL_LINKS = [
  { label: 'Facebook', href: '#facebook', Icon: FacebookIcon },
  { label: 'LinkedIn', href: '#linkedin', Icon: LinkedInIcon },
  { label: 'YouTube', href: '#youtube', Icon: YouTubeIcon },
  { label: 'Instagram', href: '#instagram', Icon: InstagramIcon },
];

export default function TopBar() {
  const { lang, setLang, t } = useLanguage();

  return (
    <div className="bg-[var(--navy)] text-white/90 text-xs border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-between gap-4">
        <div className="flex items-center gap-x-5 min-w-0">
          <a
            href={`tel:${SITE_INFO.phone.replace(/\s+/g, '')}`}
            className="inline-flex items-center gap-1.5 hover:text-[var(--fresh-green)] transition-colors whitespace-nowrap"
          >
            <Phone className="w-3.5 h-3.5 text-[var(--fresh-green)] shrink-0" />
            <span>{SITE_INFO.phone}</span>
          </a>
          <span className="hidden sm:inline-flex items-center gap-1.5 text-white/80 whitespace-nowrap">
            <MapPin className="w-3.5 h-3.5 text-[var(--fresh-green)] shrink-0" />
            <span>{t.location}</span>
          </span>
        </div>

        <div className="flex items-center gap-3.5 shrink-0">
          <div className="hidden sm:flex items-center gap-2.5 text-white/85">
            {SOCIAL_LINKS.map(({ label, href, Icon }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                title={label}
                className="inline-flex items-center justify-center rounded-full p-1 hover:text-[var(--fresh-green)] hover:bg-white/10 hover:-translate-y-0.5 active:scale-90 transition-all duration-200"
              >
                <Icon />
              </a>
            ))}
          </div>

          <label className="inline-flex items-center gap-1 bg-white/10 hover:bg-white/15 rounded-full px-2.5 py-0.5 cursor-pointer transition-colors">
            <Globe className="w-3 h-3 text-[var(--fresh-green)]" />
            <select
              value={lang}
              onChange={(e) => setLang(e.target.value as Lang)}
              aria-label="Language selector"
              className="bg-transparent text-white text-[11px] font-medium focus:outline-none cursor-pointer"
            >
              <option value="EN" className="text-[var(--navy)]">EN</option>
              <option value="HI" className="text-[var(--navy)]">HI</option>
              <option value="TA" className="text-[var(--navy)]">TA</option>
            </select>
          </label>
        </div>
      </div>
    </div>
  );
}
