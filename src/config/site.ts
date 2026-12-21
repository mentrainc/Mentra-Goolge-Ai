/**
 * Mentra Inc — Site Configuration & Content Data
 *
 * Synced with Mentra Inc LinkedIn page and StoryBrand SB7 messaging.
 */

export function sitePath(path: string): string {
  const relativePath = path.startsWith('/') ? path.slice(1) : path;
  return `${import.meta.env.BASE_URL}${relativePath}`;
}

export const WEB3FORMS_ACCESS_KEY = '6951fce6-d6af-4d5f-8028-c5f14a295fc3';

export const SITE_CONFIG = {
  companyName: 'Mentra Inc',
  tagline: 'Practical AI, explained clearly — for business, students and professionals',
  locationShort: 'Ottawa, Canada',
  locationFull: 'Ottawa, Ontario, Canada',
  foundedYear: '2023',
  linkedinUrl: 'https://www.linkedin.com/company/mentra-inc/',
  contactEmail: 'hello@mentrainc.ca',

  // Delivers contact form submissions via Web3Forms JSON API
  WEB3FORMS_ACCESS_KEY,
  formEndpoint: 'https://api.web3forms.com/submit',

  siteUrl: 'https://www.mentrainc.ca/',

  ogImage: 'https://www.mentrainc.ca/assets/aistudio/mentra-hero-photo-unsplash_525ba9a0.jpg',

  copyrightYear: '2026',

  aboutGuideLine:
    'Mentra Inc is your guide, not the hero of this story. You bring the workflow; we bring the AI tools, guardrails and mentoring.',

  aboutCopy:
    'Mentra Inc helps people use AI well at work. We build practical AI tools and agents, help businesses adopt AI with clear guardrails, and mentor students, recent graduates and professionals learning to work with AI. Based in Ottawa, Canada. Founded 2023. Follow Mentra Inc for a daily practical AI post.',

  specialties: [
    'Artificial Intelligence',
    'AI Agents',
    'AI Consulting',
    'Software Development',
    'IT Consulting',
    'Mentoring',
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

export type ResourceIconKey = 'checklist' | 'prompts' | 'guardrails' | 'career';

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
      'Find one step AI can remove from your week — before you buy another tool.',
    filename: 'mentra-ai-workflow-audit-checklist.pdf',
    href: sitePath('/assets/resources/mentra-ai-workflow-audit-checklist.pdf'),
    icon: 'checklist',
  },
  {
    id: 'practical-ai-prompts',
    title: '25 Practical AI Prompts for Work',
    description:
      'Copy, paste, and adapt tested prompts for email, documents, planning, learning, and checks.',
    filename: 'mentra-25-practical-ai-prompts.pdf',
    href: sitePath('/assets/resources/mentra-25-practical-ai-prompts.pdf'),
    icon: 'prompts',
  },
  {
    id: 'ai-guardrails-one-pager',
    title: 'AI Guardrails One-Pager',
    description:
      'A plain-language starting point for approvals, red lines, and using AI safely at work.',
    filename: 'mentra-ai-guardrails-one-pager.pdf',
    href: sitePath('/assets/resources/mentra-ai-guardrails-one-pager.pdf'),
    icon: 'guardrails',
  },
  {
    id: 'ai-study-career-guide',
    title: 'AI Study & Career Guide',
    description:
      'Practical habits and proof-of-skill steps for students, recent graduates, and professionals.',
    filename: 'mentra-ai-study-and-career-guide.pdf',
    href: sitePath('/assets/resources/mentra-ai-study-and-career-guide.pdf'),
    icon: 'career',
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
    title: 'The task',
    description:
      'Drafts start from blank, summaries mean re-reading, and follow-ups eat the week. The work AI should remove is still on your plate.',
    icon: 'task',
  },
  {
    title: 'The feeling',
    description:
      'Every tool promises transformation. Few explain what they will actually do, what they cost, or what happens to your data.',
    icon: 'feeling',
  },
  {
    title: 'The principle',
    description:
      'You should not have to become an AI engineer, or gamble your budget and data, to get one useful step removed.',
    icon: 'principle',
  },
];

export interface AudienceCard {
  title: string;
  description: string;
}

export const AUDIENCE_CARDS: readonly AudienceCard[] = [
  {
    title: 'For business',
    description:
      'You want AI that removes a real step: drafts that do not start from blank, summaries that replace re-reading, agents that do the follow-up — built around your workflow and measured against your time.',
  },
  {
    title: 'For students & recent graduates',
    description:
      'You want to work with AI the way employers actually need: clear briefs, right context, honest checking. Mentoring and daily habits that make AI a career advantage, not a shortcut.',
  },
  {
    title: 'For professionals',
    description:
      'You want AI without the hype: right context, checked answers, and drafts, summaries and follow-ups you can trust — the same habits we share in the daily post.',
  },
];

export type ServiceIconKey = 'workflow' | 'compass' | 'shield' | 'graduation';

export interface ServiceItem {
  title: string;
  description: string;
  icon: ServiceIconKey;
}

export const SERVICE_ITEMS: readonly ServiceItem[] = [
  {
    title: 'AI tools & agents',
    description:
      'Custom AI assistants and agents that plug into your real workflow — email, documents, calendars, internal knowledge — with approval points before any big step, so people stay in charge.',
    icon: 'workflow',
  },
  {
    title: 'AI adoption & consulting',
    description:
      "Where does AI actually pay back in your operation? We find the step it should remove, the people who must trust the output, and how you'll know it worked — before you buy more seats.",
    icon: 'compass',
  },
  {
    title: 'Reliability, cost & security',
    description:
      'AI that behaves in production: sensible retries, cost per successful outcome, access controls, and clear red lines for what the model may never guess or decide alone.',
    icon: 'shield',
  },
  {
    title: 'Mentoring & training',
    description:
      'Practical AI training and mentoring for students, recent graduates, and teams — matched to daily work, not slideware. Skills fade without a real task; we build around real tasks.',
    icon: 'graduation',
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
    title: 'Tell us one workflow',
    description:
      'One real process, one question: which step should disappear? If we cannot name it together, we will tell you not to buy anything yet.',
  },
  {
    number: '2',
    title: 'We build with guardrails',
    description:
      'AI tools and agents with approvals before big steps, access controls, undo where it matters, and a record of who agreed to what.',
  },
  {
    number: '3',
    title: 'Measure the step removed',
    description:
      'Cost, time and quality before and after. Expand only what proves itself; stop what does not.',
  },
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
    topic: 'Working with AI',
    url: 'https://www.linkedin.com/feed/update/urn:li:share:7538677391968157697',
    imageSrc: sitePath('/assets/aistudio/post-teammate_cdc0aab7.webp'),
    imageAlt:
      'Faceted low-poly illustration of a person in a burgundy jacket and a turquoise robot exchanging a glowing gold crystal cube across a crystal table',
  },
  {
    title: 'The AI licence is rarely the expensive part.',
    topic: 'Business adoption',
    url: 'https://www.linkedin.com/feed/update/urn:li:share:7538963393374867456/?actorCompanyId=101736854',
    imageSrc: sitePath('/assets/aistudio/post-licence_aef85c33.webp'),
    imageAlt:
      'Faceted low-poly illustration of a person walking across stepping stones over turquoise water toward a crystalline city with glowing gold facets rising in the center',
  },
  {
    title: 'Stop asking AI only for answers. Ask it to quiz you.',
    topic: 'Learning habit',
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
    id: 'faq-start',
    question: "We're not sure AI fits our business. Where do we start?",
    answer:
      "With one workflow and one question: which step should disappear? If we can't name it together, we'll tell you not to buy anything yet.",
  },
  {
    id: 'faq-company-size',
    question: 'Do you only work with big companies?',
    answer:
      "No. The same practical approach works for a five-person team and a public-sector group; the scope changes, the honesty doesn't.",
  },
  {
    id: 'faq-privacy',
    question: 'What about our data and privacy?',
    answer:
      "Access controls, clear red lines, and approval points are designed in from the start — not bolted on. We'll walk through exactly what the AI can and cannot see.",
  },
  {
    id: 'faq-student',
    question: "I'm a student. Can Mentra help me?",
    answer:
      'Yes — follow the daily post for usable AI habits, and reach out about mentoring. We care about judgment, not just tools.',
  },
  {
    id: 'faq-cost',
    question: 'How much does it cost?',
    answer:
      'It depends on the workflow. Tell us which step AI should remove first, and we will tell you plainly whether the return justifies the spend before you commit to anything.',
  },
];
