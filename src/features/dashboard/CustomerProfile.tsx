import { useEffect, useState, type ChangeEvent, type FormEvent } from 'react';
import { Loader2 } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import { NoticeLine, type Notice } from '@/components/ui/Alert';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { TextInput } from '@/components/ui/FormField';
import { SelectInput } from '@/components/ui/Select';
import { PhoneField } from '@/components/ui/PhoneInput';
import { countryOptions } from '@/lib/countries';
import { useAuth } from '@/features/auth/useAuth';
import { TwoFactorSettings } from '@/features/auth/TwoFactorSettings';
import { supabase } from '@/lib/supabase';
import { callFunction, errorMessage } from '@/lib/api';

export function CustomerProfile() {
  const { user, profile, refreshProfile } = useAuth();
  const [searchParams] = useSearchParams();
  const isReset = searchParams.get('reset') === '1';
  const [details, setDetails] = useState({
    full_name: profile?.full_name ?? '',
    company_name: profile?.company_name ?? '',
    country: profile?.country ?? '',
    phone: profile?.phone ?? '',
  });
  const [savingDetails, setSavingDetails] = useState(false);
  const [detailsNotice, setDetailsNotice] = useState<Notice>(null);

  const [passwords, setPasswords] = useState({ next: '', confirm: '' });
  const [savingPassword, setSavingPassword] = useState(false);
  const [passwordNotice, setPasswordNotice] = useState<Notice>(null);
  const [passwordErrors, setPasswordErrors] = useState<{ next?: string; confirm?: string }>({});

  const [confirmingDeletion, setConfirmingDeletion] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [deletionNotice, setDeletionNotice] = useState<Notice>(null);
  /** Jobs the customer has paid for but not received yet; named in the confirmation question. */
  const [paidWaiting, setPaidWaiting] = useState<string[]>([]);
  /** Typed again to confirm the deletion; the code only with two-step verification switched on. */
  const [proof, setProof] = useState({ password: '', code: '' });
  const [needsCode, setNeedsCode] = useState(false);

  useEffect(() => {
    if (isReset) document.getElementById('password')?.scrollIntoView({ block: 'center' });
  }, [isReset]);

  const saveDetails = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!user) return;
    setSavingDetails(true);
    setDetailsNotice(null);
    const { error } = await supabase
      .from('profiles')
      .update({
        full_name: details.full_name.trim() || null,
        company_name: details.company_name.trim() || null,
        country: details.country.trim() || null,
        phone: details.phone.trim() || null,
      })
      .eq('id', user.id);
    setSavingDetails(false);
    if (error) {
      setDetailsNotice({ tone: 'error', text: 'Your details could not be saved. Please try again.' });
      return;
    }
    await refreshProfile();
    setDetailsNotice({ tone: 'success', text: 'Your details have been saved.' });
  };

  const changePassword = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const errors: { next?: string; confirm?: string } = {};
    if (passwords.next.length < 8) errors.next = 'Use at least 8 characters.';
    if (passwords.confirm !== passwords.next) errors.confirm = 'The passwords do not match.';
    setPasswordErrors(errors);
    setPasswordNotice(null);
    if (Object.keys(errors).length > 0) return;

    setSavingPassword(true);
    const { error } = await supabase.auth.updateUser({ password: passwords.next });
    setSavingPassword(false);
    if (error) {
      setPasswordNotice({ tone: 'error', text: 'We could not change your password. Please sign in again and retry.' });
      return;
    }
    setPasswords({ next: '', confirm: '' });
    setPasswordNotice({ tone: 'success', text: 'Your password has been changed.' });
  };

  const askDeletion = async () => {
    if (!user) return;
    setDeletionNotice(null);
    const { data } = await supabase.from('jobs').select('reference').eq('user_id', user.id).eq('payment_status', 'paid').is('delivered_at', null);
    setPaidWaiting((data ?? []).map((job) => job.reference as string));
    const { data: factors } = await supabase.auth.mfa.listFactors();
    setNeedsCode(Boolean(factors?.totp?.some((factor) => factor.status === 'verified')));
    setProof({ password: '', code: '' });
    setConfirmingDeletion(true);
  };

  const deleteAccount = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!proof.password) return setDeletionNotice({ tone: 'error', text: 'Enter your password.' });
    if (needsCode && !proof.code.trim()) return setDeletionNotice({ tone: 'error', text: 'Enter the 6-digit code from your authenticator app.' });
    setDeleting(true);
    setDeletionNotice(null);
    try {
      await callFunction('delete-account', { confirm: 'DELETE', password: proof.password, code: proof.code });
    } catch (error) {
      setDeleting(false);
      setDeletionNotice({ tone: 'error', text: errorMessage(error) });
      return;
    }
    await supabase.auth.signOut({ scope: 'local' });
    window.location.assign('/login?deleted=1');
  };

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <Card padding="lg" className="lg:col-span-2">
        <h2 className="text-lg font-semibold text-white">Your details</h2>
        <p className="mt-1 text-sm text-neutral-400">Signed in as {user?.email}</p>
        <form onSubmit={saveDetails} className="mt-6 grid gap-5 sm:grid-cols-2">
          <TextInput id="profile-name" label="Full name" value={details.full_name} onChange={(e: ChangeEvent<HTMLInputElement>) => setDetails({ ...details, full_name: e.target.value })} autoComplete="name" />
          <PhoneField id="profile-phone" label="Phone" optional value={details.phone} onChange={(value) => setDetails({ ...details, phone: value })} />
          <TextInput id="profile-company" label="Company" optional value={details.company_name} onChange={(e: ChangeEvent<HTMLInputElement>) => setDetails({ ...details, company_name: e.target.value })} autoComplete="organization" />
          <SelectInput id="profile-country" label="Country" optional placeholder="Select your country" options={countryOptions(details.country)} value={details.country} onChange={(e) => setDetails({ ...details, country: e.target.value })} />
          <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
            <NoticeLine notice={detailsNotice} />
            <Button type="submit" disabled={savingDetails} className="w-full sm:ml-auto sm:w-auto">
              {savingDetails && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
              Save details
            </Button>
          </div>
        </form>
      </Card>

      <Card padding="lg">
        <h2 id="password" className="scroll-mt-24 text-lg font-semibold text-white">{isReset ? 'Choose a new password' : 'Change password'}</h2>
        {isReset && <p className="mt-2 text-sm text-neutral-400">You are signed in through your email link. Set a password to log in with it next time.</p>}
        <form onSubmit={changePassword} className="mt-6 flex flex-col gap-5" noValidate>
          <TextInput id="profile-new-password" label="New password" type="password" autoComplete="new-password" value={passwords.next} error={passwordErrors.next} hint="At least 8 characters." onChange={(e: ChangeEvent<HTMLInputElement>) => setPasswords({ ...passwords, next: e.target.value })} />
          <TextInput id="profile-confirm-password" label="Confirm new password" type="password" autoComplete="new-password" value={passwords.confirm} error={passwordErrors.confirm} onChange={(e: ChangeEvent<HTMLInputElement>) => setPasswords({ ...passwords, confirm: e.target.value })} />
          <div className="flex flex-col gap-3">
            <NoticeLine notice={passwordNotice} />
            <Button type="submit" variant="secondary" disabled={savingPassword} className="w-full sm:w-auto sm:self-start">
              {savingPassword && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
              Update password
            </Button>
          </div>
        </form>
      </Card>

      <Card padding="lg">
        <h2 className="mb-4 text-lg font-semibold text-white">Two-step verification</h2>
        <TwoFactorSettings />
      </Card>

      <Card padding="lg">
        <h2 className="text-lg font-semibold text-white">Delete account</h2>
        <p className="mt-2 text-sm leading-[1.5] text-neutral-400">
          Your account, files and personal details are deleted immediately. Some records may be kept where the law requires it.
        </p>
        <div className="mt-6 flex flex-col gap-4">
          <NoticeLine notice={deletionNotice} />
          {confirmingDeletion ? (
            <form onSubmit={deleteAccount} noValidate className="flex flex-col gap-4 rounded-lg border border-red-500/30 bg-red-500/5 p-4">
              {paidWaiting.length > 0 && (
                <p role="alert" className="text-sm font-medium text-red-400">
                  You have paid for {paidWaiting.join(', ')} and have not received the file yet. If you delete your account now, you will not be able to download it here.
                </p>
              )}
              <p className="text-sm text-neutral-200">
                {paidWaiting.length > 0 ? 'Do you still want to delete your account? This cannot be undone.' : 'Are you sure? Download any file you still need first. This cannot be undone.'}
              </p>
              <TextInput id="delete-password" label="Your password" type="password" autoComplete="current-password" value={proof.password} onChange={(e: ChangeEvent<HTMLInputElement>) => setProof({ ...proof, password: e.target.value })} />
              {needsCode && (
                <TextInput id="delete-code" label="Two-step verification code" inputMode="numeric" autoComplete="one-time-code" maxLength={7} value={proof.code} onChange={(e: ChangeEvent<HTMLInputElement>) => setProof({ ...proof, code: e.target.value })} />
              )}
              <div className="flex flex-col gap-3 sm:flex-row">
                <Button variant="secondary" onClick={() => setConfirmingDeletion(false)} disabled={deleting} className="w-full sm:w-auto">
                  Cancel
                </Button>
                <Button type="submit" disabled={deleting} className="w-full sm:w-auto">
                  {deleting && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
                  Yes, delete my account
                </Button>
              </div>
            </form>
          ) : (
            <Button variant="secondary" onClick={askDeletion} className="w-full sm:w-auto sm:self-start">
              Delete account
            </Button>
          )}
        </div>
      </Card>
    </div>
  );
}
