import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react';
import { TESTIMONIALS } from '@/data/site';
import Reveal from './Reveal';

const Testimonials: React.FC = () => {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [perView, setPerView] = useState(1);

  useEffect(() => {
    const update = () => setPerView(window.innerWidth >= 1024 ? 3 : window.innerWidth >= 768 ? 2 : 1);
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);

  const maxIndex = TESTIMONIALS.length - perView;
  useEffect(() => { if (index > maxIndex) setIndex(0); }, [maxIndex, index]);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => setIndex((i) => (i >= maxIndex ? 0 : i + 1)), 5000);
    return () => clearInterval(id);
  }, [paused, maxIndex]);

  const prev = () => setIndex((i) => (i <= 0 ? maxIndex : i - 1));
  const next = () => setIndex((i) => (i >= maxIndex ? 0 : i + 1));

  return (
    <section id="testimonials" className="relative overflow-hidden bg-slate-950 py-24 sm:py-32">
      <div className="absolute right-0 top-1/3 h-96 w-96 rounded-full bg-lime-400/5 blur-3xl" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-widest text-lime-400">Customer stories</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-5xl">Loved by marketers who ship</h2>
          </div>
          <div className="flex gap-2">
            <button onClick={prev} aria-label="Previous testimonial" className="rounded-full border border-white/15 p-3 text-white hover:bg-white/10 transition"><ChevronLeft className="h-5 w-5" /></button>
            <button onClick={next} aria-label="Next testimonial" className="rounded-full border border-white/15 p-3 text-white hover:bg-white/10 transition"><ChevronRight className="h-5 w-5" /></button>
          </div>
        </Reveal>

        <div className="mt-12 overflow-hidden" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
          <div className="flex transition-transform duration-700 ease-out" style={{ transform: `translateX(-${(index * 100) / perView}%)` }}>
            {TESTIMONIALS.map((t) => (
              <div key={t.name} className="shrink-0 px-2.5" style={{ width: `${100 / perView}%` }}>
                <figure className="flex h-full flex-col rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.06] to-white/[0.02] p-7 hover:border-violet-400/30 transition">
                  <div className="flex items-center justify-between">
                    <Quote className="h-8 w-8 text-violet-400/60" />
                    <span className="rounded-full bg-lime-400/15 px-3 py-1 text-xs font-semibold text-lime-300">{t.metric}</span>
                  </div>
                  <div className="mt-4 flex gap-0.5">{Array.from({ length: 5 }).map((_, i) => <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />)}</div>
                  <blockquote className="mt-4 flex-1 text-base font-light leading-relaxed text-indigo-50">"{t.quote}"</blockquote>
                  <figcaption className="mt-6 flex items-center gap-3 border-t border-white/10 pt-5">
                    <img src={t.img} alt={t.name} className="h-12 w-12 rounded-full object-cover ring-2 ring-violet-500/40" loading="lazy" />
                    <div className="flex-1">
                      <p className="font-semibold text-white">{t.name}</p>
                      <p className="text-xs text-indigo-300">{t.role}</p>
                    </div>
                    <span className="text-sm font-bold tracking-tight text-white/50">{t.company}</span>
                  </figcaption>
                </figure>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-8 flex justify-center gap-2">
          {Array.from({ length: maxIndex + 1 }).map((_, i) => (
            <button key={i} onClick={() => setIndex(i)} aria-label={`Go to slide ${i + 1}`}
              className={`h-2 rounded-full transition-all ${i === index ? 'w-8 bg-lime-400' : 'w-2 bg-white/20 hover:bg-white/40'}`} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
