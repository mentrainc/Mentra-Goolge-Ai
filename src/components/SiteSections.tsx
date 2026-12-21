import { ArrowUpRight, ChevronRight } from 'lucide-react';
import {
  DAILY_INSIGHT_POSTS,
  PROCESS_STEPS,
  SERVICE_ITEMS,
  SITE_CONFIG,
} from '../config/site';
import { AboutIllustration } from './AboutIllustration';
import { FaqAccordion } from './FaqAccordion';
import { ProcessFacetMotif, ServiceFacetMotif } from './GraphicIcons';
import { NewsletterSignup } from './NewsletterSignup';
import { Reveal } from './Reveal';
import { SectionBackdrop } from './SectionBackdrop';

interface StandaloneSectionProps {
  standalone?: boolean;
}

/**
 * Shared Services cards section — reused on Home (/#services) and /services.
 */
export function ServicesSection({ standalone = false }: StandaloneSectionProps) {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="relative scroll-mt-24 overflow-hidden bg-[#FFBF23] pt-12 pb-16 sm:pt-14 sm:pb-20"
    >
      <SectionBackdrop variant="on-yellow" />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-4xl">
            <h2
              id="services-heading"
              className="mb-2 text-3xl font-black leading-[1.25] tracking-tight text-[#000000] sm:text-4xl lg:text-[2.6rem]"
            >
              {standalone ? 'Four ways Mentra guides you' : 'Services'}
            </h2>
            {!standalone && (
              <p className="mb-8 text-base leading-[1.8] text-[#000000] sm:text-[17px]">
                We understand the hype because we build through it. Four ways Mentra guides you:
                build the tool, adopt it safely, keep it reliable, learn to use it.
              </p>
            )}
            {standalone && (
              <p className="mb-8 text-base leading-[1.8] text-[#000000] sm:text-[17px]">
                Build the tool, adopt it safely, keep it reliable, and learn to use it well at
                work.
              </p>
            )}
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
  );
}

/**
 * Shared How We Work section — reused on Home (/#how-we-work) and /services (#how-we-work).
 */
export function HowWeWorkSection() {
  return (
    <section
      id="how-we-work"
      aria-labelledby="how-we-work-heading"
      className="relative scroll-mt-24 overflow-hidden bg-[#FFFFFF] pt-12 pb-16 sm:pt-14 sm:pb-20"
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
  );
}

/**
 * Shared Daily AI Insights section — reused on Home (/#insights) and /insights.
 */
export function InsightsSection({ standalone = false }: StandaloneSectionProps) {
  return (
    <section
      id="insights"
      aria-labelledby="insights-heading"
      className="relative scroll-mt-24 overflow-hidden bg-[#FFBF23] pt-12 pb-16 text-[#000000] sm:pt-14 sm:pb-20"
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
              {standalone
                ? 'Start with these three daily LinkedIn posts — each focused on a practical habit or business angle you can apply right away.'
                : 'Follow Mentra Inc on LinkedIn for a short, usable AI post daily — a fix, a checklist, a business angle, a learning habit. Start with these three.'}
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
                {/* Full-bleed real LinkedIn post image */}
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
                      Daily post{' '}
                      <span aria-hidden="true" className="mx-1 text-[#000000]">
                        ·
                      </span>{' '}
                      {post.topic}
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
  );
}

interface NewsletterSectionProps {
  onNavigatePrivacy?: () => void;
}

/**
 * Shared Newsletter band — reused on Home (/#newsletter) and /insights (#newsletter).
 */
export function NewsletterSection({ onNavigatePrivacy }: NewsletterSectionProps) {
  return (
    <section
      id="newsletter"
      className="relative scroll-mt-24 overflow-hidden bg-[#EAF4FD] pt-12 pb-16 sm:pt-14 sm:pb-20"
    >
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <NewsletterSignup variant="section" onNavigatePrivacy={onNavigatePrivacy} />
        </Reveal>
      </div>
    </section>
  );
}

/**
 * Shared About section — reused on Home (/#about) and /about.
 */
export function AboutSection({ standalone = false }: StandaloneSectionProps) {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative scroll-mt-24 overflow-hidden bg-[#FFFFFF] pt-12 pb-16 sm:pt-14 sm:pb-20"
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

              {!standalone && (
                <p className="mb-5 text-base font-normal leading-[1.85] text-[#000000] sm:text-[17px]">
                  {SITE_CONFIG.aboutGuideLine}
                </p>
              )}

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
  );
}

/**
 * Shared FAQ section — reused on Home (/#faq) and /faq.
 */
export function FaqSection({ standalone = false }: StandaloneSectionProps) {
  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="relative scroll-mt-24 overflow-hidden bg-[#FFBF23] pt-12 pb-16 sm:pt-14 sm:pb-20"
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
            {!standalone && (
              <p className="mb-8 text-base leading-[1.8] text-[#000000] sm:text-[17px]">
                Answers about the plan, the guardrails, and what happens if AI is not the answer.
              </p>
            )}
            {standalone && <div className="mb-6" aria-hidden="true" />}
          </div>
        </Reveal>

        <div>
          <FaqAccordion />
        </div>
      </div>
    </section>
  );
}
