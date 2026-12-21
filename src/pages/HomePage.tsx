import { ArrowDown, ArrowUpRight } from 'lucide-react';
import {
  AUDIENCE_CARDS,
  PROBLEM_CARDS,
  SITE_CONFIG,
  sitePath,
} from '../config/site';
import { ContactSection } from '../components/ContactSection';
import {
  AudienceFacetMotif,
  ProblemFacetMotif,
  type AudienceIconKey,
} from '../components/GraphicIcons';
import { Reveal } from '../components/Reveal';
import { SectionBackdrop } from '../components/SectionBackdrop';
import {
  AboutSection,
  FaqSection,
  HowWeWorkSection,
  InsightsSection,
  NewsletterSection,
  ServicesSection,
} from '../components/SiteSections';

interface HomePageProps {
  onNavigateSection: (sectionId: string) => void;
  onNavigateRoute?: (path: string) => void;
}

const AUDIENCE_ICON_KEYS: readonly AudienceIconKey[] = [
  'business',
  'students',
  'professionals',
];

export function HomePage({ onNavigateSection, onNavigateRoute }: HomePageProps) {
  return (
    <>
      {/* 1. HERO — Pure white (#FFFFFF) band with full uncropped subject cutout anchored cleanly to the hero baseline */}
      <section
        id="home"
        className="relative overflow-hidden bg-[#FFFFFF] text-[#000000]"
      >
        <div className="mx-auto max-w-6xl px-4 pt-8 pb-12 sm:px-6 sm:pt-10 sm:pb-16 lg:px-8 lg:pt-12 lg:pb-16">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-8">
            {/* Left Column: Headline, Copy & Pill CTAs on pure white */}
            <div className="relative z-10 lg:col-span-6">
              <h1 className="mb-2 text-3xl font-black leading-[1.25] tracking-tight text-[#20A4E2] sm:text-4xl lg:text-[2.6rem] xl:text-[2.9rem]">
                AI that removes a real step from your week
              </h1>

              <p className="mb-8 max-w-2xl text-base leading-[1.75] text-[#000000] sm:text-[18px]">
                You do not need more AI hype. Mentra Inc builds practical AI tools and agents for
                businesses, helps you adopt AI with clear guardrails, and mentors students, recent
                graduates and professionals learning to work with AI — plus one clear, usable AI
                idea every day.
              </p>

              <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateSection('contact');
                  }}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#20A4E2] px-6 py-3 text-xs font-bold uppercase tracking-wider text-[#FFFFFF] transition-colors duration-150 hover:bg-[#000000]"
                >
                  <span>Tell us your workflow</span>
                  <ArrowDown className="h-4 w-4 shrink-0" aria-hidden="true" />
                </a>

                <a
                  href={SITE_CONFIG.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#FFBF23] px-6 py-3 text-xs font-bold uppercase tracking-wider text-[#000000] transition-colors duration-150 hover:bg-[#000000] hover:text-[#FFFFFF]"
                >
                  <span>Follow our daily AI post</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </a>
              </div>

              <p className="mt-6 text-sm font-normal leading-[1.85] text-[#000000]">
                Based in Ottawa <span aria-hidden="true" className="mx-1.5">·</span> Working with clients across Canada
              </p>
            </div>

            {/* Right Column: Flat editorial cutout illustration on pure white */}
            <div className="flex items-center justify-center lg:col-span-6 lg:justify-end">
              <img
                src={sitePath('/assets/aistudio/2-flat-editorial-cutout.png')}
                alt="Two professionals working with an AI assistant on a task checklist"
                width={1274}
                height={924}
                className="block h-auto w-full max-w-[580px] object-contain"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. THE PROBLEM — Full-bleed Amber Yellow (#FFBF23) band, black heading, 3 flat white cards */}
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
                AI is everywhere — a clear use for it is not
              </h2>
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

      {/* 3. WHO IT'S FOR — Full-bleed White (#FFFFFF) band, #20A4E2 heading, thin #20A4E2-outlined white cards */}
      <section
        aria-labelledby="who-its-for-heading"
        className="relative overflow-hidden bg-[#FFFFFF] pt-12 pb-16 sm:pt-14 sm:pb-20"
      >
        <SectionBackdrop variant="on-white-right" />

        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-4xl">
              <h2
                id="who-its-for-heading"
                className="mb-2 text-3xl font-black leading-[1.25] tracking-tight text-[#20A4E2] sm:text-4xl lg:text-[2.6rem]"
              >
                Who it&apos;s for
              </h2>
              <p className="mb-8 text-base leading-[1.8] text-[#000000] sm:text-[17px]">
                One goal, three heroes: a step removed from the week, with AI you can check and trust.
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {AUDIENCE_CARDS.map((card, index) => (
              <Reveal key={card.title} delayMs={index * 60}>
                <article className="flex h-full flex-col rounded-[24px] border border-[#20A4E2] bg-[#FFFFFF] p-7 transition-transform duration-200 hover:-translate-y-0.5 sm:p-8">
                  <AudienceFacetMotif kind={AUDIENCE_ICON_KEYS[index] ?? 'business'} />
                  <h3 className="mt-5 mb-4 text-xl font-bold leading-[1.25] tracking-tight text-[#20A4E2]">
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

      {/* 4. SERVICES */}
      <ServicesSection />

      {/* 5. HOW WE WORK */}
      <HowWeWorkSection />

      {/* 6. DAILY AI INSIGHTS */}
      <InsightsSection />

      {/* NEWSLETTER */}
      <NewsletterSection
        onNavigatePrivacy={onNavigateRoute ? () => onNavigateRoute('/privacy') : undefined}
      />

      {/* 7. ABOUT */}
      <AboutSection />

      {/* 8. FAQ */}
      <FaqSection />

      {/* 9. CONTACT / CTA */}
      <ContactSection />
    </>
  );
}
