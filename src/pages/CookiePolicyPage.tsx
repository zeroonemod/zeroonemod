import { LegalDocument, LegalParagraphs } from '@/components/content/LegalDocument';
import { SITE_CONFIG } from '@/lib/siteConfig';
import { openCookieSettings } from '@/components/layout/CookieBanner';

export function CookiePolicyPage() {
  return (
    <LegalDocument
      title="Cookie Policy"
      description="How ZEROONEMOD uses cookies and similar storage, in line with the EU ePrivacy rules and Spanish law (LSSI-CE)."
      updated="11 December 2026"
      sections={[
        {
          heading: '1. What cookies are',
          body: (
            <LegalParagraphs>
              <p>
                Cookies and similar technologies are small pieces of data stored on your device when you visit a
                website. They help a site work correctly, remember settings and, where permitted, measure use.
              </p>
            </LegalParagraphs>
          ),
        },
        {
          heading: '2. Cookies we use',
          body: (
            <LegalParagraphs>
              <p>
                Storage that is strictly necessary for the website to work keeps a signed-in session, remembers your place
                in a form and records your cookie choice. This storage does not track you across other websites and does
                not require your consent under the ePrivacy rules.
              </p>
            </LegalParagraphs>
          ),
        },
        {
          heading: '3. Analytics (only with your consent)',
          body: (
            <LegalParagraphs>
              <p>
                If you press &quot;Accept&quot;, we use Google Analytics 4, a service of Google Ireland Limited, to count visits
                and understand which public pages are useful. It sets the cookies &quot;_ga&quot; and &quot;_ga_&lt;ID&gt;&quot;, which can
                last up to two years. It records pages viewed, approximate location, device and browser type, how you
                reached the site and whether a form was sent. It is not loaded in the account area, and we do not send it
                your files or what you type in forms. Google may process this data outside the EU under the safeguards in
                its data processing terms.
              </p>
              <p>
                If you press &quot;Necessary only&quot;, Google Analytics is not loaded. You can change or withdraw your choice
                at any time. We do not use advertising or marketing cookies.
              </p>
            </LegalParagraphs>
          ),
        },
        {
          heading: '4. Managing cookies',
          body: (
            <LegalParagraphs>
              <p>
                You can delete or block cookies in your browser settings. Blocking strictly necessary storage may stop
                parts of the website, such as the signed-in area, from working.
              </p>
              <p>
                <button
                  type="button"
                  onClick={openCookieSettings}
                  className="text-white underline underline-offset-4 hover:text-neutral-300"
                >
                  Change your cookie settings
                </button>
              </p>
            </LegalParagraphs>
          ),
        },
        {
          heading: '5. Contact',
          body: (
            <LegalParagraphs>
              <p>
                For questions about this policy, email {SITE_CONFIG.businessEmail}. For more on how we handle personal
                data, see our Privacy Policy.
              </p>
            </LegalParagraphs>
          ),
        },
      ]}
    />
  );
}
