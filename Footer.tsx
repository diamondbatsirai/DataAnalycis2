import Link from 'next/link';
import { Mail, MapPin, Phone } from 'lucide-react';
import { Logo } from './Logo';
import { SocialLinks } from './SocialLinks';
import type { Course, SiteSettings } from '@/lib/types';

export function Footer({ settings, courses }: { settings: SiteSettings; courses: Course[] }) {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-navy text-slate-300">
      <div className="container-x grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
        <div>
          <Logo light />
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-slate-400">
            Practical data analytics training and business intelligence consultancy, based in Zimbabwe.
          </p>
          <SocialLinks social={settings.social} className="mt-6" />
        </div>
        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider text-white">Company</h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            {[
              ['/about', 'About us'],
              ['/consultancy', 'Consultancy'],
              ['/projects', 'Projects'],
              ['/contact', 'Contact'],
              ['/login', 'Student login'],
            ].map(([href, label]) => (
              <li key={href}>
                <Link href={href} className="transition hover:text-teal">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider text-white">Courses</h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            {courses.slice(0, 6).map((c) => (
              <li key={c.id}>
                <Link href={`/courses/${c.slug}`} className="transition hover:text-teal">
                  {c.title}
                </Link>
              </li>
            ))}
            {courses.length === 0 && (
              <li>
                <Link href="/courses" className="hover:text-teal">
                  View all courses
                </Link>
              </li>
            )}
          </ul>
        </div>
        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider text-white">Get in touch</h3>
          <ul className="mt-4 space-y-3 text-sm">
            <li className="flex gap-3">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-teal" />
              <a href={`mailto:${settings.contact.email}`} className="hover:text-teal">
                {settings.contact.email}
              </a>
            </li>
            <li className="flex gap-3">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-teal" />
              <span>{settings.contact.phone}</span>
            </li>
            <li className="flex gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-teal" />
              <span>{settings.contact.location}</span>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-x flex flex-col gap-2 py-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} Data Analytics Zim. All rights reserved.</p>
          <p>Transforming data into intelligence.</p>
        </div>
      </div>
    </footer>
  );
}
