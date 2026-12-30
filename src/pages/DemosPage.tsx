import { ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import { PAGE_BANNERS } from '../config/banners';
import { MCP_PACKAGES, SITE_CONFIG, sitePath } from '../config/site';
import { McpInteractiveDemo } from '../components/McpInteractiveDemo';
import { PageBanner } from '../components/PageBanner';
import { SectionBackdrop } from '../components/SectionBackdrop';
import { trackDemoClick } from '../lib/analytics';

interface DemosPageProps {
  onNavigateHome: () => void;
  onNavigateRoute: (path: string) => void;
}

const PACKAGE_DEMO_MAP: Record<
  (typeof MCP_PACKAGES)[number]['id'],
  { demoMapping: string; highlights: readonly string[] }
> = {
  starter: {
    demoMapping:
      'A focused 7-day build with up to 8 read-only tools, API-key authentication, tests, and install guidance.',
    highlights: [
      'Up to 8 read-only tools',
      'API-key authentication',
      'Sandbox tests and install guidance',
    ],
  },
  standard: {
    demoMapping:
      'Up to 12 tools with OAuth 2.1, human confirmation for writes, audit logging, rate-limit handling, and a marketplace/listing kit.',
    highlights: [
      'Human confirmation for write actions',
      'Audit logging and rate-limit handling',
      'Marketplace/listing kit; approval not guaranteed',
    ],
  },
  care: {
    demoMapping:
      'Maintenance and compatibility updates for your MCP server, month-to-month. Cancel anytime, with no lock-in.',
    highlights: [
      'MCP and AI-client compatibility maintenance',
      'Month-to-month; cancel anytime',
      'No lock-in',
    ],
  },
};

const PACKAGE_PRICES = { starter: '$1,500', standard: '$2,900', care: '$249/mo' } as const;

export function DemosPage({ onNavigateHome, onNavigateRoute }: DemosPageProps) {
  return (
    <>
      <PageBanner
        banner={PAGE_BANNERS.demos}
        breadcrumbs={[
          { label: 'Home', href: sitePath('/'), onClick: onNavigateHome },
          { label: 'Demo' },
        ]}
        eyebrow="Interactive MCP walkthrough · Sample data only"
        title="MCP Demo"
        subtitle="See how a Mentra-built MCP server lets your B2B SaaS API work safely inside Claude, ChatGPT, and Cursor — with scoped auth, human confirmation, and audit logging."
      />

      {/* 1. FEATURED FIRST: INTERACTIVE MCP WALKTHROUGH — Pure white (#FFFFFF) band */}
      <section
        id="mcp-demo"
        aria-labelledby="mcp-demo-heading"
        className="relative scroll-mt-24 overflow-hidden bg-[#FFFFFF] pt-10 pb-16 sm:pt-12 sm:pb-20"
      >
        <SectionBackdrop variant="on-white-right" />
        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <p className="mb-2 text-xs font-bold uppercase tracking-wider text-[#0B1F3A]">
                End-to-end protocol walkthrough · Browser-only simulation
              </p>
              <h2
                id="mcp-demo-heading"
                className="mb-2 text-3xl font-black leading-[1.25] tracking-tight text-[#20A4E2] sm:text-4xl"
              >
                Step through a live-style MCP tool call
              </h2>
              <p className="text-base leading-[1.8] text-[#000000] sm:text-[17px]">
                Follow one customer request from prompt to audit log for a fictional B2B SaaS
                helpdesk API (<strong className="font-bold">Northstar Desk</strong>). Everything runs
                locally in your browser with sample data — no API keys, no backend, nothing sent or
                stored.
              </p>
            </div>

            <div className="shrink-0">
              <a
                href="https://mentra-demos.pages.dev/mcp-server"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open full interactive demo (opens in a new tab)"
                onClick={() => trackDemoClick('demos_full_interactive_demo')}
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#20A4E2] px-6 py-3 text-xs font-bold uppercase tracking-wider text-[#FFFFFF] transition-colors duration-150 hover:bg-[#000000] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B1F3A] sm:w-auto"
              >
                <span>Open full interactive demo</span>
                <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>

          <McpInteractiveDemo />
        </div>
      </section>

      {/* 2. HOW THIS MAPS TO STARTER / STANDARD / CARE — Full-bleed Amber Yellow (#FFBF23) band */}
      <section
        id="demo-to-packages"
        aria-labelledby="demo-packages-heading"
        className="relative scroll-mt-24 overflow-hidden bg-[#FFBF23] pt-12 pb-16 sm:pt-14 sm:pb-20"
      >
        <SectionBackdrop variant="on-yellow" />
        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 max-w-4xl">
            <p className="mb-2 text-xs font-bold uppercase tracking-wider text-[#0B1F3A]">
              From demo to your own API
            </p>
            <h2
              id="demo-packages-heading"
              className="mb-2 text-3xl font-black leading-[1.25] tracking-tight text-[#000000] sm:text-4xl"
            >
              How this maps to Starter, Standard, and Care
            </h2>
            <p className="text-base leading-[1.8] text-[#000000] sm:text-[17px]">
              Every build uses the same production architecture — your existing auth, confirmation
              gates, structured errors, and full ownership in your repo.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {MCP_PACKAGES.map((pkg) => {
              const mapped = PACKAGE_DEMO_MAP[pkg.id];
              const targetHref = `/pilot/?package=${pkg.id}&utm_source=demo&utm_medium=cta&utm_campaign=mcp_demo#intake-form`;
              return (
                <article
                  key={pkg.id}
                  className="flex h-full flex-col justify-between rounded-[24px] bg-[#FFFFFF] p-7 sm:p-8"
                >
                  <div>
                    <span
                      className={`mb-4 inline-flex items-center rounded-full px-3.5 py-1 text-xs font-bold uppercase tracking-wider ${
                        pkg.featured
                          ? 'bg-[#FFBF23] text-[#000000]'
                          : 'bg-[#EAF4FD] text-[#0B1F3A]'
                      }`}
                    >
                      {pkg.badge}
                    </span>
                    <h3 className="mb-2 text-2xl font-black leading-[1.2] text-[#000000]">
                      {pkg.name}
                    </h3>
                    <p className="mb-4 text-2xl font-black text-[#20A4E2]">
                      {PACKAGE_PRICES[pkg.id]}
                      {pkg.id === 'care' && (
                        <span className="text-sm font-bold text-[#000000]"> CAD per month</span>
                      )}
                      {pkg.id !== 'care' && (
                        <span className="text-sm font-bold text-[#000000]"> CAD</span>
                      )}
                    </p>
                    <p className="mb-5 text-sm leading-[1.75] text-[#000000] sm:text-[15px]">
                      {mapped.demoMapping}
                    </p>
                    <ul className="mb-6 space-y-2.5 text-sm leading-[1.65] text-[#000000]">
                      {mapped.highlights.map((item) => (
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

                  <div className="border-t border-[#EAF4FD] pt-4">
                    <p className="mb-4 text-xs font-bold leading-[1.6] text-[#0B1F3A]">
                      {pkg.pricingNote}
                    </p>
                    <a
                      href={sitePath(targetHref)}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigateRoute(targetHref);
                      }}
                      className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-[#20A4E2] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[#FFFFFF] transition-colors duration-150 hover:bg-[#000000]"
                    >
                      <span>{pkg.ctaLabel}</span>
                      <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. BOTTOM CTA — Light Blue Tint (#EAF4FD) band */}
      <section
        aria-labelledby="demos-cta-heading"
        className="relative overflow-hidden bg-[#EAF4FD] pt-12 pb-16 sm:pt-14 sm:pb-20"
      >
        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-[24px] border border-[#20A4E2] bg-[#FFFFFF] p-7 sm:p-10">
            <div className="max-w-3xl">
              <p className="mb-2 text-xs font-bold uppercase tracking-wider text-[#20A4E2]">
                Fixed-price · Async delivery
              </p>
              <h2
                id="demos-cta-heading"
                className="mb-3 text-3xl font-black leading-[1.25] tracking-tight text-[#000000] sm:text-4xl"
              >
                Ready to see your own API work like this?
              </h2>
              <p className="mb-7 text-base font-normal leading-[1.85] text-[#000000] sm:text-[17px]">
                Send your API docs URL, auth method, target AI clients, and top 3 customer use
                cases through our async intake. You will receive a written tool scope, timeline,
                and fixed price before any work starts.
              </p>

              <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                <a
                  href={sitePath('/pilot/?utm_source=demo&utm_medium=cta&utm_campaign=mcp_demo#intake-form')}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateRoute('/pilot/?utm_source=demo&utm_medium=cta&utm_campaign=mcp_demo#intake-form');
                  }}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#20A4E2] px-7 py-3 text-xs font-bold uppercase tracking-wider text-[#FFFFFF] transition-colors duration-150 hover:bg-[#000000]"
                >
                  <span>Start intake</span>
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </a>

                <a
                  href={sitePath('/services#packages')}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateRoute('/services#packages');
                  }}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#FFBF23] px-7 py-3 text-xs font-bold uppercase tracking-wider text-[#000000] transition-colors duration-150 hover:bg-[#000000] hover:text-[#FFFFFF]"
                >
                  <span>See packages</span>
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </a>
              </div>

              <p className="mt-6 text-base leading-[1.85] text-[#000000]">
                Questions before intake? Email us directly at{' '}
                <a
                  href={`mailto:${SITE_CONFIG.contactEmail}`}
                  className="font-bold text-[#20A4E2] underline decoration-2 underline-offset-4 transition-colors hover:text-[#000000] hover:decoration-[#000000]"
                >
                  {SITE_CONFIG.contactEmail}
                </a>
                .
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
