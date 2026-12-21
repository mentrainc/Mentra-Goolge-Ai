import { useEffect, useState, type ReactNode } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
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
import { DemoHeroScene } from '../components/DemoHeroScenes';
import { DemoInteractiveWidget } from '../components/DemoWidgets';

interface DemoDetailPageProps {
  slug: DemoSlug;
  onNavigateDemos: () => void;
  onNavigateDemo: (routePath: string) => void;
  onNavigatePilot: () => void;
}

const JOURNEY_STEPS = [
  { id: 'step-problem', number: '01', shortLabel: 'Problem' },
  { id: 'step-noticed', number: '02', shortLabel: 'Noticed' },
  { id: 'step-solution', number: '03', shortLabel: 'Solution' },
  { id: 'step-approval', number: '04', shortLabel: 'Approval' },
  { id: 'step-result', number: '05', shortLabel: 'Result' },
  { id: 'step-playground', number: '06', shortLabel: 'Playground' },
] as const;

const PROGRESS_WIDTH_CLASSES = [
  'w-1/6',
  'w-2/6',
  'w-3/6',
  'w-4/6',
  'w-5/6',
  'w-full',
] as const;

interface ConnectedStepRowProps {
  index: number;
  id: string;
  number: string;
  shortLabel: string;
  activeStep: number;
  isLast: boolean;
  onJump: (index: number, id: string) => void;
  children: ReactNode;
}

function ConnectedStepRow({
  index,
  id,
  number,
  shortLabel,
  activeStep,
  isLast,
  onJump,
  children,
}: ConnectedStepRowProps) {
  const isActive = index === activeStep;
  const isCompleted = index < activeStep;
  const isReached = index <= activeStep;

  return (
    <div id={id} className="scroll-mt-24 lg:flex lg:items-stretch">
      {/* Desktop Left Vertical Stepper Rail + Node + Horizontal Connector */}
      <div className="hidden lg:flex lg:w-52 lg:shrink-0 lg:items-stretch">
        {/* Short step label aligned with node */}
        <div className="flex w-24 shrink-0 justify-end pr-3 pt-9">
          <a
            href={`#${id}`}
            aria-current={isActive ? 'step' : undefined}
            onClick={(e) => {
              e.preventDefault();
              onJump(index, id);
            }}
            className={`h-fit whitespace-nowrap rounded-md px-1.5 py-1 text-right text-xs font-bold uppercase tracking-wider transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFBF23] ${
              isActive
                ? 'text-[#FFBF23]'
                : isCompleted
                  ? 'text-[#FFFFFF] hover:text-[#FFBF23]'
                  : 'text-[#EAF4FD]/70 hover:text-[#FFFFFF]'
            }`}
          >
            {shortLabel}
          </a>
        </div>

        {/* Continuous vertical progress line + numbered node */}
        <div className="relative flex w-11 shrink-0 flex-col items-center">
          {/* Upper vertical track segment connecting from previous step */}
          <div
            aria-hidden="true"
            className={`w-1 ${index === 0 ? 'h-8 bg-transparent' : `h-8 ${isReached ? 'bg-[#FFBF23]' : 'bg-[#20A4E2]/35'}`}`}
          />

          {/* Numbered node (also clickable anchor for keyboard/pointer accessibility) */}
          <a
            href={`#${id}`}
            aria-label={`Jump to step ${index + 1}: ${shortLabel}`}
            tabIndex={-1}
            onClick={(e) => {
              e.preventDefault();
              onJump(index, id);
            }}
            className={`relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-sm font-black tabular-nums transition-colors ${
              isActive
                ? 'bg-[#FFBF23] text-[#0B1F3A] ring-4 ring-[#FFBF23]/30'
                : isCompleted
                  ? 'bg-[#FFBF23] text-[#0B1F3A]'
                  : 'border-2 border-[#20A4E2]/60 bg-[#122B4D] text-[#EAF4FD] hover:border-[#FFBF23]'
            }`}
          >
            {number}
          </a>

          {/* Lower vertical track segment continuing into next step */}
          {!isLast && (
            <div
              aria-hidden="true"
              className={`w-1 flex-1 transition-colors duration-200 ${
                isCompleted ? 'bg-[#FFBF23]' : 'bg-[#20A4E2]/35'
              }`}
            />
          )}
        </div>

        {/* Horizontal connector arm tying the node visually into its step card */}
        <div className="flex flex-1 items-start pt-[52px]" aria-hidden="true">
          <div
            className={`h-0.5 w-full transition-colors duration-200 ${
              isReached ? 'bg-[#FFBF23]' : 'bg-[#20A4E2]/45'
            }`}
          />
        </div>
      </div>

      {/* Step Card Content */}
      <div className={`min-w-0 flex-1 ${isLast ? '' : 'lg:pb-8'}`}>
        {children}

        {/* Mobile/Tablet vertical connector between consecutive step cards */}
        {!isLast && (
          <div className="flex justify-center py-2 lg:hidden" aria-hidden="true">
            <div
              className={`h-6 w-1 rounded-full transition-colors duration-200 ${
                isCompleted ? 'bg-[#FFBF23]' : 'bg-[#20A4E2]/45'
              }`}
            />
          </div>
        )}
      </div>
    </div>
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
  const [activeStep, setActiveStep] = useState(0);

  // Track active step smoothly as the reader scrolls through sections 1-6
  useEffect(() => {
    setActiveStep(0);

    const updateActiveFromScroll = () => {
      const triggerY = Math.min(260, window.innerHeight * 0.35);
      let current = 0;

      for (let i = 0; i < JOURNEY_STEPS.length; i += 1) {
        const el = document.getElementById(JOURNEY_STEPS[i].id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= triggerY) {
          current = i;
        }
      }

      // If near the bottom of the page, highlight the final Playground step
      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 160
      ) {
        current = JOURNEY_STEPS.length - 1;
      }

      setActiveStep(current);
    };

    updateActiveFromScroll();
    window.addEventListener('scroll', updateActiveFromScroll, { passive: true });
    return () => window.removeEventListener('scroll', updateActiveFromScroll);
  }, [slug]);

  const handleJumpToStep = (index: number, id: string) => {
    setActiveStep(index);
    const target = document.getElementById(id);
    if (!target) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    target.scrollIntoView({
      behavior: prefersReduced ? 'auto' : 'smooth',
      block: 'start',
    });
  };

  return (
    <div className="bg-[#0B1F3A]">
      {/* HERO — Dark navy (#0B1F3A) band with amber accents */}
      <section className="overflow-x-clip border-b-4 border-[#FFBF23] bg-[#0B1F3A] pt-8 pb-10 text-[#FFFFFF] sm:pt-11 sm:pb-12">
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

          <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-6">
              <p className="mb-2 text-xs font-bold uppercase tracking-wider text-[#FFBF23]">
                Demo {demo.order} of {DEMO_LIST.length} · Sample data only · Runs in your browser
              </p>

              <h1 className="mb-3 text-3xl font-black leading-[1.25] tracking-tight text-[#FFFFFF] sm:text-4xl lg:text-[2.75rem]">
                {demo.name}
              </h1>

              <div className="mb-5 h-1 w-16 rounded-full bg-[#FFBF23]" aria-hidden="true" />

              <p className="mb-4 text-base font-normal leading-[1.85] text-[#EAF4FD] sm:text-[18px]">
                {demo.heroPromise}
              </p>

              {/* Subtle italic disclaimer line directly on the dark navy hero (no box) */}
              <p
                role="note"
                aria-label="Demo privacy and human review notice"
                className="max-w-2xl text-xs font-normal italic leading-[1.65] text-[#EAF4FD]/90 sm:text-[13px]"
              >
                {DEMO_DISCLAIMER_FULL}
              </p>
            </div>

            <div className="lg:col-span-6">
              <DemoHeroScene
                slug={demo.slug}
                className="mx-auto h-auto w-full max-w-[480px] lg:max-w-[540px]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CONNECTED 1-6 WALKTHROUGH — Vertical stepper + connected cards */}
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        {/* Compact Horizontal Progress Stepper for Mobile & Tablet (<lg) */}
        <nav
          aria-label="Demo walkthrough steps"
          className="mb-6 rounded-2xl border border-[#20A4E2]/40 bg-[#122B4D] p-3.5 lg:hidden"
        >
          <div className="mb-2.5 flex items-center justify-between text-xs text-[#EAF4FD]">
            <span className="font-bold uppercase tracking-wider text-[#FFBF23]">
              Step {activeStep + 1} of {JOURNEY_STEPS.length}
            </span>
            <span className="font-bold text-[#FFFFFF]">
              {JOURNEY_STEPS[activeStep].shortLabel}
            </span>
          </div>

          <div
            aria-hidden="true"
            className="mb-3 h-1.5 w-full overflow-hidden rounded-full bg-[#0B1F3A]"
          >
            <div
              className={`h-full rounded-full bg-[#FFBF23] transition-all duration-200 ${PROGRESS_WIDTH_CLASSES[activeStep]}`}
            />
          </div>

          <ol className="grid grid-cols-3 gap-1.5 sm:grid-cols-6">
            {JOURNEY_STEPS.map((step, index) => {
              const isActive = index === activeStep;
              const isCompleted = index < activeStep;
              return (
                <li key={step.id}>
                  <a
                    href={`#${step.id}`}
                    aria-current={isActive ? 'step' : undefined}
                    onClick={(e) => {
                      e.preventDefault();
                      handleJumpToStep(index, step.id);
                    }}
                    className={`flex min-h-[40px] items-center justify-center gap-1 rounded-xl px-2 py-1.5 text-[11px] font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFBF23] ${
                      isActive
                        ? 'bg-[#FFBF23] text-[#0B1F3A]'
                        : isCompleted
                          ? 'border border-[#FFBF23]/60 bg-[#0B1F3A] text-[#FFBF23]'
                          : 'border border-[#20A4E2]/35 bg-[#0B1F3A] text-[#EAF4FD] hover:border-[#FFBF23]'
                    }`}
                  >
                    <span className="tabular-nums">{index + 1}.</span>
                    <span className="truncate">{step.shortLabel}</span>
                  </a>
                </li>
              );
            })}
          </ol>
        </nav>

        {/* Desktop Landmark & Connected Vertical Stepper Flow */}
        <div aria-label="Step-by-step workflow journey">
          {/* STEP 1: THE PROBLEM */}
          <ConnectedStepRow
            index={0}
            id={JOURNEY_STEPS[0].id}
            number={JOURNEY_STEPS[0].number}
            shortLabel={JOURNEY_STEPS[0].shortLabel}
            activeStep={activeStep}
            isLast={false}
            onJump={handleJumpToStep}
          >
            <section
              aria-labelledby="step-1-heading"
              className={`rounded-[24px] border-2 bg-[#FFFFFF] p-6 text-[#000000] transition-colors sm:p-8 ${
                activeStep === 0 ? 'border-[#FFBF23]' : 'border-[#20A4E2]/35'
              }`}
            >
              <div className="mb-3 flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#FFBF23] text-xs font-black tabular-nums text-[#0B1F3A] lg:hidden"
                >
                  01
                </span>
                <h2
                  id="step-1-heading"
                  className="text-2xl font-black leading-[1.25] tracking-tight text-[#0B1F3A] sm:text-3xl"
                >
                  1. The problem
                </h2>
              </div>
              <div className="mb-5 h-1 w-12 rounded-full bg-[#FFBF23]" aria-hidden="true" />
              <p className="mb-5 max-w-3xl text-base leading-[1.85] text-[#000000] sm:text-[17px]">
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
          </ConnectedStepRow>

          {/* STEP 2: WHAT WE NOTICED */}
          <ConnectedStepRow
            index={1}
            id={JOURNEY_STEPS[1].id}
            number={JOURNEY_STEPS[1].number}
            shortLabel={JOURNEY_STEPS[1].shortLabel}
            activeStep={activeStep}
            isLast={false}
            onJump={handleJumpToStep}
          >
            <section
              aria-labelledby="step-2-heading"
              className={`rounded-[24px] border-2 bg-[#FFFFFF] p-6 text-[#000000] transition-colors sm:p-8 ${
                activeStep === 1 ? 'border-[#FFBF23]' : 'border-[#20A4E2]/35'
              }`}
            >
              <div className="mb-3 flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#FFBF23] text-xs font-black tabular-nums text-[#0B1F3A] lg:hidden"
                >
                  02
                </span>
                <h2
                  id="step-2-heading"
                  className="text-2xl font-black leading-[1.25] tracking-tight text-[#0B1F3A] sm:text-3xl"
                >
                  2. What we noticed
                </h2>
              </div>
              <div className="mb-5 h-1 w-12 rounded-full bg-[#FFBF23]" aria-hidden="true" />
              <p className="mb-5 max-w-3xl text-base leading-[1.85] text-[#000000] sm:text-[17px]">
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
          </ConnectedStepRow>

          {/* STEP 3: SOLUTION SETUP */}
          <ConnectedStepRow
            index={2}
            id={JOURNEY_STEPS[2].id}
            number={JOURNEY_STEPS[2].number}
            shortLabel={JOURNEY_STEPS[2].shortLabel}
            activeStep={activeStep}
            isLast={false}
            onJump={handleJumpToStep}
          >
            <section
              aria-labelledby="step-3-heading"
              className={`rounded-[24px] border-2 bg-[#FFFFFF] p-6 text-[#000000] transition-colors sm:p-8 ${
                activeStep === 2 ? 'border-[#FFBF23]' : 'border-[#20A4E2]/35'
              }`}
            >
              <div className="mb-3 flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#FFBF23] text-xs font-black tabular-nums text-[#0B1F3A] lg:hidden"
                >
                  03
                </span>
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
          </ConnectedStepRow>

          {/* STEP 4: HUMAN APPROVAL & GUARDRAILS */}
          <ConnectedStepRow
            index={3}
            id={JOURNEY_STEPS[3].id}
            number={JOURNEY_STEPS[3].number}
            shortLabel={JOURNEY_STEPS[3].shortLabel}
            activeStep={activeStep}
            isLast={false}
            onJump={handleJumpToStep}
          >
            <section
              aria-labelledby="step-4-heading"
              className={`rounded-[24px] border-2 bg-[#FFFFFF] p-6 text-[#000000] transition-colors sm:p-8 ${
                activeStep === 3 ? 'border-[#FFBF23]' : 'border-[#20A4E2]/35'
              }`}
            >
              <div className="mb-3 flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#FFBF23] text-xs font-black tabular-nums text-[#0B1F3A] lg:hidden"
                >
                  04
                </span>
                <h2
                  id="step-4-heading"
                  className="text-2xl font-black leading-[1.25] tracking-tight text-[#0B1F3A] sm:text-3xl"
                >
                  4. Human approval &amp; guardrails
                </h2>
              </div>
              <div className="mb-5 h-1 w-12 rounded-full bg-[#FFBF23]" aria-hidden="true" />
              <p className="mb-7 max-w-3xl text-base leading-[1.85] text-[#000000] sm:text-[17px]">
                People stay in control at every decision point. Here is what a human reviews, what
                the workflow must never do alone, and when to stop and escalate.
              </p>

              <div className="grid grid-cols-1 gap-5 xl:grid-cols-3">
                <div className="flex h-full flex-col rounded-2xl border border-[#20A4E2] bg-[#FFFFFF] p-5 sm:p-6">
                  <div className="mb-4 flex items-center gap-2.5">
                    <ShieldCheck className="h-5 w-5 shrink-0 text-[#20A4E2]" aria-hidden="true" />
                    <h3 className="text-lg font-bold leading-[1.3] text-[#0B1F3A]">
                      What a person checks
                    </h3>
                  </div>
                  <ul className="space-y-3 text-sm leading-[1.8] text-[#000000] sm:text-base">
                    {demo.step4Guardrails.humanChecks.map((item) => (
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

                <div className="flex h-full flex-col rounded-2xl bg-[#FFBF23] p-5 sm:p-6">
                  <div className="mb-4 flex items-center gap-2.5">
                    <Minus className="h-5 w-5 shrink-0 text-[#0B1F3A]" aria-hidden="true" />
                    <h3 className="text-lg font-bold leading-[1.3] text-[#0B1F3A]">
                      Never done automatically
                    </h3>
                  </div>
                  <ul className="space-y-3 text-sm leading-[1.8] text-[#000000] sm:text-base">
                    {demo.step4Guardrails.neverAutonomous.map((item) => (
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

                <div className="flex h-full flex-col rounded-2xl bg-[#EAF4FD] p-5 sm:p-6">
                  <div className="mb-4 flex items-center gap-2.5">
                    <AlertTriangle className="h-5 w-5 shrink-0 text-[#20A4E2]" aria-hidden="true" />
                    <h3 className="text-lg font-bold leading-[1.3] text-[#0B1F3A]">
                      When to escalate or stop
                    </h3>
                  </div>
                  <ul className="space-y-3 text-sm leading-[1.8] text-[#000000] sm:text-base">
                    {demo.step4Guardrails.escalateWhen.map((item) => (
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
          </ConnectedStepRow>

          {/* STEP 5: RESULT / METRIC TO MEASURE */}
          <ConnectedStepRow
            index={4}
            id={JOURNEY_STEPS[4].id}
            number={JOURNEY_STEPS[4].number}
            shortLabel={JOURNEY_STEPS[4].shortLabel}
            activeStep={activeStep}
            isLast={false}
            onJump={handleJumpToStep}
          >
            <section
              aria-labelledby="step-5-heading"
              className={`rounded-[24px] border-2 bg-[#FFFFFF] p-6 text-[#000000] transition-colors sm:p-8 ${
                activeStep === 4 ? 'border-[#FFBF23]' : 'border-[#20A4E2]/35'
              }`}
            >
              <div className="mb-3 flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#FFBF23] text-xs font-black tabular-nums text-[#0B1F3A] lg:hidden"
                >
                  05
                </span>
                <h2
                  id="step-5-heading"
                  className="text-2xl font-black leading-[1.25] tracking-tight text-[#0B1F3A] sm:text-3xl"
                >
                  5. Result / metric to measure
                </h2>
              </div>
              <div className="mb-5 h-1 w-12 rounded-full bg-[#FFBF23]" aria-hidden="true" />
              <p className="mb-4 max-w-3xl text-base leading-[1.85] text-[#000000] sm:text-[17px]">
                {demo.step5Result.expectedOutcome}
              </p>
              <p className="mb-6 max-w-3xl text-base font-bold leading-[1.75] text-[#0B1F3A]">
                {demo.step5Result.metricsNote}
              </p>

              <ul className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {demo.step5Result.metrics.map((metric) => (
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
          </ConnectedStepRow>

          {/* STEP 6: PLAYGROUND — SINGLE INTERACTIVE DEMO AT THE END */}
          <ConnectedStepRow
            index={5}
            id={JOURNEY_STEPS[5].id}
            number={JOURNEY_STEPS[5].number}
            shortLabel={JOURNEY_STEPS[5].shortLabel}
            activeStep={activeStep}
            isLast={true}
            onJump={handleJumpToStep}
          >
            <section
              aria-labelledby="step-6-heading"
              className="rounded-[24px] border-2 border-[#FFBF23] bg-[#122B4D] p-6 text-[#FFFFFF] sm:p-8"
            >
              <p className="mb-2 text-xs font-bold uppercase tracking-wider text-[#FFBF23]">
                Hands-on test area · Sample data only · Runs in your browser
              </p>
              <div className="mb-3 flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#FFBF23] text-xs font-black tabular-nums text-[#0B1F3A] lg:hidden"
                >
                  06
                </span>
                <h2
                  id="step-6-heading"
                  className="text-2xl font-black leading-[1.25] tracking-tight text-[#FFFFFF] sm:text-3xl"
                >
                  6. Playground — try it yourself
                </h2>
              </div>
              <div className="mb-5 h-1 w-16 rounded-full bg-[#FFBF23]" aria-hidden="true" />
              <p className="mb-5 max-w-3xl text-base leading-[1.85] text-[#EAF4FD] sm:text-[17px]">
                {demo.step6PlaygroundIntro}
              </p>

              <div className="mb-6 flex flex-wrap items-center gap-3">
                <a
                  href={demo.deployedUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Try the deployed ${demo.name} demo (opens in a new tab)`}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#20A4E2] px-6 py-3 text-xs font-bold uppercase tracking-wider text-[#FFFFFF] transition-colors duration-150 hover:bg-[#FFBF23] hover:text-[#000000] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFBF23]"
                >
                  <span>Try the deployed {demo.name} demo</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </a>
              </div>

              <div
                role="note"
                className="mb-6 rounded-2xl bg-[#FFBF23] px-5 py-3.5 text-sm font-bold leading-[1.65] text-[#000000]"
              >
                {DEMO_DISCLAIMER_FULL}
              </div>

              <DemoInteractiveWidget slug={slug} />
            </section>
          </ConnectedStepRow>
        </div>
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
