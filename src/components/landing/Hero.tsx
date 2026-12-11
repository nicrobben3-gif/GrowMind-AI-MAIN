import React, { useEffect, useState } from 'react';
import { Play, ArrowRight, TrendingUp, Sparkles, Zap } from 'lucide-react';

const BARS = [38, 52, 45, 61, 58, 72, 68, 84, 79, 92, 88, 100];

const HeroMockup: React.FC = () => {
  const [tick, setTick] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setTick((t) => t + 1), 2200);
    return () => clearInterval(id);
  }, []);
  const followers = 48210 + tick * 17;
  const insights = [
    'Carousel posts drive 2.3x more saves this week',
    'Best time to post on LinkedIn: Tue 9:15 AM',
    '#growthmarketing trending +340% in your niche',
  ];

  return (
    <div className="relative mx-auto w-full max-w-xl">
      <div className="absolute -inset-6 rounded-[2rem] bg-gradient-to-tr from-violet-600/40 via-indigo-500/20 to-lime-400/30 blur-3xl" />
      <div className="gm-float relative rounded-2xl border border-white/15 bg-slate-900/80 p-5 shadow-2xl shadow-indigo-950/60 backdrop-blur-xl">
        <div className="flex items-center justify-between">
          <div className="flex gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-rose-400" /><span className="h-2.5 w-2.5 rounded-full bg-amber-400" /><span className="h-2.5 w-2.5 rounded-full bg-lime-400" />
          </div>
          <span className="text-[11px] text-indigo-300">Example view</span>
        </div>
        <div className="mt-4 grid grid-cols-3 gap-3">
          {[
            { l: 'Followers', v: followers.toLocaleString(), c: '+12.4%' },
            { l: 'Engagement', v: '6.8%', c: '+1.9 pts' },
            { l: 'Reach', v: '128K', c: '+24%' },
          ].map((s) => (
            <div key={s.l} className="rounded-xl border border-white/10 bg-white/5 p-3">
              <p className="text-[10px] uppercase tracking-wider text-indigo-300/80">{s.l}</p>
              <p className="mt-1 text-base sm:text-lg font-bold text-white tabular-nums">{s.v}</p>
              <p className="text-[11px] text-lime-400">{s.c}</p>
            </div>
          ))}
        </div>
        <div className="mt-4 rounded-xl border border-white/10 bg-white/5 p-4">
          <div className="flex items-center justify-between text-xs text-indigo-200">
            <span>Growth trajectory</span><span className="text-lime-400 flex items-center gap-1"><TrendingUp className="h-3 w-3" />Forecast</span>
          </div>
          <div className="mt-3 flex h-28 items-end gap-1.5">
            {BARS.map((h, i) => (
              <div key={i} className="flex-1 rounded-t-md bg-gradient-to-t from-indigo-600 to-violet-400 transition-all duration-700"
                style={{ height: `${Math.max(20, h - ((i + tick) % 4) * 4)}%`, opacity: i > 8 ? 0.55 : 1 }} />
            ))}
          </div>
        </div>
        <div className="mt-4 flex items-start gap-3 rounded-xl border border-lime-400/20 bg-lime-400/10 p-3">
          <Sparkles className="h-4 w-4 shrink-0 text-lime-400 mt-0.5" />
          <p key={tick} className="text-xs text-lime-50 animate-fade-in">{insights[tick % insights.length]}</p>
        </div>
        <p className="mt-3 text-[10px] leading-relaxed text-indigo-300/60">Example dashboard. The numbers are sample data, not a customer account.</p>
      </div>

      <div className="gm-float-delay absolute -left-4 sm:-left-10 -bottom-6 hidden sm:flex items-center gap-3 rounded-xl border border-white/15 bg-slate-900/90 px-4 py-3 shadow-xl backdrop-blur">
        <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-lime-400/15"><Zap className="h-4 w-4 text-lime-400" /></span>
        <div><p className="text-xs text-indigo-300">Post published</p><p className="text-sm font-semibold text-white">LinkedIn · 9:15 AM</p></div>
      </div>
      <div className="gm-float-delay absolute -right-3 sm:-right-8 -top-6 hidden sm:block rounded-xl border border-white/15 bg-slate-900/90 px-4 py-3 shadow-xl backdrop-blur">
        <p className="text-xs text-indigo-300">AI score</p>
        <p className="text-xl font-bold text-white">94<span className="text-sm text-indigo-300">/100</span></p>
      </div>
    </div>
  );
};

const Hero: React.FC<{ onStartTrial: () => void; onWatchDemo: () => void }> = ({ onStartTrial, onWatchDemo }) => (
  <section id="top" className="gm-animated-gradient relative overflow-hidden pt-28 pb-20 sm:pt-36 sm:pb-28">
    <div className="gm-grid-bg absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
    <div className="gm-blob absolute -top-24 -left-24 h-96 w-96 rounded-full bg-violet-600/30 blur-3xl" />
    <div className="gm-blob absolute bottom-0 right-0 h-96 w-96 rounded-full bg-lime-400/10 blur-3xl" style={{ animationDelay: '4s' }} />

    <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
      <div className="text-center lg:text-left animate-slide-in">
        <a href="#features" className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-indigo-100 hover:bg-white/10">
          <span className="rounded-full bg-lime-400 px-2 py-0.5 text-[10px] font-bold text-indigo-950">LOCAL</span>
          Made for local service businesses <ArrowRight className="h-3 w-3" />
        </a>
        <h1 className="mt-6 text-4xl font-extrabold leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-6xl">
          Missed calls are lost jobs.{' '}
          <span className="bg-gradient-to-r from-violet-300 via-indigo-200 to-lime-300 bg-clip-text text-transparent">We text the caller back for you.</span>
        </h1>
        <p className="mx-auto lg:mx-0 mt-6 max-w-xl text-lg font-light text-indigo-100/80">
          AI missed-call text-back, social posting and websites for local service businesses.
        </p>
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3">
          <button onClick={onStartTrial} className="gm-glow w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-lime-400 px-7 py-4 text-base font-semibold text-indigo-950 hover:bg-lime-300">
            Start free <ArrowRight className="h-5 w-5" />
          </button>
          <button id="demo" onClick={onWatchDemo} className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/5 px-7 py-4 text-base font-semibold text-white hover:bg-white/10 transition">
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-white/15"><Play className="h-3.5 w-3.5 fill-white" /></span>
            Watch Demo
          </button>
        </div>
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 text-sm text-indigo-200/80">
          <span>No credit card required</span>
          <span className="hidden sm:inline text-white/20">|</span>
          <span>Works on the phone number you already use</span>
        </div>
      </div>
      <HeroMockup />
    </div>

    <div className="relative mx-auto mt-20 max-w-7xl px-4 sm:px-6 lg:px-8">
      <p className="text-center text-sm font-light text-indigo-200/70">
        Built for salons, roofers, plumbers, landscapers, cleaners and auto shops.
      </p>
    </div>
  </section>
);

export default Hero;
