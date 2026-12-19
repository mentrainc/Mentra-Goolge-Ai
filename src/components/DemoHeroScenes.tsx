import type { DemoSlug } from '../data/demosContent';

interface DemoHeroSceneProps {
  slug: DemoSlug;
  className?: string;
}

/**
 * Rich flat-editorial paper-cut / collage SVG hero scenes for the four
 * dedicated demo sub-pages. Sits directly on the dark navy (#0B1F3A) hero
 * with layered organic backdrops, offset cut-out shadows, elements breaking
 * the backdrop edge, and strictly zero text, letters, numbers, or logos.
 *
 * Palette: Mentra sky blue (#20A4E2), deep blue (#147BB5), pale blue (#EAF4FD),
 * amber (#FFBF23), warm gold (#E5A10C), white (#FFFFFF), dark navy (#0B1F3A /
 * #122B4D / #1B3B66), plus natural diverse skin/hair and neutral desk tones.
 */
export function DemoHeroScene({
  slug,
  className = 'mx-auto h-auto w-full max-w-[520px]',
}: DemoHeroSceneProps) {
  if (slug === 'inbox-to-action') {
    return (
      <svg
        viewBox="0 0 540 400"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        focusable="false"
        className={className}
      >
        {/* Organic layered paper-cut backdrop shapes (no rectangular frame) */}
        <path
          d="M92 332C58 296 46 236 62 174C78 112 130 58 206 46C282 34 364 52 418 100C472 148 486 226 456 286C426 346 346 368 258 366C170 364 126 368 92 332Z"
          fill="#122B4D"
        />
        <path
          d="M126 334V162C126 98 178 48 242 48H318C382 48 434 98 434 162V334H126Z"
          fill="#173863"
        />
        <circle cx="430" cy="126" r="54" fill="#20A4E2" fillOpacity="0.18" />
        <circle cx="96" cy="242" r="46" fill="#FFBF23" fillOpacity="0.14" />

        {/* Wall clock + calendar shape (top-left, breaking arch edge) */}
        <g>
          {/* Calendar offset shadow */}
          <rect x="64" y="66" width="66" height="68" rx="12" fill="#061326" fillOpacity="0.42" />
          <rect x="58" y="60" width="66" height="68" rx="12" fill="#FFFFFF" />
          <path d="M58 72C58 65.3726 63.3726 60 70 60H112C118.627 60 124 65.3726 124 72V82H58V72Z" fill="#FFBF23" />
          <rect x="72" y="54" width="6" height="14" rx="3" fill="#0B1F3A" />
          <rect x="104" y="54" width="6" height="14" rx="3" fill="#0B1F3A" />
          {/* Calendar abstract dot grid (no numbers) */}
          <circle cx="74" cy="95" r="3.5" fill="#20A4E2" />
          <circle cx="91" cy="95" r="3.5" fill="#CBE6FA" />
          <circle cx="108" cy="95" r="3.5" fill="#CBE6FA" />
          <circle cx="74" cy="111" r="3.5" fill="#CBE6FA" />
          <circle cx="91" cy="111" r="3.5" fill="#FFBF23" />
          <circle cx="108" cy="111" r="3.5" fill="#20A4E2" />

          {/* Overlapping wall clock */}
          <circle cx="136" cy="114" r="24" fill="#061326" fillOpacity="0.42" />
          <circle cx="132" cy="110" r="24" fill="#EAF4FD" stroke="#20A4E2" strokeWidth="3.5" />
          <path d="M132 97V110L142 115" stroke="#0B1F3A" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="132" cy="110" r="3.5" fill="#FFBF23" />
        </g>

        {/* Speech bubble above person */}
        <g>
          <path
            d="M196 58H290C299 58 306 65 306 74V104C306 113 299 120 290 120H234L214 134V120H196C187 120 180 113 180 104V74C180 65 187 58 196 58Z"
            fill="#061326"
            fillOpacity="0.4"
          />
          <path
            d="M190 52H284C293 52 300 59 300 68V98C300 107 293 114 284 114H228L208 128V114H190C181 114 174 107 174 98V68C174 59 181 52 190 52Z"
            fill="#FFBF23"
          />
          <rect x="192" y="70" width="66" height="7" rx="3.5" fill="#0B1F3A" />
          <rect x="192" y="85" width="90" height="6" rx="3" fill="#0B1F3A" fillOpacity="0.55" />
          <rect x="192" y="97" width="50" height="6" rx="3" fill="#0B1F3A" fillOpacity="0.4" />
        </g>

        {/* Open envelope with paper plane soaring out (top-right, breaking edge) */}
        <g>
          {/* Dashed flight path */}
          <path
            d="M412 118C434 94 454 78 480 64"
            stroke="#FFBF23"
            strokeWidth="2.5"
            strokeDasharray="5 6"
            strokeLinecap="round"
          />

          {/* Open envelope with cut-out shadow */}
          <g transform="translate(342 98) rotate(-8)">
            <rect x="8" y="28" width="110" height="70" rx="10" fill="#061326" fillOpacity="0.45" />
            {/* Back open flap */}
            <path d="M4 28L56 -6L108 28H4Z" fill="#FFBF23" />
            {/* Inside letter peeking out */}
            <rect x="18" y="4" width="76" height="48" rx="6" fill="#FFFFFF" />
            <rect x="28" y="16" width="44" height="5" rx="2.5" fill="#20A4E2" />
            <rect x="28" y="26" width="56" height="4.5" rx="2.25" fill="#CBE6FA" />
            {/* Envelope front pocket */}
            <rect x="2" y="24" width="108" height="68" rx="10" fill="#EAF4FD" />
            <path d="M4 26L56 62L108 26" stroke="#20A4E2" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M4 90L40 58M108 90L72 58" stroke="#CBE6FA" strokeWidth="2.5" strokeLinecap="round" />
          </g>

          {/* Paper plane leaving envelope & breaking right edge */}
          <g transform="translate(454 34) rotate(8)">
            <path d="M6 26L68 4L40 46L28 32L6 26Z" fill="#061326" fillOpacity="0.4" />
            <path d="M0 22L64 0L36 42L24 28L0 22Z" fill="#FFFFFF" />
            <path d="M64 0L24 28L28 42L36 42L64 0Z" fill="#20A4E2" />
            <path d="M24 28L36 42L28 42L24 28Z" fill="#147BB5" />
          </g>
        </g>

        {/* Potted leafy plant (right edge behind desk) */}
        <g>
          <path d="M446 254C436 226 422 212 406 206C422 198 442 206 452 228" fill="#20A4E2" />
          <path d="M454 252C450 218 456 192 470 178C478 196 474 226 462 252" fill="#56C2F0" />
          <path d="M460 256C474 232 494 218 510 218C504 238 486 252 464 258" fill="#20A4E2" />
          <path d="M438 250H478L472 292H444L438 250Z" fill="#E7D8C9" />
          <rect x="434" y="244" width="48" height="10" rx="5" fill="#C7B7A3" />
        </g>

        {/* Person at desk (center) */}
        <g>
          {/* Chair back silhouette */}
          <rect x="212" y="182" width="114" height="114" rx="28" fill="#0B1F3A" />

          {/* Curly dark hair back puff + bun */}
          <circle cx="270" cy="144" r="30" fill="#1F1815" />
          <circle cx="292" cy="130" r="15" fill="#1F1815" />

          {/* Neck */}
          <rect x="260" y="188" width="18" height="20" rx="9" fill="#B57438" />

          {/* Head */}
          <circle cx="268" cy="166" r="26" fill="#C68642" />
          {/* Natural hair hairline */}
          <path
            d="M242 162C244 142 260 134 278 138C290 141 296 150 295 162C284 152 268 150 254 156C248 159 244 162 242 162Z"
            fill="#1F1815"
          />
          {/* Subtle ear */}
          <circle cx="242" cy="169" r="5" fill="#C68642" />
          {/* Friendly natural editorial features */}
          <circle cx="262" cy="167" r="2.4" fill="#181A24" />
          <circle cx="278" cy="167" r="2.4" fill="#181A24" />
          <path d="M265 177C268 180.5 273 180.5 276 177" stroke="#6F3E1C" strokeWidth="2.3" strokeLinecap="round" />

          {/* Shoulders & Sky-Blue Sweater */}
          <path
            d="M204 286C206 234 230 206 269 206C308 206 332 234 334 286H204Z"
            fill="#20A4E2"
          />
          {/* Crisp white collar */}
          <path d="M255 206L269 224L283 206H255Z" fill="#FFFFFF" />
          {/* Sweater sleeve crease */}
          <path d="M230 242C226 258 225 272 226 286" stroke="#147BB5" strokeWidth="3" strokeLinecap="round" />
          <path d="M308 242C312 258 313 272 312 286" stroke="#147BB5" strokeWidth="3" strokeLinecap="round" />
        </g>

        {/* Desk surface (warm neutral cut-out slab breaking left/right subtly) */}
        <rect x="44" y="294" width="448" height="16" rx="8" fill="#061326" fillOpacity="0.45" />
        <rect x="38" y="286" width="448" height="16" rx="8" fill="#E7D8C9" />
        <rect x="52" y="302" width="420" height="10" rx="4" fill="#C7B7A3" />

        {/* Open laptop on desk */}
        <g>
          <rect x="216" y="220" width="110" height="68" rx="10" fill="#061326" fillOpacity="0.35" />
          <rect x="210" y="216" width="110" height="68" rx="10" fill="#FFFFFF" />
          <rect x="218" y="224" width="94" height="52" rx="6" fill="#EAF4FD" />
          {/* Minimalist emblem circle on back of laptop */}
          <circle cx="265" cy="250" r="8" fill="#20A4E2" />
          <rect x="196" y="282" width="138" height="7" rx="3.5" fill="#DCE4EE" />
          {/* Natural resting hands at sides of laptop */}
          <ellipse cx="206" cy="282" rx="10" ry="6" fill="#C68642" />
          <ellipse cx="324" cy="282" rx="10" ry="6" fill="#C68642" />
        </g>

        {/* Ceramic amber mug with steam wisps */}
        <g>
          <path d="M352 244C350 238 355 234 353 228" stroke="#EAF4FD" strokeOpacity="0.65" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M362 244C360 238 365 234 363 228" stroke="#EAF4FD" strokeOpacity="0.65" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M372 260H377C381 260 384 263 384 267C384 271 381 274 377 274H372" stroke="#FFBF23" strokeWidth="4" strokeLinecap="round" />
          <rect x="344" y="252" width="30" height="34" rx="7" fill="#FFBF23" />
          <rect x="348" y="260" width="22" height="5" rx="2.5" fill="#FFFFFF" fillOpacity="0.65" />
        </g>

        {/* Stack / tray of large envelopes (left foreground, breaking arch left) */}
        <g>
          {/* Paper-cut shadow */}
          <rect x="36" y="220" width="142" height="72" rx="12" fill="#061326" fillOpacity="0.45" />
          {/* Top tilted envelope */}
          <g transform="translate(46 196) rotate(-7)">
            <rect x="0" y="0" width="112" height="60" rx="9" fill="#FFFFFF" />
            <path d="M4 4L56 36L108 4" stroke="#20A4E2" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="56" cy="36" r="7" fill="#FFBF23" />
          </g>
          {/* Second envelope */}
          <g transform="translate(40 218) rotate(3)">
            <rect x="0" y="0" width="118" height="60" rx="9" fill="#EAF4FD" stroke="#20A4E2" strokeWidth="2" />
            <path d="M4 4L59 35L114 4" stroke="#20A4E2" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
          </g>
          {/* Inbox desk tray */}
          <path
            d="M32 252H172L164 290C163 294 160 296 156 296H48C44 296 41 294 40 290L32 252Z"
            fill="#147BB5"
          />
          <path d="M74 252H130L124 268H80L74 252Z" fill="#0B1F3A" />
          <rect x="44" y="276" width="116" height="6" rx="3" fill="#20A4E2" />
        </g>

        {/* Checklist clipboard with checkmarks (bottom-right foreground, breaking frame) */}
        <g transform="translate(384 226) rotate(5)">
          <rect x="8" y="14" width="116" height="142" rx="16" fill="#061326" fillOpacity="0.48" />
          <rect x="0" y="8" width="116" height="142" rx="16" fill="#FFFFFF" />
          {/* Clipboard clip */}
          <rect x="34" y="0" width="48" height="20" rx="7" fill="#147BB5" />
          <circle cx="58" cy="10" r="3.5" fill="#FFBF23" />
          {/* Row 1 */}
          <circle cx="26" cy="46" r="10" fill="#20A4E2" />
          <path d="M22 46L25 49L31 43" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="44" y="40" width="54" height="6" rx="3" fill="#0B1F3A" />
          <rect x="44" y="50" width="38" height="4.5" rx="2.25" fill="#CBE6FA" />
          {/* Row 2 */}
          <circle cx="26" cy="82" r="10" fill="#FFBF23" />
          <path d="M22 82L25 85L31 79" stroke="#0B1F3A" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="44" y="76" width="58" height="6" rx="3" fill="#0B1F3A" />
          <rect x="44" y="86" width="44" height="4.5" rx="2.25" fill="#CBE6FA" />
          {/* Row 3 */}
          <circle cx="26" cy="118" r="10" fill="#20A4E2" />
          <path d="M22 118L25 121L31 115" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="44" y="112" width="48" height="6" rx="3" fill="#0B1F3A" />
          <rect x="44" y="122" width="34" height="4.5" rx="2.25" fill="#CBE6FA" />
        </g>

        {/* Sparkles & confetti accents */}
        <path d="M332 42L335 50L343 53L335 56L332 64L329 56L321 53L329 50L332 42Z" fill="#FFBF23" />
        <path d="M56 164L58.5 170L64.5 172.5L58.5 175L56 181L53.5 175L47.5 172.5L53.5 170L56 164Z" fill="#20A4E2" />
        <path d="M500 132L502.5 138L508.5 140.5L502.5 143L500 149L497.5 143L491.5 140.5L497.5 138L500 132Z" fill="#FFBF23" />
        <circle cx="152" cy="48" r="5" fill="#20A4E2" />
        <circle cx="486" cy="186" r="4.5" fill="#EAF4FD" />
        <rect x="358" y="348" width="14" height="6" rx="3" transform="rotate(-24 358 348)" fill="#FFBF23" />
        <rect x="148" y="340" width="14" height="6" rx="3" transform="rotate(18 148 340)" fill="#20A4E2" />
      </svg>
    );
  }

  if (slug === 'document-qa') {
    return (
      <svg
        viewBox="0 0 540 400"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        focusable="false"
        className={className}
      >
        {/* Organic blob + tall arch paper-cut backdrop */}
        <path
          d="M78 320C44 268 54 176 98 112C142 48 228 32 316 46C404 60 468 118 474 198C480 278 424 348 332 362C240 376 112 372 78 320Z"
          fill="#122B4D"
        />
        <path
          d="M142 350V146C142 86 190 42 252 42H316C378 42 426 86 426 146V350H142Z"
          fill="#173863"
        />
        <circle cx="114" cy="196" r="44" fill="#20A4E2" fillOpacity="0.18" />

        {/* Bookshelf (upper-left, breaking arch edge) */}
        <g>
          <rect x="38" y="128" width="132" height="10" rx="5" fill="#061326" fillOpacity="0.45" />
          <rect x="34" y="122" width="132" height="10" rx="5" fill="#E7D8C9" />
          {/* Vertical & leaning books on shelf */}
          <rect x="46" y="72" width="18" height="50" rx="4" fill="#20A4E2" />
          <rect x="50" y="84" width="10" height="4" rx="2" fill="#FFFFFF" fillOpacity="0.7" />
          <rect x="68" y="62" width="22" height="60" rx="4" fill="#FFBF23" />
          <rect x="73" y="76" width="12" height="4" rx="2" fill="#0B1F3A" fillOpacity="0.55" />
          <rect x="94" y="76" width="18" height="46" rx="4" fill="#FFFFFF" />
          <rect x="98" y="88" width="10" height="4" rx="2" fill="#20A4E2" />
          <g transform="translate(118 70) rotate(12)">
            <rect x="0" y="0" width="18" height="52" rx="4" fill="#147BB5" />
            <rect x="4" y="12" width="10" height="4" rx="2" fill="#FFBF23" />
          </g>
        </g>

        {/* Reading lamp (top-right, casting warm light cone) */}
        <g>
          {/* Soft light cone */}
          <path d="M442 114L330 250H468L462 114H442Z" fill="#FFBF23" fillOpacity="0.1" />
          {/* Lamp arm */}
          <path
            d="M498 258V108C498 76 476 58 450 58C434 58 424 68 424 82"
            stroke="#CBE6FA"
            strokeWidth="5"
            strokeLinecap="round"
          />
          {/* Lamp shade */}
          <path d="M402 108C402 88 418 76 436 76C454 76 470 88 470 108H402Z" fill="#FFBF23" />
          <ellipse cx="436" cy="108" rx="34" ry="6" fill="#FFFFFF" />
          <circle cx="436" cy="108" r="8" fill="#FFBF23" />
        </g>

        {/* Potted broad-leaf plant (bottom-right) */}
        <g>
          <path d="M466 312C450 286 438 272 426 268C440 258 460 268 470 294" fill="#20A4E2" />
          <path d="M474 312C472 280 478 254 494 240C504 258 498 288 482 312" fill="#56C2F0" />
          <path d="M480 314C494 294 510 284 522 284C516 302 500 314 482 318" fill="#20A4E2" />
          <path d="M454 310H496L490 354H460L454 310Z" fill="#E7D8C9" />
          <rect x="450" y="304" width="50" height="10" rx="5" fill="#C7B7A3" />
        </g>

        {/* Person reading the oversized document (left-center) */}
        <g>
          {/* Short dark hair */}
          <circle cx="164" cy="166" r="28" fill="#181A24" />
          {/* Neck */}
          <rect x="155" y="198" width="18" height="22" rx="9" fill="#70421B" />
          {/* Head */}
          <circle cx="166" cy="178" r="25" fill="#8D5524" />
          <path d="M142 172C146 154 166 148 186 156C191 160 192 166 191 172C180 162 158 162 142 172Z" fill="#181A24" />
          {/* Glasses (editorial round rims) */}
          <circle cx="161" cy="179" r="7" stroke="#EAF4FD" strokeWidth="2.2" fill="#FFFFFF" fillOpacity="0.12" />
          <circle cx="178" cy="179" r="7" stroke="#EAF4FD" strokeWidth="2.2" fill="#FFFFFF" fillOpacity="0.12" />
          <path d="M168 179H171" stroke="#EAF4FD" strokeWidth="2.2" />
          <circle cx="161" cy="179" r="2" fill="#181A24" />
          <circle cx="178" cy="179" r="2" fill="#181A24" />
          <path d="M166 190C169 193 174 193 177 190" stroke="#4D290D" strokeWidth="2.2" strokeLinecap="round" />

          {/* Crisp white shirt + Amber vest */}
          <path
            d="M104 306C106 246 130 216 168 216C206 216 226 246 228 306H104Z"
            fill="#FFFFFF"
          />
          <path
            d="M126 306C128 250 144 220 168 220C192 220 208 250 210 306H126Z"
            fill="#FFBF23"
          />
          <path d="M154 218L168 242L182 218H154Z" fill="#FFFFFF" />
        </g>

        {/* Oversized multi-layered document sheet (center) */}
        <g>
          {/* Back stacked sheet */}
          <rect x="224" y="102" width="170" height="226" rx="16" fill="#061326" fillOpacity="0.45" />
          <rect x="218" y="94" width="170" height="226" rx="16" fill="#CBE6FA" />
          {/* Front crisp document sheet */}
          <rect x="206" y="84" width="170" height="226" rx="16" fill="#FFFFFF" />
          {/* Header accent bar */}
          <rect x="226" y="104" width="38" height="14" rx="7" fill="#20A4E2" />
          <rect x="272" y="107" width="76" height="8" rx="4" fill="#0B1F3A" />
          {/* Section 1 abstract lines */}
          <rect x="226" y="132" width="128" height="6" rx="3" fill="#CBE6FA" />
          <rect x="226" y="146" width="112" height="6" rx="3" fill="#CBE6FA" />

          {/* Highlighted cited passage band (under magnifying glass) */}
          <rect x="220" y="164" width="142" height="52" rx="10" fill="#FFBF23" fillOpacity="0.35" />
          <rect x="228" y="175" width="24" height="10" rx="5" fill="#20A4E2" />
          <rect x="258" y="177" width="90" height="6.5" rx="3.25" fill="#0B1F3A" />
          <rect x="228" y="193" width="120" height="6.5" rx="3.25" fill="#0B1F3A" fillOpacity="0.72" />
          <rect x="228" y="205" width="84" height="6" rx="3" fill="#0B1F3A" fillOpacity="0.45" />

          {/* Section 3 abstract lines */}
          <rect x="226" y="232" width="124" height="6" rx="3" fill="#CBE6FA" />
          <rect x="226" y="246" width="102" height="6" rx="3" fill="#CBE6FA" />
          <rect x="226" y="268" width="46" height="10" rx="5" fill="#EAF4FD" />
          <rect x="280" y="268" width="66" height="10" rx="5" fill="#EAF4FD" />

          {/* Person's hands resting naturally on edge of oversized document */}
          <ellipse cx="206" cy="242" rx="11" ry="8" fill="#8D5524" />
          <ellipse cx="208" cy="274" rx="10" ry="7" fill="#8D5524" />
        </g>

        {/* Large Magnifying Glass highlighting lines on the page */}
        <g>
          {/* Shadow */}
          <circle cx="316" cy="198" r="52" fill="#061326" fillOpacity="0.32" />
          {/* Handle breaking lower-right */}
          <path d="M350 232L404 286" stroke="#061326" strokeOpacity="0.45" strokeWidth="18" strokeLinecap="round" />
          <path d="M346 228L398 280" stroke="#0B1F3A" strokeWidth="16" strokeLinecap="round" />
          <path d="M364 246L392 274" stroke="#FFBF23" strokeWidth="8" strokeLinecap="round" />
          {/* Glass Lens */}
          <circle cx="310" cy="192" r="48" fill="#EAF4FD" fillOpacity="0.78" stroke="#20A4E2" strokeWidth="8" />
          {/* Magnified highlighted lines inside lens */}
          <rect x="278" y="176" width="64" height="10" rx="5" fill="#FFBF23" />
          <rect x="284" y="194" width="54" height="7" rx="3.5" fill="#0B1F3A" />
          <rect x="284" y="207" width="40" height="6" rx="3" fill="#147BB5" />
          {/* Crisp lens glint */}
          <path d="M278 166C284 156 294 150 306 149" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" />
        </g>

        {/* Citation tag shape + Shield-with-checkmark (right foreground, floating) */}
        <g>
          {/* Dashed connector from document to citation tag */}
          <path d="M376 168C392 162 402 154 410 144" stroke="#FFBF23" strokeWidth="2.5" strokeDasharray="4 5" strokeLinecap="round" />

          {/* Citation / Tag shape */}
          <g transform="translate(396 118) rotate(6)">
            <path d="M8 22L28 4H106C112 4 116 8 116 14V44C116 50 112 54 106 54H28L8 36V22Z" fill="#061326" fillOpacity="0.42" />
            <path d="M2 18L22 0H100C106 0 110 4 110 10V40C110 46 106 50 100 50H22L2 32V18Z" fill="#FFBF23" />
            <circle cx="22" cy="25" r="5" fill="#0B1F3A" />
            <rect x="36" y="16" width="56" height="6.5" rx="3.25" fill="#0B1F3A" />
            <rect x="36" y="28" width="40" height="5.5" rx="2.75" fill="#0B1F3A" fillOpacity="0.55" />
          </g>

          {/* Shield with checkmark */}
          <g transform="translate(390 198)">
            <path
              d="M42 6L76 19V43C76 64 60 80 42 86C24 80 8 64 8 43V19L42 6Z"
              fill="#061326"
              fillOpacity="0.45"
            />
            <path
              d="M36 0L70 13V37C70 58 54 74 36 80C18 74 2 58 2 37V13L36 0Z"
              fill="#20A4E2"
              stroke="#FFFFFF"
              strokeWidth="3"
            />
            <path
              d="M22 39L32 49L51 30"
              stroke="#FFFFFF"
              strokeWidth="6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
        </g>

        {/* Stacked binders / books with hanging bookmark ribbons (bottom-left foreground, breaking edge) */}
        <g>
          {/* Shadow */}
          <rect x="44" y="346" width="166" height="24" rx="8" fill="#061326" fillOpacity="0.48" />
          {/* Bottom binder */}
          <rect x="38" y="336" width="168" height="28" rx="7" fill="#147BB5" />
          <rect x="48" y="345" width="108" height="10" rx="5" fill="#EAF4FD" fillOpacity="0.35" />
          <circle cx="182" cy="350" r="5" fill="#FFBF23" />
          {/* Middle book */}
          <rect x="52" y="310" width="150" height="26" rx="7" fill="#FFFFFF" />
          <rect x="64" y="319" width="96" height="8" rx="4" fill="#20A4E2" />
          {/* Top binder */}
          <rect x="44" y="284" width="144" height="26" rx="7" fill="#FFBF23" />
          <rect x="56" y="293" width="84" height="8" rx="4" fill="#0B1F3A" fillOpacity="0.65" />
          <circle cx="164" cy="297" r="4.5" fill="#FFFFFF" />
          {/* Hanging forked bookmark ribbons */}
          <path d="M150 310V378L158 370L166 378V310H150Z" fill="#20A4E2" />
          <path d="M114 336V384L121 377L128 384V336H114Z" fill="#FFBF23" />
        </g>

        {/* Sparkles & editorial dots */}
        <path d="M214 48L217 56L225 59L217 62L214 70L211 62L203 59L211 56L214 48Z" fill="#FFBF23" />
        <path d="M484 166L486.5 172L492.5 174.5L486.5 177L484 183L481.5 177L475.5 174.5L481.5 172L484 166Z" fill="#20A4E2" />
        <path d="M74 226L76.5 232L82.5 234.5L76.5 237L74 243L71.5 237L65.5 234.5L71.5 232L74 226Z" fill="#FFBF23" />
        <circle cx="378" cy="54" r="5" fill="#20A4E2" />
        <circle cx="294" cy="356" r="5" fill="#EAF4FD" />
        <circle cx="420" cy="340" r="4.5" fill="#FFBF23" />
      </svg>
    );
  }

  if (slug === 'meeting-to-actions') {
    return (
      <svg
        viewBox="0 0 540 400"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        focusable="false"
        className={className}
      >
        {/* Organic arch + wave blob backdrop */}
        <path
          d="M66 322C40 274 44 190 82 126C120 62 204 38 296 42C388 46 462 94 480 172C498 250 450 334 366 358C282 382 92 370 66 322Z"
          fill="#122B4D"
        />
        <path
          d="M110 340V148C110 92 156 48 212 48H352C408 48 454 92 454 148V340H110Z"
          fill="#173863"
        />
        <circle cx="436" cy="272" r="44" fill="#20A4E2" fillOpacity="0.16" />

        {/* Clock & Calendar shape (top-left, breaking edge) */}
        <g>
          <rect x="44" y="64" width="54" height="58" rx="10" fill="#061326" fillOpacity="0.4" />
          <rect x="38" y="58" width="54" height="58" rx="10" fill="#FFFFFF" />
          <path d="M38 68C38 62.4772 42.4772 58 48 58H82C87.5228 58 92 62.4772 92 68V75H38V68Z" fill="#FFBF23" />
          <circle cx="52" cy="88" r="3" fill="#20A4E2" />
          <circle cx="65" cy="88" r="3" fill="#CBE6FA" />
          <circle cx="78" cy="88" r="3" fill="#CBE6FA" />
          <circle cx="52" cy="102" r="3" fill="#CBE6FA" />
          <circle cx="65" cy="102" r="3" fill="#FFBF23" />
          <circle cx="78" cy="102" r="3" fill="#20A4E2" />

          <circle cx="100" cy="106" r="20" fill="#061326" fillOpacity="0.42" />
          <circle cx="96" cy="102" r="20" fill="#EAF4FD" stroke="#20A4E2" strokeWidth="3" />
          <path d="M96 91V102L104 106" stroke="#0B1F3A" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="96" cy="102" r="2.8" fill="#FFBF23" />
        </g>

        {/* Whiteboard with abstract diagram/chart shapes (top-center, breaking top edge) */}
        <g>
          <rect x="148" y="34" width="194" height="118" rx="14" fill="#061326" fillOpacity="0.42" />
          <rect x="142" y="28" width="194" height="118" rx="14" fill="#FFFFFF" stroke="#CBE6FA" strokeWidth="3" />
          {/* Abstract flowchart boxes & arrows */}
          <rect x="160" y="48" width="44" height="24" rx="6" fill="#EAF4FD" stroke="#20A4E2" strokeWidth="2" />
          <path d="M206 60H222M217 55L222 60L217 65" stroke="#20A4E2" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="226" y="48" width="44" height="24" rx="6" fill="#FFBF23" />
          {/* Mini abstract rising bars */}
          <rect x="284" y="64" width="9" height="22" rx="3" fill="#CBE6FA" />
          <rect x="297" y="54" width="9" height="32" rx="3" fill="#20A4E2" />
          <rect x="310" y="44" width="9" height="42" rx="3" fill="#FFBF23" />
          {/* Abstract bullet bars below */}
          <circle cx="166" cy="96" r="4" fill="#20A4E2" />
          <rect x="176" y="93" width="84" height="6" rx="3" fill="#0B1F3A" fillOpacity="0.7" />
          <circle cx="166" cy="114" r="4" fill="#FFBF23" />
          <rect x="176" y="111" width="66" height="6" rx="3" fill="#CBE6FA" />
          {/* Whiteboard tray */}
          <rect x="196" y="144" width="86" height="6" rx="3" fill="#147BB5" />
        </g>

        {/* Playful paper-cut sticky notes on & beside whiteboard */}
        <g transform="translate(114 114) rotate(-8)">
          <rect x="4" y="4" width="38" height="38" rx="6" fill="#061326" fillOpacity="0.35" />
          <rect x="0" y="0" width="38" height="38" rx="6" fill="#FFBF23" />
          <rect x="7" y="12" width="24" height="4" rx="2" fill="#0B1F3A" />
          <rect x="7" y="21" width="18" height="4" rx="2" fill="#0B1F3A" fillOpacity="0.55" />
        </g>
        <g transform="translate(310 104) rotate(7)">
          <rect x="4" y="4" width="38" height="38" rx="6" fill="#061326" fillOpacity="0.35" />
          <rect x="0" y="0" width="38" height="38" rx="6" fill="#20A4E2" />
          <rect x="7" y="12" width="24" height="4" rx="2" fill="#FFFFFF" />
          <rect x="7" y="21" width="16" height="4" rx="2" fill="#FFFFFF" fillOpacity="0.7" />
        </g>

        {/* Video-call screen shape (upper-right, breaking arch edge) */}
        <g>
          <rect x="378" y="64" width="128" height="96" rx="14" fill="#061326" fillOpacity="0.45" />
          <rect x="372" y="58" width="128" height="96" rx="14" fill="#FFFFFF" />
          <rect x="380" y="66" width="112" height="66" rx="9" fill="#EAF4FD" />
          {/* Remote participant silhouette inside screen */}
          <circle cx="436" cy="90" r="14" fill="#C68642" />
          <path d="M422 86C424 76 436 72 448 78C450 81 450 85 449 87C441 81 429 81 422 86Z" fill="#1F1815" />
          <path d="M408 132C410 112 422 106 436 106C450 106 462 112 464 132H408Z" fill="#20A4E2" />
          {/* Tiny camera indicator & call-control dots (no icons/letters) */}
          <circle cx="482" cy="75" r="3.5" fill="#FFBF23" />
          <circle cx="420" cy="143" r="4.5" fill="#20A4E2" />
          <circle cx="436" cy="143" r="4.5" fill="#FFBF23" />
          <circle cx="452" cy="143" r="4.5" fill="#0B1F3A" />
        </g>

        {/* Speech bubbles above participants */}
        <g>
          <path
            d="M174 166H246C252 166 256 170 256 176V192C256 198 252 202 246 202H206L194 212V202H174C168 202 164 198 164 192V176C164 170 168 166 174 166Z"
            fill="#FFBF23"
          />
          <rect x="178" y="178" width="54" height="5" rx="2.5" fill="#0B1F3A" />
          <rect x="178" y="188" width="38" height="4.5" rx="2.25" fill="#0B1F3A" fillOpacity="0.5" />

          <path
            d="M274 158H348C354 158 358 162 358 168V184C358 190 354 194 348 194H324L336 204V194H274C268 194 264 190 264 184V168C264 162 268 158 274 158Z"
            fill="#EAF4FD"
          />
          <rect x="278" y="170" width="60" height="5" rx="2.5" fill="#20A4E2" />
          <rect x="278" y="180" width="42" height="4.5" rx="2.25" fill="#0B1F3A" fillOpacity="0.45" />
        </g>

        {/* Three diverse people around the meeting table */}
        {/* Person 1 (left): Peach-light skin, dark bob hair, sky-blue blazer */}
        <g>
          <path d="M116 244C114 214 130 198 148 198C166 198 180 214 178 244H116Z" fill="#2B1D19" />
          <rect x="140" y="242" width="14" height="18" rx="7" fill="#E3B16E" />
          <circle cx="147" cy="226" r="21" fill="#F1C27D" />
          <path d="M126 222C130 206 150 202 167 212C169 216 169 220 168 224C157 215 138 214 126 222Z" fill="#2B1D19" />
          <circle cx="142" cy="227" r="2" fill="#181A24" />
          <circle cx="155" cy="227" r="2" fill="#181A24" />
          <path d="M145 235C148 237.5 151 237.5 154 235" stroke="#8C5932" strokeWidth="2" strokeLinecap="round" />
          <path d="M98 306C100 268 118 252 147 252C176 252 194 268 196 306H98Z" fill="#20A4E2" />
          <path d="M137 252L147 268L157 252H137Z" fill="#FFFFFF" />
        </g>

        {/* Person 2 (center): Deep warm brown skin, coily hair, amber sweater */}
        <g>
          <circle cx="256" cy="212" r="27" fill="#181A24" />
          <rect x="249" y="238" width="14" height="18" rx="7" fill="#70421B" />
          <circle cx="256" cy="224" r="21" fill="#8D5524" />
          <path d="M236 218C240 204 256 200 274 208C276 212 276 216 275 219C264 211 248 211 236 218Z" fill="#181A24" />
          <circle cx="250" cy="225" r="2" fill="#181A24" />
          <circle cx="263" cy="225" r="2" fill="#181A24" />
          <path d="M253 233C256 235.5 260 235.5 263 233" stroke="#4D290D" strokeWidth="2" strokeLinecap="round" />
          <path d="M206 306C208 266 226 250 256 250C286 250 304 266 306 306H206Z" fill="#FFBF23" />
          <path d="M244 250C248 260 264 260 268 250" stroke="#0B1F3A" strokeOpacity="0.25" strokeWidth="3" strokeLinecap="round" />
        </g>

        {/* Person 3 (right): Olive-tan skin, neat dark hair, crisp white shirt + navy cardigan */}
        <g>
          <circle cx="364" cy="218" r="22" fill="#1F1815" />
          <rect x="357" y="242" width="14" height="18" rx="7" fill="#AE7032" />
          <circle cx="364" cy="226" r="21" fill="#C68642" />
          <path d="M344 221C348 206 368 202 383 212C385 215 385 219 384 222C374 213 355 213 344 221Z" fill="#1F1815" />
          <circle cx="358" cy="227" r="2" fill="#181A24" />
          <circle cx="371" cy="227" r="2" fill="#181A24" />
          <path d="M361 235C364 237.5 368 237.5 371 235" stroke="#6F3E1C" strokeWidth="2" strokeLinecap="round" />
          <path d="M316 306C318 268 336 252 364 252C392 252 410 268 412 306H316Z" fill="#147BB5" />
          <path d="M348 252H380L376 306H352L348 252Z" fill="#FFFFFF" />
        </g>

        {/* Meeting table */}
        <g>
          <path d="M68 310H438L452 332H54L68 310Z" fill="#061326" fillOpacity="0.45" />
          <path d="M66 298H434L448 320H52L66 298Z" fill="#E7D8C9" />
          <rect x="52" y="320" width="396" height="10" rx="4" fill="#C7B7A3" />
          {/* Table legs */}
          <rect x="96" y="330" width="12" height="36" rx="4" fill="#0B1F3A" />
          <rect x="394" y="330" width="12" height="36" rx="4" fill="#0B1F3A" />

          {/* Notebook on table */}
          <rect x="224" y="294" width="66" height="16" rx="4" fill="#FFFFFF" />
          <rect x="234" y="299" width="44" height="4" rx="2" fill="#20A4E2" />

          {/* Coffee cups on table */}
          <path d="M196 286H200C203 286 205 288 205 291C205 294 203 296 200 296H196" stroke="#FFFFFF" strokeWidth="2.8" />
          <rect x="176" y="280" width="20" height="22" rx="5" fill="#FFFFFF" />
          <rect x="179" y="286" width="14" height="4" rx="2" fill="#20A4E2" />

          <path d="M332 286H336C339 286 341 288 341 291C341 294 339 296 336 296H332" stroke="#FFBF23" strokeWidth="2.8" />
          <rect x="312" y="280" width="20" height="22" rx="5" fill="#FFBF23" />
          <rect x="315" y="286" width="14" height="4" rx="2" fill="#FFFFFF" fillOpacity="0.7" />
        </g>

        {/* Potted plant (bottom-left foreground) */}
        <g>
          <path d="M62 320C50 298 38 286 28 284C40 274 58 284 66 306" fill="#20A4E2" />
          <path d="M70 320C68 292 74 268 88 256C96 272 90 298 76 320" fill="#56C2F0" />
          <path d="M52 318H88L82 358H58L52 318Z" fill="#E7D8C9" />
          <rect x="48" y="312" width="44" height="9" rx="4.5" fill="#C7B7A3" />
        </g>

        {/* Floating Checklist Card (bottom-right foreground, breaking frame) */}
        <g transform="translate(390 232) rotate(4)">
          <rect x="8" y="8" width="118" height="134" rx="16" fill="#061326" fillOpacity="0.48" />
          <rect x="0" y="0" width="118" height="134" rx="16" fill="#FFFFFF" />
          <path d="M0 16C0 7.16344 7.16344 0 16 0H102C110.837 0 118 7.16344 118 16V26H0V16Z" fill="#20A4E2" />
          <circle cx="18" cy="13" r="3.5" fill="#FFBF23" />
          <rect x="28" y="10" width="54" height="6" rx="3" fill="#FFFFFF" />
          {/* Action Row 1 */}
          <circle cx="22" cy="48" r="8.5" fill="#FFBF23" />
          <path d="M18.5 48L21 50.5L26 45.5" stroke="#0B1F3A" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="38" y="43" width="50" height="5.5" rx="2.75" fill="#0B1F3A" />
          <circle cx="100" cy="46" r="5" fill="#20A4E2" />
          {/* Action Row 2 */}
          <circle cx="22" cy="78" r="8.5" fill="#20A4E2" />
          <path d="M18.5 78L21 80.5L26 75.5" stroke="#FFFFFF" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="38" y="73" width="44" height="5.5" rx="2.75" fill="#0B1F3A" />
          <circle cx="100" cy="76" r="5" fill="#FFBF23" />
          {/* Action Row 3 */}
          <circle cx="22" cy="108" r="8.5" fill="#EAF4FD" stroke="#20A4E2" strokeWidth="2" />
          <rect x="38" y="103" width="54" height="5.5" rx="2.75" fill="#CBE6FA" />
          <circle cx="100" cy="106" r="5" fill="#147BB5" />
        </g>

        {/* Sparkles & accents */}
        <path d="M356 38L358.5 44L364.5 46.5L358.5 49L356 55L353.5 49L347.5 46.5L353.5 44L356 38Z" fill="#FFBF23" />
        <path d="M494 186L496.5 192L502.5 194.5L496.5 197L494 203L491.5 197L485.5 194.5L491.5 192L494 186Z" fill="#20A4E2" />
        <circle cx="122" cy="48" r="4.5" fill="#20A4E2" />
        <circle cx="282" cy="364" r="5" fill="#FFBF23" />
      </svg>
    );
  }

  // quote-draft
  return (
    <svg
      viewBox="0 0 540 400"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      {/* Layered organic arch + curved blob backdrop (no rectangular box) */}
      <path
        d="M72 326C42 276 50 184 92 120C134 56 220 34 312 46C404 58 470 116 476 196C482 276 424 348 334 362C244 376 102 376 72 326Z"
        fill="#122B4D"
      />
      <path
        d="M128 346V148C128 88 176 44 236 44H324C384 44 432 88 432 148V346H128Z"
        fill="#173863"
      />
      <circle cx="428" cy="148" r="48" fill="#FFBF23" fillOpacity="0.14" />
      <circle cx="102" cy="176" r="42" fill="#20A4E2" fillOpacity="0.18" />

      {/* Blank Price Tag dangling at top-right (breaking arch edge — ZERO text) */}
      <g>
        <path d="M446 28C446 42 454 50 456 62" stroke="#EAF4FD" strokeWidth="2.5" strokeLinecap="round" />
        <g transform="translate(422 52) rotate(12)">
          <path d="M24 6L60 6L82 32V98C82 104 78 108 72 108H12C6 108 2 104 2 98V32L24 6Z" fill="#061326" fillOpacity="0.45" />
          <path d="M18 0H54L76 26V92C76 98 72 102 66 102H6C0 102 -4 98 -4 92V26L18 0Z" fill="#FFBF23" />
          <circle cx="36" cy="20" r="6" fill="#0B1F3A" />
          {/* Clean blank white price field (no text or currency symbol) */}
          <rect x="8" y="42" width="56" height="30" rx="7" fill="#FFFFFF" />
          <rect x="18" y="80" width="36" height="5" rx="2.5" fill="#0B1F3A" fillOpacity="0.35" />
        </g>
      </g>

      {/* Person drafting on the left */}
      <g>
        {/* Warm dark-brown ponytail */}
        <circle cx="108" cy="148" r="18" fill="#3B261D" />
        <circle cx="136" cy="154" r="24" fill="#3B261D" />
        {/* Neck */}
        <rect x="128" y="182" width="16" height="20" rx="8" fill="#E3B16E" />
        {/* Head */}
        <circle cx="138" cy="162" r="24" fill="#F1C27D" />
        <path d="M114 156C118 138 138 134 158 144C162 148 163 153 162 158C150 148 129 148 114 156Z" fill="#3B261D" />
        <circle cx="134" cy="163" r="2.2" fill="#181A24" />
        <circle cx="148" cy="163" r="2.2" fill="#181A24" />
        <path d="M137 173C140 176 144 176 147 173" stroke="#8C5932" strokeWidth="2.2" strokeLinecap="round" />

        {/* Sky-blue blouse */}
        <path
          d="M78 292C80 232 104 202 140 202C176 202 198 232 200 292H78Z"
          fill="#20A4E2"
        />
        <path d="M126 202L140 220L154 202H126Z" fill="#FFFFFF" />
        {/* Reaching arm towards oversized draft */}
        <path d="M168 236L194 226" stroke="#20A4E2" strokeWidth="18" strokeLinecap="round" />
      </g>

      {/* Oversized Quote / Report Sheet (center hero element) */}
      <g>
        {/* Offset shadow + backing sheet */}
        <rect x="206" y="74" width="194" height="254" rx="18" fill="#061326" fillOpacity="0.46" />
        <rect x="200" y="66" width="194" height="254" rx="18" fill="#CBE6FA" />
        <rect x="188" y="56" width="194" height="254" rx="18" fill="#FFFFFF" />

        {/* Report header block */}
        <rect x="208" y="76" width="84" height="10" rx="5" fill="#0B1F3A" />
        <rect x="208" y="92" width="124" height="6" rx="3" fill="#CBE6FA" />
        <rect x="344" y="74" width="22" height="22" rx="6" fill="#20A4E2" />

        {/* Abstract Pie / Donut Chart + Ascending Bar Chart side-by-side */}
        <rect x="208" y="112" width="154" height="82" rx="12" fill="#EAF4FD" />

        {/* Pie chart (left half of chart panel) */}
        <circle cx="248" cy="153" r="24" fill="#20A4E2" />
        <path d="M248 153V129A24 24 0 0 1 271.5 158L248 153Z" fill="#FFBF23" />
        <path d="M248 153L271.5 158A24 24 0 0 1 248 177V153Z" fill="#147BB5" />
        <circle cx="248" cy="153" r="10" fill="#EAF4FD" />

        {/* Bar chart (right half of chart panel) */}
        <rect x="292" y="156" width="12" height="20" rx="4" fill="#CBE6FA" />
        <rect x="308" y="144" width="12" height="32" rx="4" fill="#20A4E2" />
        <rect x="324" y="150" width="12" height="26" rx="4" fill="#147BB5" />
        <rect x="340" y="130" width="12" height="46" rx="4" fill="#FFBF23" />

        {/* Abstract scope lines */}
        <circle cx="214" cy="212" r="4" fill="#20A4E2" />
        <rect x="226" y="209" width="118" height="6" rx="3" fill="#0B1F3A" fillOpacity="0.75" />
        <circle cx="214" cy="228" r="4" fill="#20A4E2" />
        <rect x="226" y="225" width="96" height="6" rx="3" fill="#CBE6FA" />

        {/* Timeline with milestone dots */}
        <line x1="216" y1="262" x2="354" y2="262" stroke="#CBE6FA" strokeWidth="4" strokeLinecap="round" />
        <line x1="216" y1="262" x2="310" y2="262" stroke="#20A4E2" strokeWidth="4" strokeLinecap="round" />
        <circle cx="216" cy="262" r="7" fill="#20A4E2" />
        <circle cx="262" cy="262" r="7" fill="#20A4E2" />
        <circle cx="308" cy="262" r="8" fill="#FFBF23" stroke="#0B1F3A" strokeWidth="2.5" />
        <circle cx="354" cy="262" r="7" fill="#FFFFFF" stroke="#20A4E2" strokeWidth="3" />
        <rect x="208" y="278" width="24" height="5" rx="2.5" fill="#CBE6FA" />
        <rect x="250" y="278" width="24" height="5" rx="2.5" fill="#CBE6FA" />
        <rect x="296" y="278" width="24" height="5" rx="2.5" fill="#FFBF23" />
        <rect x="340" y="278" width="24" height="5" rx="2.5" fill="#CBE6FA" />

        {/* Person's hand resting naturally on the edge of the oversized draft */}
        <ellipse cx="192" cy="226" rx="11" ry="8" fill="#F1C27D" />
      </g>

      {/* Ruler & Pencil overlapping right side of the oversized sheet */}
      <g>
        {/* Straight Ruler with tick marks only (no numbers) */}
        <g transform="translate(364 128) rotate(14)">
          <rect x="6" y="6" width="26" height="148" rx="6" fill="#061326" fillOpacity="0.38" />
          <rect x="0" y="0" width="26" height="148" rx="6" fill="#EAF4FD" stroke="#20A4E2" strokeWidth="2" />
          <path
            d="M0 18H10M0 32H7M0 46H10M0 60H7M0 74H10M0 88H7M0 102H10M0 116H7M0 130H10"
            stroke="#20A4E2"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        </g>

        {/* Long Amber Drafting Pencil */}
        <g transform="translate(414 148) rotate(24)">
          <rect x="5" y="6" width="16" height="132" rx="5" fill="#061326" fillOpacity="0.4" />
          {/* Eraser */}
          <rect x="0" y="0" width="16" height="14" rx="4" fill="#E7D8C9" />
          {/* Metal ferrule */}
          <rect x="0" y="12" width="16" height="10" fill="#FFFFFF" />
          {/* Pencil shaft */}
          <rect x="0" y="22" width="16" height="92" fill="#FFBF23" />
          <rect x="6" y="22" width="4" height="92" fill="#E5A10C" />
          {/* Sharpened wood tip + graphite point */}
          <path d="M0 114H16L8 136L0 114Z" fill="#E7D8C9" />
          <path d="M4.5 126H11.5L8 136L4.5 126Z" fill="#0B1F3A" />
        </g>
      </g>

      {/* Calculator shown with dots only (bottom-left foreground, breaking edge) */}
      <g transform="translate(46 254) rotate(-8)">
        <rect x="8" y="8" width="96" height="118" rx="16" fill="#061326" fillOpacity="0.48" />
        <rect x="0" y="0" width="96" height="118" rx="16" fill="#1B3B66" stroke="#20A4E2" strokeWidth="2.5" />
        {/* Display bar (abstract only, zero digits) */}
        <rect x="12" y="14" width="72" height="24" rx="7" fill="#EAF4FD" />
        <rect x="44" y="23" width="32" height="6" rx="3" fill="#20A4E2" />
        {/* 3x4 keypad grid of dots */}
        <circle cx="24" cy="54" r="6" fill="#FFFFFF" />
        <circle cx="48" cy="54" r="6" fill="#FFFFFF" />
        <circle cx="72" cy="54" r="6" fill="#20A4E2" />

        <circle cx="24" cy="74" r="6" fill="#FFFFFF" />
        <circle cx="48" cy="74" r="6" fill="#FFFFFF" />
        <circle cx="72" cy="74" r="6" fill="#20A4E2" />

        <circle cx="24" cy="94" r="6" fill="#FFFFFF" />
        <circle cx="48" cy="94" r="6" fill="#FFFFFF" />
        <circle cx="72" cy="94" r="7" fill="#FFBF23" />
      </g>

      {/* Envelope ready to send (bottom-right) */}
      <g transform="translate(384 282) rotate(-6)">
        <rect x="6" y="6" width="112" height="70" rx="11" fill="#061326" fillOpacity="0.46" />
        <rect x="0" y="0" width="112" height="70" rx="11" fill="#FFFFFF" />
        <path d="M4 5L56 41L108 5" stroke="#20A4E2" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M4 65L38 36M108 65L74 36" stroke="#CBE6FA" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="56" cy="40" r="8" fill="#FFBF23" />
      </g>

      {/* Checkmark Approval Seal / Stamp overlapping sheet & envelope */}
      <g transform="translate(322 254)">
        {/* Ribbon tails */}
        <path d="M22 52L14 86L28 78L36 88L40 54" fill="#FFBF23" />
        <path d="M52 52L60 86L46 78L38 88L34 54" fill="#E5A10C" />
        {/* Seal shadow */}
        <circle cx="41" cy="39" r="32" fill="#061326" fillOpacity="0.45" />
        {/* Outer sky-blue stamp circle + amber inner ring */}
        <circle cx="36" cy="34" r="32" fill="#20A4E2" stroke="#FFFFFF" strokeWidth="3.5" />
        <circle cx="36" cy="34" r="23" stroke="#FFBF23" strokeWidth="2.5" strokeDasharray="5 4" />
        {/* Bold checkmark */}
        <path
          d="M24 34.5L32.5 43L49 26.5"
          stroke="#FFFFFF"
          strokeWidth="5.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>

      {/* Sparkles & dots accents */}
      <path d="M168 48L171 55L178 58L171 61L168 68L165 61L158 58L165 55L168 48Z" fill="#FFBF23" />
      <path d="M498 228L500.5 234L506.5 236.5L500.5 239L498 245L495.5 239L489.5 236.5L495.5 234L498 228Z" fill="#20A4E2" />
      <path d="M64 198L66.5 204L72.5 206.5L66.5 209L64 215L61.5 209L55.5 206.5L61.5 204L64 198Z" fill="#FFBF23" />
      <circle cx="394" cy="48" r="5" fill="#20A4E2" />
      <circle cx="192" cy="356" r="5" fill="#EAF4FD" />
      <circle cx="478" cy="196" r="4.5" fill="#FFBF23" />
    </svg>
  );
}
