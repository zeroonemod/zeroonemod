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
      intro="Professional transmission calibration and file editing for passenger vehicles."
      description="TCU file services from ZEROONEMOD: TCU performance calibration, restore to original, shift strategy optimization, launch control calibration and custom TCU file editing."
      floatingSubmit
    >
      <section className="flex flex-col gap-6">
        <h2 className="eyebrow">TCU file services</h2>
        <NumberedServiceGrid services={SERVICES} custom={CUSTOM} />
      </section>
      <NoticeCard>
        Transmission support depends on the gearbox type, its control unit and software version. Compatibility and
        availability depend on the TCU, the vehicle and the original file. Not every
        transmission can be modified safely. We confirm compatibility after reviewing your file, and you remain
        responsible for checking local regulations before using any modified file.
      </NoticeCard>
      <SubmitCta />
    </ContentPage>
  );
}
