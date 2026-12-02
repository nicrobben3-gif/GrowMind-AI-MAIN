import React, { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { toast } from 'sonner';
import { supabase } from '@/lib/supabase';
import { useSession } from '@/hooks/useSession';
import Navbar from './landing/Navbar';
import Hero from './landing/Hero';
import DashboardPreview from './landing/DashboardPreview';
import Features, { StatsBand } from './landing/Features';
import Pricing, { type Billing } from './landing/Pricing';
import Testimonials from './landing/Testimonials';
import About from './landing/About';
import FAQ from './landing/FAQ';
import CTABanner from './landing/CTABanner';
import Footer from './landing/Footer';
import TrialModal from './landing/TrialModal';
import DemoModal from './landing/DemoModal';
import AuthModal from './landing/AuthModal';
import LegalModal from './landing/LegalModal';

const AppLayout: React.FC = () => {
  const [trial, setTrial] = useState<{ open: boolean; planId?: string; billing?: Billing }>({ open: false });
  const [demoOpen, setDemoOpen] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);
  const [legal, setLegal] = useState<'privacy' | 'terms' | null>(null);
  const { user, loading } = useSession();
  const userEmail = user?.email ?? null;
  const [params, setParams] = useSearchParams();
  const navigate = useNavigate();

  useEffect(() => {
    const { data: sub } = supabase.auth.onAuthStateChange((event) => {
      if (event === 'SIGNED_IN') toast.success('Signed in to GrowMind AI');
    });
    return () => sub.subscription.unsubscribe();
  }, []);

  // Legacy growmind-ai.net/login links arrive as /?signin=1: open sign-in, or go straight to the workspace if already signed in.
  useEffect(() => {
    if (params.get('signin') !== '1' || loading) return;
    if (user) { navigate('/app', { replace: true }); return; }
    setAuthOpen(true);
    params.delete('signin');
    setParams(params, { replace: true });
  }, [params, loading, user, navigate, setParams]);

  const openTrial = () => setTrial({ open: true });
  const openDemo = () => setDemoOpen(true);

  const signOut = async () => {
    await supabase.auth.signOut();
    toast('You have been signed out');
  };

  return (
    <div className="min-h-screen bg-slate-950 font-sans text-white antialiased selection:bg-lime-400 selection:text-indigo-950">
      <Navbar onStartTrial={openTrial} onSignIn={() => setAuthOpen(true)} userEmail={userEmail} onSignOut={signOut} />
      <main>
        <Hero onStartTrial={openTrial} onWatchDemo={openDemo} />
        <DashboardPreview onRequireAuth={() => setAuthOpen(true)} />
        <StatsBand />
        <Features />
        <Pricing onSelectPlan={(planId, billing) => setTrial({ open: true, planId, billing })} />
        <Testimonials />
        <About />
        <FAQ />
        <CTABanner onStartTrial={openTrial} onWatchDemo={openDemo} />
      </main>
      <Footer onOpenLegal={setLegal} />

      <TrialModal open={trial.open} planId={trial.planId} billing={trial.billing} onClose={() => setTrial({ open: false })} />
      <DemoModal open={demoOpen} onClose={() => setDemoOpen(false)} onStartTrial={openTrial} />
      <AuthModal open={authOpen} onClose={() => setAuthOpen(false)} />
      <LegalModal doc={legal} onClose={() => setLegal(null)} />
    </div>
  );
};

export default AppLayout;
