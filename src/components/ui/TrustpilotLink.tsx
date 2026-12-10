import { Star } from 'lucide-react';

const REVIEW_URL = 'https://www.trustpilot.com/review/zeroonemod.com';

/** Link to the public Trustpilot page, where customers leave a review. The star uses Trustpilot's green. */
export function TrustpilotLink({ label, className = '' }: { label: string; className?: string }) {
  return (
    <a href={REVIEW_URL} target="_blank" rel="noopener noreferrer" className={`items-center gap-2 transition-colors duration-200 hover:text-white ${className}`}>
      <Star className="h-4 w-4 shrink-0 fill-[#00B67A] text-[#00B67A]" aria-hidden="true" />
      {label}
    </a>
  );
}
