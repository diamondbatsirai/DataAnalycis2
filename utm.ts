import 'server-only';
import { cookies } from 'next/headers';

export const UTM_COOKIE = 'daz_utm';

export async function readUtm() {
  try {
    const raw = (await cookies()).get(UTM_COOKIE)?.value;
    if (!raw) return {};
    const parsed = JSON.parse(decodeURIComponent(raw)) as Record<string, string>;
    const clip = (v?: string) => (v ? String(v).slice(0, 100) : null);
    return {
      utm_source: clip(parsed.utm_source),
      utm_medium: clip(parsed.utm_medium),
      utm_campaign: clip(parsed.utm_campaign),
    };
  } catch {
    return {};
  }
}
