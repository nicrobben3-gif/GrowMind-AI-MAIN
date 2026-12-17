import React from 'react';
import { Sparkles, Check } from 'lucide-react';
import Modal from './Modal';
import SignupForm from './SignupForm';
import { PLANS } from '@/data/site';

const TrialModal: React.FC<{ open: boolean; onClose: () => void; planId?: string; billing?: 'monthly' | 'annual' }> = ({
  open, onClose, planId,
}) => {
  const plan = PLANS.find((p) => p.id === planId);
  return (
    <Modal open={open} onClose={onClose}>
      <div className="mb-6">
        <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-indigo-600 mb-4">
          <Sparkles className="h-5 w-5 text-white" />
        </div>
        <h3 className="text-2xl font-bold text-white">Create your GrowMind AI account</h3>
        <p className="mt-1 text-sm text-indigo-200/80">
          {plan
            ? `You picked the ${plan.name} plan at $${plan.monthly} a month.`
            : 'Start on the Free plan. No card needed.'}
        </p>
        <ul className="mt-4 space-y-1.5 text-sm text-indigo-100/90">
          {['3 AI posts a week on the Free plan', '1 social platform on Free', 'Upgrade any time'].map((t) => (
            <li key={t} className="flex items-center gap-2"><Check className="h-4 w-4 text-lime-400" />{t}</li>
          ))}
        </ul>
      </div>
      <SignupForm
        source="trial-signup"
        tags={['trial', 'growmind']}
        plan={plan?.id}
        showName
        submitLabel="Create my account"
        successMessage="Welcome to GrowMind AI. Check your inbox to finish signing up."
      />
    </Modal>
  );
};

export default TrialModal;
