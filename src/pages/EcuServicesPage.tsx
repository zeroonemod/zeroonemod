import { ContentPage, NoticeCard, SubmitCta } from '@/components/content/ContentPage';
import { NumberedServiceGrid } from '@/components/content/ServiceList';
import { ECU_SERVICES } from '@/lib/serviceCatalog';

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
      <NumberedServiceGrid services={ECU_SERVICES} custom={CUSTOM} />
      <NoticeCard title="Compatibility & Compliance Notice">
        <span className="block">Emissions-related modifications are for motorsport and off-road use only, where legally permitted.</span>
        <span className="mt-2 block">Service availability depends on vehicle and ECU compatibility, confirmed after file review.</span>
      </NoticeCard>
      <SubmitCta />
    </ContentPage>
  );
}
