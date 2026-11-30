import { ContentPage, NoticeCard, SubmitCta } from '@/components/content/ContentPage';
import { NumberedServiceGrid, type NumberedService } from '@/components/content/ServiceList';

// Order and wording as agreed in "ECU services.pdf" (2026-11-30).
const SERVICES: NumberedService[] = [
  { id: 'stage-1', title: 'Stage 1 Calibration', description: 'Engine performance calibration for improved power, torque and driving performance.' },
  { title: 'Restore to Original', description: 'Restore modified ECU software to its original factory configuration.' },
  { title: 'DTC Solutions', description: 'Software-related corrections for supported diagnostic trouble-code issues.' },
  { title: 'AdBlue / SCR Corrections', description: 'Software-related correction of supported AdBlue and SCR system issues.' },
  { title: 'EGR Corrections', description: 'Software-related correction of supported exhaust gas recirculation system issues.' },
  { title: 'DPF / FAP Corrections', description: 'Software-related correction of supported diesel particulate filter system issues.' },
  { title: 'GPF / OPF Corrections', description: 'Software-related correction of supported petrol particulate filter system issues.' },
  { title: 'NOx System Corrections', description: 'Software-related correction of supported NOx system issues.' },
  { title: 'Lambda / O2 Sensor Corrections', description: 'Software-related correction of supported oxygen sensor issues.' },
  { title: 'EVAP System Corrections', description: 'Software-related correction of supported evaporative emission system issues.' },
  { title: 'Pops & Bangs', description: 'Exhaust overrun sound calibration for compatible petrol engines.' },
  { title: 'Launch Control', description: 'Launch-control calibration for compatible ECU applications.' },
  { title: 'Hardcut / Popcorn', description: 'Rev-limiter behaviour calibration for supported applications.' },
  { title: 'Start/Stop Adjustment', description: 'Supported adjustments to automatic engine start/stop behaviour.' },
  { title: 'Exhaust Flap Control', description: 'Software adjustments for compatible exhaust flap systems.' },
  {
    title: 'VMAX Adjustment',
    description: 'Adjustment or removal of the electronic vehicle speed limiter, where technically and legally permitted.',
  },
];

const CUSTOM = {
  title: 'Custom file editing',
  description:
    'Have a specific ECU modification or calibration requirement? Tell us what you need. We will review your request and assess technical compatibility.',
};

export function EcuServicesPage() {
  return (
    <ContentPage
      label="ZEROONEMOD – ECU file services"
      title="ECU File Services"
      intro="Professional ECU calibration and file editing for passenger vehicles."
      description="ECU file services from ZEROONEMOD: Stage 1, restore to original, DTC solutions, AdBlue/SCR, EGR, DPF/FAP, GPF/OPF, NOx, lambda, pops & bangs, launch control, VMAX and custom file editing."
      floatingSubmit
    >
      <section className="flex flex-col gap-6">
        <h2 className="eyebrow">Popular ECU file services</h2>
        <NumberedServiceGrid services={SERVICES} custom={CUSTOM} />
      </section>
      <NoticeCard>
        <span className="block">
          <strong className="font-semibold text-white">Note:</strong> Emissions-related modifications are intended exclusively for motorsport,
          competition and off-road vehicles used where legally permitted. They are not intended for vehicles used on public roads.
        </span>
        <span className="mt-3 block">
          Not every ECU, software version or vehicle is supported. Compatibility depends on the ECU, the vehicle and the original file. We
          confirm what is possible after reviewing your file.
        </span>
      </NoticeCard>
      <SubmitCta />
    </ContentPage>
  );
}
