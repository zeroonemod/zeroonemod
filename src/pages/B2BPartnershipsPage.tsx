import { Briefcase, FolderOpen, History, Lock, MessageSquare, Send } from 'lucide-react';
import { ContentPage, FeatureCard } from '@/components/content/ContentPage';
import { ButtonLink } from '@/components/ui/Button';

const BENEFITS = [
  {
    icon: Briefcase,
    title: 'Dedicated B2B services',
    description: 'Service terms and handling planned around the volume and workflow of professional businesses.',
  },
  {
    icon: History,
    title: 'Recurring customer relationships',
    description: 'Work for your own customers is tracked against your business, so repeat jobs are easy to follow.',
  },
  {
    icon: MessageSquare,
    title: 'Direct communication',
    description: 'Talk to the engineers handling your files, without a call centre in between.',
  },
  {
    icon: Send,
    title: 'File submission and delivery',
    description: 'Submit files for your customers and receive the finished work through a clear, traceable process.',
  },
  {
    icon: Lock,
    title: 'Private partner accounts',
    description: 'Partner accounts, once approved by ZEROONEMOD, keep your jobs and customer details separate from others.',
  },
  {
    icon: FolderOpen,
    title: 'Job history and file management',
    description: 'A record of every job, its status and the files involved, kept in one place for your own records.',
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
