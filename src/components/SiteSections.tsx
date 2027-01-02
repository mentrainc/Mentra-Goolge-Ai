import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronRight,
  Clock,
  Lock,
  Minus,
  ShieldCheck,
} from 'lucide-react';
import {
  DAILY_INSIGHT_POSTS,
  MCP_PACKAGES,
  PROCESS_STEPS,
  QUALIFICATION_FIT,
  SECURITY_PRIVACY_ITEMS,
  SERVICE_ITEMS,
  SEVEN_DAY_TIMELINE,
  SITE_CONFIG,
  TIMELINE_CLOCK_NOTE,
  sitePath,
  type McpPackageId,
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
 * Shared MCP Packages section (Starter / Standard / Care)
 * Used in preview mode on Home and full mode on /services#packages.
 */
interface McpPackagesSectionProps {
  id?: string;
  headingId?: string;
  mode?: 'preview' | 'full';
  bgVariant?: 'white' | 'tint';
  onNavigateRoute?: (path: string) => void;
  onSelectPackage?: (pkg: McpPackageId) => void;
}

export function McpPackagesSection({
  id = 'packages',
  headingId = 'packages-heading',
  mode = 'full',
  bgVariant = 'white',
  onNavigateRoute,
  onSelectPackage,
}: McpPackagesSectionProps) {
  const isPreview = mode === 'preview';
  const bgClass = bgVariant === 'tint' ? 'bg-[#EAF4FD]' : 'bg-[#FFFFFF]';

  const handlePackageClick = (pkgId: McpPackageId) => {
    if (onSelectPackage) {
      onSelectPackage(pkgId);
      return;
    }
    if (onNavigateRoute) {
      onNavigateRoute(`/pilot?package=${pkgId}#intake-form`);
    }
  };

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={`relative scroll-mt-24 overflow-hidden ${bgClass} pt-12 pb-16 sm:pt-14 sm:pb-20`}
    >
      {bgVariant === 'white' && <SectionBackdrop variant="on-white-right" />}

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mb-9 max-w-4xl">
            <p className="mb-2 text-xs font-bold uppercase tracking-wider text-[#0B1F3A]">
              Fixed-price · Async delivery
            </p>
            <h2
              id={headingId}
              className="mb-2 text-3xl font-black leading-[1.25] tracking-tight text-[#20A4E2] sm:text-4xl lg:text-[2.6rem]"
            >
              {isPreview ? 'Three ways to ship and maintain your MCP server' : 'MCP server packages'}
            </h2>
            <p className="text-base leading-[1.8] text-[#000000] sm:text-[17px]">
              Clear scope and fixed pricing confirmed in writing after intake, before any work
              starts — delivered asynchronously into your own repo and cloud.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {MCP_PACKAGES.map((pkg, index) => {
            const visibleIncluded = isPreview ? pkg.included.slice(0, 4) : pkg.included;
            const targetHref = `/pilot?package=${pkg.id}#intake-form`;

            return (
              <Reveal key={pkg.id} delayMs={index * 60}>
                <article
                  className={`flex h-full flex-col justify-between rounded-[24px] p-7 transition-transform duration-200 hover:-translate-y-0.5 sm:p-8 ${
                    pkg.featured
                      ? 'border-2 border-[#20A4E2] bg-[#FFFFFF]'
                      : 'border border-[#20A4E2]/45 bg-[#FFFFFF]'
                  }`}
                >
                  <div>
                    <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                      <span
                        className={`inline-flex items-center rounded-full px-3.5 py-1 text-xs font-bold uppercase tracking-wider ${
                          pkg.featured
                            ? 'bg-[#FFBF23] text-[#000000]'
                            : 'bg-[#EAF4FD] text-[#0B1F3A]'
                        }`}
                      >
                        {pkg.badge}
                      </span>
                      {pkg.featured && (
                        <span className="text-xs font-bold uppercase tracking-wider text-[#20A4E2]">
                          Most common start
                        </span>
                      )}
                    </div>

                    <h3 className="mb-2 text-2xl font-black leading-[1.2] tracking-tight text-[#000000]">
                      {pkg.name}
                    </h3>

                    <p className="mb-3 text-2xl font-black leading-tight text-[#20A4E2]">
                      ${pkg.price.toLocaleString('en-CA')}
                      <span className="ml-1 text-sm font-bold text-[#000000]">
                        {' '}
                        CAD {pkg.priceUnit === 'monthly' ? 'per month' : 'one-time'}
                      </span>
                    </p>

                    <p className="mb-4 flex items-start gap-2 text-xs font-bold leading-[1.5] text-[#20A4E2]">
                      <Clock className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{pkg.timeline}</span>
                    </p>

                    <p className="mb-5 text-sm leading-[1.75] text-[#000000] sm:text-[15px]">
                      {pkg.summary}
                    </p>

                    <div className="mb-5 rounded-2xl bg-[#EAF4FD] px-4 py-3.5">
                      <p className="mb-1 text-[11px] font-bold uppercase tracking-wider text-[#0B1F3A]">
                        Who it&apos;s for
                      </p>
                      <p className="text-sm leading-[1.65] text-[#000000]">{pkg.whoItsFor}</p>
                    </div>

                    <div className="mb-5">
                      <p className="mb-3 text-xs font-bold uppercase tracking-wider text-[#20A4E2]">
                        What&apos;s included
                      </p>
                      <ul className="space-y-2.5 text-sm leading-[1.65] text-[#000000]">
                        {visibleIncluded.map((item) => (
                          <li key={item} className="flex items-start gap-2.5">
                            <span
                              className="mt-1 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#20A4E2] text-[#FFFFFF]"
                              aria-hidden="true"
                            >
                              <Check className="h-3 w-3" />
                            </span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {!isPreview && (
                      <div className="mb-6 border-t border-[#EAF4FD] pt-4">
                        <p className="mb-3 text-xs font-bold uppercase tracking-wider text-[#000000]/75">
                          What&apos;s not included
                        </p>
                        <ul className="space-y-2 text-sm leading-[1.65] text-[#000000]/85">
                          {pkg.notIncluded.map((item) => (
                            <li key={item} className="flex items-start gap-2.5">
                              <span
                                className="mt-1 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#000000] text-[#FFFFFF]"
                                aria-hidden="true"
                              >
                                <Minus className="h-3 w-3" />
                              </span>
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>

                  <div className="mt-2 border-t border-[#EAF4FD] pt-5">
                    <p className="mb-4 text-xs font-bold leading-[1.6] text-[#0B1F3A]">
                      {pkg.pricingNote}
                    </p>
                    <a
                      href={sitePath(targetHref)}
                      onClick={(e) => {
                        if (onSelectPackage || onNavigateRoute) {
                          e.preventDefault();
                          handlePackageClick(pkg.id);
                        }
                      }}
                      className={`inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full px-5 py-2.5 text-xs font-bold uppercase tracking-wider transition-colors duration-150 ${
                        pkg.featured
                          ? 'bg-[#20A4E2] text-[#FFFFFF] hover:bg-[#000000]'
                          : 'bg-[#FFBF23] text-[#000000] hover:bg-[#000000] hover:text-[#FFFFFF]'
                      }`}
                    >
                      <span>{pkg.ctaLabel}</span>
                      <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                    </a>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        {isPreview && (
          <Reveal delayMs={140}>
            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#20A4E2]/40 bg-[#EAF4FD] px-6 py-4">
              <p className="text-sm font-bold leading-[1.6] text-[#000000] sm:text-base">
                Want to compare full inclusions, boundaries, and deliverables side by side?
              </p>
              <a
                href={sitePath('/services#packages')}
                onClick={(e) => {
                  if (onNavigateRoute) {
                    e.preventDefault();
                    onNavigateRoute('/services#packages');
                  }
                }}
                className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap text-xs font-bold uppercase tracking-wider text-[#20A4E2] underline-offset-4 transition-colors hover:text-[#000000] hover:underline decoration-[#20A4E2] decoration-2"
              >
                <span>See full package details</span>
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
 * Shared 7-day Starter async timeline section — used on Home and /pilot.
 */
interface SevenDayTimelineSectionProps {
  id?: string;
  headingId?: string;
  bgVariant?: 'tint' | 'white';
  heading?: string;
  intro?: string;
}

export function SevenDayTimelineSection({
  id = 'how-it-works',
  headingId = 'seven-day-heading',
  bgVariant = 'tint',
  heading = 'How it works async in 7 days (Starter)',
  intro = 'Zero standing meetings. You send intake details, approve the written fixed-price scope, and receive crisp daily written updates until handover.',
}: SevenDayTimelineSectionProps) {
  const bgClass = bgVariant === 'white' ? 'bg-[#FFFFFF]' : 'bg-[#EAF4FD]';

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={`relative scroll-mt-24 overflow-hidden ${bgClass} pt-12 pb-16 sm:pt-14 sm:pb-20`}
    >
      {bgVariant === 'white' && <SectionBackdrop variant="on-white-left" />}

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mb-8 max-w-4xl">
            <p className="mb-2 text-xs font-bold uppercase tracking-wider text-[#0B1F3A]">
              Async delivery · Written updates
            </p>
            <h2
              id={headingId}
              className="mb-2 text-3xl font-black leading-[1.25] tracking-tight text-[#20A4E2] sm:text-4xl lg:text-[2.6rem]"
            >
              {heading}
            </h2>
            <p className="text-base leading-[1.8] text-[#000000] sm:text-[17px]">{intro}</p>
          </div>
        </Reveal>

        <ol className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-5">
          {SEVEN_DAY_TIMELINE.map((step, index) => (
            <Reveal key={step.dayLabel} delayMs={index * 45}>
              <li className="flex h-full flex-col rounded-[24px] border border-[#20A4E2] bg-[#FFFFFF] p-6 transition-transform duration-200 hover:-translate-y-0.5">
                <span className="inline-flex w-fit items-center rounded-full bg-[#20A4E2] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#FFFFFF]">
                  {step.dayLabel}
                </span>
                <h3 className="mt-4 mb-3 text-lg font-bold leading-[1.3] tracking-tight text-[#000000]">
                  {step.title}
                </h3>
                <p className="text-sm leading-[1.75] text-[#000000] sm:text-[15px]">
                  {step.description}
                </p>
              </li>
            </Reveal>
          ))}
        </ol>

        <Reveal delayMs={140}>
          <div className="mt-7 rounded-2xl bg-[#FFBF23] px-5 py-4 sm:px-6">
            <p className="text-sm font-bold leading-[1.7] text-[#000000] sm:text-base">
              {TIMELINE_CLOCK_NOTE}
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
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
              {standalone ? 'Production MCP engineering for B2B SaaS APIs' : 'Services'}
            </h2>
            <p className="mb-8 text-base leading-[1.8] text-[#000000] sm:text-[17px]">
              We turn existing REST and GraphQL APIs into reliable, permission-aware MCP servers
              that your customers can actually use inside Claude, ChatGPT, and Cursor.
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
      className="relative scroll-mt-24 overflow-hidden bg-[#EAF4FD] pt-12 pb-16 sm:pt-14 sm:pb-20"
    >
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-4xl">
            <h2
              id="how-we-work-heading"
              className="mb-2 text-3xl font-black leading-[1.25] tracking-tight text-[#20A4E2] sm:text-4xl lg:text-[2.6rem]"
            >
              How we work — fixed price &amp; async
            </h2>
            <p className="mb-8 text-base leading-[1.8] text-[#000000] sm:text-[17px]">
              Clear written scope before work starts, crisp async updates throughout delivery, and
              full code ownership in your repository at handover.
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
 * Shared Security & Privacy section — used on Home, /services, and /pilot.
 */
interface SecurityStripProps {
  id?: string;
  headingId?: string;
  eyebrow?: string;
  heading?: string;
  intro?: string;
}

export function SecurityPrivacySection({
  id = 'security',
  headingId = 'security-strip-heading',
  eyebrow = 'Security & ownership',
  heading = 'Least-privilege by default. Your repo, your cloud, your keys.',
  intro = 'Every MCP server is engineered around your existing authorization model and delivered directly into infrastructure you control — with zero secrets in code and zero training on customer data.',
}: SecurityStripProps) {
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
          {SECURITY_PRIVACY_ITEMS.map((item, index) => (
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
  heading = 'Is an MCP sprint right for your SaaS API?',
  intro = 'We keep qualification straightforward. If your API is not ready for an MCP layer yet, we will tell you plainly after reviewing your intake.',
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
              Practical AI notes for B2B SaaS product &amp; API leaders
            </h2>
            <p className="mb-8 text-base leading-[1.8] text-[#000000] sm:text-[17px]">
              {standalone
                ? 'Short, practical notes from Mentra Inc on LinkedIn — covering AI tool design, guardrails, adoption economics, and verification habits.'
                : 'Follow Mentra Inc on LinkedIn for short, practical posts on AI tool design, guardrails, and product adoption.'}
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {DAILY_INSIGHT_POSTS.map((post, index) => {
            const isContain = post.imageFit !== 'cover';
            const mediaBgClass =
              post.imageBg === 'tint'
                ? 'bg-[#EAF4FD] p-2'
                : post.imageBg === 'sky'
                  ? 'bg-[#EAF4FD]'
                  : post.imageBg === 'cream'
                    ? 'bg-[#FAF3E3] px-1'
                    : 'bg-[#FFFFFF]';
            return (
              <Reveal key={post.url} delayMs={(index % 3) * 60}>
                <a
                  href={post.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex h-full flex-col overflow-hidden rounded-[24px] bg-[#FFFFFF] text-left transition-transform duration-200 hover:-translate-y-0.5"
                >
                  <div className={`overflow-hidden ${mediaBgClass}`}>
                    <img
                      src={post.imageSrc}
                      alt={post.imageAlt}
                      loading="lazy"
                      className={`block aspect-[16/10] w-full transition-transform duration-300 group-hover:scale-[1.02] ${
                        isContain
                          ? 'object-contain object-center'
                          : 'object-cover object-center'
                      }`}
                    />
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold uppercase tracking-wider">
                        <span className="text-[#20A4E2]">{post.category}</span>
                        <time
                          dateTime={post.date}
                          className="tabular-nums text-[#000000]/65"
                        >
                          {post.displayDate}
                        </time>
                      </div>
                      <h3 className="mt-2.5 mb-2.5 text-xl font-bold leading-[1.25] tracking-tight text-[#000000] group-hover:text-[#20A4E2]">
                        {post.title}
                      </h3>
                      <p className="mb-4 text-sm leading-[1.7] text-[#000000]/85">
                        {post.excerpt}
                      </p>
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
            );
          })}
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
                <span>Async MCP server builds for remote B2B SaaS teams</span>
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
  intro = 'Straight answers on MCP, supported AI clients, auth and permissions, the 7-day timeline, fixed pricing, code ownership, destructive actions, and Care.',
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
