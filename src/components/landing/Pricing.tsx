import React from 'react';
import { Check, Sparkles } from 'lucide-react';
import { PLANS, PLAN_FREE_NOTE, BOOKING_URL } from '@/data/site';
import Reveal from './Reveal';

export type Billing = 'monthly' | 'annual';

const Pricing: React.FC<{ onSelectPlan: (planId: string, billing: Billing) => void }> = ({ onSelectPlan }) => (
  <section id="pricing" className="relative bg-gradient-to-b from-slate-950 via-indigo-950/60 to-slate-950 py-24 sm:py-32">
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <Reveal className="mx-auto max-w-2xl text-center">
        <p className="text-sm font-semibold uppercase tracking-widest text-lime-400">Pricing</p>
        <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-5xl">Plans for one shop, not a marketing department</h2>
        <p className="mt-4 text-lg font-light text-indigo-200/80">Prices are in USD, per month. {PLAN_FREE_NOTE}</p>
      </Reveal>

      <div className="mt-14 grid items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {PLANS.map((p, i) => (
          <Reveal key={p.id} delay={i * 120} className="h-full">
            <div className={`relative flex h-full flex-col rounded-3xl p-7 transition duration-300 hover:-translate-y-1.5 ${p.popular
              ? 'border-2 border-lime-400/70 bg-gradient-to-b from-violet-600/30 via-indigo-900/60 to-slate-900 shadow-2xl shadow-violet-700/30'
              : 'border border-white/10 bg-white/[0.04] hover:border-white/20'}`}>
              {p.popular && (
                <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 inline-flex items-center gap-1 rounded-full bg-lime-400 px-3 py-1 text-xs font-bold text-indigo-950 shadow-lg">
                  <Sparkles className="h-3 w-3" />Most popular
                </span>
              )}
              <h3 className="text-xl font-bold text-white">{p.name}</h3>
              <p className="mt-1 text-sm font-light text-indigo-200/80">{p.tagline}</p>
              <div className="mt-6 flex items-end gap-1">
                <span className="text-5xl font-extrabold tracking-tight text-white">${p.monthly}</span>
                <span className="mb-1.5 text-sm text-indigo-300">/month</span>
              </div>
              <p className="mt-1 h-5 text-xs text-indigo-300">Cancel anytime</p>

              <button onClick={() => onSelectPlan(p.id, 'monthly')}
                className={`mt-7 rounded-xl py-3.5 font-semibold transition ${p.popular ? 'gm-glow bg-lime-400 text-indigo-950 hover:bg-lime-300' : 'bg-white/10 text-white hover:bg-white/20'}`}>{p.cta}</button>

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
        ))}
      </div>

      <div className="mt-12 space-y-3 text-center text-sm text-indigo-300/80">
        <p>
          A website for your business is a flat $300, one time.{' '}
          <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="font-semibold text-lime-300 hover:text-lime-200">Book a call</a> to start one.
        </p>
        <p>Work beyond these plans, such as full campaign management, is quoted per business.</p>
        <p>Pay by card, bank debit or USD stablecoins (USDC / USDT).</p>
      </div>
    </div>
  </section>
);

export default Pricing;
