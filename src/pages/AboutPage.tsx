import { Cpu, Gauge, ShieldCheck } from 'lucide-react';
import { ContentPage, FeatureCard, SubmitCta } from '@/components/content/ContentPage';

const PILLARS = [
  {
    icon: Cpu,
    title: 'Engineering background',
    description: 'Electronic engineering is at the foundation of ZEROONEMOD. It provides the knowledge and understanding behind our work with vehicle electronics, control units and software',
  },
  {
    icon: Gauge,
    title: 'Automotive control systems',
    description: 'We work with ECU and TCU software, understanding how engine and transmission control systems operate and how software modifications affect their behaviour',
  },
  {
    icon: ShieldCheck,
    title: 'Individual attention to every file',
    description: 'Every file is handled individually according to the requested service and vehicle configuration. Each completed file undergoes a technical check before delivery',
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
          ZEROONEMOD provides remote ECU and TCU file services for workshops, automotive professionals and tuning businesses.
          <span className="mt-4 block">
            Built on an electronic engineering background and a strong understanding of automotive control systems, ZEROONEMOD
            brings a careful, individual approach to every file, with a focus on quality, accuracy and reliable results.
          </span>
        </>
      }
      description="About ZEROONEMOD, a remote ECU and TCU file service run by an electronic engineering team focused on accuracy and file quality."
    >
      <section aria-labelledby="pillars-heading" className="flex flex-col gap-8">
        <h2 id="pillars-heading" className="text-2xl font-bold leading-[1.2] sm:text-3xl">
          How we work
        </h2>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {PILLARS.map((pillar) => (
            <FeatureCard key={pillar.title} icon={pillar.icon} title={pillar.title} description={pillar.description} />
          ))}
        </div>
      </section>

      <SubmitCta />
    </ContentPage>
  );
}
