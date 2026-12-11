import { Link, useLocation } from 'react-router-dom';
import { ContentPage, NoticeCard, SubmitCta } from '@/components/content/ContentPage';
import { SERVICE_PAGES, servicePagePath } from '@/lib/servicePages';
import { NotFoundPage } from '@/pages/NotFoundPage';

const HEADING = 'text-2xl font-bold leading-[1.2] text-white';
const TEXT = 'text-base leading-[1.6] text-neutral-400';

export function ServicePage() {
  const { pathname } = useLocation();
  const page = SERVICE_PAGES.find((item) => servicePagePath(item) === pathname.replace(/\/+$/, ''));
  if (!page) return <NotFoundPage />;
  const intro = (
    <>
      {page.intro.map((paragraph) => (
        <span key={paragraph} className="mb-3 block last:mb-0">
          {paragraph}
        </span>
      ))}
    </>
  );

  return (
    <ContentPage label={`${page.unit} file services`} title={page.heading} intro={intro} description={page.description}>
      <div className="flex max-w-3xl flex-col gap-10">
        <section className="flex flex-col gap-4">
          <h2 className={HEADING}>What this service covers</h2>
          {page.covers.map((paragraph) => (
            <p key={paragraph} className={TEXT}>
              {paragraph}
            </p>
          ))}
        </section>

        <section className="flex flex-col gap-4">
          <h2 className={HEADING}>What to send us</h2>
          {page.send.map((paragraph) => (
            <p key={paragraph} className={TEXT}>
              {paragraph}
            </p>
          ))}
          <p className={TEXT}>
            See{' '}
            <Link to="/#how-it-works" className="text-white underline underline-offset-4">
              how it works
            </Link>
            .
          </p>
        </section>

        <section className="flex flex-col gap-4">
          <h2 className={HEADING}>Common questions</h2>
          {page.faq.map((item) => (
            <div key={item.question} className="flex flex-col gap-2">
              <h3 className="text-base font-semibold text-white">{item.question}</h3>
              <p className={TEXT}>{item.answer}</p>
            </div>
          ))}
        </section>
      </div>

      <NoticeCard title={page.emissions ? 'Compatibility & Compliance Notice' : 'Compatibility Notice'}>
        {page.emissions && <span className="mb-2 block">Emissions-related modifications are for motorsport and off-road use only, where legally permitted.</span>}
        <span className="block">Service availability depends on vehicle and {page.unit} compatibility, confirmed after file review.</span>
      </NoticeCard>

      <nav aria-label={`Other ${page.unit} services`} className="flex flex-col gap-4">
        <h2 className={HEADING}>Other {page.unit} services</h2>
        <ul className="flex flex-wrap gap-3">
          {SERVICE_PAGES.filter((item) => item.unit === page.unit && item !== page).map((item) => (
            <li key={item.slug}>
              <Link
                to={servicePagePath(item)}
                className="block rounded-lg border border-white/10 px-4 py-2 text-sm text-neutral-300 transition-colors duration-200 hover:border-brand-500/50 hover:text-white"
              >
                {item.heading}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <SubmitCta />
    </ContentPage>
  );
}
