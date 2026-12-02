import { supabase } from '@/lib/supabase';

export interface BrandProfile {
  user_id: string;
  brand_name: string;
  tone: string;
  audience: string;
  sample_posts: string;
  updated_at: string;
}

export type BrandProfileInput = Pick<BrandProfile, 'brand_name' | 'tone' | 'audience' | 'sample_posts'>;

/** Must match the CHECK constraints on the brand_profiles table. */
export const BRAND_LIMITS: Record<keyof BrandProfileInput, number> = {
  brand_name: 120,
  tone: 300,
  audience: 500,
  sample_posts: 6000,
};

export const TONE_PRESETS = ['Confident', 'Friendly', 'Witty', 'Inspirational', 'Professional', 'Playful', 'Bold', 'Warm', 'Straight-talking', 'Educational'];

export const EMPTY_BRAND: BrandProfileInput = { brand_name: '', tone: '', audience: '', sample_posts: '' };

export const hasBrandVoice = (p: BrandProfileInput | null | undefined) =>
  !!p && !!(p.brand_name.trim() || p.tone.trim() || p.audience.trim() || p.sample_posts.trim());

export async function getBrandProfile(): Promise<BrandProfile | null> {
  const { data: { session } } = await supabase.auth.getSession();
  if (!session) return null;
  const { data, error } = await supabase.from('brand_profiles').select('*').eq('user_id', session.user.id).maybeSingle();
  if (error) throw error;
  return (data as BrandProfile) ?? null;
}

export async function saveBrandProfile(input: BrandProfileInput): Promise<BrandProfile> {
  const { data: { session } } = await supabase.auth.getSession();
  if (!session) throw new Error('Please sign in to save your brand voice.');
  const row = {
    user_id: session.user.id,
    brand_name: input.brand_name.trim(),
    tone: input.tone.trim(),
    audience: input.audience.trim(),
    sample_posts: input.sample_posts.trim(),
    updated_at: new Date().toISOString(),
  };
  const { data, error } = await supabase.from('brand_profiles').upsert(row, { onConflict: 'user_id' }).select().single();
  if (error) throw error;
  return data as BrandProfile;
}

export async function deleteBrandProfile(): Promise<void> {
  const { data: { session } } = await supabase.auth.getSession();
  if (!session) return;
  const { error } = await supabase.from('brand_profiles').delete().eq('user_id', session.user.id);
  if (error) throw error;
}
