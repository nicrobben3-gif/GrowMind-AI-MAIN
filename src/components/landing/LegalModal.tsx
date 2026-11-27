import React from 'react';
import Modal from './Modal';
import { BRAND } from '@/data/site';

const DOCS = {
  privacy: {
    title: 'Privacy Policy',
    sections: [
      ['What we collect', 'Account details you provide (name, email, optional phone), connected platform tokens (encrypted at rest) and usage analytics needed to operate the service.'],
      ['How we use it', 'To generate and publish content on your behalf, provide analytics, process billing, and send product updates you opted into.'],
      ['AI processing', 'Prompts are sanitized and sent to AI providers server-side. API keys never reach your browser, and your content is never used to train third-party models.'],
      ['Your choices', 'You can export or delete your data at any time, unsubscribe from emails with one click, and reply STOP to opt out of SMS.'],
    ],
  },
  terms: {
    title: 'Terms of Service',
    sections: [
      ['Using the service', `You must be 18+ and comply with each connected platform's terms. You are responsible for content published from your ${BRAND} workspace.`],
      ['Subscriptions', 'Paid plans renew monthly or annually until canceled. Trials convert only if you choose a plan. Unlimited plans are subject to fair use.'],
      ['Acceptable use', 'No spam, harassment, misleading content, or attempts to abuse or reverse-engineer the AI systems.'],
      ['Liability', 'The service is provided as is. Our liability is limited to the fees you paid in the 12 months before a claim.'],
    ],
  },
};

const LegalModal: React.FC<{ doc: 'privacy' | 'terms' | null; onClose: () => void }> = ({ doc, onClose }) => {
  const d = doc ? DOCS[doc] : null;
  return (
    <Modal open={!!d} onClose={onClose} maxWidth="max-w-2xl">
      {d && (
        <>
          <h3 className="text-2xl font-bold text-white">{d.title}</h3>
          <p className="mt-1 text-xs text-indigo-300">Last updated November 2026</p>
          <div className="mt-6 space-y-5">
            {d.sections.map(([h, b]) => (
              <div key={h}><h4 className="font-semibold text-white">{h}</h4><p className="mt-1 text-sm font-light leading-relaxed text-indigo-200/80">{b}</p></div>
            ))}
          </div>
        </>
      )}
    </Modal>
  );
};

export default LegalModal;
