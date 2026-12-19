/**
 * Business-level content and SEO metadata for the Mentra Inc /demos index
 * and its four dedicated step-by-step sub-pages.
 *
 * Copy policy: high-level working agreements and measurable pilot outcomes only —
 * never include prompts, model/tool names, APIs, code, or implementation recipes.
 */

export type DemoSlug =
  | 'inbox-to-action'
  | 'document-qa'
  | 'meeting-to-actions'
  | 'quote-draft';

export const DEMO_DISCLAIMER_FULL =
  'Demo only — sample data. These demos run entirely in your browser: nothing you type is stored or sent anywhere. Outputs are drafts for human review and approval — nothing is sent, filed, or acted on automatically.';

export const DEMO_APPROVAL_NOTE =
  'Review and approve before using — this demo sends nothing.';

export interface DemoSetupGroup {
  label: string;
  detail: string;
}

export interface DemoDefinition {
  slug: DemoSlug;
  order: number;
  routePath: string;
  name: string;
  shortLabel: string;
  seoTitle: string;
  seoDescription: string;
  canonicalUrl: string;
  heroPromise: string;
  indexProblem: string;
  indexOutcome: string;
  diagramCaption: string;
  step1Problem: {
    intro: string;
    points: readonly string[];
  };
  step2Noticed: {
    intro: string;
    points: readonly string[];
  };
  step3Setup: {
    intro: string;
    agreements: readonly DemoSetupGroup[];
  };
  step4Guardrails: {
    humanChecks: readonly string[];
    neverAutonomous: readonly string[];
    escalateWhen: readonly string[];
  };
  step5Result: {
    expectedOutcome: string;
    metricsNote: string;
    metrics: readonly string[];
  };
  step6PlaygroundIntro: string;
  pilotCtaHeading: string;
  pilotCtaBody: string;
}

export const DEMO_LIST: readonly DemoDefinition[] = [
  {
    slug: 'inbox-to-action',
    order: 1,
    routePath: '/demos/inbox-to-action',
    name: 'Inbox-to-Action Agent',
    shortLabel: 'Inbox-to-Action',
    seoTitle: 'Inbox-to-Action Agent Demo | Mentra Inc',
    seoDescription:
      'Step-by-step browser demo showing how an incoming client email becomes a brief summary, an editable draft reply, and a task checklist for human approval.',
    canonicalUrl: 'https://www.mentrainc.ca/demos/inbox-to-action',
    heroPromise:
      'Turn an incoming client email into a short summary, an editable draft reply, and a clear task checklist — ready for a person to review before anything is sent.',
    indexProblem:
      'Client requests, deadlines, and questions sit buried inside long emails while replies start from a blank page.',
    indexOutcome:
      'Measure minutes saved per email, first-response time, tasks captured, and edits needed before sending.',
    diagramCaption:
      'Journey overview: Problem, What we noticed, Solution setup, Human approval & guardrails, Result to measure, and interactive Playground.',
    step1Problem: {
      intro:
        'Important client and partner requests rarely arrive as neat tickets. They arrive as multi-paragraph emails mixed with background context, side questions, and tight deadlines.',
      points: [
        'People re-read the same thread two or three times just to be sure they did not miss a date or attachment request.',
        'Every reply starts from a blank compose window, even when the structure of the response is familiar.',
        'Action items and follow-up dates stay trapped inside the inbox instead of making it onto a clear checklist.',
      ],
    },
    step2Noticed: {
      intro:
        'Across operations and client-service teams, the wasted time is rarely the final decision — it is the repetitive sorting before a person can decide.',
      points: [
        'Pulling out who asked, what they need, and when they need it repeats on dozens of messages every week.',
        'Starting from a structured first draft cuts hesitation, while final judgment on tone, commitments, and exceptions still belongs strictly to a person.',
        'Teams trust inbox support only when every reply stays in draft form until a human explicitly approves and sends it.',
      ],
    },
    step3Setup: {
      intro:
        'Before building a real pilot around an inbox workflow, we sit down with your team and agree on four plain business rules.',
      agreements: [
        {
          label: 'Agreed inputs',
          detail:
            'Which inbox or message types are in scope (for example, new client enquiries or scheduling notes) and which sensitive threads stay completely excluded.',
        },
        {
          label: 'What a good output contains',
          detail:
            'A short plain-language summary, an editable draft reply in your house tone, and a separate list of follow-up tasks with any stated dates.',
        },
        {
          label: 'Clear boundaries',
          detail:
            'No pricing quotes, legal promises, or calendar commitments are invented or confirmed without explicit human sign-off.',
        },
        {
          label: 'Who reviews',
          detail:
            'A named team member reviews, edits, and sends every message — nothing leaves the inbox automatically.',
        },
      ],
    },
    step4Guardrails: {
      humanChecks: [
        'Verify recipient names, company details, dates, and times against the original message.',
        'Check tone and confirm that no unintended promise, price, or deadline was implied in the draft.',
        'Confirm which extracted tasks belong on your real schedule and assign owners.',
      ],
      neverAutonomous: [
        'Never send an email or reply directly to a client without human approval.',
        'Never commit to a delivery date, scope change, or price on your behalf.',
        'Never file or delete original client correspondence automatically.',
      ],
      escalateWhen: [
        'The message involves a complaint, contract dispute, legal request, or confidential personal data.',
        'Key facts in the thread are ambiguous or contradict an earlier agreement.',
        'Approval from a manager, legal, or finance contact is needed before answering.',
      ],
    },
    step5Result: {
      expectedOutcome:
        'Instead of staring at a blank reply or re-reading long threads, your team starts each response with a concise summary, a usable draft to edit, and a checklist of commitments.',
      metricsNote:
        'In a pilot, we baseline your current inbox handling first and measure these indicators against real cases rather than guessing at savings:',
      metrics: [
        'Minutes spent per incoming email from first read to approved reply.',
        'First-response turnaround time on routine client enquiries.',
        'Share of client requests and deadlines accurately captured as follow-up tasks.',
        'Amount of editing required on draft replies before a person approves and sends them.',
      ],
    },
    step6PlaygroundIntro:
      'Edit the sample client email below or paste your own fictional note, then click Try it to test how a summary, editable draft reply, and task checklist come together for human review.',
    pilotCtaHeading: 'Want to pilot this on your real inbox workflow?',
    pilotCtaBody:
      'In a 4-week One-Workflow AI Pilot, we map one email triage or drafting workflow with your team, agree on strict data and approval rules, and measure the time saved before you expand.',
  },
  {
    slug: 'document-qa',
    order: 2,
    routePath: '/demos/document-qa',
    name: 'Document Q&A with citations',
    shortLabel: 'Document Q&A',
    seoTitle: 'Document Q&A with Citations Demo | Mentra Inc',
    seoDescription:
      'Step-by-step browser demo showing policy Q&A that answers strictly from an approved sample document with section citations, exact excerpts, and plain refusal when not covered.',
    canonicalUrl: 'https://www.mentrainc.ca/demos/document-qa',
    heroPromise:
      'Find answers directly from an approved policy with section citations and exact quoted wording — and get a plain "not covered" answer instead of a guess when the document does not say.',
    indexProblem:
      'Everyday policy answers sit buried in long PDFs, leading to slow searches, old versions, and inconsistent advice.',
    indexOutcome:
      'Measure time-to-answer, share of answers with verified citations, and correct-answer vs. correct-refusal rates.',
    diagramCaption:
      'Journey overview: Problem, What we noticed, Solution setup, Human approval & guardrails, Result to measure, and interactive Playground.',
    step1Problem: {
      intro:
        'Policies, handbooks, and standard procedures exist to keep decisions consistent — yet people still spend twenty minutes hunting through folders or asking a colleague who might remember an older rule.',
      points: [
        'Staff search across multiple versions of the same document and are not sure which clause still applies.',
        'Two people ask the same expense, HR, or operations question and walk away with slightly different answers.',
        'Generic chat tools sound confident even when they invent a number that is nowhere in your actual policy.',
      ],
    },
    step2Noticed: {
      intro:
        'The hardest part of internal Q&A is not generating smooth paragraphs — it is keeping every answer tied to an approved source and refusing to fill in blanks.',
      points: [
        'The same 15–20 policy questions come up repeatedly for managers, HR, finance, and operations leads.',
        'An answer without a section reference and exact quoted wording forces the reader to go check the document anyway.',
        'Knowing when to stop and say "this document does not cover that" is just as valuable as answering what is covered.',
      ],
    },
    step3Setup: {
      intro:
        'In a real pilot, we agree on clear document ownership and answering boundaries before anyone touches a tool.',
      agreements: [
        {
          label: 'Agreed inputs',
          detail:
            'A specific, current set of approved internal documents with a clear owner responsible for keeping versions up to date.',
        },
        {
          label: 'What a good output contains',
          detail:
            'A concise plain-language answer, explicit section citations, and the verbatim source excerpt so any reader can verify it in seconds.',
        },
        {
          label: 'Clear boundaries',
          detail:
            'Answers come strictly from the approved document set; anything outside that scope returns a plain "not covered" notice rather than an invented rule.',
        },
        {
          label: 'Who reviews',
          detail:
            'The requester verifies the cited excerpt for routine questions, while a policy owner handles exceptions, edge cases, and out-of-scope escalations.',
        },
      ],
    },
    step4Guardrails: {
      humanChecks: [
        'Read the quoted source excerpt and confirm the cited section actually matches your situation.',
        'Verify that the referenced policy document is the current approved version before acting on it.',
        'Confirm exceptions, edge cases, or threshold approvals with the appropriate manager or policy owner.',
      ],
      neverAutonomous: [
        'Never invent a dollar limit, deadline, or eligibility rule that is not written in the approved document.',
        'Never approve an expense, policy exception, or compliance decision on its own.',
        'Never mix unapproved drafts or external web assumptions into internal policy answers.',
      ],
      escalateWhen: [
        'The response states the topic is not covered in the approved document.',
        'Two clauses appear to conflict or depend on employee role, province, or contract terms.',
        'The question involves legal, disciplinary, privacy, or financial sign-off decisions.',
      ],
    },
    step5Result: {
      expectedOutcome:
        'Team members get consistent, verifiable policy answers in seconds with exact section citations — and policy owners spend time on genuine edge cases instead of repeating routine lookups.',
      metricsNote:
        'In a pilot, we test against a curated set of real in-scope and out-of-scope questions and measure these indicators:',
      metrics: [
        'Time-to-answer for routine policy and procedure lookups compared with manual searching.',
        'Percentage of answers accompanied by accurate section citations and matching source excerpts.',
        'Correct-answer rate on known in-scope test questions reviewed by your policy owner.',
        'Correct-refusal and escalation rate on out-of-scope questions where the document does not apply.',
      ],
    },
    step6PlaygroundIntro:
      'Pick one of the three preset questions or type your own question about the sample policy below — including an out-of-scope topic like vacation days or parking to test the refusal guardrail.',
    pilotCtaHeading: 'Want cited Q&A on one approved internal document set?',
    pilotCtaBody:
      'In a 4-week One-Workflow AI Pilot, we scope one approved handbook or reference library, verify citation and refusal accuracy on real questions, and hand it over with clear update ownership.',
  },
  {
    slug: 'meeting-to-actions',
    order: 3,
    routePath: '/demos/meeting-to-actions',
    name: 'Meeting-to-Actions',
    shortLabel: 'Meeting-to-Actions',
    seoTitle: 'Meeting-to-Actions Demo | Mentra Inc',
    seoDescription:
      'Step-by-step browser demo showing how a meeting transcript becomes structured decisions, owned action items with due dates, and open questions for human review.',
    canonicalUrl: 'https://www.mentrainc.ca/demos/meeting-to-actions',
    heroPromise:
      'Turn a rough meeting transcript into clear decisions, action items with owners and due dates, and open questions — ready for a person to verify before sharing.',
    indexProblem:
      'Decisions and commitments fade right after a call while someone spends half an hour rewriting notes into follow-ups.',
    indexOutcome:
      'Measure minutes from meeting end to follow-up, share of actions with owner and date, and clarification rate.',
    diagramCaption:
      'Journey overview: Problem, What we noticed, Solution setup, Human approval & guardrails, Result to measure, and interactive Playground.',
    step1Problem: {
      intro:
        'A productive 30-minute meeting can lose half its value in the hour afterward when decisions and commitments stay buried in raw notes or everyone remembers a slightly different deadline.',
      points: [
        'Someone has to rewrite scattered notes into a follow-up recap while the next meeting is already starting.',
        'Action items get written down without a clear owner or due date, so nobody is sure who moves next.',
        'Open questions raised near the end of the call disappear until the same issue stalls work a week later.',
      ],
    },
    step2Noticed: {
      intro:
        'Most recurring meetings produce the same three things that actually matter afterward: what we decided, who owes what by when, and what is still unresolved.',
      points: [
        'Separating firm decisions from tentative ideas and open questions is repetitive work that is easy to rush when busy.',
        'Speaker attribution and dates are frequently misheard or implied in conversation — a person who was in the room must always confirm them.',
        'Sensitive side remarks or early brainstorming should never be broadcast automatically to a wider group.',
      ],
    },
    step3Setup: {
      intro:
        'Before piloting a meeting follow-up workflow, we agree with your team on four straightforward rules.',
      agreements: [
        {
          label: 'Agreed inputs',
          detail:
            'Which recurring internal meetings are included, consent norms for transcripts or notes, and which confidential meetings are excluded.',
        },
        {
          label: 'What a good output contains',
          detail:
            'Three clean sections: Decisions, Action items (listing task, owner, and due date — or flagging missing ones), and Open questions.',
        },
        {
          label: 'Clear boundaries',
          detail:
            'Nothing is posted to team channels, emailed to attendees, or added to task boards without a meeting participant reviewing it first.',
        },
        {
          label: 'Who reviews',
          detail:
            'The meeting host or project lead checks owners, dates, and wording before circulating the final recap.',
        },
      ],
    },
    step4Guardrails: {
      humanChecks: [
        'Confirm that every decision reflects genuine agreement, not a tentative suggestion.',
        'Verify owner attribution and fill in any missing or approximate due dates before sharing.',
        'Remove sensitive, off-the-record, or out-of-context remarks before circulating notes.',
      ],
      neverAutonomous: [
        'Never email meeting summaries or assign tasks in project tools without human sign-off.',
        'Never guess an owner or invent a due date when the meeting did not state one.',
        'Never record or process confidential meetings outside your agreed privacy rules.',
      ],
      escalateWhen: [
        'Attendees disagree on what was actually decided or who owns a deliverable.',
        'An open question requires legal, finance, HR, or executive sign-off before work proceeds.',
        'Transcript quality is poor or multiple speakers were misattributed.',
      ],
    },
    step5Result: {
      expectedOutcome:
        'Meetings end with a consistent, scannable recap ready for a quick two-minute review — so owners, dates, and unresolved questions are clear while the discussion is still fresh.',
      metricsNote:
        'In a pilot, we baseline a few weeks of normal meetings first and measure these practical indicators:',
      metrics: [
        'Minutes from meeting end to an approved follow-up recap being shared.',
        'Percentage of action items recorded with both a named owner and an explicit due date.',
        'Rate of follow-up clarification messages or overdue handoffs caused by unclear notes.',
        'Review time spent by the meeting host correcting attribution or missing items.',
      ],
    },
    step6PlaygroundIntro:
      'Use the sample meeting transcript below or edit speaker lines, then click Try it to test how decisions, owned action items with due dates, and open questions are organized for review.',
    pilotCtaHeading: 'Want cleaner follow-ups from one recurring meeting?',
    pilotCtaBody:
      'In a 4-week One-Workflow AI Pilot, we tailor this workflow around one recurring team or client meeting, set clear privacy and review boundaries, and measure the time saved.',
  },
  {
    slug: 'quote-draft',
    order: 4,
    routePath: '/demos/quote-draft',
    name: 'Quote / Report Draft Assistant',
    shortLabel: 'Quote / Report Draft',
    seoTitle: 'Quote / Report Draft Assistant Demo | Mentra Inc',
    seoDescription:
      'Step-by-step browser demo turning a short project brief into a structured Quote or Report first draft with explicit [Confirm price] placeholders and human sign-off.',
    canonicalUrl: 'https://www.mentrainc.ca/demos/quote-draft',
    heroPromise:
      'Turn a short project brief into a structured first draft for a client quote or stakeholder report — with explicit placeholders whenever price or key details are left blank.',
    indexProblem:
      'Quotes and reports start from a blank page or old files, causing inconsistent layout and missed scope or price checks.',
    indexOutcome:
      'Measure draft creation time, revision cycles, missing-field rate, and brief-to-approved-draft turnaround.',
    diagramCaption:
      'Journey overview: Problem, What we noticed, Solution setup, Human approval & guardrails, Result to measure, and interactive Playground.',
    step1Problem: {
      intro:
        'Writing a clear client quote or stakeholder report often stalls at the very start — hunting down last month’s file, copying sections over, and worrying a leftover client name or missing detail slipped through.',
      points: [
        'Every quote or report looks slightly different depending on who drafted it and how rushed the week was.',
        'Key sections — scope boundaries, timeline assumptions, or next steps — get forgotten under deadline pressure.',
        'Teams spend hours formatting a first draft before anyone even reviews the actual commercial terms.',
      ],
    },
    step2Noticed: {
      intro:
        'Across consulting, trades, and operations teams, 80% of a quote or report follows a repeatable structure while the remaining 20% — pricing, promises, and trade-offs — requires human ownership.',
      points: [
        'Turning bullet-point briefs into a consistent first draft is repetitive work that slows down client turnaround.',
        'A safe drafting assistant must highlight missing numbers loudly (such as a [Confirm price] placeholder) rather than ever fabricating a figure.',
        'Commercial pricing, scope commitments, and sign-off wording must always be owned and approved by a person.',
      ],
    },
    step3Setup: {
      intro:
        'Before piloting a quote or report drafting workflow, we agree on four clear commercial and quality standards.',
      agreements: [
        {
          label: 'Agreed inputs',
          detail:
            'The short structured brief your team already gathers — client or project name, document type, scope bullets, timeline, and any approved budget or price.',
        },
        {
          label: 'What a good output contains',
          detail:
            'Your agreed house sections in the right order: title, plain intro, scope or findings, timeline, price or placeholder, next steps, and sign-off.',
        },
        {
          label: 'Clear boundaries',
          detail:
            'Missing commercial details are marked as explicit confirmation placeholders; no figure, discount, or legal term is ever guessed or inserted.',
        },
        {
          label: 'Who reviews',
          detail:
            'The account owner or project lead verifies every line, enters or confirms pricing, and approves the final document before sending.',
        },
      ],
    },
    step4Guardrails: {
      humanChecks: [
        'Confirm or enter every price, fee structure, tax note, and payment milestone personally.',
        'Check scope items, exclusions, and timeline dates against what your team can realistically deliver.',
        'Review final wording, client details, and sign-off before exporting or sending.',
      ],
      neverAutonomous: [
        'Never invent, estimate, or round a price or budget figure when none was entered.',
        'Never send a quote, proposal, or stakeholder report directly to a client.',
        'Never add warranty, liability, or legal clauses that were not explicitly approved.',
      ],
      escalateWhen: [
        'Scope crosses into a new service area, non-standard terms, or multi-department commitments.',
        'Pricing requires margin review or senior approval before quoting.',
        'Source data for a report is incomplete, unverified, or still changing.',
      ],
    },
    step5Result: {
      expectedOutcome:
        'Your team moves from a short brief to a clean, consistently structured first draft in minutes — with missing commercial details clearly flagged for human sign-off.',
      metricsNote:
        'In a pilot, we baseline your current drafting workflow and track these concrete metrics:',
      metrics: [
        'Minutes spent turning a short brief into a review-ready first draft.',
        'Total turnaround time from initial brief to an internally approved document.',
        'Number of internal revision cycles needed for structure or missing sections.',
        'Missing-field rate (unresolved placeholders or omitted scope/timeline details caught before sending).',
      ],
    },
    step6PlaygroundIntro:
      'Switch between Quote and Report, edit the sample brief below, and leave Price blank to test how the [Confirm price] guardrail prevents invented numbers.',
    pilotCtaHeading: 'Want faster first drafts for your real quotes or reports?',
    pilotCtaBody:
      'In a 4-week One-Workflow AI Pilot, we build around your real quote or report format, lock in strict pricing and approval guardrails, and measure turnaround time before expanding.',
  },
];

export const DEMO_BY_SLUG: Record<DemoSlug, DemoDefinition> = {
  'inbox-to-action': DEMO_LIST[0],
  'document-qa': DEMO_LIST[1],
  'meeting-to-actions': DEMO_LIST[2],
  'quote-draft': DEMO_LIST[3],
};

export function getDemoSlugFromPath(pathname: string): DemoSlug | null {
  switch (pathname) {
    case '/demos/inbox-to-action':
      return 'inbox-to-action';
    case '/demos/document-qa':
      return 'document-qa';
    case '/demos/meeting-to-actions':
      return 'meeting-to-actions';
    case '/demos/quote-draft':
      return 'quote-draft';
    default:
      return null;
  }
}
