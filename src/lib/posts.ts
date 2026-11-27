import { supabase } from '@/lib/supabase';

export const PLATFORMS = [
  { id: 'linkedin', label: 'LinkedIn' },
  { id: 'x', label: 'X' },
  { id: 'instagram', label: 'Instagram' },
  { id: 'tiktok', label: 'TikTok' },
] as const;
export type PlatformId = (typeof PLATFORMS)[number]['id'];
export const platformLabel = (id: string) => PLATFORMS.find((p) => p.id === id)?.label ?? id;

export const POST_STATUSES = ['draft', 'scheduled', 'published'] as const;
export type PostStatus = (typeof POST_STATUSES)[number];
export const STATUS_STYLES: Record<PostStatus, string> = {
  draft: 'bg-indigo-400/15 text-indigo-200 border-indigo-400/30',
  scheduled: 'bg-amber-400/15 text-amber-200 border-amber-400/30',
  published: 'bg-lime-400/15 text-lime-300 border-lime-400/30',
};

export const MAX_POST_LENGTH = 5000;

export interface Post {
  id: string;
  user_id: string;
  platform: PlatformId;
  content: string;
  status: PostStatus;
  scheduled_for: string | null;
  created_at: string;
}

export type PostUpdate = Partial<Pick<Post, 'platform' | 'content' | 'status' | 'scheduled_for'>>;

export async function listPosts(): Promise<Post[]> {
  const { data, error } = await supabase.from('posts').select('*').order('created_at', { ascending: false });
  if (error) throw error;
  return (data ?? []) as Post[];
}

export async function createDraft(platform: string, content: string): Promise<Post> {
  const { data: { session } } = await supabase.auth.getSession();
  if (!session) throw new Error('Please sign in to save posts.');
  const { data, error } = await supabase
    .from('posts')
    .insert({ user_id: session.user.id, platform, content: content.trim(), status: 'draft' })
    .select()
    .single();
  if (error) throw error;
  return data as Post;
}

export async function updatePost(id: string, patch: PostUpdate): Promise<Post> {
  const { data, error } = await supabase.from('posts').update(patch).eq('id', id).select().single();
  if (error) throw error;
  return data as Post;
}

export async function deletePost(id: string): Promise<void> {
  const { error } = await supabase.from('posts').delete().eq('id', id);
  if (error) throw error;
}

/** Convert an ISO timestamp to the value format used by <input type="datetime-local"> in local time. */
export function toLocalInput(iso: string | null): string {
  if (!iso) return '';
  const d = new Date(iso);
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

export function formatDateTime(iso: string) {
  return new Date(iso).toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' });
}
