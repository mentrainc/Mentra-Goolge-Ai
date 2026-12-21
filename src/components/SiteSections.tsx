import { ArrowRight, ArrowUpRight, Check, ChevronRight, Lock, Minus, ShieldCheck } from 'lucide-react';
import {
  DAILY_INSIGHT_POSTS,
  PRIVACY_GUARDRAILS,
  PROCESS_STEPS,
  QUALIFICATION_FIT,
  SERVICE_ITEMS,
  SITE_CONFIG,
  sitePath,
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
 * Shared Services cards section — used on /services.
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
              {standalone ? 'Four pillars of a private AI bid desk' : 'Services'}
            </h2>
            <p className="mb-8 text-base leading-[1.8] text-[#000000] sm:text-[17px]">
              Built for consulting, IT, engineering, and advisory firms bidding on federal,
              provincial, and municipal RFPs — keeping senior judgment, pricing, and final
              approval firmly in human hands.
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
  );
}

/**
 * Shared How We Work section — used on /services (#how-we-work).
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
              A disciplined, private rollout with senior reviewers in control at every step.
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
 * Shared Privacy & Confidentiality section — used on Home and /pilot.
 */
interface PrivacyStripProps {
  id?: string;
  headingId?: string;
  eyebrow?: string;
  heading?: string;
  intro?: string;
}

export function PrivacyConfidentialitySection({
  id = 'privacy-strip',
  headingId = 'privacy-strip-heading',
  eyebrow = 'Privacy & confidentiality',
  heading = 'Built for confidential government bid work',
  intro = 'Every pilot runs inside a private workspace with written data rules agreed before work starts. No public model training, no automatic submission, and a mutual NDA is available on request.',
}: PrivacyStripProps) {
  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className="relative scroll-mt-24 overflow-hidden bg-[#0B1F3A] pt-12 pb-16 text-[#FFFFFF] sm:pt-14 sm:pb-20"
    >
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mb-10 max-w-4xl">
            <p className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#56C2F0]">
              <Lock className="h-3.5 w-3.5 shrink-0 text-[#FFBF23]" aria-hidden="true" />
              <span>{eyebrow}</span>
            </p>
            <h2
              id={headingId}
              className="mb-3 text-3xl font-black leading-[1.25] tracking-tight text-[#FFFFFF] sm:text-4xl lg:text-[2.45rem]"
            >
              {heading}
            </h2>
            <p className="text-base leading-[1.8] text-[#EAF4FD] sm:text-[17px]">{intro}</p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {PRIVACY_GUARDRAILS.map((item, index) => (
            <Reveal key={item.title} delayMs={index * 45}>
              <div className="flex h-full flex-col rounded-2xl border border-[#20A4E2]/35 bg-[#122B4D] p-5">
                <span
                  className="mb-3 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#FFBF23]/15 text-[#FFBF23]"
                  aria-hidden="true"
                >
                  <ShieldCheck className="h-5 w-5" />
                </span>
                <h3 className="mb-2 text-base font-bold leading-[1.3] text-[#FFFFFF]">
                  {item.title}
                </h3>
                <p className="text-sm leading-[1.7] text-[#EAF4FD]/90">{item.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/**
 * Shared Qualification (Good fit / Not a fit) section — used on Home and /pilot.
 */
interface QualificationFitSectionProps {
  id?: string;
  headingId?: string;
  heading?: string;
  intro?: string;
  ctaLabel?: string;
  ctaHref?: string;
  onCtaClick?: () => void;
}

export function QualificationFitSection({
  id = 'qualification',
  headingId = 'qualification-heading',
  heading = 'Is the Private Bid Desk Pilot right for your firm?',
  intro = 'We keep qualification straightforward. If our pilot is not a clear match for how your firm bids, we will say so plainly on our first call.',
  ctaLabel,
  ctaHref,
  onCtaClick,
}: QualificationFitSectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className="relative scroll-mt-24 overflow-hidden bg-[#FFFFFF] pt-12 pb-16 sm:pt-14 sm:pb-20"
    >
      <SectionBackdrop variant="on-white-right" />
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mb-8 max-w-4xl">
            <h2
              id={headingId}
              className="mb-2 text-3xl font-black leading-[1.25] tracking-tight text-[#20A4E2] sm:text-4xl lg:text-[2.5rem]"
            >
              {heading}
            </h2>
            <p className="text-base leading-[1.8] text-[#000000] sm:text-[17px]">{intro}</p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <Reveal>
            <div className="flex h-full flex-col rounded-[24px] border border-[#20A4E2] bg-[#FFFFFF] p-7 sm:p-8">
              <h3 className="mb-5 text-xl font-bold leading-[1.25] tracking-tight text-[#20A4E2]">
                Good fit
              </h3>
              <ul className="space-y-3.5 text-base font-normal leading-[1.8] text-[#000000] sm:text-[17px]">
                {QUALIFICATION_FIT.goodFit.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span
                      className="mt-1.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#20A4E2] text-[#FFFFFF]"
                      aria-hidden="true"
                    >
                      <Check className="h-3.5 w-3.5" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delayMs={60}>
            <div className="flex h-full flex-col rounded-[24px] bg-[#EAF4FD] p-7 sm:p-8">
              <h3 className="mb-5 text-xl font-bold leading-[1.25] tracking-tight text-[#000000]">
                Not a fit
              </h3>
              <ul className="space-y-3.5 text-base font-normal leading-[1.8] text-[#000000] sm:text-[17px]">
                {QUALIFICATION_FIT.notFit.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span
                      className="mt-1.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#000000] text-[#FFFFFF]"
                      aria-hidden="true"
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>

        {ctaLabel && ctaHref && (
          <Reveal delayMs={100}>
            <div className="mt-8">
              <a
                href={sitePath(ctaHref)}
                onClick={(e) => {
                  if (onCtaClick) {
                    e.preventDefault();
                    onCtaClick();
                  }
                }}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#20A4E2] px-7 py-3 text-xs font-bold uppercase tracking-wider text-[#FFFFFF] transition-colors duration-150 hover:bg-[#000000]"
              >
                <span>{ctaLabel}</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}

/**
 * Shared Insights section — used on /insights.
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
              Practical AI notes for bid and delivery leaders
            </h2>
            <p className="mb-8 text-base leading-[1.8] text-[#000000] sm:text-[17px]">
              {standalone
                ? 'Short, practical notes from Mentra Inc on LinkedIn — covering human review habits, real adoption costs, and quality-checking AI drafts.'
                : 'Follow Mentra Inc on LinkedIn for short, practical posts on workflow guardrails, review habits, and adoption for professional-services teams.'}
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
                      LinkedIn post{' '}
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
 * Shared Newsletter band — used on /insights (#newsletter).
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
 * Shared About section — used on /about.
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

              {/* Specialties line */}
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
                <span>Private AI bid desks for government RFP teams</span>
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
 * Shared FAQ section — reused on Home (/#faq), /pilot (#pilot-faq), and /faq.
 */
interface FaqSectionProps extends StandaloneSectionProps {
  id?: string;
  headingId?: string;
  heading?: string;
  intro?: string;
}

export function FaqSection({
  standalone = false,
  id = 'faq',
  headingId = 'faq-heading',
  heading = 'Frequently asked questions',
  intro = 'Answers about materials, confidential bid handling, human approval, bilingual RFPs, and what happens after the pilot.',
}: FaqSectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className="relative scroll-mt-24 overflow-hidden bg-[#FFBF23] pt-12 pb-16 sm:pt-14 sm:pb-20"
    >
      <SectionBackdrop variant="on-yellow" />

      <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-4xl">
            <h2
              id={headingId}
              className="mb-2 text-3xl font-black leading-[1.25] tracking-tight text-[#000000] sm:text-4xl lg:text-[2.6rem]"
            >
              {heading}
            </h2>
            {!standalone && (
              <p className="mb-8 text-base leading-[1.8] text-[#000000] sm:text-[17px]">{intro}</p>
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
