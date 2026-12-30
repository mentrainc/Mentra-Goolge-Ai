import { ArrowRight } from 'lucide-react';
import {
  PROBLEM_CARDS,
  WHAT_WE_BUILD_ITEMS,
  sitePath,
} from '../config/site';
import { ContactSection } from '../components/ContactSection';
import { ProblemFacetMotif } from '../components/GraphicIcons';
import { trackDemoClick } from '../lib/analytics';
import { Reveal } from '../components/Reveal';
import { SectionBackdrop } from '../components/SectionBackdrop';
import {
  FaqSection,
  McpPackagesSection,
  QualificationFitSection,
  SecurityPrivacySection,
  SevenDayTimelineSection,
} from '../components/SiteSections';

interface HomePageProps {
  onNavigateSection: (sectionId: string) => void;
  onNavigateRoute?: (path: string) => void;
}

export function HomePage({ onNavigateRoute }: HomePageProps) {
  const goTo = (path: string) => {
    if (onNavigateRoute) {
      onNavigateRoute(path);
    }
  };

  return (
    <>
      {/* 1. HERO — Pure white (#FFFFFF) band, NO PageBanner */}
      <section
        id="home"
        className="relative overflow-hidden bg-[#FFFFFF] text-[#000000]"
      >
        <div className="mx-auto max-w-6xl px-4 pt-8 pb-12 sm:px-6 sm:pt-10 sm:pb-16 lg:px-8 lg:pt-12 lg:pb-16">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-8">
            {/* Left Column: Headline, Subhead, Pill CTAs & Trust Line */}
            <div className="relative z-10 lg:col-span-6">
              <p className="mb-2.5 text-xs font-bold uppercase tracking-wider text-[#0B1F3A]">
                MCP Servers · B2B SaaS APIs
              </p>

              <h1 className="mb-4 text-3xl font-black leading-[1.18] tracking-tight text-[#20A4E2] sm:text-4xl lg:text-[2.55rem] xl:text-[2.85rem]">
                Your product inside Claude, ChatGPT, and Cursor — in 7 days
              </h1>

              <p className="mb-8 max-w-2xl text-base leading-[1.75] text-[#000000] sm:text-[18px]">
                Mentra builds production-ready MCP servers for B2B SaaS APIs — scoped tools, your
                existing auth and permissions, tested in the AI clients your customers use. Fixed
                price, async delivery, no meetings required.
              </p>

              <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                <a
                  href={sitePath('/pilot#intake-form')}
                  onClick={(e) => {
                    e.preventDefault();
                    goTo('/pilot#intake-form');
                  }}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#20A4E2] px-6 py-3 text-xs font-bold uppercase tracking-wider text-[#FFFFFF] transition-colors duration-150 hover:bg-[#000000]"
                >
                  <span>Start intake</span>
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </a>

                <a
                  href={sitePath('/services#packages')}
                  onClick={(e) => {
                    e.preventDefault();
                    goTo('/services#packages');
                  }}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#FFBF23] px-6 py-3 text-xs font-bold uppercase tracking-wider text-[#000000] transition-colors duration-150 hover:bg-[#000000] hover:text-[#FFFFFF]"
                >
                  <span>See packages</span>
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </a>

                <a
                  href={sitePath('/demos')}
                  onClick={(e) => {
                    e.preventDefault();
                    trackDemoClick('home_hero_demo');
                    goTo('/demos');
                  }}
                  className="inline-flex min-h-[48px] items-center justify-center gap-1.5 whitespace-nowrap rounded-full border border-[#20A4E2] bg-[#FFFFFF] px-5 py-3 text-xs font-bold uppercase tracking-wider text-[#0B1F3A] transition-colors duration-150 hover:border-[#000000] hover:bg-[#000000] hover:text-[#FFFFFF]"
                >
                  <span>Try the MCP demo</span>
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </a>
              </div>

              <p className="mt-6 text-sm font-normal leading-[1.85] text-[#000000]">
                Fixed price agreed up front{' '}
                <span aria-hidden="true" className="mx-1.5 text-[#20A4E2]">
                  ·
                </span>{' '}
                Async, written updates{' '}
                <span aria-hidden="true" className="mx-1.5 text-[#20A4E2]">
                  ·
                </span>{' '}
                Your repo, your cloud, your keys
              </p>
            </div>

            {/* Right Column: Flat editorial cutout illustration on pure white */}
            <div className="flex items-center justify-center lg:col-span-6 lg:justify-end">
              <img
                src={sitePath('/assets/aistudio/2-flat-editorial-cutout.png')}
                alt="Two product engineers connecting a B2B SaaS API to an AI assistant through an MCP server"
                width={1274}
                height={924}
                className="block h-auto w-full max-w-[580px] object-contain"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. THE PROBLEM — Full-bleed Amber Yellow (#FFBF23) band */}
      <section
        id="problem"
        aria-labelledby="problem-heading"
        className="relative scroll-mt-24 overflow-hidden bg-[#FFBF23] pt-12 pb-16 sm:pt-14 sm:pb-20"
      >
        <SectionBackdrop variant="on-yellow" />

        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="mb-8 max-w-4xl">
              <h2
                id="problem-heading"
                className="mb-2 text-3xl font-black leading-[1.25] tracking-tight text-[#000000] sm:text-4xl lg:text-[2.6rem]"
              >
                Your customers ask AI to do the work — but your product isn&apos;t there
              </h2>
              <p className="text-base leading-[1.8] text-[#000000] sm:text-[17px]">
                Having a REST or GraphQL API is not enough on its own. Turning an API into safe,
                dependable AI tools takes deliberate tool design, auth wiring, and testing in real
                clients.
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {PROBLEM_CARDS.map((card, index) => (
              <Reveal key={card.title} delayMs={index * 60}>
                <article className="flex h-full flex-col rounded-[24px] bg-[#FFFFFF] p-7 transition-transform duration-200 hover:-translate-y-0.5 sm:p-8">
                  <ProblemFacetMotif kind={card.icon} />
                  <h3 className="mt-5 mb-4 text-xl font-bold leading-[1.25] tracking-tight text-[#000000]">
                    {card.title}
                  </h3>
                  <p className="mb-5 last:mb-0 text-base leading-[1.85] text-[#000000] sm:text-[17px]">
                    {card.description}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 3. WHAT WE BUILD — Full-bleed White (#FFFFFF) band */}
      <section
        id="what-we-build"
        aria-labelledby="what-we-build-heading"
        className="relative scroll-mt-24 overflow-hidden bg-[#FFFFFF] pt-12 pb-16 sm:pt-14 sm:pb-20"
      >
        <SectionBackdrop variant="on-white-left" />

        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="mb-8 max-w-4xl">
              <p className="mb-2 text-xs font-bold uppercase tracking-wider text-[#0B1F3A]">
                Production-ready deliverables
              </p>
              <h2
                id="what-we-build-heading"
                className="mb-2 text-3xl font-black leading-[1.25] tracking-tight text-[#20A4E2] sm:text-4xl lg:text-[2.6rem]"
              >
                What we build for your API
              </h2>
              <p className="text-base leading-[1.8] text-[#000000] sm:text-[17px]">
                An MCP server engineered for real customer usage — clean schemas, least-privilege
                auth, confirmation gates, structured errors, client testing, and full handover in
                your own repo.
              </p>
            </div>
          </Reveal>

          <ol className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {WHAT_WE_BUILD_ITEMS.map((item, index) => (
              <Reveal key={item.number} delayMs={index * 45}>
                <li className="flex h-full flex-col rounded-[24px] border border-[#20A4E2] bg-[#FFFFFF] p-7 transition-transform duration-200 hover:-translate-y-0.5">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#20A4E2] font-display text-sm font-black tabular-nums text-[#FFFFFF]">
                    {item.number}
                  </span>
                  <h3 className="mt-4 mb-3 text-lg font-bold leading-[1.3] tracking-tight text-[#000000]">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-[1.75] text-[#000000] sm:text-[15px]">
                    {item.description}
                  </p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* 4. HOW IT WORKS ASYNC IN 7 DAYS — Full-bleed Light Blue (#EAF4FD) band */}
      <SevenDayTimelineSection bgVariant="tint" />

      {/* 5. PACKAGES PREVIEW (STARTER / STANDARD / CARE) — Full-bleed White (#FFFFFF) band */}
      <McpPackagesSection mode="preview" bgVariant="white" onNavigateRoute={onNavigateRoute} />

      {/* 6. SECURITY & PRIVACY STRIP — Deep Navy (#0B1F3A) band */}
      <SecurityPrivacySection />

      {/* 7. QUALIFICATION — Good fit / Not a fit */}
      <QualificationFitSection
        ctaLabel="Start intake"
        ctaHref="/pilot#intake-form"
        onCtaClick={() => goTo('/pilot#intake-form')}
      />

      {/* 8. MCP FAQ — Full-bleed Amber Yellow (#FFBF23) band */}
      <FaqSection />

      {/* 9. FINAL INTAKE CTA / FORM — Full-bleed White (#FFFFFF) band */}
      <ContactSection />
    </>
  );
}
