// Admin only: creates a Stripe payment link for the job's price (card, PayPal and the other methods
// switched on in the Stripe dashboard), saves it on the job and replaces any earlier link.
// The browser then emails it with notify("payment_link"). When the customer pays, the
// payment-webhook function marks the job as paid. Stripe creates the invoice after payment.
import { json, preflight, readJson, siteUrl } from '../_shared/http.ts';
import { adminClient, getCaller, logEvent } from '../_shared/supabase.ts';
import { StripeSetupError, stripeConfigured, stripeRequest } from '../_shared/stripe.ts';

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const SERVICE_NAMES: Record<string, string> = {
  stage1_calibration: 'Stage 1 calibration',
  original_restoration: 'Original file restoration',
  decoding: 'modification',
  dtc_solutions: 'DTC Solutions',
  other_modification: 'modification',
  not_sure: 'File service',
};

Deno.serve(async (req) => {
  const early = preflight(req);
  if (early) return early;
  if (req.method !== 'POST') return json(req, { error: 'Method not allowed' }, 405);

  try {
    const admin = adminClient();
    const caller = await getCaller(admin, req);
    if (!caller || caller.role !== 'admin' || !caller.isActive) return json(req, { error: 'Not authorized' }, 403);
    if (!stripeConfigured()) return json(req, { error: 'Stripe is not set up yet. Add the Stripe keys in Supabase first.', code: 'not_configured' }, 400);

    const body = await readJson(req);
    const jobId = typeof body?.jobId === 'string' && UUID.test(body.jobId) ? body.jobId : null;
    if (!jobId) return json(req, { error: 'Invalid request' }, 400);

    const { data: job } = await admin
      .from('jobs')
      .select('id, reference, status, payment_status, quote_amount, quote_currency, customer_email, file_type, requested_service')
      .eq('id', jobId)
      .maybeSingle();
    if (!job) return json(req, { error: 'Job not found' }, 404);
    if (job.payment_status === 'paid') return json(req, { error: 'This job is already paid.' }, 400);
    const amount = Number(job.quote_amount);
    if (!Number.isFinite(amount) || amount <= 0) return json(req, { error: 'Save the price first.' }, 400);
    const currency = String(job.quote_currency ?? 'EUR').toLowerCase();

    // Switch off the previous link for this job so an old price can no longer be paid.
    const { data: previous } = await admin
      .from('job_events')
      .select('details')
      .eq('job_id', job.id)
      .eq('action', 'stripe_link_created')
      .order('created_at', { ascending: false })
      .limit(1)
      .maybeSingle();
    const previousId = (previous?.details as { link_id?: string } | null)?.link_id;
    if (previousId) {
      try {
        await stripeRequest(`/payment_links/${encodeURIComponent(previousId)}`, { active: false });
      } catch (error) {
        console.error('could not deactivate previous link', previousId, error);
      }
    }

    const service = SERVICE_NAMES[job.requested_service as string] ?? 'File service';
    const label = `ZEROONEMOD ${job.reference}`;
    const price = await stripeRequest<{ id: string }>('/prices', {
      currency,
      unit_amount: Math.round(amount * 100),
      product_data: { name: `${label} · ${job.file_type ?? 'ECU/TCU'} ${service}` },
    });
    const link = await stripeRequest<{ id: string; url: string }>('/payment_links', {
      line_items: { 0: { price: price.id, quantity: 1 } },
      metadata: { job_reference: job.reference, job_id: job.id },
      payment_intent_data: { description: label, metadata: { job_reference: job.reference, job_id: job.id } },
      invoice_creation: {
        enabled: true,
        invoice_data: { description: `${label} · ${job.file_type ?? 'ECU/TCU'} ${service}`, metadata: { job_reference: job.reference } },
      },
      after_completion: { type: 'redirect', redirect: { url: `${siteUrl()}/payment-complete?ref=${encodeURIComponent(job.reference)}` } },
      restrictions: { completed_sessions: { limit: 1 } },
    });

    // client_reference_id ties the payment back to the job in the webhook; the email is prefilled.
    const url = new URL(link.url);
    url.searchParams.set('client_reference_id', job.reference);
    if (job.customer_email) url.searchParams.set('prefilled_email', String(job.customer_email));
    const paymentLink = url.toString();

    const nextStatus = ['Submitted', 'Under Review', 'Quotation Sent'].includes(job.status) ? 'Awaiting Payment' : job.status;
    const { error: updateError } = await admin.from('jobs').update({ payment_link: paymentLink, status: nextStatus }).eq('id', job.id);
    if (updateError) throw updateError;
    if (nextStatus !== job.status) await logEvent(admin, job.id, caller.user.id, 'status_changed', { from: job.status, to: nextStatus });
    await logEvent(admin, job.id, caller.user.id, 'stripe_link_created', { link_id: link.id, amount, currency: currency.toUpperCase() });

    return json(req, { url: paymentLink, amount, currency: currency.toUpperCase() });
  } catch (error) {
    // Only our own setup messages reach the browser; anything else stays in the server log.
    if (error instanceof StripeSetupError) return json(req, { error: error.message }, 502);
    console.error('stripe-payment-link failed', error instanceof Error ? error.name : 'unknown');
    return json(req, { error: 'The payment link could not be created. Please try again.' }, 500);
  }
});
