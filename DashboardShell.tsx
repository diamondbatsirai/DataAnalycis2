'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import {
  ArrowLeftRight, BookOpen, ClipboardList, FolderKanban, Globe, Inbox, LayoutDashboard, LogOut, Megaphone, Menu, Settings, UserRound, Users,
} from 'lucide-react';

const ICONS = { BookOpen, ClipboardList, FolderKanban, Inbox, LayoutDashboard, Megaphone, Settings, UserRound, Users };
const Icons = { ...ICONS, ArrowLeftRight, Globe, LogOut, Menu };
import { Logo } from './Logo';
import { cn } from '@/lib/utils';

export type NavItem = { href: string; label: string; icon: keyof typeof ICONS; badge?: number };

export function DashboardShell({
  nav,
  user,
  area,
  children,
  extraLink,
}: {
  nav: NavItem[];
  user: { name: string; email: string; role: string };
  area: string;
  children: React.ReactNode;
  extraLink?: { href: string; label: string };
}) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [pathname]);
  const root = nav[0]?.href;
  const active = (href: string) => (href === root ? pathname === href : pathname.startsWith(href));
  const initials = (user.name || user.email).split(/[\s@]/).filter(Boolean).map((p) => p[0]?.toUpperCase()).slice(0, 2).join('');

  const sidebar = (
    <div className="flex h-full flex-col">
      <div className="px-5 py-5"><Logo light tagline={false} /></div>
      <p className="px-6 pb-2 text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500">{area}</p>
      <nav className="flex-1 space-y-1 px-3" aria-label={area}>
        {nav.map((item) => {
          const Icon = ICONS[item.icon];
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition',
                active(item.href) ? 'bg-royal text-white shadow-sm' : 'text-slate-300 hover:bg-white/5 hover:text-white',
              )}
            >
              <Icon className="h-[18px] w-[18px]" />
              {item.label}
              {item.badge ? <span className="ml-auto rounded-full bg-teal px-2 py-0.5 text-[10px] font-bold text-navy">{item.badge}</span> : null}
            </Link>
          );
        })}
      </nav>
      <div className="space-y-1 border-t border-white/10 p-3">
        {extraLink && (
          <Link href={extraLink.href} className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold text-slate-300 hover:bg-white/5 hover:text-white">
            <Icons.ArrowLeftRight className="h-[18px] w-[18px]" /> {extraLink.label}
          </Link>
        )}
        <Link href="/" className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold text-slate-300 hover:bg-white/5 hover:text-white">
          <Icons.Globe className="h-[18px] w-[18px]" /> View website
        </Link>
        <form action="/auth/signout" method="post">
          <button className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold text-slate-300 hover:bg-white/5 hover:text-white">
            <Icons.LogOut className="h-[18px] w-[18px]" /> Sign out
          </button>
        </form>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-mist">
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 bg-navy lg:block">{sidebar}</aside>
      {open && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button className="absolute inset-0 bg-navy/60" aria-label="Close menu" onClick={() => setOpen(false)} />
          <aside className="absolute inset-y-0 left-0 w-72 bg-navy">{sidebar}</aside>
        </div>
      )}
      <div className="lg:pl-64">
        <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b border-slate-200 bg-white/90 px-4 backdrop-blur sm:px-8">
          <button className="rounded-lg p-2 lg:hidden" aria-label="Open menu" onClick={() => setOpen(true)}>
            <Icons.Menu className="h-5 w-5" />
          </button>
          <div className="ml-auto flex items-center gap-3">
            <div className="hidden text-right sm:block">
              <p className="text-sm font-bold leading-tight text-navy">{user.name || user.email}</p>
              <p className="text-xs capitalize text-slate-500">{user.role}</p>
            </div>
            <div className="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-royal to-teal text-sm font-bold text-white">{initials}</div>
          </div>
        </header>
        <main className="px-4 py-8 sm:px-8">{children}</main>
      </div>
    </div>
  );
}

export function PageTitle({ title, intro, actions }: { title: string; intro?: string; actions?: React.ReactNode }) {
  return (
    <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h1 className="text-2xl font-extrabold sm:text-3xl">{title}</h1>
        {intro && <p className="mt-1 text-slate-600">{intro}</p>}
      </div>
      {actions && <div className="flex flex-wrap gap-2">{actions}</div>}
    </div>
  );
}
