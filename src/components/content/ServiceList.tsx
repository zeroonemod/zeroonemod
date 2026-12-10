import { FilePlus2, type LucideIcon } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import type { CatalogService } from '@/lib/serviceCatalog';

export type ListedService = Pick<CatalogService, 'label' | 'icon' | 'anchor' | 'price'>;

/**
 * Compact service list with an icon and an optional price per service,
 * and a wide "additional services" card at the end. Used by the ECU and TCU service pages.
 */
export function ServiceGrid({ services, custom }: { services: ListedService[]; custom?: { title: string; description: string } }) {
  return (
    <div className="flex flex-col gap-4">
      <ul className="grid gap-4 sm:grid-cols-2">
        {services.map((service) => {
          const Icon = service.icon;
          return (
            <li key={service.label} className="min-w-0">
              <Card padding="sm" className="flex h-full items-center justify-between gap-4">
                <div className="flex min-w-0 items-center gap-3">
                  <Icon className="h-5 w-5 shrink-0 text-brand-400" aria-hidden="true" />
                  <h3 id={service.anchor} className="scroll-mt-40 text-base font-semibold leading-snug text-white">
                    {service.label}
                  </h3>
                </div>
                {service.price && <span className="shrink-0 text-sm font-semibold text-neutral-300">{service.price}</span>}
              </Card>
            </li>
          );
        })}
      </ul>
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
