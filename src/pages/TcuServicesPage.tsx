import { ContentPage, NoticeCard, SubmitCta } from '@/components/content/ContentPage';
import { NumberedServiceGrid, type NumberedService } from '@/components/content/ServiceList';

// Services and wording as agreed on 2026-11-30.
const SERVICES: NumberedService[] = [
  {
    title: 'TCU Performance Calibration',
    description: 'Transmission calibration to improve shift performance and match the gearbox to the engine’s torque output.',
  },
  { title: 'Restore to Original', description: 'Restore modified TCU software to its original factory configuration.' },
  { title: 'Shift Strategy Optimization', description: 'Adjustment of supported shift points, shift response and transmission driving modes.' },
  { title: 'Launch Control Calibration', description: 'Launch-control calibration for compatible transmission applications.' },
];

const CUSTOM = {
  title: 'Custom TCU file editing',
  description:
    'Have a specific transmission calibration requirement? Tell us what you need. We will review your request and assess technical compatibility.',
};

export function TcuServicesPage() {
  return (
    <ContentPage
      label="ZEROONEMOD – TCU file services"
      title="TCU File Services"
      hideTitle
      intro="Professional transmission calibration and file editing for passenger vehicles."
      description="TCU file services from ZEROONEMOD: TCU performance calibration, restore to original, shift strategy optimization, launch control calibration and custom TCU file editing."
    >
      <NumberedServiceGrid services={SERVICES} custom={CUSTOM} />
      <NoticeCard title="Compatibility Notice">
        <span className="block">
          TCU services depend on the transmission, control unit and software version. Compatibility is confirmed after reviewing the
          original file. Not all applications are supported.
        </span>
        <span className="mt-2 block">You are responsible for ensuring that any modifications comply with applicable regulations.</span>
      </NoticeCard>
      <SubmitCta />
    </ContentPage>
  );
}
