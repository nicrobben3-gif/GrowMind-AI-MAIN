import { CRM_SUBSCRIBE_URL } from '@/data/site';

export interface SubscribePayload {
  email: string;
  name?: string;
  phone?: string;
  smsOptIn: boolean;
  source: string;
  tags: string[];
}

export const isValidEmail = (email: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim());

export async function subscribeContact(p: SubscribePayload) {
  const res = await fetch(CRM_SUBSCRIBE_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      email: p.email.trim(),
      name: p.name?.trim() || undefined,
      phone: p.phone?.trim() || undefined,
      sms_opt_in: p.smsOptIn === true,
      source: p.source,
      tags: p.tags,
    }),
  });
  if (!res.ok) throw new Error('Subscription failed. Please try again.');
  return res;
}
