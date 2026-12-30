import { sitePath } from './site';

export interface BannerAsset {
  readonly src: string;
  readonly width: 1600;
  readonly height: 686;
  readonly alt?: string;
  readonly objectPosition?: string;
}

/**
 * Distinct 21:9 (1600x686) WebP editorial banner images — one unique image per
 * non-home page. None are reused across pages and none duplicate the home hero.
 */
export const PAGE_BANNERS = {
  services: {
    src: sitePath('/assets/banners/banner-services.webp'),
    width: 1600,
    height: 686,
    objectPosition: 'object-[78%_25%] sm:object-center',
  },
  mcpDevelopment: {
    src: sitePath('/assets/banners/banner-mcp-development.svg'),
    width: 1600,
    height: 686,
    alt: 'Illustration of a SaaS API connected to a permission-aware MCP server and AI assistant',
    objectPosition: 'object-center',
  },
  pilot: {
    src: sitePath('/assets/banners/banner-pilot.webp'),
    width: 1600,
    height: 686,
    objectPosition: 'object-[72%_20%] sm:object-center',
  },
  demos: {
    src: sitePath('/assets/banners/banner-demos.webp'),
    width: 1600,
    height: 686,
    objectPosition: 'object-[82%_45%] sm:object-center',
  },
  freeResources: {
    src: sitePath('/assets/banners/banner-free-resources.webp'),
    width: 1600,
    height: 686,
    objectPosition: 'object-[75%_50%] sm:object-center',
  },
  insights: {
    src: sitePath('/assets/banners/banner-insights.webp'),
    width: 1600,
    height: 686,
    objectPosition: 'object-[78%_25%] sm:object-center',
  },
  about: {
    src: sitePath('/assets/banners/banner-about.webp'),
    width: 1600,
    height: 686,
    objectPosition: 'object-[78%_20%] sm:object-center',
  },
  faq: {
    src: sitePath('/assets/banners/banner-faq.webp'),
    width: 1600,
    height: 686,
    objectPosition: 'object-[76%_25%] sm:object-center',
  },
  contact: {
    src: sitePath('/assets/banners/banner-contact.webp'),
    width: 1600,
    height: 686,
    objectPosition: 'object-[75%_25%] sm:object-center',
  },
  privacy: {
    src: sitePath('/assets/banners/banner-privacy.webp'),
    width: 1600,
    height: 686,
    objectPosition: 'object-[78%_50%] sm:object-center',
  },
  notFound: {
    src: sitePath('/assets/banners/banner-not-found.webp'),
    width: 1600,
    height: 686,
    objectPosition: 'object-[80%_45%] sm:object-center',
  },
} as const satisfies Record<string, BannerAsset>;
