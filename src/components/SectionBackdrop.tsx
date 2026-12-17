/**
 * SectionBackdrop — Flat, subtle faceted corner shapes strictly using
 * #20A4E2, #FFBF23, and #FFFFFF (no gradients, no shadows).
 * Always aria-hidden and pointer-events-none.
 */

type BackdropVariant = 'on-white-right' | 'on-white-left' | 'on-yellow';

interface SectionBackdropProps {
  variant: BackdropVariant;
}

export function SectionBackdrop({ variant }: SectionBackdropProps) {
  if (variant === 'on-yellow') {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 520"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
        className="pointer-events-none absolute inset-0 h-full w-full select-none"
      >
        <polygon points="0,0 240,0 110,130 0,84" fill="#FFFFFF" fillOpacity="0.18" />
        <polygon points="1220,0 1440,0 1440,190 1310,105" fill="#FFFFFF" fillOpacity="0.2" />
        <polygon points="1180,520 1440,350 1440,520" fill="#20A4E2" fillOpacity="0.1" />
        <polygon points="0,420 170,520 0,520" fill="#FFFFFF" fillOpacity="0.14" />
      </svg>
    );
  }

  if (variant === 'on-white-left') {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 520"
        fill="none"
        preserveAspectRatio="xMinYMax slice"
        className="pointer-events-none absolute inset-0 h-full w-full select-none"
      >
        <polygon points="0,0 200,0 90,110 0,68" fill="#20A4E2" fillOpacity="0.06" />
        <polygon points="1260,520 1440,360 1440,520" fill="#FFBF23" fillOpacity="0.14" />
        <polygon points="1345,520 1440,430 1440,520" fill="#20A4E2" fillOpacity="0.07" />
      </svg>
    );
  }

  // 'on-white-right'
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1440 520"
      fill="none"
      preserveAspectRatio="xMaxYMin slice"
      className="pointer-events-none absolute inset-0 h-full w-full select-none"
    >
      <polygon points="1200,0 1440,0 1440,190 1300,100" fill="#20A4E2" fillOpacity="0.06" />
      <polygon points="1300,100 1440,190 1440,290 1355,215" fill="#FFBF23" fillOpacity="0.14" />
      <polygon points="0,410 150,520 0,520" fill="#20A4E2" fillOpacity="0.05" />
    </svg>
  );
}
