import React from 'react';
import { BRAND, FOOTER_COLUMNS } from '@/data/site';
import { Logo } from './Navbar';
import SignupForm from './SignupForm';

const isExternal = (href: string) => href.startsWith('http');

const Footer: React.FC<{ onOpenLegal: (doc: 'privacy' | 'terms') => void }> = ({ onOpenLegal }) => (
  <footer className="border-t border-white/10 bg-slate-950">
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Logo />
          <p className="mt-4 max-w-sm text-sm font-light leading-relaxed text-indigo-200/70">
            Missed-call text-back, social posting and websites for local service businesses.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-3 lg:col-span-5">
          {FOOTER_COLUMNS.map((col) => (
            <div key={col.title} className="min-w-max">
              <h4 className="whitespace-nowrap text-sm font-semibold text-white">{col.title}</h4>
              <ul className="mt-4 space-y-3">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <a href={l.href} {...(isExternal(l.href) ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                      className="whitespace-nowrap text-sm text-indigo-200/70 hover:text-white transition">{l.label}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="lg:col-span-3">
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
