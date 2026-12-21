import { useId, useState, type FormEvent } from 'react';
import { ArrowUpRight, CheckCircle2, Mail, MapPin, AlertCircle } from 'lucide-react';
import { SITE_CONFIG, WEB3FORMS_ACCESS_KEY } from '../config/site';
import { SectionBackdrop } from './SectionBackdrop';

interface FormValues {
  name: string;
  email: string;
  firmName: string;
  firmType: string;
  rfpVolume: string;
  upcomingDeadline: string;
  currentProcess: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  currentProcess?: string;
}

const INITIAL_VALUES: FormValues = {
  name: '',
  email: '',
  firmName: '',
  firmType: '',
  rfpVolume: '',
  upcomingDeadline: '',
  currentProcess: '',
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface ContactSectionProps {
  id?: string;
  heading?: string;
  intro?: string;
  submitLabel?: string;
  subject?: string;
}

export function ContactSection({
  id = 'contact',
  heading = 'See if the Private Bid Desk Pilot fits your firm',
  intro = 'Tell us about your firm, your upcoming government RFPs, and where senior hours go today. We will review your workflow plainly, agree on scope and fixed terms before starting, or tell you honestly if our pilot is not the right fit.',
  submitLabel = 'Request a qualification call',
  subject = 'Mentra Inc Private Bid Desk qualification enquiry',
}: ContactSectionProps) {
  const idPrefix = useId();
  const nameId = `${idPrefix}-name`;
  const nameErrorId = `${idPrefix}-name-error`;
  const emailId = `${idPrefix}-email`;
  const emailErrorId = `${idPrefix}-email-error`;
  const firmNameId = `${idPrefix}-firm-name`;
  const firmTypeId = `${idPrefix}-firm-type`;
  const rfpVolumeId = `${idPrefix}-rfp-volume`;
  const deadlineId = `${idPrefix}-deadline`;
  const processId = `${idPrefix}-process`;
  const processErrorId = `${idPrefix}-process-error`;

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
      nextErrors.email = 'Please enter your work email address.';
    } else if (!EMAIL_PATTERN.test(data.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!data.currentProcess.trim()) {
      nextErrors.currentProcess =
        'Tell us briefly about your current proposal process or upcoming RFP.';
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
      const details: string[] = [];
      if (values.firmType.trim()) details.push(`Firm type: ${values.firmType.trim()}`);
      if (values.rfpVolume.trim()) details.push(`RFP volume: ${values.rfpVolume.trim()}`);
      if (values.upcomingDeadline.trim()) {
        details.push(`Upcoming RFP / deadline: ${values.upcomingDeadline.trim()}`);
      }
      details.push(`Current proposal process: ${values.currentProcess.trim()}`);

      const formData = new FormData();
      formData.append('access_key', WEB3FORMS_ACCESS_KEY);
      formData.append('subject', subject);
      formData.append('from_name', 'Mentra Inc website');
      formData.append('name', values.name.trim());
      formData.append('email', values.email.trim());
      formData.append('company', values.firmName.trim());
      formData.append('message', details.join('\n'));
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
          'Sending timed out after 15 seconds (Error: Request timeout). Please try again or email'
        );
      } else {
        const apiMessage =
          error instanceof Error && error.message ? error.message : 'Network error';
        setSubmitError(
          `We couldn't send your message right now (Error: ${apiMessage}). Please try again or email`
        );
      }
    } finally {
      window.clearTimeout(timeoutId);
      setSubmitting(false);
    }
  };

  return (
    <section
      id={id}
      className="relative scroll-mt-24 overflow-hidden bg-[#FFFFFF] pt-12 pb-16 sm:pt-14 sm:pb-20"
    >
      <SectionBackdrop variant="on-white-right" />
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left Column: Intro & Direct Details */}
          <div className="lg:col-span-5">
            <h2 className="mb-3 text-3xl font-black leading-[1.25] tracking-tight text-[#20A4E2] sm:text-4xl lg:text-[2.35rem]">
              {heading}
            </h2>
            <p className="mb-8 text-base leading-[1.8] text-[#000000] sm:text-[17px]">
              {intro}
            </p>

            <dl className="space-y-4 border-t border-[#20A4E2] pt-8 text-base leading-[1.85]">
              <div className="flex items-start gap-3">
                <dt className="sr-only">Email</dt>
                <Mail className="mt-1 h-5 w-5 shrink-0 text-[#20A4E2]" aria-hidden="true" />
                <dd className="text-[#000000]">
                  <a
                    href={`mailto:${SITE_CONFIG.contactEmail}`}
                    className="font-bold text-[#20A4E2] underline-offset-4 transition-colors hover:text-[#000000] hover:underline decoration-[#20A4E2]"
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

          {/* Right Column: Qualification / Contact Form */}
          <div id="contact-form" className="scroll-mt-24 lg:col-span-7">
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
                      <h3 className="mb-3 text-xl font-bold leading-[1.25] text-[#000000]">
                        Qualification note received — thank you
                      </h3>
                      <p className="mb-5 text-base leading-[1.85] text-[#000000]">
                        Thank you — your details have been sent. We will review your firm&apos;s
                        bid workflow and reply by email.
                      </p>
                      <button
                        type="button"
                        onClick={() => setSubmitted(false)}
                        className="mt-2 inline-flex min-h-[44px] items-center rounded-full bg-[#20A4E2] px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-[#FFFFFF] transition-colors hover:bg-[#000000]"
                      >
                        Send another note
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <form noValidate onSubmit={handleSubmit} className="space-y-5">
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
                        htmlFor={nameId}
                        className="block text-xs font-bold uppercase tracking-wider text-[#000000]"
                      >
                        Name <span className="font-normal normal-case tracking-normal">(required)</span>
                      </label>
                      <input
                        id={nameId}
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
                        aria-describedby={errors.name ? nameErrorId : undefined}
                        className="mt-2 block min-h-[46px] w-full rounded-xl border border-transparent bg-[#EAF4FD] px-4 py-2.5 text-base text-[#000000] placeholder:text-[#000000]/50 transition-colors focus:border-[#20A4E2]"
                        placeholder="Your name"
                      />
                      {errors.name && (
                        <p
                          id={nameErrorId}
                          className="mt-1.5 flex items-center gap-1.5 text-sm font-bold text-[#000000]"
                        >
                          <AlertCircle className="h-4 w-4 shrink-0 text-[#20A4E2]" aria-hidden="true" />
                          <span>{errors.name}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor={emailId}
                        className="block text-xs font-bold uppercase tracking-wider text-[#000000]"
                      >
                        Work email <span className="font-normal normal-case tracking-normal">(required)</span>
                      </label>
                      <input
                        id={emailId}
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
                        aria-describedby={errors.email ? emailErrorId : undefined}
                        className="mt-2 block min-h-[46px] w-full rounded-xl border border-transparent bg-[#EAF4FD] px-4 py-2.5 text-base text-[#000000] placeholder:text-[#000000]/50 transition-colors focus:border-[#20A4E2]"
                        placeholder="you@yourfirm.ca"
                      />
                      {errors.email && (
                        <p
                          id={emailErrorId}
                          className="mt-1.5 flex items-center gap-1.5 text-sm font-bold text-[#000000]"
                        >
                          <AlertCircle className="h-4 w-4 shrink-0 text-[#20A4E2]" aria-hidden="true" />
                          <span>{errors.email}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor={firmNameId}
                        className="block text-xs font-bold uppercase tracking-wider text-[#000000]"
                      >
                        Firm name <span className="font-normal normal-case tracking-normal">(optional)</span>
                      </label>
                      <input
                        id={firmNameId}
                        name="company"
                        type="text"
                        autoComplete="organization"
                        value={values.firmName}
                        onChange={(e) =>
                          setValues((prev) => ({ ...prev, firmName: e.target.value }))
                        }
                        className="mt-2 block min-h-[46px] w-full rounded-xl border border-transparent bg-[#EAF4FD] px-4 py-2.5 text-base text-[#000000] placeholder:text-[#000000]/50 transition-colors focus:border-[#20A4E2]"
                        placeholder="Your firm"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor={firmTypeId}
                        className="block text-xs font-bold uppercase tracking-wider text-[#000000]"
                      >
                        Firm type <span className="font-normal normal-case tracking-normal">(optional)</span>
                      </label>
                      <input
                        id={firmTypeId}
                        name="firm_type"
                        type="text"
                        value={values.firmType}
                        onChange={(e) =>
                          setValues((prev) => ({ ...prev, firmType: e.target.value }))
                        }
                        className="mt-2 block min-h-[46px] w-full rounded-xl border border-transparent bg-[#EAF4FD] px-4 py-2.5 text-base text-[#000000] placeholder:text-[#000000]/50 transition-colors focus:border-[#20A4E2]"
                        placeholder="e.g., Consulting, IT, Engineering, Advisory"
                      />
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor={rfpVolumeId}
                        className="block text-xs font-bold uppercase tracking-wider text-[#000000]"
                      >
                        Government RFP volume{' '}
                        <span className="font-normal normal-case tracking-normal">(optional)</span>
                      </label>
                      <input
                        id={rfpVolumeId}
                        name="rfp_volume"
                        type="text"
                        value={values.rfpVolume}
                        onChange={(e) =>
                          setValues((prev) => ({ ...prev, rfpVolume: e.target.value }))
                        }
                        className="mt-2 block min-h-[46px] w-full rounded-xl border border-transparent bg-[#EAF4FD] px-4 py-2.5 text-base text-[#000000] placeholder:text-[#000000]/50 transition-colors focus:border-[#20A4E2]"
                        placeholder="e.g., 1–2 RFPs/month (federal, provincial, municipal)"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor={deadlineId}
                        className="block text-xs font-bold uppercase tracking-wider text-[#000000]"
                      >
                        Upcoming RFP deadline{' '}
                        <span className="font-normal normal-case tracking-normal">(optional)</span>
                      </label>
                      <input
                        id={deadlineId}
                        name="upcoming_deadline"
                        type="text"
                        value={values.upcomingDeadline}
                        onChange={(e) =>
                          setValues((prev) => ({ ...prev, upcomingDeadline: e.target.value }))
                        }
                        className="mt-2 block min-h-[46px] w-full rounded-xl border border-transparent bg-[#EAF4FD] px-4 py-2.5 text-base text-[#000000] placeholder:text-[#000000]/50 transition-colors focus:border-[#20A4E2]"
                        placeholder="e.g., Next 30–60 days or ongoing"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor={processId}
                      className="block text-xs font-bold uppercase tracking-wider text-[#000000]"
                    >
                      Current proposal process &amp; where senior hours go{' '}
                      <span className="font-normal normal-case tracking-normal">(required)</span>
                    </label>
                    <textarea
                      id={processId}
                      name="message"
                      rows={4}
                      required
                      value={values.currentProcess}
                      onChange={(e) => {
                        setValues((prev) => ({ ...prev, currentProcess: e.target.value }));
                        if (errors.currentProcess) {
                          setErrors((prev) => ({ ...prev, currentProcess: undefined }));
                        }
                      }}
                      aria-invalid={Boolean(errors.currentProcess)}
                      aria-describedby={errors.currentProcess ? processErrorId : undefined}
                      className="mt-2 block w-full rounded-xl border border-transparent bg-[#EAF4FD] px-4 py-3 text-base text-[#000000] placeholder:text-[#000000]/50 transition-colors focus:border-[#20A4E2]"
                      placeholder="Briefly describe how your team handles RFP intake, compliance matrices, past performance, and first drafts today..."
                    />
                    {errors.currentProcess && (
                      <p
                        id={processErrorId}
                        className="mt-1.5 flex items-center gap-1.5 text-sm font-bold text-[#000000]"
                      >
                        <AlertCircle className="h-4 w-4 shrink-0 text-[#20A4E2]" aria-hidden="true" />
                        <span>{errors.currentProcess}</span>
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
                      className="inline-flex min-h-[48px] w-full items-center justify-center rounded-full bg-[#20A4E2] px-7 py-3 text-sm font-bold uppercase tracking-wider text-[#FFFFFF] transition-colors duration-150 hover:bg-[#000000] disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
                    >
                      {submitting ? 'Sending...' : submitLabel}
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
