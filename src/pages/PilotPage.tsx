import { ArrowDown, ArrowUpRight, Check, Minus } from 'lucide-react';
import { PAGE_BANNERS } from '../config/banners';
import { sitePath } from '../config/site';
import { ContactSection } from '../components/ContactSection';
import { PageBanner } from '../components/PageBanner';
import { SectionBackdrop } from '../components/SectionBackdrop';
import {
  FaqSection,
  PrivacyConfidentialitySection,
  QualificationFitSection,
} from '../components/SiteSections';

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
    title: 'Scope, baseline & data rules',
    description:
      'Review your current government RFP workflow, baseline senior hours and bid cycle time, agree on private workspace access, retention and deletion terms, and execute a mutual NDA if requested.',
  },
  {
    week: 'Week 2',
    title: 'Private workspace & evidence library',
    description:
      'Set up your private bid workspace, organize firm-provided past proposals, CVs, and project sheets into a structured evidence library, and configure RFP intake, compliance matrices, and amendment/Q&A tracking.',
  },
  {
    week: 'Week 3',
    title: 'Real RFP run & senior review gates',
    description:
      'Run the workspace on a real or representative government RFP — generating compliance tables, deadline alerts, and source-flagged first drafts with missing evidence marked as gaps, tested against your senior review checklist.',
  },
  {
    week: 'Week 4',
    title: 'Handover & closing readout',
    description:
      'Hand over the working private bid desk with written playbooks and team walkthrough, plus a closing readout measuring senior hours and cycle time against your Week 1 baseline.',
  },
];

const INCLUDED_ITEMS: readonly string[] = [
  'RFP intake and go/no-go qualification support',
  'Compliance matrix built directly from the RFP',
  'Amendment and Q&A tracking with deadline alerts',
  'Evidence and past-performance library organized from your firm’s past proposals, CVs, and project sheets',
  'First-draft proposal sections grounded only in firm-provided materials, with sources flagged',
  'Review checklist and senior-approval workflow',
  'A private workspace dedicated to your firm’s bid materials',
  'A closing readout on senior hours and cycle time baselined at the start (measured, not promised)',
];

const NOT_INCLUDED_ITEMS: readonly string[] = [
  'Automatic bid submission — your team always reviews and submits',
  'Pricing, fee-setting, or legal decisions',
  'Any guarantee of winning an RFP',
  'Invented credentials or fabricated past performance — missing evidence is flagged as a gap',
  'Replacing core firm systems or ongoing post-pilot support unless separately agreed',
];

export function PilotPage({
  onNavigateHome,
  onNavigateFreeResources,
}: PilotPageProps) {
  const scrollToQualify = () => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const target = document.getElementById('qualify-form');
    if (target) {
      target.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <PageBanner
        banner={PAGE_BANNERS.pilot}
        breadcrumbs={[
          { label: 'Home', href: sitePath('/'), onClick: onNavigateHome },
          { label: 'Pilot' },
        ]}
        eyebrow="4-week fixed-price pilot"
        title="Private Bid Desk Pilot"
        subtitle="Win back senior hours from government RFP responses — with your firm’s own materials, strict confidentiality guardrails, and senior approval at every gate."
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
              Built for Ottawa consulting, IT, engineering, and advisory firms that bid on federal,
              provincial, and municipal RFPs. The pilot stands up a{' '}
              <strong className="font-bold">private AI bid desk</strong> grounded solely in your
              firm&apos;s own proposals, CVs, and project sheets — so senior staff keep judgment,
              pricing, and final sign-off while reclaiming hours from RFP admin.
            </p>

            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <a
                href="#qualify-form"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToQualify();
                }}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#20A4E2] px-7 py-3 text-xs font-bold uppercase tracking-wider text-[#FFFFFF] transition-colors duration-150 hover:bg-[#000000]"
              >
                <span>See if your firm qualifies</span>
                <ArrowDown className="h-4 w-4 shrink-0" aria-hidden="true" />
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

      {/* 2. INCLUDED / BOUNDARIES & EXCLUSIONS — Full-bleed Light Blue (#EAF4FD) band */}
      <section
        id="pilot-scope"
        aria-labelledby="pilot-scope-heading"
        className="relative scroll-mt-24 overflow-hidden bg-[#EAF4FD] pt-12 pb-16 sm:pt-14 sm:pb-20"
      >
        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 max-w-4xl">
            <h2
              id="pilot-scope-heading"
              className="mb-2 text-3xl font-black leading-[1.25] tracking-tight text-[#000000] sm:text-4xl"
            >
              What is included — and clear boundaries
            </h2>
            <p className="text-base leading-[1.85] text-[#000000] sm:text-[17px]">
              Clear deliverables and honest boundaries keep the fixed price predictable, protect
              bid accuracy, and keep senior reviewers firmly in control.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {/* Included List */}
            <div className="flex h-full flex-col rounded-[24px] border border-[#20A4E2] bg-[#FFFFFF] p-7 sm:p-8">
              <h3 className="mb-5 text-xl font-bold leading-[1.25] tracking-tight text-[#20A4E2]">
                Included in the pilot
              </h3>
              <ul className="space-y-3.5 text-base font-normal leading-[1.8] text-[#000000] sm:text-[17px]">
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

            {/* Boundaries / Exclusions List */}
            <div className="flex h-full flex-col justify-between rounded-[24px] bg-[#FFBF23] p-7 sm:p-8">
              <div>
                <h3 className="mb-5 text-xl font-bold leading-[1.25] tracking-tight text-[#000000]">
                  Boundaries &amp; exclusions
                </h3>
                <ul className="space-y-3.5 text-base font-normal leading-[1.8] text-[#000000] sm:text-[17px]">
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

              <p className="mt-6 border-t border-[#000000]/20 pt-5 text-base font-bold leading-[1.8] text-[#000000]">
                Anything beyond the 4-week pilot is scoped separately only after you review the
                closing readout.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. FOUR-WEEK PLAN — Full-bleed White (#FFFFFF) band */}
      <section
        id="four-week-plan"
        aria-labelledby="four-week-plan-heading"
        className="relative scroll-mt-24 overflow-hidden bg-[#FFFFFF] pt-12 pb-16 sm:pt-14 sm:pb-20"
      >
        <SectionBackdrop variant="on-white-left" />
        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 max-w-4xl">
            <h2
              id="four-week-plan-heading"
              className="mb-2 text-3xl font-black leading-[1.25] tracking-tight text-[#20A4E2] sm:text-4xl"
            >
              The 4-week rollout
            </h2>
            <p className="text-base leading-[1.85] text-[#000000] sm:text-[17px]">
              Four structured weeks from baseline and data agreement to a working private bid desk
              and closing readout.
            </p>
          </div>

          <ol className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {PILOT_WEEKS.map((item) => (
              <li
                key={item.week}
                className="flex h-full flex-col rounded-[24px] border border-[#20A4E2] bg-[#FFFFFF] p-7 sm:p-8"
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

      {/* 4. PRIVACY & CONFIDENTIALITY — Full-bleed Deep Navy (#0B1F3A) band */}
      <PrivacyConfidentialitySection
        id="pilot-privacy"
        headingId="pilot-privacy-heading"
        eyebrow="Privacy & confidentiality"
        heading="How your confidential bid materials are protected"
        intro="Every Private Bid Desk Pilot operates under clear written handling rules before any document is uploaded — with a mutual NDA available on request and senior human sign-off before anything leaves your firm."
      />

      {/* 5. QUALIFICATION — Good fit / Not a fit */}
      <QualificationFitSection
        id="qualify"
        headingId="pilot-qualify-heading"
        heading="Who the Private Bid Desk Pilot is built for"
        intro="We run a short qualification review before starting any pilot so both sides know the workflow, materials, and reviewer expectations are aligned."
      />

      {/* 6. QUALIFICATION FORM — Reusing ContactSection mechanics */}
      <div className="border-t border-[#20A4E2]/30">
        <ContactSection
          id="qualify-form"
          heading="Check if your firm qualifies"
          intro="Share your firm discipline, typical government RFP cadence, any upcoming solicitation deadline, and where senior hours get tied up today. We will reply directly to arrange a brief qualification call."
          submitLabel="Submit qualification note"
          subject="Mentra Inc — Private Bid Desk Pilot qualification"
        />
      </div>

      {/* 7. PILOT FAQ — Full-bleed Amber Yellow (#FFBF23) band */}
      <FaqSection
        id="pilot-faq"
        headingId="pilot-faq-heading"
        heading="Private Bid Desk Pilot FAQ"
        intro="Straight answers on required materials, confidentiality, human approval, win guarantees, bilingual EN/FR RFPs, and post-pilot options."
      />
    </>
  );
}
