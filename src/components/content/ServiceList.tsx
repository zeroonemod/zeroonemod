import { FilePlus2, type LucideIcon } from 'lucide-react';
import { Card } from '@/components/ui/Card';

export interface NumberedService {
  title: string;
  icon: LucideIcon;
  /** Shown on the right, e.g. "From €100". Left out until the price is agreed. */
  price?: string;
  /** Anchor for links such as /ecu-services#stage-1. */
  id?: string;
}

/**
 * Compact numbered service list (01, 02, ...) with an icon and an optional price per service,
 * and a wide "additional services" card at the end. Used by the ECU and TCU service pages.
 */
export function NumberedServiceGrid({ services, custom }: { services: NumberedService[]; custom?: { title: string; description: string } }) {
  return (
    <div className="flex flex-col gap-4">
      <ol className="grid gap-4 sm:grid-cols-2">
        {services.map((service, index) => {
          const Icon = service.icon;
          return (
            <li key={service.title} className="min-w-0">
              <Card padding="sm" className="flex h-full items-center justify-between gap-4">
                <div className="flex min-w-0 flex-col gap-3">
                  <Icon className="h-5 w-5 text-brand-400" aria-hidden="true" />
                  <h3 id={service.id} className="scroll-mt-40 text-base font-semibold leading-snug text-white">
                    <span className="mr-2 font-mono text-xs font-semibold text-brand-400">{String(index + 1).padStart(2, '0')}</span>
                    {service.title}
                  </h3>
                </div>
                {service.price && <span className="shrink-0 text-sm font-semibold text-neutral-300">{service.price}</span>}
              </Card>
            </li>
          );
        })}
      </ol>
      {custom && (
        <div className="flex flex-col gap-3 rounded-2xl border border-brand-500/50 bg-brand-500/[0.06] p-5 sm:p-6">
          <h3 className="flex items-center gap-2.5 text-base font-bold text-white">
            <FilePlus2 className="h-5 w-5 text-brand-500" aria-hidden="true" />
            {custom.title}
          </h3>
          <p className="text-sm leading-[1.5] text-neutral-300">{custom.description}</p>
        </div>
      )}
    </div>
  );
}
