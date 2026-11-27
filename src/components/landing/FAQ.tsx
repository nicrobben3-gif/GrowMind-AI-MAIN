import React, { useState } from 'react';
import { Plus, Search } from 'lucide-react';
import { FAQS, BOOKING_URL } from '@/data/site';
import Reveal from './Reveal';

const FAQ: React.FC = () => {
  const [open, setOpen] = useState<number | null>(0);
  const [query, setQuery] = useState('');
  const filtered = FAQS.map((f, i) => ({ ...f, i })).filter(
    (f) => f.q.toLowerCase().includes(query.toLowerCase()) || f.a.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <section id="faq" className="bg-slate-950 py-24 sm:py-32">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-lime-400">FAQ</p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-5xl">Questions, answered</h2>
          <div className="relative mx-auto mt-8 max-w-md">
            <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-indigo-300" />
            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search questions..." aria-label="Search FAQ"
              className="w-full rounded-xl border border-white/15 bg-white/5 py-3 pl-11 pr-4 text-white placeholder:text-indigo-200/40 focus:outline-none focus:ring-2 focus:ring-lime-400/60" />
          </div>
        </Reveal>
        <div className="mt-10 space-y-3">
          {filtered.length === 0 && (
            <p className="text-center text-indigo-300">No matches. <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="text-lime-400 underline">Ask our team directly</a>.</p>
          )}
          {filtered.map((f) => {
            const isOpen = open === f.i;
            return (
              <div key={f.q} className={`rounded-2xl border transition ${isOpen ? 'border-violet-400/40 bg-white/[0.06]' : 'border-white/10 bg-white/[0.02] hover:border-white/20'}`}>
                <button onClick={() => setOpen(isOpen ? null : f.i)} aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left">
                  <span className="font-semibold text-white">{f.q}</span>
                  <span className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition ${isOpen ? 'rotate-45 bg-lime-400 text-indigo-950' : 'bg-white/10 text-white'}`}>
                    <Plus className="h-4 w-4" />
                  </span>
                </button>
                <div className={`grid transition-all duration-300 ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
                  <div className="overflow-hidden"><p className="px-6 pb-5 font-light leading-relaxed text-indigo-200/80">{f.a}</p></div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
