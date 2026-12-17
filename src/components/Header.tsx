import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_ITEMS, sitePath } from '../config/site';
import { MentraLogo } from './MentraLogo';

interface HeaderProps {
  currentPath: string;
  activeSection: string;
  onNavigateSection: (sectionId: string) => void;
  onNavigateRoute: (path: string) => void;
}

export function Header({
  currentPath,
  activeSection,
  onNavigateSection,
  onNavigateRoute,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  const handleLinkClick = (sectionId: string) => {
    setMobileMenuOpen(false);
    onNavigateSection(sectionId);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#20A4E2] bg-[#FFFFFF]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-full focus:bg-[#20A4E2] focus:px-4 focus:py-2 focus:text-xs focus:font-bold focus:uppercase focus:tracking-wider focus:text-[#FFFFFF]"
      >
        Skip to main content
      </a>

      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-4 sm:h-[72px] sm:px-6 lg:px-8">
        {/* Zone 1: Transparent Logo Mark + Wordmark */}
        <a
          href={sitePath('/')}
          onClick={(e) => {
            e.preventDefault();
            setMobileMenuOpen(false);
            if (currentPath === '/') {
              onNavigateSection('home');
            } else {
              onNavigateRoute('/');
            }
          }}
          className="rounded-lg transition-opacity hover:opacity-85"
          aria-label="Mentra Inc — return to home"
        >
          <MentraLogo />
        </a>

        {/* Zone 2: Regular Title-Case Navigation (Current Page/Section in Brand Blue #20A4E2) */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-5 lg:flex xl:gap-7"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = currentPath === '/' && activeSection === item.sectionId;
            return (
              <a
                key={item.sectionId}
                href={sitePath(`/#${item.sectionId}`)}
                aria-current={isActive ? 'page' : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.sectionId);
                }}
                className={`whitespace-nowrap shrink-0 py-1 text-sm font-normal underline-offset-4 transition-colors hover:text-[#20A4E2] hover:underline decoration-[#20A4E2] decoration-2 ${
                  isActive ? 'text-[#20A4E2]' : 'text-[#000000]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Solid Brand Blue Pill CTA + Mobile Menu Button */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={sitePath('/#contact')}
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('contact');
            }}
            className="hidden whitespace-nowrap shrink-0 rounded-full bg-[#20A4E2] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[#FFFFFF] transition-colors duration-150 hover:bg-[#000000] sm:inline-flex"
          >
            Book a conversation
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-panel"
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#20A4E2] text-[#000000] transition-colors hover:bg-[#FFBF23] lg:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-navigation-panel"
          className="border-t border-[#20A4E2] bg-[#FFFFFF] px-4 pb-5 pt-3 lg:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = currentPath === '/' && activeSection === item.sectionId;
              return (
                <a
                  key={item.sectionId}
                  href={sitePath(`/#${item.sectionId}`)}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.sectionId);
                  }}
                  className={`flex min-h-[44px] items-center rounded-xl px-3 text-base font-normal transition-colors hover:bg-[#FFBF23] hover:text-[#000000] ${
                    isActive ? 'text-[#20A4E2]' : 'text-[#000000]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
            <a
              href={sitePath('/#contact')}
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('contact');
              }}
              className="mt-3 flex min-h-[44px] items-center justify-center rounded-full bg-[#20A4E2] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[#FFFFFF] transition-colors hover:bg-[#000000]"
            >
              Book a conversation
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
