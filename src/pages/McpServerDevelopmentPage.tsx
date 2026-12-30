import { ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import { useId } from 'react';
import { PAGE_BANNERS } from '../config/banners';
import { sitePath } from '../config/site';
import { trackDemoClick } from '../lib/analytics';
import { PageBanner } from '../components/PageBanner';

interface McpServerDevelopmentPageProps {
  onNavigateRoute: (path: string) => void;
}

export const MCP_SERVER_DEVELOPMENT_FAQS = [
  {
    question: 'How long does delivery take?',
    answer:
      'Starter is delivered within 7 days. The clock starts when intake, sandbox access, and written scope are agreed. You see a working demo by day 2 and receive the handover by day 7. Standard timing is agreed in writing before work starts.',
  },
  {
    question: 'Which authentication is included?',
    answer:
      'Starter uses API-key authentication with your existing permissions. Standard includes OAuth 2.1 and reuses your authorization model.',
  },
  {
    question: 'Can the MCP server make changes to my product?',
    answer:
      'Starter includes read-only tools. Standard can include write tools, but a person must explicitly confirm each write before it executes. We do not build fully autonomous writes without human confirmation.',
  },
  {
    question: 'Who owns the code and infrastructure?',
    answer:
      'You own the repository, cloud environment, and keys. We deliver the source and documentation into your repo and never need your production secrets or passwords.',
  },
  {
    question: 'What does Care include, and can I cancel?',
    answer:
      'Care is $249 per month for maintenance and compatibility updates. It is month-to-month, cancel anytime, and has no lock-in. HST is not included.',
  },
  {
    question: 'Is marketplace listing approval guaranteed?',
    answer:
      'No. Standard includes a marketplace/listing kit, but approval is decided by the marketplace and is not guaranteed.',
  },
  {
    question: 'What are the prices, and is HST included?',
    answer:
      'Starter is $1,500, Standard is $2,900, and Care is $249 per month. HST is not included. The fixed price and written scope are agreed before work starts.',
  },
] as const;

const PACKAGE_DETAILS = [
  {
    id: 'starter',
    name: 'Starter',
    price: '$1,500',
    eyebrow: '7-day delivery',
    description:
      'Up to 8 read-only tools, API-key authentication, tests, and install guidance. Delivery is 7 days once intake, sandbox, and scope are agreed.',
    includes: [
      'Up to 8 read-only tools',
      'API-key authentication',
      'Sandbox tests and install guidance',
      'Repo and documentation handover by day 7',
    ],
  },
  {
    id: 'standard',
    name: 'Standard',
    price: '$2,900',
    eyebrow: 'More workflows',
    description:
      'Up to 12 tools with OAuth 2.1, human confirmation for writes, audit logging, rate-limit handling, and a marketplace/listing kit.',
    includes: [
      'Up to 12 tools and OAuth 2.1',
      'Human confirmation before write actions',
      'Audit logging and rate-limit handling',
      'Marketplace/listing kit; approval not guaranteed',
    ],
  },
  {
    id: 'care',
    name: 'Care',
    price: '$249/mo',
    eyebrow: 'Ongoing maintenance',
    description:
      'Maintenance and compatibility updates, month-to-month. Cancel anytime, with no lock-in.',
    includes: [
      'MCP and AI-client compatibility maintenance',
      'Month-to-month; cancel anytime',
      'No lock-in',
    ],
  },
] as const;

const PROCESS_STEPS = [
  {
    title: 'Share docs and a sandbox',
    description:
      'Send your OpenAPI spec or API documentation and arrange a sandbox account with sample data. Never send secrets, API keys, or passwords.',
  },
  {
    title: 'Approve the written tool list and scope',
    description:
      'We propose the exact tools, auth approach, acceptance criteria, timeline, and fixed price in writing. Work begins after you agree.',
  },
  {
    title: 'See a working demo by day 2',
    description:
      'We share a working demo of the agreed tool flow early, then continue testing and refining asynchronously.',
  },
  {
    title: 'Get the handover by day 7',
    description:
      'Starter is handed over in your repo with code, docs, and install guidance. The 7-day clock starts only when intake, sandbox, and scope are agreed.',
  },
] as const;

function IntakeButton({
  packageId,
  onNavigateRoute,
}: {
  packageId: (typeof PACKAGE_DETAILS)[number]['id'];
  onNavigateRoute: (path: string) => void;
}) {
  const href = `/pilot/?package=${packageId}#intake-form`;
  return (
    <a
      href={sitePath(href)}
      onClick={(event) => {
        event.preventDefault();
        onNavigateRoute(href);
      }}
      className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#20A4E2] px-5 py-3 text-xs font-bold uppercase tracking-wider text-[#FFFFFF] transition-colors hover:bg-[#000000]"
    >
      Start {packageId} intake
      <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
    </a>
  );
}

export function McpServerDevelopmentPage({
  onNavigateRoute,
}: McpServerDevelopmentPageProps) {
  const faqPrefix = useId();
  return (
    <>
      <PageBanner
        banner={PAGE_BANNERS.mcpDevelopment}
        breadcrumbs={[
          { label: 'Home', href: sitePath('/'), onClick: () => onNavigateRoute('/') },
          { label: 'MCP pricing' },
        ]}
        eyebrow="Public pricing · Async delivery · No sales call"
        title="MCP server development. Fixed price. Delivered in 7 days."
        subtitle="For B2B SaaS APIs with a working sandbox. Starter, Standard, and Care packages with the scope and price agreed in writing before work starts."
      />

      <section
        aria-labelledby="mcp-price-problem-heading"
        className="bg-[#FFBF23] py-12 sm:py-16"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl">
            <p className="mb-2 text-xs font-bold uppercase tracking-wider text-[#0B1F3A]">
              The problem
            </p>
            <h2
              id="mcp-price-problem-heading"
              className="mb-3 text-3xl font-black leading-[1.2] tracking-tight text-[#000000] sm:text-4xl"
            >
              Your API works. Your customers still can&apos;t use it from their AI tools.
            </h2>
            <p className="text-base leading-[1.85] text-[#000000] sm:text-lg">
              Turning a B2B SaaS API into useful MCP tools takes careful scope, existing
              permissions, sandbox testing, and clear boundaries around writes. Get a fixed
              written scope and a production-ready handover without a sales call or standing
              meetings.
            </p>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="mcp-price-deliverables-heading"
        className="bg-[#FFFFFF] py-12 sm:py-16"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 max-w-3xl">
            <p className="mb-2 text-xs font-bold uppercase tracking-wider text-[#0B1F3A]">
              What you get
            </p>
            <h2
              id="mcp-price-deliverables-heading"
              className="mb-3 text-3xl font-black leading-[1.2] tracking-tight text-[#20A4E2] sm:text-4xl"
            >
              A usable MCP server, in your hands
            </h2>
            <p className="text-base leading-[1.8] text-[#000000] sm:text-lg">
              Each package is scoped to your existing API. You own the repo, cloud, and keys;
              deliverables and boundaries are written down before work begins.
            </p>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              'Purpose-built tools instead of a raw endpoint dump',
              'Your existing auth and permissions',
              'Sandbox-tested behavior and useful error handling',
              'Human confirmation for Standard write actions',
              'Source, docs, and install guidance in your repo',
              'Concise async updates and a written handover',
            ].map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 rounded-2xl border border-[#20A4E2]/40 bg-[#FFFFFF] p-5 text-sm leading-[1.75] text-[#000000] sm:text-base"
              >
                <Check className="mt-0.5 h-5 w-5 shrink-0 text-[#20A4E2]" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section
        id="mcp-packages"
        aria-labelledby="mcp-price-packages-heading"
        className="scroll-mt-24 bg-[#EAF4FD] py-12 sm:py-16"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 max-w-3xl">
            <p className="mb-2 text-xs font-bold uppercase tracking-wider text-[#0B1F3A]">
              Public packages and prices · CAD
            </p>
            <h2
              id="mcp-price-packages-heading"
              className="mb-3 text-3xl font-black leading-[1.2] tracking-tight text-[#20A4E2] sm:text-4xl"
            >
              Know the price before you start
            </h2>
            <p className="text-base leading-[1.8] text-[#000000] sm:text-lg">
              Fixed price agreed in writing before work starts. HST is not included. Async
              throughout, and no sales call is required.
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            {PACKAGE_DETAILS.map((pkg) => (
              <article
                key={pkg.id}
                className="flex h-full flex-col rounded-[24px] border border-[#20A4E2]/50 bg-[#FFFFFF] p-6 sm:p-8"
              >
                <p className="mb-2 text-xs font-bold uppercase tracking-wider text-[#0B1F3A]">
                  {pkg.eyebrow}
                </p>
                <h3 className="text-2xl font-black text-[#000000]">{pkg.name}</h3>
                <p className="mt-2 text-4xl font-black tracking-tight text-[#20A4E2]">
                  {pkg.price}
                  {pkg.id === 'care' && (
                    <span className="text-base font-bold text-[#000000]"> CAD per month</span>
                  )}
                  {pkg.id !== 'care' && (
                    <span className="text-base font-bold text-[#000000]"> CAD</span>
                  )}
                </p>
                <p className="mt-4 text-sm leading-[1.8] text-[#000000] sm:text-base">
                  {pkg.description}
                </p>
                <ul className="my-6 flex-1 space-y-3">
                  {pkg.includes.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm leading-[1.7] text-[#000000]">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#20A4E2]" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                {pkg.id === 'standard' && (
                  <p className="mb-4 rounded-xl bg-[#EAF4FD] p-3 text-xs font-bold leading-[1.7] text-[#0B1F3A]">
                    Marketplace/listing approval is not guaranteed.
                  </p>
                )}
                {pkg.id === 'care' && (
                  <p className="mb-4 rounded-xl bg-[#EAF4FD] p-3 text-xs font-bold leading-[1.7] text-[#0B1F3A]">
                    Month-to-month. Cancel anytime. No lock-in.
                  </p>
                )}
                <IntakeButton packageId={pkg.id} onNavigateRoute={onNavigateRoute} />
              </article>
            ))}
          </div>
          <p className="mt-6 text-sm leading-[1.8] text-[#000000]">
            Prices are fixed once the written scope is approved. No work begins until you approve
            the tool list, scope, and price.
          </p>
        </div>
      </section>

      <section
        aria-labelledby="mcp-price-async-heading"
        className="bg-[#0B1F3A] py-12 text-[#FFFFFF] sm:py-16"
      >
        <div className="mx-auto grid max-w-6xl gap-6 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <p className="mb-2 text-xs font-bold uppercase tracking-wider text-[#56C2F0]">
              Async, by design
            </p>
            <h2
              id="mcp-price-async-heading"
              className="mb-3 text-3xl font-black leading-[1.2] tracking-tight sm:text-4xl"
            >
              No sales call. No surprises.
            </h2>
            <p className="text-base leading-[1.85] text-[#EAF4FD] sm:text-lg">
              Share your API docs and sandbox. We respond in writing with a tool list, scope, and
              fixed price. You decide when to proceed; work starts only after written approval.
            </p>
          </div>
          <div className="rounded-[24px] border border-[#56C2F0]/50 bg-[#102D4C] p-6 sm:p-8">
            <h3 className="mb-4 text-xl font-bold">Safe access from the start</h3>
            <ul className="space-y-3 text-sm leading-[1.75] text-[#EAF4FD] sm:text-base">
              <li>Never send secrets, API keys, passwords, or production credentials.</li>
              <li>Provide API documentation and a sandbox/test account with sample data.</li>
              <li>You keep ownership of your repository, cloud environment, and keys.</li>
              <li>Every price and deliverable is agreed in writing before work starts.</li>
            </ul>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="mcp-price-process-heading"
        className="bg-[#FFFFFF] py-12 sm:py-16"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 max-w-3xl">
            <p className="mb-2 text-xs font-bold uppercase tracking-wider text-[#0B1F3A]">
              The process
            </p>
            <h2
              id="mcp-price-process-heading"
              className="text-3xl font-black leading-[1.2] tracking-tight text-[#20A4E2] sm:text-4xl"
            >
              Clear checkpoints, full handover
            </h2>
          </div>
          <ol className="grid gap-5 md:grid-cols-2">
            {PROCESS_STEPS.map((step, index) => (
              <li key={step.title} className="rounded-[24px] border border-[#20A4E2]/40 p-6 sm:p-7">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#FFBF23] text-sm font-black text-[#000000]">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h3 className="mt-4 mb-2 text-lg font-bold text-[#000000]">{step.title}</h3>
                <p className="text-sm leading-[1.8] text-[#000000] sm:text-base">
                  {step.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section
        aria-labelledby="mcp-price-fit-heading"
        className="bg-[#FFBF23] py-12 sm:py-16"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <h2
            id="mcp-price-fit-heading"
            className="mb-7 text-3xl font-black leading-[1.2] tracking-tight text-[#000000] sm:text-4xl"
          >
            Is this a fit?
          </h2>
          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-[24px] bg-[#FFFFFF] p-6 sm:p-8">
              <h3 className="mb-3 text-xl font-bold text-[#000000]">Good fit</h3>
              <p className="text-base leading-[1.8] text-[#000000]">
                B2B SaaS teams with an existing API and a working sandbox/test account, ready to
                agree a focused tool list and fixed scope asynchronously.
              </p>
            </div>
            <div className="rounded-[24px] bg-[#FFFFFF] p-6 sm:p-8">
              <h3 className="mb-3 text-xl font-bold text-[#000000]">Not a fit</h3>
              <p className="text-base leading-[1.8] text-[#000000]">
                Teams without an API yet, or looking for fully autonomous writes without human
                confirmation before changes execute.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="mcp-price-faq-heading"
        className="bg-[#EAF4FD] py-12 sm:py-16"
      >
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2
            id="mcp-price-faq-heading"
            className="mb-6 text-3xl font-black leading-[1.2] tracking-tight text-[#20A4E2] sm:text-4xl"
          >
            MCP server development FAQ
          </h2>
          <div className="divide-y divide-[#20A4E2]/30 overflow-hidden rounded-[24px] bg-[#FFFFFF]">
            {MCP_SERVER_DEVELOPMENT_FAQS.map((item, index) => {
              const detailsId = `${faqPrefix}-faq-${index}`;
              return (
                <details key={item.question} className="group px-5 py-5 sm:px-7">
                  <summary
                    id={detailsId}
                    className="cursor-pointer list-none pr-6 text-base font-bold leading-[1.5] text-[#000000] marker:hidden sm:text-lg"
                  >
                    {item.question}
                  </summary>
                  <p className="mt-3 max-w-3xl text-sm leading-[1.85] text-[#000000] sm:text-base">
                    {item.answer}
                  </p>
                </details>
              );
            })}
          </div>
        </div>
      </section>

      <section
        aria-labelledby="mcp-price-demo-heading"
        className="bg-[#FFFFFF] py-12 sm:py-16"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-[24px] border border-[#20A4E2] bg-[#EAF4FD] p-6 sm:p-10">
            <p className="mb-2 text-xs font-bold uppercase tracking-wider text-[#0B1F3A]">
              See the interaction
            </p>
            <h2
              id="mcp-price-demo-heading"
              className="mb-3 text-3xl font-black leading-[1.2] tracking-tight text-[#000000] sm:text-4xl"
            >
              Try a sample MCP server before you scope yours
            </h2>
            <p className="mb-6 max-w-3xl text-base leading-[1.8] text-[#000000] sm:text-lg">
              Explore a simulated tool flow with sample data, permission checks, human
              confirmation, and an audit log.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a
                href={sitePath('/demos/')}
                onClick={(event) => {
                  event.preventDefault();
                  trackDemoClick('mcp_server_development_demo');
                  onNavigateRoute('/demos/');
                }}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#20A4E2] px-6 py-3 text-xs font-bold uppercase tracking-wider text-[#FFFFFF] transition-colors hover:bg-[#000000]"
              >
                Explore the demo
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="https://mentra-demos.pages.dev/mcp-server"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackDemoClick('mcp_server_development_full_demo')}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#FFBF23] px-6 py-3 text-xs font-bold uppercase tracking-wider text-[#000000] transition-colors hover:bg-[#000000] hover:text-[#FFFFFF]"
              >
                Open full interactive demo
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="mcp-price-intake-heading" className="bg-[#0B1F3A] py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <h2
            id="mcp-price-intake-heading"
            className="mb-3 text-3xl font-black leading-[1.2] tracking-tight text-[#FFFFFF] sm:text-4xl"
          >
            Start with your API docs and sandbox
          </h2>
          <p className="mb-6 max-w-3xl text-base leading-[1.8] text-[#EAF4FD] sm:text-lg">
            Share the useful context, not credentials. We&apos;ll follow up asynchronously with
            the exact written scope and fixed price.
          </p>
          <a
            href={sitePath('/pilot/#intake-form')}
            onClick={(event) => {
              event.preventDefault();
              onNavigateRoute('/pilot/#intake-form');
            }}
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#FFBF23] px-6 py-3 text-xs font-bold uppercase tracking-wider text-[#000000] transition-colors hover:bg-[#FFFFFF]"
          >
            Start async intake
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </section>
    </>
  );
}
