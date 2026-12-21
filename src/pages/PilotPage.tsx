import { ArrowRight, ArrowUpRight, Check, Minus } from 'lucide-react';
import { PAGE_BANNERS } from '../config/banners';
import { sitePath } from '../config/site';
import { PageBanner } from '../components/PageBanner';
import { SectionBackdrop } from '../components/SectionBackdrop';

interface PilotPageProps {
  onNavigateHome: () => void;
  onNavigateContact: () => void;
  onNavigateFreeResources: () => void;
}

interface PilotWeek {
  week: string;
  title: string;
  description: string;
}

const PILOT_WEEKS: readonly PilotWeek[] = [
  {
    week: 'Week 1',
    title: 'Map the workflow',
    description:
      'Map the current workflow end to end, agree on the one step to remove, and set the data rules — what data can be used, where it lives, and who can access it.',
  },
  {
    week: 'Week 2',
    title: 'Build',
    description:
      'Build the AI tool or agent for that one workflow, with clear human approval points before any important action is taken.',
  },
  {
    week: 'Week 3',
    title: 'Test',
    description:
      'Test with real cases from your work; check errors and failure modes, running cost, and security and access controls; fix what testing reveals.',
  },
  {
    week: 'Week 4',
    title: 'Handover',
    description:
      'Hand over the working tool with a simple written guide and training for the people who will use it, and measure the result — the step removed and the time saved compared with before.',
  },
];

const INCLUDED_ITEMS: readonly string[] = [
  'Workflow mapping and data rules',
  'One AI tool or agent for one workflow',
  'Human approval points before important actions',
  'Testing with real cases, including error, cost, and security checks',
  'A simple written handover guide',
  'Training for the people who will use it',
  'A before-and-after measure of the step removed and time saved',
];

const NOT_INCLUDED_ITEMS: readonly string[] = [
  'Additional workflows or departments',
  'Replacing core business systems',
  'Large new integrations beyond what the one workflow needs',
  'Unlimited revisions or open-ended scope changes',
  'Ongoing support after handover unless separately agreed',
];

export function PilotPage({
  onNavigateHome,
  onNavigateContact,
  onNavigateFreeResources,
}: PilotPageProps) {
  return (
    <>
      <PageBanner
        banner={PAGE_BANNERS.pilot}
        breadcrumbs={[
          { label: 'Home', href: sitePath('/'), onClick: onNavigateHome },
          { label: 'Pilot' },
        ]}
        eyebrow="4-week fixed-price pilot"
        title="One-Workflow AI Pilot"
        subtitle="One workflow. One real step removed from your week."
      />

      {/* 1. OVERVIEW — Pure white (#FFFFFF) band */}
      <section className="relative overflow-hidden bg-[#FFFFFF] pt-8 pb-12 sm:pt-10 sm:pb-16">
        <SectionBackdrop variant="on-white-right" />
        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="mb-6 rounded-2xl bg-[#FFBF23] px-5 py-4">
              <p className="text-base font-bold leading-[1.6] text-[#000000] sm:text-[17px]">
                A 4-week pilot at a fixed price agreed before we start.
              </p>
            </div>

            <p className="mb-8 text-base font-normal leading-[1.85] text-[#000000] sm:text-[17px]">
              Built for small and mid-sized businesses, operations teams, and public-sector groups
              that want proof before buying more AI licences. The pilot focuses on{' '}
              <strong className="font-bold">one workflow only</strong> — with people kept firmly in
              control through clear human approval points before any important action is taken.
            </p>

            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <a
                href={sitePath('/contact')}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigateContact();
                }}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#20A4E2] px-7 py-3 text-xs font-bold uppercase tracking-wider text-[#FFFFFF] transition-colors duration-150 hover:bg-[#000000]"
              >
                <span>Book a conversation</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>

              <a
                href={sitePath('/free-resources')}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigateFreeResources();
                }}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#FFBF23] px-7 py-3 text-xs font-bold uppercase tracking-wider text-[#000000] transition-colors duration-150 hover:bg-[#000000] hover:text-[#FFFFFF]"
              >
                <span>Explore free resources</span>
                <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. FOUR-WEEK PLAN — Full-bleed Amber Yellow (#FFBF23) band, 4 flat white week cards */}
      <section
        id="four-week-plan"
        aria-labelledby="four-week-plan-heading"
        className="relative overflow-hidden bg-[#FFBF23] pt-12 pb-16 sm:pt-14 sm:pb-20"
      >
        <SectionBackdrop variant="on-yellow" />
        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 max-w-4xl">
            <h2
              id="four-week-plan-heading"
              className="mb-2 text-3xl font-black leading-[1.25] tracking-tight text-[#000000] sm:text-4xl"
            >
              The 4-week plan
            </h2>
            <p className="text-base leading-[1.85] text-[#000000] sm:text-[17px]">
              Four clear stages from mapping your current process to handing over a tested tool and
              measuring the time saved.
            </p>
          </div>

          <ol className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {PILOT_WEEKS.map((item) => (
              <li
                key={item.week}
                className="flex h-full flex-col rounded-[24px] bg-[#FFFFFF] p-7 sm:p-8"
              >
                <span className="inline-flex w-fit items-center rounded-full bg-[#20A4E2] px-4 py-1 text-xs font-bold uppercase tracking-wider text-[#FFFFFF]">
                  {item.week}
                </span>
                <h3 className="mt-4 mb-3 text-xl font-bold leading-[1.25] tracking-tight text-[#000000]">
                  {item.week} — {item.title}
                </h3>
                <p className="text-base font-normal leading-[1.85] text-[#000000] sm:text-[17px]">
                  {item.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 3. INCLUDED / NOT INCLUDED — Full-bleed White (#FFFFFF) band */}
      <section
        id="pilot-scope"
        aria-labelledby="pilot-scope-heading"
        className="relative overflow-hidden bg-[#FFFFFF] pt-12 pb-16 sm:pt-14 sm:pb-20"
      >
        <SectionBackdrop variant="on-white-left" />
        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 max-w-4xl">
            <h2
              id="pilot-scope-heading"
              className="mb-2 text-3xl font-black leading-[1.25] tracking-tight text-[#20A4E2] sm:text-4xl"
            >
              What is included — and what is not
            </h2>
            <p className="text-base leading-[1.85] text-[#000000] sm:text-[17px]">
              Keeping the scope tight protects your time, keeps the fixed price predictable, and
              proves value on one real workflow first.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {/* Included List */}
            <div className="flex h-full flex-col rounded-[24px] border border-[#20A4E2] bg-[#FFFFFF] p-7 sm:p-8">
              <h3 className="mb-5 text-xl font-bold leading-[1.25] tracking-tight text-[#20A4E2]">
                Included
              </h3>
              <ul className="space-y-3.5 text-base font-normal leading-[1.85] text-[#000000] sm:text-[17px]">
                {INCLUDED_ITEMS.map((item) => (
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

            {/* Not Included List */}
            <div className="flex h-full flex-col justify-between rounded-[24px] bg-[#FFBF23] p-7 sm:p-8">
              <div>
                <h3 className="mb-5 text-xl font-bold leading-[1.25] tracking-tight text-[#000000]">
                  Not included
                </h3>
                <ul className="space-y-3.5 text-base font-normal leading-[1.85] text-[#000000] sm:text-[17px]">
                  {NOT_INCLUDED_ITEMS.map((item) => (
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

              <p className="mt-6 border-t border-[#000000]/20 pt-5 text-base font-bold leading-[1.85] text-[#000000]">
                Anything beyond the pilot can be scoped separately after the results are measured.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. CALLS TO ACTION — Full-bleed Amber Yellow (#FFBF23) band */}
      <section
        aria-labelledby="pilot-cta-heading"
        className="relative overflow-hidden bg-[#FFBF23] pt-12 pb-16 sm:pt-14 sm:pb-20"
      >
        <SectionBackdrop variant="on-yellow" />
        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h2
              id="pilot-cta-heading"
              className="mb-2 text-3xl font-black leading-[1.25] tracking-tight text-[#000000] sm:text-4xl"
            >
              Tell us your workflow
            </h2>
            <p className="mb-8 text-base font-normal leading-[1.85] text-[#000000] sm:text-[17px]">
              Tell us which step in your week should disappear first. We will review it with you
              plainly, agree on a fixed price before we start, or tell you honestly if AI is not the
              right fit.
            </p>

            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <a
                href={sitePath('/contact')}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigateContact();
                }}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#20A4E2] px-7 py-3 text-xs font-bold uppercase tracking-wider text-[#FFFFFF] transition-colors duration-150 hover:bg-[#000000]"
              >
                <span>Tell us your workflow</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>

              <a
                href={sitePath('/free-resources')}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigateFreeResources();
                }}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#FFFFFF] px-7 py-3 text-xs font-bold uppercase tracking-wider text-[#000000] transition-colors duration-150 hover:bg-[#000000] hover:text-[#FFFFFF]"
              >
                <span>Not ready to talk? See free resources</span>
                <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
