import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import { HEADER_NAV_ITEMS, sitePath, type HeaderNavItem, type NavItem } from '../config/site';
import { MentraLogo } from './MentraLogo';

const MCP_PRICING_NAV_ITEM: NavItem = {
  label: 'MCP pricing',
  routePath: '/mcp-server-development/',
};

interface HeaderProps {
  currentPath: string;
  activeSection: string;
  activeHash: string;
  onNavigateSection: (sectionId: string) => void;
  onNavigateRoute: (path: string) => void;
}

export function Header({
  currentPath,
  activeSection,
  activeHash,
  onNavigateSection,
  onNavigateRoute,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openDesktopMenu, setOpenDesktopMenu] = useState<string | null>(null);
  const [openMobileMenus, setOpenMobileMenus] = useState<Record<string, boolean>>({});
  const desktopNavRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpenDesktopMenu(null);
        setMobileMenuOpen(false);
      }
    };
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setMobileMenuOpen(false);
      }
    };
    const handlePointerDown = (event: MouseEvent) => {
      if (desktopNavRef.current && !desktopNavRef.current.contains(event.target as Node)) {
        setOpenDesktopMenu(null);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('resize', handleResize);
    document.addEventListener('mousedown', handlePointerDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('resize', handleResize);
      document.removeEventListener('mousedown', handlePointerDown);
    };
  }, []);

  const isItemActive = (item: NavItem): boolean => {
    if (item.routePath) {
      const [itemPathWithQuery, itemHash] = item.routePath.split('#');
      const [itemPath] = itemPathWithQuery.split('?');
      const normalizedItemPath = itemPath.replace(/\/+$/, '') || '/';
      if (normalizedItemPath === '/pilot' && currentPath === '/pilot') {
        return true;
      }
      if (itemHash) {
        return currentPath === normalizedItemPath && activeHash === itemHash;
      }
      return (
        currentPath === normalizedItemPath ||
        (normalizedItemPath === '/demos' && currentPath.startsWith('/demos/'))
      );
    }
    return currentPath === '/' && activeSection === item.sectionId;
  };

  const isParentOrChildActive = (item: HeaderNavItem): boolean => {
    if (isItemActive(item)) return true;
    if (item.label === 'Services' && currentPath === '/mcp-server-development') return true;
    return Boolean(item.children?.some((child) => isItemActive(child)));
  };

  const getItemHref = (item: NavItem): string => {
    return item.routePath ? sitePath(item.routePath) : sitePath(`/#${item.sectionId}`);
  };

  const navigateItem = (item: NavItem) => {
    setMobileMenuOpen(false);
    setOpenDesktopMenu(null);
    if (item.routePath) {
      onNavigateRoute(item.routePath);
    } else if (item.sectionId) {
      onNavigateSection(item.sectionId);
    }
  };

  const toggleMobileSubmenu = (key: string) => {
    setOpenMobileMenus((prev) => ({ ...prev, [key]: !prev[key] }));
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
            setOpenDesktopMenu(null);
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

        {/* Zone 2: 5-Item Primary Navigation with Accessible Dropdown Submenus */}
        <nav
          ref={desktopNavRef}
          aria-label="Primary navigation"
          className="hidden items-center gap-6 lg:flex xl:gap-8"
        >
          {HEADER_NAV_ITEMS.map((item) => {
            const key = item.routePath ?? item.sectionId ?? item.label;
            const slugKey = key.replace(/[^a-z0-9]+/gi, '-').replace(/^-|-$/g, '') || 'item';
            const hasChildren = Boolean(item.children && item.children.length > 0);
            const active = isParentOrChildActive(item);
            const isOpen = openDesktopMenu === key;
            const submenuId = `desktop-submenu-${slugKey}`;

            if (!hasChildren) {
              return (
                <a
                  key={key}
                  href={getItemHref(item)}
                  aria-current={isItemActive(item) ? 'page' : undefined}
                  onClick={(e) => {
                    e.preventDefault();
                    navigateItem(item);
                  }}
                  className={`whitespace-nowrap shrink-0 py-1 text-sm font-normal underline-offset-4 transition-colors hover:text-[#20A4E2] hover:underline decoration-[#20A4E2] decoration-2 ${
                    active ? 'text-[#20A4E2]' : 'text-[#000000]'
                  }`}
                >
                  {item.label}
                </a>
              );
            }

            return (
              <div
                key={key}
                className="relative flex items-center"
                onMouseEnter={() => setOpenDesktopMenu(key)}
                onMouseLeave={() => setOpenDesktopMenu((prev) => (prev === key ? null : prev))}
                onBlur={(event) => {
                  if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
                    setOpenDesktopMenu((prev) => (prev === key ? null : prev));
                  }
                }}
              >
                <a
                  href={getItemHref(item)}
                  aria-current={isItemActive(item) ? 'page' : undefined}
                  onClick={(e) => {
                    e.preventDefault();
                    navigateItem(item);
                  }}
                  className={`whitespace-nowrap shrink-0 py-1 text-sm font-normal underline-offset-4 transition-colors hover:text-[#20A4E2] hover:underline decoration-[#20A4E2] decoration-2 ${
                    active ? 'text-[#20A4E2]' : 'text-[#000000]'
                  }`}
                >
                  {item.label}
                </a>

                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-haspopup="true"
                  aria-controls={submenuId}
                  aria-label={`Toggle ${item.label} submenu`}
                  onClick={() => setOpenDesktopMenu((prev) => (prev === key ? null : key))}
                  className={`ml-0.5 inline-flex h-7 w-7 items-center justify-center rounded-md transition-colors hover:text-[#20A4E2] ${
                    active || isOpen ? 'text-[#20A4E2]' : 'text-[#000000]'
                  }`}
                >
                  <ChevronDown
                    className={`h-4 w-4 transition-transform duration-150 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>

                {isOpen && (
                  <div className="absolute left-0 top-full z-50 pt-2">
                    <ul
                      id={submenuId}
                      className="min-w-[180px] rounded-2xl border border-[#20A4E2] bg-[#FFFFFF] py-2"
                    >
                      {[...(item.children ?? []), ...(item.label === 'Services' ? [MCP_PRICING_NAV_ITEM] : [])].map((child) => {
                        const childKey = child.routePath ?? child.sectionId ?? child.label;
                        const childActive = isItemActive(child);
                        return (
                          <li key={childKey}>
                            <a
                              href={getItemHref(child)}
                              aria-current={childActive ? 'page' : undefined}
                              onClick={(e) => {
                                e.preventDefault();
                                navigateItem(child);
                              }}
                              className={`block whitespace-nowrap px-4 py-2 text-sm font-normal transition-colors hover:bg-[#FFBF23] hover:text-[#000000] ${
                                childActive ? 'font-bold text-[#20A4E2]' : 'text-[#000000]'
                              }`}
                            >
                              {child.label}
                            </a>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        {/* Zone 3: Solid Brand Blue Pill CTA + Mobile Menu Button */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={sitePath('/pilot#intake-form')}
            onClick={(e) => {
              e.preventDefault();
              setMobileMenuOpen(false);
              setOpenDesktopMenu(null);
              onNavigateRoute('/pilot#intake-form');
            }}
            className="hidden whitespace-nowrap shrink-0 rounded-full bg-[#20A4E2] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[#FFFFFF] transition-colors duration-150 hover:bg-[#000000] sm:inline-flex"
          >
            Start intake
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
            {HEADER_NAV_ITEMS.map((item) => {
              const key = item.routePath ?? item.sectionId ?? item.label;
              const slugKey = key.replace(/[^a-z0-9]+/gi, '-').replace(/^-|-$/g, '') || 'item';
              const hasChildren = Boolean(item.children && item.children.length > 0);
              const active = isParentOrChildActive(item);
              const isExpanded = Boolean(openMobileMenus[key]);
              const mobileSubmenuId = `mobile-submenu-${slugKey}`;

              if (!hasChildren) {
                return (
                  <a
                    key={key}
                    href={getItemHref(item)}
                    aria-current={isItemActive(item) ? 'page' : undefined}
                    onClick={(e) => {
                      e.preventDefault();
                      navigateItem(item);
                    }}
                    className={`flex min-h-[44px] items-center rounded-xl px-3 text-base font-normal transition-colors hover:bg-[#FFBF23] hover:text-[#000000] ${
                      active ? 'text-[#20A4E2]' : 'text-[#000000]'
                    }`}
                  >
                    {item.label}
                  </a>
                );
              }

              return (
                <div key={key} className="flex flex-col">
                  <div className="flex items-center justify-between gap-2">
                    <a
                      href={getItemHref(item)}
                      aria-current={isItemActive(item) ? 'page' : undefined}
                      onClick={(e) => {
                        e.preventDefault();
                        navigateItem(item);
                      }}
                      className={`flex min-h-[44px] flex-1 items-center rounded-xl px-3 text-base font-normal transition-colors hover:bg-[#FFBF23] hover:text-[#000000] ${
                        active ? 'text-[#20A4E2]' : 'text-[#000000]'
                      }`}
                    >
                      {item.label}
                    </a>

                    <button
                      type="button"
                      aria-expanded={isExpanded}
                      aria-controls={mobileSubmenuId}
                      aria-label={`Toggle ${item.label} submenu`}
                      onClick={() => toggleMobileSubmenu(key)}
                      className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-colors hover:bg-[#FFBF23] hover:text-[#000000] ${
                        active || isExpanded ? 'text-[#20A4E2]' : 'text-[#000000]'
                      }`}
                    >
                      <ChevronDown
                        className={`h-5 w-5 transition-transform duration-150 ${
                          isExpanded ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  </div>

                  {isExpanded && (
                    <ul
                      id={mobileSubmenuId}
                      className="ml-4 mt-1 flex flex-col gap-1 border-l-2 border-[#20A4E2] pl-3"
                    >
                      {[...(item.children ?? []), ...(item.label === 'Services' ? [MCP_PRICING_NAV_ITEM] : [])].map((child) => {
                        const childKey = child.routePath ?? child.sectionId ?? child.label;
                        const childActive = isItemActive(child);
                        return (
                          <li key={childKey}>
                            <a
                              href={getItemHref(child)}
                              aria-current={childActive ? 'page' : undefined}
                              onClick={(e) => {
                                e.preventDefault();
                                navigateItem(child);
                              }}
                              className={`flex min-h-[44px] items-center rounded-xl px-3 text-sm font-normal transition-colors hover:bg-[#FFBF23] hover:text-[#000000] ${
                                childActive ? 'font-bold text-[#20A4E2]' : 'text-[#000000]'
                              }`}
                            >
                              {child.label}
                            </a>
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </div>
              );
            })}

            <a
              href={sitePath('/pilot#intake-form')}
              onClick={(e) => {
                e.preventDefault();
                setMobileMenuOpen(false);
                onNavigateRoute('/pilot#intake-form');
              }}
              className="mt-3 flex min-h-[44px] items-center justify-center rounded-full bg-[#20A4E2] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[#FFFFFF] transition-colors hover:bg-[#000000]"
            >
              Start intake
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
