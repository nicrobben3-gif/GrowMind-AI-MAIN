import React from 'react';
import { Target, Heart, Lightbulb, CalendarDays } from 'lucide-react';
import { BOOKING_URL } from '@/data/site';
import Reveal from './Reveal';
import Counter from './Counter';

const VALUES = [
  { icon: Target, title: 'Outcomes over output', body: 'We measure success by the growth our customers see, not the number of posts produced.' },
  { icon: Heart, title: 'Human at the core', body: 'AI handles the heavy lifting so people can focus on creativity, strategy and relationships.' },
  { icon: Lightbulb, title: 'Radically transparent', body: 'Every insight explains its reasoning. No black boxes, no vanity metrics.' },
];

const About: React.FC = () => (
  <section id="about" className="relative bg-gradient-to-b from-slate-950 to-indigo-950/70 py-24 sm:py-32">
    <div className="mx-auto grid max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
      <Reveal className="relative">
        <div className="absolute -inset-4 rounded-3xl bg-gradient-to-tr from-violet-600/30 to-lime-400/20 blur-2xl" />
        <img src="https://d64gsuwffb70l.cloudfront.net/6b09747f7f11278e6b016baa_1795782004826_a41fcb57.webp" alt="The GrowMind AI team collaborating"
          className="relative aspect-[4/3] w-full rounded-3xl border border-white/10 object-cover shadow-2xl" loading="lazy" />
        <div className="absolute -bottom-6 right-4 sm:-right-6 rounded-2xl border border-white/15 bg-slate-900/90 p-5 shadow-xl backdrop-blur">
          <Counter value={48} suffix="+" className="text-3xl font-extrabold text-white" />
          <p className="text-xs text-indigo-300">Countries served</p>
        </div>
      </Reveal>
      <div>
        <Reveal>
          <p className="text-sm font-semibold uppercase tracking-widest text-lime-400">Our mission</p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-5xl">Give every brand a world-class growth team</h2>
          <p className="mt-5 text-lg font-light leading-relaxed text-indigo-200/80">
            GrowMind AI was founded in 2023 by marketers and machine-learning engineers who were tired of choosing between quality and consistency. We believe great marketing shouldn't require an army — it should require the right intelligence.
          </p>
          <p className="mt-4 font-light leading-relaxed text-indigo-200/70">
            Today we help 12,000+ creators, startups and agencies publish smarter content, reach the right people at the right moment, and understand what truly drives growth.
          </p>
        </Reveal>
        <div className="mt-8 space-y-4">
          {VALUES.map((v, i) => (
            <Reveal key={v.title} delay={i * 100}>
              <div className="flex gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-4 hover:border-violet-400/30 transition">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-500/20"><v.icon className="h-5 w-5 text-violet-300" /></span>
                <div><h3 className="font-semibold text-white">{v.title}</h3><p className="mt-1 text-sm font-light text-indigo-200/75">{v.body}</p></div>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal delay={300}>
          <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer"
            className="mt-8 inline-flex items-center gap-2 rounded-xl border border-white/20 px-5 py-3 font-semibold text-white hover:bg-white/10 transition">
            <CalendarDays className="h-4 w-4" />Book a call with our team
          </a>
        </Reveal>
      </div>
    </div>
  </section>
);

export default About;
