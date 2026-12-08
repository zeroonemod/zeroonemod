import { Globe } from 'lucide-react';
import { ButtonLink } from '@/components/ui/Button';

export function HeroSection() {
  return (
    <section className="relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-16 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-brand-500/[0.07] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent"
      />
      <div className="relative mx-auto flex max-w-4xl flex-col items-center gap-8 px-5 pb-16 pt-20 text-center sm:px-8 sm:pb-20 sm:pt-28">
        <h1 className="text-4xl font-bold leading-[1.2] tracking-tight text-white sm:text-5xl lg:text-6xl">
          Engineering-led ECU &amp; TCU File Services
        </h1>

        <p className="max-w-2xl text-base leading-[1.5] text-neutral-400 sm:text-lg">
          Every file receives individual attention, careful processing and a quality-focused approach. Efficient turnaround
          times, starting from 45 minutes
        </p>

        <p className="-mb-2 max-w-xs text-sm leading-relaxed text-neutral-300 [text-wrap:balance] sm:max-w-none">
          <Globe className="mr-1.5 inline h-4 w-4 -translate-y-px align-middle text-brand-500" aria-hidden="true" />
          We reply in English, Spanish, Italian or Albanian.
        </p>

        <ButtonLink to="/submit" size="lg" className="w-full sm:w-auto">
          Submit File / No Account Needed
        </ButtonLink>
      </div>
    </section>
  );
}
