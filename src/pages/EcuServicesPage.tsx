import { ContentPage, NoticeCard, SubmitCta } from '@/components/content/ContentPage';
import { NumberedServiceGrid, type NumberedService } from '@/components/content/ServiceList';

const SERVICES: NumberedService[] = [
  { id: 'stage-1', title: 'Stage 1 Calibration', description: 'Engine performance calibration for improved power and torque.' },
  { title: 'Restore to Original', description: 'Restore modified ECU software to its original factory configuration.' },
  { title: 'DTC Solutions', description: 'Software corrections for supported diagnostic fault-code issues.' },
  { title: 'AdBlue / SCR Corrections', description: 'Software-related diagnosis and correction of SCR system issues.' },
  { title: 'EGR Corrections', description: 'Software-related diagnosis and correction of EGR system issues.' },
  { title: 'DPF / FAP Corrections', description: 'Software-related diagnosis and correction of particulate-filter issues.' },
  { title: 'VMAX Adjustment', description: 'Adjustment of supported electronic vehicle speed-limit settings.' },
  { title: 'GPF / OPF Corrections', description: 'Software-related diagnosis and correction of petrol particulate-filter issues.' },
  { title: 'NOx System Corrections', description: 'Supported software-related corrections for NOx system faults.' },
  { title: 'Lambda / O2 Sensor Corrections', description: 'Supported software-related corrections for oxygen-sensor faults.' },
  { title: 'EVAP System Corrections', description: 'Supported software-related corrections for evaporative-emission system faults.' },
  { title: 'Pops & Bangs', description: 'Exhaust overrun sound calibration for compatible petrol engines.' },
  { title: 'Launch Control', description: 'Launch-control calibration for compatible ECU applications.' },
  { title: 'Hardcut / Popcorn', description: 'Rev-limiter behaviour calibration for supported applications.' },
  { title: 'Start/Stop Adjustment', description: 'Supported adjustments to automatic engine start/stop behaviour.' },
  { title: 'Exhaust Flap Control', description: 'Software adjustments for compatible exhaust flap systems.' },
];

const CUSTOM = {
  title: 'Custom file editing',
  description:
    'Have a specific ECU modification or calibration requirement? Tell us what you need. We will review your request and assess technical compatibility.',
};

export function EcuServicesPage() {
  return (
    <ContentPage
      label="ECU services"
      title="ECU File Services"
      intro="Professional ECU calibration and file editing for passenger vehicles."
      description="ECU file services from ZEROONEMOD: Stage 1, restore to original, DTC solutions, AdBlue/SCR, EGR, DPF/FAP, GPF/OPF, VMAX, pops & bangs, launch control and custom file editing."
    >
      <NumberedServiceGrid services={SERVICES} custom={CUSTOM} />
      <NoticeCard>
        Not every ECU, software version or vehicle is supported. Compatibility and availability depend on the ECU,
        the vehicle and the original file, including the control unit software and its hardware condition. We confirm what is possible after reviewing your file. Modified files
        are for off-road or competition use where permitted by law, and it is your responsibility to check local
        regulations.
      </NoticeCard>
      <SubmitCta />
    </ContentPage>
  );
}
