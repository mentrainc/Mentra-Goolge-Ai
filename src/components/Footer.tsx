import { ArrowUpRight } from 'lucide-react';
import { NAV_ITEMS, SITE_CONFIG, sitePath } from '../config/site';
import { MentraLogo } from './MentraLogo';
import { NewsletterSignup } from './NewsletterSignup';

interface FooterProps {
  currentPath: string;
  onNavigateSection: (sectionId: string) => void;
  onNavigateRoute: (path: string) => void;
}

export function Footer({ currentPath, onNavigateSection, onNavigateRoute }: FooterProps) {
  return (
    <footer className="border-t border-[#20A4E2] bg-[#FFFFFF] text-[#000000]">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        {/* Newsletter block */}
        <div className="mb-12">
          <NewsletterSignup
            variant="footer"
            onNavigatePrivacy={() => onNavigateRoute('/privacy')}
          />
        </div>

        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Brand & Tagline */}
          <div className="lg:col-span-5">
            <a
              href={sitePath('/')}
              onClick={(e) => {
                e.preventDefault();
                onNavigateRoute('/');
              }}
              className="inline-block rounded-lg"
              aria-label="Mentra Inc — return to home"
            >
              <MentraLogo />
            </a>
            <p className="mt-4 mb-5 max-w-md text-base leading-[1.85] text-[#000000]">
              {SITE_CONFIG.tagline}
            </p>
            <p className="text-sm leading-[1.85] text-[#000000]">
              {SITE_CONFIG.locationFull} · Async delivery for remote teams
            </p>
          </div>

          {/* Navigation Links */}
          <div className="lg:col-span-4">
            <h2 className="mb-4 text-xs font-bold uppercase leading-[1.25] tracking-wider text-[#20A4E2]">
              Navigation
            </h2>
            <nav
              aria-label="Footer navigation"
              className="grid grid-cols-2 gap-x-6 gap-y-2.5 leading-[1.85]"
            >
              {NAV_ITEMS.map((item) => {
                const href = item.routePath
                  ? sitePath(item.routePath)
                  : sitePath(`/#${item.sectionId}`);
                const [itemPath = '', itemHash = ''] = (item.routePath ?? '').split('#');
                const isActive =
                  Boolean(item.routePath) &&
                  currentPath === itemPath &&
                  (!itemHash || itemPath === '/pilot');
                return (
                  <a
                    key={item.routePath ?? item.sectionId}
                    href={href}
                    aria-current={isActive ? 'page' : undefined}
                    onClick={(e) => {
                      e.preventDefault();
                      if (item.routePath) {
                        onNavigateRoute(item.routePath);
                      } else if (item.sectionId) {
                        onNavigateSection(item.sectionId);
                      }
                    }}
                    className={`text-sm underline-offset-4 transition-colors hover:text-[#20A4E2] hover:underline decoration-[#20A4E2] ${
                      isActive ? 'font-bold text-[#20A4E2]' : 'font-normal text-[#000000]'
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
              <a
                href={sitePath('/mcp-server-development/')}
                aria-current={currentPath === '/mcp-server-development' ? 'page' : undefined}
                onClick={(event) => {
                  event.preventDefault();
                  onNavigateRoute('/mcp-server-development/');
                }}
                className={`text-sm underline-offset-4 transition-colors hover:text-[#20A4E2] hover:underline decoration-[#20A4E2] ${
                  currentPath === '/mcp-server-development'
                    ? 'font-bold text-[#20A4E2]'
                    : 'font-normal text-[#000000]'
                }`}
              >
                MCP pricing
              </a>
            </nav>
          </div>

          {/* Follow / Connect */}
          <div className="lg:col-span-3">
            <h2 className="mb-4 text-xs font-bold uppercase leading-[1.25] tracking-wider text-[#20A4E2]">
              Connect
            </h2>
            <div className="flex flex-col gap-3 text-sm leading-[1.85]">
              <a
                href={SITE_CONFIG.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-bold text-[#000000] underline-offset-4 transition-colors hover:text-[#20A4E2] hover:underline decoration-[#20A4E2]"
              >
                <span>Mentra Inc on LinkedIn</span>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-[#20A4E2]" aria-hidden="true" />
              </a>
              <p className="text-[#000000]">
                Email:{' '}
                <a
                  href={`mailto:${SITE_CONFIG.contactEmail}`}
                  className="font-bold text-[#20A4E2] underline-offset-4 transition-colors hover:text-[#000000] hover:underline decoration-[#20A4E2]"
                >
                  {SITE_CONFIG.contactEmail}
                </a>
              </p>
            </div>
          </div>
        </div>

        {/* Nominative trademark non-affiliation disclaimer */}
        <div className="mt-10 border-t border-[#EAF4FD] pt-6">
          <p className="text-xs leading-[1.7] text-[#000000]/75">
            {SITE_CONFIG.trademarkDisclaimer}
          </p>
        </div>
      </div>

      {/* Full-width brand-blue bottom bar with white copyright text */}
      <div className="bg-[#20A4E2] text-[#FFFFFF]">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-4 text-sm sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p>{`© ${SITE_CONFIG.copyrightYear} Mentra Inc. All rights reserved.`}</p>
          <div className="flex items-center gap-6">
            <a
              href={sitePath('/privacy')}
              aria-current={currentPath === '/privacy' ? 'page' : undefined}
              onClick={(e) => {
                e.preventDefault();
                onNavigateRoute('/privacy');
              }}
              className="font-normal text-[#FFFFFF] underline-offset-4 transition-opacity hover:underline decoration-[#FFFFFF]"
            >
              Privacy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
