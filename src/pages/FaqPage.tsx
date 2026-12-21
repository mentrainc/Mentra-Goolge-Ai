import { ArrowRight } from 'lucide-react';
import { PAGE_BANNERS } from '../config/banners';
import { SITE_CONFIG, sitePath } from '../config/site';
import { PageBanner } from '../components/PageBanner';
import { FaqSection } from '../components/SiteSections';

interface FaqPageProps {
  onNavigateHome: () => void;
  onNavigateIntake: () => void;
}

export function FaqPage({ onNavigateHome, onNavigateIntake }: FaqPageProps) {
  return (
    <>
      <PageBanner
        banner={PAGE_BANNERS.faq}
        breadcrumbs={[
          { label: 'Home', href: sitePath('/'), onClick: onNavigateHome },
          { label: 'FAQ' },
        ]}
        title="FAQ"
        subtitle="Answers about MCP servers, supported AI clients, auth and permissions, the 7-day timeline, fixed pricing, code ownership, and Care."
      />

      <FaqSection standalone />

      <section aria-labelledby="faq-cta-heading" className="bg-[#FFFFFF] py-14 sm:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-[24px] border border-[#20A4E2] bg-[#EAF4FD] p-7 sm:p-10">
            <h2
              id="faq-cta-heading"
              className="mb-3 text-2xl font-black leading-[1.25] tracking-tight text-[#000000] sm:text-3xl"
            >
              Have a question about your SaaS API or auth setup?
            </h2>
            <p className="mb-6 text-base font-normal leading-[1.85] text-[#000000] sm:text-[17px]">
              Send your API docs URL through our async intake or email{' '}
              <a
                href={`mailto:${SITE_CONFIG.contactEmail}`}
                className="font-bold text-[#20A4E2] underline-offset-4 transition-colors hover:text-[#000000] hover:underline decoration-[#20A4E2]"
              >
                {SITE_CONFIG.contactEmail}
              </a>
              . If an MCP build is not the right fit yet, we will say so plainly.
            </p>
            <a
              href={sitePath('/pilot#intake-form')}
              onClick={(e) => {
                e.preventDefault();
                onNavigateIntake();
              }}
              className="inline-flex min-h-[48px] items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#20A4E2] px-6 py-3 text-xs font-bold uppercase tracking-wider text-[#FFFFFF] transition-colors duration-150 hover:bg-[#000000]"
            >
              <span>Start intake</span>
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
