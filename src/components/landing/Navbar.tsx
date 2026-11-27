import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, Brain, LayoutDashboard } from 'lucide-react';
import { BRAND, NAV_LINKS } from '@/data/site';

/** Brand logo. Pass `to` to navigate to a route (e.g. from /app); otherwise it scrolls to the top of the landing page. */
export const Logo: React.FC<{ to?: string }> = ({ to }) => {
  const inner = (
    <>
      <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 via-indigo-500 to-lime-400 shadow-lg shadow-violet-500/30">
        <Brain className="h-5 w-5 text-white" />
      </span>
      {BRAND}
    </>
  );
  const cls = 'flex items-center gap-2 text-white font-bold text-lg';
  return to ? <Link to={to} className={cls}>{inner}</Link> : <a href="#top" className={cls}>{inner}</a>;
};

const Navbar: React.FC<{ onStartTrial: () => void; onSignIn: () => void; userEmail?: string | null; onSignOut?: () => void }> = ({
  onStartTrial, onSignIn, userEmail, onSignOut,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
      let current = '';
      NAV_LINKS.forEach((l) => {
        const el = document.querySelector(l.href);
        if (el && el.getBoundingClientRect().top < 140) current = l.href;
      });
      setActive(current);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all ${scrolled || open ? 'bg-slate-950/85 backdrop-blur-lg border-b border-white/10' : 'bg-transparent'}`}>
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Logo />
        <div className="hidden lg:flex items-center gap-1">
          {NAV_LINKS.map((l) => (
            <a key={l.href} href={l.href}
              className={`rounded-lg px-3 py-2 text-sm font-medium transition ${active === l.href ? 'text-white bg-white/10' : 'text-indigo-200/80 hover:text-white'}`}>
              {l.label}
            </a>
          ))}
        </div>
        <div className="hidden lg:flex items-center gap-3">
          {userEmail ? (
            <>
              <span className="max-w-[160px] truncate text-sm text-indigo-200" title={userEmail}>{userEmail}</span>
              <button onClick={onSignOut} className="px-3 py-2 text-sm font-medium text-indigo-100 hover:text-white">Sign out</button>
              <Link to="/app" className="gm-glow inline-flex items-center gap-2 rounded-xl bg-lime-400 px-4 py-2 text-sm font-semibold text-indigo-950 hover:bg-lime-300">
                <LayoutDashboard className="h-4 w-4" />Go to workspace
              </Link>
            </>
          ) : (
            <>
              <button onClick={onSignIn} className="px-3 py-2 text-sm font-medium text-indigo-100 hover:text-white">Sign in</button>
              <button onClick={onStartTrial} className="gm-glow rounded-xl bg-lime-400 px-4 py-2 text-sm font-semibold text-indigo-950 hover:bg-lime-300">
                Start Free Trial
              </button>
            </>
          )}
        </div>
        <button className="lg:hidden rounded-lg p-2.5 text-white hover:bg-white/10" onClick={() => setOpen((o) => !o)} aria-label="Toggle menu" aria-expanded={open}>
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>
      {open && (
        <div className="lg:hidden border-t border-white/10 px-4 pb-6 pt-2 animate-slide-in">
          {NAV_LINKS.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="block rounded-lg px-3 py-3.5 text-base font-medium text-indigo-100 hover:bg-white/10">
              {l.label}
            </a>
          ))}
          {userEmail && <p className="mt-3 truncate px-3 text-sm text-indigo-300">Signed in as {userEmail}</p>}
          <div className="mt-4 grid grid-cols-2 gap-3">
            {userEmail ? (
              <>
                <button onClick={() => { setOpen(false); onSignOut?.(); }} className="rounded-xl border border-white/20 py-3 font-medium text-white">Sign out</button>
                <Link to="/app" onClick={() => setOpen(false)} className="inline-flex items-center justify-center gap-2 rounded-xl bg-lime-400 py-3 font-semibold text-indigo-950">
                  <LayoutDashboard className="h-4 w-4" />Workspace
                </Link>
              </>
            ) : (
              <>
                <button onClick={() => { setOpen(false); onSignIn(); }} className="rounded-xl border border-white/20 py-3 font-medium text-white">Sign in</button>
                <button onClick={() => { setOpen(false); onStartTrial(); }} className="rounded-xl bg-lime-400 py-3 font-semibold text-indigo-950">Start Free Trial</button>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
