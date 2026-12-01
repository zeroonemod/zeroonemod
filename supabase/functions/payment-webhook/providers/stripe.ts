import { verifyStripeSignature } from '../../_shared/stripe.ts';
import type { PaymentProvider } from './types.ts';

interface CheckoutSession {
  id: string;
  payment_status?: string;
  payment_intent?: string | null;
  client_reference_id?: string | null;
  metadata?: Record<string, string> | null;
  amount_total?: number | null;
  currency?: string | null;
}

const PAID_EVENTS = ['checkout.session.completed', 'checkout.session.async_payment_succeeded'];
const REFERENCE = /^ZOM-\d{6,}$/;

/**
 * Stripe payment links. Needs PAYMENT_PROVIDER=stripe and STRIPE_WEBHOOK_SECRET (the "whsec_..." signing
 * secret of the webhook endpoint in the Stripe dashboard). The job reference comes from the link's
 * client_reference_id, with the link metadata as a fallback.
 */
export const stripeProvider: PaymentProvider = {
  name: 'stripe',
  async verify(req) {
    const secret = Deno.env.get('STRIPE_WEBHOOK_SECRET');
    if (!secret) throw new Error('STRIPE_WEBHOOK_SECRET is not set.');
    const raw = await req.text();
    if (!(await verifyStripeSignature(raw, req.headers.get('stripe-signature'), secret))) {
      throw new Error('Invalid Stripe signature.');
    }

    const event = JSON.parse(raw) as { type?: string; data?: { object?: CheckoutSession } };
    if (!event.type || !PAID_EVENTS.includes(event.type)) return null;
    const session = event.data?.object;
    // Delayed methods finish later with async_payment_succeeded; only count money that has arrived.
    if (!session || session.payment_status !== 'paid') return null;

    const reference = session.client_reference_id ?? session.metadata?.job_reference ?? '';
    if (!REFERENCE.test(reference) || !session.amount_total || !session.currency) return null;

    return {
      jobReference: reference,
      amount: session.amount_total / 100,
      currency: session.currency,
      providerReference: session.payment_intent ?? session.id,
    };
  },
};
