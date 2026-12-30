import { useEffect, useId, useRef, useState, type FormEvent } from 'react';
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  Mail,
  MapPin,
  ShieldAlert,
} from 'lucide-react';
import {
  PACKAGE_SELECT_OPTIONS,
  SITE_CONFIG,
  WEB3FORMS_ACCESS_KEY,
  type PackageOptionValue,
} from '../config/site';
import { SectionBackdrop } from './SectionBackdrop';
import { trackEvent } from '../lib/analytics';

const TARGET_CLIENTS = ['Claude', 'ChatGPT', 'Cursor'] as const;
type TargetClient = (typeof TARGET_CLIENTS)[number];

const AUTH_OPTIONS = ['OAuth', 'API keys', 'Both / Other'] as const;
const SANDBOX_OPTIONS = ['Yes, ready', 'Can provision', 'Not yet'] as const;

interface FormValues {
  name: string;
  email: string;
  company: string;
  packageInterest: PackageOptionValue;
  apiDocsUrl: string;
  authType: string;
  targetClients: TargetClient[];
  useCases: string;
  sandboxAvailability: string;
  timeline: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  useCases?: string;
}

function createInitialValues(initialPackage?: PackageOptionValue): FormValues {
  return {
    name: '',
    email: '',
    company: '',
    packageInterest: initialPackage ?? 'starter',
    apiDocsUrl: '',
    authType: 'OAuth',
    targetClients: ['Claude', 'ChatGPT', 'Cursor'],
    useCases: '',
    sandboxAvailability: 'Yes, ready',
    timeline: '',
  };
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface ContactSectionProps {
  id?: string;
  heading?: string;
  intro?: string;
  submitLabel?: string;
  subject?: string;
  initialPackage?: PackageOptionValue;
  initialPackageSeq?: number;
}

export function ContactSection({
  id = 'intake-form',
  heading = 'Start your MCP server intake',
  intro = 'Share your API docs URL, auth method, target AI clients, and top customer use cases. We reply in writing with a concrete tool scope, timeline, and fixed price before work starts — no meetings required.',
  submitLabel = 'Submit intake',
  subject = 'Mentra Inc — MCP server intake',
  initialPackage,
  initialPackageSeq = 0,
}: ContactSectionProps) {
  const idPrefix = useId();
  const nameId = `${idPrefix}-name`;
  const nameErrorId = `${idPrefix}-name-error`;
  const emailId = `${idPrefix}-email`;
  const emailErrorId = `${idPrefix}-email-error`;
  const companyId = `${idPrefix}-company`;
  const packageId = `${idPrefix}-package`;
  const apiDocsId = `${idPrefix}-api-docs`;
  const authTypeId = `${idPrefix}-auth-type`;
  const useCasesId = `${idPrefix}-use-cases`;
  const useCasesErrorId = `${idPrefix}-use-cases-error`;
  const sandboxId = `${idPrefix}-sandbox`;
  const timelineId = `${idPrefix}-timeline`;

  const [values, setValues] = useState<FormValues>(() => createInitialValues(initialPackage));
  const [botcheck, setBotcheck] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const intakeStarted = useRef(false);

  useEffect(() => {
    if (initialPackage) {
      setValues((prev) => ({ ...prev, packageInterest: initialPackage }));
      setSubmitted(false);
    }
  }, [initialPackage, initialPackageSeq]);

  const toggleClient = (client: TargetClient) => {
    setValues((prev) => {
      const exists = prev.targetClients.includes(client);
      return {
        ...prev,
        targetClients: exists
          ? prev.targetClients.filter((item) => item !== client)
          : [...prev.targetClients, client],
      };
    });
  };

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
    if (!data.useCases.trim()) {
      nextErrors.useCases =
        'Please describe the top 1–3 customer use cases or tools you want exposed.';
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
      const packageLabel =
        PACKAGE_SELECT_OPTIONS.find((opt) => opt.value === values.packageInterest)?.label ??
        values.packageInterest;

      const details: string[] = [
        `Package interest: ${packageLabel}`,
        `Auth type: ${values.authType}`,
        `Target AI clients: ${values.targetClients.length > 0 ? values.targetClients.join(', ') : 'Not specified'}`,
        `Sandbox / test account: ${values.sandboxAvailability}`,
      ];
      if (values.apiDocsUrl.trim()) {
        details.push(`API docs URL: ${values.apiDocsUrl.trim()}`);
      }
      if (values.timeline.trim()) {
        details.push(`Timeline: ${values.timeline.trim()}`);
      }
      details.push(`Top use cases / tools wanted:\n${values.useCases.trim()}`);

      const formData = new FormData();
      formData.append('access_key', WEB3FORMS_ACCESS_KEY);
      formData.append('subject', subject);
      formData.append('from_name', 'Mentra Inc website');
      formData.append('name', values.name.trim());
      formData.append('email', values.email.trim());
      formData.append('company', values.company.trim());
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
      trackEvent('intake_submit', {
        source: id,
        page: window.location.pathname,
        page_path: window.location.pathname,
      });
      setValues(createInitialValues(initialPackage));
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
          `We couldn't send your intake right now (Error: ${apiMessage}). Please try again or email`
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
          {/* Left Column: Intro, Security Notice & Direct Details */}
          <div className="lg:col-span-5">
            <p className="mb-2 text-xs font-bold uppercase tracking-wider text-[#0B1F3A]">
              Async intake · Fixed price in writing
            </p>
            <h2 className="mb-3 text-3xl font-black leading-[1.25] tracking-tight text-[#20A4E2] sm:text-4xl lg:text-[2.35rem]">
              {heading}
            </h2>
            <p className="mb-6 text-base leading-[1.8] text-[#000000] sm:text-[17px]">
              {intro}
            </p>

            {/* Explicit no-secrets warning */}
            <div
              role="note"
              aria-label="Credential security warning"
              className="mb-8 rounded-2xl border-2 border-[#FFBF23] bg-[#0B1F3A] p-5 text-[#FFFFFF]"
            >
              <div className="flex items-start gap-3">
                <ShieldAlert
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#FFBF23]"
                  aria-hidden="true"
                />
                <div className="text-sm leading-[1.65]">
                  <p className="mb-1 font-bold text-[#FFBF23]">
                    Never paste API keys, passwords, tokens, or secrets
                  </p>
                  <p className="text-[#EAF4FD]">
                    Share public or overview API docs URLs only. Least-privilege sandbox credentials
                    are exchanged securely only after written scope is agreed.
                  </p>
                </div>
              </div>
            </div>

            <dl className="space-y-4 border-t border-[#20A4E2] pt-7 text-base leading-[1.85]">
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
                <dd className="text-[#000000]">
                  {SITE_CONFIG.locationFull} · Async delivery worldwide
                </dd>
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

          {/* Right Column: MCP Intake Form */}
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
                        Intake received — thank you
                      </h3>
                      <p className="mb-5 text-base leading-[1.85] text-[#000000]">
                        We have your API and use-case notes. We will review them asynchronously and
                        reply by email with a written tool scope, timeline, and fixed price — or
                        let you know plainly if it is not the right fit.
                      </p>
                      <button
                        type="button"
                        onClick={() => setSubmitted(false)}
                        className="mt-2 inline-flex min-h-[44px] items-center rounded-full bg-[#20A4E2] px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-[#FFFFFF] transition-colors hover:bg-[#000000]"
                      >
                        Send another intake
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <form
                  noValidate
                  onChangeCapture={() => {
                    if (!intakeStarted.current) {
                      intakeStarted.current = true;
                      trackEvent('intake_start', {
                        source: id,
                        page: window.location.pathname,
                        page_path: window.location.pathname,
                      });
                    }
                  }}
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
                        placeholder="you@yourproduct.com"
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
                        htmlFor={companyId}
                        className="block text-xs font-bold uppercase tracking-wider text-[#000000]"
                      >
                        Company / product{' '}
                        <span className="font-normal normal-case tracking-normal">(optional)</span>
                      </label>
                      <input
                        id={companyId}
                        name="company"
                        type="text"
                        autoComplete="organization"
                        value={values.company}
                        onChange={(e) =>
                          setValues((prev) => ({ ...prev, company: e.target.value }))
                        }
                        className="mt-2 block min-h-[46px] w-full rounded-xl border border-transparent bg-[#EAF4FD] px-4 py-2.5 text-base text-[#000000] placeholder:text-[#000000]/50 transition-colors focus:border-[#20A4E2]"
                        placeholder="Your SaaS company or product"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor={packageId}
                        className="block text-xs font-bold uppercase tracking-wider text-[#000000]"
                      >
                        Package interest
                      </label>
                      <select
                        id={packageId}
                        name="package_interest"
                        value={values.packageInterest}
                        onChange={(e) =>
                          setValues((prev) => ({
                            ...prev,
                            packageInterest: e.target.value as PackageOptionValue,
                          }))
                        }
                        className="mt-2 block min-h-[46px] w-full rounded-xl border border-transparent bg-[#EAF4FD] px-4 py-2.5 text-base text-[#000000] transition-colors focus:border-[#20A4E2]"
                      >
                        {PACKAGE_SELECT_OPTIONS.map((opt) => (
                          <option key={opt.value} value={opt.value}>
                            {opt.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor={apiDocsId}
                        className="block text-xs font-bold uppercase tracking-wider text-[#000000]"
                      >
                        API docs URL{' '}
                        <span className="font-normal normal-case tracking-normal">(optional)</span>
                      </label>
                      <input
                        id={apiDocsId}
                        name="api_docs_url"
                        type="url"
                        value={values.apiDocsUrl}
                        onChange={(e) =>
                          setValues((prev) => ({ ...prev, apiDocsUrl: e.target.value }))
                        }
                        className="mt-2 block min-h-[46px] w-full rounded-xl border border-transparent bg-[#EAF4FD] px-4 py-2.5 text-base text-[#000000] placeholder:text-[#000000]/50 transition-colors focus:border-[#20A4E2]"
                        placeholder="https://docs.yourproduct.com/api"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor={authTypeId}
                        className="block text-xs font-bold uppercase tracking-wider text-[#000000]"
                      >
                        Auth type
                      </label>
                      <select
                        id={authTypeId}
                        name="auth_type"
                        value={values.authType}
                        onChange={(e) =>
                          setValues((prev) => ({ ...prev, authType: e.target.value }))
                        }
                        className="mt-2 block min-h-[46px] w-full rounded-xl border border-transparent bg-[#EAF4FD] px-4 py-2.5 text-base text-[#000000] transition-colors focus:border-[#20A4E2]"
                      >
                        {AUTH_OPTIONS.map((auth) => (
                          <option key={auth} value={auth}>
                            {auth}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Target AI clients checkboxes */}
                  <fieldset>
                    <legend className="block text-xs font-bold uppercase tracking-wider text-[#000000]">
                      Target AI clients
                    </legend>
                    <div className="mt-2.5 flex flex-wrap gap-3">
                      {TARGET_CLIENTS.map((client) => {
                        const checked = values.targetClients.includes(client);
                        const clientCheckboxId = `${idPrefix}-client-${client.toLowerCase()}`;
                        return (
                          <label
                            key={client}
                            htmlFor={clientCheckboxId}
                            className={`inline-flex min-h-[44px] cursor-pointer items-center gap-2.5 rounded-xl border px-4 py-2 text-sm font-bold transition-colors ${
                              checked
                                ? 'border-[#20A4E2] bg-[#EAF4FD] text-[#000000]'
                                : 'border-[#EAF4FD] bg-[#FFFFFF] text-[#000000]/80 hover:border-[#20A4E2]'
                            }`}
                          >
                            <input
                              id={clientCheckboxId}
                              type="checkbox"
                              name="target_clients"
                              value={client}
                              checked={checked}
                              onChange={() => toggleClient(client)}
                              className="h-4 w-4 cursor-pointer accent-[#20A4E2]"
                            />
                            <span>{client}</span>
                          </label>
                        );
                      })}
                    </div>
                  </fieldset>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor={sandboxId}
                        className="block text-xs font-bold uppercase tracking-wider text-[#000000]"
                      >
                        Sandbox / test account
                      </label>
                      <select
                        id={sandboxId}
                        name="sandbox_availability"
                        value={values.sandboxAvailability}
                        onChange={(e) =>
                          setValues((prev) => ({ ...prev, sandboxAvailability: e.target.value }))
                        }
                        className="mt-2 block min-h-[46px] w-full rounded-xl border border-transparent bg-[#EAF4FD] px-4 py-2.5 text-base text-[#000000] transition-colors focus:border-[#20A4E2]"
                      >
                        {SANDBOX_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor={timelineId}
                        className="block text-xs font-bold uppercase tracking-wider text-[#000000]"
                      >
                        Target timeline{' '}
                        <span className="font-normal normal-case tracking-normal">(optional)</span>
                      </label>
                      <input
                        id={timelineId}
                        name="timeline"
                        type="text"
                        value={values.timeline}
                        onChange={(e) =>
                          setValues((prev) => ({ ...prev, timeline: e.target.value }))
                        }
                        className="mt-2 block min-h-[46px] w-full rounded-xl border border-transparent bg-[#EAF4FD] px-4 py-2.5 text-base text-[#000000] placeholder:text-[#000000]/50 transition-colors focus:border-[#20A4E2]"
                        placeholder="e.g., This month, Q2, or exploring"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor={useCasesId}
                      className="block text-xs font-bold uppercase tracking-wider text-[#000000]"
                    >
                      Top 3 use cases / tools wanted{' '}
                      <span className="font-normal normal-case tracking-normal">(required)</span>
                    </label>
                    <textarea
                      id={useCasesId}
                      name="message"
                      rows={4}
                      required
                      value={values.useCases}
                      onChange={(e) => {
                        setValues((prev) => ({ ...prev, useCases: e.target.value }));
                        if (errors.useCases) {
                          setErrors((prev) => ({ ...prev, useCases: undefined }));
                        }
                      }}
                      aria-invalid={Boolean(errors.useCases)}
                      aria-describedby={errors.useCases ? useCasesErrorId : undefined}
                      className="mt-2 block w-full rounded-xl border border-transparent bg-[#EAF4FD] px-4 py-3 text-base text-[#000000] placeholder:text-[#000000]/50 transition-colors focus:border-[#20A4E2]"
                      placeholder="1) Look up account / project status&#10;2) Create or update a ticket with confirmation&#10;3) Export summary report (do not include API keys or secrets)"
                    />
                    {errors.useCases && (
                      <p
                        id={useCasesErrorId}
                        className="mt-1.5 flex items-center gap-1.5 text-sm font-bold text-[#000000]"
                      >
                        <AlertCircle className="h-4 w-4 shrink-0 text-[#20A4E2]" aria-hidden="true" />
                        <span>{errors.useCases}</span>
                      </p>
                    )}
                  </div>

                  <p className="text-xs font-bold leading-[1.6] text-[#0B1F3A]">
                    Reminder: do not include API keys, passwords, tokens, or secrets anywhere in
                    this form.
                  </p>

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
