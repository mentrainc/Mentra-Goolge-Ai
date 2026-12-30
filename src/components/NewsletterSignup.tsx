import { useId, useState, type FormEvent } from 'react';
import { AlertCircle, CheckCircle2 } from 'lucide-react';
import { SITE_CONFIG, sitePath } from '../config/site';
import { trackEvent } from '../lib/analytics';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const KIT_SUBSCRIPTION_ENDPOINT = 'https://app.kit.com/forms/10353023/subscriptions';

interface NewsletterSignupProps {
  variant?: 'section' | 'footer';
  onNavigatePrivacy?: () => void;
}

export function NewsletterSignup({
  variant = 'section',
  onNavigatePrivacy,
}: NewsletterSignupProps) {
  const idPrefix = useId();
  const headingId = `${idPrefix}-heading`;
  const firstNameId = `${idPrefix}-first-name`;
  const emailId = `${idPrefix}-email`;
  const emailErrorId = `${idPrefix}-email-error`;
  const consentId = `${idPrefix}-consent`;
  const consentErrorId = `${idPrefix}-consent-error`;

  const [firstName, setFirstName] = useState('');
  const [email, setEmail] = useState('');
  const [consent, setConsent] = useState(false);
  const [emailError, setEmailError] = useState<string | null>(null);
  const [consentError, setConsentError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [subscribed, setSubscribed] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submitting) {
      return;
    }

    setSubmitError(null);

    const trimmedEmail = email.trim();
    const trimmedFirstName = firstName.trim();

    let nextEmailError: string | null = null;
    if (!trimmedEmail) {
      nextEmailError = 'Please enter your email address.';
    } else if (!EMAIL_PATTERN.test(trimmedEmail)) {
      nextEmailError = 'Please enter a valid email address.';
    }

    let nextConsentError: string | null = null;
    if (!consent) {
      nextConsentError =
        'Please check the box to confirm you want to receive the weekly newsletter.';
    }

    setEmailError(nextEmailError);
    setConsentError(nextConsentError);

    if (nextEmailError || nextConsentError) {
      return;
    }

    setSubmitting(true);

    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 15000);

    try {
      const kitParams = new URLSearchParams();
      kitParams.append('email_address', trimmedEmail);
      if (trimmedFirstName) {
        kitParams.append('fields[first_name]', trimmedFirstName);
      }

      await fetch(KIT_SUBSCRIPTION_ENDPOINT, {
        method: 'POST',
        mode: 'no-cors',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        signal: controller.signal,
        body: kitParams,
      });

      setSubscribed(true);
      trackEvent('newsletter_signup', {
        source: variant === 'footer' ? 'footer_newsletter' : 'section_newsletter',
        page: window.location.pathname,
        page_path: window.location.pathname,
      });
      setFirstName('');
      setEmail('');
      setConsent(false);
    } catch {
      setSubmitError(
        "We couldn't complete your subscription right now. Please try again or email"
      );
    } finally {
      window.clearTimeout(timeoutId);
      setSubmitting(false);
    }
  };

  const isFooter = variant === 'footer';
  const inputBgClass = isFooter ? 'bg-[#FFFFFF]' : 'bg-[#EAF4FD]';
  const cardClass = isFooter
    ? 'rounded-[24px] bg-[#EAF4FD] p-6 sm:p-8'
    : 'rounded-[24px] bg-[#FFFFFF] p-6 sm:p-10';

  return (
    <div aria-labelledby={headingId} className={cardClass}>
      <div className={isFooter ? 'grid gap-6 lg:grid-cols-12 lg:items-start lg:gap-10' : 'grid gap-8 lg:grid-cols-12 lg:items-start lg:gap-10'}>
        {/* Copy Column */}
        <div className="lg:col-span-5">
          <p className="mb-2 text-xs font-bold uppercase tracking-wider text-[#20A4E2]">
            Weekly newsletter
          </p>
          <h2
            id={headingId}
            className={
              isFooter
                ? 'mb-3 text-2xl font-black leading-[1.25] tracking-tight text-[#000000] sm:text-[1.75rem]'
                : 'mb-3 text-3xl font-black leading-[1.25] tracking-tight text-[#20A4E2] sm:text-4xl'
            }
          >
            Practical AI, explained clearly
          </h2>
          <p className="text-base font-normal leading-[1.85] text-[#000000] sm:text-[17px]">
            One practical AI note each week — tool design, permission guardrails, and verification
            habits for B2B SaaS product, engineering, and API leaders. No spam.
          </p>
        </div>

        {/* Form / Confirmation Column */}
        <div className="lg:col-span-7">
          {subscribed ? (
            <div
              role="status"
              aria-live="polite"
              className="rounded-2xl bg-[#FFBF23] p-6 sm:p-7"
            >
              <div className="flex items-start gap-3">
                <CheckCircle2
                  className="mt-0.5 h-6 w-6 shrink-0 text-[#000000]"
                  aria-hidden="true"
                />
                <p className="text-base font-bold leading-[1.85] text-[#000000] sm:text-[17px]">
                  Thanks — you&apos;re subscribed. Watch your inbox for the next issue of Practical
                  AI, explained clearly.
                </p>
              </div>
            </div>
          ) : (
            <form noValidate onSubmit={handleSubmit} className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor={firstNameId}
                    className="block text-xs font-bold uppercase tracking-wider text-[#000000]"
                  >
                    First name{' '}
                    <span className="font-normal normal-case tracking-normal">(optional)</span>
                  </label>
                  <input
                    id={firstNameId}
                    name="fields[first_name]"
                    type="text"
                    autoComplete="given-name"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    placeholder="Your first name"
                    className={`mt-2 block min-h-[46px] w-full rounded-xl border border-transparent ${inputBgClass} px-4 py-2.5 text-base text-[#000000] placeholder:text-[#000000]/50 transition-colors focus:border-[#20A4E2]`}
                  />
                </div>

                <div>
                  <label
                    htmlFor={emailId}
                    className="block text-xs font-bold uppercase tracking-wider text-[#000000]"
                  >
                    Email address{' '}
                    <span className="font-normal normal-case tracking-normal">(required)</span>
                  </label>
                  <input
                    id={emailId}
                    name="email_address"
                    type="email"
                    autoComplete="email"
                    required
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (emailError) setEmailError(null);
                    }}
                    aria-invalid={Boolean(emailError)}
                    aria-describedby={emailError ? emailErrorId : undefined}
                    placeholder="you@example.com"
                    className={`mt-2 block min-h-[46px] w-full rounded-xl border border-transparent ${inputBgClass} px-4 py-2.5 text-base text-[#000000] placeholder:text-[#000000]/50 transition-colors focus:border-[#20A4E2]`}
                  />
                  {emailError && (
                    <p
                      id={emailErrorId}
                      className="mt-1.5 flex items-center gap-1.5 text-sm font-bold text-[#000000]"
                    >
                      <AlertCircle
                        className="h-4 w-4 shrink-0 text-[#20A4E2]"
                        aria-hidden="true"
                      />
                      <span>{emailError}</span>
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor={consentId}
                  className="flex cursor-pointer items-start gap-3 text-sm leading-[1.7] text-[#000000] sm:text-base"
                >
                  <input
                    id={consentId}
                    name="newsletter_consent"
                    type="checkbox"
                    required
                    checked={consent}
                    onChange={(e) => {
                      setConsent(e.target.checked);
                      if (consentError) setConsentError(null);
                    }}
                    aria-invalid={Boolean(consentError)}
                    aria-describedby={consentError ? consentErrorId : undefined}
                    className="mt-1 h-5 w-5 shrink-0 cursor-pointer accent-[#20A4E2] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#20A4E2]"
                  />
                  <span>
                    Yes, email me the weekly Mentra Inc newsletter. I can unsubscribe anytime.
                  </span>
                </label>
                {consentError && (
                  <p
                    id={consentErrorId}
                    className="mt-1.5 flex items-center gap-1.5 text-sm font-bold text-[#000000]"
                  >
                    <AlertCircle className="h-4 w-4 shrink-0 text-[#20A4E2]" aria-hidden="true" />
                    <span>{consentError}</span>
                  </p>
                )}
              </div>

              {submitError && (
                <div
                  role="alert"
                  className="flex items-start gap-2 rounded-xl border border-[#20A4E2] bg-[#FFBF23] p-3.5 text-sm font-bold text-[#000000]"
                >
                  <AlertCircle
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#000000]"
                    aria-hidden="true"
                  />
                  <span>
                    {submitError}{' '}
                    <a
                      href={`mailto:${SITE_CONFIG.contactEmail}`}
                      className="underline decoration-[#000000] underline-offset-2 hover:text-[#20A4E2]"
                    >
                      {SITE_CONFIG.contactEmail}
                    </a>
                    .
                  </span>
                </div>
              )}

              <div className="pt-1">
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center rounded-full bg-[#FFBF23] px-7 py-3 text-sm font-bold uppercase tracking-wider text-[#000000] transition-colors duration-150 hover:bg-[#000000] hover:text-[#FFFFFF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#000000] disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
                >
                  {submitting ? 'Subscribing...' : 'Subscribe'}
                </button>
              </div>

              <div className="space-y-1.5">
                <p className="text-xs leading-[1.85] text-[#000000] sm:text-sm">
                  We use Kit to send the newsletter and never sell your email. Every email includes
                  an unsubscribe link. See our{' '}
                  <a
                    href={sitePath('/privacy')}
                    onClick={(e) => {
                      if (onNavigatePrivacy) {
                        e.preventDefault();
                        onNavigatePrivacy();
                      }
                    }}
                    className="font-bold text-[#20A4E2] underline underline-offset-4 transition-colors hover:text-[#000000] decoration-[#20A4E2]"
                  >
                    Privacy page
                  </a>
                  .
                </p>

                <p className="text-xs leading-[1.85] text-[#000000] sm:text-sm">
                  Prefer LinkedIn?{' '}
                  <a
                    href="https://www.linkedin.com/newsletters/practical-ai-explained-clearly-7539841887478939648/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-bold text-[#20A4E2] underline underline-offset-4 transition-colors hover:text-[#000000] decoration-[#20A4E2]"
                  >
                    Subscribe to Practical AI Explained Clearly on LinkedIn
                  </a>
                  .
                </p>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
