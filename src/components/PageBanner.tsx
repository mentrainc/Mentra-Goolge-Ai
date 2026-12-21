import { ChevronRight } from 'lucide-react';

export interface BreadcrumbItem {
  label: string;
  href?: string;
  onClick?: () => void;
}

export interface PageBannerProps {
  breadcrumbs: readonly BreadcrumbItem[];
  title: string;
  eyebrow?: string;
  subtitle?: string;
}

/**
 * Shared compact page banner rendered directly below the site header on every
 * non-home page. Uses Mentra's deep navy gradient, sky-blue accents, amber
 * accents, a semantic Breadcrumb nav, a single <h1> title, and subtle
 * text-free abstract decorative shapes (aria-hidden).
 */
export function PageBanner({
  breadcrumbs,
  title,
  eyebrow,
  subtitle,
}: PageBannerProps) {
  return (
    <section className="relative overflow-hidden border-b border-[#20A4E2]/30 bg-gradient-to-br from-[#08172B] via-[#0B1F3A] to-[#132E54] text-[#FFFFFF]">
      {/* Subtle abstract decorative shapes in sky blue & amber (no text, aria-hidden) */}
      <svg
        viewBox="0 0 1200 220"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        focusable="false"
        preserveAspectRatio="xMaxYMid slice"
        className="pointer-events-none absolute inset-0 h-full w-full"
      >
        {/* Soft architectural arch on right */}
        <path
          d="M840 220V116C840 48 896 0 964 0H1200V220H840Z"
          fill="#20A4E2"
          fillOpacity="0.08"
        />
        {/* Layered translucent sky-blue circle */}
        <circle cx="1070" cy="64" r="118" fill="#20A4E2" fillOpacity="0.11" />
        {/* Warm amber accent arc & floating dots */}
        <circle
          cx="962"
          cy="176"
          r="58"
          stroke="#FFBF23"
          strokeOpacity="0.2"
          strokeWidth="2.5"
        />
        <circle cx="912" cy="54" r="5" fill="#FFBF23" fillOpacity="0.45" />
        <circle cx="1124" cy="154" r="6" fill="#20A4E2" fillOpacity="0.35" />
        <circle cx="1038" cy="128" r="3.5" fill="#EAF4FD" fillOpacity="0.25" />
        {/* Subtle geometric hairline */}
        <path
          d="M780 220L930 0"
          stroke="#20A4E2"
          strokeOpacity="0.16"
          strokeWidth="1.5"
        />
      </svg>

      <div className="relative mx-auto max-w-6xl px-4 py-7 sm:px-6 sm:py-9 lg:px-8 lg:py-10">
        <nav aria-label="Breadcrumb" className="mb-3">
          <ol className="flex flex-wrap items-center gap-1 text-xs font-bold tracking-wide text-[#EAF4FD]/85">
            {breadcrumbs.map((item, index) => {
              const isCurrent = index === breadcrumbs.length - 1;
              return (
                <li key={`${item.label}-${index}`} className="inline-flex items-center gap-1">
                  {index > 0 && (
                    <ChevronRight
                      className="h-3.5 w-3.5 shrink-0 text-[#20A4E2]"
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
                      className="rounded px-1 py-0.5 text-[#EAF4FD] underline-offset-4 transition-colors hover:text-[#FFBF23] hover:underline decoration-[#FFBF23] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFBF23]"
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
          <p className="mb-1.5 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#56C2F0]">
            <span
              className="inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-[#FFBF23]"
              aria-hidden="true"
            />
            <span>{eyebrow}</span>
          </p>
        )}

        <h1 className="max-w-4xl text-2xl font-black leading-[1.2] tracking-tight text-[#FFFFFF] sm:text-3xl lg:text-[2.25rem]">
          {title}
        </h1>

        <div className="mt-3.5 h-1 w-14 rounded-full bg-[#FFBF23]" aria-hidden="true" />

        {subtitle && (
          <p className="mt-3.5 max-w-3xl text-sm font-normal leading-[1.7] text-[#EAF4FD] sm:text-base">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}
