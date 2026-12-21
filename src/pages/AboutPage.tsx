import { ArrowRight } from 'lucide-react';
import { PAGE_BANNERS } from '../config/banners';
import { SITE_CONFIG, sitePath } from '../config/site';
import { PageBanner } from '../components/PageBanner';
import { AboutSection } from '../components/SiteSections';

interface AboutPageProps {
  onNavigateHome: () => void;
  onNavigateRoute: (path: string) => void;
}

export function AboutPage({ onNavigateHome, onNavigateRoute }: AboutPageProps) {
  return (
    <>
      <PageBanner
        banner={PAGE_BANNERS.about}
        breadcrumbs={[
          { label: 'Home', href: sitePath('/'), onClick: onNavigateHome },
          { label: 'About' },
        ]}
        title="About"
        subtitle={SITE_CONFIG.aboutGuideLine}
      />

      <AboutSection standalone />

      <section aria-labelledby="about-cta-heading" className="bg-[#EAF4FD] py-14 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-[24px] border border-[#20A4E2] bg-[#FFFFFF] p-7 sm:p-10">
            <div className="max-w-3xl">
              <h2
                id="about-cta-heading"
                className="mb-3 text-2xl font-black leading-[1.25] tracking-tight text-[#20A4E2] sm:text-3xl"
              >
                Ship a production MCP server without pulling your core team off roadmap work
              </h2>
              <p className="mb-7 text-base font-normal leading-[1.85] text-[#000000] sm:text-[17px]">
                Compare our Starter, Standard, and Care packages or start an async intake to get a
                written tool scope and fixed price before work begins.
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
                  href={sitePath('/services#packages')}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateRoute('/services#packages');
                  }}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#FFBF23] px-6 py-3 text-xs font-bold uppercase tracking-wider text-[#000000] transition-colors duration-150 hover:bg-[#000000] hover:text-[#FFFFFF]"
                >
                  <span>See packages</span>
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
