import React, { useEffect, useState } from 'react';
import { Loader2, Brain } from 'lucide-react';
import Modal from './Modal';
import { supabase } from '@/lib/supabase';
import { isValidEmail, subscribeContact } from '@/lib/crm';
import { authRedirectUrl } from '@/data/site';

const inputCls =
  'w-full rounded-xl bg-white/5 border border-white/15 px-4 py-3 text-white placeholder:text-indigo-200/50 focus:outline-none focus:ring-2 focus:ring-lime-400/70';

const AuthModal: React.FC<{ open: boolean; onClose: () => void; initialMode?: 'signin' | 'signup' }> = ({ open, onClose, initialMode = 'signin' }) => {
  const [mode, setMode] = useState(initialMode);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [phone, setPhone] = useState('');
  const [smsOptIn, setSmsOptIn] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [info, setInfo] = useState('');

  useEffect(() => { if (open) { setMode(initialMode); setError(''); setInfo(''); } }, [open, initialMode]);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(''); setInfo('');
    if (mode === 'signup' && !name.trim()) return setError('Please enter your name.');
    if (!isValidEmail(email)) return setError('Please enter a valid email.');
    if (password.length < 8) return setError('Password must be at least 8 characters.');
    setLoading(true);
    try {
      if (mode === 'signin') {
        const { error: err } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
        if (err) throw err;
        onClose();
      } else {
        const { data, error: err } = await supabase.auth.signUp({
          email: email.trim(), password,
          options: { data: { full_name: name.trim() }, emailRedirectTo: authRedirectUrl('/app') },
        });
        if (err) throw err;
        subscribeContact({ email, name, phone, smsOptIn, source: 'signup', tags: ['account', 'trial'] }).catch(() => {});
        if (data.session) onClose();
        else setInfo('Account created! Check your inbox to confirm your email, then sign in.');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Authentication failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal open={open} onClose={onClose}>
      <div className="mb-6 text-center">
        <span className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-lime-400"><Brain className="h-6 w-6 text-white" /></span>
        <h3 className="mt-4 text-2xl font-bold text-white">{mode === 'signin' ? 'Welcome back' : 'Create your account'}</h3>
        <p className="mt-1 text-sm text-indigo-200/80">{mode === 'signin' ? 'Sign in to your GrowMind workspace' : 'Start growing with AI in minutes'}</p>
      </div>
      <form onSubmit={submit} className="space-y-3" noValidate>
        {mode === 'signup' && <input className={inputCls} placeholder="Full name" value={name} onChange={(e) => setName(e.target.value)} aria-label="Full name" />}
        <input className={inputCls} type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} aria-label="Email" autoComplete="email" />
        <input className={inputCls} type="password" placeholder="Password (min 8 characters)" value={password} onChange={(e) => setPassword(e.target.value)} aria-label="Password"
          autoComplete={mode === 'signin' ? 'current-password' : 'new-password'} />
        {mode === 'signup' && (
          <>
            <div>
              <label className="block text-xs text-indigo-200/70 mb-1" htmlFor="auth-phone">Phone number (optional)</label>
              <input id="auth-phone" className={inputCls} type="tel" placeholder="+1 555 123 4567" value={phone} onChange={(e) => setPhone(e.target.value)} />
            </div>
            <label className="flex items-start gap-2 text-xs text-indigo-200/70 cursor-pointer">
              <input type="checkbox" checked={smsOptIn} onChange={(e) => setSmsOptIn(e.target.checked)} className="mt-0.5 h-4 w-4 accent-lime-400" />
              <span>Text me updates. Msg &amp; data rates may apply. Reply STOP to unsubscribe.</span>
            </label>
          </>
        )}
        {error && <p className="text-sm text-rose-300">{error}</p>}
        {info && <p className="text-sm text-lime-300">{info}</p>}
        <button type="submit" disabled={loading} className="gm-glow inline-flex w-full items-center justify-center gap-2 rounded-xl bg-lime-400 py-3 font-semibold text-indigo-950 hover:bg-lime-300 disabled:opacity-70">
          {loading && <Loader2 className="h-4 w-4 animate-spin" />}{mode === 'signin' ? 'Sign in' : 'Create account'}
        </button>
      </form>
      <p className="mt-5 text-center text-sm text-indigo-200/80">
        {mode === 'signin' ? "Don't have an account? " : 'Already have an account? '}
        <button onClick={() => { setMode(mode === 'signin' ? 'signup' : 'signin'); setError(''); setInfo(''); }} className="font-semibold text-lime-400 hover:underline">
          {mode === 'signin' ? 'Sign up free' : 'Sign in'}
        </button>
      </p>
    </Modal>
  );
};

export default AuthModal;
