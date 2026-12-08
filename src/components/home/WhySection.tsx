import { Cog, FileSearch, ShieldCheck, Wrench, type LucideIcon } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { IconBadge } from '@/components/ui/IconBadge';
import { SectionHeading } from '@/components/ui/SectionHeading';

interface ReasonItem {
  icon: LucideIcon;
  title: string;
  description: string;
}

const REASONS: ReasonItem[] = [
  {
    icon: Cog,
    title: 'Engineering background',
    description: 'Our work is grounded in electronic engineering expertise and a practical understanding of automotive electronic control systems',
  },
  {
    icon: Wrench,
    title: 'Technical approach',
    description: 'Every file is assessed for its structure, compatibility and requested modifications before processing begins',
  },
  {
    icon: FileSearch,
    title: 'Individual file review',
    description: 'No generic, one-size-fits-all processing. Every submitted file receives individual attention according to its specific vehicle, control unit and requirements',
  },
  {
    icon: ShieldCheck,
    title: 'Quality control',
    description: 'Every completed file undergoes a technical review before being delivered to the customer',
  },
];

export function WhySection() {
  return (
    <section id="why" className="scroll-mt-24 border-t border-white/[0.06] py-12 sm:py-16 lg:py-20">
      <div className="mx-auto flex max-w-7xl flex-col gap-14 px-5 sm:px-8">
        <SectionHeading
          eyebrow="Why ZEROONEMOD"
          title="Careful engineering, clear communication"
          description="An independent service built around accuracy, file quality and efficiency"
        />
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {REASONS.map((reason) => (
            <li key={reason.title}>
              <Card className="group flex h-full flex-col gap-4">
                <IconBadge>
                  <reason.icon className="h-5 w-5" aria-hidden="true" />
                </IconBadge>
                <h3 className="text-base font-semibold text-white">{reason.title}</h3>
                <p className="text-sm leading-[1.5] text-neutral-400">{reason.description}</p>
              </Card>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
