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
          <span aria-hidden="true" className="mx-1.5 text-[#20A4E2]">·</span> Effective December 19, 2026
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
              to deliver them to Mentra Inc. When you subscribe to our weekly newsletter (in the
              footer, on the home page, or on the Free AI resources page), your email address and
              optional first name are sent to Kit only with your consent.
            </p>
          </div>

          <div>
            <h2 className="mb-4 text-xl font-black leading-[1.25] text-[#20A4E2]">
              How we use it
            </h2>
            <p className="mb-5 last:mb-0 leading-[1.85]">
              We use contact form information solely to reply to your inquiry and follow up on the
              conversation you started. Free-resource signup emails are used to send practical AI
              tips only if you give consent by checking the opt-in box. For visitors who consent —
              including weekly newsletter subscribers — Kit processes subscriber emails to send
              those tips and the weekly newsletter, and every email includes an automated one-click
              unsubscribe link so you can opt out at any time. We do not sell, rent, or trade your
              personal information, and we do not add you to marketing mailing lists without your
              clear permission.
            </p>
          </div>

          <div>
            <h2 className="mb-4 text-xl font-black leading-[1.25] text-[#20A4E2]">
              Cookies and analytics
            </h2>
            <p className="mb-5 last:mb-0 leading-[1.85]">
              Mentra Inc uses Google Analytics 4 (free) to understand aggregate website visits, such
              as pages viewed, approximate region, and device or browser type. Google Analytics sets
              first-party cookies to measure these visits. Advertising storage, ad user data, ad
              personalization, and Google Signals are disabled, and Mentra Inc does not use
              analytics for advertising or sell personal information. You can block or delete
              cookies in your browser settings at any time, and you can also opt out using{' '}
              <a
                href="https://tools.google.com/dlpage/gaoptout"
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-[#20A4E2] underline-offset-4 transition-colors hover:text-[#000000] hover:underline decoration-[#20A4E2]"
              >
                Google&apos;s Analytics opt-out browser add-on
              </a>
              .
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
