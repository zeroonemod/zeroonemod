import { SERVICE_PAGES, servicePagePath } from '@/lib/servicePages';

export interface PageSeo {
  /** Short name used in breadcrumbs and llms.txt. */
  name: string;
  title: string;
  description: string;
}

/** Title and description of every public page. Also drives the prerendered HTML, the sitemap and llms.txt. */
export const PAGE_SEO: Record<string, PageSeo> = {
  '/': {
    name: 'Home',
    title: 'Remote ECU & TCU File Services | ZEROONEMOD',
    description:
      'Engineering-led remote ECU and TCU file services for workshops and professionals: Stage 1 tuning files, DTC solutions, restore to original and more.',
  },
  '/ecu-services': {
    name: 'ECU File Services',
    title: 'ECU File Services: Remap & Tuning Files | ZEROONEMOD',
    description:
      'Online ECU file service: Stage 1 remap files, restore to original, DTC, DPF/FAP, EGR, AdBlue/SCR, GPF/OPF, lambda, pops & bangs and Vmax.',
  },
  ...Object.fromEntries(
    SERVICE_PAGES.map((page) => [servicePagePath(page.slug), { name: page.heading, title: page.title, description: page.description }]),
  ),
  '/tcu-services': {
    name: 'TCU File Services',
    title: 'TCU & Gearbox Tuning File Service (DSG) | ZEROONEMOD',
    description:
      'Remote TCU file service: transmission and DSG calibration, torque limit adjustment, launch control and restore to original files.',
  },
  '/how-it-works': {
    name: 'How it works',
    title: 'How Our Remote ECU File Service Works | ZEROONEMOD',
    description:
      'Submit your original file, receive a technical review and quotation, pay, and download your modified ECU or TCU file through a secure link.',
  },
  '/b2b-partnerships': {
    name: 'B2B Partnerships',
    title: 'ECU File Service for Workshops & Garages | ZEROONEMOD',
    description:
      'A remote ECU and TCU file service partner for workshops, garages and tuning businesses, with a private account and full job history.',
  },
  '/about': {
    name: 'About',
    title: 'About ZEROONEMOD | Engineering-led ECU & TCU File Service',
    description: 'ZEROONEMOD is an independent, engineering-led remote ECU and TCU file service based in Barcelona, Spain.',
  },
  '/contact': {
    name: 'Contact',
    title: 'Contact ZEROONEMOD | ECU & TCU File Support',
    description: 'Contact ZEROONEMOD about ECU and TCU file services. We reply in English, Spanish, Italian or Albanian.',
  },
  '/submit': {
    name: 'Submit File',
    title: 'Submit Your ECU or TCU File Online | ZEROONEMOD',
    description: 'Upload your original ECU or TCU file with vehicle details for individual review. No account needed.',
  },
  '/privacy-policy': {
    name: 'Privacy Policy',
    title: 'Privacy Policy | ZEROONEMOD',
    description: 'How ZEROONEMOD handles your personal data and files.',
  },
  '/terms': {
    name: 'Terms & Conditions',
    title: 'Terms & Conditions | ZEROONEMOD',
    description: 'The terms that apply when you use the ZEROONEMOD website and remote ECU and TCU file services.',
  },
  '/cookie-policy': {
    name: 'Cookie Policy',
    title: 'Cookie Policy | ZEROONEMOD',
    description: 'How the ZEROONEMOD website uses cookies and browser storage.',
  },
};
