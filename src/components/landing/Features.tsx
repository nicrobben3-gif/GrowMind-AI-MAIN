import React from 'react';
import { FEATURES } from '@/data/site';
import Reveal from './Reveal';

const Features: React.FC = () => (
  <section id="features" className="relative overflow-hidden bg-slate-950 py-24 sm:py-32">
    <div className="absolute left-1/2 top-0 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-violet-700/10 blur-3xl" />
    <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <Reveal className="mx-auto max-w-2xl text-center">
        <p className="text-sm font-semibold uppercase tracking-widest text-lime-400">Features</p>
        <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-5xl">One workspace for your social media</h2>
        <p className="mt-4 text-lg font-light text-indigo-200/80">Write a week of posts in one sitting, put them in a queue, and see what got people to call.</p>
      </Reveal>
      <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {FEATURES.map((f, i) => (
          <Reveal key={f.title} delay={(i % 3) * 100}>
            <article className="group relative h-full overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.06] to-white/[0.02] p-7 transition duration-300 hover:-translate-y-1.5 hover:border-violet-400/40 hover:shadow-2xl hover:shadow-violet-900/30">
              <div className="absolute -right-12 -top-12 h-32 w-32 rounded-full bg-violet-500/0 blur-2xl transition group-hover:bg-violet-500/30" />
              <div className="relative flex items-center justify-between">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-indigo-600 shadow-lg shadow-violet-600/30 transition group-hover:scale-110">
                  <f.icon className="h-6 w-6 text-white" />
                </span>
                <span className="rounded-full border border-white/10 px-2.5 py-1 text-[11px] font-medium text-indigo-200">{f.tag}</span>
              </div>
              <h3 className="relative mt-6 text-lg font-semibold text-white">{f.title}</h3>
              <p className="relative mt-2 text-sm font-light leading-relaxed text-indigo-200/80">{f.desc}</p>
            </article>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

export default Features;
