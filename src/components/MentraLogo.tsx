import { sitePath } from '../config/site';

/**
 * MentraLogo — Transparent blue-gradient Mentra Inc mark paired with the
 * Mentra Inc wordmark. No background, no tile, no border, no shadow.
 */

export function MentraLogo() {
  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0">
      <img
        src={sitePath('/assets/aistudio/logo_cfe7a0c4.png')}
        alt="Mentra Inc logo"
        width={44}
        height={32}
        className="h-8 w-auto shrink-0 object-contain"
      />
      <span className="font-display text-lg font-black tracking-tight text-[#000000]">
        Mentra Inc
      </span>
    </span>
  );
}
