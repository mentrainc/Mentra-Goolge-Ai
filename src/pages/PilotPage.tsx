import { useEffect, useState } from 'react';
import { ArrowDown, ArrowRight } from 'lucide-react';
import { PAGE_BANNERS } from '../config/banners';
import {
  sitePath,
  type McpPackageId,
  type PackageOptionValue,
} from '../config/site';
import { ContactSection } from '../components/ContactSection';
import { PageBanner } from '../components/PageBanner';
import { SectionBackdrop } from '../components/SectionBackdrop';
import {
  FaqSection,
  McpPackagesSection,
  QualificationFitSection,
  SecurityPrivacySection,
  SevenDayTimelineSection,
} from '../components/SiteSections';

interface PilotPageProps {
  onNavigateHome: () => void;
  onNavigateRoute: (path: string) => void;
  initialPackage?: PackageOptionValue;
}

const AFTER_INTAKE_STEPS = [
  {
    step: '01',
    title: 'You submit the async intake',
    description:
      'Share your API docs URL, auth model, target AI clients, sandbox readiness, and top 3 customer use cases — no secrets pasted into the form, and no discovery call required.',
  },
  {
    step: '02',
    title: 'We send a written scope & fixed price',
    description:
      'We review your API surface and reply in writing with the exact MCP tool list, auth and confirmation plan, timeline, and a firm fixed price before any work starts.',
  },
  {
    step: '03',
    title: 'You approve, share sandbox access & we ship',
    description:
      'Once scope and least-privilege sandbox access are in place, the clock starts. You receive concise written updates through testing in Claude, ChatGPT, and Cursor to handover in your repo.',
  },
] as const;

export function PilotPage({
  onNavigateHome,
  onNavigateRoute,
  initialPackage,
}: PilotPageProps) {
  const [selectedPackage, setSelectedPackage] = useState<PackageOptionValue | undefined>(
    initialPackage
  );

  useEffect(() => {
    if (initialPackage) {
      setSelectedPackage(initialPackage);
    }
  }, [initialPackage]);

  const scrollToIntakeForm = () => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const target = document.getElementById('intake-form');
    if (target) {
      target.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'start' });
    }
  };

  const handleSelectPackage = (pkg: McpPackageId) => {
    setSelectedPackage(pkg);
    scrollToIntakeForm();
  };

  return (
    <>
      <PageBanner
        banner={PAGE_BANNERS.pilot}
        breadcrumbs={[
          { label: 'Home', href: sitePath('/'), onClick: onNavigateHome },
          { label: 'Intake' },
        ]}
        eyebrow="Fixed-price · Async delivery"
        title="MCP Server Intake"
        subtitle="Start your 7-day MCP server sprint — or scope a Standard build or Care plan."
      />

      {/* 1. WHAT HAPPENS AFTER INTAKE — Pure white (#FFFFFF) band */}
      <section
        aria-labelledby="after-intake-heading"
        className="relative overflow-hidden bg-[#FFFFFF] pt-10 pb-14 sm:pt-12 sm:pb-16"
      >
        <SectionBackdrop variant="on-white-right" />
        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 max-w-4xl">
            <h2
              id="after-intake-heading"
              className="mb-2 text-3xl font-black leading-[1.25] tracking-tight text-[#20A4E2] sm:text-4xl"
            >
              What happens after you submit intake
            </h2>
            <p className="text-base leading-[1.85] text-[#000000] sm:text-[17px]">
              Fully async from intake to repo handover. Fixed price confirmed in writing before work
              starts — zero standing meetings required.
            </p>
          </div>

          <ol className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {AFTER_INTAKE_STEPS.map((item) => (
              <li
                key={item.step}
                className="flex h-full flex-col rounded-[24px] border border-[#20A4E2] bg-[#FFFFFF] p-7"
              >
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#20A4E2] font-display text-sm font-black tabular-nums text-[#FFFFFF]">
                  {item.step}
                </span>
                <h3 className="mt-4 mb-3 text-xl font-bold leading-[1.25] tracking-tight text-[#000000]">
                  {item.title}
                </h3>
                <p className="text-base leading-[1.8] text-[#000000]">{item.description}</p>
              </li>
            ))}
          </ol>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <a
              href="#intake-form"
              onClick={(e) => {
                e.preventDefault();
                scrollToIntakeForm();
              }}
              className="inline-flex min-h-[48px] items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#20A4E2] px-7 py-3 text-xs font-bold uppercase tracking-wider text-[#FFFFFF] transition-colors duration-150 hover:bg-[#000000]"
            >
              <span>Jump to intake form</span>
              <ArrowDown className="h-4 w-4 shrink-0" aria-hidden="true" />
            </a>

            <a
              href={sitePath('/services#packages')}
              onClick={(e) => {
                e.preventDefault();
                onNavigateRoute('/services#packages');
              }}
              className="inline-flex min-h-[48px] items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#FFBF23] px-7 py-3 text-xs font-bold uppercase tracking-wider text-[#000000] transition-colors duration-150 hover:bg-[#000000] hover:text-[#FFFFFF]"
            >
              <span>Compare packages on Services</span>
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* 2. 7-DAY STARTER TIMELINE — Light Blue (#EAF4FD) band */}
      <SevenDayTimelineSection
        id="seven-day-timeline"
        headingId="intake-seven-day-heading"
        bgVariant="tint"
      />

      {/* 3. PACKAGE CHOOSER — White (#FFFFFF) band, preselects package in form below */}
      <McpPackagesSection
        id="choose-package"
        headingId="intake-packages-heading"
        mode="full"
        bgVariant="white"
        onSelectPackage={handleSelectPackage}
      />

      {/* 4. INTAKE FORM — Separated cleanly by top border */}
      <div className="border-t border-[#20A4E2]/30">
        <ContactSection
          id="intake-form"
          heading="Submit your MCP server intake"
          intro="Fill in your API docs URL, auth type, target AI clients, and top 3 use cases. We will review asynchronously and reply with a written scope, timeline, and fixed price."
          submitLabel="Submit intake"
          subject="Mentra Inc — MCP server intake"
          initialPackage={selectedPackage}
        />
      </div>

      {/* 5. SECURITY & OWNERSHIP — Deep Navy (#0B1F3A) band */}
      <SecurityPrivacySection
        id="intake-security"
        headingId="intake-security-heading"
      />

      {/* 6. QUALIFICATION — Good fit / Not a fit */}
      <QualificationFitSection
        id="qualify"
        headingId="intake-qualify-heading"
      />

      {/* 7. MCP FAQ — Amber Yellow (#FFBF23) band */}
      <FaqSection
        id="intake-faq"
        headingId="intake-faq-heading"
        heading="MCP Server FAQ"
      />
    </>
  );
}
