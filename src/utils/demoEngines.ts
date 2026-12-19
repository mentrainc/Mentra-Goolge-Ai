/**
 * Deterministic, 100% browser-only logic for the Mentra Inc /demos page.
 * No network requests, no API keys, no external AI calls, and no persistent storage.
 */

/* -------------------------------------------------------------------------- */
/* Demo 1: Inbox-to-Action Agent                                              */
/* -------------------------------------------------------------------------- */

export const SAMPLE_EMAIL = `From: Claire Tremblay <claire@rideauengineering.example>
Subject: Quote request — weekly project status workflow
Date: Tuesday, 9:14 AM

Hi Mentra team,

Our operations leads currently spend about four hours every Friday pulling updates from emails and spreadsheets into a weekly client status report. We would like to explore a small AI workflow to draft those summaries for human review before anything goes out.

Could you send a rough scope and timeline by Thursday at 3:00 PM so I can review it with our managing partner? Also, are you available for a 25-minute call next Tuesday morning to walk through a sample report? Please let me know what sample files you would need ahead of the call.

Thanks,
Claire Tremblay
Operations Manager, Rideau Engineering`;

export interface InboxActionTask {
  text: string;
  timing?: string;
}

export interface InboxActionResult {
  summary: string[];
  draftReply: string;
  tasks: InboxActionTask[];
}

const TIMING_REGEX =
  /\b((?:by|before|on|until)\s+(?:next\s+)?(?:Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday|tomorrow|today|end of (?:the )?(?:day|week)|EOD|EOW|[A-Z][a-z]+\s+\d{1,2}(?:st|nd|rd|th)?)(?:\s+(?:at\s+\d{1,2}(?::\d{2})?\s*(?:AM|PM|am|pm)?|morning|afternoon|evening))?|next\s+(?:Monday|Tuesday|Wednesday|Thursday|Friday|week)(?:\s+(?:morning|afternoon))?)/i;

const REQUEST_PATTERNS: readonly RegExp[] = [
  /\b(could you|can you|would you|please|let me know|are you available)\b/i,
  /\b(send|share|confirm|schedule|book|prepare|attach|provide|follow up|get back)\b/i,
  /\b(need you to|needs? to be|deadline|due by|by (?:Monday|Tuesday|Wednesday|Thursday|Friday|tomorrow|today|EOD|EOW))\b/i,
];

function splitSentences(text: string): string[] {
  return text
    .replace(/\r\n/g, '\n')
    .split(/(?<=[.!?])\s+|\n+/)
    .map((s) => s.trim())
    .filter((s) => s.length > 0);
}

function cleanEmailSignature(lines: string[]): { bodyLines: string[]; signoffName: string | null } {
  const signoffIndex = lines.findIndex((line) =>
    /^(thanks|thank you|best|regards|cheers|sincerely|warm regards|kind regards)[,!]?$/i.test(
      line.trim()
    )
  );
  if (signoffIndex === -1) {
    return { bodyLines: lines, signoffName: null };
  }
  const afterSignoff = lines.slice(signoffIndex + 1).filter((l) => l.trim().length > 0);
  const candidate = afterSignoff[0]?.trim() ?? null;
  const signoffName =
    candidate && candidate.length <= 60 && !candidate.includes('@') ? candidate : null;
  return { bodyLines: lines.slice(0, signoffIndex), signoffName };
}

export function analyzeEmailDraft(rawEmail: string): InboxActionResult {
  const normalized = rawEmail.replace(/\r\n/g, '\n').trim();
  const allLines = normalized.split('\n');

  let senderName: string | null = null;
  let subject: string | null = null;
  const nonHeaderLines: string[] = [];

  for (const line of allLines) {
    const trimmed = line.trim();
    if (!trimmed) {
      nonHeaderLines.push('');
      continue;
    }
    const fromMatch = trimmed.match(/^From:\s*(.+)$/i);
    if (fromMatch) {
      const cleaned = fromMatch[1].replace(/<[^>]+>/g, '').replace(/["']/g, '').trim();
      if (cleaned) senderName = cleaned;
      continue;
    }
    const subjectMatch = trimmed.match(/^Subject:\s*(.+)$/i);
    if (subjectMatch) {
      subject = subjectMatch[1].trim();
      continue;
    }
    if (/^(Date|To|Cc|Sent):/i.test(trimmed)) {
      continue;
    }
    nonHeaderLines.push(trimmed);
  }

  const { bodyLines, signoffName } = cleanEmailSignature(nonHeaderLines);
  if (!senderName && signoffName) {
    senderName = signoffName;
  }

  // Filter out greeting lines like "Hi Mentra team,"
  const contentLines = bodyLines.filter(
    (line) =>
      line.trim().length > 0 &&
      !/^(hi|hello|hey|dear|good morning|good afternoon)\b/i.test(line.trim())
  );
  const bodyText = contentLines.join(' ');
  const sentences = splitSentences(bodyText);

  const detectedTimings: string[] = [];
  for (const sentence of sentences) {
    const match = sentence.match(TIMING_REGEX);
    if (match && !detectedTimings.includes(match[1])) {
      detectedTimings.push(match[1]);
    }
  }

  // Build Summary
  const summary: string[] = [];
  if (senderName || subject) {
    const parts: string[] = [];
    if (senderName) parts.push(`From ${senderName}`);
    if (subject) parts.push(`regarding "${subject}"`);
    summary.push(`${parts.join(' ')}.`);
  }

  if (sentences.length > 0) {
    summary.push(sentences[0]);
  }

  const requestSentence = sentences.slice(1).find(
    (s) => s.endsWith('?') || REQUEST_PATTERNS.some((pattern) => pattern.test(s))
  );
  if (requestSentence && !summary.includes(requestSentence)) {
    summary.push(requestSentence);
  }

  if (detectedTimings.length > 0) {
    summary.push(`Key timing mentioned: ${detectedTimings.join('; ')}.`);
  }

  // Extract Tasks
  const tasks: InboxActionTask[] = [];
  const seenTasks = new Set<string>();

  for (const sentence of sentences) {
    const isAction =
      sentence.endsWith('?') || REQUEST_PATTERNS.some((pattern) => pattern.test(sentence));
    if (!isAction) continue;

    const timingMatch = sentence.match(TIMING_REGEX);
    let taskText = sentence
      .replace(/^(also,?\s*)/i, '')
      .replace(/^(could you|can you|would you|please)\s+/i, '')
      .replace(/\?$/, '')
      .trim();

    if (/^are you available for\s+/i.test(taskText)) {
      taskText = `Confirm availability for ${taskText.replace(/^are you available for\s+/i, '')}`;
    } else if (/^let me know\s+/i.test(taskText)) {
      taskText = `Reply with details on ${taskText.replace(/^let me know\s+/i, '')}`;
    } else {
      taskText = taskText.charAt(0).toUpperCase() + taskText.slice(1);
    }

    const dedupeKey = taskText.toLowerCase();
    if (!seenTasks.has(dedupeKey) && taskText.length > 6) {
      seenTasks.add(dedupeKey);
      tasks.push({
        text: taskText.endsWith('.') ? taskText : `${taskText}.`,
        timing: timingMatch ? timingMatch[1] : undefined,
      });
    }
  }

  if (tasks.length === 0) {
    tasks.push({
      text: 'Review the incoming message and confirm whether a follow-up action or reply is needed.',
    });
  }

  tasks.push({
    text: 'Human approval check: review and edit the draft reply below before sending.',
  });

  // Build Draft Reply
  const firstName = senderName ? senderName.split(/\s+/)[0] : null;
  const greeting = firstName ? `Hi ${firstName},` : 'Hello,';
  const topicPhrase = subject
    ? `your note about "${subject}"`
    : 'your message and the workflow details you shared';

  const mentionsQuoteOrScope = /\b(quote|scope|proposal|estimate|timeline|budget)\b/i.test(bodyText);
  const mentionsCall = /\b(call|meeting|chat|walk through|available|slot)\b/i.test(bodyText);
  const mentionsFiles = /\b(sample|file|document|report|example)\b/i.test(bodyText);

  const replyParagraphs: string[] = [
    greeting,
    `Thank you for reaching out — I received ${topicPhrase}.`,
  ];

  const responseParts: string[] = [];
  if (mentionsQuoteOrScope) {
    responseParts.push(
      detectedTimings[0]
        ? `I will put together an outline of the proposed scope and timeline and share it ${detectedTimings[0]} for your review.`
        : 'I will put together a short outline of the proposed scope and timeline and send it over for your review.'
    );
  }
  if (mentionsCall) {
    responseParts.push(
      detectedTimings[1]
        ? `For the walkthrough call (${detectedTimings[1]}), please let me know two times that work best on your end and I will confirm one.`
        : 'I would be glad to schedule a short call to walk through the workflow — please share a couple of times that suit your calendar.'
    );
  }
  if (mentionsFiles) {
    responseParts.push(
      'Ahead of our discussion, one or two anonymized sample inputs and an example of the finished output would be ideal (no sensitive client data needed).'
    );
  }
  if (responseParts.length === 0) {
    responseParts.push(
      'I have noted the key points from your message and will follow up with concrete next steps once I confirm the details on our side.'
    );
  }

  replyParagraphs.push(responseParts.join(' '));
  replyParagraphs.push(
    'Please let me know if there is anything else you would like us to include.\n\nBest regards,\n[Your name]\nMentra Inc\nhello@mentrainc.ca'
  );

  return {
    summary,
    draftReply: replyParagraphs.join('\n\n'),
    tasks,
  };
}

/* -------------------------------------------------------------------------- */
/* Demo 2: Document Q&A with Citations                                        */
/* -------------------------------------------------------------------------- */

export interface PolicySection {
  number: number;
  title: string;
  body: string;
  primaryKeywords: string[];
  supportKeywords: string[];
}

export const SAMPLE_POLICY_TITLE = 'Sample Remote Work & Expenses Policy (Fictional Example)';

export const SAMPLE_POLICY_SECTIONS: readonly PolicySection[] = [
  {
    number: 1,
    title: 'Remote Work Eligibility & Core Hours',
    body: 'Full-time staff who have completed their 60-day onboarding period may work remotely up to three days per week with manager approval. All team members must be reachable during core collaboration hours of 10:00 AM to 3:00 PM Eastern Time, Monday to Friday.',
    primaryKeywords: [
      'remote',
      'remotely',
      'wfh',
      'hybrid',
      'onboarding',
      '60-day',
      '60',
      'core',
      'hours',
      'reachable',
      '10:00',
      '3:00',
      'eastern',
      'collaboration',
    ],
    supportKeywords: ['home', 'three', 'schedule', 'eligibility', 'eligible', 'manager'],
  },
  {
    number: 2,
    title: 'Home Office Equipment Allowance',
    body: 'Eligible employees may claim up to $400 CAD per calendar year for ergonomic desk equipment, monitors, headsets, or lighting. Pre-approval from a manager is required for any single item over $150 CAD. Standard laptops are provided directly by IT and are not purchased under this allowance.',
    primaryKeywords: [
      'equipment',
      'desk',
      'ergonomic',
      'chair',
      'monitor',
      'headset',
      'lighting',
      '400',
      '$400',
      '150',
      '$150',
      'pre-approval',
      'preapproval',
      'laptop',
      'hardware',
      'office',
    ],
    supportKeywords: ['home', 'allowance', 'it', 'manager', 'approval'],
  },
  {
    number: 3,
    title: 'Travel & Meal Reimbursements',
    body: 'Pre-approved business travel is reimbursed at actual cost with itemized receipts. Daily meal reimbursement is capped at $65 CAD per travel day (excluding alcohol). Personal vehicle mileage for client visits is reimbursed at $0.68 CAD per kilometre.',
    primaryKeywords: [
      'travel',
      'meal',
      'food',
      'dinner',
      'lunch',
      'breakfast',
      '65',
      '$65',
      'alcohol',
      'mileage',
      'vehicle',
      'car',
      'drive',
      'driving',
      'kilometre',
      'kilometer',
      'km',
      '0.68',
      '$0.68',
    ],
    supportKeywords: ['cap', 'client', 'visit', 'reimburse', 'reimbursement', 'receipt'],
  },
  {
    number: 4,
    title: 'Submitting Expense Claims & Approval',
    body: 'Submit expense claims with itemized receipts within 15 business days of the purchase date using the internal expense form. Claims under $250 CAD are approved by your direct manager; claims of $250 CAD or more also require finance sign-off. Approved claims are paid on the next payroll cycle.',
    primaryKeywords: [
      'submit',
      'submitting',
      'expense',
      'receipt',
      'itemized',
      '15',
      'deadline',
      'purchase',
      '250',
      '$250',
      'finance',
      'sign-off',
      'signoff',
      'payroll',
      'cycle',
    ],
    supportKeywords: ['claim', 'form', 'manager', 'approve', 'approval', 'paid', 'pay'],
  },
  {
    number: 5,
    title: 'Data Security & Device Rules',
    body: 'Company files and client data may only be stored in approved cloud workspaces, never on personal USB drives or personal email accounts. Staff working outside the office must use the company VPN on public Wi-Fi and lock their screens whenever stepping away.',
    primaryKeywords: [
      'data',
      'security',
      'device',
      'file',
      'cloud',
      'workspace',
      'usb',
      'vpn',
      'wifi',
      'wi-fi',
      'public',
      'screen',
      'lock',
      'cafe',
      'coffee',
      'storage',
      'store',
    ],
    supportKeywords: ['personal', 'email', 'drive', 'safe', 'outside'],
  },
];

export const SAMPLE_QA_QUESTIONS: readonly string[] = [
  'How much is the home office equipment allowance and when is pre-approval needed?',
  'What are the meal cap and mileage rates for business travel?',
  'What is the deadline and approval process for submitting expense claims?',
];

export interface PolicyCitation {
  sectionNumber: number;
  sectionTitle: string;
  excerpt: string;
}

export interface PolicyQaResult {
  found: boolean;
  answer: string;
  citations: PolicyCitation[];
}

const STOP_WORDS = new Set([
  'a',
  'about',
  'all',
  'am',
  'an',
  'and',
  'any',
  'are',
  'as',
  'at',
  'be',
  'business',
  'by',
  'calendar',
  'can',
  'company',
  'cover',
  'covered',
  'daily',
  'day',
  'days',
  'do',
  'does',
  'employee',
  'employees',
  'for',
  'from',
  'get',
  'have',
  'how',
  'i',
  'if',
  'in',
  'is',
  'it',
  'item',
  'items',
  'many',
  'me',
  'member',
  'members',
  'month',
  'months',
  'much',
  'my',
  'need',
  'needed',
  'of',
  'on',
  'or',
  'our',
  'people',
  'per',
  'person',
  'policy',
  'process',
  'rate',
  'rates',
  'rule',
  'rules',
  'say',
  'says',
  'should',
  'staff',
  'team',
  'tell',
  'that',
  'the',
  'their',
  'there',
  'this',
  'time',
  'to',
  'up',
  'use',
  'we',
  'week',
  'weeks',
  'what',
  'when',
  'where',
  'which',
  'who',
  'will',
  'with',
  'work',
  'working',
  'year',
  'years',
  'you',
  'your',
]);

function normalizeToken(token: string): string {
  const lower = token.toLowerCase().replace(/^[^a-z0-9$-]+|[^a-z0-9$-]+$/g, '');
  if (lower.length > 4 && lower.endsWith('ies')) {
    return `${lower.slice(0, -3)}y`;
  }
  if (lower.length > 4 && lower.endsWith('ing')) {
    return lower.slice(0, -3);
  }
  if (lower.length > 4 && lower.endsWith('ed')) {
    return lower.slice(0, -2);
  }
  if (lower.length > 3 && lower.endsWith('s') && !lower.endsWith('ss')) {
    return lower.slice(0, -1);
  }
  return lower;
}

function tokenizeQuery(query: string): string[] {
  const rawTokens = query
    .toLowerCase()
    .replace(/[?!.,;:"()]/g, ' ')
    .split(/\s+/)
    .map((t) => t.trim())
    .filter((t) => t.length > 1 && !STOP_WORDS.has(t));

  const unique = new Set<string>();
  for (const token of rawTokens) {
    unique.add(token);
    unique.add(normalizeToken(token));
  }
  return Array.from(unique);
}

export function answerPolicyQuestion(question: string): PolicyQaResult {
  const cleaned = question.trim();
  const queryTokens = tokenizeQuery(cleaned);

  if (queryTokens.length === 0) {
    return {
      found: false,
      answer:
        'Please ask a specific question about the sample Remote Work & Expenses Policy (for example, remote hours, equipment allowance, travel meals, expense deadlines, or VPN rules).',
      citations: [],
    };
  }

  const scored = SAMPLE_POLICY_SECTIONS.map((section) => {
    const primarySet = new Set(
      section.primaryKeywords.flatMap((kw) => [kw.toLowerCase(), normalizeToken(kw)])
    );
    const supportSet = new Set(
      section.supportKeywords.flatMap((kw) => [kw.toLowerCase(), normalizeToken(kw)])
    );

    let score = 0;
    const matchedPrimary = new Set<string>();

    for (const token of queryTokens) {
      const normalized = normalizeToken(token);
      if (primarySet.has(token) || primarySet.has(normalized)) {
        score += 3;
        matchedPrimary.add(normalized);
      } else if (supportSet.has(token) || supportSet.has(normalized)) {
        score += 1;
      }
    }

    return {
      section,
      score,
      primaryMatchCount: matchedPrimary.size,
    };
  })
    .filter((item) => item.primaryMatchCount >= 1 && item.score >= 3)
    .sort((a, b) => b.score - a.score);

  if (scored.length === 0) {
    return {
      found: false,
      answer:
        'Not covered in the sample document. The Sample Remote Work & Expenses Policy (Sections 1–5) does not contain information answering that question, so this demo will not invent an answer. Check the full policy or confirm with a person directly.',
      citations: [],
    };
  }

  const topScore = scored[0].score;
  const selected = scored
    .filter((item, idx) => idx === 0 || item.score >= topScore * 0.65)
    .slice(0, 2);

  const answerParts: string[] = [];
  const citations: PolicyCitation[] = [];

  for (const { section } of selected) {
    const sentences = splitSentences(section.body);
    const matchingSentences = sentences.filter((sentence) => {
      const sentenceTokens = new Set(tokenizeQuery(sentence));
      return queryTokens.some(
        (token) => sentenceTokens.has(token) || sentenceTokens.has(normalizeToken(token))
      );
    });

    const chosenText =
      matchingSentences.length > 0 ? matchingSentences.join(' ') : section.body;
    answerParts.push(`${chosenText} [Section ${section.number}]`);
    citations.push({
      sectionNumber: section.number,
      sectionTitle: section.title,
      excerpt: section.body,
    });
  }

  return {
    found: true,
    answer: answerParts.join(' '),
    citations,
  };
}

/* -------------------------------------------------------------------------- */
/* Demo 3: Meeting-to-Actions                                                 */
/* -------------------------------------------------------------------------- */

export const SAMPLE_TRANSCRIPT = `Maya: Thanks everyone for joining our Q2 client onboarding check-in.
Maya: First, let's confirm the new intake checklist. Are we agreed to launch the single-page client intake form on May 12?
David: Yes, agreed — we will use the single-page intake form starting May 12 and retire the old PDF packet.
Priya: Sounds good. I will send the updated intake form link to the client services team by Friday.
David: I'll update the onboarding email template and share a draft for review by Tuesday, May 5.
Maya: Great. We also decided to keep a human review step before any client welcome email goes out.
Priya: One open question — who owns updating the FAQ page if clients ask about the new timeline?
David: Good catch. Also, do we need legal sign-off on the new privacy line before May 12?
Maya: I will check with Jordan about legal sign-off by Wednesday afternoon and report back.`;

export interface MeetingActionItem {
  task: string;
  owner: string;
  dueDate: string;
}

export interface MeetingExtractionResult {
  decisions: string[];
  actionItems: MeetingActionItem[];
  openQuestions: string[];
}

const DECISION_REGEX =
  /\b(agreed|decided|decision|approved|confirmed|we will use|we'll use|going with|retire|keep a|finalize|finalized)\b/i;

const OPEN_QUESTION_REGEX =
  /\b(open question|who owns|do we need|should we|unclear|tbd|to be decided|need to confirm|what about|whether we)\b/i;

const ACTION_COMMITMENT_REGEX =
  /\b(i will|i'll|i can|action:|todo:|will send|will update|will check|will share|will prepare|will draft|will follow up|will review|will create|will email|will confirm|will book|will schedule)\b/i;

const DUE_DATE_REGEX =
  /\b((?:by|before|due|on)\s+(?:next\s+)?(?:Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday|tomorrow|today|end of (?:the )?(?:day|week)|EOD|EOW|[A-Z][a-z]+\s+\d{1,2}(?:st|nd|rd|th)?)(?:,\s*[A-Z][a-z]+\s+\d{1,2})?(?:\s+(?:morning|afternoon|evening|at\s+\d{1,2}(?::\d{2})?\s*(?:AM|PM|am|pm)?))?)/i;

export function extractMeetingNotes(rawTranscript: string): MeetingExtractionResult {
  const lines = rawTranscript
    .replace(/\r\n/g, '\n')
    .split('\n')
    .map((line) => line.trim())
    .filter((line) => line.length > 0);

  const decisions: string[] = [];
  const actionItems: MeetingActionItem[] = [];
  const openQuestions: string[] = [];

  for (const line of lines) {
    const speakerMatch = line.match(/^([A-Z][A-Za-z .'-]{1,30}):\s*(.+)$/);
    const speaker = speakerMatch ? speakerMatch[1].trim() : null;
    const utterance = speakerMatch ? speakerMatch[2].trim() : line;

    const sentences = splitSentences(utterance);

    for (const sentence of sentences) {
      const isQuestion = sentence.endsWith('?');
      const isOpenQuestion =
        OPEN_QUESTION_REGEX.test(sentence) ||
        (isQuestion && !/\b(are we agreed|sound good|ready to start|can everyone hear)\b/i.test(sentence));

      if (isOpenQuestion) {
        const cleanedQ = sentence
          .replace(/^(one open question|open question|also|good catch)[,:—–\s-]*/i, '')
          .trim();
        const formattedQ = cleanedQ.charAt(0).toUpperCase() + cleanedQ.slice(1);
        const entry = speaker ? `${formattedQ} (raised by ${speaker})` : formattedQ;
        if (!openQuestions.includes(entry)) {
          openQuestions.push(entry);
        }
        continue;
      }

      if (DECISION_REGEX.test(sentence) && !isQuestion) {
        const cleanedDecision = sentence
          .replace(/^(yes,?\s*agreed\s*[—–-]\s*|great\.\s*|agreed\s*[—–-]\s*)/i, '')
          .trim();
        const formattedDecision =
          cleanedDecision.charAt(0).toUpperCase() + cleanedDecision.slice(1);
        if (formattedDecision.length > 8 && !decisions.includes(formattedDecision)) {
          decisions.push(formattedDecision);
        }
        continue;
      }

      const namedActionMatch = sentence.match(
        /^([A-Z][a-z]+)\s+(?:will|to)\s+(.+)$/
      );
      if (ACTION_COMMITMENT_REGEX.test(sentence) || namedActionMatch) {
        const dueMatch = sentence.match(DUE_DATE_REGEX);
        let owner = 'Unassigned (confirm owner)';
        let taskBody = sentence;

        if (namedActionMatch && !/^(We|This|That|It|There)$/i.test(namedActionMatch[1])) {
          owner = namedActionMatch[1];
          taskBody = namedActionMatch[2];
        } else if (speaker && /\b(i will|i'll|i can)\b/i.test(sentence)) {
          owner = speaker;
          taskBody = sentence
            .replace(/^(sounds good\.\s*|sure\.\s*|okay,?\s*)/i, '')
            .replace(/\b(i will|i'll|i can)\s+/i, '');
        } else if (speaker) {
          owner = speaker;
        }

        taskBody = taskBody
          .replace(/^(action:|todo:)\s*/i, '')
          .trim();
        taskBody = taskBody.charAt(0).toUpperCase() + taskBody.slice(1);
        if (!taskBody.endsWith('.')) {
          taskBody = `${taskBody}.`;
        }

        actionItems.push({
          task: taskBody,
          owner,
          dueDate: dueMatch ? dueMatch[1] : 'Not specified (confirm due date)',
        });
      }
    }
  }

  return {
    decisions,
    actionItems,
    openQuestions,
  };
}

/* -------------------------------------------------------------------------- */
/* Demo 4: Quote / Report Draft Assistant                                     */
/* -------------------------------------------------------------------------- */

export type DraftKind = 'quote' | 'report';

export interface DraftInput {
  clientOrProject: string;
  draftType: DraftKind;
  scopeDetails: string;
  timeline: string;
  priceBudget: string;
}

export const SAMPLE_DRAFT_INPUT: DraftInput = {
  clientOrProject: 'Rideau Engineering — Weekly Status Summary Workflow',
  draftType: 'quote',
  scopeDetails: `Map the current Friday client status update process across email and project sheets
Build a draft-generation assistant with human approval before anything is sent
Test against 10 real past weekly updates to check accuracy and data rules
Deliver a written team guide and a 60-minute handover training session`,
  timeline: '4 weeks (Week 1 map, Week 2 build, Week 3 test, Week 4 handover)',
  priceBudget: '',
};

export interface StructuredDraftOutput {
  title: string;
  intro: string;
  scopeHeading: string;
  scopeItems: string[];
  timelineText: string;
  priceHeading: string;
  priceText: string;
  priceMissing: boolean;
  nextSteps: string[];
  signOffLines: string[];
  plainText: string;
}

export function generateDocumentDraft(input: DraftInput): StructuredDraftOutput {
  const clientName = input.clientOrProject.trim();
  const isQuote = input.draftType === 'quote';
  const rawScopeLines = input.scopeDetails
    .replace(/\r\n/g, '\n')
    .split('\n')
    .map((line) => line.replace(/^[-*•\d.)\s]+/, '').trim())
    .filter((line) => line.length > 0);

  const scopeItems =
    rawScopeLines.length > 0
      ? rawScopeLines
      : ['[Confirm specific deliverables and boundaries before sending]'];

  const timelineText = input.timeline.trim() || '[Confirm timeline before sending]';
  const trimmedPrice = input.priceBudget.trim();
  const priceMissing = trimmedPrice.length === 0;
  const priceHeading = isQuote ? 'Price' : 'Budget / cost summary';
  const priceText = priceMissing
    ? '[Confirm price] — No price was entered. Confirm the agreed figure before sending.'
    : `${trimmedPrice} (draft figure for human confirmation before sending)`;

  const title = isQuote ? `Draft Quote: ${clientName}` : `Draft Report: ${clientName}`;
  const intro = isQuote
    ? `This draft quote outlines a focused scope for ${clientName}. It is prepared for internal review and confirmation of scope, timeline, and pricing before being shared with the client.`
    : `This draft report summarizes the current findings, progress, and recommended next steps for ${clientName}. Review all details and figures before sharing with stakeholders.`;

  const scopeHeading = isQuote ? 'Proposed scope' : 'Key findings & scope covered';
  const nextSteps = isQuote
    ? [
        'Confirm the scope items above and verify any exclusions.',
        priceMissing
          ? 'Replace [Confirm price] with the approved fixed fee before sending.'
          : 'Confirm the draft price and payment terms.',
        'Agree on kickoff date, data rules, and human approval points.',
      ]
    : [
        'Verify each finding and detail against source records.',
        'Confirm owners and dates for any follow-up actions.',
        'Approve the final version before distributing to stakeholders.',
      ];

  const signOffLines = [
    'Draft prepared for human review',
    'Mentra Inc — Ottawa, Canada',
    'hello@mentrainc.ca',
  ];

  const plainText = [
    title,
    '='.repeat(Math.min(title.length, 64)),
    '',
    intro,
    '',
    `${scopeHeading}:`,
    ...scopeItems.map((item) => `- ${item}`),
    '',
    `Timeline:`,
    timelineText,
    '',
    `${priceHeading}:`,
    priceText,
    '',
    'Next steps:',
    ...nextSteps.map((step, i) => `${i + 1}. ${step}`),
    '',
    'Sign-off:',
    ...signOffLines,
  ].join('\n');

  return {
    title,
    intro,
    scopeHeading,
    scopeItems,
    timelineText,
    priceHeading,
    priceText,
    priceMissing,
    nextSteps,
    signOffLines,
    plainText,
  };
}
