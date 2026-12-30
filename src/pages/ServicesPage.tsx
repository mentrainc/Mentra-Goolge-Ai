import { ArrowRight } from 'lucide-react';
import { PAGE_BANNERS } from '../config/banners';
import { sitePath } from '../config/site';
import { PageBanner } from '../components/PageBanner';
import {
  HowWeWorkSection,
  McpPackagesSection,
  SecurityPrivacySection,
  ServicesSection,
} from '../components/SiteSections';

interface ServicesPageProps {
  onNavigateHome: () => void;
  onNavigateRoute: (path: string) => void;
}

export function ServicesPage({ onNavigateHome, onNavigateRoute }: ServicesPageProps) {
  return (
    <>
      <PageBanner
        banner={PAGE_BANNERS.services}
        breadcrumbs={[
          { label: 'Home', href: sitePath('/'), onClick: onNavigateHome },
          { label: 'Services' },
        ]}
        eyebrow="MCP Server Engineering · B2B SaaS APIs"
        title="Services & Packages"
        subtitle="Production-ready MCP servers built over your existing REST or GraphQL API — fixed price confirmed in writing after intake, fully async delivery."
      />

      <ServicesSection standalone />

      <McpPackagesSection
        id="packages"
        headingId="services-packages-heading"
        mode="full"
        bgVariant="white"
        onNavigateRoute={onNavigateRoute}
      />

      <section className="bg-[#EAF4FD] py-8">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <a
            href={sitePath('/mcp-server-development/')}
            onClick={(event) => {
              event.preventDefault();
              onNavigateRoute('/mcp-server-development/');
            }}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#FFBF23] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[#000000] transition-colors hover:bg-[#000000] hover:text-[#FFFFFF]"
          >
            View MCP pricing
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </section>

      <HowWeWorkSection />

      <SecurityPrivacySection
        id="services-security"
        headingId="services-security-heading"
      />

      {/* Next-step Intake CTA */}
      <section
        aria-labelledby="services-next-steps-heading"
        className="bg-[#EAF4FD] py-14 sm:py-16"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-[24px] border border-[#20A4E2] bg-[#FFFFFF] p-7 sm:p-10">
            <div className="max-w-3xl">
              <h2
                id="services-next-steps-heading"
                className="mb-3 text-2xl font-black leading-[1.25] tracking-tight text-[#20A4E2] sm:text-3xl"
              >
                Ready for a written scope and fixed price?
              </h2>
              <p className="mb-7 text-base font-normal leading-[1.85] text-[#000000] sm:text-[17px]">
                Share your API docs URL, auth method, target AI clients, and top 3 customer use
                cases via our async intake form. We reply in writing with a concrete tool scope,
                timeline, and fixed price before work starts.
              </p>

              <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                <a
                  href={sitePath('/pilot#intake-form')}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateRoute('/pilot#intake-form');
                  }}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#20A4E2] px-6 py-3 text-xs font-bold uppercase tracking-wider text-[#FFFFFF] transition-colors duration-150 hover:bg-[#000000]"
                >
                  <span>Start intake</span>
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </a>

                <a
                  href={sitePath('/faq')}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateRoute('/faq');
                  }}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#FFBF23] px-6 py-3 text-xs font-bold uppercase tracking-wider text-[#000000] transition-colors duration-150 hover:bg-[#000000] hover:text-[#FFFFFF]"
                >
                  <span>Read MCP FAQ</span>
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
