import { createElement, lazy, Suspense, useEffect, type ComponentType } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { HomePage } from '@/pages/HomePage';
import { CookieBanner } from '@/components/layout/CookieBanner';
import { Analytics } from '@/lib/analytics';
import { LoadingState } from '@/components/ui/LoadingState';
import { SubmissionFilesProvider } from '@/features/submission/SubmissionFilesContext';
import { AuthProvider } from '@/features/auth/AuthContext';
import { AdminOnly, RequireAuth } from '@/features/auth/RequireAuth';

/**
 * Lazy-loads a named export so each route ships as its own small chunk. A preloaded page renders at once,
 * so the HTML built for search engines is not replaced by a loading spinner.
 */
function page<K extends string>(loader: () => Promise<Record<K, ComponentType>>, name: K) {
  let Loaded: ComponentType | null = null;
  const preload = () => loader().then((module) => ({ default: (Loaded = module[name]) }));
  const Lazy = lazy(preload);
  return Object.assign(() => (Loaded ? createElement(Loaded) : createElement(Lazy)), { preload });
}

const SubmitPage = page(() => import('@/pages/SubmitPage'), 'SubmitPage');
const AboutPage = page(() => import('@/pages/AboutPage'), 'AboutPage');
const ContactPage = page(() => import('@/pages/ContactPage'), 'ContactPage');
const PaymentCompletePage = page(() => import('@/pages/PaymentCompletePage'), 'PaymentCompletePage');
const EcuServicesPage = page(() => import('@/pages/EcuServicesPage'), 'EcuServicesPage');
const TcuServicesPage = page(() => import('@/pages/TcuServicesPage'), 'TcuServicesPage');
const HowItWorksPage = page(() => import('@/pages/HowItWorksPage'), 'HowItWorksPage');
const B2BPartnershipsPage = page(() => import('@/pages/B2BPartnershipsPage'), 'B2BPartnershipsPage');
const PrivacyPolicyPage = page(() => import('@/pages/PrivacyPolicyPage'), 'PrivacyPolicyPage');
const TermsPage = page(() => import('@/pages/TermsPage'), 'TermsPage');
const CookiePolicyPage = page(() => import('@/pages/CookiePolicyPage'), 'CookiePolicyPage');
const LoginPage = page(() => import('@/pages/LoginPage'), 'LoginPage');
const NotFoundPage = page(() => import('@/pages/NotFoundPage'), 'NotFoundPage');
const ServicePage = page(() => import('@/pages/ServicePage'), 'ServicePage');
const DashboardPage = page(() => import('@/pages/DashboardPage'), 'DashboardPage');
const JobDetailPage = page(() => import('@/pages/JobDetailPage'), 'JobDetailPage');
const MessagesPage = page(() => import('@/pages/MessagesPage'), 'MessagesPage');
const ProfilePage = page(() => import('@/pages/ProfilePage'), 'ProfilePage');
const AdminLayout = page(() => import('@/features/admin/AdminLayout'), 'AdminLayout');
const AdminDashboard = page(() => import('@/features/admin/AdminDashboard'), 'AdminDashboard');
const AdminJobsPage = page(() => import('@/features/admin/AdminJobsPage'), 'AdminJobsPage');
const AdminJobDetail = page(() => import('@/features/admin/AdminJobDetail'), 'AdminJobDetail');
const AdminCustomersPage = page(() => import('@/features/admin/AdminCustomersPage'), 'AdminCustomersPage');
const AdminPartnersPage = page(() => import('@/features/admin/AdminPartnersPage'), 'AdminPartnersPage');
const AdminMessagesPage = page(() => import('@/features/admin/AdminMessagesPage'), 'AdminMessagesPage');
const AdminFaqPage = page(() => import('@/features/admin/AdminFaqPage'), 'AdminFaqPage');
const AdminSettingsPage = page(() => import('@/features/admin/AdminSettingsPage'), 'AdminSettingsPage');
const AdminPersonDetail = lazy(() => import('@/features/admin/AdminPersonDetail').then((m) => ({ default: m.AdminPersonDetail })));

/** The public pages that are prerendered, by address. */
const PUBLIC_PAGES: Record<string, { preload: () => Promise<unknown> }> = {
  '/submit': SubmitPage,
  '/about': AboutPage,
  '/contact': ContactPage,
  '/ecu-services': EcuServicesPage,
  '/tcu-services': TcuServicesPage,
  '/how-it-works': HowItWorksPage,
  '/b2b-partnerships': B2BPartnershipsPage,
  '/privacy-policy': PrivacyPolicyPage,
  '/terms': TermsPage,
  '/cookie-policy': CookiePolicyPage,
};

/** Loads the code of the page at this address before it is drawn. */
export async function preloadRoute(path: string) {
  const clean = path.replace(/\/+$/, '') || '/';
  if (clean === '/') return;
  const target = /^\/(ecu|tcu)-services\//.test(clean) ? ServicePage : (PUBLIC_PAGES[clean] ?? NotFoundPage);
  await target.preload();
}

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      // Wait for lazy content, then jump to the anchor (for example #messages).
      const timer = window.setTimeout(() => document.getElementById(hash.slice(1))?.scrollIntoView(), 400);
      return () => window.clearTimeout(timer);
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname, hash]);
  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  );
}

/** Everything inside the router; the build-time renderer wraps it in its own router. */
export function AppShell() {
  return (
      <AuthProvider>
        <SubmissionFilesProvider>
          <ScrollToTop />
          <Suspense fallback={<div className="min-h-screen bg-canvas"><LoadingState /></div>}>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/submit" element={<SubmitPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/payment-complete" element={<PaymentCompletePage />} />
              <Route path="/ecu-services" element={<EcuServicesPage />} />
              <Route path="/tcu-services" element={<TcuServicesPage />} />
              <Route path="/ecu-services/:slug" element={<ServicePage />} />
              <Route path="/tcu-services/:slug" element={<ServicePage />} />
              <Route path="/how-it-works" element={<HowItWorksPage />} />
              <Route path="/b2b-partnerships" element={<B2BPartnershipsPage />} />
              <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
              <Route path="/terms" element={<TermsPage />} />
              <Route path="/cookie-policy" element={<CookiePolicyPage />} />
              <Route path="/login" element={<LoginPage />} />

              <Route path="/dashboard" element={<RequireAuth><DashboardPage /></RequireAuth>} />
              <Route path="/dashboard/jobs/:reference" element={<RequireAuth><JobDetailPage /></RequireAuth>} />
              <Route path="/dashboard/messages" element={<RequireAuth><MessagesPage /></RequireAuth>} />
              <Route path="/dashboard/profile" element={<RequireAuth><ProfilePage /></RequireAuth>} />
              {/* Partners now use the same 3-step form as everyone; keep the old address working. */}
              <Route path="/dashboard/submit" element={<Navigate to="/submit" replace />} />

              <Route path="/admin" element={<RequireAuth access="team"><AdminLayout /></RequireAuth>}>
                <Route index element={<AdminDashboard />} />
                <Route path="jobs" element={<AdminJobsPage />} />
                <Route path="jobs/:reference" element={<AdminJobDetail />} />
                <Route path="customers" element={<AdminOnly><AdminCustomersPage /></AdminOnly>} />
                <Route path="customers/:id" element={<AdminOnly><AdminPersonDetail kind="customer" /></AdminOnly>} />
                <Route path="partners" element={<AdminOnly><AdminPartnersPage /></AdminOnly>} />
                <Route path="partners/:id" element={<AdminOnly><AdminPersonDetail kind="partner" /></AdminOnly>} />
                <Route path="messages" element={<AdminMessagesPage />} />
                <Route path="faq" element={<AdminOnly><AdminFaqPage /></AdminOnly>} />
                <Route path="settings" element={<AdminOnly><AdminSettingsPage /></AdminOnly>} />
              </Route>

              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </Suspense>
          <CookieBanner />
          <Analytics />
        </SubmissionFilesProvider>
      </AuthProvider>
  );
}
