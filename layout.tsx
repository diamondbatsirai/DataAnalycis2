import type { Metadata, Viewport } from 'next';
import { Analytics } from '@/components/Analytics';
import { SITE_URL } from '@/lib/env';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Data Analytics Zim | Data Analytics Training & BI Consultancy in Zimbabwe',
    template: '%s | Data Analytics Zim',
  },
  description:
    'Practical data analytics training in Excel, Power BI, SQL and Python, plus business intelligence and analytics consultancy for organisations in Zimbabwe.',
  keywords: ['data analytics training Zimbabwe', 'Power BI course', 'Excel training', 'SQL course', 'Python data analysis', 'business intelligence Zimbabwe'],
  openGraph: {
    type: 'website',
    siteName: 'Data Analytics Zim',
    locale: 'en_ZW',
    url: SITE_URL,
  },
  twitter: { card: 'summary_large_image' },
  icons: { icon: '/icon.svg' },
  verification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    ? { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION }
    : undefined,
};

export const viewport: Viewport = { themeColor: '#101D36' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen font-sans">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
