// Creates a customer account from the "Create account" tab on the login page, before any file is sent.
// The visitor chooses the password; the browser then signs in with it and can continue to the submission
// or the customer area. Same account data as the submission wizard's account path.
import { clientIp, EMAIL, json, oneOf, optionalText, preflight, readJson, siteUrl, text } from '../_shared/http.ts';
import { adminClient, isRateLimited, notificationEmail } from '../_shared/supabase.ts';
import { sendEmail } from '../_shared/email.ts';

const CUSTOMER_TYPES = ['individual', 'workshop'] as const;
const INVALID = 'Some details are missing or invalid. Please check the form and try again.';

Deno.serve(async (req) => {
  const early = preflight(req);
  if (early) return early;
  if (req.method !== 'POST') return json(req, { error: 'Method not allowed' }, 405);

  try {
    const body = await readJson(req);
    if (!body) return json(req, { error: INVALID }, 400);
    // Honeypot: real visitors never fill this hidden field.
    if (typeof body.website === 'string' && body.website.trim() !== '') return json(req, { error: 'The request could not be processed.' }, 400);

    const admin = adminClient();
    if (await isRateLimited(admin, `create-account:ip:${clientIp(req)}`, 5, 3600)) {
      return json(req, { error: 'Too many attempts. Please try again later.' }, 429);
    }

    const email = (typeof body.email === 'string' ? body.email : '').trim().toLowerCase();
    const firstName = text(body.firstName, 80);
    const lastName = text(body.lastName, 80);
    const country = text(body.country, 80);
    const customerType = oneOf(body.customerType, CUSTOMER_TYPES);
    const companyName = optionalText(body.companyName, 120);
    const phone = optionalText(body.phone, 30);
    const password = typeof body.password === 'string' ? body.password : '';

    const invalid =
      !firstName || !lastName || !country || !customerType || !EMAIL.test(email) || email.length > 254 ||
      companyName === undefined || phone === undefined || (customerType === 'workshop' && !companyName) ||
      password.length < 8 || password.length > 72 || body.privacyConsent !== true;
    if (invalid) return json(req, { error: INVALID }, 400);

    const { data: existing } = await admin.from('profiles').select('id').eq('email', email).maybeSingle();
    if (existing) return json(req, { error: 'An account with this email already exists. Please log in instead.', code: 'exists' }, 409);

    const fullName = `${firstName} ${lastName}`;
    const { data, error } = await admin.auth.admin.createUser({
      email,
      password,
      email_confirm: true,
      user_metadata: { full_name: fullName },
    });
    if (error || !data.user) {
      console.error('create-account createUser failed', error?.message);
      return json(req, { error: 'We could not create your account. Please try again in a moment.' }, 500);
    }

    await admin.from('profiles').upsert({
      id: data.user.id,
      email,
      full_name: fullName,
      company_name: customerType === 'workshop' ? companyName : null,
      customer_type: customerType,
      country,
      phone,
    });

    // Let the admin know someone signed up.
    await sendEmail({
      to: await notificationEmail(admin),
      replyTo: email,
      subject: `New customer account · ${fullName}`,
      heading: 'New customer account',
      paragraphs: ['Someone just created an account on zeroonemod.com.'],
      details: [
        ['Name', fullName],
        ['Email', email],
        ['Country', country],
        ['Customer type', customerType === 'workshop' ? `Workshop / Service${companyName ? ` · ${companyName}` : ''}` : 'Individual'],
        ...(phone ? [['Phone', phone] as [string, string]] : []),
      ],
      button: { label: 'Open in admin', url: `${siteUrl()}/admin/customers/${data.user.id}` },
    });

    return json(req, { ok: true });
  } catch (error) {
    console.error('create-account failed', error);
    return json(req, { error: 'We could not create your account. Please try again in a moment.' }, 500);
  }
});
