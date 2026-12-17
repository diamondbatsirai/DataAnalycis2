import Link from 'next/link';
import { LogoMark } from '@/components/Logo';

export default function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center bg-navy px-6 text-center">
      <div>
        <LogoMark className="mx-auto h-14 w-14" />
        <p className="mt-6 text-sm font-bold uppercase tracking-widest text-teal">404</p>
        <h1 className="mt-2 text-3xl font-extrabold text-white">This page could not be found</h1>
        <p className="mt-3 text-slate-400">The link may be broken or the page may have moved.</p>
        <Link href="/" className="btn-primary mt-8">Back to home</Link>
      </div>
    </main>
  );
}
