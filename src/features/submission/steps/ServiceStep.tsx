import { CheckboxCards } from '@/components/ui/CheckboxCards';
import { TextArea } from '@/components/ui/FormField';
import { submitChoicesFor } from '@/lib/serviceCatalog';
import type { StepProps } from '@/features/submission/types';

export function ServiceStep({ form, errors, update }: StepProps) {
  const options = submitChoicesFor(form.fileType).map((choice) => {
    const Icon = choice.icon;
    return {
      value: choice.key,
      label: choice.label,
      wide: choice.wide,
      description: choice.wide ? 'Please describe your request in the comment section.' : undefined,
      icon: <Icon className="h-5 w-5" aria-hidden="true" />,
    };
  });
  const legend = form.fileType ? `${form.fileType} services` : 'Popular services';

  return (
    <div className="flex flex-col gap-8">
      <CheckboxCards<string>
        legend={legend}
        hint="Select one or more"
        name="requestedServices"
        value={form.requestedServices}
        onChange={(value) => update('requestedServices', value)}
        error={errors.requestedServices}
        options={options}
      />
      <TextArea
        id="serviceComments"
        label="Comments"
        optional
        placeholder="Please describe your specific request if you cannot find it in the list."
        value={form.serviceComments}
        onChange={(event) => update('serviceComments', event.target.value)}
        error={errors.serviceComments}
        maxLength={1000}
      />
    </div>
  );
}
