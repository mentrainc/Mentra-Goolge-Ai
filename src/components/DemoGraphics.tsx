import type { DemoSlug } from '../data/demosContent';

interface DemoArtworkProps {
  slug: DemoSlug;
  theme?: 'light' | 'dark';
  className?: string;
}

/**
 * Distinct flat editorial SVG illustrations strictly in the Mentra palette
 * (plus deep navy #122B4D when rendered on the dark-navy demo sub-page hero).
 * Always decorative (aria-hidden) alongside accessible HTML headings and text.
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

  if (slug === 'inbox-to-action') {
    return (
      <svg
        viewBox="0 0 360 200"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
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

        {/* Left: Incoming email card */}
        <rect x="20" y="34" width="122" height="132" rx="14" fill="#FFFFFF" />
        <rect x="32" y="48" width="98" height="44" rx="8" fill="#20A4E2" />
        <path
          d="M36 53L81 80L126 53"
          stroke="#FFFFFF"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <rect x="32" y="104" width="72" height="7" rx="3.5" fill="#000000" />
        <rect x="32" y="119" width="96" height="6" rx="3" fill="#20A4E2" fillOpacity="0.45" />
        <rect x="32" y="132" width="84" height="6" rx="3" fill="#20A4E2" fillOpacity="0.45" />
        <rect x="32" y="146" width="52" height="8" rx="4" fill="#FFBF23" />

        {/* Flow arrow */}
        <path
          d="M154 100H184M177 92L186 100L177 108"
          stroke={arrowStroke}
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Right: Structured summary, draft & checklist */}
        <rect x="198" y="24" width="142" height="44" rx="12" fill="#FFFFFF" />
        <circle cx="216" cy="46" r="8" fill="#20A4E2" />
        <rect x="232" y="39" width="66" height="6" rx="3" fill="#000000" />
        <rect x="232" y="50" width="94" height="5" rx="2.5" fill="#20A4E2" fillOpacity="0.45" />

        <rect x="198" y="78" width="142" height="48" rx="12" fill="#FFBF23" />
        <rect x="212" y="90" width="60" height="6" rx="3" fill="#000000" />
        <rect x="212" y="102" width="112" height="5" rx="2.5" fill="#000000" fillOpacity="0.55" />
        <rect x="212" y="112" width="88" height="5" rx="2.5" fill="#000000" fillOpacity="0.55" />

        <rect x="198" y="136" width="142" height="40" rx="12" fill="#FFFFFF" />
        <circle cx="216" cy="156" r="9" fill="#20A4E2" />
        <path
          d="M212 156L215 159L221 153"
          stroke="#FFFFFF"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <rect x="233" y="150" width="92" height="6" rx="3" fill="#000000" />
        <rect x="233" y="161" width="64" height="5" rx="2.5" fill="#20A4E2" fillOpacity="0.45" />
      </svg>
    );
  }

  if (slug === 'document-qa') {
    return (
      <svg
        viewBox="0 0 360 200"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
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

        {/* Left: Numbered policy document */}
        <rect x="22" y="24" width="134" height="152" rx="14" fill="#FFFFFF" />
        <rect x="36" y="40" width="20" height="14" rx="4" fill="#20A4E2" />
        <rect x="64" y="44" width="76" height="6" rx="3" fill="#000000" />
        <rect x="36" y="64" width="104" height="5" rx="2.5" fill="#20A4E2" fillOpacity="0.35" />

        {/* Highlighted cited section */}
        <rect x="32" y="79" width="114" height="44" rx="8" fill="#FFBF23" />
        <rect x="40" y="88" width="22" height="12" rx="4" fill="#000000" />
        <rect x="68" y="91" width="68" height="6" rx="3" fill="#000000" />
        <rect x="40" y="107" width="96" height="5" rx="2.5" fill="#000000" fillOpacity="0.65" />

        <rect x="36" y="136" width="20" height="14" rx="4" fill="#20A4E2" />
        <rect x="64" y="140" width="72" height="6" rx="3" fill="#000000" />
        <rect x="36" y="158" width="92" height="5" rx="2.5" fill="#20A4E2" fillOpacity="0.35" />

        {/* Connector arrow from highlighted section */}
        <path
          d="M156 101H186M179 93L188 101L179 109"
          stroke={arrowStroke}
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Right: Cited answer card */}
        <rect x="198" y="34" width="140" height="132" rx="14" fill="#FFFFFF" />
        <rect x="212" y="48" width="76" height="22" rx="11" fill="#20A4E2" />
        <text
          x="250"
          y="63"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="11"
          fontWeight="700"
          fontFamily="Lato, sans-serif"
        >
          [Section 3]
        </text>
        <rect x="212" y="82" width="112" height="7" rx="3.5" fill="#000000" />
        <rect x="212" y="96" width="100" height="6" rx="3" fill="#20A4E2" fillOpacity="0.45" />
        <rect x="212" y="109" width="88" height="6" rx="3" fill="#20A4E2" fillOpacity="0.45" />

        {/* Verification seal */}
        <rect x="212" y="128" width="112" height="24" rx="8" fill="#EAF4FD" />
        <circle cx="226" cy="140" r="7" fill="#20A4E2" />
        <path
          d="M223 140L225.2 142.2L229.5 137.8"
          stroke="#FFFFFF"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <rect x="240" y="137" width="72" height="6" rx="3" fill="#000000" />
      </svg>
    );
  }

  if (slug === 'meeting-to-actions') {
    return (
      <svg
        viewBox="0 0 360 200"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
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

        {/* Left: Speaker transcript bubbles */}
        <rect x="20" y="28" width="120" height="38" rx="12" fill="#FFFFFF" />
        <circle cx="38" cy="47" r="9" fill="#20A4E2" />
        <rect x="54" y="40" width="74" height="6" rx="3" fill="#000000" />
        <rect x="54" y="51" width="54" height="5" rx="2.5" fill="#20A4E2" fillOpacity="0.45" />

        <rect x="32" y="80" width="120" height="38" rx="12" fill="#FFFFFF" />
        <circle cx="50" cy="99" r="9" fill="#FFBF23" />
        <rect x="66" y="92" width="74" height="6" rx="3" fill="#000000" />
        <rect x="66" y="103" width="60" height="5" rx="2.5" fill="#20A4E2" fillOpacity="0.45" />

        <rect x="20" y="132" width="120" height="38" rx="12" fill="#FFFFFF" />
        <circle cx="38" cy="151" r="9" fill="#0B1F3A" />
        <rect x="54" y="144" width="70" height="6" rx="3" fill="#000000" />
        <rect x="54" y="155" width="48" height="5" rx="2.5" fill="#20A4E2" fillOpacity="0.45" />

        {/* Flow arrow */}
        <path
          d="M160 100H188M181 92L190 100L181 108"
          stroke={arrowStroke}
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Right: Decisions, Owned Actions, Open Questions */}
        <rect x="200" y="24" width="140" height="42" rx="12" fill="#20A4E2" />
        <circle cx="218" cy="45" r="8" fill="#FFFFFF" />
        <path
          d="M214.5 45L217 47.5L221.5 42.5"
          stroke="#20A4E2"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <rect x="234" y="38" width="88" height="6" rx="3" fill="#FFFFFF" />
        <rect x="234" y="49" width="64" height="5" rx="2.5" fill="#FFFFFF" fillOpacity="0.7" />

        <rect x="200" y="76" width="140" height="52" rx="12" fill="#FFFFFF" />
        <rect x="214" y="88" width="108" height="6" rx="3" fill="#000000" />
        <rect x="214" y="104" width="52" height="14" rx="7" fill="#EAF4FD" />
        <rect x="272" y="104" width="54" height="14" rx="7" fill="#FFBF23" />

        <rect x="200" y="138" width="140" height="38" rx="12" fill="#FFFFFF" />
        <circle cx="218" cy="157" r="9" fill="#FFBF23" />
        <text
          x="218"
          y="161"
          textAnchor="middle"
          fill="#000000"
          fontSize="12"
          fontWeight="900"
          fontFamily="Lato, sans-serif"
        >
          ?
        </text>
        <rect x="235" y="154" width="88" height="6" rx="3" fill="#000000" />
      </svg>
    );
  }

  // quote-draft
  return (
    <svg
      viewBox="0 0 360 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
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

      {/* Left: Short brief inputs */}
      <rect x="20" y="36" width="118" height="128" rx="14" fill="#FFFFFF" />
      <rect x="34" y="52" width="44" height="6" rx="3" fill="#20A4E2" />
      <rect x="34" y="64" width="90" height="14" rx="5" fill="#EAF4FD" />
      <rect x="34" y="88" width="54" height="6" rx="3" fill="#20A4E2" />
      <rect x="34" y="100" width="90" height="24" rx="5" fill="#EAF4FD" />
      <rect x="34" y="134" width="58" height="14" rx="7" fill="#20A4E2" />

      {/* Flow arrow */}
      <path
        d="M150 100H180M173 92L182 100L173 108"
        stroke={arrowStroke}
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Right: Structured draft with amber [Confirm price] block */}
      <rect x="194" y="22" width="146" height="156" rx="14" fill="#FFFFFF" />
      <rect x="208" y="36" width="94" height="8" rx="4" fill="#000000" />
      <rect x="208" y="52" width="118" height="5" rx="2.5" fill="#20A4E2" fillOpacity="0.4" />
      <rect x="208" y="64" width="106" height="5" rx="2.5" fill="#20A4E2" fillOpacity="0.4" />

      {/* Scope bullets */}
      <circle cx="212" cy="82" r="3" fill="#20A4E2" />
      <rect x="222" y="79" width="92" height="5" rx="2.5" fill="#000000" />
      <circle cx="212" cy="94" r="3" fill="#20A4E2" />
      <rect x="222" y="91" width="78" height="5" rx="2.5" fill="#000000" />

      {/* Explicit placeholder block */}
      <rect x="208" y="108" width="118" height="30" rx="8" fill="#FFBF23" />
      <text
        x="267"
        y="127"
        textAnchor="middle"
        fill="#000000"
        fontSize="11"
        fontWeight="700"
        fontFamily="Lato, sans-serif"
      >
        [Confirm price]
      </text>

      {/* Human sign-off bar */}
      <rect x="208" y="148" width="118" height="18" rx="6" fill="#EAF4FD" />
      <circle cx="220" cy="157" r="5" fill="#20A4E2" />
      <rect x="232" y="154" width="74" height="5" rx="2.5" fill="#000000" />
    </svg>
  );
}
