import React, { useState } from 'react';
import { Sparkles, Loader2, Copy, Check, RefreshCw, Save, LogIn, Wand2 } from 'lucide-react';
import { toast } from 'sonner';
import { supabase } from '@/lib/supabase';
import { PLATFORMS, createDraft, type Post } from '@/lib/posts';
import { useSession } from '@/hooks/useSession';

const TONES = ['confident', 'friendly', 'witty', 'inspirational'];
const SUGGESTIONS = ['Launching our spring product line', '5 lessons from scaling to 10K customers', 'Why remote teams ship faster'];

interface Props {
  /** Called after a draft is saved (e.g. to refresh the workspace list). */
  onSaved?: (post: Post) => void;
  /** Called when a signed-out visitor tries to save (e.g. to open the sign-in modal). */
  onRequireAuth?: () => void;
  /** Name of the saved brand profile, when the parent knows it (workspace). Shows the brand voice toggle label. */
  brandName?: string | null;
  /** Whether the signed-in user has a saved brand profile. */
  hasBrandProfile?: boolean;
  /** Opens the Brand Voice settings (workspace only). */
  onEditBrand?: () => void;
}

const AIGenerator: React.FC<Props> = ({ onSaved, onRequireAuth, brandName, hasBrandProfile, onEditBrand }) => {
  const { user } = useSession();
  const [topic, setTopic] = useState('');
  const [platform, setPlatform] = useState<string>('linkedin');
  const [tone, setTone] = useState('confident');
  const [useBrandVoice, setUseBrandVoice] = useState(true);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<{ text: string; score: number; platform: string; brandApplied: boolean } | null>(null);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);
  const [saving, setSaving] = useState(false);
  const [savedText, setSavedText] = useState<string | null>(null);

  const generate = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!topic.trim()) return setError('Enter a topic to generate a post.');
    setError(''); setLoading(true); setResult(null);
    const { data, error: fnErr } = await supabase.functions.invoke('generate-post', { body: { topic, platform, tone, useBrandVoice } });
    setLoading(false);
    if (fnErr || data?.error || !data?.text) return setError(data?.error || 'Generation failed. Please try again.');
    setResult({ text: data.text, score: data.score, platform, brandApplied: !!data.brandVoiceApplied });
  };

  const copy = async () => {
    if (!result) return;
    await navigator.clipboard.writeText(result.text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const save = async () => {
    if (!result) return;
    if (!user) {
      toast('Sign in to save drafts to your workspace');
      onRequireAuth?.();
      return;
    }
    setSaving(true);
    try {
      const post = await createDraft(result.platform, result.text);
      setSavedText(result.text);
      toast.success('Draft saved to your workspace');
      onSaved?.(post);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Could not save draft');
    } finally {
      setSaving(false);
    }
  };

  const alreadySaved = !!result && savedText === result.text;

  return (
    <div className="flex h-full flex-col">
      <form onSubmit={generate} className="space-y-3">
        <label htmlFor="ai-topic" className="text-xs font-medium text-indigo-200">What do you want to post about?</label>
        <textarea id="ai-topic" rows={2} value={topic} onChange={(e) => setTopic(e.target.value)} maxLength={300}
          placeholder="e.g. Announcing our new AI analytics feature"
          className="w-full resize-none rounded-xl border border-white/15 bg-white/5 px-3 py-2.5 text-sm text-white placeholder:text-indigo-200/40 focus:outline-none focus:ring-2 focus:ring-lime-400/60" />
        <div className="flex flex-wrap gap-1.5">
          {SUGGESTIONS.map((s) => (
            <button type="button" key={s} onClick={() => setTopic(s)} className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] text-indigo-200 hover:bg-white/10">{s}</button>
          ))}
        </div>
        <div className="grid grid-cols-2 gap-2">
          <select value={platform} onChange={(e) => setPlatform(e.target.value)} aria-label="Platform"
            className="rounded-xl border border-white/15 bg-slate-900 px-3 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-lime-400/60">
            {PLATFORMS.map((p) => <option key={p.id} value={p.id}>{p.label}</option>)}
          </select>
          <select value={tone} onChange={(e) => setTone(e.target.value)} aria-label="Tone"
            className="rounded-xl border border-white/15 bg-slate-900 px-3 py-2.5 text-sm capitalize text-white focus:outline-none focus:ring-2 focus:ring-lime-400/60">
            {TONES.map((t) => <option key={t} value={t}>{t}</option>)}
          </select>
        </div>
        {user && hasBrandProfile !== false && (
          <label className="flex cursor-pointer items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/5 px-3 py-2">
            <span className="flex min-w-0 items-center gap-2 text-xs text-indigo-100">
              <Wand2 className="h-3.5 w-3.5 shrink-0 text-violet-300" />
              <span className="truncate">Use brand voice{brandName ? `: ${brandName}` : ''}</span>
            </span>
            <span className="flex items-center gap-2">
              {onEditBrand && <button type="button" onClick={(e) => { e.preventDefault(); onEditBrand(); }} className="text-[11px] text-indigo-300 underline-offset-2 hover:text-white hover:underline">Edit</button>}
              <input type="checkbox" checked={useBrandVoice} onChange={(e) => setUseBrandVoice(e.target.checked)} className="h-4 w-4 accent-lime-400" aria-label="Use brand voice" />
            </span>
          </label>
        )}
        {user && hasBrandProfile === false && onEditBrand && (
          <button type="button" onClick={onEditBrand} className="flex w-full items-center gap-2 rounded-xl border border-dashed border-white/15 px-3 py-2 text-left text-xs text-indigo-200 hover:bg-white/5">
            <Wand2 className="h-3.5 w-3.5 text-violet-300" />Set up your Brand Voice so drafts sound like you
          </button>
        )}
        <button type="submit" disabled={loading} className="gm-glow inline-flex w-full items-center justify-center gap-2 rounded-xl bg-lime-400 py-3 text-sm font-semibold text-indigo-950 hover:bg-lime-300 disabled:opacity-70">
          {loading ? <><Loader2 className="h-4 w-4 animate-spin" />Generating...</> : <><Sparkles className="h-4 w-4" />Generate with AI</>}
        </button>
      </form>
      {error && <p className="mt-3 text-sm text-rose-300">{error}</p>}
      <div className="mt-4 flex-1 rounded-xl border border-white/10 bg-slate-950/60 p-4 min-h-[150px]">
        {loading && <div className="space-y-2">{[90, 75, 85, 50].map((w, i) => <div key={i} className="h-3 animate-pulse rounded bg-white/10" style={{ width: `${w}%` }} />)}</div>}
        {!loading && !result && <p className="text-sm text-indigo-300/60">Your AI-generated post will appear here. Try it — this is a real, live model.</p>}
        {result && (
          <div className="animate-fade-in">
            <div className="mb-2 flex items-center justify-between">
              <span className="flex flex-wrap items-center gap-1.5">
                <span className="rounded-full bg-lime-400/15 px-2 py-0.5 text-[11px] font-semibold text-lime-300">AI score {result.score}/100</span>
                {result.brandApplied && <span className="inline-flex items-center gap-1 rounded-full bg-violet-500/20 px-2 py-0.5 text-[11px] font-semibold text-violet-200"><Wand2 className="h-3 w-3" />Brand voice</span>}
              </span>
              <div className="flex gap-1">
                <button onClick={() => generate()} className="rounded-lg p-1.5 text-indigo-200 hover:bg-white/10" aria-label="Regenerate"><RefreshCw className="h-4 w-4" /></button>
                <button onClick={copy} className="rounded-lg p-1.5 text-indigo-200 hover:bg-white/10" aria-label="Copy">{copied ? <Check className="h-4 w-4 text-lime-400" /> : <Copy className="h-4 w-4" />}</button>
              </div>
            </div>
            <p className="whitespace-pre-wrap text-sm leading-relaxed text-indigo-50">{result.text}</p>
            <button onClick={save} disabled={saving || alreadySaved}
              className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 py-2.5 text-sm font-semibold text-white hover:bg-white/10 disabled:opacity-60">
              {saving ? <Loader2 className="h-4 w-4 animate-spin" />
                : alreadySaved ? <Check className="h-4 w-4 text-lime-400" />
                : user ? <Save className="h-4 w-4" /> : <LogIn className="h-4 w-4" />}
              {alreadySaved ? 'Saved as draft' : user ? 'Save as draft' : 'Sign in to save as draft'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default AIGenerator;
