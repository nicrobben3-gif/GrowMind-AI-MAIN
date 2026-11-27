import React, { useEffect, useState } from 'react';
import { Play, Pause, Sparkles, CalendarClock, BarChart3, Rocket, ChevronLeft, ChevronRight } from 'lucide-react';
import Modal from './Modal';

const STEPS = [
  { icon: Sparkles, title: 'Describe your idea', body: 'Type a topic like “Launching our spring collection”. GrowMind drafts platform-ready posts in your brand voice.',
    preview: ['Prompt: Launching our spring collection', 'LinkedIn: Spring is here — and so is our most sustainable line yet...', 'Instagram: New season, new colors. Swipe to meet Spring 26 ...', 'X: Fresh drop. Fresh energy. Spring 26 is live.'] },
  { icon: CalendarClock, title: 'Schedule at the perfect time', body: 'Our timing model picks the best publishing window for every platform and queues each post automatically.',
    preview: ['LinkedIn — Tue 9:15 AM (predicted +38% reach)', 'Instagram — Wed 6:40 PM (predicted +52% reach)', 'X — Tue 12:05 PM (predicted +21% reach)', 'Status: 3 posts queued'] },
  { icon: BarChart3, title: 'Track what works', body: 'Engagement, reach and conversions roll up into one dashboard, with AI insights explaining each change.',
    preview: ['Reach: 128.4K (+24%)', 'Engagement rate: 6.8% (+1.9 pts)', 'Top post: Instagram carousel', 'Insight: Carousels outperform single images by 2.3x'] },
  { icon: Rocket, title: 'Grow on autopilot', body: 'GrowMind learns from results and suggests your next best posts, so growth compounds week after week.',
    preview: ['Suggested: Behind-the-scenes reel (Thu)', 'Suggested: Customer story thread (Fri)', 'Trending hashtag: #springstyle (+340%)', 'Weekly growth forecast: +12% followers'] },
];
const STEP_MS = 5000;

const DemoModal: React.FC<{ open: boolean; onClose: () => void; onStartTrial: () => void }> = ({ open, onClose, onStartTrial }) => {
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => { if (open) { setStep(0); setProgress(0); setPlaying(true); } }, [open]);

  useEffect(() => {
    if (!open || !playing) return;
    const id = setInterval(() => setProgress((p) => Math.min(100, p + 100 / (STEP_MS / 100))), 100);
    return () => clearInterval(id);
  }, [open, playing]);

  useEffect(() => {
    if (progress >= 100) {
      setStep((s) => (s + 1) % STEPS.length);
      setProgress(0);
    }
  }, [progress]);

  const go = (i: number) => { setStep((i + STEPS.length) % STEPS.length); setProgress(0); };
  const s = STEPS[step];
  const Icon = s.icon;

  return (
    <Modal open={open} onClose={onClose} maxWidth="max-w-3xl">
      <p className="text-xs font-semibold uppercase tracking-widest text-lime-400">Product walkthrough</p>
      <h3 className="mt-1 text-2xl font-bold text-white">See GrowMind AI in 20 seconds</h3>

      <div className="mt-5 flex gap-1.5">
        {STEPS.map((_, i) => (
          <button key={i} onClick={() => go(i)} className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/10" aria-label={`Go to step ${i + 1}`}>
            <div className="h-full bg-lime-400 transition-all" style={{ width: i < step ? '100%' : i === step ? `${progress}%` : '0%' }} />
          </button>
        ))}
      </div>

      <div className="mt-6 grid gap-6 md:grid-cols-2">
        <div key={step} className="animate-slide-in">
          <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-indigo-600">
            <Icon className="h-6 w-6 text-white" />
          </div>
          <p className="mt-4 text-sm text-indigo-300">Step {step + 1} of {STEPS.length}</p>
          <h4 className="text-xl font-semibold text-white">{s.title}</h4>
          <p className="mt-2 text-indigo-100/80">{s.body}</p>
        </div>
        <div key={`p-${step}`} className="rounded-xl border border-white/10 bg-slate-900/70 p-4 font-mono text-xs sm:text-sm animate-fade-in">
          <div className="mb-3 flex gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-rose-400" /><span className="h-2.5 w-2.5 rounded-full bg-amber-400" /><span className="h-2.5 w-2.5 rounded-full bg-lime-400" />
          </div>
          {s.preview.map((line, i) => (
            <p key={line} className="py-1.5 text-indigo-100 border-b border-white/5 last:border-0 animate-slide-in" style={{ animationDelay: `${i * 150}ms`, animationFillMode: 'both' }}>
              <span className="text-lime-400 mr-2">›</span>{line}
            </p>
          ))}
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <button onClick={() => go(step - 1)} className="rounded-lg border border-white/15 p-2 text-white hover:bg-white/10" aria-label="Previous"><ChevronLeft className="h-4 w-4" /></button>
          <button onClick={() => setPlaying((p) => !p)} className="rounded-lg border border-white/15 p-2 text-white hover:bg-white/10" aria-label={playing ? 'Pause' : 'Play'}>
            {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
          </button>
          <button onClick={() => go(step + 1)} className="rounded-lg border border-white/15 p-2 text-white hover:bg-white/10" aria-label="Next"><ChevronRight className="h-4 w-4" /></button>
        </div>
        <button onClick={() => { onClose(); onStartTrial(); }} className="gm-glow rounded-xl bg-lime-400 px-5 py-2.5 font-semibold text-indigo-950 hover:bg-lime-300">
          Start Free Trial
        </button>
      </div>
    </Modal>
  );
};

export default DemoModal;
