'use client';
import Script from 'next/script';
import { usePathname, useSearchParams } from 'next/navigation';
import { Suspense, useEffect } from 'react';

const GA_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  }
}

/** Fires a GA4 event if Google Analytics is configured. Safe to call anywhere on the client. */
export function trackEvent(name: string, params: Record<string, unknown> = {}) {
  if (typeof window !== 'undefined' && window.gtag) window.gtag('event', name, params);
}

/** Stores first-touch UTM parameters for 30 days so forms can attribute conversions to campaigns. */
function UtmCapture() {
  const params = useSearchParams();
  useEffect(() => {
    const keys = ['utm_source', 'utm_medium', 'utm_campaign'] as const;
    const found = Object.fromEntries(keys.map((k) => [k, params.get(k)]).filter(([, v]) => v));
    if (Object.keys(found).length && !document.cookie.includes('daz_utm=')) {
      document.cookie = `daz_utm=${encodeURIComponent(JSON.stringify(found))}; path=/; max-age=${60 * 60 * 24 * 30}; samesite=lax`;
    }
  }, [params]);
  return null;
}

function PageViews() {
  const pathname = usePathname();
  const params = useSearchParams();
  useEffect(() => {
    if (!GA_ID || !window.gtag) return;
    const qs = params.toString();
    window.gtag('event', 'page_view', { page_path: pathname + (qs ? `?${qs}` : ''), page_location: window.location.href });
  }, [pathname, params]);
  return null;
}

export function Analytics() {
  return (
    <>
      <Suspense fallback={null}>
        <UtmCapture />
        {GA_ID ? <PageViews /> : null}
      </Suspense>
      {GA_ID ? (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
          <Script id="ga4" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('js',new Date());gtag('config','${GA_ID}',{send_page_view:false});`}
          </Script>
        </>
      ) : null}
    </>
  );
}

/** Renders nothing; fires a conversion event once when mounted (used on real success states only). */
export function TrackOnMount({ event, params }: { event: string; params?: Record<string, unknown> }) {
  useEffect(() => {
    trackEvent(event, params);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return null;
}
