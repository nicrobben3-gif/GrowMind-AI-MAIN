import React, { useEffect, useState } from 'react';
import { Wand2, Loader2, Save, Trash2, Sparkles, Check, Users, Building2, MessageSquareQuote, Mic } from 'lucide-react';
import { toast } from 'sonner';
import {
  BRAND_LIMITS, TONE_PRESETS, EMPTY_BRAND, hasBrandVoice, saveBrandProfile, deleteBrandProfile,
  type BrandProfile, type BrandProfileInput,
} from '@/lib/brand';

interface Props {
  profile: BrandProfile | null;
  loading: boolean;
  onChange: (p: BrandProfile | null) => void;
  onTryIt: () => void;
}

const fieldCls = 'w-full rounded-xl border border-white/15 bg-slate-900 px-3 py-2.5 text-sm text-white placeholder:text-indigo-200/40 focus:outline-none focus:ring-2 focus:ring-lime-400/60';

const toInput = (p: BrandProfile | null): BrandProfileInput =>
  p ? { brand_name: p.brand_name, tone: p.tone, audience: p.audience, sample_posts: p.sample_posts } : EMPTY_BRAND;

const Counter: React.FC<{ value: string; max: number }> = ({ value, max }) => (
  <span className={`text-xs ${value.length > max * 0.9 ? 'text-amber-300' : 'text-indigo-300/60'}`}>{value.length}/{max}</span>
);

const BrandVoicePanel: React.FC<Props> = ({ profile, loading, onChange, onTryIt }) => {
  const [form, setForm] = useState<BrandProfileInput>(toInput(profile));
  const [saving, setSaving] = useState(false);
  const [confirmClear, setConfirmClear] = useState(false);

  useEffect(() => { setForm(toInput(profile)); }, [profile]);

  const set = (k: keyof BrandProfileInput) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value.slice(0, BRAND_LIMITS[k]) }));

  const toggleTone = (t: string) => {
    const parts = form.tone.split(',').map((s) => s.trim()).filter(Boolean);
    const has = parts.some((p) => p.toLowerCase() === t.toLowerCase());
    const next = has ? parts.filter((p) => p.toLowerCase() !== t.toLowerCase()) : [...parts, t];
    setForm((f) => ({ ...f, tone: next.join(', ').slice(0, BRAND_LIMITS.tone) }));
  };
  const toneHas = (t: string) => form.tone.toLowerCase().split(',').map((s) => s.trim()).includes(t.toLowerCase());

  const dirty = JSON.stringify(form) !== JSON.stringify(toInput(profile));
  const sampleCount = form.sample_posts.split(/\n\s*(?:---+)?\s*\n/).map((s) => s.trim()).filter(Boolean).length;

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!hasBrandVoice(form)) return toast.error('Fill in at least one field to save a brand voice.');
    setSaving(true);
    try {
      const saved = await saveBrandProfile(form);
      onChange(saved);
      toast.success('Brand voice saved. New AI drafts will use it.');
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Could not save brand voice');
    } finally {
      setSaving(false);
    }
  };

  const clear = async () => {
    setSaving(true);
    try {
      await deleteBrandProfile();
      onChange(null);
      setConfirmClear(false);
      toast.success('Brand voice cleared');
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Could not clear brand voice');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div className="h-96 animate-pulse rounded-2xl bg-white/5" />;

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      <form onSubmit={save} className="space-y-5 rounded-2xl border border-white/10 bg-white/[0.03] p-5 sm:p-6 lg:col-span-8">
        <div className="flex items-start gap-3">
          <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-indigo-600"><Wand2 className="h-5 w-5" /></span>
          <div>
            <h2 className="text-xl font-bold">Brand Voice</h2>
            <p className="text-sm text-indigo-200/80">Teach the AI Writer how your brand sounds. Every draft you generate while signed in will follow this profile.</p>
          </div>
        </div>

        <div>
          <div className="mb-1.5 flex items-center justify-between"><label htmlFor="bv-name" className="text-sm font-medium text-indigo-100">Brand name</label><Counter value={form.brand_name} max={BRAND_LIMITS.brand_name} /></div>
          <input id="bv-name" value={form.brand_name} onChange={set('brand_name')} placeholder="e.g. Northpeak Coffee" className={fieldCls} />
        </div>

        <div>
          <div className="mb-1.5 flex items-center justify-between"><label htmlFor="bv-tone" className="text-sm font-medium text-indigo-100">Tone of voice</label><Counter value={form.tone} max={BRAND_LIMITS.tone} /></div>
          <div className="mb-2 flex flex-wrap gap-1.5">
            {TONE_PRESETS.map((t) => (
              <button type="button" key={t} onClick={() => toggleTone(t)}
                className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-xs transition ${toneHas(t) ? 'border-lime-400/60 bg-lime-400/15 text-lime-200' : 'border-white/10 bg-white/5 text-indigo-200 hover:bg-white/10'}`}>
                {toneHas(t) && <Check className="h-3 w-3" />}{t}
              </button>
            ))}
          </div>
          <input id="bv-tone" value={form.tone} onChange={set('tone')} placeholder="e.g. Warm, witty, never salesy. Short sentences. Speaks like a friend." className={fieldCls} />
        </div>

        <div>
          <div className="mb-1.5 flex items-center justify-between"><label htmlFor="bv-aud" className="text-sm font-medium text-indigo-100">Target audience</label><Counter value={form.audience} max={BRAND_LIMITS.audience} /></div>
          <textarea id="bv-aud" rows={3} value={form.audience} onChange={set('audience')} placeholder="e.g. Busy remote professionals aged 25-40 who care about ethically sourced coffee." className={`${fieldCls} resize-y`} />
        </div>

        <div>
          <div className="mb-1.5 flex items-center justify-between">
            <label htmlFor="bv-samples" className="text-sm font-medium text-indigo-100">Sample posts</label>
            <span className="flex items-center gap-3"><span className="text-xs text-indigo-300/70">{sampleCount} sample{sampleCount === 1 ? '' : 's'}</span><Counter value={form.sample_posts} max={BRAND_LIMITS.sample_posts} /></span>
          </div>
          <textarea id="bv-samples" rows={9} value={form.sample_posts} onChange={set('sample_posts')}
            placeholder={'Paste 2-5 of your best past posts. Separate each with a blank line or ---\n\nMonday fuel, sorted. Our new single-origin from Huila is here...\n---\nWe asked 500 customers what makes a great morning...'}
            className={`${fieldCls} resize-y leading-relaxed`} />
          <p className="mt-1 text-xs text-indigo-300/70">The AI matches their style, vocabulary and formatting without copying them.</p>
        </div>

        <div className="flex flex-wrap items-center gap-2 border-t border-white/10 pt-5">
          <button type="submit" disabled={saving || !dirty}
            className="inline-flex items-center gap-2 rounded-xl bg-lime-400 px-5 py-2.5 text-sm font-semibold text-indigo-950 hover:bg-lime-300 disabled:opacity-60">
            {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}{profile ? 'Save changes' : 'Save brand voice'}
          </button>
          {dirty && <button type="button" onClick={() => setForm(toInput(profile))} className="rounded-xl px-4 py-2.5 text-sm text-indigo-100 hover:bg-white/10">Discard changes</button>}
          {profile && !confirmClear && (
            <button type="button" onClick={() => setConfirmClear(true)} className="ml-auto inline-flex items-center gap-1.5 rounded-xl px-3 py-2.5 text-sm text-rose-300 hover:bg-rose-500/10"><Trash2 className="h-4 w-4" />Clear profile</button>
          )}
          {confirmClear && (
            <span className="ml-auto flex items-center gap-2">
              <span className="text-sm text-rose-200">Delete your brand voice?</span>
              <button type="button" disabled={saving} onClick={clear} className="rounded-lg bg-rose-500 px-3 py-2 text-sm font-semibold text-white hover:bg-rose-400">Delete</button>
              <button type="button" onClick={() => setConfirmClear(false)} className="rounded-lg px-3 py-2 text-sm text-indigo-100 hover:bg-white/10">Cancel</button>
            </span>
          )}
        </div>
      </form>

      <aside className="space-y-4 lg:col-span-4">
        <div className="rounded-2xl border border-white/10 bg-gradient-to-b from-indigo-950/80 to-slate-900/80 p-5 lg:sticky lg:top-24">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold">Voice summary</h3>
            <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${profile ? 'bg-lime-400/15 text-lime-300' : 'bg-white/10 text-indigo-200'}`}>{profile ? 'Active' : 'Not set'}</span>
          </div>
          <ul className="mt-4 space-y-3 text-sm">
            {[
              { icon: Building2, label: 'Brand', value: form.brand_name },
              { icon: Mic, label: 'Tone', value: form.tone },
              { icon: Users, label: 'Audience', value: form.audience },
              { icon: MessageSquareQuote, label: 'Samples', value: sampleCount ? `${sampleCount} example post${sampleCount === 1 ? '' : 's'}` : '' },
            ].map(({ icon: Icon, label, value }) => (
              <li key={label} className="flex gap-3">
                <Icon className="mt-0.5 h-4 w-4 shrink-0 text-violet-300" />
                <div className="min-w-0"><p className="text-xs text-indigo-300">{label}</p><p className={`break-words ${value ? 'text-white' : 'text-indigo-300/50'}`}>{value || 'Not set'}</p></div>
              </li>
            ))}
          </ul>
          {profile && <p className="mt-4 text-xs text-indigo-300/70">Last saved {new Date(profile.updated_at).toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' })}</p>}
          <button type="button" onClick={onTryIt} disabled={!profile}
            className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 py-2.5 text-sm font-semibold text-white hover:bg-white/10 disabled:opacity-50">
            <Sparkles className="h-4 w-4 text-lime-400" />Try it in the AI Writer
          </button>
        </div>
      </aside>
    </div>
  );
};

export default BrandVoicePanel;
