import { ArrowRight, Check } from 'lucide-react';
import {
  BID_DESK_STAGES,
  PILOT_PREVIEW_HIGHLIGHTS,
  PROBLEM_CARDS,
  sitePath,
} from '../config/site';
import { ContactSection } from '../components/ContactSection';
import { ProblemFacetMotif } from '../components/GraphicIcons';
import { Reveal } from '../components/Reveal';
import { SectionBackdrop } from '../components/SectionBackdrop';
import {
  FaqSection,
  PrivacyConfidentialitySection,
  QualificationFitSection,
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
      {/* 1. HERO — Pure white (#FFFFFF) band, no PageBanner, bid-desk positioning */}
      <section
        id="home"
        className="relative overflow-hidden bg-[#FFFFFF] text-[#000000]"
      >
        <div className="mx-auto max-w-6xl px-4 pt-8 pb-12 sm:px-6 sm:pt-10 sm:pb-16 lg:px-8 lg:pt-12 lg:pb-16">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-8">
            {/* Left Column: Headline, Subhead & Pill CTAs */}
            <div className="relative z-10 lg:col-span-6">
              <p className="mb-2.5 text-xs font-bold uppercase tracking-wider text-[#0B1F3A]">
                Private AI Bid Desk · Ottawa Government RFP Teams
              </p>

              <h1 className="mb-4 text-3xl font-black leading-[1.2] tracking-tight text-[#20A4E2] sm:text-4xl lg:text-[2.6rem] xl:text-[2.9rem]">
                Win back senior hours from every RFP response
              </h1>

              <p className="mb-8 max-w-2xl text-base leading-[1.75] text-[#000000] sm:text-[18px]">
                A private AI bid desk for Ottawa professional-services firms bidding on federal,
                provincial, and municipal RFPs — handling RFP intake, compliance matrices,
                amendment tracking, your past-performance library, and first drafts from your own
                materials, while your seniors keep judgment, pricing, and final approval.
              </p>

              <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                <a
                  href={sitePath('/pilot')}
                  onClick={(e) => {
                    e.preventDefault();
                    goTo('/pilot');
                  }}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#20A4E2] px-6 py-3 text-xs font-bold uppercase tracking-wider text-[#FFFFFF] transition-colors duration-150 hover:bg-[#000000]"
                >
                  <span>See if your firm qualifies</span>
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </a>

                <a
                  href={sitePath('/services')}
                  onClick={(e) => {
                    e.preventDefault();
                    goTo('/services');
                  }}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#FFBF23] px-6 py-3 text-xs font-bold uppercase tracking-wider text-[#000000] transition-colors duration-150 hover:bg-[#000000] hover:text-[#FFFFFF]"
                >
                  <span>How the bid desk works</span>
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </a>
              </div>

              <p className="mt-6 text-sm font-normal leading-[1.85] text-[#000000]">
                Based in Ottawa <span aria-hidden="true" className="mx-1.5">·</span> Serving
                consulting, IT, engineering &amp; advisory firms bidding on government work
              </p>
            </div>

            {/* Right Column: Flat editorial cutout illustration on pure white */}
            <div className="flex items-center justify-center lg:col-span-6 lg:justify-end">
              <img
                src={sitePath('/assets/aistudio/2-flat-editorial-cutout.png')}
                alt="Two senior professionals reviewing an RFP compliance checklist with a private AI bid assistant"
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
                Senior hours are disappearing into RFP admin
              </h2>
              <p className="text-base leading-[1.8] text-[#000000] sm:text-[17px]">
                Your most experienced principals and delivery leads should spend bid weeks on
                solution design, pricing, and review — not shredding solicitation PDFs and hunting
                through old folders.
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

      {/* 3. HOW THE PRIVATE BID DESK WORKS — Full-bleed White (#FFFFFF) band */}
      <section
        id="services"
        aria-labelledby="bid-desk-heading"
        className="relative scroll-mt-24 overflow-hidden bg-[#FFFFFF] pt-12 pb-16 sm:pt-14 sm:pb-20"
      >
        <div id="how-we-work" className="scroll-mt-24" aria-hidden="true" />
        <SectionBackdrop variant="on-white-left" />

        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="mb-8 max-w-4xl">
              <h2
                id="bid-desk-heading"
                className="mb-2 text-3xl font-black leading-[1.25] tracking-tight text-[#20A4E2] sm:text-4xl lg:text-[2.6rem]"
              >
                How the private bid desk works
              </h2>
              <p className="text-base leading-[1.8] text-[#000000] sm:text-[17px]">
                Five clear stages from solicitation intake to senior sign-off — grounded strictly
                in your firm&apos;s own materials, with nothing submitted automatically.
              </p>
            </div>
          </Reveal>

          <ol className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-5">
            {BID_DESK_STAGES.map((stage, index) => (
              <Reveal key={stage.number} delayMs={index * 45}>
                <li className="flex h-full flex-col rounded-[24px] border border-[#20A4E2] bg-[#FFFFFF] p-6 transition-transform duration-200 hover:-translate-y-0.5">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#20A4E2] font-display text-sm font-black tabular-nums text-[#FFFFFF]">
                    {stage.number}
                  </span>
                  <h3 className="mt-4 mb-3 text-lg font-bold leading-[1.3] tracking-tight text-[#000000]">
                    {stage.title}
                  </h3>
                  <p className="text-sm leading-[1.75] text-[#000000] sm:text-[15px]">
                    {stage.description}
                  </p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* 4. PILOT PREVIEW — Full-bleed Light Blue (#EAF4FD) band */}
      <section
        id="pilot-preview"
        aria-labelledby="pilot-preview-heading"
        className="relative scroll-mt-24 overflow-hidden bg-[#EAF4FD] pt-12 pb-16 sm:pt-14 sm:pb-20"
      >
        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="rounded-[24px] border border-[#20A4E2] bg-[#FFFFFF] p-7 sm:p-10 lg:p-12">
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-6">
                  <p className="mb-2 text-xs font-bold uppercase tracking-wider text-[#20A4E2]">
                    4-week fixed-price pilot
                  </p>
                  <h2
                    id="pilot-preview-heading"
                    className="mb-3 text-3xl font-black leading-[1.25] tracking-tight text-[#000000] sm:text-4xl"
                  >
                    Start with the Private Bid Desk Pilot
                  </h2>
                  <p className="mb-6 text-base leading-[1.85] text-[#000000] sm:text-[17px]">
                    A 4-week pilot at a fixed price agreed before we start — configured around your
                    firm&apos;s own RFP workflow and past bid documents, with a closing readout
                    measuring senior hours and cycle time against your starting baseline.
                  </p>
                  <a
                    href={sitePath('/pilot')}
                    onClick={(e) => {
                      e.preventDefault();
                      goTo('/pilot');
                    }}
                    className="inline-flex min-h-[48px] items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#20A4E2] px-7 py-3 text-xs font-bold uppercase tracking-wider text-[#FFFFFF] transition-colors duration-150 hover:bg-[#000000]"
                  >
                    <span>Explore the Private Bid Desk Pilot</span>
                    <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </a>
                </div>

                <div className="lg:col-span-6">
                  <div className="rounded-2xl bg-[#FFBF23] p-6 sm:p-7">
                    <h3 className="mb-4 text-lg font-black leading-[1.3] text-[#000000]">
                      What the pilot delivers
                    </h3>
                    <ul className="space-y-3 text-sm font-bold leading-[1.7] text-[#000000] sm:text-base">
                      {PILOT_PREVIEW_HIGHLIGHTS.map((item) => (
                        <li key={item} className="flex items-start gap-3">
                          <span
                            className="mt-1 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#000000] text-[#FFFFFF]"
                            aria-hidden="true"
                          >
                            <Check className="h-3.5 w-3.5" />
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 5. PRIVACY & CONFIDENTIALITY STRIP — Deep Navy (#0B1F3A) band */}
      <PrivacyConfidentialitySection />

      {/* 6. QUALIFICATION — Who it is for / Not for */}
      <QualificationFitSection
        ctaLabel="See if your firm qualifies"
        ctaHref="/pilot#qualify"
        onCtaClick={() => goTo('/pilot#qualify')}
      />

      {/* 7. NICHE FAQ — Full-bleed Amber Yellow (#FFBF23) band */}
      <FaqSection />

      {/* 8. FINAL QUALIFICATION / CONTACT CTA — Full-bleed White (#FFFFFF) band */}
      <ContactSection />
    </>
  );
}
