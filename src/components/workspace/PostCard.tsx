import React, { useState } from 'react';
import { Pencil, Trash2, CalendarClock, Loader2, X, Check, CalendarX, CheckCircle2 } from 'lucide-react';
import {
  PLATFORMS, STATUS_STYLES, MAX_POST_LENGTH, platformLabel, platformColors, toLocalInput, formatDateTime,
  type Post, type PostUpdate,
} from '@/lib/posts';

interface Props {
  post: Post;
  onUpdate: (id: string, patch: PostUpdate) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
}

const fieldCls = 'rounded-xl border border-white/15 bg-slate-900 px-3 py-2 text-sm text-white focus:outline-none focus:ring-2 focus:ring-lime-400/60';

const PostCard: React.FC<Props> = ({ post, onUpdate, onDelete }) => {
  const [mode, setMode] = useState<'view' | 'edit' | 'schedule' | 'confirmDelete'>('view');
  const [content, setContent] = useState(post.content);
  const [platform, setPlatform] = useState<string>(post.platform);
  const [when, setWhen] = useState(toLocalInput(post.scheduled_for));
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const run = async (fn: () => Promise<void>) => {
    setBusy(true); setError('');
    try { await fn(); setMode('view'); }
    catch (e) { setError(e instanceof Error ? e.message : 'Something went wrong'); }
    finally { setBusy(false); }
  };

  const saveEdit = () => {
    if (!content.trim()) return setError('Content cannot be empty.');
    run(() => onUpdate(post.id, { content: content.trim(), platform: platform as Post['platform'] }));
  };

  const saveSchedule = () => {
    if (!when) return setError('Pick a date and time.');
    const date = new Date(when);
    if (isNaN(date.getTime())) return setError('Invalid date.');
    if (date.getTime() <= Date.now()) return setError('Choose a time in the future.');
    run(() => onUpdate(post.id, { scheduled_for: date.toISOString(), status: 'scheduled' }));
  };

  const cancel = () => {
    setContent(post.content); setPlatform(post.platform); setWhen(toLocalInput(post.scheduled_for));
    setError(''); setMode('view');
  };

  const minLocal = toLocalInput(new Date(Date.now() + 60_000).toISOString());

  return (
    <article className="flex flex-col rounded-2xl border border-white/10 bg-white/[0.04] p-5 transition hover:border-violet-400/30">
      <header className="flex flex-wrap items-center gap-2">
        <span className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-semibold ${platformColors(post.platform).badge}`}>
          <span className={`h-1.5 w-1.5 rounded-full ${platformColors(post.platform).dot}`} />{platformLabel(post.platform)}
        </span>
        <span className={`rounded-full border px-2.5 py-0.5 text-xs font-medium capitalize ${STATUS_STYLES[post.status]}`}>{post.status}</span>
        <span className="ml-auto text-xs text-indigo-300/70">Created {formatDateTime(post.created_at)}</span>
      </header>

      {mode === 'edit' ? (
        <div className="mt-4 space-y-3">
          <select value={platform} onChange={(e) => setPlatform(e.target.value)} className={fieldCls} aria-label="Platform">
            {PLATFORMS.map((p) => <option key={p.id} value={p.id}>{p.label}</option>)}
          </select>
          <textarea value={content} onChange={(e) => setContent(e.target.value)} rows={7} maxLength={MAX_POST_LENGTH}
            className={`${fieldCls} w-full resize-y leading-relaxed`} aria-label="Post content" />
          <p className="text-right text-xs text-indigo-300/70">{content.length}/{MAX_POST_LENGTH}</p>
        </div>
      ) : (
        <p className="mt-4 flex-1 whitespace-pre-wrap text-sm leading-relaxed text-indigo-50">{post.content}</p>
      )}

      {(post.scheduled_for || post.published_at) && mode !== 'schedule' && (
        <div className="mt-4 flex flex-wrap gap-x-5 gap-y-1.5 text-xs">
          {post.scheduled_for && (
            <p className={`flex items-center gap-2 ${post.status === 'published' ? 'text-indigo-300/70' : 'text-amber-200'}`}>
              <CalendarClock className="h-4 w-4" />
              {post.status === 'published' ? 'Was scheduled for' : 'Scheduled for'} {formatDateTime(post.scheduled_for)}
            </p>
          )}
          {post.status === 'published' && post.published_at && (
            <p className="flex items-center gap-2 text-lime-300">
              <CheckCircle2 className="h-4 w-4" />Published {formatDateTime(post.published_at)}
            </p>
          )}
        </div>
      )}

      {mode === 'schedule' && (
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <label htmlFor={`when-${post.id}`} className="text-xs text-indigo-200">Publish at</label>
          <input id={`when-${post.id}`} type="datetime-local" value={when} min={minLocal} onChange={(e) => setWhen(e.target.value)}
            className={`${fieldCls} [color-scheme:dark]`} />
        </div>
      )}

      {error && <p className="mt-3 text-sm text-rose-300">{error}</p>}

      <footer className="mt-5 flex flex-wrap items-center gap-2 border-t border-white/10 pt-4">
        {mode === 'view' && (
          <>
            <button onClick={() => setMode('edit')} className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm text-indigo-100 hover:bg-white/10"><Pencil className="h-4 w-4" />Edit</button>
            <button onClick={() => setMode('schedule')} className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm text-indigo-100 hover:bg-white/10">
              <CalendarClock className="h-4 w-4" />{post.status === 'scheduled' ? 'Reschedule' : 'Schedule'}
            </button>
            {post.status === 'scheduled' && (
              <button disabled={busy} onClick={() => run(() => onUpdate(post.id, { status: 'draft', scheduled_for: null }))}
                className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm text-indigo-100 hover:bg-white/10"><CalendarX className="h-4 w-4" />Unschedule</button>
            )}
            {post.status !== 'published' && (
              <button disabled={busy} onClick={() => run(() => onUpdate(post.id, { status: 'published' }))}
                className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm text-indigo-100 hover:bg-white/10"><CheckCircle2 className="h-4 w-4" />Mark published</button>
            )}
            <button onClick={() => setMode('confirmDelete')} className="ml-auto inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm text-rose-300 hover:bg-rose-500/10"><Trash2 className="h-4 w-4" />Delete</button>
          </>
        )}
        {(mode === 'edit' || mode === 'schedule') && (
          <>
            <button disabled={busy} onClick={mode === 'edit' ? saveEdit : saveSchedule}
              className="inline-flex items-center gap-1.5 rounded-lg bg-lime-400 px-4 py-2 text-sm font-semibold text-indigo-950 hover:bg-lime-300 disabled:opacity-70">
              {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <Check className="h-4 w-4" />}
              {mode === 'edit' ? 'Save changes' : 'Schedule post'}
            </button>
            <button disabled={busy} onClick={cancel} className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm text-indigo-100 hover:bg-white/10"><X className="h-4 w-4" />Cancel</button>
          </>
        )}
        {mode === 'confirmDelete' && (
          <>
            <span className="text-sm text-rose-200">Delete this post permanently?</span>
            <button disabled={busy} onClick={() => run(() => onDelete(post.id))}
              className="ml-auto inline-flex items-center gap-1.5 rounded-lg bg-rose-500 px-4 py-2 text-sm font-semibold text-white hover:bg-rose-400 disabled:opacity-70">
              {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <Trash2 className="h-4 w-4" />}Delete
            </button>
            <button disabled={busy} onClick={cancel} className="rounded-lg px-3 py-2 text-sm text-indigo-100 hover:bg-white/10">Cancel</button>
          </>
        )}
      </footer>
    </article>
  );
};

export default PostCard;
