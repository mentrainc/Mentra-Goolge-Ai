/**
 * Mentra Inc — Site Configuration & Content Data
 *
 * Positioning: Production-ready MCP (Model Context Protocol) servers for
 * B2B SaaS APIs — fixed price agreed before work starts, fully async delivery.
 */

export function sitePath(path: string): string {
  const relativePath = path.startsWith('/') ? path.slice(1) : path;
  return `${import.meta.env.BASE_URL}${relativePath}`;
}

export const WEB3FORMS_ACCESS_KEY = '6951fce6-d6af-4d5f-8028-c5f14a295fc3';

export type McpPackageId = 'starter' | 'standard' | 'care';
export type PackageOptionValue = McpPackageId | 'unsure';

export const SITE_CONFIG = {
  companyName: 'Mentra Inc',
  tagline:
    'Production-ready MCP servers for B2B SaaS APIs — tested in Claude, ChatGPT, and Cursor. Fixed price, async delivery.',
  locationShort: 'Ottawa, Canada',
  locationFull: 'Ottawa, Ontario, Canada',
  foundedYear: '2023',
  linkedinUrl: 'https://www.linkedin.com/company/mentra-inc/',
  contactEmail: 'hello@mentrainc.ca',

  // Delivers intake & contact form submissions via Web3Forms JSON API
  WEB3FORMS_ACCESS_KEY,
  formEndpoint: 'https://api.web3forms.com/submit',

  siteUrl: 'https://www.mentrainc.ca/',

  ogImage: 'https://www.mentrainc.ca/assets/aistudio/mentra-hero-photo-unsplash_525ba9a0.jpg',

  copyrightYear: '2026',

  trademarkDisclaimer:
    'Claude, ChatGPT, and Cursor are trademarks of their respective owners. Mentra Inc is not affiliated with or endorsed by Anthropic, OpenAI, or Cursor.',

  aboutGuideLine:
    'We design and build production-ready MCP servers for B2B SaaS APIs — based in Ottawa, working async with remote product teams.',

  aboutCopy:
    'Mentra Inc designs and builds production-ready Model Context Protocol (MCP) servers for B2B SaaS companies with an existing REST or GraphQL API. We map your product’s real customer jobs into scoped, well-described MCP tools, wire in your existing OAuth or API-key permissions, add confirmation flows for destructive actions, and test in Claude, ChatGPT, and Cursor — delivered async in your own repo and cloud at a fixed price agreed before work starts. Based in Ottawa, Canada. Founded 2023.',

  specialties: [
    'MCP Server Engineering',
    'B2B SaaS API Integration',
    'OAuth & Scoped Tool Permissions',
    'AI Client Testing (Claude, ChatGPT, Cursor)',
    'Structured Errors & Audit Logging',
    'Async Fixed-Price Delivery',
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
      { label: 'Packages', routePath: '/services#packages' },
      { label: 'How we work', routePath: '/services#how-we-work' },
      { label: 'Intake', routePath: '/pilot#intake-form' },
    ],
  },
  { label: 'Demo', routePath: '/demos' },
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
  { label: 'Packages', routePath: '/services#packages' },
  { label: 'How we work', routePath: '/services#how-we-work' },
  { label: 'Intake', routePath: '/pilot#intake-form' },
  { label: 'Demo', routePath: '/demos' },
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
      'Audit which repetitive customer and internal workflows are worth exposing to AI tools before writing code or buying licences.',
    filename: 'mentra-ai-workflow-audit-checklist.pdf',
    href: sitePath('/assets/resources/mentra-ai-workflow-audit-checklist.pdf'),
    icon: 'checklist',
  },
  {
    id: 'practical-ai-prompts',
    title: '25 Practical AI Prompts for Work',
    description:
      'Practical prompt patterns for structured review, summaries, planning, and quality checks across product and operations teams.',
    filename: 'mentra-25-practical-ai-prompts.pdf',
    href: sitePath('/assets/resources/mentra-25-practical-ai-prompts.pdf'),
    icon: 'prompts',
  },
  {
    id: 'ai-guardrails-one-pager',
    title: 'AI Guardrails One-Pager',
    description:
      'A concise reference for least-privilege access, human confirmation on risky actions, and safe AI adoption across SaaS and business teams.',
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
    title: 'Your customers are already working inside AI clients',
    description:
      'Users ask Claude, ChatGPT, and Cursor to look up records, update statuses, and finish tasks across their stack. Without an MCP server, your product is invisible where that work happens.',
    icon: 'task',
  },
  {
    title: 'A raw REST or GraphQL API is not agent-ready',
    description:
      'Auto-wrapping every endpoint dumps noisy schemas and brittle errors onto an AI model. Agents need purpose-built tools, crisp parameter descriptions, bounded outputs, and clear recovery paths.',
    icon: 'feeling',
  },
  {
    title: 'Permissions and destructive actions cannot be an afterthought',
    description:
      'Exposing customer data and write actions safely requires reusing your existing auth and permission scopes, adding explicit human confirmation for risky changes, and logging every tool call.',
    icon: 'principle',
  },
];

export interface BuildDeliverable {
  number: string;
  title: string;
  description: string;
}

export const WHAT_WE_BUILD_ITEMS: readonly BuildDeliverable[] = [
  {
    number: '01',
    title: 'Task-shaped MCP tools, resources & prompts',
    description:
      'Clean tool schemas and descriptions mapped to the real jobs your customers want to complete — not a bloated 1:1 dump of every internal API endpoint.',
  },
  {
    number: '02',
    title: 'Your existing auth & least-privilege scopes',
    description:
      'OAuth or scoped API-key authentication wired directly to your existing authorization model so users only access what their account already permits.',
  },
  {
    number: '03',
    title: 'Human confirmation for write & destructive actions',
    description:
      'Read tools stay fast while state-changing or destructive operations require explicit review and confirmation before executing against live data.',
  },
  {
    number: '04',
    title: 'Structured errors, logging & observability',
    description:
      'Model-readable error messages, input validation, rate-limit handling, and audit logging so both AI clients and your engineering team can trace every call.',
  },
  {
    number: '05',
    title: 'Tested across Claude, ChatGPT & Cursor',
    description:
      'End-to-end verification against your sandbox in the AI clients your customers actually use, checking tool selection, edge cases, and failure recovery.',
  },
  {
    number: '06',
    title: 'Docs & clean handover in your own repo',
    description:
      'Production code pushed to your repository with deployment configuration, setup README, customer connection guide, and written async handover notes.',
  },
];

export interface TimelineStep {
  dayLabel: string;
  title: string;
  description: string;
}

export const SEVEN_DAY_TIMELINE: readonly TimelineStep[] = [
  {
    dayLabel: 'Day 0',
    title: 'Intake & fixed-price scope',
    description:
      'Review your API docs, auth model, target AI clients, and top customer use cases. You receive a written tool list, acceptance criteria, and fixed price before work starts.',
  },
  {
    dayLabel: 'Days 1–2',
    title: 'Tool design & auth wiring',
    description:
      'Design the MCP tool schemas, descriptions, permission scopes, and confirmation boundaries, then wire up OAuth or API-key authentication against your sandbox.',
  },
  {
    dayLabel: 'Days 3–5',
    title: 'Build & sandbox testing',
    description:
      'Implement the MCP server, structured error handling, validation, and audit logging, and run automated and manual tests against your sandbox API with written daily updates.',
  },
  {
    dayLabel: 'Day 6',
    title: 'Client testing in Claude, ChatGPT & Cursor',
    description:
      'Verify real user prompts across your target AI clients, tune tool descriptions for reliable selection, and confirm guardrails on write or destructive actions.',
  },
  {
    dayLabel: 'Day 7',
    title: 'Deployment, docs & async handover',
    description:
      'Deliver the finished codebase in your repository, deploy to your environment or client-owned endpoint, and hand over setup docs and customer connection guides.',
  },
];

export const TIMELINE_CLOCK_NOTE =
  'The 7-day Starter clock begins once intake, sandbox access, and written scope are agreed. Larger Standard builds receive their own fixed timeline in writing before work starts.';

export interface McpPackage {
  id: McpPackageId;
  name: string;
  price: number;
  priceUnit: 'one-time' | 'monthly';
  badge: string;
  timeline: string;
  summary: string;
  whoItsFor: string;
  included: readonly string[];
  notIncluded: readonly string[];
  pricingNote: string;
  ctaLabel: string;
  featured?: boolean;
}

export const MCP_PACKAGES: readonly McpPackage[] = [
  {
    id: 'starter',
    name: 'Starter',
    price: 1500,
    priceUnit: 'one-time',
    badge: '7-day MCP sprint',
    timeline: '7 days (starts once intake, sandbox access & scope are agreed)',
    summary:
      'A 7-day MCP server build with up to 8 read-only tools, API-key authentication, tests, and install guidance. Delivery starts once intake, sandbox, and written scope are agreed.',
    whoItsFor:
      'B2B SaaS teams with a documented REST or GraphQL API and sandbox account who want a focused, production MCP server shipped fast.',
    included: [
      'Up to 8 read-only tools for one product / API surface',
      'API-key authentication using your existing permissions',
      'Automated tests against your sandbox',
      'Install guidance, README, and async handover in your repo',
      '7-day delivery once intake, sandbox, and written scope are agreed',
    ],
    notIncluded: [
      'Rebuilding or redesigning your underlying SaaS product or core API',
      'Unconfirmed destructive actions without explicit human review',
      'Standing meetings — delivered async with crisp written updates',
    ],
    pricingNote: 'Fixed price agreed in writing before work starts. HST not included.',
    ctaLabel: 'Start Starter intake',
    featured: true,
  },
  {
    id: 'standard',
    name: 'Standard',
    price: 2900,
    priceUnit: 'one-time',
    badge: 'Broader MCP build',
    timeline: 'Fixed timeline agreed in writing at intake',
    summary:
      'A broader MCP server build with up to 12 tools, OAuth 2.1, human confirmation for writes, audit logging, rate-limit handling, and a marketplace/listing kit. Marketplace approval is not guaranteed.',
    whoItsFor:
      'B2B SaaS teams exposing multiple product workflows, resources, and prompt templates with tighter governance and multi-environment deployment.',
    included: [
      'Up to 12 MCP tools across your product workflows',
      'OAuth 2.1 authentication with your existing permissions',
      'Human confirmation before write actions execute',
      'Audit logging and rate-limit handling',
      'Marketplace/listing kit; listing approval is not guaranteed',
    ],
    notIncluded: [
      'Building a net-new backend API from scratch where no API exists yet',
      'Ongoing post-launch maintenance (covered under the Care plan)',
      'Standing status calls — all progress tracked in written async updates',
    ],
    pricingNote: 'Fixed price agreed in writing before work starts. HST not included.',
    ctaLabel: 'Scope a Standard build',
  },
  {
    id: 'care',
    name: 'Care',
    price: 249,
    priceUnit: 'monthly',
    badge: 'Ongoing MCP care plan',
    timeline: 'Monthly ongoing support after launch (terms agreed in writing)',
    summary:
      'Maintenance and compatibility updates for your MCP server, month-to-month. Cancel anytime, with no lock-in.',
    whoItsFor:
      'B2B SaaS teams running an MCP server in production who want dependable async maintenance without pulling core product engineers off roadmap work.',
    included: [
      'Client-compatibility updates as Claude, ChatGPT, Cursor, and the MCP spec evolve',
      'New tools and schema updates as your product API grows',
      'Periodic monitoring and error/tool-call log review',
      'Priority async support for bug fixes and protocol regressions',
      'Monthly written report covering changes, compatibility checks, and recommendations',
    ],
    notIncluded: [
      'Full SaaS application feature development outside the MCP layer',
      '24/7 pager / on-call SRE coverage unless separately agreed in writing',
      'Mandatory recurring calls — handled asynchronously with written reports',
    ],
    pricingNote: 'Month-to-month, cancel anytime, no lock-in. HST not included.',
    ctaLabel: 'Request Care plan',
  },
];

export const PACKAGE_SELECT_OPTIONS: readonly { value: PackageOptionValue; label: string }[] = [
  { value: 'starter', label: 'Starter — 7-day MCP sprint' },
  { value: 'standard', label: 'Standard — broader MCP build' },
  { value: 'care', label: 'Care — ongoing MCP care plan' },
  { value: 'unsure', label: 'Not sure yet — help me scope' },
];

export const SECURITY_PRIVACY_ITEMS: readonly { title: string; description: string }[] = [
  {
    title: 'Least-privilege tokens',
    description:
      'Scoped sandbox tokens during build and user-level permissions in production — never broad admin keys.',
  },
  {
    title: 'Secrets never in code or forms',
    description:
      'Credentials live strictly in your secret manager or environment variables, never committed to git or pasted into web forms.',
  },
  {
    title: 'Your repo, your cloud, your keys',
    description:
      'You own the source repository, deployment environment, and accounts. No black-box lock-in.',
  },
  {
    title: 'Audit logging & confirmations',
    description:
      'Every tool invocation can be logged cleanly, with explicit confirmation gates before destructive actions run.',
  },
  {
    title: 'Revoke access anytime & no model training',
    description:
      'Revoke Mentra’s sandbox or repo access immediately at handover. Your data and API schemas are never used to train models.',
  },
];

export const QUALIFICATION_FIT = {
  goodFit: [
    'B2B SaaS company with a documented REST or GraphQL API and working auth (OAuth or API keys)',
    'Can provide a sandbox or test account with realistic sample data for development and client testing',
    'Has 3–5 clear customer jobs users already want to run inside Claude, ChatGPT, or Cursor',
    'Prefers a fixed written scope and crisp async written updates over standing meetings',
    'Wants to own the resulting MCP codebase, cloud deployment, and credentials',
  ],
  notFit: [
    'No existing API yet, or core API endpoints are still undocumented and unbuilt',
    'Consumer app with no API or no clear external workflow for AI clients',
    'Looking for a full SaaS product build rather than an MCP layer over your API',
    'Requires on-site staff augmentation or daily live status meetings',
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
    title: 'MCP tool architecture & schema design',
    description:
      'Translate your product’s real user jobs into clean, composable MCP tools, resources, and prompts — with clear descriptions and bounded outputs that AI models call reliably.',
    icon: 'compass',
  },
  {
    title: 'Auth, permissions & confirmation guardrails',
    description:
      'Reuse your existing OAuth or scoped API-key authorization so every call respects user and tenant boundaries, with explicit confirmation flows before destructive actions.',
    icon: 'shield',
  },
  {
    title: 'Production build & multi-client testing',
    description:
      'Implement input validation, structured errors, rate-limit handling, and logging, then verify real prompts across Claude, ChatGPT, and Cursor against your sandbox.',
    icon: 'workflow',
  },
  {
    title: 'Client-owned deployment, docs & ongoing care',
    description:
      'Deliver code directly into your repository and cloud environment with setup READMEs and customer guides — plus optional ongoing Care as AI clients and your API evolve.',
    icon: 'drafting',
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
    title: 'Async intake & written fixed price',
    description:
      'Share your API docs URL, auth method, target AI clients, and top customer use cases via the intake form. We reply in writing with a concrete tool scope, timeline, and fixed price before work starts.',
  },
  {
    number: '2',
    title: 'Scoped build with written updates',
    description:
      'Once sandbox access and scope are agreed, we design the tools, wire auth and confirmations, build against your sandbox, and share concise written progress updates — no standing meetings required.',
  },
  {
    number: '3',
    title: 'Client testing & full repo handover',
    description:
      'We test end-to-end in Claude, ChatGPT, and Cursor, deploy to your environment or client-owned endpoint, and hand over clean code and documentation so your team owns everything.',
  },
];

export interface InsightPost {
  title: string;
  category: string;
  date: string;
  displayDate: string;
  excerpt: string;
  url: string;
  imageSrc: string;
  imageAlt: string;
  imageFit?: 'cover' | 'contain';
  imageBg?: 'white' | 'tint' | 'cream';
}

export const DAILY_INSIGHT_POSTS: readonly InsightPost[] = [
  {
    title: 'The agent kept asking. The server slowed it down.',
    category: 'Rate limits',
    date: '2026-12-30',
    displayDate: 'Dec 30, 2026',
    excerpt:
      'An AI agent in a retry loop can send rapid bursts of tool calls against your SaaS API. Enforcing per-tenant rate limits and returning clear retry guidance keeps both your backend and the agent steady.',
    url: 'https://www.linkedin.com/feed/update/urn:li:share:7544069862503981056?actorCompanyId=101736854',
    imageSrc: sitePath('/assets/post-2026-12-30-rate-limit.jpg'),
    imageAlt:
      'Editorial illustration of a long queue of blue search request cards approaching an amber turnstile under a raised stop-hand sign, letting one card pass at a time',
    imageFit: 'contain',
    imageBg: 'cream',
  },
  {
    title: 'Five checks before an agent uses your API',
    category: 'Tool design',
    date: '2026-12-29',
    displayDate: 'Dec 29, 2026',
    excerpt:
      'An API built for human developers is not automatically safe or clear for an AI agent. A five-point checklist for reviewing tool boundaries, schemas, and guardrails before exposing your API.',
    url: 'https://www.linkedin.com/feed/update/urn:li:ugcPost:7543706814694043648/?actorCompanyId=101736854',
    imageSrc: sitePath('/assets/post-2026-12-29-api-checks.png'),
    imageAlt:
      'Tuesday Checklist cover titled "Five checks before an agent uses your API" with Mentra Inc blue and amber geometric header and five checkmark icons',
    imageFit: 'contain',
    imageBg: 'tint',
  },
  {
    title: "The wrong customer's record should not exist.",
    category: 'Tenant isolation',
    date: '2026-12-28',
    displayDate: 'Dec 28, 2026',
    excerpt:
      "In a multi-tenant SaaS product, MCP tools should derive tenant boundaries from the authenticated session itself. Records outside the caller's tenant should never be queryable or leak through error messages.",
    url: 'https://www.linkedin.com/feed/update/urn:li:share:7543344780274126849/?actorCompanyId=101736854',
    imageSrc: sitePath('/assets/post-2026-12-28-tenant-isolation.jpg'),
    imageAlt:
      'Illustration of a blue filing cabinet holding amber customer folders beside an empty dashed outline cabinet, representing strict tenant isolation',
    imageFit: 'contain',
    imageBg: 'white',
  },
  {
    title: 'This week in one line: agents should ask first.',
    category: 'Permission & proof',
    date: '2026-12-27',
    displayDate: 'Dec 27, 2026',
    excerpt:
      'Fast read access and cautious write access belong together in production MCP servers. Before changing live customer data, an agent should ask for explicit confirmation and leave a clear audit trail.',
    url: 'https://www.linkedin.com/feed/update/urn:li:share:7542983178760835072/',
    imageSrc: sitePath('/assets/post-2026-12-27-agents-ask-first.jpg'),
    imageAlt:
      'Illustration of a path through three blue and amber security arches — a verified shield gate, a padlocked gate with a key, and an arch holding a sealed scroll',
    imageFit: 'contain',
    imageBg: 'white',
  },
  {
    title: 'The same write arrived twice. It applied once.',
    category: 'Retry safety',
    date: '2026-12-24',
    displayDate: 'Dec 24, 2026',
    excerpt:
      'AI clients and networks retry tool calls when timeouts or interruptions occur. Designing write tools with idempotency prevents a repeated request from creating duplicate records or double actions.',
    url: 'https://www.linkedin.com/feed/update/urn:li:share:7541895110536417280/?actorCompanyId=101736854',
    imageSrc: sitePath('/assets/post-2026-12-24-duplicate-write.jpg'),
    imageAlt:
      'Faceted editorial illustration of an amber receipt entering a blue vault guarded by a checkmark shield while a duplicate receipt is blocked by a striped barrier gate',
    imageFit: 'contain',
    imageBg: 'white',
  },
  {
    title: 'The agent tried to write. The server said no.',
    category: 'Confirmation gates',
    date: '2026-12-23',
    displayDate: 'Dec 23, 2026',
    excerpt:
      'Prompt instructions alone are not a dependable guardrail for state-changing actions. Server-side confirmation gates enforce approval rules even when an agent attempts a direct write.',
    url: 'https://www.linkedin.com/feed/update/urn:li:share:7541532408328888320?actorCompanyId=101736854',
    imageSrc: sitePath('/assets/post-2026-12-23-confirmation-gate.jpg'),
    imageAlt:
      'Illustration of a raised hand halting an amber cursor before it reaches a blue customer profile card, accompanied by a gold checkmark shield',
    imageFit: 'contain',
    imageBg: 'white',
  },
];

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: readonly FaqItem[] = [
  {
    id: 'faq-what-is-mcp',
    question: 'What is MCP (Model Context Protocol)?',
    answer:
      'Model Context Protocol (MCP) is an open standard that lets AI assistants securely connect to external software tools and data sources. Instead of pasting context by hand or maintaining one-off custom integrations for each assistant, an MCP server exposes your B2B SaaS API as well-described tools, resources, and prompts that compatible AI clients can discover and invoke safely.',
  },
  {
    id: 'faq-which-clients',
    question: 'Which AI clients will our MCP server work in?',
    answer:
      'We build to the standard MCP specification and test against Claude, ChatGPT, and Cursor (based on the clients you select at intake). Because each client evolves its own connection flow and UI behavior over time, we verify tool discovery, auth handshakes, and real prompts directly in your target clients before handover.',
  },
  {
    id: 'faq-what-do-you-need',
    question: 'What do you need from us to get started?',
    answer:
      'Three things: a link to your API documentation (OpenAPI/Swagger, GraphQL schema, or developer docs), a sandbox or test account with realistic sample data and a scoped token or OAuth test app, and your top 3–5 customer use cases. Never paste real API keys, passwords, or secrets into our web intake form — sandbox access is exchanged securely only after scope is agreed.',
  },
  {
    id: 'faq-auth-permissions',
    question: 'How do authentication and permissions work?',
    answer:
      'The MCP server reuses your existing authentication and authorization model — whether OAuth 2.0 or user-scoped API keys. Every tool call runs with the authenticated user’s existing permissions and tenant boundaries rather than a shared admin key, using least-privilege scopes for only the actions included in your agreed tool set.',
  },
  {
    id: 'faq-seven-days',
    question: 'Is the 7-day Starter timeline guaranteed?',
    answer:
      'The 7-day Starter clock starts once three prerequisites are in place: completed intake, working sandbox/test access, and written agreement on the fixed-price tool scope. If an API requires undocumented workarounds, missing endpoints, or multi-workflow depth, we will recommend a Standard build with its own clear fixed timeline agreed before work starts.',
  },
  {
    id: 'faq-fixed-price',
    question: 'How is the fixed price set?',
    answer:
      'After you submit the intake form with your API docs URL, auth type, target clients, and top use cases, we review the technical surface and send you a written scope (exact tools, auth approach, deliverables, and timeline) along with a firm fixed price. Nothing is billed and no work begins until you approve the written scope and price.',
  },
  {
    id: 'faq-hosting-ownership',
    question: 'Where is the MCP server hosted, and who owns the code and keys?',
    answer:
      'You own the code, repository, cloud environment, and all credentials. We deliver directly into your Git repository and deploy either to your existing cloud infrastructure or a dedicated hosted endpoint under an account you control. Once handed over, you can revoke Mentra’s sandbox and repository access immediately.',
  },
  {
    id: 'faq-destructive-actions',
    question: 'How do you handle write and destructive actions?',
    answer:
      'Read-only lookup tools stay fast, while state-changing or destructive actions (such as deleting records, issuing refunds, changing billing, or sending external messages) are scoped deliberately with strict input validation, clear preview outputs, and explicit human confirmation before execution — or omitted from the MCP server altogether if your security policy requires read-only access.',
  },
  {
    id: 'faq-care-plan',
    question: 'What does the Care plan cover?',
    answer:
      'Care is an optional ongoing monthly plan after launch. It covers MCP client-compatibility updates as Claude, ChatGPT, Cursor, and the MCP specification evolve, adding or updating tools as your API changes, periodic error and log review, priority async support, and a monthly written status report — at a fixed monthly price agreed in writing before starting.',
  },
  {
    id: 'faq-affiliation',
    question: 'Are you affiliated with Anthropic, OpenAI, or Cursor?',
    answer:
      'No. Mentra Inc is an independent engineering firm in Ottawa, Canada. Claude, ChatGPT, and Cursor are trademarks of their respective owners, and Mentra Inc is not affiliated with or endorsed by Anthropic, OpenAI, or Cursor.',
  },
];
