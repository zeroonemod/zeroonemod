import type { LucideProps } from 'lucide-react';

/** TikTok note mark (lucide has no TikTok icon). Takes the same props as a lucide icon. */
export function TikTokIcon(props: LucideProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M9 12a4 4 0 1 0 4 4V3a5 5 0 0 0 5 5" />
    </svg>
  );
}
