import type { DemoSlug } from '../data/demosContent';

interface DemoHeroSceneProps {
  slug: DemoSlug;
  className?: string;
}

/**
 * Rich flat-editorial paper-cut / collage SVG hero scenes for the four
 * featured niche demo sub-pages. Sits directly on the dark navy (#0B1F3A) hero
 * with layered organic backdrops, offset cut-out shadows, elements breaking
 * the backdrop edge, natural diverse figures, and strictly zero text, letters,
 * numbers, or logos.
 */
export function DemoHeroScene({
  slug,
  className = 'mx-auto h-auto w-full max-w-[520px]',
}: DemoHeroSceneProps) {
  if (slug === 'cafe-prep') {
    return (
      <svg
        viewBox="0 0 540 400"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        focusable="false"
        className={className}
      >
        {/* Organic layered paper-cut backdrop shapes */}
        <path
          d="M84 332C50 292 44 224 64 162C84 100 138 52 216 42C294 32 374 52 426 104C478 156 488 232 454 290C420 348 338 368 250 366C162 364 118 372 84 332Z"
          fill="#122B4D"
        />
        <path
          d="M124 338V158C124 94 176 46 240 46H320C384 46 436 94 436 158V338H124Z"
          fill="#173863"
        />
        <circle cx="432" cy="134" r="52" fill="#FFBF23" fillOpacity="0.14" />
        <circle cx="102" cy="236" r="46" fill="#20A4E2" fillOpacity="0.18" />

        {/* Day-of-week & Weather tile (top-left, breaking arch edge — zero text) */}
        <g>
          <rect x="52" y="64" width="114" height="72" rx="14" fill="#061326" fillOpacity="0.42" />
          <rect x="46" y="58" width="114" height="72" rx="14" fill="#FFFFFF" />
          <path d="M46 72C46 64.268 52.268 58 60 58H146C153.732 58 160 64.268 160 72V78H46V72Z" fill="#FFBF23" />
          {/* Sun & cloud icon */}
          <circle cx="78" cy="98" r="11" fill="#FFBF23" />
          <path
            d="M72 114H100C106 114 110 110 110 105C110 100 106 96 101 96C99 90 93 87 87 89C83 90 80 93 79 97C73 97 68 101 68 106C68 111 70 114 72 114Z"
            fill="#EAF4FD"
            stroke="#20A4E2"
            strokeWidth="2.5"
          />
          {/* Dot row representing day-of-week */}
          <circle cx="126" cy="95" r="4" fill="#20A4E2" />
          <circle cx="142" cy="95" r="4" fill="#CBE6FA" />
          <circle cx="126" cy="110" r="4" fill="#FFBF23" />
          <circle cx="142" cy="110" r="4" fill="#20A4E2" />
        </g>

        {/* Par-level stock bar gauge & supplier crate card (top-right, breaking arch) */}
        <g transform="translate(358 68) rotate(5)">
          <rect x="8" y="8" width="132" height="96" rx="16" fill="#061326" fillOpacity="0.44" />
          <rect x="0" y="0" width="132" height="96" rx="16" fill="#FFFFFF" />
          <rect x="16" y="16" width="60" height="7" rx="3.5" fill="#0B1F3A" />
          <circle cx="110" cy="20" r="7" fill="#FFBF23" />
          {/* Par-level bars */}
          <rect x="16" y="34" width="100" height="10" rx="5" fill="#EAF4FD" />
          <rect x="16" y="34" width="76" height="10" rx="5" fill="#20A4E2" />
          <rect x="16" y="52" width="100" height="10" rx="5" fill="#EAF4FD" />
          <rect x="16" y="52" width="38" height="10" rx="5" fill="#FFBF23" />
          <rect x="16" y="70" width="100" height="10" rx="5" fill="#EAF4FD" />
          <rect x="16" y="70" width="62" height="10" rx="5" fill="#147BB5" />
        </g>

        {/* Potted café leafy plant (right behind counter) */}
        <g>
          <path d="M446 254C436 226 424 212 408 206C424 198 442 208 452 230" fill="#20A4E2" />
          <path d="M454 252C450 218 456 192 470 178C478 196 474 226 462 252" fill="#56C2F0" />
          <path d="M460 256C474 232 494 218 510 218C504 238 486 252 464 258" fill="#20A4E2" />
          <path d="M438 250H478L472 292H444L438 250Z" fill="#E7D8C9" />
          <rect x="434" y="244" width="48" height="10" rx="5" fill="#C7B7A3" />
        </g>

        {/* Diverse Café Manager / Barista behind counter */}
        <g>
          {/* Dark hair + bun */}
          <circle cx="256" cy="144" r="30" fill="#1F1815" />
          <circle cx="280" cy="128" r="14" fill="#1F1815" />
          {/* Neck */}
          <rect x="247" y="186" width="18" height="20" rx="9" fill="#B57438" />
          {/* Head */}
          <circle cx="256" cy="166" r="25" fill="#C68642" />
          <path
            d="M231 161C235 142 252 135 270 140C280 143 283 151 282 161C271 151 254 150 241 156C236 158 233 160 231 161Z"
            fill="#1F1815"
          />
          <circle cx="249" cy="167" r="2.3" fill="#181A24" />
          <circle cx="265" cy="167" r="2.3" fill="#181A24" />
          <path d="M253 177C256 180 261 180 264 177" stroke="#6F3E1C" strokeWidth="2.3" strokeLinecap="round" />

          {/* Crisp white shirt + Sky-blue café apron */}
          <path d="M192 288C194 236 218 206 256 206C294 206 318 236 320 288H192Z" fill="#FFFFFF" />
          <path d="M214 288L222 222H290L298 288H214Z" fill="#20A4E2" />
          <path d="M228 206V228M284 206V228" stroke="#147BB5" strokeWidth="6" strokeLinecap="round" />
          <rect x="234" y="252" width="44" height="18" rx="6" fill="#147BB5" />
        </g>

        {/* Warm-sand café counter */}
        <rect x="40" y="294" width="452" height="16" rx="8" fill="#061326" fillOpacity="0.45" />
        <rect x="34" y="286" width="452" height="16" rx="8" fill="#E7D8C9" />
        <rect x="48" y="302" width="424" height="12" rx="4" fill="#C7B7A3" />

        {/* Espresso machine + steaming coffee cup (left of counter, breaking left) */}
        <g>
          <rect x="42" y="198" width="96" height="90" rx="14" fill="#061326" fillOpacity="0.4" />
          <rect x="36" y="192" width="96" height="94" rx="14" fill="#1B3B66" stroke="#20A4E2" strokeWidth="2.5" />
          <rect x="48" y="204" width="72" height="18" rx="6" fill="#EAF4FD" />
          <circle cx="62" cy="213" r="4" fill="#FFBF23" />
          <circle cx="76" cy="213" r="4" fill="#20A4E2" />
          <rect x="52" y="226" width="64" height="48" rx="8" fill="#0B1F3A" />
          {/* Espresso cup inside machine */}
          <rect x="72" y="246" width="24" height="22" rx="5" fill="#FFBF23" />
          <path d="M96 252H100C102 252 104 254 104 256C104 258 102 260 100 260H96" stroke="#FFBF23" strokeWidth="3" />
          <rect x="48" y="274" width="72" height="6" rx="3" fill="#CBE6FA" />
        </g>

        {/* Ceramic mug & pastry tray on counter */}
        <g>
          <path d="M168 238C166 232 171 228 169 222" stroke="#EAF4FD" strokeOpacity="0.7" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M178 238C176 232 181 228 179 222" stroke="#EAF4FD" strokeOpacity="0.7" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M188 256H193C197 256 200 259 200 263C200 267 197 270 193 270H188" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" />
          <rect x="158" y="248" width="32" height="38" rx="8" fill="#FFFFFF" />
          <rect x="162" y="258" width="24" height="6" rx="3" fill="#20A4E2" />

          {/* Pastry tray with golden croissants/muffins */}
          <ellipse cx="322" cy="274" rx="22" ry="13" fill="#FFBF23" />
          <path d="M306 274C312 264 332 264 338 274" stroke="#E5A10C" strokeWidth="3" strokeLinecap="round" />
          <ellipse cx="358" cy="274" rx="20" ry="13" fill="#E5A10C" />
          <path d="M344 274C350 265 366 265 372 274" stroke="#FFBF23" strokeWidth="3" strokeLinecap="round" />
          <rect x="292" y="280" width="94" height="7" rx="3.5" fill="#FFFFFF" />
        </g>

        {/* Morning Prep Checklist Clipboard (bottom-right foreground, breaking frame) */}
        <g transform="translate(384 224) rotate(5)">
          <rect x="8" y="14" width="116" height="142" rx="16" fill="#061326" fillOpacity="0.48" />
          <rect x="0" y="8" width="116" height="142" rx="16" fill="#FFFFFF" />
          <rect x="34" y="0" width="48" height="20" rx="7" fill="#147BB5" />
          <circle cx="58" cy="10" r="3.5" fill="#FFBF23" />
          <circle cx="26" cy="46" r="10" fill="#20A4E2" />
          <path d="M22 46L25 49L31 43" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="44" y="40" width="54" height="6" rx="3" fill="#0B1F3A" />
          <rect x="44" y="50" width="38" height="4.5" rx="2.25" fill="#CBE6FA" />
          <circle cx="26" cy="82" r="10" fill="#FFBF23" />
          <path d="M22 82L25 85L31 79" stroke="#0B1F3A" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="44" y="76" width="58" height="6" rx="3" fill="#0B1F3A" />
          <rect x="44" y="86" width="44" height="4.5" rx="2.25" fill="#CBE6FA" />
          <circle cx="26" cy="118" r="10" fill="#20A4E2" />
          <path d="M22 118L25 121L31 115" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="44" y="112" width="48" height="6" rx="3" fill="#0B1F3A" />
          <rect x="44" y="122" width="34" height="4.5" rx="2.25" fill="#CBE6FA" />
        </g>

        {/* Sparkles & accents */}
        <path d="M318 46L321 54L329 57L321 60L318 68L315 60L307 57L315 54L318 46Z" fill="#FFBF23" />
        <path d="M62 156L64.5 162L70.5 164.5L64.5 167L62 173L59.5 167L53.5 164.5L59.5 162L62 156Z" fill="#20A4E2" />
        <circle cx="192" cy="54" r="5" fill="#20A4E2" />
        <circle cx="496" cy="176" r="4.5" fill="#EAF4FD" />
        <rect x="144" y="340" width="14" height="6" rx="3" transform="rotate(18 144 340)" fill="#FFBF23" />
      </svg>
    );
  }

  if (slug === 'tire-store') {
    return (
      <svg
        viewBox="0 0 540 400"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        focusable="false"
        className={className}
      >
        {/* Organic arch + curved blob backdrop */}
        <path
          d="M72 326C42 276 50 184 92 120C134 56 220 34 312 46C404 58 470 116 476 196C482 276 424 348 334 362C244 376 102 376 72 326Z"
          fill="#122B4D"
        />
        <path
          d="M126 346V146C126 86 174 42 234 42H324C384 42 432 86 432 146V346H126Z"
          fill="#173863"
        />
        <circle cx="430" cy="142" r="48" fill="#20A4E2" fillOpacity="0.18" />
        <circle cx="104" cy="194" r="44" fill="#FFBF23" fillOpacity="0.14" />

        {/* Appointment calendar & clock (top-left, breaking arch) */}
        <g>
          <rect x="52" y="64" width="66" height="68" rx="12" fill="#061326" fillOpacity="0.42" />
          <rect x="46" y="58" width="66" height="68" rx="12" fill="#FFFFFF" />
          <path d="M46 70C46 63.3726 51.3726 58 58 58H100C106.627 58 112 63.3726 112 70V80H46V70Z" fill="#FFBF23" />
          <circle cx="62" cy="94" r="3.5" fill="#20A4E2" />
          <circle cx="79" cy="94" r="3.5" fill="#CBE6FA" />
          <circle cx="96" cy="94" r="3.5" fill="#CBE6FA" />
          <circle cx="62" cy="110" r="3.5" fill="#CBE6FA" />
          <circle cx="79" cy="110" r="3.5" fill="#FFBF23" />
          <circle cx="96" cy="110" r="3.5" fill="#20A4E2" />

          <circle cx="122" cy="112" r="22" fill="#061326" fillOpacity="0.42" />
          <circle cx="118" cy="108" r="22" fill="#EAF4FD" stroke="#20A4E2" strokeWidth="3.5" />
          <path d="M118 96V108L127 113" stroke="#0B1F3A" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="118" cy="108" r="3" fill="#FFBF23" />
        </g>

        {/* Clean vehicle profile card (upper-center) */}
        <g>
          <rect x="172" y="56" width="160" height="72" rx="14" fill="#061326" fillOpacity="0.38" />
          <rect x="166" y="50" width="160" height="72" rx="14" fill="#EAF4FD" />
          {/* Car silhouette */}
          <path
            d="M194 94L208 72C211 68 216 66 221 66H268C274 66 279 69 282 74L294 90L304 94C307 95 308 98 308 102V106H186V100C186 96 189 94 194 94Z"
            fill="#20A4E2"
          />
          <path d="M214 73H244V86H206L214 73Z" fill="#FFFFFF" />
          <path d="M250 73H272L282 86H250V73Z" fill="#FFFFFF" />
          <circle cx="212" cy="106" r="11" fill="#0B1F3A" />
          <circle cx="212" cy="106" r="5" fill="#FFBF23" />
          <circle cx="282" cy="106" r="11" fill="#0B1F3A" />
          <circle cx="282" cy="106" r="5" fill="#FFBF23" />
        </g>

        {/* Service Advisor (center) */}
        <g>
          <circle cx="256" cy="168" r="27" fill="#181A24" />
          <rect x="247" y="198" width="18" height="20" rx="9" fill="#70421B" />
          <circle cx="256" cy="178" r="24" fill="#8D5524" />
          <path d="M233 172C237 154 256 148 276 156C280 160 281 166 280 172C269 162 248 162 233 172Z" fill="#181A24" />
          <circle cx="250" cy="179" r="2.2" fill="#181A24" />
          <circle cx="265" cy="179" r="2.2" fill="#181A24" />
          <path d="M253 189C256 192 261 192 264 189" stroke="#4D290D" strokeWidth="2.2" strokeLinecap="round" />

          {/* Sky-blue shop service polo with amber collar stripe */}
          <path d="M196 300C198 244 220 216 256 216C292 216 314 244 316 300H196Z" fill="#20A4E2" />
          <path d="M242 216L256 236L270 216H242Z" fill="#FFBF23" />
          <rect x="272" y="250" width="22" height="10" rx="4" fill="#FFFFFF" />
        </g>

        {/* Service counter slab */}
        <rect x="44" y="302" width="448" height="16" rx="8" fill="#061326" fillOpacity="0.45" />
        <rect x="38" y="294" width="448" height="16" rx="8" fill="#E7D8C9" />
        <rect x="52" y="310" width="420" height="10" rx="4" fill="#C7B7A3" />

        {/* Oversized Cut-out Tire & Alloy Rim (bottom-left foreground, breaking arch left) */}
        <g>
          <circle cx="122" cy="272" r="76" fill="#061326" fillOpacity="0.5" />
          <circle cx="116" cy="266" r="76" fill="#0B1F3A" stroke="#1B3B66" strokeWidth="6" />
          <circle cx="116" cy="266" r="62" stroke="#20A4E2" strokeWidth="3" strokeDasharray="10 8" />
          <circle cx="116" cy="266" r="46" fill="#EAF4FD" stroke="#20A4E2" strokeWidth="5" />
          {/* Clean geometric wheel spokes */}
          <path
            d="M116 224V308M74 266H158M86 236L146 296M146 236L86 296"
            stroke="#0B1F3A"
            strokeWidth="6"
            strokeLinecap="round"
          />
          <circle cx="116" cy="266" r="16" fill="#20A4E2" />
          <circle cx="116" cy="266" r="7" fill="#FFBF23" />
        </g>

        {/* Fitment Verification Shield + Draft Quote Card (right foreground, breaking frame) */}
        <g>
          {/* Shield with checkmark */}
          <g transform="translate(360 72)">
            <path d="M40 6L72 18V40C72 60 57 74 40 80C23 74 8 60 8 40V18L40 6Z" fill="#061326" fillOpacity="0.44" />
            <path
              d="M34 0L66 12V34C66 54 51 68 34 74C17 68 2 54 2 34V12L34 0Z"
              fill="#20A4E2"
              stroke="#FFFFFF"
              strokeWidth="3"
            />
            <path d="M21 36L30 45L48 27" stroke="#FFFFFF" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
          </g>

          {/* Draft Quote Sheet with blank price confirmation slot (zero text) */}
          <g transform="translate(366 176) rotate(4)">
            <rect x="8" y="8" width="136" height="176" rx="16" fill="#061326" fillOpacity="0.48" />
            <rect x="0" y="0" width="136" height="176" rx="16" fill="#FFFFFF" />
            <rect x="18" y="18" width="66" height="9" rx="4.5" fill="#0B1F3A" />
            <circle cx="112" cy="22" r="7" fill="#20A4E2" />
            <rect x="18" y="40" width="100" height="6" rx="3" fill="#CBE6FA" />
            <rect x="18" y="54" width="82" height="6" rx="3" fill="#CBE6FA" />
            <rect x="18" y="68" width="92" height="6" rx="3" fill="#CBE6FA" />
            {/* Amber blank price confirmation box (no text/numbers) */}
            <rect x="16" y="90" width="104" height="44" rx="10" fill="#FFBF23" />
            <rect x="26" y="102" width="84" height="20" rx="6" fill="#FFFFFF" />
            {/* Approval check strip */}
            <circle cx="28" cy="154" r="8" fill="#20A4E2" />
            <path d="M24.5 154L27 156.5L32 151.5" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
            <rect x="44" y="151" width="68" height="6" rx="3" fill="#0B1F3A" />
          </g>
        </g>

        {/* Sparkles & dots */}
        <path d="M466 112L469 119L476 122L469 125L466 132L463 125L456 122L463 119L466 112Z" fill="#FFBF23" />
        <path d="M58 180L60.5 186L66.5 188.5L60.5 191L58 197L55.5 191L49.5 188.5L55.5 186L58 180Z" fill="#20A4E2" />
        <circle cx="348" cy="48" r="5" fill="#20A4E2" />
        <circle cx="264" cy="356" r="5" fill="#FFBF23" />
      </svg>
    );
  }

  if (slug === 'dental-intake') {
    return (
      <svg
        viewBox="0 0 540 400"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        focusable="false"
        className={className}
      >
        {/* Organic layered arch + blob backdrop */}
        <path
          d="M78 320C44 268 54 176 98 112C142 48 228 32 316 46C404 60 468 118 474 198C480 278 424 348 332 362C240 376 112 372 78 320Z"
          fill="#122B4D"
        />
        <path
          d="M140 348V146C140 86 188 42 250 42H318C380 42 428 86 428 146V348H140Z"
          fill="#173863"
        />
        <circle cx="112" cy="196" r="44" fill="#20A4E2" fillOpacity="0.18" />
        <circle cx="432" cy="264" r="46" fill="#FFBF23" fillOpacity="0.12" />

        {/* Clean minimalist tooth badge (top-left, breaking arch) */}
        <g>
          <circle cx="98" cy="108" r="42" fill="#061326" fillOpacity="0.44" />
          <circle cx="92" cy="102" r="42" fill="#FFFFFF" stroke="#20A4E2" strokeWidth="4" />
          <path
            d="M80 82C72 82 68 89 69 99C70 110 74 125 80 125C84 125 86 115 92 115C98 115 100 125 104 125C110 125 114 110 115 99C116 89 112 82 104 82C99 82 96 86 92 86C88 86 85 82 80 82Z"
            fill="#20A4E2"
          />
          <circle cx="122" cy="74" r="10" fill="#FFBF23" />
        </g>

        {/* Appointment calendar tile (top-right, breaking arch) */}
        <g transform="translate(396 62) rotate(6)">
          <rect x="6" y="6" width="84" height="80" rx="14" fill="#061326" fillOpacity="0.42" />
          <rect x="0" y="0" width="84" height="80" rx="14" fill="#FFFFFF" />
          <path d="M0 14C0 6.26801 6.26801 0 14 0H70C77.732 0 84 6.26801 84 14V24H0V14Z" fill="#20A4E2" />
          <circle cx="20" cy="42" r="4.5" fill="#CBE6FA" />
          <circle cx="42" cy="42" r="4.5" fill="#FFBF23" />
          <circle cx="64" cy="42" r="4.5" fill="#CBE6FA" />
          <circle cx="20" cy="60" r="4.5" fill="#20A4E2" />
          <circle cx="42" cy="60" r="4.5" fill="#CBE6FA" />
          <circle cx="64" cy="60" r="4.5" fill="#20A4E2" />
        </g>

        {/* Front-desk dental coordinator (left-center) */}
        <g>
          {/* Warm dark-brown hair + bun */}
          <circle cx="130" cy="144" r="16" fill="#3B261D" />
          <circle cx="156" cy="156" r="26" fill="#3B261D" />
          <rect x="148" y="186" width="16" height="20" rx="8" fill="#E3B16E" />
          <circle cx="156" cy="168" r="24" fill="#F1C27D" />
          <path d="M132 162C136 144 156 140 176 150C180 154 181 159 180 164C168 154 147 154 132 162Z" fill="#3B261D" />
          <circle cx="151" cy="169" r="2.2" fill="#181A24" />
          <circle cx="166" cy="169" r="2.2" fill="#181A24" />
          <path d="M154 179C157 182 162 182 165 179" stroke="#8C5932" strokeWidth="2.2" strokeLinecap="round" />

          {/* Clinical sky-blue tunic over white collar */}
          <path d="M96 304C98 242 122 212 158 212C194 212 216 242 218 304H96Z" fill="#20A4E2" />
          <path d="M144 212L158 232L172 212H144Z" fill="#FFFFFF" />
          <rect x="174" y="248" width="22" height="10" rx="4" fill="#EAF4FD" />
        </g>

        {/* Oversized Guided Patient Intake Sheet (center) */}
        <g>
          <rect x="224" y="96" width="174" height="232" rx="18" fill="#061326" fillOpacity="0.46" />
          <rect x="218" y="88" width="174" height="232" rx="18" fill="#CBE6FA" />
          <rect x="206" y="78" width="174" height="232" rx="18" fill="#FFFFFF" />

          {/* Header block */}
          <circle cx="234" cy="106" r="12" fill="#EAF4FD" />
          <circle cx="234" cy="103" r="4.5" fill="#20A4E2" />
          <path d="M226 114C227 110 230 109 234 109C238 109 241 110 242 114" fill="#20A4E2" />
          <rect x="254" y="98" width="96" height="8" rx="4" fill="#0B1F3A" />
          <rect x="254" y="111" width="66" height="5.5" rx="2.75" fill="#CBE6FA" />

          {/* Completed intake rows */}
          <circle cx="230" cy="144" r="8" fill="#20A4E2" />
          <path d="M226.5 144L229 146.5L234 141.5" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="246" y="139" width="110" height="6" rx="3" fill="#0B1F3A" fillOpacity="0.8" />
          <rect x="246" y="149" width="76" height="5" rx="2.5" fill="#CBE6FA" />

          <circle cx="230" cy="178" r="8" fill="#20A4E2" />
          <path d="M226.5 178L229 180.5L234 175.5" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="246" y="173" width="98" height="6" rx="3" fill="#0B1F3A" fillOpacity="0.8" />
          <rect x="246" y="183" width="84" height="5" rx="2.5" fill="#CBE6FA" />

          {/* Missing-information amber flag band (zero text) */}
          <rect x="220" y="206" width="146" height="44" rx="10" fill="#FFBF23" fillOpacity="0.35" stroke="#FFBF23" strokeWidth="2" />
          <circle cx="238" cy="228" r="9" fill="#FFBF23" />
          <rect x="236.5" y="222" width="3" height="7" rx="1.5" fill="#0B1F3A" />
          <circle cx="238" cy="233" r="1.6" fill="#0B1F3A" />
          <rect x="256" y="221" width="94" height="6.5" rx="3.25" fill="#0B1F3A" />
          <rect x="256" y="233" width="66" height="5.5" rx="2.75" fill="#0B1F3A" fillOpacity="0.5" />

          {/* Bottom confirmation bar */}
          <rect x="224" y="268" width="62" height="16" rx="8" fill="#EAF4FD" />
          <rect x="294" y="268" width="66" height="16" rx="8" fill="#20A4E2" />

          {/* Coordinator's hand resting naturally on the left edge */}
          <ellipse cx="206" cy="242" rx="11" ry="8" fill="#F1C27D" />
        </g>

        {/* Human Review & Privacy Shield with Checkmark (right foreground, breaking frame) */}
        <g transform="translate(392 192)">
          <path d="M44 6L80 20V46C80 68 63 86 44 92C25 86 8 68 8 46V20L44 6Z" fill="#061326" fillOpacity="0.46" />
          <path
            d="M38 0L74 14V40C74 62 57 80 38 86C19 80 2 62 2 40V14L38 0Z"
            fill="#20A4E2"
            stroke="#FFFFFF"
            strokeWidth="3.5"
          />
          <path d="M23 42L34 53L54 33" stroke="#FFFFFF" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
        </g>

        {/* Desk slab + potted plant (bottom) */}
        <rect x="44" y="314" width="448" height="14" rx="7" fill="#061326" fillOpacity="0.42" />
        <rect x="38" y="306" width="448" height="14" rx="7" fill="#E7D8C9" />
        <g>
          <path d="M72 308C60 286 48 274 36 270C50 262 68 272 76 296" fill="#20A4E2" />
          <path d="M80 308C78 280 84 256 98 244C106 260 100 286 86 308" fill="#56C2F0" />
          <path d="M62 306H98L92 346H68L62 306Z" fill="#E7D8C9" />
          <rect x="58" y="300" width="44" height="9" rx="4.5" fill="#C7B7A3" />
        </g>

        {/* Sparkles & accents */}
        <path d="M214 48L217 56L225 59L217 62L214 70L211 62L203 59L211 56L214 48Z" fill="#FFBF23" />
        <path d="M490 166L492.5 172L498.5 174.5L492.5 177L490 183L487.5 177L481.5 174.5L487.5 172L490 166Z" fill="#20A4E2" />
        <circle cx="366" cy="52" r="5" fill="#20A4E2" />
        <circle cx="446" cy="342" r="5" fill="#FFBF23" />
      </svg>
    );
  }

  // property-maintenance
  return (
    <svg
      viewBox="0 0 540 400"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      {/* Organic layered arch + curved blob backdrop */}
      <path
        d="M66 322C40 274 44 190 82 126C120 62 204 38 296 42C388 46 462 94 480 172C498 250 450 334 366 358C282 382 92 370 66 322Z"
        fill="#122B4D"
      />
      <path
        d="M114 342V148C114 92 160 48 216 48H350C406 48 452 92 452 148V342H114Z"
        fill="#173863"
      />
      <circle cx="436" cy="144" r="48" fill="#FFBF23" fillOpacity="0.14" />
      <circle cx="96" cy="240" r="44" fill="#20A4E2" fillOpacity="0.18" />

      {/* Multi-unit apartment building cut-out (left-center, breaking top edge slightly) */}
      <g>
        <rect x="64" y="88" width="136" height="236" rx="14" fill="#061326" fillOpacity="0.46" />
        <rect x="56" y="80" width="136" height="236" rx="14" fill="#1B3B66" stroke="#20A4E2" strokeWidth="3" />
        {/* Rooftop trim */}
        <rect x="48" y="72" width="152" height="14" rx="6" fill="#EAF4FD" />
        {/* Lit windows grid */}
        <rect x="74" y="102" width="24" height="22" rx="5" fill="#FFBF23" />
        <rect x="112" y="102" width="24" height="22" rx="5" fill="#EAF4FD" />
        <rect x="150" y="102" width="24" height="22" rx="5" fill="#20A4E2" />

        <rect x="74" y="138" width="24" height="22" rx="5" fill="#EAF4FD" />
        <rect x="112" y="138" width="24" height="22" rx="5" fill="#FFBF23" />
        <rect x="150" y="138" width="24" height="22" rx="5" fill="#EAF4FD" />

        <rect x="74" y="174" width="24" height="22" rx="5" fill="#20A4E2" />
        <rect x="112" y="174" width="24" height="22" rx="5" fill="#EAF4FD" />
        <rect x="150" y="174" width="24" height="22" rx="5" fill="#FFBF23" />

        <rect x="74" y="210" width="24" height="22" rx="5" fill="#EAF4FD" />
        <rect x="112" y="210" width="24" height="22" rx="5" fill="#20A4E2" />
        <rect x="150" y="210" width="24" height="22" rx="5" fill="#EAF4FD" />

        {/* Entrance doorway */}
        <rect x="108" y="256" width="32" height="60" rx="6" fill="#20A4E2" />
        <circle cx="132" cy="288" r="3" fill="#FFBF23" />
      </g>

      {/* Incoming tenant request speech bubbles with wrench & water droplet icons (top-center) */}
      <g>
        <path
          d="M214 54H312C320 54 326 60 326 68V98C326 106 320 112 312 112H252L234 126V112H214C206 112 200 106 200 98V68C200 60 206 54 214 54Z"
          fill="#061326"
          fillOpacity="0.4"
        />
        <path
          d="M208 48H306C314 48 320 54 320 62V92C320 100 314 106 306 106H246L228 120V106H208C200 106 194 100 194 92V62C194 54 200 48 208 48Z"
          fill="#EAF4FD"
        />
        {/* Water droplet icon */}
        <path d="M224 64C224 64 214 77 214 83C214 88.5 218.5 93 224 93C229.5 93 234 88.5 234 83C234 77 224 64 224 64Z" fill="#20A4E2" />
        <rect x="246" y="68" width="56" height="6.5" rx="3.25" fill="#0B1F3A" />
        <rect x="246" y="81" width="42" height="5.5" rx="2.75" fill="#20A4E2" fillOpacity="0.55" />
      </g>

      {/* Urgency Triage Signal Card (upper-right, breaking arch edge) */}
      <g transform="translate(362 66) rotate(5)">
        <rect x="8" y="8" width="132" height="92" rx="16" fill="#061326" fillOpacity="0.45" />
        <rect x="0" y="0" width="132" height="92" rx="16" fill="#FFBF23" />
        {/* Priority signal badge */}
        <circle cx="28" cy="30" r="12" fill="#0B1F3A" />
        <rect x="26" y="22" width="4" height="10" rx="2" fill="#FFBF23" />
        <circle cx="28" cy="36" r="2.2" fill="#FFBF23" />
        <rect x="50" y="22" width="64" height="7" rx="3.5" fill="#0B1F3A" />
        <rect x="50" y="35" width="44" height="5.5" rx="2.75" fill="#0B1F3A" fillOpacity="0.55" />
        {/* Priority meter dots */}
        <rect x="18" y="58" width="96" height="18" rx="9" fill="#FFFFFF" />
        <circle cx="34" cy="67" r="5" fill="#20A4E2" />
        <circle cx="52" cy="67" r="5" fill="#20A4E2" />
        <circle cx="70" cy="67" r="5" fill="#FFBF23" />
        <rect x="84" y="64" width="20" height="6" rx="3" fill="#0B1F3A" />
      </g>

      {/* Property Manager (center) */}
      <g>
        <circle cx="274" cy="166" r="29" fill="#1F1815" />
        <rect x="265" y="196" width="18" height="20" rx="9" fill="#B57438" />
        <circle cx="274" cy="176" r="24" fill="#C68642" />
        <path d="M250 171C254 152 272 146 292 154C297 158 298 164 297 170C286 160 265 160 250 171Z" fill="#1F1815" />
        <circle cx="268" cy="177" r="2.2" fill="#181A24" />
        <circle cx="283" cy="177" r="2.2" fill="#181A24" />
        <path d="M271 187C274 190 279 190 282 187" stroke="#6F3E1C" strokeWidth="2.2" strokeLinecap="round" />

        {/* Amber cardigan over white shirt */}
        <path d="M214 316C216 254 238 220 274 220C310 220 332 254 334 316H214Z" fill="#FFBF23" />
        <path d="M256 220H292L288 316H260L256 220Z" fill="#FFFFFF" />
        {/* Tablet held by manager */}
        <rect x="234" y="264" width="84" height="54" rx="10" fill="#0B1F3A" stroke="#20A4E2" strokeWidth="2.5" />
        <rect x="246" y="276" width="44" height="6" rx="3" fill="#EAF4FD" />
        <rect x="246" y="288" width="58" height="6" rx="3" fill="#20A4E2" />
        <rect x="246" y="300" width="32" height="6" rx="3" fill="#FFBF23" />
      </g>

      {/* Draft Work Order & Vendor Dispatch Checklist (bottom-right foreground, breaking frame) */}
      <g transform="translate(380 198) rotate(4)">
        <rect x="8" y="12" width="124" height="156" rx="16" fill="#061326" fillOpacity="0.48" />
        <rect x="0" y="6" width="124" height="156" rx="16" fill="#FFFFFF" />
        <rect x="38" y="0" width="48" height="18" rx="6" fill="#20A4E2" />
        <circle cx="62" cy="9" r="3.5" fill="#FFBF23" />
        {/* Wrench silhouette header accent */}
        <circle cx="28" cy="42" r="10" fill="#EAF4FD" />
        <path d="M24 46L32 38" stroke="#20A4E2" strokeWidth="3.2" strokeLinecap="round" />
        <rect x="46" y="36" width="60" height="7" rx="3.5" fill="#0B1F3A" />
        <rect x="46" y="47" width="40" height="5" rx="2.5" fill="#CBE6FA" />
        {/* Checklist items */}
        <circle cx="26" cy="80" r="9" fill="#20A4E2" />
        <path d="M22.5 80L25 82.5L30 77.5" stroke="#FFFFFF" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="44" y="75" width="62" height="6" rx="3" fill="#0B1F3A" />
        <rect x="44" y="85" width="44" height="4.5" rx="2.25" fill="#CBE6FA" />

        <circle cx="26" cy="116" r="9" fill="#FFBF23" />
        <path d="M22.5 116L25 118.5L30 113.5" stroke="#0B1F3A" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="44" y="111" width="56" height="6" rx="3" fill="#0B1F3A" />
        <rect x="44" y="121" width="38" height="4.5" rx="2.25" fill="#CBE6FA" />

        <rect x="18" y="138" width="88" height="12" rx="6" fill="#EAF4FD" />
      </g>

      {/* House-key cut-out emblem (bottom-left foreground) */}
      <g transform="translate(38 296) rotate(-14)">
        <circle cx="28" cy="26" r="20" fill="#061326" fillOpacity="0.45" />
        <circle cx="24" cy="22" r="20" fill="#FFBF23" />
        <circle cx="24" cy="22" r="7" fill="#0B1F3A" />
        <rect x="40" y="17" width="44" height="10" rx="4" fill="#FFBF23" />
        <rect x="64" y="27" width="7" height="10" rx="2" fill="#E5A10C" />
        <rect x="75" y="27" width="7" height="13" rx="2" fill="#E5A10C" />
      </g>

      {/* Sparkles & dots */}
      <path d="M342 42L345 49L352 52L345 55L342 62L339 55L332 52L339 49L342 42Z" fill="#FFBF23" />
      <path d="M498 178L500.5 184L506.5 186.5L500.5 189L498 195L495.5 189L489.5 186.5L495.5 184L498 178Z" fill="#20A4E2" />
      <circle cx="152" cy="46" r="5" fill="#20A4E2" />
      <circle cx="272" cy="356" r="5" fill="#FFBF23" />
    </svg>
  );
}
