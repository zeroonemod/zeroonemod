// Minimal Stripe REST client (form-encoded requests), so no SDK is needed in the edge functions.
const STRIPE_API = 'https://api.stripe.com/v1';

/** Thrown for problems that are safe to show the admin. Every other error is replaced by a generic message. */
export class StripeSetupError extends Error {}

/** The secret key only (sk_... or rk_...). Extra text pasted into the secret is ignored, never sent. */
function secretKey(): string | null {
  const raw = Deno.env.get('STRIPE_SECRET_KEY') ?? '';
  const key = raw.trim().split(/\s+/)[0] ?? '';
  return /^(sk|rk)_(test|live)_[A-Za-z0-9]+$/.test(key) ? key : null;
}

export function stripeConfigured(): boolean {
  return secretKey() !== null;
}

/** Flattens { a: { b: 1 } } into Stripe's form keys: a[b]=1. */
function encode(params: Record<string, unknown>, prefix = '', out = new URLSearchParams()): URLSearchParams {
  for (const [key, value] of Object.entries(params)) {
    if (value === undefined || value === null) continue;
    const name = prefix ? `${prefix}[${key}]` : key;
    if (typeof value === 'object') encode(value as Record<string, unknown>, name, out);
    else out.append(name, String(value));
  }
  return out;
}

export async function stripeRequest<T = Record<string, unknown>>(path: string, params: Record<string, unknown> = {}): Promise<T> {
  const key = secretKey();
  if (!key) throw new StripeSetupError('The Stripe secret key is missing or not valid. Check STRIPE_SECRET_KEY in Supabase.');
  let response: Response;
  try {
    response = await fetch(`${STRIPE_API}${path}`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/x-www-form-urlencoded' },
      body: encode(params),
    });
  } catch {
    // Never pass the low-level error on: it can contain the request headers.
    throw new StripeSetupError('Stripe could not be reached. Please try again in a moment.');
  }
  const data = await response.json().catch(() => null);
  if (!response.ok) {
    console.error('stripe request failed', path, response.status, data?.error?.type);
    throw new StripeSetupError(
      response.status === 401 ? 'Stripe rejected the secret key. Check STRIPE_SECRET_KEY in Supabase.' : 'Stripe could not create the payment link. Please try again.',
    );
  }
  return data as T;
}

/** Verifies the "stripe-signature" header (HMAC SHA-256 over "timestamp.body", 5 minute tolerance). */
export async function verifyStripeSignature(rawBody: string, header: string | null, secret: string): Promise<boolean> {
  if (!header) return false;
  const parts = header.split(',').map((part) => part.trim().split('='));
  const timestamp = parts.find(([k]) => k === 't')?.[1];
  const signatures = parts.filter(([k]) => k === 'v1').map(([, v]) => v);
  if (!timestamp || signatures.length === 0) return false;
  if (Math.abs(Date.now() / 1000 - Number(timestamp)) > 300) return false;

  const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  const mac = await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(`${timestamp}.${rawBody}`));
  const expected = [...new Uint8Array(mac)].map((b) => b.toString(16).padStart(2, '0')).join('');
  return signatures.some((signature) => timingSafeEqual(signature, expected));
}

function timingSafeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}
