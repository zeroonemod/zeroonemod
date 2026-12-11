/**
 * Google Analytics 4. Nothing is loaded and no cookie is set until the visitor presses "Accept",
 * and only the public pages are measured, never the account or admin screens.
 */
import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { CONSENT_EVENT, getCookieConsent } from '@/components/layout/CookieBanner';
import { PAGE_SEO } from '@/lib/seo';

/** Measurement ID of the ZEROONEMOD data stream (public). VITE_GA_ID can override it. */
const GA_ID: string = import.meta.env.VITE_GA_ID || 'G-7REKPR18CB';

type Gtag = (...args: unknown[]) => void;
type GaWindow = Window & { dataLayer?: unknown[]; gtag?: Gtag; [key: `ga-disable-${string}`]: boolean };

/** The address sent to Google: no query or #fragment, apart from campaign tags. */
function cleanUrl() {
  const campaign = new URLSearchParams(
    [...new URLSearchParams(window.location.search)].filter(([key]) => key.startsWith('utm_') || key === 'gclid'),
  ).toString();
  return `${window.location.origin}${window.location.pathname}${campaign ? `?${campaign}` : ''}`;
}

function load(): Gtag {
  const w = window as unknown as GaWindow;
  if (w.gtag) return w.gtag;
  w.dataLayer = w.dataLayer ?? [];
  w.gtag = function gtag() {
    // gtag.js expects the arguments object itself.
    // eslint-disable-next-line prefer-rest-params
    w.dataLayer!.push(arguments);
  };
  w.gtag('js', new Date());
  w.gtag('config', GA_ID, { send_page_view: false, page_location: cleanUrl() });
  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
  document.head.appendChild(script);
  return w.gtag;
}

function removeCookies() {
  const domain = window.location.hostname.replace(/^www\./, '');
  for (const name of document.cookie.split(';').map((part) => part.split('=')[0].trim())) {
    if (name !== '_ga' && !name.startsWith('_ga_')) continue;
    for (const scope of ['', `; domain=.${domain}`]) document.cookie = `${name}=; Max-Age=0; path=/${scope}`;
  }
}

/** Records a conversion, such as a submitted file. Does nothing without consent. */
export function trackEvent(name: string) {
  if (!GA_ID || getCookieConsent() !== 'all') return;
  (window as unknown as GaWindow).gtag?.('event', name);
}

/** Follows the route and the cookie choice. */
export function Analytics() {
  const { pathname } = useLocation();
  const [consent, setConsent] = useState<string | null>(null);

  useEffect(() => {
    const read = () => setConsent(getCookieConsent());
    read();
    window.addEventListener(CONSENT_EVENT, read);
    return () => window.removeEventListener(CONSENT_EVENT, read);
  }, []);

  useEffect(() => {
    if (!GA_ID) return;
    const w = window as unknown as GaWindow;
    // Visits on localhost or preview addresses are not counted.
    const live = /(^|\.)zeroonemod\.com$/.test(window.location.hostname);
    const allowed = live && consent === 'all' && pathname in PAGE_SEO;
    w[`ga-disable-${GA_ID}`] = !allowed;
    if (consent === 'necessary') removeCookies();
    if (!allowed) return;
    const gtag = load();
    const page = { page_location: cleanUrl(), page_title: PAGE_SEO[pathname].title };
    gtag('set', page);
    gtag('event', 'page_view', page);
  }, [pathname, consent]);

  return null;
}
