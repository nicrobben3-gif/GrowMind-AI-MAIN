import React from 'react';
import { ArrowRight } from 'lucide-react';
import { BOOKING_URL, SERVICES } from '@/data/site';
import Reveal from './Reveal';

const Services: React.FC = () => (
  <section id="services" className="relative bg-slate-950 py-20 sm:py-24">
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <Reveal className="mx-auto max-w-2xl text-center">
        <p className="text-sm font-semibold uppercase tracking-widest text-lime-400">What we do</p>
        <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-5xl">Three things, done for you</h2>
        <p className="mt-4 text-lg font-light text-indigo-200/80">
          You run the jobs. We answer the calls you miss and keep your name in front of the neighbourhood.
        </p>
      </Reveal>

      <div className="mt-12 grid gap-5 md:grid-cols-3">
        {SERVICES.map((s, i) => (
          <Reveal key={s.title} delay={i * 100}>
            <div className="flex h-full flex-col rounded-2xl border border-white/10 bg-white/[0.04] p-7 transition hover:border-lime-400/40">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-lime-400/15">
                <s.icon className="h-5 w-5 text-lime-300" />
              </span>
              <h3 className="mt-5 text-lg font-semibold text-white">{s.title}</h3>
              <p className="mt-2 flex-1 text-sm font-light leading-relaxed text-indigo-100/80">{s.body}</p>
              {s.price && <p className="mt-4 text-sm font-semibold text-lime-300">{s.price}</p>}
            </div>
          </Reveal>
        ))}
      </div>

      <div className="mt-10 text-center">
        <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-xl bg-lime-400 px-6 py-3 font-semibold text-indigo-950 hover:bg-lime-300">
          Book a call <ArrowRight className="h-4 w-4" />
        </a>
      </div>
    </div>
  </section>
);

export default Services;
