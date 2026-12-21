import { sitePath } from './site';
import type { DemoSlug } from '../data/demosContent';

export interface BannerAsset {
  readonly src: string;
  readonly width: 1600;
  readonly height: 686;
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
    objectPosition: 'object-center',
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

export const DEMO_PAGE_BANNERS: Record<DemoSlug, BannerAsset> = {
  'cafe-prep': {
    src: sitePath('/assets/banners/banner-cafe-prep.webp'),
    width: 1600,
    height: 686,
    objectPosition: 'object-[76%_25%] sm:object-center',
  },
  'tire-store': {
    src: sitePath('/assets/banners/banner-tire-store.webp'),
    width: 1600,
    height: 686,
    objectPosition: 'object-[72%_25%] sm:object-center',
  },
  'dental-intake': {
    src: sitePath('/assets/banners/banner-dental-intake.webp'),
    width: 1600,
    height: 686,
    objectPosition: 'object-[72%_30%] sm:object-center',
  },
  'property-maintenance': {
    src: sitePath('/assets/banners/banner-property-maintenance.webp'),
    width: 1600,
    height: 686,
    objectPosition: 'object-[74%_35%] sm:object-center',
  },
};
