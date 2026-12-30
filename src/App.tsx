/**
 * Mentra Inc — Marketing Website
 *
 * ============================================================================
 * Remaining launch configuration (code/meta only — never visible in UI)
 * ============================================================================
 * 1. [ANALYTICS] -> index.html (<head> GA4 G-WWMLWKJ1EY; no cookie banner active)
 * ============================================================================
 */

import { useCallback, useEffect, useRef, useState } from 'react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { sitePath, type PackageOptionValue } from './config/site';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { DemosPage } from './pages/DemosPage';
import { FaqPage } from './pages/FaqPage';
import { FreeResourcesPage } from './pages/FreeResourcesPage';
import { HomePage } from './pages/HomePage';
import { InsightsPage } from './pages/InsightsPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { PilotPage } from './pages/PilotPage';
import { PrivacyPage } from './pages/PrivacyPage';
import { ServicesPage } from './pages/ServicesPage';
import {
  MCP_SERVER_DEVELOPMENT_FAQS,
  McpServerDevelopmentPage,
} from './pages/McpServerDevelopmentPage';

const MCP_SERVER_DEVELOPMENT_URL = 'https://www.mentrainc.ca/mcp-server-development/';
const MCP_SERVER_DEVELOPMENT_DESCRIPTION =
  'Fixed-price MCP server development for B2B SaaS APIs, delivered in 7 days. Public packages and prices; async, no sales call required.';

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
    canonical: 'https://www.mentrainc.ca/services/',
  },
  insights: {
    title: 'Insights | Mentra Inc',
    description:
      'Practical notes on AI tool design, guardrails, product adoption, and verification habits for B2B SaaS product and API leaders from Mentra Inc.',
    canonical: 'https://www.mentrainc.ca/insights/',
  },
  about: {
    title: 'About | Mentra Inc',
    description:
      'About Mentra Inc — founded in 2023 in Ottawa, Canada, building production-ready MCP servers for B2B SaaS APIs with fixed-price async delivery.',
    canonical: 'https://www.mentrainc.ca/about/',
  },
  faq: {
    title: 'MCP Server FAQ | Mentra Inc',
    description:
      'Frequently asked questions about Mentra Inc’s MCP server builds — supported AI clients, auth and permissions, 7-day timeline, fixed pricing, code ownership, destructive actions, and Care plans.',
    canonical: 'https://www.mentrainc.ca/faq/',
  },
  contact: {
    title: 'Contact & Intake | Mentra Inc',
    description:
      'Start an async MCP server intake or message Mentra Inc at hello@mentrainc.ca — share your API docs URL, auth type, target AI clients, and top use cases for a written fixed-price scope.',
    canonical: 'https://www.mentrainc.ca/contact/',
  },
  pilot: {
    title: 'MCP Server Intake | Mentra Inc',
    description:
      'Start your 7-day Starter MCP server sprint or scope a Standard build or Care plan — fixed price confirmed in writing after intake, fully async delivery, no meetings required.',
    canonical: 'https://www.mentrainc.ca/pilot/',
  },
  demos: {
    title: 'MCP Demo — See a B2B SaaS API Work Inside AI Assistants | Mentra Inc',
    description:
      'Interactive sample-data MCP walkthrough showing how a Mentra-built MCP server exposes a B2B SaaS API inside Claude, ChatGPT, and Cursor with scoped auth, human confirmation, and audit logging.',
    canonical: 'https://www.mentrainc.ca/demos/',
  },
  freeResources: {
    title: 'Free AI Resources | Mentra Inc',
    description:
      'Download practical AI checklists and guardrails from Mentra Inc: AI Workflow Audit Checklist, 25 Practical AI Prompts for Work, and AI Guardrails One-Pager.',
    canonical: 'https://www.mentrainc.ca/free-resources/',
  },
  privacy: {
    title: 'Privacy — Mentra Inc',
    description:
      'Privacy policy for Mentra Inc in Ottawa, Canada — how we handle MCP intake submissions, credentials, least-privilege tokens, client-owned repos, and analytics.',
    canonical: 'https://www.mentrainc.ca/privacy/',
  },
  mcpServerDevelopment: {
    title: 'MCP Server Development for B2B SaaS APIs | Mentra Inc',
    description: MCP_SERVER_DEVELOPMENT_DESCRIPTION,
    canonical: MCP_SERVER_DEVELOPMENT_URL,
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

interface ScrollRequest {
  id: string;
  seq: number;
}

export default function App() {
  const seqRef = useRef(1);
  const [pathname, setPathname] = useState<string>(getRoutePathname);
  const [activeHash, setActiveHash] = useState<string>(getRouteHash);
  const [selectedPackage, setSelectedPackage] = useState<PackageOptionValue | undefined>(
    getInitialPackage
  );
  const [packageSeq, setPackageSeq] = useState<number>(0);
  const [scrollRequest, setScrollRequest] = useState<ScrollRequest | null>(() => {
    const initialHash = getRouteHash();
    return initialHash ? { id: initialHash, seq: 1 } : null;
  });
  const [activeSection, setActiveSection] = useState<string>('home');

  const scrollToElementId = useCallback((elementId: string) => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const behavior: ScrollBehavior = prefersReduced ? 'auto' : 'smooth';

    if (elementId === 'home') {
      window.scrollTo({ top: 0, behavior });
      return;
    }

    const target = document.getElementById(elementId);
    if (!target) return;

    const headerEl = document.querySelector<HTMLElement>('header');
    const headerOffset = Math.max(88, (headerEl?.getBoundingClientRect().height ?? 72) + 16);
    const targetTop = Math.max(0, target.getBoundingClientRect().top + window.scrollY - headerOffset);
    window.scrollTo({ top: targetTop, behavior });
  }, []);

  // Sync route, query param, and hash state with browser back/forward navigation
  useEffect(() => {
    const handlePopState = () => {
      const nextPath = getRoutePathname();
      const nextHash = getRouteHash();
      const nextPkg = getInitialPackage();
      setPathname(nextPath);
      setActiveHash(nextHash);
      if (nextPkg) {
        setSelectedPackage(nextPkg);
        setPackageSeq((prev) => prev + 1);
      } else {
        setSelectedPackage(undefined);
      }
      if (nextHash) {
        seqRef.current += 1;
        setScrollRequest({ id: nextHash, seq: seqRef.current });
      } else {
        setScrollRequest(null);
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
    };
    const handleHashChange = () => {
      const nextHash = getRouteHash();
      setActiveHash(nextHash);
      if (nextHash) {
        seqRef.current += 1;
        setScrollRequest({ id: nextHash, seq: seqRef.current });
      }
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

  // Cleanly redirect any retired /demos/* sub-route back to /demos
  useEffect(() => {
    if (pathname.startsWith('/demos/')) {
      const targetUrl = sitePath('/demos');
      if (window.location.pathname !== targetUrl) {
        window.history.replaceState({}, '', targetUrl);
      }
      setPathname('/demos');
      setActiveHash('');
      setScrollRequest(null);
    }
  }, [pathname]);

  // Update document title, meta description, Open Graph, Twitter, and canonical cleanly per view
  useEffect(() => {
    const meta =
      pathname === '/'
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
                    : pathname === '/demos' || pathname.startsWith('/demos/')
                      ? ROUTE_SEO.demos
                      : pathname === '/free-resources'
                        ? ROUTE_SEO.freeResources
                        : pathname === '/privacy'
                          ? ROUTE_SEO.privacy
                          : pathname === '/mcp-server-development'
                            ? ROUTE_SEO.mcpServerDevelopment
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

    const ogImage =
      pathname === '/mcp-server-development'
        ? 'https://www.mentrainc.ca/assets/banners/banner-mcp-development.svg'
        : 'https://www.mentrainc.ca/assets/aistudio/mentra-hero-photo-unsplash_525ba9a0.jpg';
    document
      .querySelector<HTMLMetaElement>('meta[property="og:image"]')
      ?.setAttribute('content', ogImage);
    document
      .querySelector<HTMLMetaElement>('meta[name="twitter:image"]')
      ?.setAttribute('content', ogImage);
  }, [pathname]);

  useEffect(() => {
    const schemaId = 'mcp-server-development-structured-data';
    const existingScript = document.getElementById(schemaId);
    if (pathname !== '/mcp-server-development') {
      existingScript?.remove();
      return;
    }
    if (existingScript) return;

    const schema = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Service',
          name: 'MCP Server Development for B2B SaaS APIs',
          provider: { '@type': 'Organization', name: 'Mentra Inc', url: 'https://www.mentrainc.ca/' },
          url: MCP_SERVER_DEVELOPMENT_URL,
          description: MCP_SERVER_DEVELOPMENT_DESCRIPTION,
          offers: [
            {
              '@type': 'Offer',
              name: 'Starter',
              price: '1500',
              priceCurrency: 'CAD',
              description:
                'Up to 8 read-only tools, API-key authentication, tests, install guidance, and 7-day delivery once intake, sandbox, and scope are agreed. HST not included.',
            },
            {
              '@type': 'Offer',
              name: 'Standard',
              price: '2900',
              priceCurrency: 'CAD',
              description:
                'Up to 12 tools, OAuth 2.1, human confirmation for writes, audit logging, rate-limit handling, and marketplace/listing kit. Listing approval is not guaranteed. HST not included.',
            },
            {
              '@type': 'Offer',
              name: 'Care',
              price: '249',
              priceCurrency: 'CAD',
              priceSpecification: {
                '@type': 'UnitPriceSpecification',
                price: '249',
                priceCurrency: 'CAD',
                unitText: 'MONTH',
              },
              description: 'Monthly maintenance and compatibility, month-to-month, cancel anytime, no lock-in. HST not included.',
            },
          ],
        },
        {
          '@type': 'FAQPage',
          mainEntity: MCP_SERVER_DEVELOPMENT_FAQS.map((item) => ({
            '@type': 'Question',
            name: item.question,
            acceptedAnswer: { '@type': 'Answer', text: item.answer },
          })),
        },
      ],
    };
    const script = document.createElement('script');
    script.id = schemaId;
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify(schema);
    document.head.appendChild(script);
  }, [pathname]);

  // Execute hash scroll strictly AFTER React has committed the target page DOM
  useEffect(() => {
    if (!scrollRequest) return;
    let cancelled = false;
    const raf1 = window.requestAnimationFrame(() => {
      const raf2 = window.requestAnimationFrame(() => {
        if (!cancelled) {
          scrollToElementId(scrollRequest.id);
        }
      });
      return () => window.cancelAnimationFrame(raf2);
    });
    return () => {
      cancelled = true;
      window.cancelAnimationFrame(raf1);
    };
  }, [pathname, scrollRequest, scrollToElementId]);

  const handleNavigateRoute = useCallback((nextPath: string) => {
    const [pathAndQuery, hashFragment = ''] = nextPath.split('#');
    const [rawPath, queryString = ''] = pathAndQuery.split('?');
    let normalized = normalizePathname(rawPath);
    if (normalized.startsWith('/demos/')) {
      normalized = '/demos';
    }
    const urlPath =
      normalized === '/' || !rawPath.endsWith('/') ? normalized : `${normalized}/`;
    const queryPart = queryString ? `?${queryString}` : '';
    const hashPart = hashFragment ? `#${hashFragment}` : '';
    const nextUrl = sitePath(`${urlPath}${queryPart}${hashPart}`);

    if (window.location.pathname + window.location.search + window.location.hash !== nextUrl) {
      window.history.pushState({}, '', nextUrl);
    }

    const parsedPackage = parsePackageParam(queryString ? `?${queryString}` : '');
    if (parsedPackage) {
      setSelectedPackage(parsedPackage);
      setPackageSeq((prev) => prev + 1);
    } else if (normalized !== '/pilot' && normalized !== '/contact') {
      setSelectedPackage(undefined);
    }

    setPathname(normalized);
    setActiveHash(hashFragment);

    if (normalized === '/' && !hashFragment) {
      setActiveSection('home');
    }

    if (hashFragment) {
      seqRef.current += 1;
      setScrollRequest({ id: hashFragment, seq: seqRef.current });
    } else {
      setScrollRequest(null);
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, []);

  const handleNavigateSection = useCallback(
    (sectionId: string) => {
      if (pathname !== '/') {
        const nextUrl = sitePath(sectionId === 'home' ? '/' : `/#${sectionId}`);
        window.history.pushState({}, '', nextUrl);
        setPathname('/');
        setActiveHash(sectionId === 'home' ? '' : sectionId);
        setActiveSection(sectionId);
        seqRef.current += 1;
        setScrollRequest({ id: sectionId, seq: seqRef.current });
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

  const isHome = pathname === '/';
  const isServices = pathname === '/services';
  const isInsights = pathname === '/insights';
  const isAbout = pathname === '/about';
  const isFaq = pathname === '/faq';
  const isContact = pathname === '/contact';
  const isPilot = pathname === '/pilot';
  const isDemos = pathname === '/demos' || pathname.startsWith('/demos/');
  const isFreeResources = pathname === '/free-resources';
  const isPrivacy = pathname === '/privacy';
  const isMcpServerDevelopment = pathname === '/mcp-server-development';

  return (
    <div className="flex min-h-screen flex-col bg-[#FFFFFF] text-[#000000]">
      <Header
        currentPath={isDemos ? '/demos' : pathname}
        activeSection={activeSection}
        activeHash={activeHash}
        onNavigateSection={handleNavigateSection}
        onNavigateRoute={handleNavigateRoute}
      />

      <main id="main-content" tabIndex={-1} className="flex-1 outline-none">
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
            onNavigateIntake={() => handleNavigateRoute('/pilot#intake-form')}
          />
        ) : isContact ? (
          <ContactPage
            onNavigateHome={() => handleNavigateRoute('/')}
            initialPackage={selectedPackage}
            initialPackageSeq={packageSeq}
          />
        ) : isPilot ? (
          <PilotPage
            onNavigateHome={() => handleNavigateRoute('/')}
            onNavigateRoute={handleNavigateRoute}
            initialPackage={selectedPackage}
            initialPackageSeq={packageSeq}
          />
        ) : isDemos ? (
          <DemosPage
            onNavigateHome={() => handleNavigateRoute('/')}
            onNavigateRoute={handleNavigateRoute}
          />
        ) : isFreeResources ? (
          <FreeResourcesPage onNavigateRoute={handleNavigateRoute} />
        ) : isPrivacy ? (
          <PrivacyPage
            onNavigateHome={() => handleNavigateRoute('/')}
            onNavigateContact={() => handleNavigateRoute('/contact')}
          />
        ) : isMcpServerDevelopment ? (
          <McpServerDevelopmentPage onNavigateRoute={handleNavigateRoute} />
        ) : (
          <NotFoundPage
            onNavigateHome={() => handleNavigateRoute('/')}
            onNavigateContact={() => handleNavigateRoute('/pilot#intake-form')}
          />
        )}
      </main>

      <Footer
        currentPath={isDemos ? '/demos' : pathname}
        onNavigateSection={handleNavigateSection}
        onNavigateRoute={handleNavigateRoute}
      />
    </div>
  );
}
