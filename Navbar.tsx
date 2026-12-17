'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Menu, X, LayoutDashboard, LogIn } from 'lucide-react';
import { Logo } from './Logo';
import { cn } from '@/lib/utils';
import { createClient } from '@/lib/supabase/client';

const NAV = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/courses', label: 'Courses' },
  { href: '/consultancy', label: 'Consultancy' },
  { href: '/projects', label: 'Projects' },
  { href: '/contact', label: 'Contact' },
];

function useAuthState() {
  const [state, setState] = useState({ signedIn: false, isAdmin: false });
  useEffect(() => {
    if (!process.env.NEXT_PUBLIC_SUPABASE_URL) return;
    const supabase = createClient();
    let active = true;
    const load = async () => {
      const { data } = await supabase.auth.getUser();
      if (!data.user) return active && setState({ signedIn: false, isAdmin: false });
      const { data: p } = await supabase.from('profiles').select('role').eq('id', data.user.id).maybeSingle();
      if (active) setState({ signedIn: true, isAdmin: p?.role === 'admin' });
    };
    load();
    const { data: sub } = supabase.auth.onAuthStateChange(() => load());
    return () => {
      active = false;
      sub.subscription.unsubscribe();
    };
  }, []);
  return state;
}

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { signedIn, isAdmin } = useAuthState();

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const isActive = (href: string) => (href === '/' ? pathname === '/' : pathname.startsWith(href));
  const portalHref = isAdmin ? '/admin' : '/portal';

  return (
    <header
      className={cn(
        'sticky top-0 z-50 border-b transition-all duration-300',
        scrolled ? 'border-slate-200/80 bg-white/90 shadow-sm backdrop-blur-lg' : 'border-transparent bg-white',
      )}
    >
      <nav className="container-x flex h-[72px] items-center justify-between gap-6" aria-label="Main">
        <Logo />
        <ul className="hidden items-center gap-1 lg:flex">
          {NAV.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className={cn(
                  'relative rounded-lg px-3.5 py-2 text-sm font-semibold transition',
                  isActive(item.href) ? 'text-royal' : 'text-slate-600 hover:text-navy',
                )}
              >
                {item.label}
                {isActive(item.href) && <span className="absolute inset-x-3.5 -bottom-[1px] h-0.5 rounded-full bg-royal" />}
              </Link>
            </li>
          ))}
        </ul>
        <div className="hidden items-center gap-2 lg:flex">
          <Link href={signedIn ? portalHref : '/login'} className="btn-outline btn-sm py-2.5">
            {signedIn ? <LayoutDashboard className="h-4 w-4" /> : <LogIn className="h-4 w-4" />}
            {signedIn ? (isAdmin ? 'Admin' : 'My Portal') : 'Student Login'}
          </Link>
          <Link href="/register" className="btn-primary btn-sm py-2.5">
            Register Now
          </Link>
        </div>
        <button
          type="button"
          className="rounded-lg p-2 text-navy lg:hidden"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>
      {open && (
        <div className="border-t border-slate-100 bg-white lg:hidden">
          <ul className="container-x flex flex-col py-3">
            {NAV.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={cn(
                    'block rounded-lg px-3 py-3 text-base font-semibold',
                    isActive(item.href) ? 'bg-royal-50 text-royal' : 'text-navy',
                  )}
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li className="mt-3 grid grid-cols-2 gap-2">
              <Link href={signedIn ? portalHref : '/login'} className="btn-outline">
                {signedIn ? (isAdmin ? 'Admin' : 'My Portal') : 'Student Login'}
              </Link>
              <Link href="/register" className="btn-primary">
                Register Now
              </Link>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
