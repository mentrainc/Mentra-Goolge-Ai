import { ArrowRight } from 'lucide-react';
import { PAGE_BANNERS } from '../config/banners';
import { sitePath } from '../config/site';
import { PageBanner } from '../components/PageBanner';
import { HowWeWorkSection, ServicesSection } from '../components/SiteSections';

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
        title="Services"
        subtitle="We understand the hype because we build through it. Four ways Mentra guides you: build the tool, adopt it safely, keep it reliable, learn to use it."
      />

      <ServicesSection standalone />

      <HowWeWorkSection />

      {/* Next-step Pilot & Demos CTAs */}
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
                Start with one workflow — or see how it looks first
              </h2>
              <p className="mb-7 text-base font-normal leading-[1.85] text-[#000000] sm:text-[17px]">
                Explore our 4-week, fixed-price One-Workflow AI Pilot, inspect four industry
                workflow demos with human review built in, or tell us which step in your week
                should disappear first.
              </p>

              <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                <a
                  href={sitePath('/pilot')}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateRoute('/pilot');
                  }}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#20A4E2] px-6 py-3 text-xs font-bold uppercase tracking-wider text-[#FFFFFF] transition-colors duration-150 hover:bg-[#000000]"
                >
                  <span>Explore the 4-week pilot</span>
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </a>

                <a
                  href={sitePath('/demos')}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateRoute('/demos');
                  }}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#FFBF23] px-6 py-3 text-xs font-bold uppercase tracking-wider text-[#000000] transition-colors duration-150 hover:bg-[#000000] hover:text-[#FFFFFF]"
                >
                  <span>Explore workflow demos</span>
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </a>

                <a
                  href={sitePath('/contact')}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateRoute('/contact');
                  }}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 whitespace-nowrap rounded-full border border-[#20A4E2] bg-[#FFFFFF] px-6 py-3 text-xs font-bold uppercase tracking-wider text-[#000000] transition-colors duration-150 hover:bg-[#000000] hover:text-[#FFFFFF] hover:border-[#000000]"
                >
                  <span>Book a conversation</span>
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
