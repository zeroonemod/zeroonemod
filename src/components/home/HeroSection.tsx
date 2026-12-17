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
          Every file is individually handled, checksum-verified and quality-checked, with modifications applied directly to your
          file. No account, subscription or credits required. Efficient turnaround times, starting from 30 minutes, with
          post-modification technical guidance when needed
        </p>

        <div className="flex w-full flex-col items-center gap-3 sm:w-auto">
          <ButtonLink to="/submit" size="lg" className="w-full sm:w-auto">
            Submit File
          </ButtonLink>
          <p className="text-xs font-medium uppercase tracking-[0.14em] text-neutral-500">No account needed</p>
        </div>
      </div>
    </section>
  );
}
