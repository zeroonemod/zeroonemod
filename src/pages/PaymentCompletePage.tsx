import { useSearchParams } from 'react-router-dom';
import { PageLayout } from '@/components/layout/PageLayout';
import { AnimatedCheck } from '@/components/ui/AnimatedCheck';
import { ButtonLink } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { useDocumentMeta } from '@/lib/useDocumentMeta';

/** Stripe sends the customer here after a successful payment on the payment link. */
export function PaymentCompletePage() {
  useDocumentMeta({ title: 'Payment received | ZEROONEMOD', description: 'Thank you for your payment.', noindex: true });
  const [params] = useSearchParams();
  const reference = params.get('ref');
  const safeReference = reference && /^ZOM-\d{6,}$/.test(reference) ? reference : null;

  return (
    <PageLayout>
      <div className="mx-auto flex max-w-lg flex-col px-5 py-16 sm:py-24">
        <Card padding="lg" className="flex flex-col items-center gap-6 text-center">
          <AnimatedCheck size="lg" />
          <div className="flex flex-col gap-3">
            <h1 className="text-2xl font-bold leading-[1.2] sm:text-3xl">Thank you, your payment is confirmed</h1>
            <p className="text-sm leading-[1.5] text-neutral-400">
              We are now completing your file and will send it to you as soon as it is ready. Your invoice is on its way by email.
            </p>
            {safeReference && (
              <p className="text-sm text-neutral-400">
                Reference <span className="font-mono text-white">{safeReference}</span>
              </p>
            )}
          </div>
          <ButtonLink to="/" variant="secondary">
            Back to home
          </ButtonLink>
        </Card>
      </div>
    </PageLayout>
  );
}
