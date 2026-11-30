import { Wrench, type LucideIcon } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { IconBadge } from '@/components/ui/IconBadge';

export interface ServiceItem {
  icon: LucideIcon;
  title: string;
  description: string;
  items?: string[];
  /** Anchor for links such as /ecu-services#stage-1. */
  id?: string;
}

export interface NumberedService {
  title: string;
  description: string;
  /** Anchor for links such as /ecu-services#stage-1. */
  id?: string;
}

/**
 * Compact numbered service list (01, 02, ...) with an optional wide "custom" card at the end,
 * for pages that list many specific services.
 */
export function NumberedServiceGrid({ services, custom }: { services: NumberedService[]; custom?: { title: string; description: string } }) {
  return (
    <div className="flex flex-col gap-4">
      <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {services.map((service, index) => (
          <li key={service.title} className="min-w-0">
            <Card padding="sm" className="flex h-full flex-col gap-2">
              <span className="font-mono text-xs font-semibold text-brand-400">{String(index + 1).padStart(2, '0')}</span>
              <h3 id={service.id} className="scroll-mt-40 text-base font-semibold leading-snug text-white">
                {service.title}
              </h3>
              <p className="text-sm leading-[1.5] text-neutral-400">{service.description}</p>
            </Card>
          </li>
        ))}
      </ol>
      {custom && (
        <div className="flex flex-col gap-3 rounded-2xl border border-brand-500/50 bg-brand-500/[0.06] p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="flex items-center gap-2.5 text-base font-bold uppercase tracking-wide text-white">
              <Wrench className="h-5 w-5 text-brand-500" aria-hidden="true" />
              {custom.title}
            </h3>
            <span className="rounded-full border border-brand-500/50 px-2.5 py-0.5 text-xs font-semibold text-brand-400">Custom</span>
          </div>
          <p className="text-sm leading-[1.5] text-neutral-300">{custom.description}</p>
        </div>
      )}
    </div>
  );
}

export function ServiceGrid({ services }: { services: ServiceItem[] }) {
  return (
    <div className="grid gap-5 sm:grid-cols-2">
      {services.map((service) => {
        const Icon = service.icon;
        return (
          <Card key={service.title} className="group flex h-full flex-col gap-4">
            <IconBadge>
              <Icon className="h-5 w-5" aria-hidden="true" />
            </IconBadge>
            <h2 id={service.id} className="scroll-mt-40 text-lg font-semibold text-white">{service.title}</h2>
            <p className="text-sm leading-[1.5] text-neutral-400">{service.description}</p>
            {service.items && (
              <ul className="mt-auto flex flex-col gap-2 border-t border-white/[0.08] pt-4 text-sm text-neutral-300">
                {service.items.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-brand-500" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            )}
          </Card>
        );
      })}
    </div>
  );
}
