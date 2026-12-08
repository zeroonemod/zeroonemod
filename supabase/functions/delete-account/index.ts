// A signed-in customer deletes their own account. It happens at once, without the admin;
// the business only receives an email saying who deleted their account.
import { json, preflight, readJson, siteUrl } from '../_shared/http.ts';
import { adminClient, emailAddresses, getCaller } from '../_shared/supabase.ts';
import { sendEmail } from '../_shared/email.ts';
import { eraseCustomer } from '../_shared/erase.ts';

Deno.serve(async (req) => {
  const early = preflight(req);
  if (early) return early;
  if (req.method !== 'POST') return json(req, { error: 'Method not allowed' }, 405);

  try {
    const admin = adminClient();
    const caller = await getCaller(admin, req);
    if (!caller || !caller.isActive) return json(req, { error: 'Please log in again.' }, 401);

    const body = await readJson(req);
    if (body?.confirm !== 'DELETE') return json(req, { error: 'Invalid request' }, 400);

    // The stored role, not caller.role: an admin without two-step verification is reported as a customer there.
    const { data: profile, error: profileError } = await admin
      .from('profiles')
      .select('role, full_name, email, company_name')
      .eq('id', caller.user.id)
      .maybeSingle();
    if (profileError) throw profileError;
    if (profile?.role === 'admin' || profile?.role === 'staff') {
      return json(req, { error: 'Team accounts cannot be deleted here.' }, 403);
    }

    // With two-step verification switched on, the session must have passed it.
    const needsSecondStep = caller.user.factors?.some((factor) => factor.status === 'verified');
    if (needsSecondStep && loginLevel(req) !== 'aal2') return json(req, { error: 'Please log in again.' }, 401);

    const email = profile?.email ?? caller.user.email ?? '';
    // Noted before erasing, so the business knows about money taken for work not yet delivered.
    const { data: waiting } = await admin.from('jobs').select('reference').eq('user_id', caller.user.id).eq('payment_status', 'paid').is('delivered_at', null);
    const jobs = await eraseCustomer(admin, caller.user.id, caller.user.id);

    try {
      await admin
        .from('data_deletion_requests')
        .update({ status: 'completed', processed_at: new Date().toISOString() })
        .eq('email', email)
        .eq('status', 'pending');
      const { notification } = await emailAddresses(admin);
      await sendEmail({
        to: notification,
        subject: `Account deleted: ${email}`,
        heading: 'A customer deleted their account',
        paragraphs: ['The account, its files and personal details were removed automatically. You do not need to do anything.'],
        details: [
          ['Name', profile?.full_name || '-'],
          ['Email', email || '-'],
          ...(profile?.company_name ? ([['Company', profile.company_name]] as [string, string][]) : []),
          ['Jobs anonymised', String(jobs)],
          ...(waiting?.length ? ([['Paid, not delivered', waiting.map((job) => job.reference).join(', ')]] as [string, string][]) : []),
        ],
        button: { label: 'Open admin', url: `${siteUrl()}/admin/customers` },
      });
    } catch (error) {
      // The account is already gone; a failed notice must not look like a failed deletion.
      console.error('delete-account notice failed', error);
    }

    return json(req, { ok: true });
  } catch (error) {
    console.error('delete-account failed', error);
    return json(req, { error: 'Your account could not be deleted. Please try again or contact us.' }, 500);
  }
});

/** The login level (aal) inside the token that getCaller has already verified. */
function loginLevel(req: Request): string | null {
  try {
    const payload = (req.headers.get('Authorization') ?? '').split('.')[1].replace(/-/g, '+').replace(/_/g, '/');
    return JSON.parse(atob(payload)).aal ?? null;
  } catch {
    return null;
  }
}
