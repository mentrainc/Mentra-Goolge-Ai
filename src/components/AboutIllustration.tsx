import { sitePath } from '../config/site';

/**
 * AboutIllustration — Displays the transparent flat editorial bid-review
 * illustration directly on the clean white section background.
 */
export function AboutIllustration() {
  return (
    <div className="flex items-center justify-center lg:justify-end">
      <img
        src={sitePath('/assets/aistudio/about-flat-editorial-cutout_ba9c9f5c.png')}
        alt="Senior professionals reviewing a government RFP compliance checklist together at a desk"
        width={1792}
        height={1344}
        loading="lazy"
        className="block h-auto w-full max-w-[580px] object-contain"
      />
    </div>
  );
}
