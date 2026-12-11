import { ContentPage, NoticeCard, SubmitCta } from '@/components/content/ContentPage';
import { ServiceGrid } from '@/components/content/ServiceList';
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
      <ServiceGrid services={ECU_SERVICES} custom={CUSTOM} />
      <section className="flex max-w-3xl flex-col gap-3">
        <h2 className="text-xl font-bold text-white">Other ECU requests we can review</h2>
        <p className="text-sm leading-[1.6] text-neutral-400">
          Start/stop system, exhaust flap control, cold start and hot start behaviour, rev limiter, torque monitoring and torque
          limits, MAP sensor and high pressure fuel pump (HPFP) recalibration, throttle valve actuator (TVA), mass air flow (MAF)
          sensor, variable swirl actuator (VSA), EVAP and secondary air injection (SAI) systems. Each request is assessed from
          your original file.
        </p>
      </section>
      <NoticeCard title="Compatibility & Compliance Notice">
        <span className="block">Emissions-related modifications are for motorsport and off-road use only, where legally permitted.</span>
        <span className="mt-2 block">Service availability depends on vehicle and ECU compatibility, confirmed after file review.</span>
      </NoticeCard>
      <SubmitCta />
    </ContentPage>
  );
}
