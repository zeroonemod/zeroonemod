import { ContentPage, SubmitCta } from '@/components/content/ContentPage';
import { Card } from '@/components/ui/Card';

const STEPS = [
  {
    number: '01',
    title: 'Submit',
    description: 'Upload your decrypted ECU or TCU file and provide your vehicle details, control unit information and the service you require',
  },
  {
    number: '02',
    title: 'Technical review',
    description: 'We review your file and the information provided, assess compatibility and confirm whether the requested work can be carried out. You receive a clear proposal and quotation before making any payment',
  },
  {
    number: '03',
    title: 'Payment',
    description: 'Once you approve the proposed work and quotation, you complete the payment. Work begins after payment is received',
  },
  {
    number: '04',
    title: 'File modification',
    description: 'Your file is individually processed according to the agreed requirements and undergoes a final technical check before delivery',
  },
  {
    number: '05',
    title: 'Secure delivery',
    description: 'Your completed file is delivered through a secure, time-limited download link, together with a summary of the work performed. Your original file is retained for one year for reference and possible restoration',
  },
];

export function HowItWorksPage() {
  return (
    <ContentPage
      label="Workflow"
      title="From Upload to Delivery"
      intro="A straightforward five-step workflow, from your original file to secure delivery. We confirm the requested work and price before payment, so you know what to expect at every stage"
      description="The ZEROONEMOD workflow for remote ECU and TCU file services: submit, technical review, payment, file modification and secure delivery."
    >
      <ol className="grid gap-5 lg:grid-cols-5">
        {STEPS.map((step) => (
          <li key={step.number} className="flex">
            <Card className="flex w-full flex-col gap-4">
              <span className="text-sm font-semibold tracking-[0.2em] text-brand-500">{step.number}</span>
              <h2 className="text-lg font-semibold text-white">{step.title}</h2>
              <p className="text-sm leading-[1.5] text-neutral-400">{step.description}</p>
            </Card>
          </li>
        ))}
      </ol>

      <div className="rounded-2xl border border-white/20 bg-surface-raised p-8 sm:p-10">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-neutral-400">Our standard</p>
        <p className="mt-3 text-xl font-semibold leading-[1.2] text-white sm:text-2xl">
          Every file receives individual attention and undergoes careful quality control
        </p>
      </div>

      <SubmitCta />
    </ContentPage>
  );
}
