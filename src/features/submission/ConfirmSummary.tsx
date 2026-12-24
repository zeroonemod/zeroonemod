import { formatFileSize } from '@/lib/uploadLimits';
import { selectedChoices } from '@/lib/serviceCatalog';
import { CUSTOMER_TYPE_OPTIONS, FILE_KIND_OPTIONS, GEARBOX_OPTIONS, type StepProps } from '@/features/submission/types';

interface ConfirmSummaryProps {
  form: StepProps['form'];
  files: File[];
  photos: File[];
  guest?: boolean;
}

export function ConfirmSummary({ form, files, photos, guest = false }: ConfirmSummaryProps) {
  const serviceLabel = selectedChoices(form.fileType, form.requestedServices).map((choice) => choice.label).join(', ');
  const customerTypeLabel = CUSTOMER_TYPE_OPTIONS.find((option) => option.value === form.customerType)?.label ?? '';
  const gearboxLabel = GEARBOX_OPTIONS.find((option) => option.value === form.gearboxType)?.label ?? '';
  const power = form.power.trim() ? `${form.power.trim()} ${form.powerUnit}` : '';
  const torque = form.torque.trim() ? `${form.torque.trim()} Nm` : '';

  const rows: [string, string][] = [
    ['Control unit', form.fileType],
    ['File type', FILE_KIND_OPTIONS.find((option) => option.value === form.fileKind)?.label ?? ''],
    ['Read/write tool', form.readWriteTool.trim()],
    ['Files', files.map((file) => `${file.name} (${formatFileSize(file.size)})`).join(', ')],
    ...(photos.length ? [['Photos', `${photos.length} hardware photo${photos.length === 1 ? '' : 's'}`] as [string, string]] : []),
    ['Service', serviceLabel],
    ['Vehicle', `${form.year} ${form.make.trim()} ${form.model.trim()} · ${form.engine.trim()} · ${form.fuelType}`],
    ['Power / torque', [power, torque].filter(Boolean).join(' · ')],
    ['Gearbox', gearboxLabel],
    ['Modified before', form.previouslyModified === 'yes' ? 'Yes' : form.previouslyModified === 'no' ? 'No' : form.previouslyModified === 'not_sure' ? 'Not sure' : ''],
    ['VIN', form.vin.trim().toUpperCase()],
    ...(guest
      ? ([
          ['Email', form.email.trim()],
          ['Phone', form.phone.trim()],
        ] as [string, string][])
      : ([
          ['Customer', `${form.firstName.trim()} ${form.lastName.trim()} · ${customerTypeLabel}`],
          ['Email', form.email.trim()],
        ] as [string, string][])),
  ];

  return (
    <dl className="grid min-w-0 gap-x-4 gap-y-2 rounded-xl border border-white/10 bg-surface-sunken p-4 text-sm sm:grid-cols-[8rem_minmax(0,1fr)]">
      {rows.map(([label, value]) => (
        <div key={label} className="contents">
          <dt className="text-xs uppercase tracking-wider text-neutral-500">{label}</dt>
          {/* Long file names have no spaces: let them break anywhere so they stay inside the box. */}
          <dd className="min-w-0 text-neutral-100 [overflow-wrap:anywhere]">{value || '-'}</dd>
        </div>
      ))}
    </dl>
  );
}
