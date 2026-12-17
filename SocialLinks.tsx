import { cn } from '@/lib/utils';
import type { SiteSettings } from '@/lib/types';

const ICONS: Record<string, string> = {
  linkedin: 'M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.75h4V21H3V9.75Zm6.5 0h3.83v1.54h.06c.53-1 1.84-2.06 3.79-2.06 4.05 0 4.8 2.67 4.8 6.13V21h-4v-5.02c0-1.2-.02-2.74-1.67-2.74-1.67 0-1.93 1.3-1.93 2.65V21h-4V9.75Z',
  facebook: 'M13.5 21v-7.5h2.53l.38-2.94H13.5V8.7c0-.85.24-1.43 1.46-1.43h1.56V4.64A20.9 20.9 0 0 0 14.25 4.5c-2.25 0-3.79 1.37-3.79 3.9v2.16H7.92v2.94h2.54V21h3.04Z',
  instagram: 'M12 7.38a4.62 4.62 0 1 0 0 9.24 4.62 4.62 0 0 0 0-9.24Zm0 7.62a3 3 0 1 1 0-6 3 3 0 0 1 0 6Zm5.88-7.8a1.08 1.08 0 1 1-2.16 0 1.08 1.08 0 0 1 2.16 0ZM21 7.3c-.05-1.44-.38-2.72-1.44-3.77C18.5 2.47 17.22 2.15 15.79 2.08 14.31 2 9.69 2 8.21 2.08 6.78 2.15 5.5 2.47 4.44 3.53 3.38 4.58 3.05 5.86 2.98 7.3c-.08 1.48-.08 5.92 0 7.4.07 1.44.4 2.72 1.46 3.77 1.06 1.06 2.34 1.38 3.77 1.45 1.48.08 6.1.08 7.58 0 1.43-.07 2.71-.39 3.77-1.45 1.06-1.05 1.39-2.33 1.44-3.77.09-1.48.09-5.92 0-7.4Z',
  x: 'M17.75 3h3.07l-6.7 7.66L22 21h-6.17l-4.83-6.32L5.47 21H2.4l7.17-8.2L2 3h6.33l4.37 5.77L17.75 3Zm-1.08 16.2h1.7L7.4 4.73H5.58L16.67 19.2Z',
  youtube: 'M21.58 7.19a2.5 2.5 0 0 0-1.76-1.77C18.27 5 12 5 12 5s-6.27 0-7.82.42A2.5 2.5 0 0 0 2.42 7.2C2 8.75 2 12 2 12s0 3.25.42 4.81a2.5 2.5 0 0 0 1.76 1.77C5.73 19 12 19 12 19s6.27 0 7.82-.42a2.5 2.5 0 0 0 1.76-1.77C22 15.25 22 12 22 12s0-3.25-.42-4.81ZM10 15V9l5.2 3-5.2 3Z',
};
const LABELS: Record<string, string> = { linkedin: 'LinkedIn', facebook: 'Facebook', instagram: 'Instagram', x: 'X', youtube: 'YouTube' };

export function SocialLinks({ social, className, dark = false }: { social: SiteSettings['social']; className?: string; dark?: boolean }) {
  const entries = Object.entries(social).filter(([k, v]) => v && ICONS[k]);
  if (!entries.length) return null;
  return (
    <ul className={cn('flex gap-2', className)}>
      {entries.map(([k, href]) => (
        <li key={k}>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={LABELS[k]}
            className={cn(
              'grid h-9 w-9 place-items-center rounded-lg transition',
              dark ? 'bg-mist text-navy hover:bg-royal hover:text-white' : 'bg-white/5 text-slate-300 hover:bg-teal hover:text-navy',
            )}
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden>
              <path d={ICONS[k]} />
            </svg>
          </a>
        </li>
      ))}
    </ul>
  );
}
