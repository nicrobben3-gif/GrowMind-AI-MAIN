import React from 'react';
import { Twitter, Linkedin, Instagram, Youtube, Github } from 'lucide-react';
import { BRAND, FOOTER_COLUMNS } from '@/data/site';
import { Logo } from './Navbar';
import SignupForm from './SignupForm';

const SOCIALS = [
  { icon: Twitter, label: 'X / Twitter', href: 'https://x.com' },
  { icon: Linkedin, label: 'LinkedIn', href: 'https://linkedin.com' },
  { icon: Instagram, label: 'Instagram', href: 'https://instagram.com' },
  { icon: Youtube, label: 'YouTube', href: 'https://youtube.com' },
  { icon: Github, label: 'GitHub', href: 'https://github.com' },
];

const isExternal = (href: string) => href.startsWith('http');

const Footer: React.FC<{ onOpenLegal: (doc: 'privacy' | 'terms') => void }> = ({ onOpenLegal }) => (
  <footer className="border-t border-white/10 bg-slate-950">
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Logo />
          <p className="mt-4 max-w-sm text-sm font-light leading-relaxed text-indigo-200/70">
            The AI growth platform that creates on-brand content, publishes it at the perfect time, and shows you what's working.
          </p>
          <div className="mt-6 flex gap-2">
            {SOCIALS.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label}
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 text-indigo-200 hover:border-lime-400/50 hover:text-lime-400 transition">
                <s.icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-4">
          {FOOTER_COLUMNS.map((col) => (
            <div key={col.title}>
              <h4 className="text-sm font-semibold text-white">{col.title}</h4>
              <ul className="mt-4 space-y-3">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <a href={l.href} {...(isExternal(l.href) ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                      className="text-sm text-indigo-200/70 hover:text-white transition">{l.label}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="lg:col-span-4">
          <h4 className="text-sm font-semibold text-white">Get growth tips weekly</h4>
          <p className="mt-2 mb-4 text-sm font-light text-indigo-200/70">AI marketing playbooks, trend reports and product updates. No spam.</p>
          <SignupForm source="footer-signup" tags={['newsletter', 'footer-signup']} submitLabel="Subscribe"
            successMessage="Subscribed! Your first growth playbook is on its way." />
        </div>
      </div>
      <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-sm text-indigo-300/70 sm:flex-row">
        <p>&copy; {new Date().getFullYear()} {BRAND}. All rights reserved.</p>
        <div className="flex gap-6">
          <button onClick={() => onOpenLegal('privacy')} className="hover:text-white">Privacy</button>
          <button onClick={() => onOpenLegal('terms')} className="hover:text-white">Terms</button>
          <a href="#top" className="hover:text-white">Back to top</a>
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
