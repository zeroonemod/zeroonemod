import { useState } from 'react';
import { Link, Navigate, useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { ButtonLink } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { AnimatedCheck } from '@/components/ui/AnimatedCheck';
import { PageLayout } from '@/components/layout/PageLayout';
import { CreateAccountForm } from '@/features/auth/CreateAccountForm';
import { LoginForm } from '@/features/auth/LoginForm';
import { MfaChallenge } from '@/features/auth/MfaChallenge';
import { useAuth } from '@/features/auth/useAuth';
import { homeForRole } from '@/features/auth/roles';
import { LoadingState } from '@/components/ui/LoadingState';
import { useDocumentMeta } from '@/lib/useDocumentMeta';

type Tab = 'login' | 'create';

export function LoginPage() {
  useDocumentMeta({ title: 'Log in | ZEROONEMOD', description: 'Log in to your ZEROONEMOD account to track jobs and files.', noindex: true });
  const { status, profile } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [params, setParams] = useSearchParams();
  const from = (location.state as { from?: string } | null)?.from;
  const tab: Tab = params.get('tab') === 'create' ? 'create' : 'login';
  // After sign-up the visitor chooses where to go next instead of being redirected straight away.
  const [justCreated, setJustCreated] = useState(false);

  const showTab = (next: Tab) => {
    setParams(next === 'create' ? { tab: 'create' } : {}, { replace: true, state: location.state });
  };

  if (status === 'loading') {
    return (
      <PageLayout>
        <LoadingState label="Checking your session" />
      </PageLayout>
    );
  }

  if (status === 'signed_in' && profile && !justCreated) {
    return <Navigate to={from && from !== '/login' ? from : homeForRole(profile.role)} replace />;
  }

  if (justCreated && status === 'signed_in') {
    const fromSubmit = from === '/submit';
    return (
      <PageLayout>
        <div className="mx-auto flex max-w-md flex-col gap-8 px-5 py-16 sm:py-24">
          <Card padding="lg" className="flex flex-col items-center gap-6 text-center">
            <AnimatedCheck size="lg" />
            <div className="flex flex-col gap-2">
              <h1 className="text-2xl font-bold leading-[1.2]">Your account is ready</h1>
              <p className="text-sm leading-[1.5] text-neutral-400">You are logged in. Send your file now or open your customer area.</p>
            </div>
            <div className="flex w-full flex-col gap-3">
              <ButtonLink to="/submit" size="lg" variant={fromSubmit ? 'primary' : 'secondary'} className="w-full">
                Continue file submission
              </ButtonLink>
              <ButtonLink to="/dashboard" size="lg" variant={fromSubmit ? 'secondary' : 'primary'} className="w-full">
                Go to my account
              </ButtonLink>
            </div>
          </Card>
        </div>
      </PageLayout>
    );
  }

  const tabClass = (active: boolean) =>
    `flex-1 whitespace-nowrap rounded-lg px-2 py-2.5 text-xs font-semibold uppercase tracking-wide transition-colors sm:text-sm ${
      active ? 'bg-brand-500 text-white' : 'text-neutral-400 hover:text-white'
    }`;

  return (
    <PageLayout>
      <div className="mx-auto flex max-w-md flex-col gap-8 px-5 py-16 sm:py-24">
        <header className="flex flex-col gap-3 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-neutral-400">Account</p>
          <h1 className="text-3xl font-bold leading-[1.2] tracking-tight">
            {status === 'mfa_required' ? 'Two-step verification' : tab === 'create' ? 'Create account' : 'Log in'}
          </h1>
        </header>

        {status === 'mfa_required' ? (
          <Card padding="lg">
            <MfaChallenge />
          </Card>
        ) : (
          <Card padding="lg" className="flex flex-col gap-6">
            <div role="tablist" aria-label="Log in or create an account" className="flex gap-1 rounded-xl border border-white/10 bg-surface-sunken p-1">
              <button type="button" role="tab" aria-selected={tab === 'login'} className={tabClass(tab === 'login')} onClick={() => showTab('login')}>
                Log in
              </button>
              <button type="button" role="tab" aria-selected={tab === 'create'} className={tabClass(tab === 'create')} onClick={() => showTab('create')}>
                Create account
              </button>
            </div>
            {tab === 'create' ? <CreateAccountForm onCreated={() => setJustCreated(true)} onLogIn={() => showTab('login')} /> : <LoginForm />}
          </Card>
        )}

        <p className="text-center text-sm leading-[1.5] text-neutral-400">
          Workshop or business?{' '}
          <Link to="/b2b-partnerships" className="text-white underline underline-offset-4 hover:text-neutral-300">
            Request partner access
          </Link>
        </p>
        {from === '/submit' && status !== 'mfa_required' && (
          <button type="button" onClick={() => navigate('/submit?as=guest')} className="-mt-4 text-center text-sm text-neutral-400 underline underline-offset-4 hover:text-white">
            Continue as guest instead
          </button>
        )}
      </div>
    </PageLayout>
  );
}
