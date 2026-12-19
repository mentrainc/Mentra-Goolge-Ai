import { useId, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  Check,
  ClipboardCopy,
  RotateCcw,
  ShieldCheck,
} from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { DEMO_APPROVAL_NOTE, type DemoSlug } from '../data/demosContent';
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

export type DemoWidgetVariant = 'guided' | 'playground';

interface WidgetProps {
  variant?: DemoWidgetVariant;
}

function getWidgetClasses(variant: DemoWidgetVariant) {
  const isPlayground = variant === 'playground';
  return {
    isPlayground,
    wrapper: isPlayground
      ? 'rounded-[20px] bg-[#0B1F3A] p-5 text-[#FFFFFF] sm:p-7'
      : 'rounded-[20px] bg-[#EAF4FD]/60 p-5 text-[#000000] sm:p-7',
    introText: isPlayground ? 'text-[#EAF4FD]' : 'text-[#000000]',
    labelText: isPlayground ? 'text-[#FFBF23]' : 'text-[#000000]',
    helperText: isPlayground ? 'text-[#EAF4FD]' : 'text-[#000000]',
    fieldClass: isPlayground
      ? 'border border-[#20A4E2]/50 bg-[#FFFFFF] text-[#000000] placeholder:text-[#000000]/50 focus:border-[#FFBF23] focus-visible:outline-[#FFBF23]'
      : 'border border-[#20A4E2]/30 bg-[#FFFFFF] text-[#000000] placeholder:text-[#000000]/50 focus:border-[#20A4E2]',
    primaryBtn: isPlayground
      ? 'bg-[#FFBF23] text-[#000000] hover:bg-[#FFFFFF] focus-visible:outline-[#FFBF23]'
      : 'bg-[#20A4E2] text-[#FFFFFF] hover:bg-[#0B1F3A]',
    sampleBtn: isPlayground
      ? 'bg-[#20A4E2] text-[#FFFFFF] hover:bg-[#FFFFFF] hover:text-[#000000] focus-visible:outline-[#FFBF23]'
      : 'bg-[#FFBF23] text-[#000000] hover:bg-[#0B1F3A] hover:text-[#FFFFFF]',
    clearBtn: isPlayground
      ? 'border border-[#FFFFFF]/40 bg-transparent text-[#FFFFFF] hover:bg-[#FFFFFF] hover:text-[#000000] focus-visible:outline-[#FFBF23]'
      : 'border border-[#0B1F3A]/25 bg-[#FFFFFF] text-[#000000] hover:bg-[#EAF4FD]',
    outputPanel: isPlayground
      ? 'rounded-2xl border border-[#20A4E2]/40 bg-[#FFFFFF] text-[#000000]'
      : 'rounded-2xl bg-[#FFFFFF] text-[#000000]',
    subCard: 'bg-[#EAF4FD]',
  };
}

/* -------------------------------------------------------------------------- */
/* 1. Inbox-to-Action Agent Demo                                              */
/* -------------------------------------------------------------------------- */

export function InboxToActionDemo({ variant = 'guided' }: WidgetProps) {
  const idPrefix = useId();
  const styles = getWidgetClasses(variant);
  const [emailInput, setEmailInput] = useState(SAMPLE_EMAIL);
  const [emailResult, setEmailResult] = useState<InboxActionResult | null>(null);
  const [editableReply, setEditableReply] = useState('');
  const [emailEmptyNotice, setEmailEmptyNotice] = useState<string | null>(null);

  const handleRun = () => {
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

  const handleLoadSample = () => {
    setEmailInput(SAMPLE_EMAIL);
    setEmailEmptyNotice(null);
    const result = analyzeEmailDraft(SAMPLE_EMAIL);
    setEmailResult(result);
    setEditableReply(result.draftReply);
  };

  const handleClear = () => {
    setEmailInput('');
    setEmailResult(null);
    setEditableReply('');
    setEmailEmptyNotice(null);
  };

  return (
    <div className={styles.wrapper}>
      <p className={`mb-5 text-sm leading-[1.7] ${styles.introText}`}>
        <strong className="font-bold">Demo only — sample data:</strong> everything runs locally in
        your browser. Nothing you paste is stored or sent.
      </p>

      <div className="grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <label
            htmlFor={`${idPrefix}-email-input`}
            className={`block text-xs font-bold uppercase tracking-wider ${styles.labelText}`}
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
            className={`mt-2 block w-full rounded-xl px-4 py-3 text-sm leading-[1.7] transition-colors ${styles.fieldClass}`}
          />

          <div className="mt-4 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleRun}
              className={`inline-flex min-h-[44px] items-center justify-center gap-2 whitespace-nowrap rounded-full px-6 py-2.5 text-xs font-bold uppercase tracking-wider transition-colors duration-150 ${styles.primaryBtn}`}
            >
              <span>Try it</span>
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={handleLoadSample}
              className={`inline-flex min-h-[44px] items-center justify-center whitespace-nowrap rounded-full px-5 py-2.5 text-xs font-bold uppercase tracking-wider transition-colors duration-150 ${styles.sampleBtn}`}
            >
              Use sample email
            </button>

            <button
              type="button"
              onClick={handleClear}
              className={`inline-flex min-h-[44px] items-center justify-center gap-1.5 whitespace-nowrap rounded-full px-4 py-2.5 text-xs font-bold uppercase tracking-wider transition-colors duration-150 ${styles.clearBtn}`}
            >
              <RotateCcw className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Clear</span>
            </button>
          </div>
        </div>

        <div
          aria-live="polite"
          aria-label={
            styles.isPlayground ? 'Playground Inbox-to-Action output' : 'Inbox-to-Action output'
          }
          className={`flex flex-col justify-between p-5 sm:p-6 lg:col-span-7 ${styles.outputPanel}`}
        >
          {emailEmptyNotice ? (
            <div role="status" className="flex items-start gap-2.5 text-sm font-bold text-[#000000]">
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#20A4E2]" aria-hidden="true" />
              <p>{emailEmptyNotice}</p>
            </div>
          ) : emailResult ? (
            <div className="space-y-6">
              <div>
                <h3 className="mb-2 text-xs font-bold uppercase tracking-wider text-[#20A4E2]">
                  Summary
                </h3>
                <ul className="space-y-1.5 text-sm leading-[1.75] text-[#000000] sm:text-base">
                  {emailResult.summary.map((point, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#20A4E2]"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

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
                  className="block w-full rounded-xl border border-[#20A4E2]/30 bg-[#EAF4FD] px-4 py-3 text-sm leading-[1.7] text-[#000000] focus:border-[#20A4E2]"
                />
              </div>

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
              <p className="text-base font-bold text-[#000000]">Ready when you are</p>
              <p className="mt-1 text-sm leading-[1.7] text-[#000000]">
                Click <strong className="font-bold">Try it</strong> to extract a summary, editable
                draft reply, and task list from the sample email — or edit the text first.
              </p>
            </div>
          )}

          <p className="mt-6 flex items-start gap-2 border-t border-[#20A4E2]/25 pt-4 text-xs font-bold leading-[1.6] text-[#000000]">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#20A4E2]" aria-hidden="true" />
            <span>{DEMO_APPROVAL_NOTE}</span>
          </p>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 2. Document Q&A with Citations Demo                                        */
/* -------------------------------------------------------------------------- */

export function DocumentQaDemo({ variant = 'guided' }: WidgetProps) {
  const idPrefix = useId();
  const styles = getWidgetClasses(variant);
  const [qaQuestion, setQaQuestion] = useState<string>(SAMPLE_QA_QUESTIONS[0]);
  const [qaResult, setQaResult] = useState<PolicyQaResult | null>(null);
  const [qaEmptyNotice, setQaEmptyNotice] = useState<string | null>(null);

  const handleRun = (overrideQuestion?: string) => {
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

  const handleSelectPreset = (preset: string) => {
    setQaQuestion(preset);
    setQaEmptyNotice(null);
    setQaResult(answerPolicyQuestion(preset));
  };

  const handleClear = () => {
    setQaQuestion('');
    setQaResult(null);
    setQaEmptyNotice(null);
  };

  return (
    <div className={styles.wrapper}>
      <p className={`mb-6 text-sm leading-[1.7] ${styles.introText}`}>
        <strong className="font-bold">Demo only — sample data:</strong> answers come strictly from
        the fictional policy below, right in your browser. Nothing is stored or sent.
      </p>

      <div className="grid gap-8 lg:grid-cols-12">
        <div className="rounded-2xl bg-[#FFFFFF] p-5 text-[#000000] sm:p-6 lg:col-span-6">
          <h3 className="mb-4 text-base font-bold leading-[1.35] text-[#0B1F3A]">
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

        <div className="flex flex-col gap-5 lg:col-span-6">
          <div>
            <label
              htmlFor={`${idPrefix}-qa-input`}
              className={`block text-xs font-bold uppercase tracking-wider ${styles.labelText}`}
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
                  handleRun();
                }
              }}
              placeholder="Ask about remote hours, equipment allowance, travel meals, or expense deadlines..."
              className={`mt-2 block min-h-[46px] w-full rounded-xl px-4 py-2.5 text-base transition-colors ${styles.fieldClass}`}
            />

            <div className="mt-3">
              <p
                className={`mb-2 text-xs font-bold uppercase tracking-wider ${styles.labelText}`}
              >
                Preset sample questions
              </p>
              <div className="flex flex-col gap-2">
                {SAMPLE_QA_QUESTIONS.map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => handleSelectPreset(preset)}
                    className={`min-h-[40px] rounded-xl px-3.5 py-2 text-left text-sm font-normal leading-[1.5] transition-colors duration-150 ${
                      styles.isPlayground
                        ? 'border border-[#20A4E2]/40 bg-[#122B4D] text-[#FFFFFF] hover:bg-[#FFBF23] hover:text-[#000000] focus-visible:outline-[#FFBF23]'
                        : 'bg-[#FFFFFF] text-[#000000] hover:bg-[#FFBF23]'
                    }`}
                  >
                    {preset}
                  </button>
                ))}
              </div>
            </div>

            <p className={`mt-3 text-xs leading-[1.6] ${styles.helperText}`}>
              Tip: try asking about something outside this document (such as vacation days or
              parking) to see how it declines to guess.
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => handleRun()}
                className={`inline-flex min-h-[44px] items-center justify-center gap-2 whitespace-nowrap rounded-full px-6 py-2.5 text-xs font-bold uppercase tracking-wider transition-colors duration-150 ${styles.primaryBtn}`}
              >
                <span>Try it</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => handleSelectPreset(SAMPLE_QA_QUESTIONS[0])}
                className={`inline-flex min-h-[44px] items-center justify-center whitespace-nowrap rounded-full px-5 py-2.5 text-xs font-bold uppercase tracking-wider transition-colors duration-150 ${styles.sampleBtn}`}
              >
                Use sample
              </button>

              <button
                type="button"
                onClick={handleClear}
                className={`inline-flex min-h-[44px] items-center justify-center gap-1.5 whitespace-nowrap rounded-full px-4 py-2.5 text-xs font-bold uppercase tracking-wider transition-colors duration-150 ${styles.clearBtn}`}
              >
                <RotateCcw className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>Clear</span>
              </button>
            </div>
          </div>

          <div
            aria-live="polite"
            aria-label={
              styles.isPlayground
                ? 'Playground Document Q&A answer and citations'
                : 'Document Q&A answer and citations'
            }
            className={`flex flex-1 flex-col justify-between p-5 sm:p-6 ${styles.outputPanel}`}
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
                          className={`rounded-xl p-4 text-sm leading-[1.75] text-[#000000] ${styles.subCard}`}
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
                <p className="text-base font-bold text-[#000000]">Check a policy with citations</p>
                <p className="mt-1 text-sm leading-[1.7] text-[#000000]">
                  Click <strong className="font-bold">Try it</strong> or select any preset question
                  to see the cited answer and exact source wording.
                </p>
              </div>
            )}

            <p className="mt-6 flex items-start gap-2 border-t border-[#20A4E2]/25 pt-4 text-xs font-bold leading-[1.6] text-[#000000]">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#20A4E2]" aria-hidden="true" />
              <span>{DEMO_APPROVAL_NOTE}</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 3. Meeting-to-Actions Demo                                                 */
/* -------------------------------------------------------------------------- */

export function MeetingToActionsDemo({ variant = 'guided' }: WidgetProps) {
  const idPrefix = useId();
  const styles = getWidgetClasses(variant);
  const [transcriptInput, setTranscriptInput] = useState(SAMPLE_TRANSCRIPT);
  const [meetingResult, setMeetingResult] = useState<MeetingExtractionResult | null>(null);
  const [meetingEmptyNotice, setMeetingEmptyNotice] = useState<string | null>(null);

  const handleRun = () => {
    if (!transcriptInput.trim()) {
      setMeetingResult(null);
      setMeetingEmptyNotice(
        'Paste a short meeting transcript above or click "Use sample transcript" to pull out decisions, actions, and open questions.'
      );
      return;
    }
    setMeetingEmptyNotice(null);
    setMeetingResult(extractMeetingNotes(transcriptInput));
  };

  const handleLoadSample = () => {
    setTranscriptInput(SAMPLE_TRANSCRIPT);
    setMeetingEmptyNotice(null);
    setMeetingResult(extractMeetingNotes(SAMPLE_TRANSCRIPT));
  };

  const handleClear = () => {
    setTranscriptInput('');
    setMeetingResult(null);
    setMeetingEmptyNotice(null);
  };

  return (
    <div className={styles.wrapper}>
      <p className={`mb-5 text-sm leading-[1.7] ${styles.introText}`}>
        <strong className="font-bold">Demo only — sample data:</strong> everything runs locally in
        your browser. Nothing is recorded, stored, or sent.
      </p>

      <div className="grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <label
            htmlFor={`${idPrefix}-transcript-input`}
            className={`block text-xs font-bold uppercase tracking-wider ${styles.labelText}`}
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
            className={`mt-2 block w-full rounded-xl px-4 py-3 text-sm leading-[1.7] transition-colors ${styles.fieldClass}`}
          />

          <div className="mt-4 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleRun}
              className={`inline-flex min-h-[44px] items-center justify-center gap-2 whitespace-nowrap rounded-full px-6 py-2.5 text-xs font-bold uppercase tracking-wider transition-colors duration-150 ${styles.primaryBtn}`}
            >
              <span>Try it</span>
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={handleLoadSample}
              className={`inline-flex min-h-[44px] items-center justify-center whitespace-nowrap rounded-full px-5 py-2.5 text-xs font-bold uppercase tracking-wider transition-colors duration-150 ${styles.sampleBtn}`}
            >
              Use sample transcript
            </button>

            <button
              type="button"
              onClick={handleClear}
              className={`inline-flex min-h-[44px] items-center justify-center gap-1.5 whitespace-nowrap rounded-full px-4 py-2.5 text-xs font-bold uppercase tracking-wider transition-colors duration-150 ${styles.clearBtn}`}
            >
              <RotateCcw className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Clear</span>
            </button>
          </div>
        </div>

        <div
          aria-live="polite"
          aria-label={
            styles.isPlayground
              ? 'Playground Meeting-to-Actions extracted notes'
              : 'Meeting-to-Actions extracted notes'
          }
          className={`flex flex-col justify-between p-5 sm:p-6 lg:col-span-7 ${styles.outputPanel}`}
        >
          {meetingEmptyNotice ? (
            <div role="status" className="flex items-start gap-2.5 text-sm font-bold text-[#000000]">
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#20A4E2]" aria-hidden="true" />
              <p>{meetingEmptyNotice}</p>
            </div>
          ) : meetingResult ? (
            <div className="space-y-6">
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
                    No clear decisions detected in this transcript — check the notes to confirm.
                  </p>
                )}
              </div>

              <div>
                <h3 className="mb-2 text-xs font-bold uppercase tracking-wider text-[#20A4E2]">
                  Action items
                </h3>
                {meetingResult.actionItems.length > 0 ? (
                  <ul className="space-y-2.5">
                    {meetingResult.actionItems.map((item, idx) => (
                      <li
                        key={idx}
                        className={`rounded-xl px-4 py-3 text-sm leading-[1.65] text-[#000000] ${styles.subCard}`}
                      >
                        <p className="font-bold">{item.task}</p>
                        <p className="mt-1 text-xs text-[#000000]">
                          <span className="font-bold text-[#20A4E2]">Owner:</span> {item.owner}
                          <span className="mx-2" aria-hidden="true">
                            ·
                          </span>
                          <span className="font-bold text-[#20A4E2]">Due:</span> {item.dueDate}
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

              <div>
                <h3 className="mb-2 text-xs font-bold uppercase tracking-wider text-[#20A4E2]">
                  Open questions
                </h3>
                {meetingResult.openQuestions.length > 0 ? (
                  <ul className="space-y-1.5 text-sm leading-[1.75] text-[#000000] sm:text-base">
                    {meetingResult.openQuestions.map((question, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0B1F3A]"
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
                Pull out decisions and next steps
              </p>
              <p className="mt-1 text-sm leading-[1.7] text-[#000000]">
                Click <strong className="font-bold">Try it</strong> to view decisions, action items
                with owners and dates, and open questions from the sample transcript.
              </p>
            </div>
          )}

          <p className="mt-6 flex items-start gap-2 border-t border-[#20A4E2]/25 pt-4 text-xs font-bold leading-[1.6] text-[#000000]">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#20A4E2]" aria-hidden="true" />
            <span>{DEMO_APPROVAL_NOTE}</span>
          </p>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 4. Quote / Report Draft Assistant Demo                                     */
/* -------------------------------------------------------------------------- */

export function QuoteDraftDemo({ variant = 'guided' }: WidgetProps) {
  const idPrefix = useId();
  const styles = getWidgetClasses(variant);
  const [draftInput, setDraftInput] = useState<DraftInput>(SAMPLE_DRAFT_INPUT);
  const [draftResult, setDraftResult] = useState<StructuredDraftOutput | null>(null);
  const [draftEmptyNotice, setDraftEmptyNotice] = useState<string | null>(null);
  const [copiedDraft, setCopiedDraft] = useState(false);

  const handleRun = () => {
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

  const handleLoadSample = () => {
    setDraftInput(SAMPLE_DRAFT_INPUT);
    setDraftEmptyNotice(null);
    setCopiedDraft(false);
    setDraftResult(generateDocumentDraft(SAMPLE_DRAFT_INPUT));
  };

  const handleClear = () => {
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

  const handleCopy = async () => {
    if (!draftResult) return;
    try {
      await navigator.clipboard.writeText(draftResult.plainText);
      setCopiedDraft(true);
      window.setTimeout(() => setCopiedDraft(false), 2500);
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
  };

  const updateField = <K extends keyof DraftInput>(field: K, value: DraftInput[K]) => {
    setDraftInput((prev) => ({ ...prev, [field]: value }));
    if (draftEmptyNotice) setDraftEmptyNotice(null);
  };

  return (
    <div className={styles.wrapper}>
      <p className={`mb-5 text-sm leading-[1.7] ${styles.introText}`}>
        <strong className="font-bold">Demo only — sample data:</strong> drafts are built locally in
        your browser and never invent numbers you did not enter. Nothing is stored or sent.
      </p>

      <div className="grid gap-8 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-5">
          <div>
            <label
              htmlFor={`${idPrefix}-draft-client`}
              className={`block text-xs font-bold uppercase tracking-wider ${styles.labelText}`}
            >
              Client or project name
            </label>
            <input
              id={`${idPrefix}-draft-client`}
              type="text"
              value={draftInput.clientOrProject}
              onChange={(e) => updateField('clientOrProject', e.target.value)}
              placeholder="e.g. Rideau Engineering — Weekly Status Workflow"
              className={`mt-1.5 block min-h-[44px] w-full rounded-xl px-4 py-2.5 text-sm transition-colors ${styles.fieldClass}`}
            />
          </div>

          <fieldset>
            <legend
              className={`block text-xs font-bold uppercase tracking-wider ${styles.labelText}`}
            >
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
                    onClick={() => updateField('draftType', kind)}
                    className={`min-h-[44px] rounded-xl px-4 py-2 text-sm font-bold transition-colors duration-150 ${
                      active
                        ? styles.isPlayground
                          ? 'bg-[#FFBF23] text-[#000000] focus-visible:outline-[#FFBF23]'
                          : 'bg-[#20A4E2] text-[#FFFFFF]'
                        : styles.isPlayground
                          ? 'border border-[#20A4E2]/50 bg-[#122B4D] text-[#FFFFFF] hover:bg-[#20A4E2] focus-visible:outline-[#FFBF23]'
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
              className={`block text-xs font-bold uppercase tracking-wider ${styles.labelText}`}
            >
              Scope or key details (one item per line)
            </label>
            <textarea
              id={`${idPrefix}-draft-scope`}
              rows={5}
              value={draftInput.scopeDetails}
              onChange={(e) => updateField('scopeDetails', e.target.value)}
              placeholder="List the main deliverables or findings, one per line..."
              className={`mt-1.5 block w-full rounded-xl px-4 py-2.5 text-sm leading-[1.65] transition-colors ${styles.fieldClass}`}
            />
          </div>

          <div>
            <label
              htmlFor={`${idPrefix}-draft-timeline`}
              className={`block text-xs font-bold uppercase tracking-wider ${styles.labelText}`}
            >
              Timeline
            </label>
            <input
              id={`${idPrefix}-draft-timeline`}
              type="text"
              value={draftInput.timeline}
              onChange={(e) => updateField('timeline', e.target.value)}
              placeholder="e.g. 4 weeks"
              className={`mt-1.5 block min-h-[44px] w-full rounded-xl px-4 py-2.5 text-sm transition-colors ${styles.fieldClass}`}
            />
          </div>

          <div>
            <label
              htmlFor={`${idPrefix}-draft-price`}
              className={`block text-xs font-bold uppercase tracking-wider ${styles.labelText}`}
            >
              Price or budget{' '}
              <span className="font-normal normal-case tracking-normal">(optional)</span>
            </label>
            <input
              id={`${idPrefix}-draft-price`}
              type="text"
              value={draftInput.priceBudget}
              onChange={(e) => updateField('priceBudget', e.target.value)}
              placeholder="Leave blank to insert [Confirm price]"
              className={`mt-1.5 block min-h-[44px] w-full rounded-xl px-4 py-2.5 text-sm transition-colors ${styles.fieldClass}`}
            />
            <p className={`mt-1 text-xs leading-[1.55] ${styles.helperText}`}>
              Leave blank to insert a clear [Confirm price] placeholder — this demo never invents a
              price.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              onClick={handleRun}
              className={`inline-flex min-h-[44px] items-center justify-center gap-2 whitespace-nowrap rounded-full px-6 py-2.5 text-xs font-bold uppercase tracking-wider transition-colors duration-150 ${styles.primaryBtn}`}
            >
              <span>Try it</span>
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={handleLoadSample}
              className={`inline-flex min-h-[44px] items-center justify-center whitespace-nowrap rounded-full px-5 py-2.5 text-xs font-bold uppercase tracking-wider transition-colors duration-150 ${styles.sampleBtn}`}
            >
              Use sample
            </button>

            <button
              type="button"
              onClick={handleClear}
              className={`inline-flex min-h-[44px] items-center justify-center gap-1.5 whitespace-nowrap rounded-full px-4 py-2.5 text-xs font-bold uppercase tracking-wider transition-colors duration-150 ${styles.clearBtn}`}
            >
              <RotateCcw className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Clear</span>
            </button>
          </div>
        </div>

        <div
          aria-live="polite"
          aria-label={
            styles.isPlayground
              ? 'Playground generated quote or report draft'
              : 'Generated quote or report draft'
          }
          className={`flex flex-col justify-between p-5 sm:p-6 lg:col-span-7 ${styles.outputPanel}`}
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
                  onClick={handleCopy}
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
                <div className={`rounded-xl p-4 ${styles.subCard}`}>
                  <h4 className="mb-1 text-xs font-bold uppercase tracking-wider text-[#20A4E2]">
                    Timeline
                  </h4>
                  <p className="text-sm leading-[1.65]">{draftResult.timelineText}</p>
                </div>

                <div
                  className={`rounded-xl p-4 ${
                    draftResult.priceMissing ? 'bg-[#FFBF23]' : styles.subCard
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
              <p className="text-base font-bold text-[#000000]">Build a structured first draft</p>
              <p className="mt-1 text-sm leading-[1.7] text-[#000000]">
                Click <strong className="font-bold">Try it</strong> to assemble a Quote or Report
                draft from the fields on the left. Leave price blank to test the{' '}
                <strong className="font-bold">[Confirm price]</strong> guardrail.
              </p>
            </div>
          )}

          <p className="mt-6 flex items-start gap-2 border-t border-[#20A4E2]/25 pt-4 text-xs font-bold leading-[1.6] text-[#000000]">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#20A4E2]" aria-hidden="true" />
            <span>{DEMO_APPROVAL_NOTE}</span>
          </p>
        </div>
      </div>
    </div>
  );
}

export function DemoInteractiveWidget({
  slug,
  variant = 'guided',
}: {
  slug: DemoSlug;
  variant?: DemoWidgetVariant;
}) {
  switch (slug) {
    case 'inbox-to-action':
      return <InboxToActionDemo variant={variant} />;
    case 'document-qa':
      return <DocumentQaDemo variant={variant} />;
    case 'meeting-to-actions':
      return <MeetingToActionsDemo variant={variant} />;
    case 'quote-draft':
      return <QuoteDraftDemo variant={variant} />;
  }
}
