import { ContentPage, NoticeCard, SubmitCta } from '@/components/content/ContentPage';
import { ServiceGrid } from '@/components/content/ServiceList';
import { TCU_SERVICES } from '@/lib/serviceCatalog';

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
      <ServiceGrid services={TCU_SERVICES} custom={CUSTOM} />
      <section className="flex max-w-3xl flex-col gap-3">
        <h2 className="text-xl font-bold text-white">Remote gearbox tuning files</h2>
        <p className="text-sm leading-[1.6] text-neutral-400">
          We work on transmission control unit (TCU) software for supported automatic and dual-clutch (DSG) gearboxes. TCU
          calibration can cover torque limits, shift behaviour and launch control, often alongside a Stage 1 engine calibration,
          and restoration of the original TCU file. Workshops and garages send the file online and download the finished
          calibration through a secure link.
        </p>
      </section>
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
