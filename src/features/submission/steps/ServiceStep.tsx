import { CheckboxCards } from '@/components/ui/CheckboxCards';
import { TextArea } from '@/components/ui/FormField';
import { SERVICE_OPTIONS, type RequestedService, type StepProps } from '@/features/submission/types';

export function ServiceStep({ form, errors, update }: StepProps) {
  return (
    <div className="flex flex-col gap-8">
      <CheckboxCards<RequestedService>
        legend="Popular services"
        hint="Select one or more"
        name="requestedServices"
        value={form.requestedServices}
        onChange={(value) => update('requestedServices', value)}
        error={errors.requestedServices}
        options={SERVICE_OPTIONS}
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
