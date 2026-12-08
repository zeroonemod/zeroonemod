import { Card } from '@/components/ui/Card';
import { ButtonLink } from '@/components/ui/Button';
import { SectionHeading } from '@/components/ui/SectionHeading';

const STEPS = [
  { number: '01', title: 'Submit your original file', description: 'Provide your vehicle and control unit details, then upload your original file' },
  { number: '02', title: 'Technical review', description: 'We review your information, check file compatibility and confirm that we can carry out the requested work' },
  {
    number: '03',
    title: 'Payment',
    description: 'Once the service is confirmed, you receive a quotation. Payment is completed before work begins',
  },
  { number: '04', title: 'File modification', description: 'Your file is individually processed according to the requested service and carefully checked by our engineering team' },
  { number: '05', title: 'Secure file delivery', description: 'Your completed file is delivered through a secure download link, available for a limited time' },
];

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="scroll-mt-24 border-t border-white/[0.06] py-12 sm:py-16 lg:py-20">
      <div className="mx-auto flex max-w-7xl flex-col gap-14 px-5 sm:px-8">
        <SectionHeading
          eyebrow="Workflow"
          title="From upload to delivery in five steps"
        />
        <ol className="relative flex flex-col gap-6 before:absolute before:bottom-[22px] before:left-[21px] before:top-[22px] before:w-px before:bg-brand-500/50 before:content-[''] lg:grid lg:grid-cols-5 lg:gap-5 lg:before:bottom-auto lg:before:left-[10%] lg:before:right-[10%] lg:before:top-[22px] lg:before:h-px lg:before:w-auto lg:before:bg-none lg:before:border-t lg:before:border-dashed lg:before:border-brand-500/60">
          {STEPS.map((step) => (
            <li key={step.number} className="relative flex items-start gap-5 lg:flex-col lg:items-center lg:text-center">
              <span className="relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-brand-500 bg-canvas font-mono text-sm font-bold text-brand-400">
                {step.number}
              </span>
              <Card className="flex h-full min-w-0 flex-1 flex-col gap-3 lg:w-full">
                <h3 className="text-base font-semibold text-white">{step.title}</h3>
                <p className="text-sm leading-[1.5] text-neutral-400">{step.description}</p>
              </Card>
            </li>
          ))}
        </ol>
        <div className="flex justify-center">
          <ButtonLink to="/how-it-works" variant="secondary">
            See the full process
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
