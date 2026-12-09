import { Droplets, Filter, Gauge, RotateCcw, Radio, ScanSearch, SquareActivity, Volume1, Wind } from 'lucide-react';
import { ContentPage, NoticeCard, SubmitCta } from '@/components/content/ContentPage';
import { NumberedServiceGrid, type NumberedService } from '@/components/content/ServiceList';

// The 10 services shown, in the order and wording agreed on 2026-12-09. Everything else goes through "Additional ECU File Services".
const SERVICES: NumberedService[] = [
  { id: 'stage-1', title: 'Stage 1 – Engine Calibration', icon: Gauge },
  { title: 'Restore to Original (ORI)', icon: RotateCcw },
  { title: 'DTC Solutions', icon: ScanSearch },
  { title: 'DPF / FAP', icon: Filter },
  { title: 'EGR', icon: Wind },
  { title: 'AdBlue / SCR', icon: Droplets },
  { title: 'GPF / OPF', icon: SquareActivity },
  { title: 'NOx / Lambda / O2', icon: Radio },
  { title: 'Pops & Bangs', icon: Volume1 },
  { title: 'Vmax / Limiter Adjustment', icon: Gauge },
];

const CUSTOM = {
  title: 'Additional ECU File Services',
  description:
    'Looking for an ECU service not listed above? Tell us what you need and submit your original file. We’ll review your request and assess technical compatibility',
};

export function EcuServicesPage() {
  return (
    <ContentPage
      label="ZEROONEMOD – ECU file services"
      title="ECU File Services"
      hideTitle
      intro="Professional ECU calibration and file editing for passenger vehicles."
      description="ECU file services from ZEROONEMOD: Stage 1, restore to original, DTC solutions, DPF/FAP, EGR, AdBlue/SCR, GPF/OPF, NOx/lambda/O2, pops & bangs and Vmax/limiter adjustment."
    >
      <NumberedServiceGrid services={SERVICES} custom={CUSTOM} />
      <NoticeCard title="Compatibility & Compliance Notice">
        <span className="block">Emissions-related modifications are for motorsport and off-road use only, where legally permitted.</span>
        <span className="mt-2 block">Service availability depends on vehicle and ECU compatibility, confirmed after file review.</span>
      </NoticeCard>
      <SubmitCta />
    </ContentPage>
  );
}
