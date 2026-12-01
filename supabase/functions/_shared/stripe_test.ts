// Run: npx deno@2 test supabase/functions/_shared/stripe_test.ts
import { verifyStripeSignature } from './stripe.ts';

async function sign(secret: string, payload: string, t: number): Promise<string> {
  const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  const mac = await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(`${t}.${payload}`));
  return [...new Uint8Array(mac)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

function assert(ok: boolean, message: string) {
  if (!ok) throw new Error(message);
}

Deno.test('stripe signature check', async () => {
  const secret = 'whsec_test';
  const body = '{"type":"checkout.session.completed"}';
  const now = Math.floor(Date.now() / 1000);
  const good = await sign(secret, body, now);
  assert(await verifyStripeSignature(body, `t=${now},v1=${good}`, secret), 'valid signature rejected');
  assert(!(await verifyStripeSignature(body + ' ', `t=${now},v1=${good}`, secret)), 'changed body accepted');
  assert(!(await verifyStripeSignature(body, `t=${now},v1=${good}`, 'whsec_other')), 'wrong secret accepted');
  const old = now - 600;
  assert(!(await verifyStripeSignature(body, `t=${old},v1=${await sign(secret, body, old)}`, secret)), 'old event accepted');
  assert(!(await verifyStripeSignature(body, null, secret)), 'missing header accepted');
});
