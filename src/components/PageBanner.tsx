import { ChevronRight } from 'lucide-react';
import type { BannerAsset } from '../config/banners';

export interface BreadcrumbItem {
  label: string;
  href?: string;
  onClick?: () => void;
}

export interface PageBannerProps {
  banner: BannerAsset;
  breadcrumbs: readonly BreadcrumbItem[];
  title: string;
  eyebrow?: string;
  subtitle?: string;
}

/**
 * Shared wide cinematic image banner rendered directly below the site header
 * on every non-home page. Uses a distinct 21:9 (1600x686) WebP illustration per
 * page behind a left-weighted deep-navy scrim so breadcrumbs, <h1> title,
 * amber accent bar, and subtitle remain crisp and accessible on all viewports.
 */
export function PageBanner({
  banner,
  breadcrumbs,
  title,
  eyebrow,
  subtitle,
}: PageBannerProps) {
  return (
    <section className="relative flex min-h-[240px] w-full items-center overflow-hidden border-b-2 border-[#20A4E2]/50 bg-[#08172B] text-[#FFFFFF] sm:min-h-[280px] lg:min-h-[320px] xl:min-h-[350px]">
      {/* Full-bleed decorative editorial banner image (alt="" + aria-hidden) */}
      <img
        src={banner.src}
        alt={banner.alt ?? ''}
        aria-hidden={banner.alt ? undefined : true}
        width={banner.width}
        height={banner.height}
        loading="eager"
        fetchPriority="high"
        decoding="async"
        className={`pointer-events-none absolute inset-0 h-full w-full select-none object-cover ${
          banner.objectPosition ?? 'object-center'
        }`}
      />

      {/* Left-weighted deep-navy scrim for guaranteed text legibility over the artwork */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#061224]/95 via-[#0B1F3A]/85 via-55% to-[#0B1F3A]/35 sm:via-[#0B1F3A]/80 sm:via-48% sm:to-[#0B1F3A]/20"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#061224]/65 via-transparent to-[#061224]/30"
      />

      {/* Left-aligned breadcrumb, eyebrow, single <h1>, amber bar, and subtitle */}
      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8 lg:py-12">
        <div className="max-w-2xl">
          <nav aria-label="Breadcrumb" className="mb-3">
            <ol className="flex flex-wrap items-center gap-1 text-xs font-bold tracking-wide text-[#EAF4FD]">
              {breadcrumbs.map((item, index) => {
                const isCurrent = index === breadcrumbs.length - 1;
                return (
                  <li key={`${item.label}-${index}`} className="inline-flex items-center gap-1">
                    {index > 0 && (
                      <ChevronRight
                        className="h-3.5 w-3.5 shrink-0 text-[#56C2F0]"
                        aria-hidden="true"
                      />
                    )}
                    {isCurrent ? (
                      <span aria-current="page" className="px-1 py-0.5 text-[#FFBF23]">
                        {item.label}
                      </span>
                    ) : (
                      <a
                        href={item.href}
                        onClick={(e) => {
                          if (item.onClick) {
                            e.preventDefault();
                            item.onClick();
                          }
                        }}
                        className="rounded px-1 py-0.5 text-[#FFFFFF] underline-offset-4 transition-colors hover:text-[#FFBF23] hover:underline decoration-[#FFBF23] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFBF23]"
                      >
                        {item.label}
                      </a>
                    )}
                  </li>
                );
              })}
            </ol>
          </nav>

          {eyebrow && (
            <p className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#56C2F0]">
              <span
                className="inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-[#FFBF23]"
                aria-hidden="true"
              />
              <span>{eyebrow}</span>
            </p>
          )}

          <h1 className="text-2xl font-black leading-[1.18] tracking-tight text-[#FFFFFF] drop-shadow-[0_1px_2px_rgba(0,0,0,0.45)] sm:text-4xl lg:text-[2.5rem]">
            {title}
          </h1>

          <div className="mt-3.5 h-1 w-14 rounded-full bg-[#FFBF23]" aria-hidden="true" />

          {subtitle && (
            <p className="mt-3.5 max-w-xl text-sm font-normal leading-[1.7] text-[#EAF4FD] drop-shadow-[0_1px_2px_rgba(0,0,0,0.4)] sm:text-base">
              {subtitle}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
