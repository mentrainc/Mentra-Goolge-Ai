import { useRef, useState, type FormEvent } from 'react';
import {
  AlertCircle,
  ArrowDown,
  CheckCircle2,
  ClipboardCheck,
  Download,
  FileText,
  GraduationCap,
  ShieldCheck,
} from 'lucide-react';
import {
  FREE_RESOURCES,
  SITE_CONFIG,
  WEB3FORMS_ACCESS_KEY,
  type ResourceIconKey,
} from '../config/site';
import { NewsletterSignup } from '../components/NewsletterSignup';
import { SectionBackdrop } from '../components/SectionBackdrop';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const RESOURCE_PAGE_URL = 'https://www.mentrainc.ca/free-resources';
const KIT_SUBSCRIPTION_ENDPOINT = 'https://app.kit.com/forms/10353023/subscriptions';

interface FreeResourcesPageProps {
  onNavigateRoute?: (path: string) => void;
}

function ResourceIcon({ kind }: { kind: ResourceIconKey }) {
  const iconClass = 'h-6 w-6 text-[#FFFFFF]';
  return (
    <span
      className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#20A4E2]"
      aria-hidden="true"
    >
      {kind === 'checklist' && <ClipboardCheck className={iconClass} />}
      {kind === 'prompts' && <FileText className={iconClass} />}
      {kind === 'guardrails' && <ShieldCheck className={iconClass} />}
      {kind === 'career' && <GraduationCap className={iconClass} />}
    </span>
  );
}

export function FreeResourcesPage({ onNavigateRoute }: FreeResourcesPageProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [consent, setConsent] = useState(false);
  const [botcheck, setBotcheck] = useState(false);
  const [emailError, setEmailError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [unlocked, setUnlocked] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const gateSectionRef = useRef<HTMLElement | null>(null);
  const emailInputRef = useRef<HTMLInputElement | null>(null);

  const handleScrollToSignup = () => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    gateSectionRef.current?.scrollIntoView({
      behavior: prefersReduced ? 'auto' : 'smooth',
      block: 'start',
    });
    window.setTimeout(
      () => {
        emailInputRef.current?.focus({ preventScroll: true });
      },
      prefersReduced ? 0 : 350
    );
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submitting) {
      return;
    }

    setSubmitError(null);

    const trimmedEmail = email.trim();
    if (!trimmedEmail) {
      setEmailError('Please enter your email address.');
      return;
    }
    if (!EMAIL_PATTERN.test(trimmedEmail)) {
      setEmailError('Please enter a valid email address.');
      return;
    }

    const trimmedName = name.trim();
    const hasConsent = consent;

    setEmailError(null);
    setSubmitting(true);

    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 15000);

    const kitSubscriptionPromise = hasConsent
      ? (async () => {
          const kitController = new AbortController();
          const kitTimeoutId = window.setTimeout(() => kitController.abort(), 10000);
          try {
            const kitParams = new URLSearchParams();
            kitParams.append('email_address', trimmedEmail);
            if (trimmedName) {
              kitParams.append('fields[first_name]', trimmedName);
            }

            await fetch(KIT_SUBSCRIPTION_ENDPOINT, {
              method: 'POST',
              mode: 'no-cors',
              headers: {
                'Content-Type': 'application/x-www-form-urlencoded',
              },
              signal: kitController.signal,
              body: kitParams,
            });
          } catch {
            // Swallow Kit errors so Web3Forms submission and download reveal are never blocked
          } finally {
            window.clearTimeout(kitTimeoutId);
          }
        })()
      : Promise.resolve();

    try {
      const formData = new FormData();
      formData.append('access_key', WEB3FORMS_ACCESS_KEY);
      formData.append('subject', 'Mentra free resources signup');
      formData.append('from_name', 'Mentra Inc website');
      formData.append('name', trimmedName);
      formData.append('email', trimmedEmail);
      formData.append('consent', hasConsent ? 'yes' : 'no');
      formData.append('resource_page', RESOURCE_PAGE_URL);
      formData.append('botcheck', botcheck ? 'true' : '');

      const response = await fetch(SITE_CONFIG.formEndpoint, {
        method: 'POST',
        headers: {
          Accept: 'application/json',
        },
        signal: controller.signal,
        body: formData,
      });

      const rawText = await response.text();
      let result: { success?: boolean; message?: string } = {};
      try {
        result = rawText ? (JSON.parse(rawText) as { success?: boolean; message?: string }) : {};
      } catch {
        // Non-JSON response body
      }

      if (!response.ok || result.success !== true) {
        const detailParts: string[] = [];
        if (result.message) {
          detailParts.push(result.message);
        } else if (rawText && !rawText.trim().startsWith('<')) {
          detailParts.push(rawText.trim().slice(0, 160));
        }
        if (!response.ok) {
          detailParts.push(
            `HTTP ${response.status}${response.statusText ? ` ${response.statusText}` : ''}`
          );
        }
        throw new Error(detailParts.length > 0 ? detailParts.join(' — ') : 'Unknown error');
      }

      await kitSubscriptionPromise;

      setUnlocked(true);
      setName('');
      setEmail('');
      setConsent(false);
      setBotcheck(false);
    } catch (error) {
      setUnlocked(false);
      if (error instanceof DOMException && error.name === 'AbortError') {
        setSubmitError(
          'Submitting timed out after 15 seconds (Error: Request timeout). Please try again.'
        );
      } else {
        const apiMessage =
          error instanceof Error && error.message ? error.message : 'Network error';
        setSubmitError(
          `We couldn't unlock your downloads right now (Error: ${apiMessage}). Please try again.`
        );
      }
    } finally {
      window.clearTimeout(timeoutId);
      setSubmitting(false);
    }
  };

  return (
    <>
      {/* 1. HERO — Pure white (#FFFFFF) band */}
      <section className="relative overflow-hidden bg-[#FFFFFF] pt-10 pb-12 sm:pt-14 sm:pb-16">
        <SectionBackdrop variant="on-white-right" />
        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="mb-2 text-3xl font-black leading-[1.25] tracking-tight text-[#20A4E2] sm:text-4xl lg:text-[2.75rem]">
              Free AI resources
            </h1>
            <p className="text-base leading-[1.75] text-[#000000] sm:text-[18px]">
              Practical checklists and guides. Enter your email and download instantly.
            </p>
          </div>
        </div>
      </section>

      {/* 2. FOUR RESOURCE CARDS — Full-bleed Amber Yellow (#FFBF23) band, flat white cards */}
      <section
        aria-labelledby="included-resources-heading"
        className="relative overflow-hidden bg-[#FFBF23] pt-12 pb-16 sm:pt-14 sm:pb-20"
      >
        <SectionBackdrop variant="on-yellow" />
        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 max-w-4xl">
            <h2
              id="included-resources-heading"
              className="mb-2 text-2xl font-black leading-[1.25] tracking-tight text-[#000000] sm:text-3xl"
            >
              What&apos;s included
            </h2>
            <p className="text-base leading-[1.8] text-[#000000] sm:text-[17px]">
              Four concise PDFs you can use right away at work, in school, or with your team.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {FREE_RESOURCES.map((resource) =>
              unlocked ? (
                <article
                  key={resource.id}
                  className="flex h-full flex-col justify-between rounded-[24px] bg-[#FFFFFF] p-7 sm:p-8"
                >
                  <div>
                    <ResourceIcon kind={resource.icon} />
                    <h3 className="mt-5 mb-2 text-xl font-bold leading-[1.25] tracking-tight text-[#000000]">
                      {resource.title}
                    </h3>
                    <p className="text-base leading-[1.85] text-[#000000] sm:text-[17px]">
                      {resource.description}
                    </p>
                  </div>

                  <div className="mt-5 pt-2">
                    <a
                      href={resource.href}
                      download={resource.filename}
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#20A4E2] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[#FFFFFF] transition-colors duration-150 hover:bg-[#000000]"
                    >
                      <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>Download PDF</span>
                    </a>
                  </div>
                </article>
              ) : (
                <button
                  key={resource.id}
                  type="button"
                  onClick={handleScrollToSignup}
                  aria-label={`${resource.title} — enter your email below to download`}
                  className="group flex h-full w-full cursor-pointer flex-col justify-between rounded-[24px] bg-[#FFFFFF] p-7 text-left transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#000000] sm:p-8"
                >
                  <div>
                    <ResourceIcon kind={resource.icon} />
                    <h3 className="mt-5 mb-2 text-xl font-bold leading-[1.25] tracking-tight text-[#000000] transition-colors group-hover:text-[#20A4E2]">
                      {resource.title}
                    </h3>
                    <p className="text-base leading-[1.85] text-[#000000] sm:text-[17px]">
                      {resource.description}
                    </p>
                  </div>

                  <div className="mt-5 pt-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#20A4E2] underline-offset-4 transition-colors group-hover:text-[#000000] group-hover:underline decoration-[#20A4E2] decoration-2">
                      <span>PDF guide · Enter email below to download</span>
                      <ArrowDown
                        className="h-3.5 w-3.5 shrink-0 transition-transform duration-150 group-hover:translate-y-0.5"
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                </button>
              )
            )}
          </div>
        </div>
      </section>

      {/* 3. EMAIL GATE / UNLOCKED DOWNLOADS — Full-bleed White (#FFFFFF) band */}
      <section
        ref={gateSectionRef}
        id="download-resources"
        aria-labelledby="download-gate-heading"
        className="relative overflow-hidden bg-[#FFFFFF] pt-12 pb-16 sm:pt-14 sm:pb-20"
      >
        <SectionBackdrop variant="on-white-left" />
        <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-[24px] bg-[#EAF4FD]/50 p-6 sm:p-10">
            {unlocked ? (
              <div role="status" aria-live="polite">
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    className="mt-0.5 h-6 w-6 shrink-0 text-[#20A4E2]"
                    aria-hidden="true"
                  />
                  <div>
                    <h2
                      id="download-gate-heading"
                      className="mb-2 text-2xl font-black leading-[1.25] tracking-tight text-[#20A4E2] sm:text-3xl"
                    >
                      Your downloads are ready
                    </h2>
                    <p className="mb-6 text-base leading-[1.8] text-[#000000] sm:text-[17px]">
                      Thank you — choose any of the four PDF guides below to download immediately.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {FREE_RESOURCES.map((resource) => (
                    <a
                      key={resource.id}
                      href={resource.href}
                      download={resource.filename}
                      className="flex items-center justify-between gap-4 rounded-2xl bg-[#FFFFFF] px-5 py-4 transition-colors duration-150 hover:bg-[#FFBF23]"
                    >
                      <span className="text-base font-bold leading-[1.35] text-[#000000]">
                        {resource.title}
                      </span>
                      <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#20A4E2] text-[#FFFFFF]">
                        <Download className="h-4 w-4" aria-hidden="true" />
                      </span>
                    </a>
                  ))}
                </div>
              </div>
            ) : (
              <div>
                <h2
                  id="download-gate-heading"
                  className="mb-2 text-2xl font-black leading-[1.25] tracking-tight text-[#20A4E2] sm:text-3xl"
                >
                  Get instant access to all 4 PDFs
                </h2>
                <p className="mb-7 text-base leading-[1.8] text-[#000000] sm:text-[17px]">
                  Enter your email below to unlock direct download links for every guide on this
                  page.
                </p>

                <form noValidate onSubmit={handleSubmit} className="space-y-5">
                  <input
                    type="checkbox"
                    name="botcheck"
                    checked={botcheck}
                    onChange={(e) => setBotcheck(e.target.checked)}
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden="true"
                    className="hidden"
                  />

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="resources-name"
                        className="block text-xs font-bold uppercase tracking-wider text-[#000000]"
                      >
                        Name <span className="font-normal normal-case tracking-normal">(optional)</span>
                      </label>
                      <input
                        id="resources-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="mt-2 block min-h-[46px] w-full rounded-xl border border-transparent bg-[#FFFFFF] px-4 py-2.5 text-base text-[#000000] placeholder:text-[#000000]/50 transition-colors focus:border-[#20A4E2]"
                        placeholder="Your name"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="resources-email"
                        className="block text-xs font-bold uppercase tracking-wider text-[#000000]"
                      >
                        Email <span className="font-normal normal-case tracking-normal">(required)</span>
                      </label>
                      <input
                        ref={emailInputRef}
                        id="resources-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        required
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (emailError) setEmailError(null);
                        }}
                        aria-invalid={Boolean(emailError)}
                        aria-describedby={emailError ? 'resources-email-error' : undefined}
                        className="mt-2 block min-h-[46px] w-full rounded-xl border border-transparent bg-[#FFFFFF] px-4 py-2.5 text-base text-[#000000] placeholder:text-[#000000]/50 transition-colors focus:border-[#20A4E2]"
                        placeholder="you@example.com"
                      />
                      {emailError && (
                        <p
                          id="resources-email-error"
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

                  <div className="pt-1">
                    <label
                      htmlFor="resources-consent"
                      className="flex cursor-pointer items-start gap-3 text-base leading-[1.6] text-[#000000]"
                    >
                      <input
                        id="resources-consent"
                        name="consent"
                        type="checkbox"
                        checked={consent}
                        onChange={(e) => setConsent(e.target.checked)}
                        className="mt-1 h-5 w-5 shrink-0 cursor-pointer accent-[#20A4E2]"
                      />
                      <span>Email me practical AI tips via Kit. Unsubscribe anytime with one click.</span>
                    </label>
                  </div>

                  {submitError && (
                    <div
                      role="alert"
                      className="flex items-start gap-2 rounded-xl bg-[#FFBF23] p-4 text-sm font-bold text-[#000000]"
                    >
                      <AlertCircle
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#000000]"
                        aria-hidden="true"
                      />
                      <span>{submitError}</span>
                    </div>
                  )}

                  <div className="pt-1">
                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex min-h-[48px] w-full items-center justify-center rounded-full bg-[#20A4E2] px-7 py-3 text-sm font-bold uppercase tracking-wider text-[#FFFFFF] transition-colors duration-150 hover:bg-[#000000] disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
                    >
                      {submitting ? 'Unlocking...' : 'Unlock free downloads'}
                    </button>
                  </div>
                </form>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 4. WEEKLY NEWSLETTER — Separate signup block below the resource gate */}
      <section className="relative overflow-hidden bg-[#EAF4FD] pt-12 pb-16 sm:pt-14 sm:pb-20">
        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <NewsletterSignup
            variant="section"
            onNavigatePrivacy={onNavigateRoute ? () => onNavigateRoute('/privacy') : undefined}
          />
        </div>
      </section>
    </>
  );
}
