import { sitePath } from '../config/site';

/**
 * AboutIllustration — Displays the attached real mentoring photo in a flat
 * rounded-corner frame with a thin brand-blue outline.
 */
export function AboutIllustration() {
  return (
    <div className="overflow-hidden rounded-[24px] border border-[#20A4E2] bg-[#FFFFFF]">
      <img
        src={sitePath('/assets/aistudio/mentra-about-photo-unsplash_2a6407b4.jpg')}
        alt="A mentor sitting beside a professional and reviewing work together on a laptop in a bright office"
        loading="lazy"
        className="block aspect-[4/3] w-full object-cover object-[50%_35%]"
      />
    </div>
  );
}
