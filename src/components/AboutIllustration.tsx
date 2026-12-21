import { sitePath } from '../config/site';

/**
 * AboutIllustration — Displays the transparent flat editorial illustration
 * directly on the clean white section background.
 */
export function AboutIllustration() {
  return (
    <div className="flex items-center justify-center lg:justify-end">
      <img
        src={sitePath('/assets/aistudio/about-flat-editorial-cutout_ba9c9f5c.png')}
        alt="Two software builders reviewing an MCP server tool specification and API checklist together"
        width={1792}
        height={1344}
        loading="lazy"
        className="block h-auto w-full max-w-[580px] object-contain"
      />
    </div>
  );
}
