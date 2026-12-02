import React, { useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, CheckCircle2, Clock, GripVertical, FileText } from 'lucide-react';
import { toast } from 'sonner';
import {
  PLATFORMS, platformColors, platformLabel, calendarDate, dayKey, moveToDay,
  type Post, type PostUpdate,
} from '@/lib/posts';
import DayPostsModal from '@/components/workspace/DayPostsModal';

interface Props {
  posts: Post[];
  onUpdate: (id: string, patch: PostUpdate, opts?: { silent?: boolean }) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
}

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MAX_CHIPS = 3;
const DEFAULT_HOUR = 9;

const timeLabel = (d: Date) => d.toLocaleTimeString(undefined, { hour: 'numeric', minute: '2-digit' });

/** When a draft (no time yet) is dropped on a day, pick 9:00 AM — or the next full hour if dropped on today after 9. */
function draftTimeFor(day: Date): Date {
  const at = new Date(day.getFullYear(), day.getMonth(), day.getDate(), DEFAULT_HOUR, 0, 0, 0);
  if (at.getTime() > Date.now()) return at;
  const next = new Date();
  next.setMinutes(0, 0, 0);
  next.setHours(next.getHours() + 1);
  return dayKey(next) === dayKey(day) ? next : at;
}

const CalendarView: React.FC<Props> = ({ posts, onUpdate, onDelete }) => {
  const [cursor, setCursor] = useState(() => { const n = new Date(); return new Date(n.getFullYear(), n.getMonth(), 1); });
  const [openDay, setOpenDay] = useState<Date | null>(null);
  const [dragId, setDragId] = useState<string | null>(null);
  const [overKey, setOverKey] = useState<string | null>(null);
  const [savingId, setSavingId] = useState<string | null>(null);

  const todayKey = dayKey(new Date());

  const byDay = useMemo(() => {
    const map = new Map<string, Post[]>();
    posts.forEach((p) => {
      const d = calendarDate(p);
      if (!d) return;
      const k = dayKey(d);
      if (!map.has(k)) map.set(k, []);
      map.get(k)!.push(p);
    });
    map.forEach((list) => list.sort((a, b) => (calendarDate(a)!.getTime() - calendarDate(b)!.getTime())));
    return map;
  }, [posts]);

  const drafts = useMemo(() => posts.filter((p) => p.status === 'draft'), [posts]);

  const days = useMemo(() => {
    const start = new Date(cursor);
    start.setDate(1 - start.getDay());
    const lastOfMonth = new Date(cursor.getFullYear(), cursor.getMonth() + 1, 0);
    const cells = Math.ceil((cursor.getDay() + lastOfMonth.getDate()) / 7) * 7;
    return Array.from({ length: cells }, (_, i) => new Date(start.getFullYear(), start.getMonth(), start.getDate() + i));
  }, [cursor]);

  const monthStats = useMemo(() => {
    let scheduled = 0, published = 0;
    posts.forEach((p) => {
      const d = calendarDate(p);
      if (d && d.getMonth() === cursor.getMonth() && d.getFullYear() === cursor.getFullYear()) {
        if (p.status === 'scheduled') scheduled++; else if (p.status === 'published') published++;
      }
    });
    return { scheduled, published };
  }, [posts, cursor]);

  const shiftMonth = (delta: number) => setCursor((c) => new Date(c.getFullYear(), c.getMonth() + delta, 1));

  const dropOn = async (day: Date, id: string) => {
    setOverKey(null); setDragId(null);
    const post = posts.find((p) => p.id === id);
    if (!post) return;
    if (post.status === 'published') return toast.error('Published posts can’t be moved.');
    const target = post.status === 'scheduled' && post.scheduled_for ? moveToDay(post.scheduled_for, day) : draftTimeFor(day);
    if (post.scheduled_for && dayKey(new Date(post.scheduled_for)) === dayKey(target)) return;
    if (target.getTime() <= Date.now()) return toast.error('That time has already passed. Drop the post on today or a future day.');
    setSavingId(id);
    try {
      await onUpdate(id, { status: 'scheduled', scheduled_for: target.toISOString() }, { silent: true });
      toast.success(`${post.status === 'draft' ? 'Scheduled' : 'Moved'} to ${target.toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' })}`);
    } catch (e) {
      toast.error(e instanceof Error ? e.message : 'Could not reschedule post');
    } finally {
      setSavingId(null);
    }
  };

  const startDrag = (e: React.DragEvent, id: string) => {
    e.stopPropagation();
    e.dataTransfer.setData('text/plain', id);
    e.dataTransfer.effectAllowed = 'move';
    setDragId(id);
  };

  const openPosts = openDay ? byDay.get(dayKey(openDay)) ?? [] : [];

  return (
    <div className="grid gap-6 xl:grid-cols-[1fr_260px]">
      <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 sm:p-5">
        <div className="flex flex-wrap items-center gap-3">
          <h2 className="text-xl font-bold">{cursor.toLocaleDateString(undefined, { month: 'long', year: 'numeric' })}</h2>
          <span className="text-xs text-indigo-300">{monthStats.scheduled} scheduled · {monthStats.published} published</span>
          <div className="ml-auto flex items-center gap-1">
            <button onClick={() => shiftMonth(-1)} aria-label="Previous month" className="rounded-lg p-2 text-indigo-100 hover:bg-white/10"><ChevronLeft className="h-5 w-5" /></button>
            <button onClick={() => { const n = new Date(); setCursor(new Date(n.getFullYear(), n.getMonth(), 1)); }}
              className="rounded-lg border border-white/15 px-3 py-1.5 text-sm text-indigo-100 hover:bg-white/10">Today</button>
            <button onClick={() => shiftMonth(1)} aria-label="Next month" className="rounded-lg p-2 text-indigo-100 hover:bg-white/10"><ChevronRight className="h-5 w-5" /></button>
          </div>
        </div>

        <div className="mt-3 flex flex-wrap gap-3 text-xs text-indigo-200">
          {PLATFORMS.map((p) => (
            <span key={p.id} className="inline-flex items-center gap-1.5"><span className={`h-2.5 w-2.5 rounded-full ${platformColors(p.id).dot}`} />{p.label}</span>
          ))}
          <span className="inline-flex items-center gap-1"><Clock className="h-3.5 w-3.5" />Scheduled</span>
          <span className="inline-flex items-center gap-1"><CheckCircle2 className="h-3.5 w-3.5" />Published</span>
        </div>

        <div className="mt-4 grid grid-cols-7 gap-px overflow-hidden rounded-xl border border-white/10 bg-white/10">
          {WEEKDAYS.map((w) => (
            <div key={w} className="bg-slate-900 px-2 py-2 text-center text-[11px] font-semibold uppercase tracking-wider text-indigo-300">{w}</div>
          ))}
          {days.map((d) => {
            const k = dayKey(d);
            const list = byDay.get(k) ?? [];
            const inMonth = d.getMonth() === cursor.getMonth();
            const isToday = k === todayKey;
            const isPastDay = k < todayKey;
            const isOver = overKey === k && !!dragId;
            return (
              <div key={k}
                role="button" tabIndex={0}
                onClick={() => setOpenDay(d)}
                onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setOpenDay(d); } }}
                onDragOver={(e) => { if (!isPastDay) { e.preventDefault(); e.dataTransfer.dropEffect = 'move'; if (overKey !== k) setOverKey(k); } }}
                onDragLeave={() => setOverKey((o) => (o === k ? null : o))}
                onDrop={(e) => { e.preventDefault(); const id = e.dataTransfer.getData('text/plain'); if (id) dropOn(d, id); }}
                aria-label={`${d.toDateString()}, ${list.length} posts`}
                className={`group flex min-h-[92px] cursor-pointer flex-col gap-1 p-1.5 text-left transition sm:min-h-[118px] sm:p-2
                  ${!inMonth || isPastDay ? 'bg-slate-950/70' : 'bg-slate-950'}
                  ${isOver ? '!bg-lime-400/10 ring-2 ring-inset ring-lime-400/70' : 'hover:bg-indigo-950/60'}`}>
                <span className={`inline-flex h-6 w-6 items-center justify-center rounded-full text-xs font-semibold
                  ${isToday ? 'bg-lime-400 text-indigo-950' : inMonth ? 'text-white' : 'text-indigo-300/40'}`}>{d.getDate()}</span>
                {list.slice(0, MAX_CHIPS).map((p) => {
                  const c = platformColors(p.platform);
                  const when = calendarDate(p)!;
                  const draggable = p.status === 'scheduled';
                  return (
                    <div key={p.id}
                      draggable={draggable}
                      onDragStart={(e) => startDrag(e, p.id)}
                      onDragEnd={() => { setDragId(null); setOverKey(null); }}
                      title={`${platformLabel(p.platform)} · ${p.status} · ${timeLabel(when)}\n${p.content.slice(0, 140)}`}
                      className={`flex items-center gap-1 truncate rounded-md border px-1.5 py-0.5 text-[11px] leading-tight
                        ${c.chip} ${draggable ? 'cursor-grab active:cursor-grabbing' : 'opacity-80'}
                        ${dragId === p.id || savingId === p.id ? 'opacity-40' : ''}`}>
                      {p.status === 'published' ? <CheckCircle2 className="h-3 w-3 shrink-0" /> : <Clock className="h-3 w-3 shrink-0" />}
                      <span className="hidden shrink-0 font-semibold sm:inline">{timeLabel(when)}</span>
                      <span className="truncate">{p.content}</span>
                    </div>
                  );
                })}
                {list.length > MAX_CHIPS && <span className="px-1 text-[11px] font-medium text-indigo-300">+{list.length - MAX_CHIPS} more</span>}
              </div>
            );
          })}
        </div>
        <p className="mt-3 text-xs text-indigo-300/70">Click a day to see its posts. Drag a scheduled post to another day to reschedule it (time of day is kept).</p>
      </div>

      <aside className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 xl:sticky xl:top-24 xl:self-start">
        <h3 className="flex items-center gap-2 font-semibold"><FileText className="h-4 w-4 text-violet-300" />Drafts tray <span className="text-xs font-normal text-indigo-300">({drafts.length})</span></h3>
        <p className="mt-1 text-xs text-indigo-300/80">Drag a draft onto a day to schedule it for {DEFAULT_HOUR}:00 AM.</p>
        <div className="mt-3 max-h-[520px] space-y-2 overflow-y-auto pr-1">
          {drafts.length === 0 && <p className="rounded-xl border border-dashed border-white/15 p-4 text-center text-xs text-indigo-300/70">No drafts. Save one from the AI Writer in the list view.</p>}
          {drafts.map((p) => {
            const c = platformColors(p.platform);
            return (
              <div key={p.id} draggable onDragStart={(e) => startDrag(e, p.id)} onDragEnd={() => { setDragId(null); setOverKey(null); }}
                className={`flex cursor-grab items-start gap-2 rounded-xl border p-2.5 text-xs active:cursor-grabbing ${c.chip} ${dragId === p.id || savingId === p.id ? 'opacity-40' : ''}`}>
                <GripVertical className="mt-0.5 h-3.5 w-3.5 shrink-0 opacity-70" />
                <div className="min-w-0">
                  <p className="font-semibold">{platformLabel(p.platform)}</p>
                  <p className="line-clamp-2 opacity-90">{p.content}</p>
                </div>
              </div>
            );
          })}
        </div>
      </aside>

      <DayPostsModal day={openDay} posts={openPosts} drafts={drafts} onClose={() => setOpenDay(null)} onUpdate={onUpdate} onDelete={onDelete} />
    </div>
  );
};

export default CalendarView;
