import { ArrowLeft } from 'lucide-react';
import { SITE_CONFIG, sitePath } from '../config/site';
import { SectionBackdrop } from '../components/SectionBackdrop';

interface PrivacyPageProps {
  onNavigateHome: () => void;
  onNavigateContact?: () => void;
}

export function PrivacyPage({ onNavigateHome, onNavigateContact }: PrivacyPageProps) {
  return (
    <section className="relative overflow-hidden bg-[#FFFFFF] pt-10 pb-16 sm:pt-14 sm:pb-20">
      <SectionBackdrop variant="on-white-right" />
      <div className="relative mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <a
          href={sitePath('/')}
          onClick={(e) => {
            e.preventDefault();
            onNavigateHome();
          }}
          className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#20A4E2] underline-offset-4 transition-colors hover:text-[#000000] hover:underline decoration-[#20A4E2]"
        >
          <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Back to Mentra Inc</span>
        </a>

        <h1 className="mt-6 mb-2 text-3xl font-black leading-[1.25] tracking-tight text-[#20A4E2] sm:text-4xl">
          Privacy Policy
        </h1>
        <p className="mb-8 text-sm font-normal leading-[1.8] text-[#000000]">
          Mentra Inc <span aria-hidden="true" className="mx-1.5 text-[#20A4E2]">·</span> {SITE_CONFIG.locationFull}
          <span aria-hidden="true" className="mx-1.5 text-[#20A4E2]">·</span> Effective December 17, 2026
        </p>

        <div className="space-y-8 border-t border-[#20A4E2] pt-8 text-base leading-[1.85] text-[#000000] sm:text-[17px]">
          <div>
            <h2 className="mb-4 text-xl font-black leading-[1.25] text-[#20A4E2]">
              What information we collect
            </h2>
            <p className="mb-5 last:mb-0 leading-[1.85]">
              When you fill out the contact form on this site, we receive only the information you
              choose to share: your name, your email address, your company or school (if provided),
              and your message. When you sign up on the Free AI resources page, we receive your
              email address, your name (if provided), and whether you opted in to practical AI tips.
              Contact form and free-resource signup submissions are processed by Web3Forms solely
              to deliver them to Mentra Inc.
            </p>
          </div>

          <div>
            <h2 className="mb-4 text-xl font-black leading-[1.25] text-[#20A4E2]">
              How we use it
            </h2>
            <p className="mb-5 last:mb-0 leading-[1.85]">
              We use contact form information solely to reply to your inquiry and follow up on the
              conversation you started. Free-resource signup emails are used to send practical AI
              tips only if you give consent by checking the opt-in box. Every campaign email will
              include an unsubscribe link once Kit is connected; until then, you can unsubscribe by
              replying &ldquo;unsubscribe&rdquo; to any email or by emailing{' '}
              <a
                href={`mailto:${SITE_CONFIG.contactEmail}`}
                className="font-bold text-[#20A4E2] underline-offset-4 transition-colors hover:text-[#000000] hover:underline decoration-[#20A4E2]"
              >
                {SITE_CONFIG.contactEmail}
              </a>
              , and you will be removed within 10 business days with no further marketing. We do not
              sell, rent, or trade your personal information, and we do not add you to marketing
              mailing lists without your clear permission.
            </p>
          </div>

          <div>
            <h2 className="mb-4 text-xl font-black leading-[1.25] text-[#20A4E2]">
              Cookies and analytics
            </h2>
            <p className="mb-5 last:mb-0 leading-[1.85]">
              This website does not currently set advertising cookies or run third-party behavioral
              tracking. If privacy-friendly website analytics are added in the future, this page
              will be updated clearly to reflect what is measured.
            </p>
          </div>

          <div>
            <h2 className="mb-4 text-xl font-black leading-[1.25] text-[#20A4E2]">
              External links
            </h2>
            <p className="mb-5 last:mb-0 leading-[1.85]">
              This site links to Mentra Inc&apos;s LinkedIn page. Once you leave this site, LinkedIn&apos;s
              own privacy policy applies.
            </p>
          </div>

          <div>
            <h2 className="mb-4 text-xl font-black leading-[1.25] text-[#20A4E2]">
              Access, correction, and deletion
            </h2>
            <p className="mb-5 last:mb-0 leading-[1.85]">
              You can ask to see, correct, or delete any personal information you have sent us at
              any time by reaching out through our{' '}
              <a
                href={sitePath('/#contact')}
                onClick={(e) => {
                  if (onNavigateContact) {
                    e.preventDefault();
                    onNavigateContact();
                  }
                }}
                className="font-bold text-[#20A4E2] underline-offset-4 transition-colors hover:text-[#000000] hover:underline decoration-[#20A4E2]"
              >
                contact form
              </a>
              .
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
