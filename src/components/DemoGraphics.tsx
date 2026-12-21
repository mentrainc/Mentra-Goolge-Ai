import type { DemoSlug } from '../data/demosContent';

interface DemoArtworkProps {
  slug: DemoSlug;
  theme?: 'light' | 'dark';
  className?: string;
}

/**
 * Distinct flat editorial SVG thumbnails for the /demos index cards,
 * strictly in the Mentra brand palette and with ZERO text, letters,
 * numbers, or logos inside the graphics. Decorative (aria-hidden).
 */
export function DemoArtwork({
  slug,
  theme = 'light',
  className = 'w-full h-auto',
}: DemoArtworkProps) {
  const isDark = theme === 'dark';
  const canvasFill = isDark ? '#122B4D' : '#EAF4FD';
  const canvasStroke = isDark ? '#20A4E2' : 'none';
  const canvasStrokeOpacity = isDark ? 0.35 : 0;
  const arrowStroke = isDark ? '#FFBF23' : '#20A4E2';

  if (slug === 'cafe-prep') {
    return (
      <svg
        viewBox="0 0 360 200"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        focusable="false"
        className={className}
      >
        <rect
          x="1"
          y="1"
          width="358"
          height="198"
          rx="20"
          fill={canvasFill}
          stroke={canvasStroke}
          strokeOpacity={canvasStrokeOpacity}
          strokeWidth={isDark ? 1.5 : 0}
        />

        {/* Left: Café counter inputs (steaming cup + pastry + weather sun) */}
        <rect x="20" y="28" width="124" height="144" rx="14" fill="#FFFFFF" />
        {/* Sun/weather dot accent */}
        <circle cx="122" cy="48" r="9" fill="#FFBF23" />
        {/* Steaming coffee cup */}
        <path
          d="M58 48C56 42 61 39 59 34M70 48C68 42 73 39 71 34"
          stroke="#20A4E2"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <path
          d="M90 66H96C101 66 105 70 105 75C105 80 101 84 96 84H90"
          stroke="#20A4E2"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <rect x="44" y="56" width="48" height="40" rx="10" fill="#20A4E2" />
        <rect x="38" y="98" width="60" height="7" rx="3.5" fill="#0B1F3A" />
        {/* Stock/par bars */}
        <rect x="34" y="118" width="96" height="8" rx="4" fill="#EAF4FD" />
        <rect x="34" y="118" width="64" height="8" rx="4" fill="#FFBF23" />
        <rect x="34" y="134" width="96" height="8" rx="4" fill="#EAF4FD" />
        <rect x="34" y="134" width="42" height="8" rx="4" fill="#20A4E2" />
        <rect x="34" y="150" width="68" height="6" rx="3" fill="#0B1F3A" fillOpacity="0.2" />

        {/* Flow arrow */}
        <path
          d="M156 100H184M177 92L186 100L177 108"
          stroke={arrowStroke}
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Right: Prep checklist, Par check, Draft supplier order */}
        <rect x="198" y="24" width="142" height="46" rx="12" fill="#FFFFFF" />
        <circle cx="216" cy="47" r="9" fill="#20A4E2" />
        <path
          d="M212 47L215 50L221 44"
          stroke="#FFFFFF"
          strokeWidth="2.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <rect x="234" y="40" width="76" height="6" rx="3" fill="#000000" />
        <rect x="234" y="51" width="90" height="5" rx="2.5" fill="#20A4E2" fillOpacity="0.45" />

        <rect x="198" y="78" width="142" height="46" rx="12" fill="#FFBF23" />
        <rect x="212" y="91" width="54" height="6" rx="3" fill="#000000" />
        <rect x="212" y="103" width="110" height="6" rx="3" fill="#000000" fillOpacity="0.5" />
        <circle cx="316" cy="94" r="7" fill="#FFFFFF" />

        <rect x="198" y="132" width="142" height="44" rx="12" fill="#FFFFFF" />
        <rect x="212" y="144" width="20" height="20" rx="5" fill="#EAF4FD" stroke="#20A4E2" strokeWidth="2" />
        <rect x="240" y="146" width="84" height="6" rx="3" fill="#000000" />
        <rect x="240" y="157" width="58" height="5" rx="2.5" fill="#20A4E2" fillOpacity="0.45" />
      </svg>
    );
  }

  if (slug === 'tire-store') {
    return (
      <svg
        viewBox="0 0 360 200"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        focusable="false"
        className={className}
      >
        <rect
          x="1"
          y="1"
          width="358"
          height="198"
          rx="20"
          fill={canvasFill}
          stroke={canvasStroke}
          strokeOpacity={canvasStrokeOpacity}
          strokeWidth={isDark ? 1.5 : 0}
        />

        {/* Left: Tire wheel silhouette + vehicle specs card */}
        <rect x="20" y="26" width="124" height="148" rx="14" fill="#FFFFFF" />
        {/* Stylized Tire & Rim */}
        <circle cx="82" cy="80" r="36" fill="#0B1F3A" />
        <circle cx="82" cy="80" r="24" fill="#20A4E2" />
        <circle cx="82" cy="80" r="17" fill="#EAF4FD" />
        <path
          d="M82 63V97M65 80H99M70 68L94 92M94 68L70 92"
          stroke="#0B1F3A"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <circle cx="82" cy="80" r="6" fill="#FFBF23" />
        {/* Abstract spec bars */}
        <rect x="34" y="130" width="96" height="7" rx="3.5" fill="#0B1F3A" />
        <rect x="34" y="144" width="72" height="6" rx="3" fill="#20A4E2" fillOpacity="0.5" />
        <rect x="34" y="156" width="48" height="6" rx="3" fill="#FFBF23" />

        {/* Flow arrow */}
        <path
          d="M156 100H184M177 92L186 100L177 108"
          stroke={arrowStroke}
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Right: Fitment check, Draft Quote (blank price bar), Appointment request */}
        <rect x="198" y="24" width="142" height="44" rx="12" fill="#FFFFFF" />
        <circle cx="216" cy="46" r="9" fill="#20A4E2" />
        <path
          d="M212 46L215 49L221 43"
          stroke="#FFFFFF"
          strokeWidth="2.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <rect x="234" y="39" width="84" height="6" rx="3" fill="#000000" />
        <rect x="234" y="50" width="60" height="5" rx="2.5" fill="#20A4E2" fillOpacity="0.45" />

        <rect x="198" y="76" width="142" height="50" rx="12" fill="#FFBF23" />
        <rect x="212" y="88" width="62" height="6" rx="3" fill="#000000" />
        {/* Clean blank confirmation price slot (zero text) */}
        <rect x="212" y="100" width="114" height="16" rx="6" fill="#FFFFFF" />

        <rect x="198" y="134" width="142" height="42" rx="12" fill="#FFFFFF" />
        <rect x="212" y="145" width="22" height="20" rx="5" fill="#20A4E2" />
        <circle cx="218" cy="155" r="2.2" fill="#FFFFFF" />
        <circle cx="228" cy="155" r="2.2" fill="#FFBF23" />
        <rect x="242" y="147" width="76" height="6" rx="3" fill="#000000" />
        <rect x="242" y="158" width="52" height="5" rx="2.5" fill="#20A4E2" fillOpacity="0.45" />
      </svg>
    );
  }

  if (slug === 'dental-intake') {
    return (
      <svg
        viewBox="0 0 360 200"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        focusable="false"
        className={className}
      >
        <rect
          x="1"
          y="1"
          width="358"
          height="198"
          rx="20"
          fill={canvasFill}
          stroke={canvasStroke}
          strokeOpacity={canvasStrokeOpacity}
          strokeWidth={isDark ? 1.5 : 0}
        />

        {/* Left: Clinic intake card with minimalist tooth emblem */}
        <rect x="20" y="24" width="124" height="152" rx="14" fill="#FFFFFF" />
        <circle cx="82" cy="70" r="28" fill="#EAF4FD" />
        {/* Clean flat tooth silhouette */}
        <path
          d="M72 54C66 54 62 60 63 68C64 76 67 88 72 88C75 88 77 80 82 80C87 80 89 88 92 88C97 88 100 76 101 68C102 60 98 54 92 54C88 54 85 57 82 57C79 57 76 54 72 54Z"
          fill="#20A4E2"
        />
        <rect x="36" y="114" width="92" height="7" rx="3.5" fill="#0B1F3A" />
        <rect x="36" y="129" width="76" height="6" rx="3" fill="#20A4E2" fillOpacity="0.45" />
        <rect x="36" y="143" width="84" height="6" rx="3" fill="#20A4E2" fillOpacity="0.3" />
        <rect x="36" y="156" width="54" height="7" rx="3.5" fill="#FFBF23" />

        {/* Flow arrow */}
        <path
          d="M156 100H184M177 92L186 100L177 108"
          stroke={arrowStroke}
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Right: Clean patient summary, Missing-info flag, Front-desk approval shield */}
        <rect x="198" y="24" width="142" height="44" rx="12" fill="#FFFFFF" />
        <circle cx="216" cy="46" r="9" fill="#20A4E2" />
        <rect x="234" y="39" width="84" height="6" rx="3" fill="#000000" />
        <rect x="234" y="50" width="64" height="5" rx="2.5" fill="#20A4E2" fillOpacity="0.45" />

        <rect x="198" y="78" width="142" height="44" rx="12" fill="#FFBF23" />
        <circle cx="216" cy="100" r="8" fill="#0B1F3A" />
        <rect x="214.5" y="95" width="3" height="6" rx="1.5" fill="#FFFFFF" />
        <circle cx="216" cy="104.5" r="1.5" fill="#FFFFFF" />
        <rect x="234" y="93" width="90" height="6" rx="3" fill="#000000" />
        <rect x="234" y="104" width="62" height="5" rx="2.5" fill="#000000" fillOpacity="0.55" />

        <rect x="198" y="132" width="142" height="44" rx="12" fill="#FFFFFF" />
        <path
          d="M216 142L227 146V154C227 160 222 165 216 167C210 165 205 160 205 154V146L216 142Z"
          fill="#20A4E2"
        />
        <path
          d="M212 154.5L215 157.5L221 151.5"
          stroke="#FFFFFF"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <rect x="236" y="147" width="84" height="6" rx="3" fill="#000000" />
        <rect x="236" y="158" width="58" height="5" rx="2.5" fill="#20A4E2" fillOpacity="0.45" />
      </svg>
    );
  }

  // property-maintenance
  return (
    <svg
      viewBox="0 0 360 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <rect
        x="1"
        y="1"
        width="358"
        height="198"
        rx="20"
        fill={canvasFill}
        stroke={canvasStroke}
        strokeOpacity={canvasStrokeOpacity}
        strokeWidth={isDark ? 1.5 : 0}
      />

      {/* Left: Multi-unit building facade + tenant message bubbles */}
      <rect x="20" y="26" width="124" height="148" rx="14" fill="#FFFFFF" />
      {/* Building body */}
      <rect x="40" y="46" width="84" height="114" rx="8" fill="#0B1F3A" />
      {/* Lit apartment windows */}
      <rect x="52" y="58" width="16" height="14" rx="3" fill="#FFBF23" />
      <rect x="74" y="58" width="16" height="14" rx="3" fill="#EAF4FD" />
      <rect x="96" y="58" width="16" height="14" rx="3" fill="#20A4E2" />
      <rect x="52" y="80" width="16" height="14" rx="3" fill="#EAF4FD" />
      <rect x="74" y="80" width="16" height="14" rx="3" fill="#FFBF23" />
      <rect x="96" y="80" width="16" height="14" rx="3" fill="#EAF4FD" />
      <rect x="52" y="102" width="16" height="14" rx="3" fill="#20A4E2" />
      <rect x="74" y="102" width="16" height="14" rx="3" fill="#EAF4FD" />
      <rect x="96" y="102" width="16" height="14" rx="3" fill="#FFBF23" />
      {/* Building doorway */}
      <rect x="72" y="130" width="20" height="30" rx="4" fill="#20A4E2" />

      {/* Flow arrow */}
      <path
        d="M156 100H184M177 92L186 100L177 108"
        stroke={arrowStroke}
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Right: Urgency triage badge, Draft work order, Manager approval */}
      <rect x="198" y="24" width="142" height="44" rx="12" fill="#FFBF23" />
      <circle cx="216" cy="46" r="8" fill="#0B1F3A" />
      <rect x="234" y="39" width="80" height="6" rx="3" fill="#000000" />
      <rect x="234" y="50" width="56" height="5" rx="2.5" fill="#000000" fillOpacity="0.55" />

      <rect x="198" y="78" width="142" height="46" rx="12" fill="#FFFFFF" />
      <rect x="212" y="90" width="22" height="22" rx="6" fill="#EAF4FD" stroke="#20A4E2" strokeWidth="2" />
      <rect x="242" y="93" width="84" height="6" rx="3" fill="#000000" />
      <rect x="242" y="104" width="64" height="5" rx="2.5" fill="#20A4E2" fillOpacity="0.45" />

      <rect x="198" y="134" width="142" height="42" rx="12" fill="#FFFFFF" />
      <circle cx="216" cy="155" r="9" fill="#20A4E2" />
      <path
        d="M212 155L215 158L221 152"
        stroke="#FFFFFF"
        strokeWidth="2.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <rect x="234" y="148" width="86" height="6" rx="3" fill="#000000" />
      <rect x="234" y="159" width="60" height="5" rx="2.5" fill="#20A4E2" fillOpacity="0.45" />
    </svg>
  );
}
