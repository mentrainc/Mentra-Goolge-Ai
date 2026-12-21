/**
 * Mentra Inc — Marketing Website
 *
 * ============================================================================
 * Remaining launch configuration (code/meta only — never visible in UI)
 * ============================================================================
 * 1. [ANALYTICS] -> index.html (<head> GA4 G-WWMLWKJ1EY; no cookie banner active)
 * ============================================================================
 */

import { useCallback, useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { sitePath, type PackageOptionValue } from './config/site';
import { DEMO_BY_SLUG, getDemoSlugFromPath } from './data/demosContent';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { DemoDetailPage } from './pages/DemoDetailPage';
import { DemosPage } from './pages/DemosPage';
import { FaqPage } from './pages/FaqPage';
import { FreeResourcesPage } from './pages/FreeResourcesPage';
import { HomePage } from './pages/HomePage';
import { InsightsPage } from './pages/InsightsPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { PilotPage } from './pages/PilotPage';
import { PrivacyPage } from './pages/PrivacyPage';
import { ServicesPage } from './pages/ServicesPage';

const ROUTE_SEO = {
  home: {
    title: 'Mentra Inc — MCP Servers for B2B SaaS APIs',
    description:
      'Mentra Inc builds production-ready MCP servers for B2B SaaS APIs — scoped tools, your existing auth and permissions, tested in Claude, ChatGPT, and Cursor. Fixed price, async delivery.',
    canonical: 'https://www.mentrainc.ca/',
  },
  services: {
    title: 'MCP Server Packages & Services | Mentra Inc',
    description:
      'Starter (7-day sprint), Standard, and Care MCP server packages for B2B SaaS APIs — fixed price confirmed in writing after intake, fully async delivery, your repo and cloud.',
    canonical: 'https://www.mentrainc.ca/services',
  },
  insights: {
    title: 'Insights | Mentra Inc',
    description:
      'Practical notes on AI tool design, guardrails, product adoption, and verification habits for B2B SaaS product and API leaders from Mentra Inc.',
    canonical: 'https://www.mentrainc.ca/insights',
  },
  about: {
    title: 'About | Mentra Inc',
    description:
      'About Mentra Inc — founded in 2023 in Ottawa, Canada, building production-ready MCP servers for B2B SaaS APIs with fixed-price async delivery.',
    canonical: 'https://www.mentrainc.ca/about',
  },
  faq: {
    title: 'MCP Server FAQ | Mentra Inc',
    description:
      'Frequently asked questions about Mentra Inc’s MCP server builds — supported AI clients, auth and permissions, 7-day timeline, fixed pricing, code ownership, destructive actions, and Care plans.',
    canonical: 'https://www.mentrainc.ca/faq',
  },
  contact: {
    title: 'Contact & Intake | Mentra Inc',
    description:
      'Start an async MCP server intake or message Mentra Inc at hello@mentrainc.ca — share your API docs URL, auth type, target AI clients, and top use cases for a written fixed-price scope.',
    canonical: 'https://www.mentrainc.ca/contact',
  },
  pilot: {
    title: 'MCP Server Intake | Mentra Inc',
    description:
      'Start your 7-day Starter MCP server sprint or scope a Standard build or Care plan — fixed price confirmed in writing after intake, fully async delivery, no meetings required.',
    canonical: 'https://www.mentrainc.ca/pilot',
  },
  demos: {
    title: 'AI Workflow Demos | Mentra Inc',
    description:
      'Secondary workflow examples from Mentra Inc showing human-approved AI tools in action: Café Prep & Ordering, Tire Store Service & Quote, Dental Patient Intake, and Property Maintenance Triage.',
    canonical: 'https://www.mentrainc.ca/demos',
  },
  freeResources: {
    title: 'Free AI Resources | Mentra Inc',
    description:
      'Download practical AI checklists and guardrails from Mentra Inc: AI Workflow Audit Checklist, 25 Practical AI Prompts for Work, and AI Guardrails One-Pager.',
    canonical: 'https://www.mentrainc.ca/free-resources',
  },
  privacy: {
    title: 'Privacy — Mentra Inc',
    description:
      'Privacy policy for Mentra Inc in Ottawa, Canada — how we handle MCP intake submissions, credentials, least-privilege tokens, client-owned repos, and analytics.',
    canonical: 'https://www.mentrainc.ca/privacy',
  },
  notFound: {
    title: 'Page not found — Mentra Inc',
    description:
      'The page you requested could not be found on the Mentra Inc website. Return home or start an MCP server intake.',
    canonical: 'https://www.mentrainc.ca/',
  },
} as const;

const HOME_SECTION_IDS = [
  'problem',
  'what-we-build',
  'how-it-works',
  'packages',
  'security',
  'qualification',
  'faq',
  'intake-form',
] as const;

function normalizePathname(rawPath: string): string {
  const cleaned = rawPath.replace(/\/+$/, '');
  return cleaned === '' ? '/' : cleaned;
}

function getRoutePathname(): string {
  const basePath = import.meta.env.BASE_URL.replace(/\/$/, '');
  const pathname = window.location.pathname;
  const routePath =
    basePath && (pathname === basePath || pathname.startsWith(`${basePath}/`))
      ? pathname.slice(basePath.length) || '/'
      : pathname;
  return normalizePathname(routePath);
}

function getRouteHash(): string {
  return window.location.hash ? window.location.hash.slice(1) : '';
}

function parsePackageParam(searchString: string): PackageOptionValue | undefined {
  const params = new URLSearchParams(searchString);
  const pkg = params.get('package');
  if (pkg === 'starter' || pkg === 'standard' || pkg === 'care' || pkg === 'unsure') {
    return pkg;
  }
  return undefined;
}

function getInitialPackage(): PackageOptionValue | undefined {
  return parsePackageParam(window.location.search);
}

export default function App() {
  const [pathname, setPathname] = useState<string>(getRoutePathname);
  const [activeHash, setActiveHash] = useState<string>(getRouteHash);
  const [selectedPackage, setSelectedPackage] = useState<PackageOptionValue | undefined>(
    getInitialPackage
  );
  const [activeSection, setActiveSection] = useState<string>('home');

  // Sync route, query param, and hash state with browser back/forward navigation
  useEffect(() => {
    const handlePopState = () => {
      setPathname(getRoutePathname());
      setActiveHash(getRouteHash());
      setSelectedPackage(getInitialPackage());
    };
    const handleHashChange = () => {
      setActiveHash(getRouteHash());
    };
    window.addEventListener('popstate', handlePopState);
    window.addEventListener('hashchange', handleHashChange);
    return () => {
      window.removeEventListener('popstate', handlePopState);
      window.removeEventListener('hashchange', handleHashChange);
    };
  }, []);

  // Track currently visible section on the landing page for home anchor awareness
  useEffect(() => {
    if (pathname !== '/') return;

    const handleScroll = () => {
      if (window.scrollY < 120) {
        setActiveSection('home');
        return;
      }

      let current = 'home';
      for (const id of HOME_SECTION_IDS) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= 140) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [pathname]);

  // Redirect any retired or unknown /demos/* sub-route cleanly back to /demos
  useEffect(() => {
    if (pathname.startsWith('/demos/') && !getDemoSlugFromPath(pathname)) {
      const targetUrl = sitePath('/demos');
      if (window.location.pathname !== targetUrl) {
        window.history.replaceState({}, '', targetUrl);
      }
      setPathname('/demos');
      setActiveHash('');
    }
  }, [pathname]);

  // Update document title, meta description, Open Graph, Twitter, and canonical cleanly per view
  useEffect(() => {
    const demoSlug = getDemoSlugFromPath(pathname);
    const isUnknownDemoSubpath = pathname.startsWith('/demos/') && !demoSlug;
    const meta = demoSlug
      ? {
          title: DEMO_BY_SLUG[demoSlug].seoTitle,
          description: DEMO_BY_SLUG[demoSlug].seoDescription,
          canonical: DEMO_BY_SLUG[demoSlug].canonicalUrl,
        }
      : pathname === '/'
        ? ROUTE_SEO.home
        : pathname === '/services'
          ? ROUTE_SEO.services
          : pathname === '/insights'
            ? ROUTE_SEO.insights
            : pathname === '/about'
              ? ROUTE_SEO.about
              : pathname === '/faq'
                ? ROUTE_SEO.faq
                : pathname === '/contact'
                  ? ROUTE_SEO.contact
                  : pathname === '/pilot'
                    ? ROUTE_SEO.pilot
                    : pathname === '/demos' || isUnknownDemoSubpath
                      ? ROUTE_SEO.demos
                      : pathname === '/free-resources'
                        ? ROUTE_SEO.freeResources
                        : pathname === '/privacy'
                          ? ROUTE_SEO.privacy
                          : ROUTE_SEO.notFound;

    document.title = meta.title;

    const descriptionTag = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (descriptionTag) {
      descriptionTag.setAttribute('content', meta.description);
    }

    const canonicalTag = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (canonicalTag) {
      canonicalTag.setAttribute('href', meta.canonical);
    }

    const ogTitleTag = document.querySelector<HTMLMetaElement>('meta[property="og:title"]');
    if (ogTitleTag) {
      ogTitleTag.setAttribute('content', meta.title);
    }

    const ogDescriptionTag = document.querySelector<HTMLMetaElement>(
      'meta[property="og:description"]'
    );
    if (ogDescriptionTag) {
      ogDescriptionTag.setAttribute('content', meta.description);
    }

    const ogUrlTag = document.querySelector<HTMLMetaElement>('meta[property="og:url"]');
    if (ogUrlTag) {
      ogUrlTag.setAttribute('content', meta.canonical);
    }

    const twitterTitleTag = document.querySelector<HTMLMetaElement>('meta[name="twitter:title"]');
    if (twitterTitleTag) {
      twitterTitleTag.setAttribute('content', meta.title);
    }

    const twitterDescriptionTag = document.querySelector<HTMLMetaElement>(
      'meta[name="twitter:description"]'
    );
    if (twitterDescriptionTag) {
      twitterDescriptionTag.setAttribute('content', meta.description);
    }
  }, [pathname]);

  const scrollToElementId = useCallback((elementId: string) => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const behavior: ScrollBehavior = prefersReduced ? 'auto' : 'smooth';

    if (elementId === 'home') {
      window.scrollTo({ top: 0, behavior });
      return;
    }

    const target = document.getElementById(elementId);
    if (target) {
      target.scrollIntoView({ behavior, block: 'start' });
    }
  }, []);

  const handleNavigateRoute = useCallback(
    (nextPath: string) => {
      const [pathAndQuery, hashFragment = ''] = nextPath.split('#');
      const [rawPath, queryString = ''] = pathAndQuery.split('?');
      const normalized = normalizePathname(rawPath);
      const queryPart = queryString ? `?${queryString}` : '';
      const hashPart = hashFragment ? `#${hashFragment}` : '';
      const nextUrl = sitePath(`${normalized}${queryPart}${hashPart}`);

      if (window.location.pathname + window.location.search + window.location.hash !== nextUrl) {
        window.history.pushState({}, '', nextUrl);
      }

      const parsedPackage = parsePackageParam(queryString ? `?${queryString}` : '');
      if (parsedPackage) {
        setSelectedPackage(parsedPackage);
      } else if (normalized !== '/pilot' && normalized !== '/contact') {
        setSelectedPackage(undefined);
      }

      setPathname(normalized);
      setActiveHash(hashFragment);

      if (normalized === '/' && !hashFragment) {
        setActiveSection('home');
      }

      if (hashFragment) {
        window.requestAnimationFrame(() => {
          window.requestAnimationFrame(() => {
            scrollToElementId(hashFragment);
          });
        });
      } else {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
    },
    [scrollToElementId]
  );

  const handleNavigateSection = useCallback(
    (sectionId: string) => {
      if (pathname !== '/') {
        const nextUrl = sitePath(sectionId === 'home' ? '/' : `/#${sectionId}`);
        window.history.pushState({}, '', nextUrl);
        setPathname('/');
        setActiveHash(sectionId === 'home' ? '' : sectionId);
        setActiveSection(sectionId);
        window.requestAnimationFrame(() => {
          window.requestAnimationFrame(() => {
            scrollToElementId(sectionId);
          });
        });
        return;
      }

      const nextUrl = sitePath(sectionId === 'home' ? '/' : `/#${sectionId}`);
      if (window.location.pathname + window.location.hash !== nextUrl) {
        window.history.replaceState({}, '', nextUrl);
      }
      setActiveHash(sectionId === 'home' ? '' : sectionId);
      setActiveSection(sectionId);
      scrollToElementId(sectionId);
    },
    [pathname, scrollToElementId]
  );

  // Respect initial or popped hash anchors on any route (e.g. /services#packages or /pilot#intake-form)
  useEffect(() => {
    if (activeHash) {
      window.requestAnimationFrame(() => {
        scrollToElementId(activeHash);
      });
    }
  }, [pathname, activeHash, scrollToElementId]);

  const isHome = pathname === '/';
  const isServices = pathname === '/services';
  const isInsights = pathname === '/insights';
  const isAbout = pathname === '/about';
  const isFaq = pathname === '/faq';
  const isContact = pathname === '/contact';
  const isPilot = pathname === '/pilot';
  const activeDemoSlug = getDemoSlugFromPath(pathname);
  const isDemos = pathname === '/demos' || (pathname.startsWith('/demos/') && !activeDemoSlug);
  const isFreeResources = pathname === '/free-resources';
  const isPrivacy = pathname === '/privacy';

  return (
    <div className="flex min-h-screen flex-col bg-[#FFFFFF] text-[#000000]">
      <Header
        currentPath={pathname}
        activeSection={activeSection}
        activeHash={activeHash}
        onNavigateSection={handleNavigateSection}
        onNavigateRoute={handleNavigateRoute}
      />

      <main id="main-content" className="flex-1">
        {isHome ? (
          <HomePage
            onNavigateSection={handleNavigateSection}
            onNavigateRoute={handleNavigateRoute}
          />
        ) : isServices ? (
          <ServicesPage
            onNavigateHome={() => handleNavigateRoute('/')}
            onNavigateRoute={handleNavigateRoute}
          />
        ) : isInsights ? (
          <InsightsPage
            onNavigateHome={() => handleNavigateRoute('/')}
            onNavigatePrivacy={() => handleNavigateRoute('/privacy')}
          />
        ) : isAbout ? (
          <AboutPage
            onNavigateHome={() => handleNavigateRoute('/')}
            onNavigateRoute={handleNavigateRoute}
          />
        ) : isFaq ? (
          <FaqPage
            onNavigateHome={() => handleNavigateRoute('/')}
            onNavigateIntake={() => handleNavigateRoute('/pilot')}
          />
        ) : isContact ? (
          <ContactPage
            onNavigateHome={() => handleNavigateRoute('/')}
            initialPackage={selectedPackage}
          />
        ) : isPilot ? (
          <PilotPage
            onNavigateHome={() => handleNavigateRoute('/')}
            onNavigateRoute={handleNavigateRoute}
            initialPackage={selectedPackage}
          />
        ) : isDemos ? (
          <DemosPage
            onNavigateHome={() => handleNavigateRoute('/')}
            onNavigateDemo={handleNavigateRoute}
            onNavigatePilot={() => handleNavigateRoute('/pilot')}
            onNavigatePackages={() => handleNavigateRoute('/services#packages')}
          />
        ) : activeDemoSlug ? (
          <DemoDetailPage
            slug={activeDemoSlug}
            onNavigateHome={() => handleNavigateRoute('/')}
            onNavigateDemos={() => handleNavigateRoute('/demos')}
            onNavigateDemo={handleNavigateRoute}
            onNavigatePilot={() => handleNavigateRoute('/pilot')}
          />
        ) : isFreeResources ? (
          <FreeResourcesPage onNavigateRoute={handleNavigateRoute} />
        ) : isPrivacy ? (
          <PrivacyPage
            onNavigateHome={() => handleNavigateRoute('/')}
            onNavigateContact={() => handleNavigateRoute('/contact')}
          />
        ) : (
          <NotFoundPage
            onNavigateHome={() => handleNavigateRoute('/')}
            onNavigateContact={() => handleNavigateRoute('/pilot')}
          />
        )}
      </main>

      <Footer
        currentPath={pathname}
        onNavigateSection={handleNavigateSection}
        onNavigateRoute={handleNavigateRoute}
      />
    </div>
  );
}
