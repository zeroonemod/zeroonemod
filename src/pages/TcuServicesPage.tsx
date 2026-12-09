import { Flag, Gauge, RotateCcw, SlidersHorizontal } from 'lucide-react';
import { ContentPage, NoticeCard, SubmitCta } from '@/components/content/ContentPage';
import { NumberedServiceGrid, type NumberedService } from '@/components/content/ServiceList';

// Services and wording as agreed on 2026-12-09. Everything else goes through "Additional TCU File Services".
const SERVICES: NumberedService[] = [
  { title: 'TCU Performance Calibration', icon: SlidersHorizontal },
  { title: 'Torque Limit Adjustment', icon: Gauge },
  { title: 'Restore to Original (ORI)', icon: RotateCcw },
  { title: 'Launch Control Calibration', icon: Flag },
];

const CUSTOM = {
  title: 'Additional TCU File Services',
  description:
    'Looking for a TCU service not listed above? Tell us what you need and submit your original file. We’ll review your request and assess technical compatibility',
};

export function TcuServicesPage() {
  return (
    <ContentPage
      label="ZEROONEMOD – TCU file services"
      title="TCU File Services"
      hideTitle
      intro="Professional transmission calibration and file editing for passenger vehicles."
      description="TCU file services from ZEROONEMOD: TCU performance calibration, torque limit adjustment, restore to original and launch control calibration."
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
