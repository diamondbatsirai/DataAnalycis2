import Link from 'next/link';
import { cn } from '@/lib/utils';

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={cn('h-9 w-9', className)} aria-hidden>
      <rect width="40" height="40" rx="10" fill="#2563EB" />
      <rect x="8.5" y="21" width="5" height="11" rx="1.5" fill="#fff" opacity=".75" />
      <rect x="17.5" y="15" width="5" height="17" rx="1.5" fill="#fff" opacity=".9" />
      <rect x="26.5" y="9" width="5" height="23" rx="1.5" fill="#14B8A6" />
      <path d="M8 15.5 18 10l6 3 8-6" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" opacity=".55" />
    </svg>
  );
}

export function Logo({ light = false, tagline = true, className }: { light?: boolean; tagline?: boolean; className?: string }) {
  return (
    <Link href="/" className={cn('group inline-flex items-center gap-2.5', className)} aria-label="Data Analytics Zim home">
      <LogoMark className="transition group-hover:rotate-[-4deg]" />
      <span className="leading-none">
        <span className={cn('block text-[15px] font-extrabold tracking-tight', light ? 'text-white' : 'text-navy')}>
          Data Analytics <span className="text-teal">Zim</span>
        </span>
        {tagline && (
          <span className={cn('mt-0.5 block whitespace-nowrap text-[10px] font-semibold uppercase tracking-[0.16em]', light ? 'text-slate-400' : 'text-slate-500')}>
            Training · BI · Consultancy
          </span>
        )}
      </span>
    </Link>
  );
}
