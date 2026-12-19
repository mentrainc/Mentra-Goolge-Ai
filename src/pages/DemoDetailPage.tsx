import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Check,
  Info,
  Minus,
  ShieldCheck,
} from 'lucide-react';
import { SITE_CONFIG, sitePath } from '../config/site';
import {
  DEMO_BY_SLUG,
  DEMO_DISCLAIMER_FULL,
  DEMO_LIST,
  type DemoSlug,
} from '../data/demosContent';
import { DemoArtwork, DemoWorkflowDiagram } from '../components/DemoGraphics';
import { DemoInteractiveWidget } from '../components/DemoWidgets';
import { SectionBackdrop } from '../components/SectionBackdrop';

interface DemoDetailPageProps {
  slug: DemoSlug;
  onNavigateDemos: () => void;
  onNavigateDemo: (routePath: string) => void;
  onNavigatePilot: () => void;
}

export function DemoDetailPage({
  slug,
  onNavigateDemos,
  onNavigateDemo,
  onNavigatePilot,
}: DemoDetailPageProps) {
  const demo = DEMO_BY_SLUG[slug];
  const otherDemos = DEMO_LIST.filter((item) => item.slug !== slug);

  return (
    <>
      {/* HERO — Pure white (#FFFFFF) band */}
      <section className="relative overflow-hidden bg-[#FFFFFF] pt-8 pb-12 sm:pt-12 sm:pb-16">
        <SectionBackdrop variant="on-white-right" />
        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mb-6">
            <a
              href={sitePath('/demos')}
              onClick={(e) => {
                e.preventDefault();
                onNavigateDemos();
              }}
              className="inline-flex min-h-[40px] items-center gap-2 text-sm font-bold text-[#20A4E2] underline-offset-4 transition-colors hover:text-[#000000] hover:underline decoration-[#20A4E2] decoration-2"
            >
              <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Back to all demos</span>
            </a>
          </div>

          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="mb-2 text-xs font-bold uppercase tracking-wider text-[#20A4E2]">
                Demo {demo.order} of {DEMO_LIST.length} · Sample data only · Runs in your browser
              </p>

              <h1 className="mb-3 text-3xl font-black leading-[1.25] tracking-tight text-[#20A4E2] sm:text-4xl lg:text-[2.75rem]">
                {demo.name}
              </h1>

              <p className="mb-6 text-base font-normal leading-[1.85] text-[#000000] sm:text-[18px]">
                {demo.heroPromise}
              </p>

              <div
                role="note"
                aria-label="Demo privacy and human review notice"
                className="rounded-2xl bg-[#FFBF23] px-5 py-4"
              >
                <div className="flex items-start gap-3">
                  <Info className="mt-1 h-5 w-5 shrink-0 text-[#000000]" aria-hidden="true" />
                  <p className="text-sm font-bold leading-[1.7] text-[#000000]">
                    {DEMO_DISCLAIMER_FULL}
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <DemoArtwork slug={demo.slug} className="mx-auto w-full max-w-[420px] h-auto" />
            </div>
          </div>

          {/* Simple visual workflow diagram */}
          <DemoWorkflowDiagram caption={demo.diagramCaption} />
        </div>
      </section>

      {/* STEP 1 & STEP 2 — Full-bleed Amber Yellow (#FFBF23) band */}
      <section className="relative overflow-hidden bg-[#FFBF23] pt-12 pb-16 sm:pt-14 sm:pb-20">
        <SectionBackdrop variant="on-yellow" />
        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {/* 1. The problem */}
            <article
              aria-labelledby="step-1-heading"
              className="flex h-full flex-col rounded-[24px] bg-[#FFFFFF] p-7 sm:p-8"
            >
              <h2
                id="step-1-heading"
                className="mb-3 text-2xl font-black leading-[1.25] tracking-tight text-[#20A4E2]"
              >
                1. The problem
              </h2>
              <p className="mb-5 text-base leading-[1.85] text-[#000000] sm:text-[17px]">
                {demo.step1Problem.intro}
              </p>
              <ul className="space-y-3 text-base leading-[1.8] text-[#000000]">
                {demo.step1Problem.points.map((point) => (
                  <li key={point} className="flex items-start gap-3">
                    <span
                      className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[#20A4E2]"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </article>

            {/* 2. What we noticed */}
            <article
              aria-labelledby="step-2-heading"
              className="flex h-full flex-col rounded-[24px] bg-[#FFFFFF] p-7 sm:p-8"
            >
              <h2
                id="step-2-heading"
                className="mb-3 text-2xl font-black leading-[1.25] tracking-tight text-[#20A4E2]"
              >
                2. What we noticed
              </h2>
              <p className="mb-5 text-base leading-[1.85] text-[#000000] sm:text-[17px]">
                {demo.step2Noticed.intro}
              </p>
              <ul className="space-y-3 text-base leading-[1.8] text-[#000000]">
                {demo.step2Noticed.points.map((point) => (
                  <li key={point} className="flex items-start gap-3">
                    <span
                      className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[#FFBF23]"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </article>
          </div>
        </div>
      </section>

      {/* STEP 3: SOLUTION SETUP — Pure white (#FFFFFF) band */}
      <section
        aria-labelledby="step-3-heading"
        className="relative overflow-hidden bg-[#FFFFFF] pt-12 pb-16 sm:pt-14 sm:pb-20"
      >
        <SectionBackdrop variant="on-white-left" />
        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 max-w-3xl">
            <h2
              id="step-3-heading"
              className="mb-2 text-2xl font-black leading-[1.25] tracking-tight text-[#20A4E2] sm:text-3xl"
            >
              3. Solution setup
            </h2>
            <p className="text-base leading-[1.85] text-[#000000] sm:text-[17px]">
              {demo.step3Setup.intro}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {demo.step3Setup.agreements.map((item) => (
              <div
                key={item.label}
                className="rounded-[24px] bg-[#EAF4FD] p-6 sm:p-7"
              >
                <h3 className="mb-2 text-lg font-bold leading-[1.3] text-[#000000]">
                  {item.label}
                </h3>
                <p className="text-base leading-[1.8] text-[#000000]">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* STEP 4: TRY THE DEMO — Full-bleed Light Blue Tint (#EAF4FD) band */}
      <section
        id="try-demo"
        aria-labelledby="step-4-heading"
        className="relative overflow-hidden bg-[#EAF4FD] pt-12 pb-16 sm:pt-14 sm:pb-20"
      >
        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mb-6 max-w-3xl">
            <h2
              id="step-4-heading"
              className="mb-2 text-2xl font-black leading-[1.25] tracking-tight text-[#20A4E2] sm:text-3xl"
            >
              4. Try the demo
            </h2>
            <p className="text-base leading-[1.85] text-[#000000] sm:text-[17px]">
              {demo.step4TryIntro}
            </p>
          </div>

          <div
            role="note"
            className="mb-6 rounded-2xl bg-[#FFBF23] px-5 py-3.5 text-sm font-bold leading-[1.65] text-[#000000]"
          >
            {DEMO_DISCLAIMER_FULL}
          </div>

          <DemoInteractiveWidget slug={slug} />
        </div>
      </section>

      {/* STEP 5: HUMAN APPROVAL & GUARDRAILS — Pure white (#FFFFFF) band */}
      <section
        aria-labelledby="step-5-heading"
        className="relative overflow-hidden bg-[#FFFFFF] pt-12 pb-16 sm:pt-14 sm:pb-20"
      >
        <SectionBackdrop variant="on-white-right" />
        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 max-w-3xl">
            <h2
              id="step-5-heading"
              className="mb-2 text-2xl font-black leading-[1.25] tracking-tight text-[#20A4E2] sm:text-3xl"
            >
              5. Human approval &amp; guardrails
            </h2>
            <p className="text-base leading-[1.85] text-[#000000] sm:text-[17px]">
              People stay in control at every decision point. Here is what a human reviews, what the
              workflow must never do alone, and when to stop and escalate.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {/* What a person checks */}
            <div className="flex h-full flex-col rounded-[24px] border border-[#20A4E2] bg-[#FFFFFF] p-6 sm:p-7">
              <div className="mb-4 flex items-center gap-2.5">
                <ShieldCheck className="h-5 w-5 shrink-0 text-[#20A4E2]" aria-hidden="true" />
                <h3 className="text-lg font-bold leading-[1.3] text-[#20A4E2]">
                  What a person checks
                </h3>
              </div>
              <ul className="space-y-3 text-sm leading-[1.8] text-[#000000] sm:text-base">
                {demo.step5Guardrails.humanChecks.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span
                      className="mt-1 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#20A4E2] text-[#FFFFFF]"
                      aria-hidden="true"
                    >
                      <Check className="h-3 w-3" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* What it must never do on its own */}
            <div className="flex h-full flex-col rounded-[24px] bg-[#FFBF23] p-6 sm:p-7">
              <div className="mb-4 flex items-center gap-2.5">
                <Minus className="h-5 w-5 shrink-0 text-[#000000]" aria-hidden="true" />
                <h3 className="text-lg font-bold leading-[1.3] text-[#000000]">
                  Never done automatically
                </h3>
              </div>
              <ul className="space-y-3 text-sm leading-[1.8] text-[#000000] sm:text-base">
                {demo.step5Guardrails.neverAutonomous.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span
                      className="mt-1 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#000000] text-[#FFFFFF]"
                      aria-hidden="true"
                    >
                      <Minus className="h-3 w-3" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* When to escalate or stop */}
            <div className="flex h-full flex-col rounded-[24px] bg-[#EAF4FD] p-6 sm:p-7">
              <div className="mb-4 flex items-center gap-2.5">
                <AlertTriangle className="h-5 w-5 shrink-0 text-[#20A4E2]" aria-hidden="true" />
                <h3 className="text-lg font-bold leading-[1.3] text-[#000000]">
                  When to escalate or stop
                </h3>
              </div>
              <ul className="space-y-3 text-sm leading-[1.8] text-[#000000] sm:text-base">
                {demo.step5Guardrails.escalateWhen.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span
                      className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[#20A4E2]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* STEP 6: RESULT / METRIC TO MEASURE — Light Blue Tint (#EAF4FD) band */}
      <section
        aria-labelledby="step-6-heading"
        className="relative overflow-hidden bg-[#EAF4FD] pt-12 pb-16 sm:pt-14 sm:pb-20"
      >
        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-[24px] bg-[#FFFFFF] p-7 sm:p-9">
            <h2
              id="step-6-heading"
              className="mb-3 text-2xl font-black leading-[1.25] tracking-tight text-[#20A4E2] sm:text-3xl"
            >
              6. Result / metric to measure
            </h2>
            <p className="mb-4 max-w-3xl text-base leading-[1.85] text-[#000000] sm:text-[17px]">
              {demo.step6Result.expectedOutcome}
            </p>
            <p className="mb-6 max-w-3xl text-base font-bold leading-[1.75] text-[#000000]">
              {demo.step6Result.metricsNote}
            </p>

            <ul className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {demo.step6Result.metrics.map((metric) => (
                <li
                  key={metric}
                  className="flex items-start gap-3 rounded-2xl bg-[#EAF4FD] px-5 py-4 text-base leading-[1.7] text-[#000000]"
                >
                  <span
                    className="mt-1 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#20A4E2] text-[#FFFFFF]"
                    aria-hidden="true"
                  >
                    <Check className="h-3 w-3" />
                  </span>
                  <span>{metric}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* BOTTOM CTA + CROSS-LINKS — Full-bleed Amber Yellow (#FFBF23) band */}
      <section
        aria-labelledby="demo-detail-cta-heading"
        className="relative overflow-hidden bg-[#FFBF23] pt-12 pb-16 sm:pt-14 sm:pb-20"
      >
        <SectionBackdrop variant="on-yellow" />
        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h2
              id="demo-detail-cta-heading"
              className="mb-2 text-3xl font-black leading-[1.25] tracking-tight text-[#000000] sm:text-4xl"
            >
              {demo.pilotCtaHeading}
            </h2>
            <p className="mb-8 text-base font-normal leading-[1.85] text-[#000000] sm:text-[17px]">
              {demo.pilotCtaBody}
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
                <span>Explore the One-Workflow AI Pilot</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>

              <a
                href={sitePath('/demos')}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigateDemos();
                }}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#FFFFFF] px-7 py-3 text-xs font-bold uppercase tracking-wider text-[#000000] transition-colors duration-150 hover:bg-[#000000] hover:text-[#FFFFFF]"
              >
                <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Back to all demos</span>
              </a>
            </div>

            <p className="mt-6 text-base leading-[1.85] text-[#000000]">
              Want to talk through your own workflow? Email us at{' '}
              <a
                href={`mailto:${SITE_CONFIG.contactEmail}`}
                className="font-bold text-[#000000] underline decoration-2 underline-offset-4 transition-colors hover:text-[#20A4E2] hover:decoration-[#20A4E2]"
              >
                {SITE_CONFIG.contactEmail}
              </a>
              .
            </p>
          </div>

          {/* Cross-links to the other three demos */}
          <div className="mt-10 border-t border-[#000000]/15 pt-8">
            <h3 className="mb-4 text-xs font-bold uppercase tracking-wider text-[#000000]">
              Try another demo
            </h3>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              {otherDemos.map((other) => (
                <a
                  key={other.slug}
                  href={sitePath(other.routePath)}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateDemo(other.routePath);
                  }}
                  className="group flex items-center justify-between gap-3 rounded-2xl bg-[#FFFFFF] px-5 py-4 transition-colors duration-150 hover:bg-[#000000] hover:text-[#FFFFFF]"
                >
                  <span className="text-sm font-bold leading-[1.35]">{other.name}</span>
                  <ArrowRight
                    className="h-4 w-4 shrink-0 text-[#20A4E2] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-[#FFBF23]"
                    aria-hidden="true"
                  />
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
