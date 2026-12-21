/**
 * Mentra Inc — Site Configuration & Content Data
 *
 * Positioning: Private AI bid desk for Ottawa professional-services firms
 * bidding on federal, provincial, and municipal government RFPs.
 */

export function sitePath(path: string): string {
  const relativePath = path.startsWith('/') ? path.slice(1) : path;
  return `${import.meta.env.BASE_URL}${relativePath}`;
}

export const WEB3FORMS_ACCESS_KEY = '6951fce6-d6af-4d5f-8028-c5f14a295fc3';

export const SITE_CONFIG = {
  companyName: 'Mentra Inc',
  tagline:
    'Private AI bid desks for Ottawa professional-services firms bidding on government RFPs',
  locationShort: 'Ottawa, Canada',
  locationFull: 'Ottawa, Ontario, Canada',
  foundedYear: '2023',
  linkedinUrl: 'https://www.linkedin.com/company/mentra-inc/',
  contactEmail: 'hello@mentrainc.ca',

  // Delivers contact & qualification form submissions via Web3Forms JSON API
  WEB3FORMS_ACCESS_KEY,
  formEndpoint: 'https://api.web3forms.com/submit',

  siteUrl: 'https://www.mentrainc.ca/',

  ogImage: 'https://www.mentrainc.ca/assets/aistudio/mentra-hero-photo-unsplash_525ba9a0.jpg',

  copyrightYear: '2026',

  aboutGuideLine:
    'An Ottawa firm helping professional-services teams win back senior hours on government bids.',

  aboutCopy:
    'Mentra Inc builds private AI bid desks for consulting, IT, engineering, and advisory firms that respond to federal, provincial, and municipal RFPs. We organize your past proposals, CVs, and project sheets into a private workspace that handles intake, compliance matrices, amendment tracking, and grounded first drafts — so senior staff keep their focus on strategy, pricing, and final approval. Based in Ottawa, Canada. Founded 2023.',

  specialties: [
    'Private AI Bid Desks',
    'Government RFP Workflows',
    'Compliance & Amendment Tracking',
    'Past-Performance Libraries',
    'AI Agents & Software Development',
    'AI Guardrails & Reliability',
  ] as readonly string[],
} as const;

export interface NavItem {
  label: string;
  sectionId?: string;
  routePath?: string;
}

export interface HeaderNavItem extends NavItem {
  children?: readonly NavItem[];
}

export const HEADER_NAV_ITEMS: readonly HeaderNavItem[] = [
  { label: 'Home', routePath: '/' },
  {
    label: 'Services',
    routePath: '/services',
    children: [
      { label: 'How we work', routePath: '/services#how-we-work' },
      { label: 'Pilot', routePath: '/pilot' },
      { label: 'Demos', routePath: '/demos' },
    ],
  },
  { label: 'Free resources', routePath: '/free-resources' },
  { label: 'Insights', routePath: '/insights' },
  {
    label: 'Contact',
    routePath: '/contact',
    children: [
      { label: 'About', routePath: '/about' },
      { label: 'FAQ', routePath: '/faq' },
    ],
  },
];

export const NAV_ITEMS: readonly NavItem[] = [
  { label: 'Home', routePath: '/' },
  { label: 'Services', routePath: '/services' },
  { label: 'How we work', routePath: '/services#how-we-work' },
  { label: 'Pilot', routePath: '/pilot' },
  { label: 'Demos', routePath: '/demos' },
  { label: 'Insights', routePath: '/insights' },
  { label: 'Free resources', routePath: '/free-resources' },
  { label: 'About', routePath: '/about' },
  { label: 'FAQ', routePath: '/faq' },
  { label: 'Contact', routePath: '/contact' },
];

export type ResourceIconKey = 'checklist' | 'prompts' | 'guardrails';

export interface FreeResourceItem {
  id: string;
  title: string;
  description: string;
  filename: string;
  href: string;
  icon: ResourceIconKey;
}

export const FREE_RESOURCES: readonly FreeResourceItem[] = [
  {
    id: 'workflow-audit-checklist',
    title: 'AI Workflow Audit Checklist',
    description:
      'Audit where senior hours go across a recurring workflow before you invest in another AI licence.',
    filename: 'mentra-ai-workflow-audit-checklist.pdf',
    href: sitePath('/assets/resources/mentra-ai-workflow-audit-checklist.pdf'),
    icon: 'checklist',
  },
  {
    id: 'practical-ai-prompts',
    title: '25 Practical AI Prompts for Work',
    description:
      'Tested prompts for document review, summaries, planning, and quality checks across professional-services teams.',
    filename: 'mentra-25-practical-ai-prompts.pdf',
    href: sitePath('/assets/resources/mentra-25-practical-ai-prompts.pdf'),
    icon: 'prompts',
  },
  {
    id: 'ai-guardrails-one-pager',
    title: 'AI Guardrails One-Pager',
    description:
      'A plain-language starting point for human approvals, confidentiality red lines, and using AI safely with client and bid material.',
    filename: 'mentra-ai-guardrails-one-pager.pdf',
    href: sitePath('/assets/resources/mentra-ai-guardrails-one-pager.pdf'),
    icon: 'guardrails',
  },
];

export type ProblemIconKey = 'task' | 'feeling' | 'principle';

export interface ProblemCard {
  title: string;
  description: string;
  icon: ProblemIconKey;
}

export const PROBLEM_CARDS: readonly ProblemCard[] = [
  {
    title: 'RFP intake & compliance overhead',
    description:
      'Every federal, provincial, or municipal solicitation starts with hours of shredding mandatory criteria into a compliance matrix, checking rated requirements, and tracking amendments and Q&A updates by hand.',
    icon: 'task',
  },
  {
    title: 'Past-performance hunting & blank drafts',
    description:
      'Partners and senior delivery leads lose evenings searching shared drives for past proposals, CVs, and project sheets — then rebuilding first drafts from scratch under tight bid deadlines.',
    icon: 'feeling',
  },
  {
    title: 'Consumer AI is not built for confidential bids',
    description:
      'Pasting sensitive client history, pricing context, or proprietary methodology into public chat tools creates confidentiality and accuracy risks that no serious bid team can accept.',
    icon: 'principle',
  },
];

export interface BidDeskStage {
  number: string;
  title: string;
  description: string;
}

export const BID_DESK_STAGES: readonly BidDeskStage[] = [
  {
    number: '01',
    title: 'RFP intake & go/no-go qualification',
    description:
      'Extract scope, mandatory criteria, evaluation weights, and key dates so leadership decides early whether a solicitation is worth pursuing.',
  },
  {
    number: '02',
    title: 'Compliance matrix & amendment tracking',
    description:
      'Build a structured requirement-by-requirement matrix directly from the RFP and track every solicitation amendment, Q&A update, and deadline alert.',
  },
  {
    number: '03',
    title: 'Evidence & past-performance library',
    description:
      'Organize your firm’s own past proposals, CVs, and project sheets in a private library so matching evidence is retrieved with clear source pointers.',
  },
  {
    number: '04',
    title: 'First-draft sections from your materials',
    description:
      'Draft structured proposal responses grounded strictly in firm-provided documents — flagging every evidence gap rather than inventing credentials.',
  },
  {
    number: '05',
    title: 'Senior review & final approval',
    description:
      'Built-in review checklists keep partners and delivery leads in charge of judgment, pricing, and sign-off. Nothing is ever submitted automatically.',
  },
];

export const PRIVACY_GUARDRAILS: readonly { title: string; description: string }[] = [
  {
    title: 'Private firm workspace',
    description:
      'A dedicated workspace for your bid documents, CVs, and past proposals — separated from other firms.',
  },
  {
    title: 'Never trains public models',
    description:
      'Firm materials are used strictly for your workspace and are never used to train public AI models.',
  },
  {
    title: 'Least-privilege access',
    description:
      'Clear rules on which source folders are connected and who inside your firm can view or approve drafts.',
  },
  {
    title: 'Retention & deletion agreed up front',
    description:
      'Written data handling, retention, and deletion terms are agreed before work starts, with a mutual NDA available on request.',
  },
  {
    title: 'Human approval before anything leaves',
    description:
      'Senior reviewers inspect sources, verify compliance, set pricing, and approve every submission.',
  },
];

export const QUALIFICATION_FIT = {
  goodFit: [
    'Ottawa-area professional-services firm (consulting, IT, engineering, or advisory)',
    'Bids on federal, provincial, or municipal RFPs regularly — or has an upcoming RFP',
    'Has past proposals, CVs, and project sheets to draw from',
    'Can name a senior reviewer to guide requirements and approve outputs',
    'Wants senior hours back from RFP intake, compliance, and first-draft work',
  ],
  notFit: [
    'Does not bid on government RFPs',
    'Wants fully automated bid submission without senior human review',
    'Has no past proposals or firm materials to ground first drafts',
    'Needs a guaranteed RFP win or pricing/legal sign-off from software',
  ],
} as const;

export type ServiceIconKey = 'workflow' | 'compass' | 'shield' | 'drafting';

export interface ServiceItem {
  title: string;
  description: string;
  icon: ServiceIconKey;
}

export const SERVICE_ITEMS: readonly ServiceItem[] = [
  {
    title: 'RFP qualification & compliance',
    description:
      'Structured RFP intake, go/no-go qualification briefs, requirement-by-requirement compliance matrices, and ongoing amendment and Q&A tracking with deadline alerts.',
    icon: 'compass',
  },
  {
    title: 'Evidence & past-performance library',
    description:
      'Your firm’s own past proposals, CVs, and project sheets organized into a private, searchable bid library so matching past performance surfaces with clear source references.',
    icon: 'workflow',
  },
  {
    title: 'Proposal drafting support',
    description:
      'First-draft proposal sections grounded strictly in firm-provided materials, with sources cited and missing requirements flagged as gaps — never fabricated.',
    icon: 'drafting',
  },
  {
    title: 'Bid-process guardrails & reliability',
    description:
      'Private workspace setup, least-privilege access controls, agreed retention and deletion rules, and senior review checklists so people stay firmly in charge of every bid.',
    icon: 'shield',
  },
];

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export const PROCESS_STEPS: readonly ProcessStep[] = [
  {
    number: '1',
    title: 'Baseline your bid workflow',
    description:
      'Review how your firm currently handles RFP intake, compliance, evidence gathering, and drafting, agree on data and privacy rules, and baseline senior hours and cycle time.',
  },
  {
    number: '2',
    title: 'Build your private bid desk',
    description:
      'Organize your firm’s past proposals, CVs, and project sheets in a private workspace with compliance matrices, amendment tracking, source-flagged drafts, and senior review gates.',
  },
  {
    number: '3',
    title: 'Measure senior hours & decide next steps',
    description:
      'Run the workspace on real bid work, hand over clear playbooks to your team, and review a closing readout on senior hours and cycle time before deciding what comes next.',
  },
];

export const PILOT_PREVIEW_HIGHLIGHTS: readonly string[] = [
  'Private workspace organized from your firm’s past proposals, CVs, and project sheets',
  'RFP intake, go/no-go qualification, compliance matrix, and amendment / Q&A tracking',
  'First-draft proposal sections grounded only in your materials, with sources and gaps flagged',
  'Senior-approval review workflow and a closing readout baselined on senior hours and cycle time',
];

export interface InsightPost {
  title: string;
  topic: string;
  url: string;
  imageSrc: string;
  imageAlt: string;
}

export const DAILY_INSIGHT_POSTS: readonly InsightPost[] = [
  {
    title: 'Treat AI like a teammate, not an oracle.',
    topic: 'Review & judgment',
    url: 'https://www.linkedin.com/feed/update/urn:li:share:7538677391968157697',
    imageSrc: sitePath('/assets/aistudio/post-teammate_cdc0aab7.webp'),
    imageAlt:
      'Faceted low-poly illustration of a person in a burgundy jacket and a turquoise robot exchanging a glowing gold crystal cube across a crystal table',
  },
  {
    title: 'The AI licence is rarely the expensive part.',
    topic: 'Firm adoption',
    url: 'https://www.linkedin.com/feed/update/urn:li:share:7538963393374867456/?actorCompanyId=101736854',
    imageSrc: sitePath('/assets/aistudio/post-licence_aef85c33.webp'),
    imageAlt:
      'Faceted low-poly illustration of a person walking across stepping stones over turquoise water toward a crystalline city with glowing gold facets rising in the center',
  },
  {
    title: 'Stop asking AI only for answers. Ask it to quiz you.',
    topic: 'Quality checking',
    url: 'https://www.linkedin.com/feed/update/urn:li:share:7539297713624952833?actorCompanyId=101736854',
    imageSrc: sitePath('/assets/aistudio/post-quiz_88bd22aa.webp'),
    imageAlt:
      'Faceted low-poly illustration of two hands tending a glowing gold seedling inside a terracotta pot surrounded by deep teal foliage',
  },
];

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: readonly FaqItem[] = [
  {
    id: 'faq-materials',
    question: 'What materials do you need from us?',
    answer:
      'A small, representative set of your own firm materials: recent past proposals, team CVs, project sheets or case summaries, and one active or recent government RFP to anchor the compliance matrix and review workflow. We agree up front on what is included and never fabricate missing credentials — gaps are flagged for your team.',
  },
  {
    id: 'faq-confidentiality',
    question: 'How is confidential bid material handled?',
    answer:
      'Your documents live in a private workspace dedicated to your firm with least-privilege access controls. Firm materials are never used to train public AI models. Retention and deletion rules are agreed in writing before pilot work starts, and a mutual NDA is available on request.',
  },
  {
    id: 'faq-auto-submit',
    question: 'Will AI submit our bid?',
    answer:
      'No. Never. The private bid desk prepares intake briefs, compliance matrices, amendment logs, evidence matches, and source-flagged first drafts. Senior staff handle judgment, pricing, legal review, final approval, and submission.',
  },
  {
    id: 'faq-win-guarantee',
    question: 'Do you guarantee wins?',
    answer:
      'No. No tool or consultancy can guarantee a government RFP win. Our focus is practical and measurable: tighter compliance tracking, faster first drafts grounded in your own evidence, and senior hours won back from repetitive proposal work — baselined at the start of the pilot and measured at handover.',
  },
  {
    id: 'faq-bilingual',
    question: 'What if the RFP is bilingual (English / French)?',
    answer:
      'Ottawa-area federal, provincial, and municipal solicitations are often bilingual. The workspace can handle English and French RFP text, track requirements and amendments across languages, and flag bilingual deliverables for human translation and senior language review before submission.',
  },
  {
    id: 'faq-after-pilot',
    question: 'What happens after the pilot?',
    answer:
      'At the end of the 4-week pilot, you receive the working private bid desk workspace, written team playbooks, and a closing readout comparing senior hours and cycle time against your starting baseline. From there, you decide whether to run it independently, expand it, or scope ongoing support separately.',
  },
];
