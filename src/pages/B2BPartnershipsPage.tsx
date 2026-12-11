import { Briefcase, CreditCard, FolderOpen } from 'lucide-react';
import { ContentPage, FeatureCard } from '@/components/content/ContentPage';
import { ButtonLink } from '@/components/ui/Button';

const BENEFITS = [
  {
    icon: Briefcase,
    title: 'Your file service partner',
    description: 'Have ZEROONEMOD as your contact for ECU and TCU file work. Send us the jobs your workshop needs and receive individual quotations for each request',
  },
  {
    icon: FolderOpen,
    title: 'Manage your jobs in one place',
    description: 'Your partner account keeps your submissions and completed files organised. You can access previous jobs whenever you need to refer back to them',
  },
  {
    icon: CreditCard,
    title: 'More flexible payment options',
    description: 'Alongside online payments, B2B partners can arrange payment by bank transfer. We can discuss payment arrangements based on the needs and frequency of your business',
  },
];

export function B2BPartnershipsPage() {
  return (
    <ContentPage
      label="Partnerships & Accounts"
      title="B2B Partnerships"
      intro={
        <>
          ZEROONEMOD works with workshops, automotive professionals and tuning businesses that need ECU and TCU file services for their customers.
          <span className="mt-4 block">
            Our B2B partnerships are designed for businesses that want a regular file service provider, with a simpler way to manage jobs and more flexible payment arrangements
          </span>
        </>
      }
      description="B2B partnerships with ZEROONEMOD for workshops, garages, tuning businesses and automotive professionals."
      action={
        <ButtonLink to="/login?tab=create" size="lg" className="min-w-[14rem]">
          Create account
        </ButtonLink>
      }
    >
      <div className="grid gap-5 md:grid-cols-3">
        {BENEFITS.map((benefit) => (
          <FeatureCard key={benefit.title} icon={benefit.icon} title={benefit.title} description={benefit.description} />
        ))}
      </div>
    </ContentPage>
  );
}
