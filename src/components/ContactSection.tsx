import { useState, type FormEvent } from 'react';
import { ArrowUpRight, CheckCircle2, Mail, MapPin, AlertCircle } from 'lucide-react';
import { SITE_CONFIG, WEB3FORMS_ACCESS_KEY } from '../config/site';
import { SectionBackdrop } from './SectionBackdrop';

interface FormValues {
  name: string;
  email: string;
  company: string;
  workflowStep: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  workflowStep?: string;
}

const INITIAL_VALUES: FormValues = {
  name: '',
  email: '',
  company: '',
  workflowStep: '',
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ContactSection() {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [botcheck, setBotcheck] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const validate = (data: FormValues): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!data.name.trim()) {
      nextErrors.name = 'Please enter your name.';
    }
    if (!data.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!EMAIL_PATTERN.test(data.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!data.workflowStep.trim()) {
      nextErrors.workflowStep = 'Tell us briefly which step in your week you want to examine.';
    }
    return nextErrors;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submitting) {
      return;
    }

    setSubmitError(null);

    const validationErrors = validate(values);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setSubmitting(true);

    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 15000);

    try {
      const formData = new FormData();
      formData.append('access_key', WEB3FORMS_ACCESS_KEY);
      formData.append('subject', 'Mentra Inc website enquiry');
      formData.append('from_name', 'Mentra Inc website');
      formData.append('name', values.name.trim());
      formData.append('email', values.email.trim());
      formData.append('company', values.company.trim());
      formData.append('message', values.workflowStep.trim());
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

      setSubmitted(true);
      setValues(INITIAL_VALUES);
      setBotcheck(false);
    } catch (error) {
      if (error instanceof DOMException && error.name === 'AbortError') {
        setSubmitError(
          'Sending timed out after 15 seconds (Error: Request timeout). Please try again or reach out on'
        );
      } else {
        const apiMessage =
          error instanceof Error && error.message ? error.message : 'Network error';
        setSubmitError(
          `We couldn't send your message right now (Error: ${apiMessage}). Please try again or reach out on`
        );
      }
    } finally {
      window.clearTimeout(timeoutId);
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="relative overflow-hidden bg-[#FFFFFF] pt-12 pb-16 sm:pt-14 sm:pb-20">
      <SectionBackdrop variant="on-white-right" />
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left Column: Intro & Direct Details */}
          <div className="lg:col-span-6">
            <h2 className="mb-2 text-3xl font-black leading-[1.25] tracking-tight text-[#20A4E2] sm:text-4xl lg:text-[2.45rem]">
              Tell us which step AI should remove first
            </h2>
            <p className="mb-8 text-base leading-[1.8] text-[#000000] sm:text-[17px]">
              One workflow, one honest conversation. Success is a real step gone from your week.
              Failure is another subscription nobody uses. If AI is not the answer, we will say so.
            </p>

            <dl className="space-y-4 border-t border-[#20A4E2] pt-8 text-base leading-[1.85]">
              <div className="flex items-start gap-3">
                <dt className="sr-only">Email</dt>
                <Mail className="mt-1 h-5 w-5 shrink-0 text-[#20A4E2]" aria-hidden="true" />
                <dd className="flex flex-col gap-1 text-[#000000]">
                  <a
                    href={`mailto:${SITE_CONFIG.primaryContactEmail}`}
                    className="w-fit font-bold text-[#20A4E2] underline-offset-4 transition-colors hover:text-[#000000] hover:underline decoration-[#20A4E2]"
                  >
                    {SITE_CONFIG.primaryContactEmail}
                  </a>
                  <a
                    href={`mailto:${SITE_CONFIG.contactEmail}`}
                    className="w-fit font-bold text-[#20A4E2] underline-offset-4 transition-colors hover:text-[#000000] hover:underline decoration-[#20A4E2]"
                  >
                    {SITE_CONFIG.contactEmail}
                  </a>
                </dd>
              </div>

              <div className="flex items-start gap-3">
                <dt className="sr-only">Location</dt>
                <MapPin className="mt-1 h-5 w-5 shrink-0 text-[#20A4E2]" aria-hidden="true" />
                <dd className="text-[#000000]">{SITE_CONFIG.locationFull}</dd>
              </div>

              <div className="pt-2">
                <a
                  href={SITE_CONFIG.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-bold text-[#20A4E2] underline-offset-4 transition-colors hover:text-[#000000] hover:underline decoration-[#20A4E2] decoration-2"
                >
                  <span>Follow Mentra Inc on LinkedIn</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </a>
              </div>
            </dl>
          </div>

          {/* Right Column: Flat White Card with Thin Brand-Blue Outline & #EAF4FD Inputs */}
          <div className="lg:col-span-6">
            <div className="rounded-[24px] border border-[#20A4E2] bg-[#FFFFFF] p-6 sm:p-8">
              {submitted ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="rounded-2xl bg-[#FFBF23] p-6 sm:p-8"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="mt-0.5 h-6 w-6 shrink-0 text-[#000000]"
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="mb-4 text-xl font-bold leading-[1.25] text-[#000000]">
                        Message received — thank you
                      </h3>
                      <p className="mb-5 text-base leading-[1.85] text-[#000000]">
                        Thank you — your message has been sent. We will reply by email.
                      </p>
                      <button
                        type="button"
                        onClick={() => setSubmitted(false)}
                        className="mt-2 inline-flex min-h-[44px] items-center rounded-full bg-[#20A4E2] px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-[#FFFFFF] transition-colors hover:bg-[#000000]"
                      >
                        Send another message
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <form
                  noValidate
                  onSubmit={handleSubmit}
                  className="space-y-5"
                >
                  {/* Hidden Web3Forms botcheck honeypot field */}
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
                        htmlFor="contact-name"
                        className="block text-xs font-bold uppercase tracking-wider text-[#000000]"
                      >
                        Name <span className="font-normal normal-case tracking-normal">(required)</span>
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        required
                        value={values.name}
                        onChange={(e) => {
                          setValues((prev) => ({ ...prev, name: e.target.value }));
                          if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                        }}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'contact-name-error' : undefined}
                        className="mt-2 block min-h-[46px] w-full rounded-xl border border-transparent bg-[#EAF4FD] px-4 py-2.5 text-base text-[#000000] placeholder:text-[#000000]/50 transition-colors focus:border-[#20A4E2]"
                        placeholder="Your name"
                      />
                      {errors.name && (
                        <p
                          id="contact-name-error"
                          className="mt-1.5 flex items-center gap-1.5 text-sm font-bold text-[#000000]"
                        >
                          <AlertCircle className="h-4 w-4 shrink-0 text-[#20A4E2]" aria-hidden="true" />
                          <span>{errors.name}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-bold uppercase tracking-wider text-[#000000]"
                      >
                        Email <span className="font-normal normal-case tracking-normal">(required)</span>
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        required
                        value={values.email}
                        onChange={(e) => {
                          setValues((prev) => ({ ...prev, email: e.target.value }));
                          if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                        }}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'contact-email-error' : undefined}
                        className="mt-2 block min-h-[46px] w-full rounded-xl border border-transparent bg-[#EAF4FD] px-4 py-2.5 text-base text-[#000000] placeholder:text-[#000000]/50 transition-colors focus:border-[#20A4E2]"
                        placeholder="you@example.com"
                      />
                      {errors.email && (
                        <p
                          id="contact-email-error"
                          className="mt-1.5 flex items-center gap-1.5 text-sm font-bold text-[#000000]"
                        >
                          <AlertCircle className="h-4 w-4 shrink-0 text-[#20A4E2]" aria-hidden="true" />
                          <span>{errors.email}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-company"
                      className="block text-xs font-bold uppercase tracking-wider text-[#000000]"
                    >
                      Company or school <span className="font-normal normal-case tracking-normal">(optional)</span>
                    </label>
                    <input
                      id="contact-company"
                      name="company"
                      type="text"
                      autoComplete="organization"
                      value={values.company}
                      onChange={(e) =>
                        setValues((prev) => ({ ...prev, company: e.target.value }))
                      }
                      className="mt-2 block min-h-[46px] w-full rounded-xl border border-transparent bg-[#EAF4FD] px-4 py-2.5 text-base text-[#000000] placeholder:text-[#000000]/50 transition-colors focus:border-[#20A4E2]"
                      placeholder="Organization name"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-workflow"
                      className="block text-xs font-bold uppercase tracking-wider text-[#000000]"
                    >
                      Which step in your week should AI remove first?{' '}
                      <span className="font-normal normal-case tracking-normal">(required)</span>
                    </label>
                    <textarea
                      id="contact-workflow"
                      name="message"
                      rows={4}
                      required
                      value={values.workflowStep}
                      onChange={(e) => {
                        setValues((prev) => ({ ...prev, workflowStep: e.target.value }));
                        if (errors.workflowStep) {
                          setErrors((prev) => ({ ...prev, workflowStep: undefined }));
                        }
                      }}
                      aria-invalid={Boolean(errors.workflowStep)}
                      aria-describedby={errors.workflowStep ? 'contact-workflow-error' : undefined}
                      className="mt-2 block w-full rounded-xl border border-transparent bg-[#EAF4FD] px-4 py-3 text-base text-[#000000] placeholder:text-[#000000]/50 transition-colors focus:border-[#20A4E2]"
                      placeholder="Describe a recurring task, bottleneck, or question you are working through..."
                    />
                    {errors.workflowStep && (
                      <p
                        id="contact-workflow-error"
                        className="mt-1.5 flex items-center gap-1.5 text-sm font-bold text-[#000000]"
                      >
                        <AlertCircle className="h-4 w-4 shrink-0 text-[#20A4E2]" aria-hidden="true" />
                        <span>{errors.workflowStep}</span>
                      </p>
                    )}
                  </div>

                  {submitError && (
                    <div
                      role="alert"
                      className="flex items-start gap-2 rounded-xl border border-[#20A4E2] bg-[#FFBF23] p-3.5 text-sm font-bold text-[#000000]"
                    >
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#000000]" aria-hidden="true" />
                      <span>
                        {submitError}{' '}
                        <a
                          href={SITE_CONFIG.linkedinUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="underline decoration-[#000000] underline-offset-2 hover:text-[#20A4E2]"
                        >
                          LinkedIn
                        </a>
                        .
                      </span>
                    </div>
                  )}

                  <div className="pt-1">
                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex min-h-[48px] w-full items-center justify-center rounded-full bg-[#20A4E2] px-7 py-3 text-sm font-bold uppercase tracking-wider text-[#FFFFFF] transition-colors duration-150 hover:bg-[#000000] disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
                    >
                      {submitting ? 'Sending...' : 'Start the conversation'}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
