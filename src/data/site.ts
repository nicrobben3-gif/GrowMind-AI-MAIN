import {
  Sparkles, CalendarClock, BarChart3, Hash, Layers, ShieldCheck, Zap, Users, Wand2,
  PhoneCall, Globe, MessageSquareText,
  type LucideIcon,
} from 'lucide-react';

export const BRAND = 'GrowMind AI';
/** Canonical public domain (custom domain from the nicrobben3-gif/growmind-ai.net GitHub Pages repo's CNAME). */
export const SITE_HOST = 'growmind-ai.net';
export const SITE_URL = `https://${SITE_HOST}`;
/** Absolute link to a path on the canonical domain, e.g. siteUrl('/app'). */
export const siteUrl = (path = '/') => `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`;
/** Where auth emails should send people back to: the canonical domain in production, the current origin in previews/dev. */
export const authRedirectUrl = (path = '/app') => {
  const host = typeof window !== 'undefined' ? window.location.hostname : SITE_HOST;
  const onCanonical = host === SITE_HOST || host === `www.${SITE_HOST}`;
  return onCanonical || typeof window === 'undefined' ? siteUrl(path) : `${window.location.origin}${path}`;
};
/** Paths from the original static growmind-ai.net site, redirected into this app so old links keep working. */
export const LEGACY_REDIRECTS: { from: string; to: string }[] = [
  { from: '/index.html', to: '/' },
  { from: '/login', to: '/?signin=1' },
  { from: '/login.html', to: '/?signin=1' },
  { from: '/dashboard', to: '/app' },
  { from: '/dashboard-header.html', to: '/app' },
  { from: '/template-factory.html', to: '/app' },
  { from: '/calendar', to: '/app?view=calendar' },
  { from: '/brand-voice', to: '/app?view=brand' },
];
export const CRM_SUBSCRIBE_URL = 'https://famous.ai/api/crm/6b09747f7f11278e6b016baa/subscribe';
export const BOOKING_URL =
  'https://famous.ai/api/crm/6b09747f7f11278e6b016baa/calendar/public?calendarId=67f2c63f-d0d0-4ea7-a7cc-bed1d7824bb2&view=booking';

export const NAV_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'Product', href: '#dashboard' },
  { label: 'Features', href: '#features' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'About', href: '#about' },
  { label: 'FAQ', href: '#faq' },
];

export interface Feature { icon: LucideIcon; title: string; desc: string; tag: string }
export const FEATURES: Feature[] = [
  { icon: Sparkles, title: 'AI Content Engine', desc: 'Generate on-brand posts, captions and threads in seconds, tuned to every platform’s voice and format.', tag: 'Create' },
  { icon: CalendarClock, title: 'Smart Publishing Queue', desc: 'Schedule once and let GrowMind publish at the exact moment your audience is most likely to engage.', tag: 'Publish' },
  { icon: BarChart3, title: 'Growth Analytics', desc: 'See reach, engagement and conversions in one place, with AI that explains why numbers moved.', tag: 'Measure' },
  { icon: Hash, title: 'Hashtag Intelligence', desc: 'Get ranked hashtag suggestions based on live trend velocity and competition for your niche.', tag: 'Discover' },
  { icon: Wand2, title: 'Brand Voice Training', desc: 'Upload past content and GrowMind learns your tone, so every draft sounds unmistakably like you.', tag: 'Personalize' },
  { icon: Layers, title: 'Multi-Platform Sync', desc: 'Publish to LinkedIn, X, Instagram, TikTok, Facebook and more from a single unified workspace.', tag: 'Scale' },
  { icon: Zap, title: 'Optimal Timing ML', desc: 'Machine learning models predict best posting windows per platform, per audience, per weekday.', tag: 'Optimize' },
  { icon: Users, title: 'Team Collaboration', desc: 'Approval flows, comments and roles keep agencies and in-house teams moving fast without mistakes.', tag: 'Collaborate' },
  { icon: ShieldCheck, title: 'Enterprise Security', desc: 'Encrypted credentials, prompt-injection defenses, rate limiting and audit logs built in by default.', tag: 'Protect' },
];

export interface Service { icon: LucideIcon; title: string; body: string; price?: string }
export const SERVICES: Service[] = [
  {
    icon: PhoneCall,
    title: 'Missed-call text-back',
    body: 'Missed a call while you were on a job? We text the caller back for you, so they do not book the shop down the street.',
  },
  {
    icon: MessageSquareText,
    title: 'AI social media manager',
    body: 'We write, schedule and report your social media for you, so your page keeps working while you are on a job.',
  },
  {
    icon: Globe,
    title: 'Websites for local businesses',
    body: 'Need a website for your business? We build a clean one for a flat $300.',
    price: '$300, one time',
  },
];

export interface Plan {
  id: string; name: string; tagline: string; monthly: number | null; annual: number | null;
  features: string[]; cta: string; popular?: boolean;
}
export const PLAN_FREE_NOTE =
  'The Free plan gives you 3 AI posts a week on 1 platform, with the GrowMind-AI watermark, and no card.';

export const PLANS: Plan[] = [
  {
    id: 'bronze', name: 'Bronze', tagline: 'For a business getting started', monthly: 19, annual: null,
    features: ['30 AI posts a month', '2 social platforms', 'Basic scheduling', 'No watermark'],
    cta: 'Start free',
  },
  {
    id: 'silver', name: 'Silver', tagline: 'For a business posting every week', monthly: 49, annual: null, popular: true,
    features: ['150 AI posts a month', '5 social platforms', 'Calendar view', 'Analytics', 'Hashtag suggestions'],
    cta: 'Start free',
  },
  {
    id: 'gold', name: 'Gold', tagline: 'For a busy shop or a small agency', monthly: 99, annual: null,
    features: ['500 AI posts a month', '10 social platforms', 'Advanced analytics', 'Premium templates', 'Priority support'],
    cta: 'Start free',
  },
  {
    id: 'platinum', name: 'Platinum', tagline: 'For multi-location businesses', monthly: 199, annual: null,
    features: ['Unlimited posts (fair use)', 'All social platforms', 'Full analytics suite', 'Premium AI tools', '$100 Google Ads credit'],
    cta: 'Start free',
  },
];

export const FAQS = [
  { q: 'What is missed-call text-back?', a: 'When a call goes unanswered, we text the caller back for you, so they do not call the next business on their list. It runs on the phone number you already use.' },
  { q: 'Do you build websites?', a: 'Yes. We build a clean, mobile-ready website for your business for a flat $300, one time. Book a call and ask for a website build.' },
  { q: 'What does it cost?', a: 'The Free plan gives you 3 AI posts a week on 1 platform. Paid plans are $19, $49, $99 and $199 a month. A website build is a flat $300, one time.' },
  { q: 'Which social platforms are supported?', a: 'LinkedIn, X (Twitter), Instagram, Facebook, TikTok, Threads, Pinterest and YouTube Community. Publishing to a platform needs its account connected first.' },
  { q: 'Will the AI content sound like my business?', a: 'Yes. Brand Voice Training learns your tone from your past content. Every draft is editable before it is published.' },
  { q: 'What payment methods do you accept?', a: 'Plans can be paid by card, bank debit (via PayPal, GoCardless or Square where available) or USD-pegged stablecoins such as USDC and USDT.' },
  { q: 'Can I change or cancel my plan anytime?', a: 'Yes. Upgrade, downgrade or cancel at any time from your billing settings.' },
  { q: 'Is my data secure?', a: 'Platform credentials are encrypted at rest, AI keys never reach the browser, and we apply prompt-injection defenses, rate limiting and strict security headers.' },
];

export const FOOTER_COLUMNS = [
  { title: 'Product', links: [
    { label: 'Services', href: '#services' }, { label: 'Features', href: '#features' },
    { label: 'Pricing', href: '#pricing' }, { label: 'FAQ', href: '#faq' },
  ] },
  { title: 'Company', links: [
    { label: 'About', href: '#about' }, { label: 'Contact Sales', href: BOOKING_URL },
    { label: 'Book a Call', href: BOOKING_URL },
  ] },
  { title: 'Resources', links: [
    { label: 'Watch Demo', href: '#demo' }, { label: 'Get Started', href: '#cta' },
    { label: 'Help Center', href: '#faq' },
  ] },
];
