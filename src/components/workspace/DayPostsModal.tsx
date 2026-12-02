import React, { useMemo, useState } from 'react';
import { CalendarPlus, CalendarDays, Loader2 } from 'lucide-react';
import Modal from '@/components/landing/Modal';
import PostCard from '@/components/workspace/PostCard';
import { platformLabel, type Post, type PostUpdate } from '@/lib/posts';

interface Props {
  day: Date | null;
  posts: Post[];
  drafts: Post[];
  onClose: () => void;
  onUpdate: (id: string, patch: PostUpdate) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
}

const fieldCls = 'rounded-xl border border-white/15 bg-slate-900 px-3 py-2 text-sm text-white focus:outline-none focus:ring-2 focus:ring-lime-400/60 [color-scheme:dark]';

const DayPostsModal: React.FC<Props> = ({ day, posts, drafts, onClose, onUpdate, onDelete }) => {
  const [draftId, setDraftId] = useState('');
  const [time, setTime] = useState('09:00');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const sorted = useMemo(() => [...posts].sort((a, b) => {
    const ta = new Date(a.published_at ?? a.scheduled_for ?? a.created_at).getTime();
    const tb = new Date(b.published_at ?? b.scheduled_for ?? b.created_at).getTime();
    return ta - tb;
  }), [posts]);

  if (!day) return null;
  const title = day.toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' });
  const endOfDay = new Date(day.getFullYear(), day.getMonth(), day.getDate(), 23, 59, 59);
  const isPast = endOfDay.getTime() < Date.now();

  const scheduleDraft = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!draftId) return setError('Choose a draft to schedule.');
    const [h, m] = time.split(':').map(Number);
    const when = new Date(day.getFullYear(), day.getMonth(), day.getDate(), h || 0, m || 0);
    if (when.getTime() <= Date.now()) return setError('Choose a time in the future.');
    setBusy(true);
    try {
      await onUpdate(draftId, { status: 'scheduled', scheduled_for: when.toISOString() });
      setDraftId('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not schedule draft');
    } finally {
      setBusy(false);
    }
  };

  return (
    <Modal open={!!day} onClose={onClose} maxWidth="max-w-2xl">
      <p className="text-xs font-semibold uppercase tracking-widest text-lime-400">Day view</p>
      <h3 className="mt-1 pr-8 text-2xl font-bold text-white">{title}</h3>
      <p className="mt-1 text-sm text-indigo-200/80">{sorted.length === 0 ? 'Nothing scheduled or published on this day.' : `${sorted.length} post${sorted.length === 1 ? '' : 's'} on this day`}</p>

      {!isPast && drafts.length > 0 && (
        <form onSubmit={scheduleDraft} className="mt-5 rounded-2xl border border-white/10 bg-white/[0.04] p-4">
          <p className="mb-3 flex items-center gap-2 text-sm font-semibold text-white"><CalendarPlus className="h-4 w-4 text-lime-400" />Schedule a draft on this day</p>
          <div className="flex flex-col gap-2 sm:flex-row">
            <select value={draftId} onChange={(e) => setDraftId(e.target.value)} className={`${fieldCls} min-w-0 flex-1`} aria-label="Draft to schedule">
              <option value="">Choose a draft...</option>
              {drafts.map((d) => (
                <option key={d.id} value={d.id}>{platformLabel(d.platform)}: {d.content.slice(0, 60)}{d.content.length > 60 ? '...' : ''}</option>
              ))}
            </select>
            <input type="time" value={time} onChange={(e) => setTime(e.target.value)} className={fieldCls} aria-label="Time" required />
            <button type="submit" disabled={busy}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-lime-400 px-4 py-2 text-sm font-semibold text-indigo-950 hover:bg-lime-300 disabled:opacity-70">
              {busy && <Loader2 className="h-4 w-4 animate-spin" />}Schedule
            </button>
          </div>
          {error && <p className="mt-2 text-sm text-rose-300">{error}</p>}
        </form>
      )}

      <div className="mt-5 space-y-4">
        {sorted.length === 0 && (
          <div className="flex flex-col items-center rounded-2xl border border-dashed border-white/15 px-6 py-10 text-center">
            <CalendarDays className="h-8 w-8 text-indigo-300/60" />
            <p className="mt-3 text-sm text-indigo-300/80">
              {isPast ? 'This day is in the past.' : drafts.length > 0 ? 'Pick a draft above, or drag one from the drafts tray onto a day.' : 'Save a draft with the AI Writer, then schedule it here.'}
            </p>
          </div>
        )}
        {sorted.map((p) => <PostCard key={`${p.id}-${p.scheduled_for}-${p.status}`} post={p} onUpdate={onUpdate} onDelete={onDelete} />)}
      </div>
    </Modal>
  );
};

export default DayPostsModal;
