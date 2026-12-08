import { Clock, Mail } from 'lucide-react';
import { ContentPage } from '@/components/content/ContentPage';
import { ContactForm } from '@/components/forms/ContactForm';
import { Card } from '@/components/ui/Card';
import { FaqSection } from '@/components/home/FaqSection';
import { SITE_CONFIG } from '@/lib/siteConfig';
import { useSocialLinks, whatsappLink } from '@/lib/socialLinks';
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon';

export function ContactPage() {
  const { whatsapp } = useSocialLinks();
  const whatsappUrl = whatsappLink(whatsapp);

  return (
    <ContentPage
      label="Contact"
      title="Get in touch"
      intro="Have a question about our services, your vehicle or an existing job? We're here to help. Send us a message and we'll get back to you by email"
      description="Contact ZEROONEMOD about ECU and TCU file services, your vehicle or an existing job."
    >
      <div className="grid gap-10 lg:grid-cols-[1fr_1.5fr]">
        <aside className="flex flex-col gap-5">
          <Card className="flex flex-col gap-5">
            <div className="flex items-start gap-4">
              <Mail className="mt-0.5 h-5 w-5 shrink-0 text-neutral-300" aria-hidden="true" />
              <div className="flex flex-col gap-1">
                <p className="text-sm font-semibold text-white">Email</p>
                <a
                  href={`mailto:${SITE_CONFIG.businessEmail}`}
                  className="break-all text-sm text-neutral-400 underline-offset-4 transition-colors duration-200 hover:text-white hover:underline"
                >
                  {SITE_CONFIG.businessEmail}
                </a>
              </div>
            </div>
            {whatsappUrl && (
              <div className="flex items-start gap-4">
                <WhatsAppIcon className="mt-0.5 h-5 w-5 shrink-0 text-neutral-300" aria-hidden="true" />
                <div className="flex flex-col gap-1">
                  <p className="text-sm font-semibold text-white">WhatsApp</p>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-neutral-400 underline-offset-4 transition-colors duration-200 hover:text-white hover:underline"
                  >
                    {whatsapp}
                  </a>
                </div>
              </div>
            )}
            <div className="flex items-start gap-4">
              <Clock className="mt-0.5 h-5 w-5 shrink-0 text-neutral-300" aria-hidden="true" />
              <div className="flex flex-col gap-1">
                <p className="text-sm font-semibold text-white">Response time</p>
                <p className="text-sm leading-[1.5] text-neutral-400">
                  We respond to enquiries during business hours
                </p>
              </div>
            </div>
          </Card>
          <p className="text-sm leading-[1.5] text-neutral-400">
            For a file quotation, use Submit File so we receive your vehicle and control unit details.
          </p>
        </aside>
        <ContactForm />
      </div>

      <FaqSection />
    </ContentPage>
  );
}
