import { ArrowLeft } from 'lucide-react';
import { sitePath } from '../config/site';
import { SectionBackdrop } from '../components/SectionBackdrop';

interface NotFoundPageProps {
  onNavigateHome: () => void;
  onNavigateContact: () => void;
}

export function NotFoundPage({
  onNavigateHome,
  onNavigateContact,
}: NotFoundPageProps) {
  return (
    <section className="relative overflow-hidden bg-[#FFBF23] pt-14 pb-20 sm:pt-20 sm:pb-24">
      <SectionBackdrop variant="on-yellow" />
      <div className="relative mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-[24px] bg-[#FFFFFF] p-8 sm:p-12">
          <p className="text-xs font-bold uppercase tracking-wider tabular-nums text-[#20A4E2]">
            404 — Page not found
          </p>

          <h1 className="mt-4 mb-2 text-3xl font-black leading-[1.25] tracking-tight text-[#000000] sm:text-4xl">
            This page isn&apos;t here
          </h1>
          <p className="mb-8 max-w-xl text-base leading-[1.85] text-[#000000] sm:text-[17px]">
            The link may be out of date, or the address may have been mistyped. You can head back to
            the main Mentra Inc page or go straight to our contact form.
          </p>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href={sitePath('/')}
              onClick={(e) => {
                e.preventDefault();
                onNavigateHome();
              }}
              className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-[#20A4E2] px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-[#FFFFFF] transition-colors hover:bg-[#000000]"
            >
              <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Return home</span>
            </a>

            <a
              href={sitePath('/#contact')}
              onClick={(e) => {
                e.preventDefault();
                onNavigateContact();
              }}
              className="inline-flex min-h-[46px] items-center justify-center rounded-full bg-[#FFBF23] px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-[#000000] transition-colors hover:bg-[#000000] hover:text-[#FFFFFF]"
            >
              Book a conversation
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
