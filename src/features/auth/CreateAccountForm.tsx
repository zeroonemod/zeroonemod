import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { Loader2 } from 'lucide-react';
import { Alert } from '@/components/ui/Alert';
import { Button } from '@/components/ui/Button';
import { CheckboxField, TextInput } from '@/components/ui/FormField';
import { HoneypotField } from '@/components/ui/HoneypotField';
import { SelectInput } from '@/components/ui/Select';
import { ApiError, callFunction, errorMessage } from '@/lib/api';
import { supabase } from '@/lib/supabase';
import { PhoneField } from '@/components/ui/PhoneInput';
import { countryOptions } from '@/lib/countries';
import { CUSTOMER_TYPE_OPTIONS, INITIAL_FORM, type CustomerType, type FormErrors, type WizardForm } from '@/features/submission/types';
import { validateNewAccount } from '@/features/submission/validation';

interface CreateAccountFormProps {
  /** Called just before signing in, so the page can show its "account created" choice instead of redirecting. */
  onCreated: () => void;
  onLogIn: () => void;
}

/** Customer sign-up with a chosen password, before any file is sent. Signs in straight after. */
export function CreateAccountForm({ onCreated, onLogIn }: CreateAccountFormProps) {
  const [form, setForm] = useState<WizardForm>(INITIAL_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [exists, setExists] = useState(false);
  const [busy, setBusy] = useState(false);

  const update = <K extends keyof WizardForm>(key: K, value: WizardForm[K]) => {
    setForm((current) => ({ ...current, [key]: value }));
    setErrors((current) => {
      if (!(key in current)) return current;
      const next = { ...current };
      delete next[key];
      return next;
    });
  };

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormError(null);
    setExists(false);
    const found = validateNewAccount(form);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      requestAnimationFrame(() => document.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus());
      return;
    }
    setBusy(true);
    const email = form.email.trim().toLowerCase();
    try {
      await callFunction('create-account', {
        firstName: form.firstName.trim(),
        lastName: form.lastName.trim(),
        email,
        country: form.country.trim(),
        customerType: form.customerType,
        companyName: form.customerType === 'workshop' ? form.companyName.trim() : '',
        phone: form.phone.trim(),
        password: form.password,
        privacyConsent: form.privacyConsent,
        website: form.website,
      });
      onCreated();
      const { error } = await supabase.auth.signInWithPassword({ email, password: form.password });
      if (error) throw new Error('Your account was created. Please log in with your email and password.');
    } catch (error) {
      if (error instanceof ApiError && error.status === 409) setExists(true);
      else setFormError(errorMessage(error));
      setBusy(false);
    }
  };

  return (
    <form onSubmit={submit} noValidate className="flex flex-col gap-6">
      <p className="text-sm leading-[1.5] text-neutral-400">Create your account, then send files and follow every order from your customer area.</p>
      <HoneypotField value={form.website} onChange={(value) => update('website', value)} />

      <div className="grid gap-5 sm:grid-cols-2">
        <TextInput id="su-first" label="First name" autoComplete="given-name" value={form.firstName} onChange={(e) => update('firstName', e.target.value)} error={errors.firstName} />
        <TextInput id="su-last" label="Last name" autoComplete="family-name" value={form.lastName} onChange={(e) => update('lastName', e.target.value)} error={errors.lastName} />
      </div>
      <TextInput id="su-email" label="Email" type="email" inputMode="email" autoComplete="email" maxLength={254} value={form.email} onChange={(e) => update('email', e.target.value)} error={errors.email} />
      <SelectInput id="su-country" label="Country" placeholder="Select your country" options={countryOptions(form.country)} value={form.country} onChange={(e) => update('country', e.target.value)} error={errors.country} />
      <SelectInput
          id="su-type"
          label="Customer type"
          placeholder="Select customer type"
          options={CUSTOMER_TYPE_OPTIONS}
          value={form.customerType}
          onChange={(e) => update('customerType', e.target.value as CustomerType)}
          error={errors.customerType}
        />
      {form.customerType === 'workshop' && (
        <TextInput id="su-company" label="Company name" autoComplete="organization" value={form.companyName} onChange={(e) => update('companyName', e.target.value)} error={errors.companyName} />
      )}
      <PhoneField id="su-phone" label="Phone" optional value={form.phone} onChange={(value) => update('phone', value)} error={errors.phone} />
      <div className="flex flex-col gap-5">
        <TextInput
          id="su-password"
          label="Password"
          type="password"
          autoComplete="new-password"
          maxLength={72}
          hint="At least 8 characters."
          value={form.password}
          onChange={(e) => update('password', e.target.value)}
          error={errors.password}
        />
        <TextInput
          id="su-password2"
          label="Confirm password"
          type="password"
          autoComplete="new-password"
          maxLength={72}
          value={form.passwordConfirm}
          onChange={(e) => update('passwordConfirm', e.target.value)}
          error={errors.passwordConfirm}
        />
      </div>
      <CheckboxField id="su-consent" checked={form.privacyConsent} onChange={(checked) => update('privacyConsent', checked)} error={errors.privacyConsent}>
        I agree that ZEROONEMOD may process my personal data to provide my account and services, as described in the{' '}
        <Link to="/privacy-policy" className="text-white underline underline-offset-4 hover:text-neutral-300">
          Privacy Policy
        </Link>
        .
      </CheckboxField>

      {exists && (
        <Alert>
          An account with this email already exists.{' '}
          <button type="button" onClick={onLogIn} className="font-medium text-white underline underline-offset-4">
            Log in instead
          </button>
          .
        </Alert>
      )}
      {formError && <Alert>{formError}</Alert>}

      <Button type="submit" size="lg" disabled={busy} className="w-full">
        {busy ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> : null}
        {busy ? 'Creating your account' : 'Create account'}
      </Button>
    </form>
  );
}
