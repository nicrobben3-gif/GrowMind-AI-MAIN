import {
  Sparkles, CalendarClock, BarChart3, Hash, Layers, ShieldCheck, Zap, Users, Wand2,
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
  { label: 'Product', href: '#dashboard' },
  { label: 'Features', href: '#features' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Customers', href: '#testimonials' },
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

export interface Plan {
  id: string; name: string; tagline: string; monthly: number | null; annual: number | null;
  features: string[]; cta: string; popular?: boolean;
}
export const PLANS: Plan[] = [
  {
    id: 'starter', name: 'Starter', tagline: 'For creators getting serious about growth', monthly: 19, annual: 15,
    features: ['30 AI-generated posts / month', '2 connected platforms', 'Basic scheduling queue', 'No watermark', 'Email support'],
    cta: 'Start Free Trial',
  },
  {
    id: 'pro', name: 'Pro', tagline: 'For brands and teams scaling fast', monthly: 49, annual: 39, popular: true,
    features: ['150 AI-generated posts / month', '5 connected platforms', 'Content calendar & analytics', 'Hashtag intelligence', 'Brand voice training', 'Optimal timing ML'],
    cta: 'Start Free Trial',
  },
  {
    id: 'enterprise', name: 'Enterprise', tagline: 'For agencies and large organizations', monthly: null, annual: null,
    features: ['Unlimited posts (fair use)', 'All platforms', 'Full analytics suite', 'Premium AI tools & templates', 'SSO, roles & audit logs', 'Dedicated success manager'],
    cta: 'Talk to Sales',
  },
];

export const TESTIMONIALS = [
  { name: 'Sarah Mitchell', role: 'Head of Marketing', company: 'Lumora', img: 'https://d64gsuwffb70l.cloudfront.net/6b09747f7f11278e6b016baa_1795781985314_d3cf5652.webp', quote: 'GrowMind cut our content production time by 70%. We went from posting twice a week to daily across five platforms without hiring.', metric: '+312% reach' },
  { name: 'David Chen', role: 'Founder & CEO', company: 'Northpeak', img: 'https://d64gsuwffb70l.cloudfront.net/6b09747f7f11278e6b016baa_1795781985789_fc8d0ed7.webp', quote: 'The optimal timing engine alone paid for itself in a month. Our engagement rate nearly doubled and the analytics actually explain why.', metric: '1.9x engagement' },
  { name: 'Amara Okafor', role: 'Growth Lead', company: 'Brightloop', img: 'https://d64gsuwffb70l.cloudfront.net/6b09747f7f11278e6b016baa_1795781986538_ce78828f.webp', quote: 'Brand voice training is uncanny. Drafts sound like our team wrote them, and the approval workflow keeps everyone aligned.', metric: '70% time saved' },
  { name: 'Marcus Rivera', role: 'Agency Director', company: 'Vantage Social', img: 'https://d64gsuwffb70l.cloudfront.net/6b09747f7f11278e6b016baa_1795781988020_62a7dd09.webp', quote: 'We manage 40+ client accounts from one workspace now. GrowMind is the backbone of our entire social operation.', metric: '40+ accounts' },
  { name: 'Elena Novak', role: 'Content Strategist', company: 'Kinetic Labs', img: 'https://d64gsuwffb70l.cloudfront.net/6b09747f7f11278e6b016baa_1795781991817_a09e6345.webp', quote: 'Hashtag intelligence surfaced trends days before competitors caught on. That early-mover advantage has been huge for us.', metric: '+58% followers' },
  { name: 'James Whitaker', role: 'VP Demand Gen', company: 'Orbitly', img: 'https://d64gsuwffb70l.cloudfront.net/6b09747f7f11278e6b016baa_1795781991263_e3a3226a.webp', quote: 'Finally a platform that connects social content to pipeline. Our sales team now asks marketing for more posts.', metric: '+44% pipeline' },
];

export const LOGOS = ['Lumora', 'Northpeak', 'Brightloop', 'Vantage', 'Kinetic', 'Orbitly', 'Helix', 'Quantia'];

export const STATS = [
  { value: 12000, suffix: '+', label: 'Brands growing' },
  { value: 4.8, suffix: 'M', label: 'Posts published', decimals: 1 },
  { value: 312, suffix: '%', label: 'Avg. reach lift' },
  { value: 99.9, suffix: '%', label: 'Uptime SLA', decimals: 1 },
];

export const FAQS = [
  { q: 'How does the free trial work?', a: 'You get 14 days of full Pro access with no credit card required. At the end of the trial you can pick a plan or continue on the free tier with 3 posts per week.' },
  { q: 'Which social platforms are supported?', a: 'LinkedIn, X (Twitter), Instagram, Facebook, TikTok, Threads, Pinterest and YouTube Community. Enterprise customers can request custom integrations.' },
  { q: 'Will the AI content sound like my brand?', a: 'Yes. Brand Voice Training analyzes your past content to learn tone, vocabulary and structure. Every draft is editable before it is published.' },
  { q: 'What payment methods do you accept?', a: 'Plans can be paid by card, bank debit (via PayPal, GoCardless or Square where available) or USD-pegged stablecoins such as USDC and USDT.' },
  { q: 'Can I change or cancel my plan anytime?', a: 'Absolutely. Upgrade, downgrade or cancel at any time from your billing settings. Annual plans are prorated when you upgrade.' },
  { q: 'Is my data secure?', a: 'Platform credentials are encrypted at rest, AI keys never reach the browser, and we apply prompt-injection defenses, rate limiting and strict security headers.' },
  { q: 'Do you offer discounts for agencies or nonprofits?', a: 'Yes. Agencies managing 10+ clients and registered nonprofits qualify for special pricing. Book a call with our team to learn more.' },
];

export const FOOTER_COLUMNS = [
  { title: 'Product', links: [
    { label: 'Dashboard', href: '#dashboard' }, { label: 'Features', href: '#features' },
    { label: 'Pricing', href: '#pricing' }, { label: 'FAQ', href: '#faq' },
  ] },
  { title: 'Company', links: [
    { label: 'About', href: '#about' }, { label: 'Customers', href: '#testimonials' },
    { label: 'Contact Sales', href: BOOKING_URL }, { label: 'Careers', href: '#about' },
  ] },
  { title: 'Resources', links: [
    { label: 'Watch Demo', href: '#demo' }, { label: 'Get Started', href: '#cta' },
    { label: 'Book a Call', href: BOOKING_URL }, { label: 'Help Center', href: '#faq' },
  ] },
];
