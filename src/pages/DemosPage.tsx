import { useId, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Check,
  ClipboardCopy,
  FileText,
  Info,
  ListChecks,
  Mail,
  RotateCcw,
  ShieldCheck,
} from 'lucide-react';
import { SITE_CONFIG, sitePath } from '../config/site';
import { SectionBackdrop } from '../components/SectionBackdrop';
import {
  analyzeEmailDraft,
  answerPolicyQuestion,
  extractMeetingNotes,
  generateDocumentDraft,
  SAMPLE_DRAFT_INPUT,
  SAMPLE_EMAIL,
  SAMPLE_POLICY_SECTIONS,
  SAMPLE_POLICY_TITLE,
  SAMPLE_QA_QUESTIONS,
  SAMPLE_TRANSCRIPT,
  type DraftInput,
  type DraftKind,
  type InboxActionResult,
  type MeetingExtractionResult,
  type PolicyQaResult,
  type StructuredDraftOutput,
} from '../utils/demoEngines';

interface DemosPageProps {
  onNavigatePilot: () => void;
  onNavigateFreeResources: () => void;
}

const DEMO_JUMP_LINKS = [
  { id: 'demo-inbox', number: '1', label: 'Inbox-to-Action' },
  { id: 'demo-doc-qa', number: '2', label: 'Document Q&A' },
  { id: 'demo-meeting', number: '3', label: 'Meeting-to-Actions' },
  { id: 'demo-draft', number: '4', label: 'Quote / Report Draft' },
] as const;

const FULL_DISCLAIMER =
  'Demo only — sample data. These demos run entirely in your browser: nothing you type is stored or sent anywhere. Outputs are drafts for human review and approval — nothing is sent, filed, or acted on automatically.';

const APPROVAL_NOTE = 'Review and approve before using — this demo sends nothing.';

export function DemosPage({
  onNavigatePilot,
  onNavigateFreeResources,
}: DemosPageProps) {
  const idPrefix = useId();

  // Demo 1: Inbox-to-Action Agent
  const [emailInput, setEmailInput] = useState(SAMPLE_EMAIL);
  const [emailResult, setEmailResult] = useState<InboxActionResult | null>(null);
  const [editableReply, setEditableReply] = useState('');
  const [emailEmptyNotice, setEmailEmptyNotice] = useState<string | null>(null);

  // Demo 2: Document Q&A with Citations
  const [qaQuestion, setQaQuestion] = useState<string>(SAMPLE_QA_QUESTIONS[0]);
  const [qaResult, setQaResult] = useState<PolicyQaResult | null>(null);
  const [qaEmptyNotice, setQaEmptyNotice] = useState<string | null>(null);

  // Demo 3: Meeting-to-Actions
  const [transcriptInput, setTranscriptInput] = useState(SAMPLE_TRANSCRIPT);
  const [meetingResult, setMeetingResult] = useState<MeetingExtractionResult | null>(null);
  const [meetingEmptyNotice, setMeetingEmptyNotice] = useState<string | null>(null);

  // Demo 4: Quote / Report Draft Assistant
  const [draftInput, setDraftInput] = useState<DraftInput>(SAMPLE_DRAFT_INPUT);
  const [draftResult, setDraftResult] = useState<StructuredDraftOutput | null>(null);
  const [draftEmptyNotice, setDraftEmptyNotice] = useState<string | null>(null);
  const [copiedDraft, setCopiedDraft] = useState(false);

  // Handlers — Demo 1
  const handleRunEmailDemo = () => {
    if (!emailInput.trim()) {
      setEmailResult(null);
      setEditableReply('');
      setEmailEmptyNotice(
        'Paste an email above or click "Use sample email" to see a summary, draft reply, and task checklist.'
      );
      return;
    }
    setEmailEmptyNotice(null);
    const result = analyzeEmailDraft(emailInput);
    setEmailResult(result);
    setEditableReply(result.draftReply);
  };

  const handleLoadSampleEmail = () => {
    setEmailInput(SAMPLE_EMAIL);
    setEmailEmptyNotice(null);
    const result = analyzeEmailDraft(SAMPLE_EMAIL);
    setEmailResult(result);
    setEditableReply(result.draftReply);
  };

  const handleClearEmail = () => {
    setEmailInput('');
    setEmailResult(null);
    setEditableReply('');
    setEmailEmptyNotice(null);
  };

  // Handlers — Demo 2
  const handleRunQaDemo = (overrideQuestion?: string) => {
    const q = (overrideQuestion ?? qaQuestion).trim();
    if (!q) {
      setQaResult(null);
      setQaEmptyNotice(
        'Type a question about the sample policy above or pick one of the three preset questions.'
      );
      return;
    }
    setQaEmptyNotice(null);
    setQaResult(answerPolicyQuestion(q));
  };

  const handleSelectPresetQuestion = (preset: string) => {
    setQaQuestion(preset);
    setQaEmptyNotice(null);
    setQaResult(answerPolicyQuestion(preset));
  };

  const handleClearQa = () => {
    setQaQuestion('');
    setQaResult(null);
    setQaEmptyNotice(null);
  };

  // Handlers — Demo 3
  const handleRunMeetingDemo = () => {
    if (!transcriptInput.trim()) {
      setMeetingResult(null);
      setMeetingEmptyNotice(
        'Paste a short meeting transcript above or click "Use sample transcript" to extract decisions, actions, and open questions.'
      );
      return;
    }
    setMeetingEmptyNotice(null);
    setMeetingResult(extractMeetingNotes(transcriptInput));
  };

  const handleLoadSampleTranscript = () => {
    setTranscriptInput(SAMPLE_TRANSCRIPT);
    setMeetingEmptyNotice(null);
    setMeetingResult(extractMeetingNotes(SAMPLE_TRANSCRIPT));
  };

  const handleClearMeeting = () => {
    setTranscriptInput('');
    setMeetingResult(null);
    setMeetingEmptyNotice(null);
  };

  // Handlers — Demo 4
  const handleRunDraftDemo = () => {
    if (!draftInput.clientOrProject.trim() && !draftInput.scopeDetails.trim()) {
      setDraftResult(null);
      setDraftEmptyNotice(
        'Enter at least a client or project name (or click "Use sample") to build a structured draft.'
      );
      return;
    }
    if (!draftInput.clientOrProject.trim()) {
      setDraftResult(null);
      setDraftEmptyNotice('Please enter a client or project name so the draft has a clear title.');
      return;
    }
    setDraftEmptyNotice(null);
    setCopiedDraft(false);
    setDraftResult(generateDocumentDraft(draftInput));
  };

  const handleLoadSampleDraft = () => {
    setDraftInput(SAMPLE_DRAFT_INPUT);
    setDraftEmptyNotice(null);
    setCopiedDraft(false);
    setDraftResult(generateDocumentDraft(SAMPLE_DRAFT_INPUT));
  };

  const handleClearDraft = () => {
    setDraftInput({
      clientOrProject: '',
      draftType: 'quote',
      scopeDetails: '',
      timeline: '',
      priceBudget: '',
    });
    setDraftResult(null);
    setDraftEmptyNotice(null);
    setCopiedDraft(false);
  };

  const handleCopyDraft = async () => {
    if (!draftResult) return;
    try {
      await navigator.clipboard.writeText(draftResult.plainText);
      setCopiedDraft(true);
      window.setTimeout(() => setCopiedDraft(false), 2500);
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
  };

  const updateDraftField = <K extends keyof DraftInput>(field: K, value: DraftInput[K]) => {
    setDraftInput((prev) => ({ ...prev, [field]: value }));
    if (draftEmptyNotice) setDraftEmptyNotice(null);
  };

  const scrollToDemo = (sectionId: string) => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'start' });
    }
  };

  return (
    <>
      {/* 1. HERO — Pure white (#FFFFFF) band */}
      <section className="relative overflow-hidden bg-[#FFFFFF] pt-10 pb-12 sm:pt-14 sm:pb-16">
        <SectionBackdrop variant="on-white-right" />
        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl">
            <h1 className="mb-3 text-3xl font-black leading-[1.25] tracking-tight text-[#20A4E2] sm:text-4xl lg:text-[2.75rem]">
              See practical AI at work — try four small demos
            </h1>

            <p className="mb-6 text-base font-normal leading-[1.85] text-[#000000] sm:text-[18px]">
              Good AI workflows do not replace your judgment — they remove one repetitive step from
              your week. Try four small browser-based examples below: sorting an inbox request,
              checking a policy with citations, turning meeting notes into clear actions, and
              building a first-draft quote or report.
            </p>

            {/* Prominent browser-only & human-review disclaimer */}
            <div
              role="note"
              aria-label="Demo privacy and human review notice"
              className="mb-8 rounded-2xl bg-[#FFBF23] px-5 py-4 sm:px-6 sm:py-5"
            >
              <div className="flex items-start gap-3">
                <Info
                  className="mt-1 h-5 w-5 shrink-0 text-[#000000]"
                  aria-hidden="true"
                />
                <p className="text-sm font-bold leading-[1.7] text-[#000000] sm:text-base">
                  {FULL_DISCLAIMER}
                </p>
              </div>
            </div>

            {/* Quick jump buttons to each demo */}
            <nav aria-label="Jump to a demo" className="flex flex-wrap items-center gap-2.5">
              {DEMO_JUMP_LINKS.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToDemo(item.id);
                  }}
                  className="group inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-full border border-[#20A4E2] bg-[#FFFFFF] px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#000000] transition-colors duration-150 hover:bg-[#20A4E2] hover:text-[#FFFFFF]"
                >
                  <span className="tabular-nums text-[#20A4E2] group-hover:text-[#FFFFFF]">
                    {item.number}.
                  </span>
                  <span>{item.label}</span>
                </a>
              ))}
            </nav>
          </div>
        </div>
      </section>

      {/* 2. DEMO 1: INBOX-TO-ACTION AGENT — Full-bleed Amber Yellow (#FFBF23) band */}
      <section
        id="demo-inbox"
        aria-labelledby="demo-inbox-heading"
        className="relative overflow-hidden bg-[#FFBF23] pt-12 pb-16 sm:pt-14 sm:pb-20"
      >
        <SectionBackdrop variant="on-yellow" />
        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mb-6 max-w-3xl">
            <p className="mb-2 text-xs font-bold uppercase tracking-wider text-[#000000]">
              Demo 1 of 4 · Demo / sample data · Runs in your browser only
            </p>
            <div className="flex items-center gap-3">
              <span
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#20A4E2] text-[#FFFFFF]"
                aria-hidden="true"
              >
                <Mail className="h-5 w-5" />
              </span>
              <h2
                id="demo-inbox-heading"
                className="text-2xl font-black leading-[1.25] tracking-tight text-[#000000] sm:text-3xl"
              >
                Inbox-to-Action Agent
              </h2>
            </div>
            <p className="mt-3 text-base leading-[1.85] text-[#000000] sm:text-[17px]">
              Turn an incoming client email into a short summary, a draft reply ready for your
              edits, and a clear task checklist — removing the blank-page step without ever sending
              automatically.
            </p>
          </div>

          <div className="rounded-[24px] bg-[#FFFFFF] p-6 sm:p-8">
            <p className="mb-5 text-sm leading-[1.7] text-[#000000]">
              <strong className="font-bold">Demo only — sample data:</strong> everything runs
              locally in your browser. Nothing you paste is stored or sent.
            </p>

            <div className="grid gap-8 lg:grid-cols-12">
              {/* Input Column */}
              <div className="lg:col-span-5">
                <label
                  htmlFor={`${idPrefix}-email-input`}
                  className="block text-xs font-bold uppercase tracking-wider text-[#000000]"
                >
                  Incoming email (editable)
                </label>
                <textarea
                  id={`${idPrefix}-email-input`}
                  rows={12}
                  value={emailInput}
                  onChange={(e) => {
                    setEmailInput(e.target.value);
                    if (emailEmptyNotice) setEmailEmptyNotice(null);
                  }}
                  placeholder="Paste a client or team email here, or click Use sample email..."
                  className="mt-2 block w-full rounded-xl border border-[#20A4E2]/30 bg-[#EAF4FD] px-4 py-3 text-sm leading-[1.7] text-[#000000] placeholder:text-[#000000]/50 transition-colors focus:border-[#20A4E2]"
                />

                <div className="mt-4 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={handleRunEmailDemo}
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#20A4E2] px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-[#FFFFFF] transition-colors duration-150 hover:bg-[#000000]"
                  >
                    <span>Try it</span>
                    <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    onClick={handleLoadSampleEmail}
                    className="inline-flex min-h-[44px] items-center justify-center whitespace-nowrap rounded-full bg-[#FFBF23] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[#000000] transition-colors duration-150 hover:bg-[#000000] hover:text-[#FFFFFF]"
                  >
                    Use sample email
                  </button>

                  <button
                    type="button"
                    onClick={handleClearEmail}
                    className="inline-flex min-h-[44px] items-center justify-center gap-1.5 whitespace-nowrap rounded-full border border-[#000000]/25 bg-[#FFFFFF] px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-[#000000] transition-colors duration-150 hover:bg-[#EAF4FD]"
                  >
                    <RotateCcw className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>Clear</span>
                  </button>
                </div>
              </div>

              {/* Output Column */}
              <div
                aria-live="polite"
                aria-label="Inbox-to-Action output"
                className="flex flex-col justify-between rounded-2xl bg-[#EAF4FD] p-5 sm:p-6 lg:col-span-7"
              >
                {emailEmptyNotice ? (
                  <div role="status" className="flex items-start gap-2.5 text-sm font-bold text-[#000000]">
                    <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#20A4E2]" aria-hidden="true" />
                    <p>{emailEmptyNotice}</p>
                  </div>
                ) : emailResult ? (
                  <div className="space-y-6">
                    {/* Summary */}
                    <div>
                      <h3 className="mb-2 text-xs font-bold uppercase tracking-wider text-[#20A4E2]">
                        Summary
                      </h3>
                      <ul className="space-y-1.5 text-sm leading-[1.75] text-[#000000] sm:text-base">
                        {emailResult.summary.map((point, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#20A4E2]" aria-hidden="true" />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Editable Draft Reply */}
                    <div>
                      <label
                        htmlFor={`${idPrefix}-email-draft-reply`}
                        className="mb-2 block text-xs font-bold uppercase tracking-wider text-[#20A4E2]"
                      >
                        Draft reply (editable — never sent automatically)
                      </label>
                      <textarea
                        id={`${idPrefix}-email-draft-reply`}
                        rows={8}
                        value={editableReply}
                        onChange={(e) => setEditableReply(e.target.value)}
                        className="block w-full rounded-xl border border-[#20A4E2]/30 bg-[#FFFFFF] px-4 py-3 text-sm leading-[1.7] text-[#000000] focus:border-[#20A4E2]"
                      />
                    </div>

                    {/* Extracted Tasks */}
                    <div>
                      <h3 className="mb-2 text-xs font-bold uppercase tracking-wider text-[#20A4E2]">
                        Tasks
                      </h3>
                      <ul className="space-y-2 text-sm leading-[1.7] text-[#000000] sm:text-base">
                        {emailResult.tasks.map((task, idx) => (
                          <li key={idx} className="flex items-start gap-2.5">
                            <span
                              className="mt-1 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#20A4E2] text-[#FFFFFF]"
                              aria-hidden="true"
                            >
                              <Check className="h-3 w-3" />
                            </span>
                            <span>
                              {task.text}
                              {task.timing && (
                                <span className="ml-1.5 font-bold text-[#20A4E2]">
                                  ({task.timing})
                                </span>
                              )}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ) : (
                  <div className="my-auto py-8 text-center">
                    <p className="text-base font-bold text-[#000000]">
                      Ready when you are
                    </p>
                    <p className="mt-1 text-sm leading-[1.7] text-[#000000]">
                      Click <strong className="font-bold">Try it</strong> to extract a summary,
                      editable draft reply, and task list from the sample email — or edit the text
                      first.
                    </p>
                  </div>
                )}

                <p className="mt-6 flex items-start gap-2 border-t border-[#20A4E2]/25 pt-4 text-xs font-bold leading-[1.6] text-[#000000]">
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#20A4E2]" aria-hidden="true" />
                  <span>{APPROVAL_NOTE}</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. DEMO 2: DOCUMENT Q&A WITH CITATIONS — Full-bleed White (#FFFFFF) band */}
      <section
        id="demo-doc-qa"
        aria-labelledby="demo-doc-qa-heading"
        className="relative overflow-hidden bg-[#FFFFFF] pt-12 pb-16 sm:pt-14 sm:pb-20"
      >
        <SectionBackdrop variant="on-white-left" />
        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mb-6 max-w-3xl">
            <p className="mb-2 text-xs font-bold uppercase tracking-wider text-[#20A4E2]">
              Demo 2 of 4 · Demo / sample data · Runs in your browser only
            </p>
            <div className="flex items-center gap-3">
              <span
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#20A4E2] text-[#FFFFFF]"
                aria-hidden="true"
              >
                <BookOpen className="h-5 w-5" />
              </span>
              <h2
                id="demo-doc-qa-heading"
                className="text-2xl font-black leading-[1.25] tracking-tight text-[#20A4E2] sm:text-3xl"
              >
                Document Q&amp;A with citations
              </h2>
            </div>
            <p className="mt-3 text-base leading-[1.85] text-[#000000] sm:text-[17px]">
              Get an answer pulled strictly from a known document, with section citations and the
              exact quoted wording to verify — and a plain &ldquo;not covered&rdquo; response
              instead of guessing when the document does not say.
            </p>
          </div>

          <div className="rounded-[24px] bg-[#EAF4FD]/60 p-6 sm:p-8">
            <p className="mb-6 text-sm leading-[1.7] text-[#000000]">
              <strong className="font-bold">Demo only — sample data:</strong> answers are matched
              in your browser against the fictional policy below only. Nothing is stored or sent.
            </p>

            <div className="grid gap-8 lg:grid-cols-12">
              {/* Sample Policy Document */}
              <div className="rounded-2xl bg-[#FFFFFF] p-5 sm:p-6 lg:col-span-6">
                <h3 className="mb-4 text-base font-bold leading-[1.35] text-[#000000]">
                  {SAMPLE_POLICY_TITLE}
                </h3>
                <ol className="space-y-4 text-sm leading-[1.75] text-[#000000]">
                  {SAMPLE_POLICY_SECTIONS.map((section) => (
                    <li
                      key={section.number}
                      className="border-b border-[#EAF4FD] pb-3.5 last:border-b-0 last:pb-0"
                    >
                      <p className="font-bold text-[#20A4E2]">
                        Section {section.number} — {section.title}
                      </p>
                      <p className="mt-1">{section.body}</p>
                    </li>
                  ))}
                </ol>
              </div>

              {/* Question + Output */}
              <div className="flex flex-col gap-5 lg:col-span-6">
                <div>
                  <label
                    htmlFor={`${idPrefix}-qa-input`}
                    className="block text-xs font-bold uppercase tracking-wider text-[#000000]"
                  >
                    Ask a question about this sample policy
                  </label>
                  <input
                    id={`${idPrefix}-qa-input`}
                    type="text"
                    value={qaQuestion}
                    onChange={(e) => {
                      setQaQuestion(e.target.value);
                      if (qaEmptyNotice) setQaEmptyNotice(null);
                    }}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        handleRunQaDemo();
                      }
                    }}
                    placeholder="Ask about remote hours, equipment allowance, travel meals, or expense deadlines..."
                    className="mt-2 block min-h-[46px] w-full rounded-xl border border-[#20A4E2]/30 bg-[#FFFFFF] px-4 py-2.5 text-base text-[#000000] placeholder:text-[#000000]/50 transition-colors focus:border-[#20A4E2]"
                  />

                  <div className="mt-3">
                    <p className="mb-2 text-xs font-bold uppercase tracking-wider text-[#000000]">
                      Preset sample questions
                    </p>
                    <div className="flex flex-col gap-2">
                      {SAMPLE_QA_QUESTIONS.map((preset) => (
                        <button
                          key={preset}
                          type="button"
                          onClick={() => handleSelectPresetQuestion(preset)}
                          className="min-h-[40px] rounded-xl bg-[#FFFFFF] px-3.5 py-2 text-left text-sm font-normal leading-[1.5] text-[#000000] transition-colors duration-150 hover:bg-[#FFBF23]"
                        >
                          {preset}
                        </button>
                      ))}
                    </div>
                  </div>

                  <p className="mt-3 text-xs leading-[1.6] text-[#000000]">
                    Tip: try asking about something outside this document (such as vacation days or
                    parking) to see how it declines to guess.
                  </p>

                  <div className="mt-4 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => handleRunQaDemo()}
                      className="inline-flex min-h-[44px] items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#20A4E2] px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-[#FFFFFF] transition-colors duration-150 hover:bg-[#000000]"
                    >
                      <span>Try it</span>
                      <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                    </button>

                    <button
                      type="button"
                      onClick={() => handleSelectPresetQuestion(SAMPLE_QA_QUESTIONS[0])}
                      className="inline-flex min-h-[44px] items-center justify-center whitespace-nowrap rounded-full bg-[#FFBF23] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[#000000] transition-colors duration-150 hover:bg-[#000000] hover:text-[#FFFFFF]"
                    >
                      Use sample
                    </button>

                    <button
                      type="button"
                      onClick={handleClearQa}
                      className="inline-flex min-h-[44px] items-center justify-center gap-1.5 whitespace-nowrap rounded-full border border-[#000000]/25 bg-[#FFFFFF] px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-[#000000] transition-colors duration-150 hover:bg-[#FFBF23]"
                    >
                      <RotateCcw className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>Clear</span>
                    </button>
                  </div>
                </div>

                <div
                  aria-live="polite"
                  aria-label="Document Q&A answer and citations"
                  className="flex flex-1 flex-col justify-between rounded-2xl bg-[#FFFFFF] p-5 sm:p-6"
                >
                  {qaEmptyNotice ? (
                    <div role="status" className="flex items-start gap-2.5 text-sm font-bold text-[#000000]">
                      <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#20A4E2]" aria-hidden="true" />
                      <p>{qaEmptyNotice}</p>
                    </div>
                  ) : qaResult ? (
                    <div className="space-y-5">
                      <div>
                        <h3 className="mb-2 text-xs font-bold uppercase tracking-wider text-[#20A4E2]">
                          {qaResult.found ? 'Answer from sample policy' : 'Not covered in document'}
                        </h3>
                        <p className="text-sm leading-[1.8] text-[#000000] sm:text-base">
                          {qaResult.answer}
                        </p>
                      </div>

                      {qaResult.citations.length > 0 && (
                        <div>
                          <h4 className="mb-2.5 text-xs font-bold uppercase tracking-wider text-[#20A4E2]">
                            Quoted source {qaResult.citations.length === 1 ? 'excerpt' : 'excerpts'}
                          </h4>
                          <div className="space-y-3">
                            {qaResult.citations.map((citation) => (
                              <blockquote
                                key={citation.sectionNumber}
                                className="rounded-xl bg-[#EAF4FD] p-4 text-sm leading-[1.75] text-[#000000]"
                              >
                                <p className="mb-1 text-xs font-bold uppercase tracking-wider text-[#20A4E2]">
                                  [Section {citation.sectionNumber}] {citation.sectionTitle}
                                </p>
                                <p>&ldquo;{citation.excerpt}&rdquo;</p>
                              </blockquote>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="my-auto py-6 text-center">
                      <p className="text-base font-bold text-[#000000]">
                        Check a policy with citations
                      </p>
                      <p className="mt-1 text-sm leading-[1.7] text-[#000000]">
                        Click <strong className="font-bold">Try it</strong> or select any preset
                        question to see the cited answer and exact source wording.
                      </p>
                    </div>
                  )}

                  <p className="mt-6 flex items-start gap-2 border-t border-[#EAF4FD] pt-4 text-xs font-bold leading-[1.6] text-[#000000]">
                    <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#20A4E2]" aria-hidden="true" />
                    <span>{APPROVAL_NOTE}</span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. DEMO 3: MEETING-TO-ACTIONS — Full-bleed Light Blue Tint (#EAF4FD) band */}
      <section
        id="demo-meeting"
        aria-labelledby="demo-meeting-heading"
        className="relative overflow-hidden bg-[#EAF4FD] pt-12 pb-16 sm:pt-14 sm:pb-20"
      >
        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mb-6 max-w-3xl">
            <p className="mb-2 text-xs font-bold uppercase tracking-wider text-[#20A4E2]">
              Demo 3 of 4 · Demo / sample data · Runs in your browser only
            </p>
            <div className="flex items-center gap-3">
              <span
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#20A4E2] text-[#FFFFFF]"
                aria-hidden="true"
              >
                <ListChecks className="h-5 w-5" />
              </span>
              <h2
                id="demo-meeting-heading"
                className="text-2xl font-black leading-[1.25] tracking-tight text-[#20A4E2] sm:text-3xl"
              >
                Meeting-to-Actions
              </h2>
            </div>
            <p className="mt-3 text-base leading-[1.85] text-[#000000] sm:text-[17px]">
              Turn a rough meeting transcript into decisions, owned action items with due dates, and
              open questions — so follow-ups do not slip through the cracks.
            </p>
          </div>

          <div className="rounded-[24px] bg-[#FFFFFF] p-6 sm:p-8">
            <p className="mb-5 text-sm leading-[1.7] text-[#000000]">
              <strong className="font-bold">Demo only — sample data:</strong> transcript parsing
              runs locally in your browser. Nothing is recorded, stored, or sent.
            </p>

            <div className="grid gap-8 lg:grid-cols-12">
              {/* Input Column */}
              <div className="lg:col-span-5">
                <label
                  htmlFor={`${idPrefix}-transcript-input`}
                  className="block text-xs font-bold uppercase tracking-wider text-[#000000]"
                >
                  Meeting transcript (editable)
                </label>
                <textarea
                  id={`${idPrefix}-transcript-input`}
                  rows={12}
                  value={transcriptInput}
                  onChange={(e) => {
                    setTranscriptInput(e.target.value);
                    if (meetingEmptyNotice) setMeetingEmptyNotice(null);
                  }}
                  placeholder="Paste speaker lines like 'Maya: I will send the draft by Friday.' or click Use sample transcript..."
                  className="mt-2 block w-full rounded-xl border border-[#20A4E2]/30 bg-[#EAF4FD] px-4 py-3 text-sm leading-[1.7] text-[#000000] placeholder:text-[#000000]/50 transition-colors focus:border-[#20A4E2]"
                />

                <div className="mt-4 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={handleRunMeetingDemo}
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#20A4E2] px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-[#FFFFFF] transition-colors duration-150 hover:bg-[#000000]"
                  >
                    <span>Try it</span>
                    <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    onClick={handleLoadSampleTranscript}
                    className="inline-flex min-h-[44px] items-center justify-center whitespace-nowrap rounded-full bg-[#FFBF23] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[#000000] transition-colors duration-150 hover:bg-[#000000] hover:text-[#FFFFFF]"
                  >
                    Use sample transcript
                  </button>

                  <button
                    type="button"
                    onClick={handleClearMeeting}
                    className="inline-flex min-h-[44px] items-center justify-center gap-1.5 whitespace-nowrap rounded-full border border-[#000000]/25 bg-[#FFFFFF] px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-[#000000] transition-colors duration-150 hover:bg-[#EAF4FD]"
                  >
                    <RotateCcw className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>Clear</span>
                  </button>
                </div>
              </div>

              {/* Output Column */}
              <div
                aria-live="polite"
                aria-label="Meeting-to-Actions extracted notes"
                className="flex flex-col justify-between rounded-2xl bg-[#EAF4FD] p-5 sm:p-6 lg:col-span-7"
              >
                {meetingEmptyNotice ? (
                  <div role="status" className="flex items-start gap-2.5 text-sm font-bold text-[#000000]">
                    <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#20A4E2]" aria-hidden="true" />
                    <p>{meetingEmptyNotice}</p>
                  </div>
                ) : meetingResult ? (
                  <div className="space-y-6">
                    {/* Decisions */}
                    <div>
                      <h3 className="mb-2 text-xs font-bold uppercase tracking-wider text-[#20A4E2]">
                        Decisions
                      </h3>
                      {meetingResult.decisions.length > 0 ? (
                        <ul className="space-y-2 text-sm leading-[1.75] text-[#000000] sm:text-base">
                          {meetingResult.decisions.map((decision, idx) => (
                            <li key={idx} className="flex items-start gap-2.5">
                              <span
                                className="mt-1 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#20A4E2] text-[#FFFFFF]"
                                aria-hidden="true"
                              >
                                <Check className="h-3 w-3" />
                              </span>
                              <span>{decision}</span>
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <p className="text-sm text-[#000000]">
                          No clear decisions detected in this transcript — check the notes to
                          confirm.
                        </p>
                      )}
                    </div>

                    {/* Action Items */}
                    <div>
                      <h3 className="mb-2 text-xs font-bold uppercase tracking-wider text-[#20A4E2]">
                        Action items
                      </h3>
                      {meetingResult.actionItems.length > 0 ? (
                        <ul className="space-y-2.5">
                          {meetingResult.actionItems.map((item, idx) => (
                            <li
                              key={idx}
                              className="rounded-xl bg-[#FFFFFF] px-4 py-3 text-sm leading-[1.65] text-[#000000]"
                            >
                              <p className="font-bold">{item.task}</p>
                              <p className="mt-1 text-xs text-[#000000]">
                                <span className="font-bold text-[#20A4E2]">Owner:</span>{' '}
                                {item.owner}
                                <span className="mx-2" aria-hidden="true">
                                  ·
                                </span>
                                <span className="font-bold text-[#20A4E2]">Due:</span>{' '}
                                {item.dueDate}
                              </p>
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <p className="text-sm text-[#000000]">
                          No owned action items detected — try lines with phrases like &ldquo;I will
                          send... by Friday.&rdquo;
                        </p>
                      )}
                    </div>

                    {/* Open Questions */}
                    <div>
                      <h3 className="mb-2 text-xs font-bold uppercase tracking-wider text-[#20A4E2]">
                        Open questions
                      </h3>
                      {meetingResult.openQuestions.length > 0 ? (
                        <ul className="space-y-1.5 text-sm leading-[1.75] text-[#000000] sm:text-base">
                          {meetingResult.openQuestions.map((question, idx) => (
                            <li key={idx} className="flex items-start gap-2">
                              <span
                                className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#000000]"
                                aria-hidden="true"
                              />
                              <span>{question}</span>
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <p className="text-sm text-[#000000]">
                          No open questions detected in this transcript.
                        </p>
                      )}
                    </div>
                  </div>
                ) : (
                  <div className="my-auto py-8 text-center">
                    <p className="text-base font-bold text-[#000000]">
                      Extract decisions and next steps
                    </p>
                    <p className="mt-1 text-sm leading-[1.7] text-[#000000]">
                      Click <strong className="font-bold">Try it</strong> to pull decisions,
                      action items (with owners and dates), and open questions from the sample
                      transcript.
                    </p>
                  </div>
                )}

                <p className="mt-6 flex items-start gap-2 border-t border-[#20A4E2]/25 pt-4 text-xs font-bold leading-[1.6] text-[#000000]">
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#20A4E2]" aria-hidden="true" />
                  <span>{APPROVAL_NOTE}</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. DEMO 4: QUOTE / REPORT DRAFT ASSISTANT — Full-bleed White (#FFFFFF) band */}
      <section
        id="demo-draft"
        aria-labelledby="demo-draft-heading"
        className="relative overflow-hidden bg-[#FFFFFF] pt-12 pb-16 sm:pt-14 sm:pb-20"
      >
        <SectionBackdrop variant="on-white-right" />
        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mb-6 max-w-3xl">
            <p className="mb-2 text-xs font-bold uppercase tracking-wider text-[#20A4E2]">
              Demo 4 of 4 · Demo / sample data · Runs in your browser only
            </p>
            <div className="flex items-center gap-3">
              <span
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#20A4E2] text-[#FFFFFF]"
                aria-hidden="true"
              >
                <FileText className="h-5 w-5" />
              </span>
              <h2
                id="demo-draft-heading"
                className="text-2xl font-black leading-[1.25] tracking-tight text-[#20A4E2] sm:text-3xl"
              >
                Quote / Report Draft Assistant
              </h2>
            </div>
            <p className="mt-3 text-base leading-[1.85] text-[#000000] sm:text-[17px]">
              Turn a short brief into a structured first draft for a client quote or stakeholder
              report — with explicit placeholders whenever a figure such as price is left blank.
            </p>
          </div>

          <div className="rounded-[24px] bg-[#EAF4FD]/60 p-6 sm:p-8">
            <p className="mb-5 text-sm leading-[1.7] text-[#000000]">
              <strong className="font-bold">Demo only — sample data:</strong> drafts are assembled
              locally in your browser and never invent numbers you did not enter. Nothing is stored
              or sent.
            </p>

            <div className="grid gap-8 lg:grid-cols-12">
              {/* Form Inputs */}
              <div className="space-y-4 lg:col-span-5">
                <div>
                  <label
                    htmlFor={`${idPrefix}-draft-client`}
                    className="block text-xs font-bold uppercase tracking-wider text-[#000000]"
                  >
                    Client or project name
                  </label>
                  <input
                    id={`${idPrefix}-draft-client`}
                    type="text"
                    value={draftInput.clientOrProject}
                    onChange={(e) => updateDraftField('clientOrProject', e.target.value)}
                    placeholder="e.g. Rideau Engineering — Weekly Status Workflow"
                    className="mt-1.5 block min-h-[44px] w-full rounded-xl border border-[#20A4E2]/30 bg-[#FFFFFF] px-4 py-2.5 text-sm text-[#000000] placeholder:text-[#000000]/50 focus:border-[#20A4E2]"
                  />
                </div>

                <fieldset>
                  <legend className="block text-xs font-bold uppercase tracking-wider text-[#000000]">
                    Draft type
                  </legend>
                  <div className="mt-1.5 grid grid-cols-2 gap-2.5">
                    {(['quote', 'report'] as readonly DraftKind[]).map((kind) => {
                      const active = draftInput.draftType === kind;
                      return (
                        <button
                          key={kind}
                          type="button"
                          aria-pressed={active}
                          onClick={() => updateDraftField('draftType', kind)}
                          className={`min-h-[44px] rounded-xl px-4 py-2 text-sm font-bold transition-colors duration-150 ${
                            active
                              ? 'bg-[#20A4E2] text-[#FFFFFF]'
                              : 'border border-[#20A4E2]/30 bg-[#FFFFFF] text-[#000000] hover:bg-[#FFBF23]'
                          }`}
                        >
                          {kind === 'quote' ? 'Quote' : 'Report'}
                        </button>
                      );
                    })}
                  </div>
                </fieldset>

                <div>
                  <label
                    htmlFor={`${idPrefix}-draft-scope`}
                    className="block text-xs font-bold uppercase tracking-wider text-[#000000]"
                  >
                    Scope or key details (one item per line)
                  </label>
                  <textarea
                    id={`${idPrefix}-draft-scope`}
                    rows={5}
                    value={draftInput.scopeDetails}
                    onChange={(e) => updateDraftField('scopeDetails', e.target.value)}
                    placeholder="List the main deliverables or findings, one per line..."
                    className="mt-1.5 block w-full rounded-xl border border-[#20A4E2]/30 bg-[#FFFFFF] px-4 py-2.5 text-sm leading-[1.65] text-[#000000] placeholder:text-[#000000]/50 focus:border-[#20A4E2]"
                  />
                </div>

                <div>
                  <label
                    htmlFor={`${idPrefix}-draft-timeline`}
                    className="block text-xs font-bold uppercase tracking-wider text-[#000000]"
                  >
                    Timeline
                  </label>
                  <input
                    id={`${idPrefix}-draft-timeline`}
                    type="text"
                    value={draftInput.timeline}
                    onChange={(e) => updateDraftField('timeline', e.target.value)}
                    placeholder="e.g. 4 weeks"
                    className="mt-1.5 block min-h-[44px] w-full rounded-xl border border-[#20A4E2]/30 bg-[#FFFFFF] px-4 py-2.5 text-sm text-[#000000] placeholder:text-[#000000]/50 focus:border-[#20A4E2]"
                  />
                </div>

                <div>
                  <label
                    htmlFor={`${idPrefix}-draft-price`}
                    className="block text-xs font-bold uppercase tracking-wider text-[#000000]"
                  >
                    Price or budget{' '}
                    <span className="font-normal normal-case tracking-normal">(optional)</span>
                  </label>
                  <input
                    id={`${idPrefix}-draft-price`}
                    type="text"
                    value={draftInput.priceBudget}
                    onChange={(e) => updateDraftField('priceBudget', e.target.value)}
                    placeholder="Leave blank to insert [Confirm price]"
                    className="mt-1.5 block min-h-[44px] w-full rounded-xl border border-[#20A4E2]/30 bg-[#FFFFFF] px-4 py-2.5 text-sm text-[#000000] placeholder:text-[#000000]/50 focus:border-[#20A4E2]"
                  />
                  <p className="mt-1 text-xs leading-[1.55] text-[#000000]">
                    Leave blank to insert a clear [Confirm price] placeholder — this demo never
                    invents a price.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <button
                    type="button"
                    onClick={handleRunDraftDemo}
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#20A4E2] px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-[#FFFFFF] transition-colors duration-150 hover:bg-[#000000]"
                  >
                    <span>Try it</span>
                    <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    onClick={handleLoadSampleDraft}
                    className="inline-flex min-h-[44px] items-center justify-center whitespace-nowrap rounded-full bg-[#FFBF23] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[#000000] transition-colors duration-150 hover:bg-[#000000] hover:text-[#FFFFFF]"
                  >
                    Use sample
                  </button>

                  <button
                    type="button"
                    onClick={handleClearDraft}
                    className="inline-flex min-h-[44px] items-center justify-center gap-1.5 whitespace-nowrap rounded-full border border-[#000000]/25 bg-[#FFFFFF] px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-[#000000] transition-colors duration-150 hover:bg-[#FFBF23]"
                  >
                    <RotateCcw className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>Clear</span>
                  </button>
                </div>
              </div>

              {/* Output Panel */}
              <div
                aria-live="polite"
                aria-label="Generated quote or report draft"
                className="flex flex-col justify-between rounded-2xl bg-[#FFFFFF] p-5 sm:p-6 lg:col-span-7"
              >
                {draftEmptyNotice ? (
                  <div role="status" className="flex items-start gap-2.5 text-sm font-bold text-[#000000]">
                    <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#20A4E2]" aria-hidden="true" />
                    <p>{draftEmptyNotice}</p>
                  </div>
                ) : draftResult ? (
                  <div className="space-y-5 text-sm leading-[1.75] text-[#000000] sm:text-base">
                    <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#EAF4FD] pb-4">
                      <div>
                        <p className="text-xs font-bold uppercase tracking-wider text-[#20A4E2]">
                          Structured draft for review
                        </p>
                        <h3 className="mt-1 text-xl font-bold leading-[1.3] text-[#000000]">
                          {draftResult.title}
                        </h3>
                      </div>

                      <button
                        type="button"
                        onClick={handleCopyDraft}
                        className="inline-flex min-h-[40px] items-center gap-1.5 whitespace-nowrap rounded-full bg-[#EAF4FD] px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#000000] transition-colors duration-150 hover:bg-[#FFBF23]"
                      >
                        <ClipboardCopy className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{copiedDraft ? 'Copied' : 'Copy draft'}</span>
                      </button>
                    </div>

                    <p>{draftResult.intro}</p>

                    <div>
                      <h4 className="mb-1.5 text-xs font-bold uppercase tracking-wider text-[#20A4E2]">
                        {draftResult.scopeHeading}
                      </h4>
                      <ul className="space-y-1.5">
                        {draftResult.scopeItems.map((item, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <span
                              className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#20A4E2]"
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div className="rounded-xl bg-[#EAF4FD] p-4">
                        <h4 className="mb-1 text-xs font-bold uppercase tracking-wider text-[#20A4E2]">
                          Timeline
                        </h4>
                        <p className="text-sm leading-[1.65]">{draftResult.timelineText}</p>
                      </div>

                      <div
                        className={`rounded-xl p-4 ${
                          draftResult.priceMissing ? 'bg-[#FFBF23]' : 'bg-[#EAF4FD]'
                        }`}
                      >
                        <h4
                          className={`mb-1 text-xs font-bold uppercase tracking-wider ${
                            draftResult.priceMissing ? 'text-[#000000]' : 'text-[#20A4E2]'
                          }`}
                        >
                          {draftResult.priceHeading}
                        </h4>
                        <p className="text-sm font-bold leading-[1.65] text-[#000000]">
                          {draftResult.priceText}
                        </p>
                      </div>
                    </div>

                    <div>
                      <h4 className="mb-1.5 text-xs font-bold uppercase tracking-wider text-[#20A4E2]">
                        Next steps
                      </h4>
                      <ol className="list-decimal space-y-1 pl-5 text-sm leading-[1.7] sm:text-base">
                        {draftResult.nextSteps.map((step, idx) => (
                          <li key={idx}>{step}</li>
                        ))}
                      </ol>
                    </div>

                    <div className="border-t border-[#EAF4FD] pt-4 text-sm leading-[1.65]">
                      {draftResult.signOffLines.map((line) => (
                        <p
                          key={line}
                          className={
                            line === SITE_CONFIG.contactEmail ? 'font-bold text-[#20A4E2]' : ''
                          }
                        >
                          {line}
                        </p>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="my-auto py-8 text-center">
                    <p className="text-base font-bold text-[#000000]">
                      Build a structured first draft
                    </p>
                    <p className="mt-1 text-sm leading-[1.7] text-[#000000]">
                      Click <strong className="font-bold">Try it</strong> to assemble a Quote or
                      Report draft from the fields on the left. Leave price blank to test the{' '}
                      <strong className="font-bold">[Confirm price]</strong> guardrail.
                    </p>
                  </div>
                )}

                <p className="mt-6 flex items-start gap-2 border-t border-[#EAF4FD] pt-4 text-xs font-bold leading-[1.6] text-[#000000]">
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#20A4E2]" aria-hidden="true" />
                  <span>{APPROVAL_NOTE}</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. BOTTOM CTA — Full-bleed Amber Yellow (#FFBF23) band */}
      <section
        aria-labelledby="demos-cta-heading"
        className="relative overflow-hidden bg-[#FFBF23] pt-12 pb-16 sm:pt-14 sm:pb-20"
      >
        <SectionBackdrop variant="on-yellow" />
        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h2
              id="demos-cta-heading"
              className="mb-2 text-3xl font-black leading-[1.25] tracking-tight text-[#000000] sm:text-4xl"
            >
              Ready to test this on one real workflow?
            </h2>
            <p className="mb-8 text-base font-normal leading-[1.85] text-[#000000] sm:text-[17px]">
              Start with our 4-week One-Workflow AI Pilot — built around your data rules, tested on
              real cases, and kept under human approval from day one.
            </p>

            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <a
                href={sitePath('/pilot')}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigatePilot();
                }}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#20A4E2] px-7 py-3 text-xs font-bold uppercase tracking-wider text-[#FFFFFF] transition-colors duration-150 hover:bg-[#000000]"
              >
                <span>Explore the One-Workflow AI Pilot</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>

              <a
                href={sitePath('/free-resources')}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigateFreeResources();
                }}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#FFFFFF] px-7 py-3 text-xs font-bold uppercase tracking-wider text-[#000000] transition-colors duration-150 hover:bg-[#000000] hover:text-[#FFFFFF]"
              >
                <span>See free resources</span>
                <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>
            </div>

            <p className="mt-6 text-base leading-[1.85] text-[#000000]">
              Have a specific workflow in mind? Email us directly at{' '}
              <a
                href={`mailto:${SITE_CONFIG.contactEmail}`}
                className="font-bold text-[#000000] underline decoration-2 underline-offset-4 transition-colors hover:text-[#20A4E2] hover:decoration-[#20A4E2]"
              >
                {SITE_CONFIG.contactEmail}
              </a>
              .
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
