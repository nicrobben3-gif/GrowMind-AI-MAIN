import React, { useState } from 'react';
import { Check, Sparkles } from 'lucide-react';
import { PLANS, BOOKING_URL } from '@/data/site';
import Reveal from './Reveal';

export type Billing = 'monthly' | 'annual';

const Pricing: React.FC<{ onSelectPlan: (planId: string, billing: Billing) => void }> = ({ onSelectPlan }) => {
  const [billing, setBilling] = useState<Billing>('monthly');

  return (
    <section id="pricing" className="relative bg-gradient-to-b from-slate-950 via-indigo-950/60 to-slate-950 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-lime-400">Pricing</p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-5xl">Simple pricing that scales with you</h2>
          <p className="mt-4 text-lg font-light text-indigo-200/80">Start free for 14 days. Upgrade, downgrade or cancel anytime.</p>

          <div className="mt-8 inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/5 p-1" role="radiogroup" aria-label="Billing period">
            {(['monthly', 'annual'] as Billing[]).map((b) => (
              <button key={b} role="radio" aria-checked={billing === b} onClick={() => setBilling(b)}
                className={`relative rounded-full px-5 py-2.5 text-sm font-medium capitalize transition ${billing === b ? 'bg-white text-indigo-950 shadow' : 'text-indigo-200 hover:text-white'}`}>
                {b}
                {b === 'annual' && <span className={`ml-2 rounded-full px-2 py-0.5 text-[10px] font-bold ${billing === b ? 'bg-lime-400 text-indigo-950' : 'bg-lime-400/20 text-lime-300'}`}>-20%</span>}
              </button>
            ))}
          </div>
        </Reveal>

        <div className="mt-14 grid items-stretch gap-6 lg:grid-cols-3">
          {PLANS.map((p, i) => {
            const price = billing === 'monthly' ? p.monthly : p.annual;
            return (
              <Reveal key={p.id} delay={i * 120} className="h-full">
                <div className={`relative flex h-full flex-col rounded-3xl p-8 transition duration-300 hover:-translate-y-1.5 ${p.popular
                  ? 'border-2 border-lime-400/70 bg-gradient-to-b from-violet-600/30 via-indigo-900/60 to-slate-900 shadow-2xl shadow-violet-700/30 lg:scale-105'
                  : 'border border-white/10 bg-white/[0.04] hover:border-white/20'}`}>
                  {p.popular && (
                    <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 inline-flex items-center gap-1 rounded-full bg-lime-400 px-3 py-1 text-xs font-bold text-indigo-950 shadow-lg">
                      <Sparkles className="h-3 w-3" />Most popular
                    </span>
                  )}
                  <h3 className="text-xl font-bold text-white">{p.name}</h3>
                  <p className="mt-1 text-sm font-light text-indigo-200/80">{p.tagline}</p>
                  <div className="mt-6 flex items-end gap-1">
                    {price !== null ? (
                      <>
                        <span key={`${p.id}-${billing}`} className="text-5xl font-extrabold tracking-tight text-white animate-fade-in">${price}</span>
                        <span className="mb-1.5 text-sm text-indigo-300">/month</span>
                      </>
                    ) : (
                      <span className="text-5xl font-extrabold tracking-tight text-white">Custom</span>
                    )}
                  </div>
                  <p className="mt-1 h-5 text-xs text-indigo-300">
                    {price !== null && billing === 'annual' ? `Billed $${price * 12} yearly — save $${((p.monthly ?? 0) - price) * 12}` : price !== null ? 'Billed monthly' : 'Volume pricing & invoicing'}
                  </p>

                  {p.id === 'enterprise' ? (
                    <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer"
                      className="mt-7 block rounded-xl border border-white/20 py-3.5 text-center font-semibold text-white hover:bg-white/10 transition">{p.cta}</a>
                  ) : (
                    <button onClick={() => onSelectPlan(p.id, billing)}
                      className={`mt-7 rounded-xl py-3.5 font-semibold transition ${p.popular ? 'gm-glow bg-lime-400 text-indigo-950 hover:bg-lime-300' : 'bg-white/10 text-white hover:bg-white/20'}`}>{p.cta}</button>
                  )}

                  <ul className="mt-8 space-y-3 text-sm">
                    {p.features.map((f) => (
                      <li key={f} className="flex items-start gap-3 text-indigo-100">
                        <span className={`mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${p.popular ? 'bg-lime-400 text-indigo-950' : 'bg-white/10 text-lime-400'}`}><Check className="h-3 w-3" /></span>
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            );
          })}
        </div>
        <p className="mt-12 text-center text-sm text-indigo-300/80">
          Pay by card, bank debit or USD stablecoins (USDC / USDT). All plans include SSL, encrypted credentials and daily backups.
        </p>
      </div>
    </section>
  );
};

export default Pricing;
