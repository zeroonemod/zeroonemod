import { Link } from 'react-router-dom';
import { FilePlus2, TriangleAlert } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import type { CatalogService } from '@/lib/serviceCatalog';
import { SERVICE_PAGES, servicePagePath } from '@/lib/servicePages';

export type ListedService = Pick<CatalogService, 'key' | 'label' | 'icon' | 'anchor' | 'price'>;

/**
 * Compact service list with an icon and a starting price per service (the whole card is the link),
 * and a wide "additional services" card at the end. Used by the ECU and TCU service pages.
 */
export function ServiceGrid({ services, custom }: { services: ListedService[]; custom?: { title: string; description: string } }) {
  return (
    <div className="flex flex-col gap-4">
      {/* Georgia has a clearly slanted italic; only Inter's upright weights are loaded. */}
      <p className="flex w-fit items-center gap-2.5 rounded-xl border border-amber-400/40 bg-amber-400/10 px-4 py-2.5 font-serif text-base italic text-amber-300">
        <TriangleAlert className="h-4 w-4 shrink-0" aria-hidden="true" />
        Final price provided after file review
      </p>
      <ul className="grid gap-4 sm:grid-cols-2">
        {services.map((service) => {
          const Icon = service.icon;
          const page = SERVICE_PAGES.find((item) => item.key === service.key);
          const card = (
              <Card padding="sm" className={`flex h-full items-center justify-between gap-4 ${page ? 'transition-colors duration-200 group-hover:border-brand-500/50' : ''}`}>
                <div className="flex min-w-0 items-center gap-3">
                  <Icon className="h-5 w-5 shrink-0 text-brand-400" aria-hidden="true" />
                  <h3 id={service.anchor} className="scroll-mt-40 text-base font-semibold leading-snug text-white">
                    {service.label}
                  </h3>
                </div>
                {service.price && <span className="shrink-0 whitespace-nowrap text-sm font-semibold text-neutral-200">{service.price}</span>}
              </Card>
          );
          return (
            <li key={service.label} className="min-w-0">
              {page ? (
                <Link to={servicePagePath(page)} className="group block h-full rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/50">
                  {card}
                </Link>
              ) : (
                card
              )}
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
