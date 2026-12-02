import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { toast } from 'sonner';
import { ArrowLeft, Loader2, LogOut, FileText, CalendarClock, CheckCircle2, Layers, Search, Inbox, Lock, List, CalendarDays, Wand2, RefreshCw } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { useSession } from '@/hooks/useSession';
import { listPosts, updatePost, deletePost, platformLabel, PLATFORMS, POST_STATUSES, type Post, type PostStatus, type PostUpdate } from '@/lib/posts';
import { getBrandProfile, type BrandProfile } from '@/lib/brand';
import { Logo } from '@/components/landing/Navbar';
import AIGenerator from '@/components/landing/AIGenerator';
import AuthModal from '@/components/landing/AuthModal';
import PostCard from '@/components/workspace/PostCard';
import CalendarView from '@/components/workspace/CalendarView';
import BrandVoicePanel from '@/components/workspace/BrandVoicePanel';

type Filter = 'all' | PostStatus;
type View = 'list' | 'calendar' | 'brand';
const STAT_ICONS = { all: Layers, draft: FileText, scheduled: CalendarClock, published: CheckCircle2 } as const;
const VIEWS: { id: View; label: string; icon: typeof List }[] = [
  { id: 'list', label: 'List', icon: List },
  { id: 'calendar', label: 'Calendar', icon: CalendarDays },
  { id: 'brand', label: 'Brand Voice', icon: Wand2 },
];

const Workspace: React.FC = () => {
  const { user, loading: authLoading } = useSession();
  const [params, setParams] = useSearchParams();
  const view: View = (['list', 'calendar', 'brand'] as View[]).includes(params.get('view') as View) ? (params.get('view') as View) : 'list';
  const setView = (v: View) => setParams(v === 'list' ? {} : { view: v }, { replace: true });

  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(false);
  const [loadError, setLoadError] = useState('');
  const [filter, setFilter] = useState<Filter>('all');
  const [platform, setPlatform] = useState<string>('all');
  const [query, setQuery] = useState('');
  const [authOpen, setAuthOpen] = useState(false);
  const [brand, setBrand] = useState<BrandProfile | null>(null);
  const [brandLoading, setBrandLoading] = useState(false);

  const load = useCallback(async (quiet = false) => {
    if (!quiet) setLoading(true);
    setLoadError('');
    try { setPosts(await listPosts()); }
    catch (e) { setLoadError(e instanceof Error ? e.message : 'Could not load posts'); }
    finally { setLoading(false); }
  }, []);

  useEffect(() => {
    if (!user) { setPosts([]); setBrand(null); return; }
    load();
    setBrandLoading(true);
    getBrandProfile().then(setBrand).catch(() => setBrand(null)).finally(() => setBrandLoading(false));
  }, [user, load]);

  // The publisher runs on a 15-minute schedule; refresh quietly when the tab regains focus so newly published posts show up.
  useEffect(() => {
    if (!user) return;
    const onVisible = () => { if (document.visibilityState === 'visible') load(true); };
    document.addEventListener('visibilitychange', onVisible);
    return () => document.removeEventListener('visibilitychange', onVisible);
  }, [user, load]);

  const counts = useMemo(() => {
    const c: Record<Filter, number> = { all: posts.length, draft: 0, scheduled: 0, published: 0 };
    posts.forEach((p) => { c[p.status] += 1; });
    return c;
  }, [posts]);

  /** Platform + search filters are shared by list and calendar views. */
  const searched = useMemo(() => {
    const q = query.trim().toLowerCase();
    return posts.filter((p) => (platform === 'all' || p.platform === platform) && (!q || p.content.toLowerCase().includes(q)));
  }, [posts, platform, query]);

  const visible = useMemo(() => {
    let list = searched.filter((p) => filter === 'all' || p.status === filter);
    if (filter === 'scheduled') {
      list = [...list].sort((a, b) => new Date(a.scheduled_for ?? 0).getTime() - new Date(b.scheduled_for ?? 0).getTime());
    }
    if (filter === 'published') {
      list = [...list].sort((a, b) => new Date(b.published_at ?? 0).getTime() - new Date(a.published_at ?? 0).getTime());
    }
    return list;
  }, [searched, filter]);

  const handleUpdate = async (id: string, patch: PostUpdate, opts?: { silent?: boolean }) => {
    const updated = await updatePost(id, patch);
    setPosts((ps) => ps.map((p) => (p.id === id ? updated : p)));
    if (!opts?.silent) toast.success(patch.status === 'scheduled' ? 'Post scheduled' : patch.status === 'published' ? 'Marked as published' : 'Post updated');
  };

  const handleDelete = async (id: string) => {
    await deletePost(id);
    setPosts((ps) => ps.filter((p) => p.id !== id));
    toast.success('Post deleted');
  };

  const signOut = async () => {
    await supabase.auth.signOut();
    toast('You have been signed out');
  };

  const brandLabel = brand ? (brand.brand_name || 'Saved profile') : null;

  return (
    <div className="min-h-screen bg-slate-950 font-sans text-white antialiased">
      <header className="sticky top-0 z-40 border-b border-white/10 bg-slate-950/85 backdrop-blur-lg">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4">
            <Logo to="/" />
            <span className="hidden sm:inline rounded-full border border-white/15 px-2.5 py-0.5 text-xs text-indigo-200">Workspace</span>
          </div>
          <div className="flex items-center gap-2">
            <Link to="/" className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm text-indigo-100 hover:bg-white/10">
              <ArrowLeft className="h-4 w-4" /><span className="hidden sm:inline">Back to site</span>
            </Link>
            {user && (
              <>
                <span className="hidden md:inline max-w-[200px] truncate text-sm text-indigo-300" title={user.email ?? ''}>{user.email}</span>
                <button onClick={signOut} className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm text-indigo-100 hover:bg-white/10">
                  <LogOut className="h-4 w-4" /><span className="hidden sm:inline">Sign out</span>
                </button>
              </>
            )}
          </div>
        </div>
      </header>

      {authLoading ? (
        <div className="flex min-h-[60vh] items-center justify-center"><Loader2 className="h-8 w-8 animate-spin text-lime-400" /></div>
      ) : !user ? (
        <div className="mx-auto flex min-h-[70vh] max-w-md flex-col items-center justify-center px-4 text-center">
          <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500 to-indigo-600"><Lock className="h-6 w-6" /></span>
          <h1 className="mt-6 text-3xl font-bold">Sign in to your workspace</h1>
          <p className="mt-2 text-indigo-200/80">Save AI drafts, schedule posts and manage everything you publish in one place.</p>
          <button onClick={() => setAuthOpen(true)} className="gm-glow mt-8 rounded-xl bg-lime-400 px-6 py-3 font-semibold text-indigo-950 hover:bg-lime-300">Sign in or create account</button>
          <Link to="/" className="mt-4 text-sm text-indigo-300 hover:text-white">Back to homepage</Link>
        </div>
      ) : (
        <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Your content workspace</h1>
              <p className="mt-1 text-indigo-200/80">Generate posts with AI, plan them on the calendar, and publish automatically on schedule.</p>
            </div>
            <div className="flex items-center gap-2">
              <div className="flex gap-1 rounded-xl bg-white/5 p-1" role="tablist" aria-label="Workspace view">
                {VIEWS.map(({ id, label, icon: Icon }) => (
                  <button key={id} role="tab" aria-selected={view === id} onClick={() => setView(id)}
                    className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium transition ${view === id ? 'bg-white text-indigo-950' : 'text-indigo-200 hover:text-white'}`}>
                    <Icon className="h-4 w-4" /><span className={id === 'brand' ? 'hidden sm:inline' : ''}>{label}</span>
                  </button>
                ))}
              </div>
              <button onClick={() => load(true).then(() => toast.success('Posts refreshed'))} aria-label="Refresh posts" title="Refresh posts"
                className="rounded-xl border border-white/15 p-2.5 text-indigo-100 hover:bg-white/10"><RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} /></button>
            </div>
          </div>

          {view !== 'brand' && (
            <div className="mt-8 grid grid-cols-2 gap-3 lg:grid-cols-4">
              {(['all', ...POST_STATUSES] as Filter[]).map((s) => {
                const Icon = STAT_ICONS[s];
                return (
                  <button key={s} onClick={() => { setFilter(s); if (view !== 'list') setView('list'); }}
                    className={`rounded-2xl border p-4 text-left transition ${filter === s && view === 'list' ? 'border-lime-400/60 bg-lime-400/10' : 'border-white/10 bg-white/[0.04] hover:border-white/25'}`}>
                    <div className="flex items-center justify-between">
                      <span className="text-xs capitalize text-indigo-300">{s === 'all' ? 'All posts' : s}</span>
                      <Icon className={`h-4 w-4 ${filter === s && view === 'list' ? 'text-lime-400' : 'text-violet-300'}`} />
                    </div>
                    <p className="mt-2 text-2xl font-bold tabular-nums">{counts[s]}</p>
                  </button>
                );
              })}
            </div>
          )}

          {loadError && view !== 'brand' && (
            <div className="mt-6 rounded-2xl border border-rose-400/30 bg-rose-500/10 p-4 text-sm text-rose-200">
              {loadError} <button onClick={() => load()} className="ml-2 underline">Retry</button>
            </div>
          )}

          {view === 'brand' && (
            <div className="mt-8">
              <BrandVoicePanel profile={brand} loading={brandLoading} onChange={setBrand} onTryIt={() => setView('list')} />
            </div>
          )}

          {view === 'calendar' && (
            <div className="mt-8">
              <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center">
                <select value={platform} onChange={(e) => setPlatform(e.target.value)} aria-label="Filter calendar by platform"
                  className="rounded-xl border border-white/15 bg-slate-900 px-3 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-lime-400/60">
                  <option value="all">All platforms</option>
                  {PLATFORMS.map((p) => <option key={p.id} value={p.id}>{p.label}</option>)}
                </select>
                <div className="relative flex-1 sm:max-w-sm">
                  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-indigo-300" />
                  <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search posts..." aria-label="Search posts"
                    className="w-full rounded-xl border border-white/15 bg-white/5 py-2.5 pl-9 pr-3 text-sm text-white placeholder:text-indigo-200/40 focus:outline-none focus:ring-2 focus:ring-lime-400/60" />
                </div>
              </div>
              {loading && posts.length === 0
                ? <div className="h-[560px] animate-pulse rounded-2xl bg-white/5" />
                : <CalendarView posts={searched} onUpdate={handleUpdate} onDelete={handleDelete} />}
            </div>
          )}

          {view === 'list' && (
          <div className="mt-8 grid gap-8 lg:grid-cols-12">
            <aside className="lg:col-span-4">
              <div className="rounded-2xl border border-white/10 bg-gradient-to-b from-indigo-950/80 to-slate-900/80 p-5 lg:sticky lg:top-24">
                <h2 className="mb-4 font-semibold">AI Writer</h2>
                <AIGenerator
                  brandName={brandLabel}
                  hasBrandProfile={brandLoading ? undefined : !!brand}
                  onEditBrand={() => setView('brand')}
                  onSaved={(p) => { setPosts((ps) => [p, ...ps]); if (filter !== 'all' && filter !== 'draft') setFilter('draft'); }} />
              </div>
            </aside>

            <section className="lg:col-span-8">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <div className="flex gap-1 overflow-x-auto rounded-xl bg-white/5 p-1">
                  {(['all', ...POST_STATUSES] as Filter[]).map((s) => (
                    <button key={s} onClick={() => setFilter(s)}
                      className={`shrink-0 rounded-lg px-3 py-2 text-sm font-medium capitalize transition ${filter === s ? 'bg-white text-indigo-950' : 'text-indigo-200 hover:text-white'}`}>
                      {s} <span className="opacity-60">({counts[s]})</span>
                    </button>
                  ))}
                </div>
                <select value={platform} onChange={(e) => setPlatform(e.target.value)} aria-label="Filter by platform"
                  className="rounded-xl border border-white/15 bg-slate-900 px-3 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-lime-400/60">
                  <option value="all">All platforms</option>
                  {PLATFORMS.map((p) => <option key={p.id} value={p.id}>{p.label}</option>)}
                </select>
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-indigo-300" />
                  <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search posts..." aria-label="Search posts"
                    className="w-full rounded-xl border border-white/15 bg-white/5 py-2.5 pl-9 pr-3 text-sm text-white placeholder:text-indigo-200/40 focus:outline-none focus:ring-2 focus:ring-lime-400/60" />
                </div>
              </div>

              <div className="mt-6 space-y-4">
                {loading && posts.length === 0 && [0, 1, 2].map((i) => <div key={i} className="h-40 animate-pulse rounded-2xl bg-white/5" />)}
                {!loading && !loadError && visible.length === 0 && (
                  <div className="flex flex-col items-center rounded-2xl border border-dashed border-white/15 px-6 py-16 text-center">
                    <Inbox className="h-10 w-10 text-indigo-300/60" />
                    <p className="mt-4 font-semibold">{posts.length === 0 ? 'No posts yet' : 'No posts match these filters'}</p>
                    <p className="mt-1 text-sm text-indigo-300/80">
                      {posts.length === 0 ? 'Generate a post with the AI Writer and save it as a draft to get started.'
                        : `Try another status${platform !== 'all' ? ` or platform than ${platformLabel(platform)}` : ''}, or clear your search.`}
                    </p>
                  </div>
                )}
                {visible.map((p) => <PostCard key={`${p.id}-${p.status}-${p.scheduled_for}`} post={p} onUpdate={handleUpdate} onDelete={handleDelete} />)}
              </div>
            </section>
          </div>
          )}
        </main>
      )}

      <AuthModal open={authOpen} onClose={() => setAuthOpen(false)} />
    </div>
  );
};

export default Workspace;
