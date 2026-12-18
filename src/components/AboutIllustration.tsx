import { sitePath } from '../config/site';

/**
 * AboutIllustration — Displays the transparent flat editorial mentoring cutout
 * directly on the clean white section background, matching the hero treatment.
 */
export function AboutIllustration() {
  return (
    <div className="flex items-center justify-center lg:justify-end">
      <img
        src={sitePath('/assets/aistudio/about-flat-editorial-cutout_ba9c9f5c.png')}
        alt="Mentor guiding a student and professional with a checklist"
        width={1792}
        height={1344}
        loading="lazy"
        className="block h-auto w-full max-w-[580px] object-contain"
      />
    </div>
  );
}
