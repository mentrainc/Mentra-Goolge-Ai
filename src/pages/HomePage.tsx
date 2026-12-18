import { ArrowDown, ArrowUpRight, ChevronRight } from 'lucide-react';
import {
  AUDIENCE_CARDS,
  DAILY_INSIGHT_POSTS,
  PROBLEM_CARDS,
  PROCESS_STEPS,
  SERVICE_ITEMS,
  SITE_CONFIG,
  sitePath,
} from '../config/site';
import { AboutIllustration } from '../components/AboutIllustration';
import { ContactSection } from '../components/ContactSection';
import { FaqAccordion } from '../components/FaqAccordion';
import {
  AudienceFacetMotif,
  ProblemFacetMotif,
  ProcessFacetMotif,
  ServiceFacetMotif,
  type AudienceIconKey,
} from '../components/GraphicIcons';
import { NewsletterSignup } from '../components/NewsletterSignup';
import { Reveal } from '../components/Reveal';
import { SectionBackdrop } from '../components/SectionBackdrop';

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
        className="relative overflow-hidden bg-[#FFBF23] pt-12 pb-16 sm:pt-14 sm:pb-20"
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

      {/* 4. SERVICES — Full-bleed Amber Yellow (#FFBF23) band, black heading, flat white rounded-24px cards */}
      <section
        id="services"
        aria-labelledby="services-heading"
        className="relative overflow-hidden bg-[#FFBF23] pt-12 pb-16 sm:pt-14 sm:pb-20"
      >
        <SectionBackdrop variant="on-yellow" />

        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-4xl">
              <h2
                id="services-heading"
                className="mb-2 text-3xl font-black leading-[1.25] tracking-tight text-[#000000] sm:text-4xl lg:text-[2.6rem]"
              >
                Services
              </h2>
              <p className="mb-8 text-base leading-[1.8] text-[#000000] sm:text-[17px]">
                We understand the hype because we build through it. Four ways Mentra guides you:
                build the tool, adopt it safely, keep it reliable, learn to use it.
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {SERVICE_ITEMS.map((service, index) => (
              <Reveal key={service.title} delayMs={index * 50}>
                <article className="flex h-full flex-col rounded-[24px] bg-[#FFFFFF] p-7 transition-transform duration-200 hover:-translate-y-0.5 sm:p-8">
                  <ServiceFacetMotif icon={service.icon} />
                  <h3 className="mt-5 mb-4 text-xl font-bold leading-[1.25] tracking-tight text-[#000000]">
                    {service.title}
                  </h3>
                  <p className="mb-5 last:mb-0 text-base leading-[1.85] text-[#000000] sm:text-[17px]">
                    {service.description}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. HOW WE WORK — Full-bleed White (#FFFFFF) band, #20A4E2 heading, connected 3-step plan */}
      <section
        id="how-we-work"
        aria-labelledby="how-we-work-heading"
        className="relative overflow-hidden bg-[#FFFFFF] pt-12 pb-16 sm:pt-14 sm:pb-20"
      >
        <SectionBackdrop variant="on-white-left" />

        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-4xl">
              <h2
                id="how-we-work-heading"
                className="mb-2 text-3xl font-black leading-[1.25] tracking-tight text-[#20A4E2] sm:text-4xl lg:text-[2.6rem]"
              >
                How we work
              </h2>
              <p className="mb-8 text-base leading-[1.8] text-[#000000] sm:text-[17px]">
                A simple plan, with people in control at every step.
              </p>
            </div>
          </Reveal>

          <div className="relative">
            {/* Flat solid brand-blue desktop connector line */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-[16%] right-[16%] top-[49px] hidden h-0.5 bg-[#20A4E2] md:block"
            />

            {/* Flat solid brand-blue mobile connector line (aligned to step badge center) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-10 left-[49px] top-10 w-0.5 bg-[#20A4E2] md:hidden"
            />

            <ol className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {PROCESS_STEPS.map((step, index) => (
                <Reveal key={step.number} delayMs={index * 60}>
                  <li className="relative flex h-full flex-col rounded-[24px] border border-[#20A4E2] bg-[#FFFFFF] p-7 transition-transform duration-200 hover:-translate-y-0.5">
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <span className="relative z-10 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#20A4E2] font-display text-lg font-bold tabular-nums text-[#FFFFFF]">
                          {step.number}
                        </span>
                        <ProcessFacetMotif stepNumber={step.number} />
                      </div>

                      {index < PROCESS_STEPS.length - 1 && (
                        <ChevronRight
                          aria-hidden="true"
                          className="hidden h-5 w-5 shrink-0 text-[#20A4E2] md:block"
                        />
                      )}
                    </div>

                    <h3 className="mt-5 mb-4 text-xl font-bold leading-[1.25] tracking-tight text-[#000000]">
                      {step.title}
                    </h3>
                    <p className="mb-5 last:mb-0 text-base leading-[1.85] text-[#000000] sm:text-[17px]">
                      {step.description}
                    </p>
                  </li>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* 6. DAILY AI INSIGHTS — Full-bleed Amber Yellow (#FFBF23) band, black heading, white rounded-24px cards with real LinkedIn post images & links */}
      <section
        id="insights"
        aria-labelledby="insights-heading"
        className="relative overflow-hidden bg-[#FFBF23] pt-12 pb-16 text-[#000000] sm:pt-14 sm:pb-20"
      >
        <SectionBackdrop variant="on-yellow" />

        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-4xl">
              <h2
                id="insights-heading"
                className="mb-2 text-3xl font-black leading-[1.25] tracking-tight text-[#000000] sm:text-4xl lg:text-[2.6rem]"
              >
                Not ready to talk? Start with one idea a day
              </h2>
              <p className="mb-8 text-base leading-[1.8] text-[#000000] sm:text-[17px]">
                Follow Mentra Inc on LinkedIn for a short, usable AI post daily — a fix, a
                checklist, a business angle, a learning habit. Start with these three.
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {DAILY_INSIGHT_POSTS.map((post, index) => (
              <Reveal key={post.title} delayMs={index * 60}>
                <a
                  href={post.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex h-full flex-col overflow-hidden rounded-[24px] bg-[#FFFFFF] text-left transition-transform duration-200 hover:-translate-y-0.5"
                >
                  {/* Full-bleed real LinkedIn post image — unchanged */}
                  <div className="overflow-hidden bg-[#FFFFFF]">
                    <img
                      src={post.imageSrc}
                      alt={post.imageAlt}
                      loading="lazy"
                      className="block aspect-[16/10] w-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-[#20A4E2]">
                        Daily post <span aria-hidden="true" className="mx-1 text-[#000000]">·</span> {post.topic}
                      </p>
                      <h3 className="mt-2.5 mb-4 text-xl font-bold leading-[1.25] tracking-tight text-[#000000] group-hover:text-[#20A4E2]">
                        &ldquo;{post.title}&rdquo;
                      </h3>
                    </div>

                    <span className="mt-2 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#20A4E2] group-hover:text-[#000000]">
                      <span>Read on LinkedIn</span>
                      <ArrowUpRight
                        className="h-4 w-4 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                </a>
              </Reveal>
            ))}
          </div>

          <Reveal delayMs={120}>
            <div className="mt-10">
              <a
                href={SITE_CONFIG.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#20A4E2] px-7 py-3 text-xs font-bold uppercase tracking-wider text-[#FFFFFF] transition-colors duration-150 hover:bg-[#000000]"
              >
                <span>Follow Mentra Inc on LinkedIn</span>
                <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* NEWSLETTER — Full-bleed Light Blue Tint (#EAF4FD) band with flat white signup card */}
      <section
        id="newsletter"
        className="relative overflow-hidden bg-[#EAF4FD] pt-12 pb-16 sm:pt-14 sm:pb-20"
      >
        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <NewsletterSignup
              variant="section"
              onNavigatePrivacy={onNavigateRoute ? () => onNavigateRoute('/privacy') : undefined}
            />
          </Reveal>
        </div>
      </section>

      {/* 7. ABOUT — Full-bleed White (#FFFFFF) band, #20A4E2 heading, guide line + canonical LinkedIn copy & real mentoring photo */}
      <section
        id="about"
        aria-labelledby="about-heading"
        className="relative overflow-hidden bg-[#FFFFFF] pt-12 pb-16 sm:pt-14 sm:pb-20"
      >
        <SectionBackdrop variant="on-white-right" />

        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
            <Reveal className="lg:col-span-6">
              <div>
                <h2
                  id="about-heading"
                  className="mb-2 text-3xl font-black leading-[1.25] tracking-tight text-[#20A4E2] sm:text-4xl lg:text-[2.6rem]"
                >
                  About Mentra Inc
                </h2>

                <p className="mb-5 text-base font-normal leading-[1.85] text-[#000000] sm:text-[17px]">
                  {SITE_CONFIG.aboutGuideLine}
                </p>

                <p className="mb-5 text-base font-normal leading-[1.85] text-[#000000] sm:text-[17px]">
                  {SITE_CONFIG.aboutCopy}
                </p>

                {/* Specialties line (exact LinkedIn wording) */}
                <div className="mt-7 border-t border-[#20A4E2] pt-5">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#20A4E2]">
                    Specialties
                  </p>
                  <p className="mt-2 mb-5 last:mb-0 text-sm font-normal leading-[1.85] text-[#000000]">
                    {SITE_CONFIG.specialties.map((specialty, idx) => (
                      <span key={specialty}>
                        {specialty}
                        {idx < SITE_CONFIG.specialties.length - 1 && (
                          <span aria-hidden="true" className="mx-2 text-[#20A4E2]">
                            ·
                          </span>
                        )}
                      </span>
                    ))}
                  </p>
                </div>

                {/* Facts row */}
                <div className="mt-5 border-t border-[#20A4E2] pt-5 text-sm font-normal leading-[1.85] text-[#000000]">
                  <span>Ottawa, Canada</span>
                  <span aria-hidden="true" className="mx-2.5 text-[#20A4E2]">
                    ·
                  </span>
                  <span>Founded 2023</span>
                  <span aria-hidden="true" className="mx-2.5 text-[#20A4E2]">
                    ·
                  </span>
                  <span>AI tools, agents &amp; consulting</span>
                </div>
              </div>
            </Reveal>

            <Reveal className="lg:col-span-6" delayMs={80}>
              <AboutIllustration />
            </Reveal>
          </div>
        </div>
      </section>

      {/* 8. FAQ — Full-bleed Amber Yellow (#FFBF23) band, black heading, flat white rounded-24px accordion */}
      <section
        id="faq"
        aria-labelledby="faq-heading"
        className="relative overflow-hidden bg-[#FFBF23] pt-12 pb-16 sm:pt-14 sm:pb-20"
      >
        <SectionBackdrop variant="on-yellow" />

        <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-4xl">
              <h2
                id="faq-heading"
                className="mb-2 text-3xl font-black leading-[1.25] tracking-tight text-[#000000] sm:text-4xl lg:text-[2.6rem]"
              >
                Frequently asked questions
              </h2>
              <p className="mb-8 text-base leading-[1.8] text-[#000000] sm:text-[17px]">
                Answers about the plan, the guardrails, and what happens if AI is not the answer.
              </p>
            </div>
          </Reveal>

          <div>
            <FaqAccordion />
          </div>
        </div>
      </section>

      {/* 9. CONTACT / CTA — Full-bleed White (#FFFFFF) band */}
      <ContactSection />
    </>
  );
}
