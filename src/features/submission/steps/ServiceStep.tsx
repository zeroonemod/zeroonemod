import { RadioCards } from '@/components/ui/RadioCards';
import { TextArea } from '@/components/ui/FormField';
import { SERVICE_OPTIONS, type RequestedService, type StepProps } from '@/features/submission/types';

export function ServiceStep({ form, errors, update }: StepProps) {
  return (
    <div className="flex flex-col gap-8">
      <RadioCards<RequestedService>
        legend="What service do you need?"
        name="requestedService"
        value={form.requestedService}
        onChange={(value) => update('requestedService', value)}
        error={errors.requestedService}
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
