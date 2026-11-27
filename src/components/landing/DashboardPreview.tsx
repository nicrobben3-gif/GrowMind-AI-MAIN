import React, { useMemo, useState } from 'react';
import {
  AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, BarChart, Bar, PieChart, Pie, Cell,
} from 'recharts';
import { LayoutDashboard, Sparkles, Lightbulb, TrendingUp, Eye, Heart, MousePointerClick, Users } from 'lucide-react';
import Reveal from './Reveal';
import AIGenerator from './AIGenerator';

type Range = '7d' | '30d' | '90d';
const RANGES: { id: Range; label: string; points: number }[] = [
  { id: '7d', label: '7 days', points: 7 },
  { id: '30d', label: '30 days', points: 30 },
  { id: '90d', label: '90 days', points: 90 },
];

const seeded = (seed: number) => { const x = Math.sin(seed) * 10000; return x - Math.floor(x); };

function buildSeries(points: number) {
  return Array.from({ length: points }).map((_, i) => {
    const base = 2000 + i * (6000 / points) * 3;
    const d = new Date(2026, 10, 27 - (points - 1 - i));
    return {
      date: d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      reach: Math.round(base + seeded(i + points) * 1800),
      engagement: Math.round((base + seeded(i * 3 + points) * 1500) * 0.32),
    };
  });
}

const PLATFORM_MIX = [
  { name: 'LinkedIn', value: 38, color: '#818cf8' },
  { name: 'Instagram', value: 27, color: '#a78bfa' },
  { name: 'X', value: 19, color: '#a3e635' },
  { name: 'TikTok', value: 16, color: '#22d3ee' },
];
const BEST_TIMES = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((d, i) => ({ day: d, score: [62, 91, 84, 77, 70, 45, 38][i] }));

const INSIGHTS = [
  { icon: TrendingUp, title: 'Carousels are winning', body: 'Multi-image posts earned 2.3x more saves than single images this period. Plan 2 more this week.' },
  { icon: Lightbulb, title: 'Shift LinkedIn earlier', body: 'Your audience peaks at 9:15 AM Tue-Thu. Moving posts 2 hours earlier is predicted to add +38% reach.' },
  { icon: Sparkles, title: 'Trend opportunity', body: '#aiworkflow is up 340% in your niche with low competition. Draft suggested in your queue.' },
];

const TABS = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'insights', label: 'AI Insights', icon: Lightbulb },
  { id: 'generate', label: 'Try AI Writer', icon: Sparkles },
] as const;

const tooltipStyle = { background: '#0f172a', border: '1px solid rgba(255,255,255,.1)', borderRadius: 12, color: '#fff', fontSize: 12 };

const DashboardPreview: React.FC<{ onRequireAuth?: () => void }> = ({ onRequireAuth }) => {
  const [tab, setTab] = useState<(typeof TABS)[number]['id']>('overview');
  const [range, setRange] = useState<Range>('30d');
  const [metric, setMetric] = useState<'reach' | 'engagement'>('reach');
  const points = RANGES.find((r) => r.id === range)!.points;
  const data = useMemo(() => buildSeries(points), [points]);

  const totals = useMemo(() => {
    const reach = data.reduce((s, d) => s + d.reach, 0);
    const eng = data.reduce((s, d) => s + d.engagement, 0);
    return [
      { label: 'Impressions', value: (reach / 1000).toFixed(1) + 'K', change: '+24.1%', icon: Eye },
      { label: 'Engagements', value: (eng / 1000).toFixed(1) + 'K', change: '+18.6%', icon: Heart },
      { label: 'Link clicks', value: Math.round(eng * 0.12).toLocaleString(), change: '+9.4%', icon: MousePointerClick },
      { label: 'New followers', value: Math.round(reach * 0.008).toLocaleString(), change: '+12.4%', icon: Users },
    ];
  }, [data]);

  return (
    <section id="dashboard" className="relative bg-slate-950 py-24 sm:py-32">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-violet-500/50 to-transparent" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-lime-400">Interactive preview</p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-5xl">Your growth command center</h2>
          <p className="mt-4 text-lg font-light text-indigo-200/80">Explore real-time analytics, AI-powered insights, and generate a post with our live AI writer — right here.</p>
        </Reveal>

        <Reveal delay={150} className="mt-14">
          <div className="rounded-3xl border border-white/10 bg-gradient-to-b from-indigo-950/80 to-slate-900/80 p-3 sm:p-6 shadow-2xl shadow-violet-950/50">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex gap-1 overflow-x-auto rounded-xl bg-white/5 p-1">
                {TABS.map((t) => (
                  <button key={t.id} onClick={() => setTab(t.id)}
                    className={`flex shrink-0 items-center gap-2 rounded-lg px-3 sm:px-4 py-2.5 text-sm font-medium transition ${tab === t.id ? 'bg-white text-indigo-950 shadow' : 'text-indigo-200 hover:text-white'}`}>
                    <t.icon className="h-4 w-4" />{t.label}
                  </button>
                ))}
              </div>
              {tab === 'overview' && (
                <div className="flex gap-1 rounded-xl bg-white/5 p-1">
                  {RANGES.map((r) => (
                    <button key={r.id} onClick={() => setRange(r.id)}
                      className={`flex-1 rounded-lg px-3 py-2 text-xs font-medium transition ${range === r.id ? 'bg-indigo-500 text-white' : 'text-indigo-200 hover:text-white'}`}>{r.label}</button>
                  ))}
                </div>
              )}
            </div>

            {tab === 'overview' && (
              <div className="mt-5 animate-fade-in">
                <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
                  {totals.map((s) => (
                    <div key={s.label} className="rounded-2xl border border-white/10 bg-white/5 p-4 hover:-translate-y-0.5 hover:border-violet-400/40 transition">
                      <div className="flex items-center justify-between"><p className="text-xs text-indigo-300">{s.label}</p><s.icon className="h-4 w-4 text-violet-300" /></div>
                      <p className="mt-2 text-2xl font-bold text-white tabular-nums">{s.value}</p>
                      <p className="text-xs text-lime-400">{s.change} vs prior</p>
                    </div>
                  ))}
                </div>
                <div className="mt-4 grid gap-4 lg:grid-cols-3">
                  <div className="lg:col-span-2 rounded-2xl border border-white/10 bg-white/5 p-4">
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-semibold text-white">Performance trend</p>
                      <div className="flex gap-1 text-xs">
                        {(['reach', 'engagement'] as const).map((m) => (
                          <button key={m} onClick={() => setMetric(m)} className={`rounded-md px-2.5 py-1 capitalize ${metric === m ? 'bg-lime-400 text-indigo-950 font-semibold' : 'text-indigo-200 hover:bg-white/10'}`}>{m}</button>
                        ))}
                      </div>
                    </div>
                    <div className="mt-4 h-64">
                      <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={data}>
                          <defs>
                            <linearGradient id="gmArea" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="0%" stopColor={metric === 'reach' ? '#a78bfa' : '#a3e635'} stopOpacity={0.5} />
                              <stop offset="100%" stopColor={metric === 'reach' ? '#a78bfa' : '#a3e635'} stopOpacity={0} />
                            </linearGradient>
                          </defs>
                          <CartesianGrid stroke="rgba(255,255,255,.06)" vertical={false} />
                          <XAxis dataKey="date" tick={{ fill: '#a5b4fc', fontSize: 11 }} axisLine={false} tickLine={false} minTickGap={24} />
                          <YAxis tick={{ fill: '#a5b4fc', fontSize: 11 }} axisLine={false} tickLine={false} width={40} />
                          <Tooltip contentStyle={tooltipStyle} />
                          <Area type="monotone" dataKey={metric} stroke={metric === 'reach' ? '#a78bfa' : '#a3e635'} strokeWidth={2.5} fill="url(#gmArea)" />
                        </AreaChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                  <div className="grid gap-4">
                    <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                      <p className="text-sm font-semibold text-white">Platform mix</p>
                      <div className="mt-2 flex items-center gap-4">
                        <div className="h-28 w-28 shrink-0">
                          <ResponsiveContainer width="100%" height="100%">
                            <PieChart><Pie data={PLATFORM_MIX} dataKey="value" innerRadius={32} outerRadius={52} paddingAngle={3} stroke="none">
                              {PLATFORM_MIX.map((p) => <Cell key={p.name} fill={p.color} />)}
                            </Pie><Tooltip contentStyle={tooltipStyle} /></PieChart>
                          </ResponsiveContainer>
                        </div>
                        <ul className="space-y-1.5 text-xs">
                          {PLATFORM_MIX.map((p) => (
                            <li key={p.name} className="flex items-center gap-2 text-indigo-100"><span className="h-2 w-2 rounded-full" style={{ background: p.color }} />{p.name}<span className="text-indigo-300">{p.value}%</span></li>
                          ))}
                        </ul>
                      </div>
                    </div>
                    <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                      <p className="text-sm font-semibold text-white">Best days to post</p>
                      <div className="mt-2 h-24">
                        <ResponsiveContainer width="100%" height="100%">
                          <BarChart data={BEST_TIMES}>
                            <XAxis dataKey="day" tick={{ fill: '#a5b4fc', fontSize: 10 }} axisLine={false} tickLine={false} />
                            <Tooltip contentStyle={tooltipStyle} cursor={{ fill: 'rgba(255,255,255,.05)' }} />
                            <Bar dataKey="score" radius={[4, 4, 0, 0]}>
                              {BEST_TIMES.map((b) => <Cell key={b.day} fill={b.score > 80 ? '#a3e635' : '#6366f1'} />)}
                            </Bar>
                          </BarChart>
                        </ResponsiveContainer>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {tab === 'insights' && (
              <div className="mt-5 grid gap-4 md:grid-cols-3 animate-fade-in">
                {INSIGHTS.map((ins, i) => (
                  <div key={ins.title} className="rounded-2xl border border-white/10 bg-white/5 p-5 hover:-translate-y-1 hover:border-lime-400/40 transition animate-slide-in" style={{ animationDelay: `${i * 120}ms`, animationFillMode: 'both' }}>
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-lime-400/15"><ins.icon className="h-5 w-5 text-lime-400" /></span>
                    <h3 className="mt-4 font-semibold text-white">{ins.title}</h3>
                    <p className="mt-2 text-sm font-light text-indigo-200/80">{ins.body}</p>
                    <div className="mt-4 h-1.5 rounded-full bg-white/10"><div className="h-full rounded-full bg-gradient-to-r from-violet-500 to-lime-400" style={{ width: `${92 - i * 9}%` }} /></div>
                    <p className="mt-1.5 text-[11px] text-indigo-300">Confidence {92 - i * 9}%</p>
                  </div>
                ))}
              </div>
            )}

            {tab === 'generate' && (
              <div className="mt-5 grid gap-6 lg:grid-cols-5 animate-fade-in">
                <div className="lg:col-span-2 rounded-2xl border border-white/10 bg-gradient-to-br from-violet-600/20 to-indigo-600/10 p-6">
                  <Sparkles className="h-8 w-8 text-lime-400" />
                  <h3 className="mt-4 text-xl font-bold text-white">Live AI Writer</h3>
                  <p className="mt-2 text-sm font-light text-indigo-200/80">This is the same engine inside GrowMind. Pick a platform and tone, give it a topic, and get a ready-to-publish post optimized for that network.</p>
                  <ul className="mt-5 space-y-2 text-sm text-indigo-100">
                    {['Platform-native formatting', 'Hashtags tuned to each network', 'Prompt-injection safeguards', 'Predicted engagement score'].map((t) => (
                      <li key={t} className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-lime-400" />{t}</li>
                    ))}
                  </ul>
                </div>
                <div className="lg:col-span-3 rounded-2xl border border-white/10 bg-white/5 p-4 sm:p-5"><AIGenerator onRequireAuth={onRequireAuth} /></div>
              </div>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default DashboardPreview;
