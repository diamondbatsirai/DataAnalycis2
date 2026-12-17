import 'server-only';
import { cache } from 'react';
import { isSupabaseConfigured } from './env';
import { DEFAULT_SETTINGS } from './defaults';
import { createPublicClient } from './supabase/public';
import type { Course, Project, SiteSettings } from './types';

export const getSettings = cache(async (): Promise<SiteSettings> => {
  if (!isSupabaseConfigured) return DEFAULT_SETTINGS;
  try {
    const { data, error } = await createPublicClient().from('site_settings').select('key, value');
    if (error || !data) return DEFAULT_SETTINGS;
    const merged: Record<string, unknown> = { ...DEFAULT_SETTINGS };
    for (const row of data) {
      const def = (DEFAULT_SETTINGS as Record<string, unknown>)[row.key];
      if (def && !Array.isArray(def) && typeof def === 'object' && row.value && typeof row.value === 'object') {
        merged[row.key] = { ...def, ...row.value };
      } else {
        merged[row.key] = row.value;
      }
    }
    return merged as SiteSettings;
  } catch {
    return DEFAULT_SETTINGS;
  }
});

export const getCourses = cache(async (): Promise<Course[]> => {
  if (!isSupabaseConfigured) return [];
  try {
    const { data } = await createPublicClient()
      .from('courses')
      .select('*')
      .eq('is_published', true)
      .order('sort_order')
      .order('title');
    return (data as Course[]) ?? [];
  } catch {
    return [];
  }
});

export const getCourse = cache(async (slug: string): Promise<Course | null> => {
  if (!isSupabaseConfigured) return null;
  try {
    const { data } = await createPublicClient()
      .from('courses')
      .select('*')
      .eq('slug', slug)
      .eq('is_published', true)
      .maybeSingle();
    return (data as Course) ?? null;
  } catch {
    return null;
  }
});

export const getProjects = cache(async (): Promise<Project[]> => {
  if (!isSupabaseConfigured) return [];
  try {
    const { data } = await createPublicClient()
      .from('projects')
      .select('*')
      .eq('is_published', true)
      .order('sort_order');
    return (data as Project[]) ?? [];
  } catch {
    return [];
  }
});
