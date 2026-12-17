/**
 * GraphicIcons — Small flat faceted geometric motifs strictly in Mentra's
 * brand sky blue (#20A4E2), amber yellow (#FFBF23), black (#000000), and white (#FFFFFF).
 * Zero gradients, zero drop shadows, zero text inside motifs.
 */

import type { ProblemIconKey, ServiceIconKey } from '../config/site';

/* ============================================================================
 * 0. THE PROBLEM — 3 faceted sky-blue / amber / black motifs
 * ========================================================================== */
export function ProblemFacetMotif({ kind }: { kind: ProblemIconKey }) {
  return (
    <span aria-hidden="true" className="inline-flex h-12 w-12 shrink-0 items-center justify-center">
      {kind === 'task' && (
        <svg viewBox="0 0 44 44" fill="none" className="h-11 w-11">
          {/* Stacked recurring work layers with an amber friction block */}
          <polygon points="7,34 22,27 37,34 22,40" fill="#000000" />
          <polygon points="7,24 22,17 37,24 22,31" fill="#20A4E2" />
          <polygon points="7,14 22,7 37,14 22,21" fill="#FFBF23" />
          <polygon points="22,7 37,14 22,21" fill="#000000" fillOpacity="0.16" />
        </svg>
      )}

      {kind === 'feeling' && (
        <svg viewBox="0 0 44 44" fill="none" className="h-11 w-11">
          {/* Fragmented noise facets contrasting against a calm center */}
          <polygon points="8,10 20,7 16,20" fill="#20A4E2" />
          <polygon points="26,6 38,14 25,21" fill="#000000" />
          <polygon points="6,27 18,24 14,38" fill="#000000" />
          <polygon points="26,25 38,31 24,38" fill="#20A4E2" />
          <polygon points="22,16 28,22 22,28 16,22" fill="#FFBF23" />
        </svg>
      )}

      {kind === 'principle' && (
        <svg viewBox="0 0 44 44" fill="none" className="h-11 w-11">
          {/* Balanced faceted fulcrum & clear upright keystone */}
          <polygon points="8,36 22,24 36,36" fill="#000000" />
          <polygon points="10,20 22,8 22,24" fill="#20A4E2" />
          <polygon points="34,20 22,8 22,24" fill="#FFBF23" />
          <polygon points="18,24 22,19 26,24 22,29" fill="#FFFFFF" />
        </svg>
      )}
    </span>
  );
}

/* ============================================================================
 * 1. WHO IT'S FOR — 3 faceted sky-blue / amber / black geometric motifs
 * ========================================================================== */
export type AudienceIconKey = 'business' | 'students' | 'professionals';

export function AudienceFacetMotif({ kind }: { kind: AudienceIconKey }) {
  return (
    <span aria-hidden="true" className="inline-flex h-12 w-12 shrink-0 items-center justify-center">
      {kind === 'business' && (
        <svg viewBox="0 0 44 44" fill="none" className="h-11 w-11">
          <polygon points="6,36 6,16 17,10 17,36" fill="#000000" />
          <polygon points="17,36 17,10 26,15 26,36" fill="#20A4E2" />
          <polygon points="26,36 26,19 32,13 38,20 38,36" fill="#FFBF23" />
          <polygon points="17,10 26,15 22,6" fill="#FFBF23" />
          <polygon points="26,36 32,26 38,36" fill="#000000" />
        </svg>
      )}

      {kind === 'students' && (
        <svg viewBox="0 0 44 44" fill="none" className="h-11 w-11">
          <polygon points="6,36 14,24 21,36" fill="#000000" />
          <polygon points="14,24 23,16 21,36" fill="#20A4E2" />
          <polygon points="21,36 30,22 38,36" fill="#20A4E2" />
          <polygon points="21,36 30,22 25,18" fill="#000000" />
          <polygon points="27,6 34,13 27,20 20,13" fill="#FFBF23" />
        </svg>
      )}

      {kind === 'professionals' && (
        <svg viewBox="0 0 44 44" fill="none" className="h-11 w-11">
          <polygon points="22,4 37,22 22,22" fill="#20A4E2" />
          <polygon points="22,4 7,22 22,22" fill="#000000" />
          <polygon points="7,22 22,40 22,22" fill="#20A4E2" />
          <polygon points="37,22 22,40 22,22" fill="#000000" />
          <polygon points="22,14 29,22 22,30 15,22" fill="#FFBF23" />
        </svg>
      )}
    </span>
  );
}

/* ============================================================================
 * 2. SERVICES — 4 faceted sky-blue / amber / black geometric motifs
 * ========================================================================== */
export function ServiceFacetMotif({ icon }: { icon: ServiceIconKey }) {
  return (
    <span aria-hidden="true" className="inline-flex h-12 w-12 shrink-0 items-center justify-center">
      {icon === 'workflow' && (
        <svg viewBox="0 0 44 44" fill="none" className="h-11 w-11">
          <polygon points="5,17 15,10 24,17 15,24" fill="#20A4E2" />
          <polygon points="5,17 15,24 15,34 5,27" fill="#000000" />
          <polygon points="24,17 15,24 15,34 24,27" fill="#FFBF23" />
          <polygon points="21,15 31,8 40,15 31,22" fill="#FFBF23" />
          <polygon points="40,15 31,22 31,32 40,25" fill="#20A4E2" />
          <polygon points="21,15 31,22 31,32 24,27" fill="#000000" />
        </svg>
      )}

      {icon === 'compass' && (
        <svg viewBox="0 0 44 44" fill="none" className="h-11 w-11">
          <polygon points="6,36 22,10 25,25" fill="#000000" />
          <polygon points="22,10 38,14 25,25" fill="#20A4E2" />
          <polygon points="6,36 25,25 33,36" fill="#20A4E2" />
          <polygon points="25,25 38,14 33,36" fill="#FFBF23" />
          <polygon points="34,5 40,11 34,17 28,11" fill="#000000" />
        </svg>
      )}

      {icon === 'shield' && (
        <svg viewBox="0 0 44 44" fill="none" className="h-11 w-11">
          <polygon points="22,5 37,11 22,22" fill="#20A4E2" />
          <polygon points="22,5 7,11 22,22" fill="#000000" />
          <polygon points="7,11 22,22 22,40 10,30" fill="#20A4E2" />
          <polygon points="37,11 22,22 22,40 34,30" fill="#000000" />
          <polygon points="22,15 28,22 22,30 16,22" fill="#FFBF23" />
        </svg>
      )}

      {icon === 'graduation' && (
        <svg viewBox="0 0 44 44" fill="none" className="h-11 w-11">
          <polygon points="10,37 22,24 34,37" fill="#000000" />
          <polygon points="6,25 18,10 24,24" fill="#20A4E2" />
          <polygon points="18,10 30,9 24,24" fill="#000000" />
          <polygon points="30,9 39,23 24,24" fill="#20A4E2" />
          <polygon points="22,13 28,19 22,25 16,19" fill="#FFBF23" />
        </svg>
      )}
    </span>
  );
}

/* ============================================================================
 * 3. HOW WE WORK — 3 faceted plan motifs in sky blue / amber / black
 * ========================================================================== */
export function ProcessFacetMotif({ stepNumber }: { stepNumber: string }) {
  return (
    <span aria-hidden="true" className="inline-flex h-9 w-9 shrink-0 items-center justify-center">
      {stepNumber === '1' && (
        <svg viewBox="0 0 32 32" fill="none" className="h-8 w-8">
          {/* Tell us one workflow: single focused crystal */}
          <polygon points="16,3 28,16 16,16" fill="#20A4E2" />
          <polygon points="16,3 4,16 16,16" fill="#000000" />
          <polygon points="4,16 16,29 16,16" fill="#FFBF23" />
          <polygon points="28,16 16,29 16,16" fill="#000000" />
        </svg>
      )}

      {stepNumber === '2' && (
        <svg viewBox="0 0 32 32" fill="none" className="h-8 w-8">
          {/* We build with guardrails: twin rails framing an amber checkpoint */}
          <polygon points="4,7 10,11 10,25 4,21" fill="#000000" />
          <polygon points="28,7 22,11 22,25 28,21" fill="#20A4E2" />
          <polygon points="16,9 21,16 16,23 11,16" fill="#FFBF23" />
        </svg>
      )}

      {stepNumber === '3' && (
        <svg viewBox="0 0 32 32" fill="none" className="h-8 w-8">
          {/* Measure the step removed: ascending faceted results */}
          <polygon points="4,27 10,18 12,27" fill="#000000" />
          <polygon points="11,27 17,13 20,27" fill="#20A4E2" />
          <polygon points="18,27 25,5 29,27" fill="#FFBF23" />
        </svg>
      )}
    </span>
  );
}
