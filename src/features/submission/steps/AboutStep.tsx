import { Link } from 'react-router-dom';
import { CheckboxField, TextInput } from '@/components/ui/FormField';
import { SelectInput } from '@/components/ui/Select';
import { countryOptions } from '@/lib/countries';
import { HoneypotField } from '@/components/ui/HoneypotField';
import { ConfirmSummary } from '@/features/submission/ConfirmSummary';
import { CUSTOMER_TYPE_OPTIONS, type CustomerType, type StepProps } from '@/features/submission/types';

interface AboutStepProps extends StepProps {
  files: File[];
  photos: File[];
  accountComplete: boolean;
  signedIn: boolean;
}

export function AboutStep({ form, errors, update, files, photos, accountComplete, signedIn }: AboutStepProps) {
  return (
    <div className="flex flex-col gap-8">
      {!accountComplete && (
        <div className="grid gap-6 sm:grid-cols-2">
          <HoneypotField value={form.website} onChange={(value) => update('website', value)} />

          <TextInput
            id="firstName"
            label="First name"
            autoComplete="given-name"
            value={form.firstName}
            onChange={(event) => update('firstName', event.target.value)}
            error={errors.firstName}
          />
          <TextInput
            id="lastName"
            label="Last name"
            autoComplete="family-name"
            value={form.lastName}
            onChange={(event) => update('lastName', event.target.value)}
            error={errors.lastName}
          />
          {!signedIn && (
          <TextInput
            id="email"
            label="Email"
            type="email"
            autoComplete="email"
            inputMode="email"
            value={form.email}
            onChange={(event) => update('email', event.target.value)}
            error={errors.email}
            hint="We send your order updates and reference here."
          />
          )}
          <SelectInput
            id="country"
            label="Country"
            placeholder="Select your country"
            options={countryOptions(form.country)}
            value={form.country}
            onChange={(event) => update('country', event.target.value)}
            error={errors.country}
          />
          <SelectInput
            id="customerType"
            label="Customer type"
            placeholder="Select customer type"
            options={CUSTOMER_TYPE_OPTIONS}
            value={form.customerType}
            onChange={(event) => update('customerType', event.target.value as CustomerType)}
            error={errors.customerType}
          />
          {form.customerType === 'workshop' ? (
            <TextInput
              id="companyName"
              label="Company name"
              autoComplete="organization"
              value={form.companyName}
              onChange={(event) => update('companyName', event.target.value)}
              error={errors.companyName}
            />
          ) : (
            <div className="hidden sm:block" aria-hidden="true" />
          )}
          <div className="sm:col-span-2 sm:max-w-sm">
            <TextInput
              id="phone"
              label="Phone"
              type="tel"
              optional
              autoComplete="tel"
              inputMode="tel"
              value={form.phone}
              onChange={(event) => update('phone', event.target.value)}
              error={errors.phone}
            />
          </div>
          {!signedIn && (
            <>
              <TextInput
                id="password"
                label="Create a password"
                type="password"
                autoComplete="new-password"
                maxLength={72}
                value={form.password}
                onChange={(event) => update('password', event.target.value)}
                error={errors.password}
                hint="At least 8 characters. You log in with your email and this password to follow your order."
              />
              <TextInput
                id="passwordConfirm"
                label="Confirm password"
                type="password"
                autoComplete="new-password"
                maxLength={72}
                value={form.passwordConfirm}
                onChange={(event) => update('passwordConfirm', event.target.value)}
                error={errors.passwordConfirm}
              />
              <p className="-mt-2 text-xs leading-relaxed text-neutral-400 sm:col-span-2">
                Already have an account with this email? Your order is added to it and you keep your existing password.
                You can switch on two-step verification in your profile after logging in.
              </p>
            </>
          )}
        </div>
      )}

      <div className="flex flex-col gap-4">
        <p className="text-sm font-medium text-neutral-200">Summary</p>
        <ConfirmSummary form={form} files={files} photos={photos} />
      </div>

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
    </div>
  );
}
