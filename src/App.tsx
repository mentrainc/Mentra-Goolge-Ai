/**
 * Mentra Inc — Marketing Website
 *
 * ============================================================================
 * Remaining launch configuration (code/meta only — never visible in UI)
 * ============================================================================
 * 1. [ANALYTICS] -> index.html (<head> placeholder comment; no cookie banner active)
 * ============================================================================
 */

import { useCallback, useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { NAV_ITEMS, sitePath } from './config/site';
import { DEMO_BY_SLUG, getDemoSlugFromPath } from './data/demosContent';
import { DemoDetailPage } from './pages/DemoDetailPage';
import { DemosPage } from './pages/DemosPage';
import { FreeResourcesPage } from './pages/FreeResourcesPage';
import { HomePage } from './pages/HomePage';
import { NotFoundPage } from './pages/NotFoundPage';
import { PilotPage } from './pages/PilotPage';
import { PrivacyPage } from './pages/PrivacyPage';

const ROUTE_SEO = {
  home: {
    title: 'Mentra Inc — Practical AI, Explained Clearly',
    description:
      'Mentra Inc in Ottawa builds practical AI tools and agents, helps businesses adopt AI with clear guardrails, and mentors students and professionals.',
    canonical: 'https://www.mentrainc.ca/',
  },
  pilot: {
    title: 'One-Workflow AI Pilot | Mentra Inc',
    description:
      'A 4-week, fixed-price AI pilot focused on one real workflow — mapping, building with human approval points, testing, handover, and measuring the step removed.',
    canonical: 'https://www.mentrainc.ca/pilot',
  },
  demos: {
    title: 'AI Demos | Mentra Inc',
    description:
      'Explore four industry AI workflow demos from Mentra Inc: Café Prep & Ordering, Tire Store Service & Quote, Dental Patient Intake, and Property Maintenance Triage. Sample data only — outputs are drafts for human review.',
    canonical: 'https://www.mentrainc.ca/demos',
  },
  freeResources: {
    title: 'Free AI Resources | Mentra Inc',
    description:
      'Download free practical AI checklists and guides from Mentra Inc: AI Workflow Audit Checklist, 25 Practical AI Prompts for Work, AI Guardrails One-Pager, and AI Study & Career Guide.',
    canonical: 'https://www.mentrainc.ca/free-resources',
  },
  privacy: {
    title: 'Privacy — Mentra Inc',
    description:
      'Privacy policy for Mentra Inc in Ottawa, Canada — how we handle contact form messages, email inquiries, and external links.',
    canonical: 'https://www.mentrainc.ca/privacy',
  },
  notFound: {
    title: 'Page not found — Mentra Inc',
    description:
      'The page you requested could not be found on the Mentra Inc website. Return home or contact Mentra Inc in Ottawa.',
    canonical: 'https://www.mentrainc.ca/',
  },
} as const;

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

export default function App() {
  const [pathname, setPathname] = useState<string>(getRoutePathname);
  const [activeSection, setActiveSection] = useState<string>('home');

  // Sync route state with browser back/forward navigation
  useEffect(() => {
    const handlePopState = () => {
      setPathname(getRoutePathname());
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Track currently visible section on the landing page so the active nav item highlights in #20A4E2
  useEffect(() => {
    if (pathname !== '/') return;

    const handleScroll = () => {
      if (window.scrollY < 120) {
        setActiveSection('home');
        return;
      }

      const sectionIds = NAV_ITEMS.flatMap((item) => (item.sectionId ? [item.sectionId] : []));
      let current = 'home';

      for (const id of sectionIds) {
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
    }
  }, [pathname]);

  // Update document title, meta description, Open Graph tags, and canonical cleanly per view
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
  }, [pathname]);

  const scrollToSection = useCallback((sectionId: string) => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const behavior: ScrollBehavior = prefersReduced ? 'auto' : 'smooth';

    setActiveSection(sectionId);

    if (sectionId === 'home') {
      window.scrollTo({ top: 0, behavior });
      return;
    }

    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior, block: 'start' });
    }
  }, []);

  const handleNavigateRoute = useCallback((nextPath: string) => {
    const normalized = normalizePathname(nextPath);
    const nextUrl = sitePath(normalized);
    if (window.location.pathname !== nextUrl || window.location.hash) {
      window.history.pushState({}, '', nextUrl);
    }
    setPathname(normalized);
    if (normalized === '/') {
      setActiveSection('home');
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const handleNavigateSection = useCallback(
    (sectionId: string) => {
      if (pathname !== '/') {
        const nextUrl = sitePath(sectionId === 'home' ? '/' : `/#${sectionId}`);
        window.history.pushState({}, '', nextUrl);
        setPathname('/');
        setActiveSection(sectionId);
        window.requestAnimationFrame(() => {
          window.requestAnimationFrame(() => {
            scrollToSection(sectionId);
          });
        });
        return;
      }

      const nextUrl = sitePath(sectionId === 'home' ? '/' : `/#${sectionId}`);
      if (window.location.pathname + window.location.hash !== nextUrl) {
        window.history.replaceState({}, '', nextUrl);
      }
      scrollToSection(sectionId);
    },
    [pathname, scrollToSection]
  );

  // Respect initial hash anchor on direct load (e.g. /#services)
  useEffect(() => {
    if (pathname === '/' && window.location.hash) {
      const id = window.location.hash.slice(1);
      if (id) {
        window.requestAnimationFrame(() => scrollToSection(id));
      }
    }
  }, [pathname, scrollToSection]);

  const isHome = pathname === '/';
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
        onNavigateSection={handleNavigateSection}
        onNavigateRoute={handleNavigateRoute}
      />

      <main id="main-content" className="flex-1">
        {isHome ? (
          <HomePage
            onNavigateSection={handleNavigateSection}
            onNavigateRoute={handleNavigateRoute}
          />
        ) : isPilot ? (
          <PilotPage
            onNavigateContact={() => handleNavigateSection('contact')}
            onNavigateFreeResources={() => handleNavigateRoute('/free-resources')}
          />
        ) : isDemos ? (
          <DemosPage
            onNavigateDemo={handleNavigateRoute}
            onNavigatePilot={() => handleNavigateRoute('/pilot')}
            onNavigateFreeResources={() => handleNavigateRoute('/free-resources')}
          />
        ) : activeDemoSlug ? (
          <DemoDetailPage
            slug={activeDemoSlug}
            onNavigateDemos={() => handleNavigateRoute('/demos')}
            onNavigateDemo={handleNavigateRoute}
            onNavigatePilot={() => handleNavigateRoute('/pilot')}
          />
        ) : isFreeResources ? (
          <FreeResourcesPage onNavigateRoute={handleNavigateRoute} />
        ) : isPrivacy ? (
          <PrivacyPage
            onNavigateHome={() => handleNavigateRoute('/')}
            onNavigateContact={() => handleNavigateSection('contact')}
          />
        ) : (
          <NotFoundPage
            onNavigateHome={() => handleNavigateRoute('/')}
            onNavigateContact={() => handleNavigateSection('contact')}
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
