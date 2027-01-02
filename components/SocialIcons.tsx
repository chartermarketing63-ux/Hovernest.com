import { SITE } from '@/lib/site';

const ICONS: Record<string, React.ReactNode> = {
  LinkedIn: <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45z" />,
  Instagram: <path d="M12 2.16c3.2 0 3.58.01 4.85.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.06.41 2.23.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.23-.22.56-.48.96-.9 1.38-.42.42-.82.68-1.38.9-.42.16-1.06.36-2.23.41-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.25-2.23-.41a3.7 3.7 0 0 1-1.38-.9 3.7 3.7 0 0 1-.9-1.38c-.16-.42-.36-1.06-.41-2.23C2.17 15.58 2.16 15.2 2.16 12s.01-3.58.07-4.85c.05-1.17.25-1.8.41-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.16 1.06-.36 2.23-.41C8.42 2.17 8.8 2.16 12 2.16zm0 3.68a6.16 6.16 0 1 0 0 12.32 6.16 6.16 0 0 0 0-12.32zm0 10.16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.4-11.85a1.44 1.44 0 1 0 0 2.88 1.44 1.44 0 0 0 0-2.88z" />,
  'X (Twitter)': <path d="M18.24 2.25h3.31l-7.23 8.26 8.5 11.24h-6.65l-5.21-6.82-5.97 6.82H1.68l7.73-8.84L1.25 2.25h6.83l4.71 6.23 5.45-6.23zm-1.16 17.52h1.83L7.08 4.13H5.12z" />,
  Email: <path d="M2 5.5A1.5 1.5 0 0 1 3.5 4h17A1.5 1.5 0 0 1 22 5.5v13a1.5 1.5 0 0 1-1.5 1.5h-17A1.5 1.5 0 0 1 2 18.5v-13zm2.2.5 7.8 6.1L19.8 6H4.2zM20 7.6l-7.4 5.8a1 1 0 0 1-1.2 0L4 7.6V18h16V7.6z" />,
};

type Props = { tone?: 'light' | 'dark'; only?: string[]; className?: string };

/** Round icon links to Hovernest's LinkedIn, Instagram, X and email. */
export default function SocialIcons({ tone = 'dark', only, className = '' }: Props) {
  const links = [
    ...SITE.socials.map((s) => ({ label: s.label, href: s.href, external: true })),
    { label: 'Email', href: `mailto:${SITE.email}`, external: false },
  ].filter((l) => !only || only.includes(l.label));
  return (
    <ul className={`social-icons social-icons--${tone} ${className}`}>
      {links.map((l) => (
        <li key={l.label}>
          <a
            href={l.href}
            aria-label={l.label === 'Email' ? `Email ${SITE.email}` : `Hovernest on ${l.label}`}
            title={l.label === 'Email' ? SITE.email : l.label}
            {...(l.external ? { target: '_blank', rel: 'noopener' } : {})}
          >
            <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden>{ICONS[l.label]}</svg>
          </a>
        </li>
      ))}
    </ul>
  );
}
