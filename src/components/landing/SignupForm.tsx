import React, { useState } from 'react';
import { Loader2, CheckCircle2, ArrowRight } from 'lucide-react';
import { isValidEmail, subscribeContact } from '@/lib/crm';

interface Props {
  source: string;
  tags: string[];
  submitLabel?: string;
  showName?: boolean;
  plan?: string;
  successMessage?: string;
  onSuccess?: () => void;
}

const inputCls =
  'w-full rounded-xl bg-white/5 border border-white/15 px-4 py-3 text-white placeholder:text-indigo-200/50 focus:outline-none focus:ring-2 focus:ring-lime-400/70 focus:border-transparent transition';

const SignupForm: React.FC<Props> = ({
  source, tags, submitLabel = 'Get Started', showName = false, plan,
  successMessage = "You're in! Check your inbox for next steps.", onSuccess,
}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [smsOptIn, setSmsOptIn] = useState(true);
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [error, setError] = useState('');

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (showName && !name.trim()) return setError('Please enter your name.');
    if (!isValidEmail(email)) return setError('Please enter a valid email address.');
    setStatus('loading');
    try {
      await subscribeContact({
        email, name, phone, smsOptIn, source,
        tags: plan ? [...tags, `plan-${plan}`] : tags,
      });
      setStatus('success');
      onSuccess?.();
    } catch (err) {
      setStatus('error');
      setError(err instanceof Error ? err.message : 'Something went wrong.');
    }
  };

  if (status === 'success') {
    return (
      <div className="flex items-start gap-3 rounded-xl border border-lime-400/30 bg-lime-400/10 p-4 text-lime-100">
        <CheckCircle2 className="h-5 w-5 shrink-0 text-lime-400 mt-0.5" />
        <p className="text-sm">{successMessage}</p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="space-y-3" noValidate>
      {showName && (
        <div>
          <label className="sr-only" htmlFor={`${source}-name`}>Full name</label>
          <input id={`${source}-name`} className={inputCls} placeholder="Full name" value={name} onChange={(e) => setName(e.target.value)} />
        </div>
      )}
      <div>
        <label className="sr-only" htmlFor={`${source}-email`}>Email</label>
        <input id={`${source}-email`} type="email" className={inputCls} placeholder="Work email" value={email} onChange={(e) => setEmail(e.target.value)} />
      </div>
      <div>
        <label className="block text-xs text-indigo-200/70 mb-1" htmlFor={`${source}-phone`}>Phone number (optional)</label>
        <input id={`${source}-phone`} type="tel" className={inputCls} placeholder="+1 555 123 4567" value={phone} onChange={(e) => setPhone(e.target.value)} />
      </div>
      <label className="flex items-start gap-2 text-xs text-indigo-200/70 cursor-pointer">
        <input type="checkbox" checked={smsOptIn} onChange={(e) => setSmsOptIn(e.target.checked)} className="mt-0.5 h-4 w-4 accent-lime-400" />
        <span>Text me updates. Msg &amp; data rates may apply. Reply STOP to unsubscribe.</span>
      </label>
      {error && <p className="text-sm text-rose-300">{error}</p>}
      <button
        type="submit"
        disabled={status === 'loading'}
        className="gm-glow w-full inline-flex items-center justify-center gap-2 rounded-xl bg-lime-400 px-5 py-3 font-semibold text-indigo-950 hover:bg-lime-300 disabled:opacity-70"
      >
        {status === 'loading' ? <Loader2 className="h-4 w-4 animate-spin" /> : <>{submitLabel}<ArrowRight className="h-4 w-4" /></>}
      </button>
    </form>
  );
};

export default SignupForm;
