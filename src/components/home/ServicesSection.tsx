import { Link } from 'react-router-dom';
import { ArrowRight, Cpu, Gauge, type LucideIcon } from 'lucide-react';
import { IconBadge } from '@/components/ui/IconBadge';
import { SectionHeading } from '@/components/ui/SectionHeading';

interface ServiceItem {
  icon: LucideIcon;
  title: string;
  description: string;
  to: string;
}

// Stage 1 and the other specific services live inside ECU File Services.
const SERVICES: ServiceItem[] = [
  {
    icon: Cpu,
    title: 'ECU File Services',
    description: 'ECU file modification and corrections, with individual attention to every file and its specific requirements',
    to: '/ecu-services',
  },
  {
    icon: Gauge,
    title: 'TCU File Services',
    description: 'TCU file calibration and transmission adjustments, tailored to the specific gearbox and requested service',
    to: '/tcu-services',
  },
];

export function ServicesSection() {
  return (
    <section id="services" className="scroll-mt-24 border-t border-white/[0.06] py-12 sm:py-16 lg:py-20">
      <div className="mx-auto flex max-w-7xl flex-col gap-14 px-5 sm:px-8">
        <SectionHeading eyebrow="Services" title="Engineered for Precision" />
        <ul className="mx-auto grid w-full max-w-4xl gap-5 sm:grid-cols-2">
          {SERVICES.map((service) => (
            <li key={service.title}>
              {/* The whole box opens the service page. */}
              <Link
                to={service.to}
                className="group flex h-full min-w-0 flex-col gap-4 rounded-2xl border border-white/[0.08] border-t-2 border-t-brand-500/60 bg-surface p-6 transition-[transform,border-color] duration-300 hover:-translate-y-0.5 hover:border-brand-500/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/50 sm:p-8"
              >
                <IconBadge>
                  <service.icon className="h-5 w-5" aria-hidden="true" />
                </IconBadge>
                <h3 className="text-lg font-semibold text-white">{service.title}</h3>
                <p className="text-sm leading-[1.5] text-neutral-400">{service.description}</p>
                <span className="mt-auto inline-flex items-center gap-1.5 pt-2 text-sm font-semibold uppercase tracking-wide text-white transition-colors duration-200 group-hover:text-brand-400">
                  Explore
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
