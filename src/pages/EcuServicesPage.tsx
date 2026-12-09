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
    title: 'Vmax Adjustment',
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
      hideTitle
      intro="Professional ECU calibration and file editing for passenger vehicles."
      description="ECU file services from ZEROONEMOD: Stage 1, restore to original, DTC solutions, AdBlue/SCR, EGR, DPF/FAP, GPF/OPF, NOx, lambda, pops & bangs, launch control, Vmax and custom file editing."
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
