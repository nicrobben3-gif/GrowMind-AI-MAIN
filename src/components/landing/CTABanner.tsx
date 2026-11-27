import React from 'react';
import { ArrowRight, Play, ShieldCheck, Clock, CreditCard } from 'lucide-react';
import Reveal from './Reveal';

const CTABanner: React.FC<{ onStartTrial: () => void; onWatchDemo: () => void }> = ({ onStartTrial, onWatchDemo }) => (
  <section id="cta" className="bg-slate-950 px-4 py-20 sm:px-6 lg:px-8">
    <Reveal className="mx-auto max-w-6xl">
      <div className="gm-animated-gradient relative overflow-hidden rounded-[2rem] border border-white/10 px-6 py-16 text-center sm:px-16 sm:py-20">
        <div className="gm-grid-bg absolute inset-0 opacity-60" />
        <div className="gm-blob absolute -right-20 -top-20 h-72 w-72 rounded-full bg-lime-400/20 blur-3xl" />
        <div className="gm-blob absolute -bottom-24 -left-16 h-72 w-72 rounded-full bg-violet-500/30 blur-3xl" />
        <div className="relative">
          <h2 className="mx-auto max-w-3xl text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
            Ready to put your growth on autopilot?
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-lg font-light text-indigo-100/85">
            Join 12,000+ brands using GrowMind AI to create, publish and grow — in a fraction of the time.
          </p>
          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <button onClick={onStartTrial} className="gm-glow w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-lime-400 px-8 py-4 font-semibold text-indigo-950 hover:bg-lime-300">
              Start Free Trial <ArrowRight className="h-5 w-5" />
            </button>
            <button onClick={onWatchDemo} className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/5 px-8 py-4 font-semibold text-white hover:bg-white/15 transition">
              <Play className="h-4 w-4 fill-white" />Watch Demo
            </button>
          </div>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-indigo-100/75">
            <span className="flex items-center gap-1.5"><CreditCard className="h-4 w-4" />No credit card</span>
            <span className="flex items-center gap-1.5"><Clock className="h-4 w-4" />Setup in 2 minutes</span>
            <span className="flex items-center gap-1.5"><ShieldCheck className="h-4 w-4" />Cancel anytime</span>
          </div>
        </div>
      </div>
    </Reveal>
  </section>
);

export default CTABanner;
