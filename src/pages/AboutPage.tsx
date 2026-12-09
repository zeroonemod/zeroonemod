import { Cpu, Gauge, ShieldCheck, Headset } from 'lucide-react';
import { ContentPage, FeatureCard, SubmitCta } from '@/components/content/ContentPage';

const PILLARS = [
  {
    icon: Cpu,
    title: 'Electronic engineering background',
    description: 'Our work is grounded in electronic engineering, providing a solid foundation for understanding the electronic systems and control units used in modern vehicles.',
  },
  {
    icon: Gauge,
    title: 'Understanding automotive control systems',
    description: 'We work with ECU and TCU software, taking into account the specific control unit, original file and requirements of each requested service.',
  },
  {
    icon: ShieldCheck,
    title: 'Accuracy and quality control',
    description: 'Every file is handled individually and carefully checked against the original and the agreed scope of work before delivery.',
  },
  {
    icon: Headset,
    title: 'Direct communication',
    description: 'You communicate directly with the person handling your file. We believe in clear answers, practical communication and knowing exactly who is responsible for your work.',
  },
];

export function AboutPage() {
  return (
    <ContentPage
      label="About"
      title="About ZEROONEMOD"
      hideTitle
      intro={
        <>
          ZEROONEMOD is an independent engineering-led service specialising in remote ECU and TCU file modification for
          workshops, garages and automotive professionals.
          <span className="mt-4 block">
            Our approach combines electronic engineering knowledge, an understanding of automotive control systems and
            individual attention to every file.
          </span>
        </>
      }
      description="About ZEROONEMOD, a remote ECU and TCU file service run by an electronic engineering team focused on accuracy and file quality."
    >
      <section aria-labelledby="pillars-heading" className="flex flex-col gap-8">
        <h2 id="pillars-heading" className="text-2xl font-bold leading-[1.2] sm:text-3xl">
          How we work
        </h2>
        <div className="grid gap-5 sm:grid-cols-2">
          {PILLARS.map((pillar) => (
            <FeatureCard key={pillar.title} icon={pillar.icon} title={pillar.title} description={pillar.description} />
          ))}
        </div>
      </section>

      <section aria-labelledby="commitment-heading" className="max-w-3xl border-t border-white/[0.08] pt-14">
        <h2 id="commitment-heading" className="text-2xl font-bold leading-[1.2] sm:text-3xl">
          Our commitment
        </h2>
        <p className="mt-5 text-base leading-[1.5] text-neutral-400">
          We only accept work that falls within our supported services and technical capabilities. If a request cannot be
          carried out appropriately, we will communicate this before proceeding.
        </p>
        <p className="mt-4 text-base leading-[1.5] text-neutral-400">
          Your original file is retained for one year for reference and possible restoration, and every completed job receives
          individual attention before delivery.
        </p>
      </section>

      <SubmitCta />
    </ContentPage>
  );
}
