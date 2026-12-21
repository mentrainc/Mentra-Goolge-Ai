import { ArrowRight, ArrowUpRight, Info } from 'lucide-react';
import { PAGE_BANNERS } from '../config/banners';
import { SITE_CONFIG, sitePath } from '../config/site';
import { DEMO_DISCLAIMER_FULL, DEMO_LIST } from '../data/demosContent';
import { DemoArtwork } from '../components/DemoGraphics';
import { PageBanner } from '../components/PageBanner';
import { SectionBackdrop } from '../components/SectionBackdrop';

interface DemosPageProps {
  onNavigateHome: () => void;
  onNavigateDemo: (routePath: string) => void;
  onNavigatePilot: () => void;
  onNavigatePackages: () => void;
}

export function DemosPage({
  onNavigateHome,
  onNavigateDemo,
  onNavigatePilot,
  onNavigatePackages,
}: DemosPageProps) {
  return (
    <>
      <PageBanner
        banner={PAGE_BANNERS.demos}
        breadcrumbs={[
          { label: 'Home', href: sitePath('/'), onClick: onNavigateHome },
          { label: 'Demos' },
        ]}
        eyebrow="Industry workflow demos · Sample data only"
        title="Demos"
        subtitle="See practical AI at work — four industry workflow demos."
      />

      {/* 1. INTRO & DISCLAIMER — Pure white (#FFFFFF) band */}
      <section className="relative overflow-hidden bg-[#FFFFFF] pt-8 pb-10 sm:pt-10 sm:pb-12">
        <SectionBackdrop variant="on-white-right" />
        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl">
            <p className="mb-6 text-base font-normal leading-[1.85] text-[#000000] sm:text-[18px]">
              Good AI workflows do not replace your judgment — they remove one repetitive step from
              your week. Explore four focused demos for cafés, tire shops, dental clinics, and
              property managers: walk through the problem, the working agreement, human approval
              guardrails, and what to measure in a pilot, or try each deployed demo directly.
            </p>

            {/* Prominent sample-data & human-review disclaimer */}
            <div
              role="note"
              aria-label="Demo privacy and human review notice"
              className="rounded-2xl bg-[#FFBF23] px-5 py-4 sm:px-6 sm:py-5"
            >
              <div className="flex items-start gap-3">
                <Info className="mt-1 h-5 w-5 shrink-0 text-[#000000]" aria-hidden="true" />
                <p className="text-sm font-bold leading-[1.7] text-[#000000] sm:text-base">
                  {DEMO_DISCLAIMER_FULL}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. FOUR DEMO CARDS — Full-bleed Amber Yellow (#FFBF23) band */}
      <section
        aria-labelledby="demos-index-heading"
        className="relative overflow-hidden bg-[#FFBF23] pt-12 pb-16 sm:pt-14 sm:pb-20"
      >
        <SectionBackdrop variant="on-yellow" />
        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 max-w-3xl">
            <h2
              id="demos-index-heading"
              className="mb-2 text-2xl font-black leading-[1.25] tracking-tight text-[#000000] sm:text-3xl"
            >
              Choose a workflow demo
            </h2>
            <p className="text-base leading-[1.85] text-[#000000] sm:text-[17px]">
              Each walkthrough focuses on one real everyday step, with a direct link to try the
              deployed demo in under a minute.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {DEMO_LIST.map((demo) => (
              <article
                key={demo.slug}
                className="flex h-full flex-col justify-between rounded-[24px] bg-[#FFFFFF] p-6 transition-transform duration-200 hover:-translate-y-0.5 sm:p-7"
              >
                <div>
                  <a
                    href={sitePath(demo.routePath)}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigateDemo(demo.routePath);
                    }}
                    tabIndex={-1}
                    aria-hidden="true"
                    className="mb-5 block overflow-hidden rounded-2xl"
                  >
                    <DemoArtwork slug={demo.slug} />
                  </a>

                  <p className="mb-1.5 text-xs font-bold uppercase tracking-wider text-[#20A4E2]">
                    {demo.nicheLabel} · Demo {demo.order} of {DEMO_LIST.length}
                  </p>

                  <h3 className="mb-3 text-xl font-bold leading-[1.25] tracking-tight text-[#000000]">
                    <a
                      href={sitePath(demo.routePath)}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigateDemo(demo.routePath);
                      }}
                      className="transition-colors hover:text-[#20A4E2] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#000000]"
                    >
                      {demo.name}
                    </a>
                  </h3>

                  <p className="mb-3 text-base leading-[1.75] text-[#000000]">
                    <strong className="font-bold">The problem:</strong> {demo.indexProblem}
                  </p>

                  <p className="text-sm leading-[1.7] text-[#000000]">
                    <strong className="font-bold text-[#20A4E2]">What to measure:</strong>{' '}
                    {demo.indexOutcome}
                  </p>
                </div>

                <div className="mt-6 flex flex-col gap-3 border-t border-[#EAF4FD] pt-4 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
                  <a
                    href={sitePath(demo.routePath)}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigateDemo(demo.routePath);
                    }}
                    aria-label={`${demo.name} — open the step-by-step demo`}
                    className="group inline-flex min-h-[44px] items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#20A4E2] underline-offset-4 transition-colors hover:text-[#000000] hover:underline decoration-[#20A4E2] decoration-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#000000]"
                  >
                    <span>Open the step-by-step demo</span>
                    <ArrowRight
                      className="h-4 w-4 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </a>

                  <a
                    href={demo.deployedUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Try the deployed ${demo.name} demo (opens in a new tab)`}
                    className="inline-flex min-h-[44px] items-center justify-center gap-1.5 whitespace-nowrap rounded-full bg-[#20A4E2] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[#FFFFFF] transition-colors duration-150 hover:bg-[#000000] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#000000]"
                  >
                    <span>Try the deployed demo</span>
                    <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. BOTTOM CTA — Light Blue Tint (#EAF4FD) band */}
      <section
        aria-labelledby="demos-cta-heading"
        className="relative overflow-hidden bg-[#EAF4FD] pt-12 pb-16 sm:pt-14 sm:pb-20"
      >
        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h2
              id="demos-cta-heading"
              className="mb-2 text-3xl font-black leading-[1.25] tracking-tight text-[#20A4E2] sm:text-4xl"
            >
              Building a B2B SaaS API? Ship an MCP server in 7 days.
            </h2>
            <p className="mb-8 text-base font-normal leading-[1.85] text-[#000000] sm:text-[17px]">
              These workflow demos are secondary examples of human-approved AI tools. Mentra&apos;s
              core focus is building production-ready MCP servers for B2B SaaS APIs — tested in
              Claude, ChatGPT, and Cursor, at a fixed price agreed up front.
            </p>

            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <a
                href={sitePath('/pilot')}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigatePilot();
                }}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#20A4E2] px-7 py-3 text-xs font-bold uppercase tracking-wider text-[#FFFFFF] transition-colors duration-150 hover:bg-[#000000]"
              >
                <span>Start MCP intake</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>

              <a
                href={sitePath('/services#packages')}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigatePackages();
                }}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#FFBF23] px-7 py-3 text-xs font-bold uppercase tracking-wider text-[#000000] transition-colors duration-150 hover:bg-[#000000] hover:text-[#FFFFFF]"
              >
                <span>See MCP packages</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>
            </div>

            <p className="mt-6 text-base leading-[1.85] text-[#000000]">
              Have a SaaS API you want inside Claude, ChatGPT, or Cursor? Email us directly at{' '}
              <a
                href={`mailto:${SITE_CONFIG.contactEmail}`}
                className="font-bold text-[#20A4E2] underline decoration-2 underline-offset-4 transition-colors hover:text-[#000000] hover:decoration-[#000000]"
              >
                {SITE_CONFIG.contactEmail}
              </a>
              .
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
