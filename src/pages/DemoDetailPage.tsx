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

interface DemoDetailPageProps {
  slug: DemoSlug;
  onNavigateDemos: () => void;
  onNavigateDemo: (routePath: string) => void;
  onNavigatePilot: () => void;
}

function StepBadge({ number }: { number: string }) {
  return (
    <span
      aria-hidden="true"
      className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FFBF23] text-base font-black tabular-nums text-[#0B1F3A]"
    >
      {number}
    </span>
  );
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
    <div className="bg-[#0B1F3A]">
      {/* HERO — Dark navy (#0B1F3A) band with amber accents */}
      <section className="border-b-4 border-[#FFBF23] bg-[#0B1F3A] pt-8 pb-12 text-[#FFFFFF] sm:pt-12 sm:pb-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mb-6">
            <a
              href={sitePath('/demos')}
              onClick={(e) => {
                e.preventDefault();
                onNavigateDemos();
              }}
              className="inline-flex min-h-[40px] items-center gap-2 text-sm font-bold text-[#FFBF23] underline-offset-4 transition-colors hover:text-[#FFFFFF] hover:underline decoration-[#FFBF23] decoration-2 focus-visible:outline-[#FFBF23]"
            >
              <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Back to all demos</span>
            </a>
          </div>

          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="mb-2 text-xs font-bold uppercase tracking-wider text-[#FFBF23]">
                Demo {demo.order} of {DEMO_LIST.length} · Sample data only · Runs in your browser
              </p>

              <h1 className="mb-3 text-3xl font-black leading-[1.25] tracking-tight text-[#FFFFFF] sm:text-4xl lg:text-[2.75rem]">
                {demo.name}
              </h1>

              <div className="mb-5 h-1 w-16 rounded-full bg-[#FFBF23]" aria-hidden="true" />

              <p className="mb-6 text-base font-normal leading-[1.85] text-[#EAF4FD] sm:text-[18px]">
                {demo.heroPromise}
              </p>

              <div
                role="note"
                aria-label="Demo privacy and human review notice"
                className="rounded-2xl bg-[#FFBF23] px-5 py-4 text-[#000000]"
              >
                <div className="flex items-start gap-3">
                  <Info className="mt-1 h-5 w-5 shrink-0 text-[#0B1F3A]" aria-hidden="true" />
                  <p className="text-sm font-bold leading-[1.7] text-[#000000]">
                    {DEMO_DISCLAIMER_FULL}
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <DemoArtwork
                slug={demo.slug}
                theme="dark"
                className="mx-auto w-full max-w-[420px] h-auto"
              />
            </div>
          </div>

          {/* Dark-adapted visual workflow diagram */}
          <DemoWorkflowDiagram caption={demo.diagramCaption} theme="dark" />
        </div>
      </section>

      {/* DARK NAVY FRAMED WALKTHROUGH — Six clear numbered step cards */}
      <div className="mx-auto max-w-6xl space-y-6 px-4 py-10 sm:space-y-8 sm:px-6 sm:py-14 lg:px-8">
        {/* STEP 1 & STEP 2 */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* 1. The problem */}
          <section
            aria-labelledby="step-1-heading"
            className="flex h-full flex-col rounded-[24px] border-2 border-[#20A4E2]/35 bg-[#FFFFFF] p-7 text-[#000000] sm:p-8"
          >
            <div className="mb-4 flex items-center gap-3.5">
              <StepBadge number="01" />
              <h2
                id="step-1-heading"
                className="text-2xl font-black leading-[1.25] tracking-tight text-[#0B1F3A]"
              >
                1. The problem
              </h2>
            </div>
            <div className="mb-5 h-1 w-12 rounded-full bg-[#FFBF23]" aria-hidden="true" />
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
          </section>

          {/* 2. What we noticed */}
          <section
            aria-labelledby="step-2-heading"
            className="flex h-full flex-col rounded-[24px] border-2 border-[#20A4E2]/35 bg-[#FFFFFF] p-7 text-[#000000] sm:p-8"
          >
            <div className="mb-4 flex items-center gap-3.5">
              <StepBadge number="02" />
              <h2
                id="step-2-heading"
                className="text-2xl font-black leading-[1.25] tracking-tight text-[#0B1F3A]"
              >
                2. What we noticed
              </h2>
            </div>
            <div className="mb-5 h-1 w-12 rounded-full bg-[#FFBF23]" aria-hidden="true" />
            <p className="mb-5 text-base leading-[1.85] text-[#000000] sm:text-[17px]">
              {demo.step2Noticed.intro}
            </p>
            <ul className="space-y-3 text-base leading-[1.8] text-[#000000]">
              {demo.step2Noticed.points.map((point) => (
                <li key={point} className="flex items-start gap-3">
                  <span
                    className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[#20A4E2]"
                    aria-hidden="true"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* STEP 3: SOLUTION SETUP */}
        <section
          aria-labelledby="step-3-heading"
          className="rounded-[24px] border-2 border-[#20A4E2]/35 bg-[#FFFFFF] p-7 text-[#000000] sm:p-9"
        >
          <div className="mb-4 flex items-center gap-3.5">
            <StepBadge number="03" />
            <h2
              id="step-3-heading"
              className="text-2xl font-black leading-[1.25] tracking-tight text-[#0B1F3A] sm:text-3xl"
            >
              3. Solution setup
            </h2>
          </div>
          <div className="mb-5 h-1 w-12 rounded-full bg-[#FFBF23]" aria-hidden="true" />
          <p className="mb-7 max-w-3xl text-base leading-[1.85] text-[#000000] sm:text-[17px]">
            {demo.step3Setup.intro}
          </p>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {demo.step3Setup.agreements.map((item) => (
              <div key={item.label} className="rounded-2xl bg-[#EAF4FD] p-5 sm:p-6">
                <h3 className="mb-2 text-lg font-bold leading-[1.3] text-[#0B1F3A]">
                  {item.label}
                </h3>
                <p className="text-base leading-[1.8] text-[#000000]">{item.detail}</p>
              </div>
            ))}
          </div>
        </section>

        {/* STEP 4: TRY THE DEMO (GUIDED INTERACTIVE) */}
        <section
          id="try-demo"
          aria-labelledby="step-4-heading"
          className="rounded-[24px] border-2 border-[#FFBF23] bg-[#FFFFFF] p-7 text-[#000000] sm:p-9"
        >
          <div className="mb-4 flex items-center gap-3.5">
            <StepBadge number="04" />
            <h2
              id="step-4-heading"
              className="text-2xl font-black leading-[1.25] tracking-tight text-[#0B1F3A] sm:text-3xl"
            >
              4. Try the demo
            </h2>
          </div>
          <div className="mb-5 h-1 w-12 rounded-full bg-[#FFBF23]" aria-hidden="true" />
          <p className="mb-5 max-w-3xl text-base leading-[1.85] text-[#000000] sm:text-[17px]">
            {demo.step4TryIntro}
          </p>

          <div
            role="note"
            className="mb-6 rounded-2xl bg-[#FFBF23] px-5 py-3.5 text-sm font-bold leading-[1.65] text-[#000000]"
          >
            {DEMO_DISCLAIMER_FULL}
          </div>

          <DemoInteractiveWidget slug={slug} variant="guided" />
        </section>

        {/* STEP 5: HUMAN APPROVAL & GUARDRAILS */}
        <section
          aria-labelledby="step-5-heading"
          className="rounded-[24px] border-2 border-[#20A4E2]/35 bg-[#FFFFFF] p-7 text-[#000000] sm:p-9"
        >
          <div className="mb-4 flex items-center gap-3.5">
            <StepBadge number="05" />
            <h2
              id="step-5-heading"
              className="text-2xl font-black leading-[1.25] tracking-tight text-[#0B1F3A] sm:text-3xl"
            >
              5. Human approval &amp; guardrails
            </h2>
          </div>
          <div className="mb-5 h-1 w-12 rounded-full bg-[#FFBF23]" aria-hidden="true" />
          <p className="mb-7 max-w-3xl text-base leading-[1.85] text-[#000000] sm:text-[17px]">
            People stay in control at every decision point. Here is what a human reviews, what the
            workflow must never do alone, and when to stop and escalate.
          </p>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            <div className="flex h-full flex-col rounded-2xl border border-[#20A4E2] bg-[#FFFFFF] p-6">
              <div className="mb-4 flex items-center gap-2.5">
                <ShieldCheck className="h-5 w-5 shrink-0 text-[#20A4E2]" aria-hidden="true" />
                <h3 className="text-lg font-bold leading-[1.3] text-[#0B1F3A]">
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

            <div className="flex h-full flex-col rounded-2xl bg-[#FFBF23] p-6">
              <div className="mb-4 flex items-center gap-2.5">
                <Minus className="h-5 w-5 shrink-0 text-[#0B1F3A]" aria-hidden="true" />
                <h3 className="text-lg font-bold leading-[1.3] text-[#0B1F3A]">
                  Never done automatically
                </h3>
              </div>
              <ul className="space-y-3 text-sm leading-[1.8] text-[#000000] sm:text-base">
                {demo.step5Guardrails.neverAutonomous.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span
                      className="mt-1 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#0B1F3A] text-[#FFFFFF]"
                      aria-hidden="true"
                    >
                      <Minus className="h-3 w-3" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex h-full flex-col rounded-2xl bg-[#EAF4FD] p-6">
              <div className="mb-4 flex items-center gap-2.5">
                <AlertTriangle className="h-5 w-5 shrink-0 text-[#20A4E2]" aria-hidden="true" />
                <h3 className="text-lg font-bold leading-[1.3] text-[#0B1F3A]">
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
        </section>

        {/* STEP 6: RESULT / METRIC TO MEASURE */}
        <section
          aria-labelledby="step-6-heading"
          className="rounded-[24px] border-2 border-[#20A4E2]/35 bg-[#FFFFFF] p-7 text-[#000000] sm:p-9"
        >
          <div className="mb-4 flex items-center gap-3.5">
            <StepBadge number="06" />
            <h2
              id="step-6-heading"
              className="text-2xl font-black leading-[1.25] tracking-tight text-[#0B1F3A] sm:text-3xl"
            >
              6. Result / metric to measure
            </h2>
          </div>
          <div className="mb-5 h-1 w-12 rounded-full bg-[#FFBF23]" aria-hidden="true" />
          <p className="mb-4 max-w-3xl text-base leading-[1.85] text-[#000000] sm:text-[17px]">
            {demo.step6Result.expectedOutcome}
          </p>
          <p className="mb-6 max-w-3xl text-base font-bold leading-[1.75] text-[#0B1F3A]">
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
        </section>

        {/* PLAYGROUND — Distinct dark-navy hands-on test area with amber frame */}
        <section
          id="playground"
          aria-labelledby="playground-heading"
          className="rounded-[24px] border-2 border-[#FFBF23] bg-[#122B4D] p-6 text-[#FFFFFF] sm:p-9"
        >
          <p className="mb-2 text-xs font-bold uppercase tracking-wider text-[#FFBF23]">
            Hands-on test area · Sample data only · Runs in your browser
          </p>
          <h2
            id="playground-heading"
            className="mb-3 text-2xl font-black leading-[1.25] tracking-tight text-[#FFFFFF] sm:text-3xl"
          >
            Playground — try it yourself
          </h2>
          <div className="mb-5 h-1 w-16 rounded-full bg-[#FFBF23]" aria-hidden="true" />
          <p className="mb-6 max-w-3xl text-base leading-[1.85] text-[#EAF4FD] sm:text-[17px]">
            Test {demo.name} freely with your own fictional text or edge cases — this workspace
            runs independently from Step 4 above so you can experiment, clear, and reload sample
            data as often as you like.
          </p>

          <div
            role="note"
            className="mb-6 rounded-2xl bg-[#FFBF23] px-5 py-3.5 text-sm font-bold leading-[1.65] text-[#000000]"
          >
            {DEMO_DISCLAIMER_FULL}
          </div>

          <DemoInteractiveWidget slug={slug} variant="playground" />
        </section>
      </div>

      {/* FINAL PILOT CTA + CROSS-LINKS — Dark navy (#0B1F3A) band with amber accents */}
      <section
        aria-labelledby="demo-detail-cta-heading"
        className="border-t-4 border-[#FFBF23] bg-[#0B1F3A] pt-12 pb-16 text-[#FFFFFF] sm:pt-14 sm:pb-20"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="mb-2 text-xs font-bold uppercase tracking-wider text-[#FFBF23]">
              Next step · 4-week fixed-price pilot
            </p>
            <h2
              id="demo-detail-cta-heading"
              className="mb-3 text-3xl font-black leading-[1.25] tracking-tight text-[#FFFFFF] sm:text-4xl"
            >
              {demo.pilotCtaHeading}
            </h2>
            <p className="mb-8 text-base font-normal leading-[1.85] text-[#EAF4FD] sm:text-[17px]">
              {demo.pilotCtaBody}
            </p>

            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <a
                href={sitePath('/pilot')}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigatePilot();
                }}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#FFBF23] px-7 py-3 text-xs font-bold uppercase tracking-wider text-[#000000] transition-colors duration-150 hover:bg-[#FFFFFF] focus-visible:outline-[#FFBF23]"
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
                className="inline-flex min-h-[48px] items-center justify-center gap-2 whitespace-nowrap rounded-full border-2 border-[#20A4E2] bg-transparent px-7 py-3 text-xs font-bold uppercase tracking-wider text-[#FFFFFF] transition-colors duration-150 hover:bg-[#20A4E2] focus-visible:outline-[#FFBF23]"
              >
                <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Back to all demos</span>
              </a>
            </div>

            <p className="mt-6 text-base leading-[1.85] text-[#EAF4FD]">
              Want to talk through your own workflow? Email us at{' '}
              <a
                href={`mailto:${SITE_CONFIG.contactEmail}`}
                className="font-bold text-[#FFBF23] underline decoration-[#FFBF23] decoration-2 underline-offset-4 transition-colors hover:text-[#FFFFFF] hover:decoration-[#FFFFFF] focus-visible:outline-[#FFBF23]"
              >
                {SITE_CONFIG.contactEmail}
              </a>
              .
            </p>
          </div>

          {/* Cross-links to the other three demos */}
          <div className="mt-10 border-t border-[#20A4E2]/30 pt-8">
            <h3 className="mb-4 text-xs font-bold uppercase tracking-wider text-[#FFBF23]">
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
                  className="group flex items-center justify-between gap-3 rounded-2xl border border-[#20A4E2]/40 bg-[#122B4D] px-5 py-4 text-[#FFFFFF] transition-colors duration-150 hover:border-[#FFBF23] hover:bg-[#FFBF23] hover:text-[#000000] focus-visible:outline-[#FFBF23]"
                >
                  <span className="text-sm font-bold leading-[1.35]">{other.name}</span>
                  <ArrowRight
                    className="h-4 w-4 shrink-0 text-[#FFBF23] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-[#000000]"
                    aria-hidden="true"
                  />
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
