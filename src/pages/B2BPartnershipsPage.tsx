import { Briefcase, FolderOpen, History, Lock, MessageSquare, Send } from 'lucide-react';
import { ContentPage, FeatureCard } from '@/components/content/ContentPage';
import { ButtonLink } from '@/components/ui/Button';

const BENEFITS = [
  {
    icon: Briefcase,
    title: 'A service built around your business',
    description: 'A working relationship designed around the needs of automotive professionals, with individual file handling, clear processes and attention to every submission',
  },
  {
    icon: History,
    title: 'A reliable long-term partner',
    description: 'Build an ongoing working relationship with a service that understands your requirements and provides consistent support as your business grows',
  },
  {
    icon: MessageSquare,
    title: 'Direct communication',
    description: 'Communicate directly with the engineers handling your files. Clear answers, practical communication and no unnecessary intermediaries',
  },
  {
    icon: Send,
    title: 'Straightforward file handling',
    description: 'Submit original files, follow the progress of your jobs and receive completed files through a simple, organised process',
  },
  {
    icon: Lock,
    title: 'Your own private partner account',
    description: 'Approved partners receive a dedicated account where their submissions, customer details and completed jobs remain organised and accessible',
  },
  {
    icon: FolderOpen,
    title: 'Complete job history',
    description: 'Keep track of previous submissions, job statuses and associated files, giving you a clear record of the work handled through ZEROONEMOD',
  },
];

export function B2BPartnershipsPage() {
  return (
    <ContentPage
      label="Partnerships & Accounts"
      title="B2B Partnerships"
      intro="ZEROONEMOD works with workshops, garages, tuning businesses and automotive professionals who need reliable remote file services for their own customers."
      description="B2B partnerships with ZEROONEMOD for workshops, garages, tuning businesses and automotive professionals."
      action={
        <ButtonLink to="/login?tab=create" size="lg" className="min-w-[14rem]">
          Create account
        </ButtonLink>
      }
    >
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {BENEFITS.map((benefit) => (
          <FeatureCard key={benefit.title} icon={benefit.icon} title={benefit.title} description={benefit.description} />
        ))}
      </div>
    </ContentPage>
  );
}
