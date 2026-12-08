import { Briefcase } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { ButtonLink } from '@/components/ui/Button';
import { IconBadge } from '@/components/ui/IconBadge';
import { SectionHeading } from '@/components/ui/SectionHeading';

export function B2BSection() {
  return (
    <section id="b2b" className="scroll-mt-24 border-t border-white/[0.06] py-12 sm:py-16 lg:py-20">
      <div className="mx-auto flex max-w-7xl flex-col gap-14 px-5 sm:px-8">
        <SectionHeading eyebrow="B2B" />
        <Card padding="lg" className="group flex flex-col items-start gap-8 md:flex-row md:items-center md:justify-between">
          <div className="flex max-w-2xl flex-col gap-4">
            <IconBadge>
              <Briefcase className="h-5 w-5" aria-hidden="true" />
            </IconBadge>
            <h2 className="text-2xl font-bold leading-[1.2] sm:text-3xl">Dedicated services for workshops and automotive professionals</h2>
            <p className="text-sm leading-[1.5] text-neutral-400 sm:text-base">
              Built for ongoing partnerships, with direct communication, dedicated support and a private partner area to manage
              submissions, access completed files and keep track of previous jobs. Partner access is provided following a brief
              review by our team
            </p>
          </div>
          <ButtonLink to="/b2b-partnerships" variant="secondary" size="lg" className="w-full md:w-auto">
            Explore
          </ButtonLink>
        </Card>
      </div>
    </section>
  );
}
