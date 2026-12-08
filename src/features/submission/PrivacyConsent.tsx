import { Link } from 'react-router-dom';
import { CheckboxField } from '@/components/ui/FormField';
import type { StepProps } from '@/features/submission/types';

export function PrivacyConsent({ form, errors, update }: StepProps) {
  return (
    <CheckboxField
      id="privacyConsent"
      checked={form.privacyConsent}
      onChange={(checked) => update('privacyConsent', checked)}
      error={errors.privacyConsent}
    >
      I agree that ZEROONEMOD may process my personal data and my submitted files to review and carry out this request, as described in the{' '}
      <Link to="/privacy-policy" className="text-white underline underline-offset-4 hover:text-neutral-300">
        Privacy Policy
      </Link>
      . <span className="text-neutral-500">Required.</span>
    </CheckboxField>
  );
}
