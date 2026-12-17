import 'server-only';
import { redirect } from 'next/navigation';
import { cache } from 'react';
import { createClient } from './supabase/server';
import type { Profile } from './types';

export const getSessionProfile = cache(async () => {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { supabase, user: null, profile: null as Profile | null };
  const { data: profile } = await supabase.from('profiles').select('*').eq('id', user.id).maybeSingle();
  return { supabase, user, profile: (profile as Profile) ?? null };
});

export async function requireUser(next = '/portal') {
  const ctx = await getSessionProfile();
  if (!ctx.user) redirect(`/login?next=${encodeURIComponent(next)}`);
  if (ctx.profile && !ctx.profile.is_active) redirect('/login?error=suspended');
  return ctx as typeof ctx & { user: NonNullable<typeof ctx.user> };
}

export async function requireAdmin() {
  const ctx = await requireUser('/admin');
  if (ctx.profile?.role !== 'admin') redirect('/portal?error=admin-only');
  return ctx as typeof ctx & { profile: Profile };
}
