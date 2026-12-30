import { useState, type KeyboardEvent } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  ClipboardList,
  Code2,
  Copy,
  FileSearch,
  Lock,
  MessageSquare,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
  Terminal,
  Wrench,
  XCircle,
} from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { trackEvent } from '../lib/analytics';

type ClientId = 'claude' | 'chatgpt' | 'cursor';
type WriteDecision = 'pending' | 'approved' | 'declined';

interface ClientMeta {
  id: ClientId;
  label: string;
  transportNote: string;
  windowTitle: string;
}

const CLIENTS: readonly ClientMeta[] = [
  {
    id: 'claude',
    label: 'Claude',
    transportNote: 'Connected via remote MCP server (OAuth 2.0)',
    windowTitle: 'Claude · Northstar Desk MCP connected',
  },
  {
    id: 'chatgpt',
    label: 'ChatGPT',
    transportNote: 'Connected via MCP connector (OAuth 2.0)',
    windowTitle: 'ChatGPT · Northstar Desk MCP connected',
  },
  {
    id: 'cursor',
    label: 'Cursor',
    transportNote: 'Connected via MCP server config (scoped token)',
    windowTitle: 'Cursor · Northstar Desk MCP connected',
  },
];

interface StepMeta {
  index: number;
  shortLabel: string;
  title: string;
  summary: string;
}

const STEPS: readonly StepMeta[] = [
  {
    index: 0,
    shortLabel: '1. Prompt',
    title: 'Customer prompt inside the AI assistant',
    summary:
      'A support lead asks their AI assistant to check urgent tickets and escalate if an SLA is nearly breached.',
  },
  {
    index: 1,
    shortLabel: '2. Discovery',
    title: 'MCP tool discovery & schema selection',
    summary:
      'The assistant inspects the MCP server catalog and picks two scoped tools instead of guessing raw REST endpoints.',
  },
  {
    index: 2,
    shortLabel: '3. Read call',
    title: 'Scoped read tool call & structured response',
    summary:
      'The server validates arguments, checks the user’s OAuth scope, calls the Northstar Desk API, and returns clean bounded JSON.',
  },
  {
    index: 3,
    shortLabel: '4. Confirmation',
    title: 'Write action pauses for human confirmation',
    summary:
      'Because escalating a live ticket mutates state and notifies an owner, the MCP server stops for explicit user approval.',
  },
  {
    index: 4,
    shortLabel: '5. Answer & audit',
    title: 'Final answer & structured audit-log entry',
    summary:
      'The assistant delivers a grounded summary while your backend records actor, scope, decision, and outcome.',
  },
];

const USER_PROMPT =
  'Check open urgent tickets for Maplewood Logistics. If any SLA is under 2 hours, escalate the top ticket to Tier 2 and notify their account owner.';

const TOOL_CATALOG = [
  {
    name: 'get_account_tickets',
    access: 'Read-only',
    scope: 'tickets:read, accounts:read',
    confirmationRequired: false,
    description:
      'List open support tickets for a customer account filtered by priority and SLA window. Returns bounded ticket summaries.',
    schema: `{
  "account_query": "string (required)",
  "priority": "'low' | 'normal' | 'urgent'",
  "status": "'open' | 'pending' | 'closed'",
  "limit": "number (default 10, max 25)"
}`,
  },
  {
    name: 'escalate_ticket',
    access: 'Write · Confirmation gate',
    scope: 'tickets:write_escalate',
    confirmationRequired: true,
    description:
      'Escalate a single open ticket to Tier 2 support and optionally notify the assigned account owner. Requires explicit user confirmation.',
    schema: `{
  "ticket_id": "string (pattern: TKT-####)",
  "target_tier": "'tier_2' | 'tier_3'",
  "reason": "string (max 240 chars)",
  "notify_owner": "boolean"
}`,
  },
] as const;

const READ_CALL_ARGS = `{
  "account_query": "Maplewood Logistics",
  "priority": "urgent",
  "status": "open",
  "limit": 5
}`;

const READ_CALL_RESULT = `{
  "account": {
    "id": "acct_maplewood_042",
    "name": "Maplewood Logistics (Sample)",
    "owner": "Jordan Patel"
  },
  "tickets": [
    {
      "ticket_id": "TKT-4821",
      "subject": "Webhook retries stalled on invoice sync",
      "priority": "urgent",
      "tier": "tier_1",
      "sla_remaining_minutes": 48,
      "sla_breach_risk": true
    }
  ],
  "returned_count": 1,
  "truncated": false
}`;

const WRITE_CALL_ARGS = `{
  "ticket_id": "TKT-4821",
  "target_tier": "tier_2",
  "reason": "Urgent invoice sync issue with 48m remaining on SLA",
  "notify_owner": true
}`;

const MCP_SNIPPET = `server.registerTool(
  "escalate_ticket",
  {
    description:
      "Escalate a single open ticket to Tier 2/3 and optionally notify the account owner. Requires explicit user confirmation.",
    inputSchema: {
      ticket_id: z.string().regex(/^TKT-\\d{4}$/),
      target_tier: z.enum(["tier_2", "tier_3"]),
      reason: z.string().min(8).max(240),
      notify_owner: z.boolean().default(true),
    },
    annotations: {
      readOnlyHint: false,
      destructiveHint: false,
      idempotentHint: true,
    },
  },
  async (args, ctx) => {
    // 1. Enforce existing user OAuth scope (never a shared admin key)
    requireScope(ctx.user, "tickets:write_escalate");

    // 2. Require explicit confirmation before mutating live data
    const approved = await ctx.confirmAction({
      summary: \`Escalate \${args.ticket_id} to \${args.target_tier}\`,
      scope: "tickets:write_escalate",
    });

    if (!approved) {
      await auditLog(ctx, "escalate_ticket", args, "declined_by_user");
      return structuredResult({ status: "cancelled_by_user", mutated: false });
    }

    // 3. Call existing SaaS API using the user's scoped token
    const updated = await northstarApi.escalateTicket(ctx.user.token, args);
    await auditLog(ctx, "escalate_ticket", args, "approved_and_executed");
    return structuredResult({ status: "escalated", ticket: updated });
  }
);`;

const PROVES_ITEMS = [
  {
    icon: Lock,
    title: 'Auth & permissions reuse',
    description:
      'Every tool call executes under the signed-in user’s existing OAuth or API-key scopes — respecting tenant boundaries with zero shared admin keys.',
  },
  {
    icon: ShieldCheck,
    title: 'Confirmation guardrails',
    description:
      'Read tools stay fast while write or destructive actions pause for clear human approval, showing exact arguments and scope before anything runs.',
  },
  {
    icon: Terminal,
    title: 'Structured errors & bounded outputs',
    description:
      'Input schemas validate arguments up front, responses stay concise for AI context windows, and failures return structured recovery messages.',
  },
  {
    icon: ClipboardList,
    title: 'Audit logging out of the box',
    description:
      'Every invocation logs actor, client, tool name, scope used, confirmation decision, and final outcome for security review and debugging.',
  },
] as const;

export function McpInteractiveDemo() {
  const [selectedClient, setSelectedClient] = useState<ClientId>('claude');
  const [stepIndex, setStepIndex] = useState<number>(0);
  const [writeDecision, setWriteDecision] = useState<WriteDecision>('pending');
  const [copyState, setCopyState] = useState<'idle' | 'copied' | 'failed'>('idle');

  const clientMeta = CLIENTS.find((c) => c.id === selectedClient) ?? CLIENTS[0];
  const currentStep = STEPS[stepIndex];
  const effectiveDecision: 'approved' | 'declined' =
    writeDecision === 'declined' ? 'declined' : 'approved';

  const recordDemoRun = (action: string, step = stepIndex) => {
    trackEvent('demo_tool_run', {
      source: 'mcp_interactive_demo',
      action,
      step: step + 1,
      page: window.location.pathname,
      page_path: window.location.pathname,
    });
  };

  const selectStep = (step: number, action = 'step_select') => {
    if (step !== stepIndex) recordDemoRun(action, step);
    setStepIndex(step);
  };

  const selectClient = (clientId: ClientId) => {
    if (clientId !== selectedClient) recordDemoRun('client_select');
    setSelectedClient(clientId);
  };

  const handleClientTabKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const currentIndex = CLIENTS.findIndex((c) => c.id === selectedClient);
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      selectClient(CLIENTS[(currentIndex + 1) % CLIENTS.length].id);
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      selectClient(CLIENTS[(currentIndex - 1 + CLIENTS.length) % CLIENTS.length].id);
    }
  };

  const handleStepKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      selectStep(Math.min(STEPS.length - 1, stepIndex + 1), 'step_keyboard');
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      selectStep(Math.max(0, stepIndex - 1), 'step_keyboard');
    }
  };

  const handleApprove = () => {
    recordDemoRun('write_approved', 3);
    setWriteDecision('approved');
  };

  const handleDecline = () => {
    recordDemoRun('write_declined', 3);
    setWriteDecision('declined');
  };

  const handleReset = () => {
    recordDemoRun('replay', 0);
    setStepIndex(0);
    setWriteDecision('pending');
  };

  const handleCopySnippet = async () => {
    let success = false;
    if (navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(MCP_SNIPPET);
        success = true;
      } catch {
        success = false;
      }
    }

    if (!success) {
      try {
        const textarea = document.createElement('textarea');
        textarea.value = MCP_SNIPPET;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'fixed';
        textarea.style.left = '-9999px';
        textarea.style.top = '0';
        document.body.appendChild(textarea);
        textarea.focus();
        textarea.select();
        success = document.execCommand('copy');
        document.body.removeChild(textarea);
      } catch {
        success = false;
      }
    }

    setCopyState(success ? 'copied' : 'failed');
    window.setTimeout(() => setCopyState('idle'), 2500);
  };

  const auditLogJson = JSON.stringify(
    {
      timestamp: '2026-12-21T14:22:18Z',
      actor: 'maya.chen@northstardesk.example',
      tenant_id: 'org_northstar_sample',
      client: clientMeta.label,
      tools_invoked: ['get_account_tickets', 'escalate_ticket'],
      scopes_verified: ['tickets:read', 'accounts:read', 'tickets:write_escalate'],
      target_resource: 'TKT-4821',
      confirmation_gate: effectiveDecision === 'approved' ? 'approved_by_user' : 'declined_by_user',
      outcome:
        effectiveDecision === 'approved'
          ? 'ticket_escalated_tier_2_owner_notified'
          : 'no_write_executed',
    },
    null,
    2
  );

  const liveAnnouncement = `Step ${stepIndex + 1} of ${STEPS.length}: ${currentStep.title} in ${clientMeta.label}.${
    stepIndex === 3 && writeDecision !== 'pending'
      ? ` Write action ${writeDecision}.`
      : stepIndex === 4
        ? ` Showing ${effectiveDecision} outcome and audit log.`
        : ''
  }${
    copyState === 'copied'
      ? ' MCP TypeScript snippet copied to clipboard.'
      : copyState === 'failed'
        ? ' Clipboard copy unavailable; please select and copy the code snippet manually.'
        : ''
  }`;

  return (
    <div className="space-y-12">
      {/* Main Interactive Simulator Card */}
      <div className="overflow-hidden rounded-[24px] border-2 border-[#20A4E2] bg-[#FFFFFF]">
        {/* Top Banner Notice: Fictional Sample Data */}
        <div className="flex flex-wrap items-center justify-between gap-3 bg-[#FFBF23] px-5 py-3.5 text-[#000000] sm:px-7">
          <p className="text-xs font-bold leading-[1.5] sm:text-sm">
            Sample data — simulated MCP tool calls, nothing is sent anywhere.
          </p>
          <span className="inline-flex items-center rounded-full bg-[#0B1F3A] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#FFFFFF]">
            Fictional API: Northstar Desk (CRM / Helpdesk)
          </span>
        </div>

        {/* Client Selector Bar + Session Info */}
        <div className="border-b border-[#EAF4FD] bg-[#0B1F3A] px-5 py-4 text-[#FFFFFF] sm:px-7">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="mb-2 text-[11px] font-bold uppercase tracking-wider text-[#56C2F0]">
                Choose AI client view (nominative examples)
              </p>
              <div
                role="tablist"
                aria-label="Simulated AI assistant client"
                onKeyDown={handleClientTabKeyDown}
                className="inline-flex flex-wrap gap-2"
              >
                {CLIENTS.map((client) => {
                  const active = client.id === selectedClient;
                  return (
                    <button
                      key={client.id}
                      id={`mcp-client-tab-${client.id}`}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      aria-controls="mcp-demo-panel"
                      onClick={() => selectClient(client.id)}
                      className={`min-h-[40px] cursor-pointer rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-wider transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFBF23] ${
                        active
                          ? 'bg-[#FFBF23] text-[#000000]'
                          : 'border border-[#20A4E2]/50 bg-[#122B4D] text-[#FFFFFF] hover:border-[#FFBF23]'
                      }`}
                    >
                      {client.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="text-left md:text-right">
              <p className="text-xs font-bold text-[#EAF4FD]">{clientMeta.windowTitle}</p>
              <p className="mt-0.5 text-xs text-[#56C2F0]">{clientMeta.transportNote}</p>
              <p className="mt-0.5 text-[11px] text-[#EAF4FD]/75">
                Signed in as{' '}
                <code className="font-mono text-[#FFBF23]">maya.chen@northstardesk.example</code>
              </p>
            </div>
          </div>
        </div>

        {/* 5-Step Clickable Progress Bar */}
        <div
          role="navigation"
          aria-label="MCP walkthrough steps"
          onKeyDown={handleStepKeyDown}
          className="border-b border-[#20A4E2]/25 bg-[#EAF4FD] px-4 py-3.5 sm:px-7"
        >
          <ol className="grid grid-cols-2 gap-2 sm:grid-cols-5">
            {STEPS.map((step) => {
              const isCurrent = step.index === stepIndex;
              const isVisited = step.index < stepIndex;
              return (
                <li key={step.shortLabel}>
                  <button
                    type="button"
                    onClick={() => selectStep(step.index)}
                    aria-current={isCurrent ? 'step' : undefined}
                    className={`flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-1.5 rounded-xl px-2.5 py-2 text-center text-xs font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B1F3A] ${
                      isCurrent
                        ? 'bg-[#20A4E2] text-[#FFFFFF]'
                        : isVisited
                          ? 'border border-[#20A4E2] bg-[#FFFFFF] text-[#0B1F3A] hover:bg-[#FFBF23]'
                          : 'border border-transparent bg-[#FFFFFF]/80 text-[#000000]/80 hover:border-[#20A4E2] hover:bg-[#FFFFFF]'
                    }`}
                  >
                    {isVisited && <Check className="h-3.5 w-3.5 shrink-0 text-[#20A4E2]" aria-hidden="true" />}
                    <span className="truncate">{step.shortLabel}</span>
                  </button>
                </li>
              );
            })}
          </ol>
        </div>

        {/* Accessible screen-reader announcement for step/decision changes */}
        <div role="status" aria-live="polite" className="sr-only">
          {liveAnnouncement}
        </div>

        {/* Active Step Canvas */}
        <div
          id="mcp-demo-panel"
          role="tabpanel"
          aria-labelledby={`mcp-client-tab-${selectedClient}`}
          className="p-5 sm:p-8"
        >
          <div className="mb-6 flex flex-wrap items-start justify-between gap-4 border-b border-[#EAF4FD] pb-5">
            <div className="max-w-3xl">
              <p className="mb-1 text-xs font-bold uppercase tracking-wider text-[#20A4E2]">
                Step {stepIndex + 1} of {STEPS.length} · {clientMeta.label} view
              </p>
              <h3 className="text-2xl font-black leading-[1.25] tracking-tight text-[#000000] sm:text-[1.7rem]">
                {currentStep.title}
              </h3>
              <p className="mt-2 text-sm leading-[1.75] text-[#000000] sm:text-base">
                {currentStep.summary}
              </p>
            </div>

            <button
              type="button"
              onClick={handleReset}
              className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-full border border-[#20A4E2] px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#0B1F3A] transition-colors hover:bg-[#EAF4FD]"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Restart</span>
            </button>
          </div>

          {/* STEP 1: PROMPT */}
          {stepIndex === 0 && (
            <div className="grid gap-6 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <div className="rounded-2xl border border-[#20A4E2] bg-[#EAF4FD] p-5 sm:p-6">
                  <div className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0B1F3A]">
                    <MessageSquare className="h-4 w-4 text-[#20A4E2]" aria-hidden="true" />
                    <span>Customer prompt in {clientMeta.label}</span>
                  </div>
                  <p className="rounded-xl bg-[#FFFFFF] p-4 text-base font-bold leading-[1.7] text-[#000000] sm:text-[17px]">
                    &ldquo;{USER_PROMPT}&rdquo;
                  </p>
                  <p className="mt-4 text-sm leading-[1.7] text-[#000000]">
                    Instead of switching tabs, logging into a dashboard, filtering tickets, and
                    copy-pasting context by hand, the user stays inside {clientMeta.label} where
                    they are already working.
                  </p>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="h-full rounded-2xl bg-[#0B1F3A] p-5 text-[#FFFFFF] sm:p-6">
                  <p className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#FFBF23]">
                    <Lock className="h-4 w-4" aria-hidden="true" />
                    <span>Active MCP session context</span>
                  </p>
                  <dl className="space-y-3 text-sm leading-[1.6]">
                    <div>
                      <dt className="text-[11px] font-bold uppercase tracking-wider text-[#56C2F0]">
                        Authenticated user
                      </dt>
                      <dd className="font-mono text-[#FFFFFF]">maya.chen@northstardesk.example</dd>
                    </div>
                    <div>
                      <dt className="text-[11px] font-bold uppercase tracking-wider text-[#56C2F0]">
                        Existing OAuth scopes granted
                      </dt>
                      <dd className="mt-1 flex flex-wrap gap-1.5">
                        {['tickets:read', 'accounts:read', 'tickets:write_escalate'].map(
                          (scope) => (
                            <span
                              key={scope}
                              className="rounded-md bg-[#122B4D] px-2 py-0.5 font-mono text-xs text-[#FFBF23]"
                            >
                              {scope}
                            </span>
                          )
                        )}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[11px] font-bold uppercase tracking-wider text-[#56C2F0]">
                        Disallowed actions
                      </dt>
                      <dd className="text-[#EAF4FD]/90">
                        Billing changes, account deletion, and admin endpoints are not exposed and
                        cannot be invoked.
                      </dd>
                    </div>
                  </dl>
                </div>
              </div>
            </div>
          )}

          {/* STEP 2: TOOL DISCOVERY & SELECTION */}
          {stepIndex === 1 && (
            <div className="space-y-5">
              <div className="rounded-2xl bg-[#EAF4FD] px-5 py-4 text-sm leading-[1.7] text-[#000000]">
                <strong className="font-bold text-[#0B1F3A]">{clientMeta.label}</strong> queries{' '}
                <code className="rounded bg-[#FFFFFF] px-1.5 py-0.5 font-mono text-xs font-bold text-[#20A4E2]">
                  tools/list
                </code>{' '}
                on the Northstar Desk MCP server and selects two task-shaped tools matching the
                customer&apos;s request:
              </div>

              <div className="grid gap-6 lg:grid-cols-2">
                {TOOL_CATALOG.map((tool) => (
                  <div
                    key={tool.name}
                    className="flex h-full flex-col justify-between rounded-2xl border border-[#20A4E2] bg-[#FFFFFF] p-5"
                  >
                    <div>
                      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 font-mono text-sm font-bold text-[#0B1F3A]">
                          <Wrench className="h-4 w-4 text-[#20A4E2]" aria-hidden="true" />
                          <span>{tool.name}</span>
                        </span>
                        <span
                          className={`rounded-full px-3 py-0.5 text-[11px] font-bold uppercase tracking-wider ${
                            tool.confirmationRequired
                              ? 'bg-[#FFBF23] text-[#000000]'
                              : 'bg-[#EAF4FD] text-[#0B1F3A]'
                          }`}
                        >
                          {tool.access}
                        </span>
                      </div>

                      <p className="mb-3 text-sm leading-[1.7] text-[#000000]">
                        {tool.description}
                      </p>

                      <p className="mb-3 text-xs font-bold text-[#20A4E2]">
                        Required scope: <code className="font-mono text-[#0B1F3A]">{tool.scope}</code>
                      </p>
                    </div>

                    <div className="rounded-xl bg-[#0B1F3A] p-4 text-[#EAF4FD]">
                      <p className="mb-2 text-[11px] font-bold uppercase tracking-wider text-[#56C2F0]">
                        Input schema
                      </p>
                      <pre className="overflow-x-auto font-mono text-xs leading-[1.6]">
                        <code>{tool.schema}</code>
                      </pre>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* STEP 3: READ TOOL CALL */}
          {stepIndex === 2 && (
            <div className="grid gap-6 lg:grid-cols-2">
              <div className="flex flex-col rounded-2xl bg-[#0B1F3A] p-5 text-[#FFFFFF]">
                <div className="mb-3 flex items-center justify-between gap-2">
                  <span className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#56C2F0]">
                    <FileSearch className="h-4 w-4 text-[#FFBF23]" aria-hidden="true" />
                    <span>Tool call · get_account_tickets</span>
                  </span>
                  <span className="rounded-full bg-[#122B4D] px-2.5 py-0.5 font-mono text-[11px] text-[#56C2F0]">
                    scope: tickets:read ✓
                  </span>
                </div>
                <pre className="flex-1 overflow-x-auto rounded-xl bg-[#122B4D] p-4 font-mono text-xs leading-[1.65] text-[#EAF4FD]">
                  <code>{READ_CALL_ARGS}</code>
                </pre>
                <p className="mt-4 text-xs leading-[1.65] text-[#EAF4FD]/85">
                  Read-only lookup runs immediately against your API using Maya&apos;s scoped token.
                  No confirmation friction for safe reads.
                </p>
              </div>

              <div className="flex flex-col rounded-2xl border border-[#20A4E2] bg-[#EAF4FD] p-5">
                <div className="mb-3 flex items-center justify-between gap-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#0B1F3A]">
                    Structured JSON result (200 OK)
                  </span>
                  <span className="rounded-full bg-[#20A4E2] px-2.5 py-0.5 text-[11px] font-bold uppercase text-[#FFFFFF]">
                    Bounded output
                  </span>
                </div>
                <pre className="flex-1 overflow-x-auto rounded-xl bg-[#0B1F3A] p-4 font-mono text-xs leading-[1.65] text-[#EAF4FD]">
                  <code>{READ_CALL_RESULT}</code>
                </pre>
                <p className="mt-4 text-xs font-bold leading-[1.6] text-[#0B1F3A]">
                  Finding: Ticket <code className="font-mono">TKT-4821</code> has 48 minutes left on
                  SLA (under the 2-hour threshold), so {clientMeta.label} prepares the escalation
                  tool call next.
                </p>
              </div>
            </div>
          )}

          {/* STEP 4: WRITE ACTION & CONFIRMATION GATE */}
          {stepIndex === 3 && (
            <div className="grid gap-6 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <div className="h-full rounded-2xl border-2 border-[#FFBF23] bg-[#0B1F3A] p-5 text-[#FFFFFF] sm:p-6">
                  <div className="mb-3 flex items-start gap-2.5">
                    <ShieldAlert
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#FFBF23]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-[#FFBF23]">
                        Confirmation required before execution
                      </p>
                      <h4 className="mt-1 text-lg font-black text-[#FFFFFF]">
                        Paused: <code className="font-mono text-[#56C2F0]">escalate_ticket</code>
                      </h4>
                    </div>
                  </div>

                  <p className="mb-4 text-sm leading-[1.7] text-[#EAF4FD]">
                    This action updates a live customer ticket and emails account owner{' '}
                    <strong className="font-bold text-[#FFFFFF]">Jordan Patel</strong>. Scope
                    checked:{' '}
                    <code className="rounded bg-[#122B4D] px-1.5 py-0.5 font-mono text-xs text-[#FFBF23]">
                      tickets:write_escalate
                    </code>
                    .
                  </p>

                  <pre className="mb-5 overflow-x-auto rounded-xl bg-[#122B4D] p-4 font-mono text-xs leading-[1.65] text-[#EAF4FD]">
                    <code>{WRITE_CALL_ARGS}</code>
                  </pre>

                  <div className="flex flex-col gap-3 sm:flex-row">
                    <button
                      type="button"
                      onClick={handleApprove}
                      className={`inline-flex min-h-[46px] flex-1 cursor-pointer items-center justify-center gap-2 rounded-full px-5 py-2.5 text-xs font-bold uppercase tracking-wider transition-colors ${
                        writeDecision === 'approved'
                          ? 'bg-[#FFBF23] text-[#000000] ring-2 ring-[#FFFFFF]'
                          : 'bg-[#20A4E2] text-[#FFFFFF] hover:bg-[#FFBF23] hover:text-[#000000]'
                      }`}
                    >
                      <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>Approve escalation</span>
                    </button>

                    <button
                      type="button"
                      onClick={handleDecline}
                      className={`inline-flex min-h-[46px] flex-1 cursor-pointer items-center justify-center gap-2 rounded-full border px-5 py-2.5 text-xs font-bold uppercase tracking-wider transition-colors ${
                        writeDecision === 'declined'
                          ? 'border-[#FFBF23] bg-[#FFFFFF] text-[#000000]'
                          : 'border-[#56C2F0]/60 bg-transparent text-[#FFFFFF] hover:border-[#FFFFFF] hover:bg-[#122B4D]'
                      }`}
                    >
                      <XCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>Decline action</span>
                    </button>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="flex h-full flex-col justify-between rounded-2xl border border-[#20A4E2] bg-[#EAF4FD] p-5 sm:p-6">
                  <div>
                    <p className="mb-2 text-xs font-bold uppercase tracking-wider text-[#20A4E2]">
                      Gate simulation result
                    </p>
                    {writeDecision === 'pending' && (
                      <div className="space-y-3">
                        <h4 className="text-xl font-black text-[#000000]">
                          Waiting for your decision
                        </h4>
                        <p className="text-sm leading-[1.75] text-[#000000] sm:text-base">
                          Click <strong className="font-bold">Approve escalation</strong> or{' '}
                          <strong className="font-bold">Decline action</strong> on the left to see
                          how the MCP server handles both paths cleanly — zero accidental mutations
                          happen while paused.
                        </p>
                        <div className="rounded-xl bg-[#FFFFFF] p-4 text-xs leading-[1.7] text-[#000000]">
                          <p className="font-bold text-[#0B1F3A]">What happens on each choice:</p>
                          <ul className="mt-2 space-y-1.5">
                            <li>
                              • <strong>Approve:</strong> Executes <code>escalate_ticket</code> via
                              Maya&apos;s scoped token, returns <code>200 OK</code>, logs approval.
                            </li>
                            <li>
                              • <strong>Decline:</strong> Aborts cleanly with zero API write,
                              returns structured <code>cancelled_by_user</code>, logs decline.
                            </li>
                          </ul>
                        </div>
                      </div>
                    )}

                    {writeDecision === 'approved' && (
                      <div className="space-y-3">
                        <div className="inline-flex items-center gap-2 rounded-full bg-[#20A4E2] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#FFFFFF]">
                          <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                          <span>Approved · Write executed (200 OK)</span>
                        </div>
                        <h4 className="text-xl font-black text-[#000000]">
                          Ticket TKT-4821 escalated to Tier 2
                        </h4>
                        <pre className="overflow-x-auto rounded-xl bg-[#0B1F3A] p-4 font-mono text-xs leading-[1.65] text-[#EAF4FD]">
                          <code>{`{
  "status": "escalated",
  "ticket_id": "TKT-4821",
  "new_tier": "tier_2",
  "owner_notified": "Jordan Patel",
  "mutated": true
}`}</code>
                        </pre>
                      </div>
                    )}

                    {writeDecision === 'declined' && (
                      <div className="space-y-3">
                        <div className="inline-flex items-center gap-2 rounded-full bg-[#000000] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#FFFFFF]">
                          <XCircle className="h-4 w-4 text-[#FFBF23]" aria-hidden="true" />
                          <span>Declined · Zero changes made</span>
                        </div>
                        <h4 className="text-xl font-black text-[#000000]">
                          Write safely cancelled — ticket untouched
                        </h4>
                        <pre className="overflow-x-auto rounded-xl bg-[#0B1F3A] p-4 font-mono text-xs leading-[1.65] text-[#EAF4FD]">
                          <code>{`{
  "status": "cancelled_by_user",
  "ticket_id": "TKT-4821",
  "mutated": false,
  "message": "Escalation aborted by user confirmation gate."
}`}</code>
                        </pre>
                      </div>
                    )}
                  </div>

                  {writeDecision !== 'pending' && (
                    <div className="mt-5">
                      <button
                        type="button"
                        onClick={() => selectStep(4, 'view_audit_log')}
                        className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full bg-[#20A4E2] px-5 py-2 text-xs font-bold uppercase tracking-wider text-[#FFFFFF] transition-colors hover:bg-[#000000]"
                      >
                        <span>View final answer &amp; audit log</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* STEP 5: FINAL ANSWER & AUDIT LOG */}
          {stepIndex === 4 && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-[#EAF4FD] px-5 py-3.5">
                <p className="text-xs font-bold uppercase tracking-wider text-[#0B1F3A]">
                  Showing outcome for:{' '}
                  <span className="text-[#20A4E2]">
                    {effectiveDecision === 'approved' ? 'Approved write action' : 'Declined write action'}
                  </span>
                </p>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleApprove}
                    className={`min-h-[36px] cursor-pointer rounded-full px-3.5 py-1 text-xs font-bold transition-colors ${
                      effectiveDecision === 'approved'
                        ? 'bg-[#20A4E2] text-[#FFFFFF]'
                        : 'bg-[#FFFFFF] text-[#000000] hover:bg-[#FFBF23]'
                    }`}
                  >
                    Preview Approved
                  </button>
                  <button
                    type="button"
                    onClick={handleDecline}
                    className={`min-h-[36px] cursor-pointer rounded-full px-3.5 py-1 text-xs font-bold transition-colors ${
                      effectiveDecision === 'declined'
                        ? 'bg-[#000000] text-[#FFFFFF]'
                        : 'bg-[#FFFFFF] text-[#000000] hover:bg-[#FFBF23]'
                    }`}
                  >
                    Preview Declined
                  </button>
                </div>
              </div>

              <div className="grid gap-6 lg:grid-cols-2">
                <div className="rounded-2xl border border-[#20A4E2] bg-[#FFFFFF] p-5 sm:p-6">
                  <p className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#20A4E2]">
                    <MessageSquare className="h-4 w-4" aria-hidden="true" />
                    <span>Final answer in {clientMeta.label}</span>
                  </p>
                  {effectiveDecision === 'approved' ? (
                    <div className="space-y-3 text-sm leading-[1.8] text-[#000000] sm:text-base">
                      <p>
                        I checked open urgent tickets for <strong>Maplewood Logistics (Sample)</strong>{' '}
                        and found one SLA-critical ticket:
                      </p>
                      <ul className="space-y-1.5 rounded-xl bg-[#EAF4FD] p-4 text-sm">
                        <li>
                          <strong>Ticket:</strong> TKT-4821 — Webhook retries stalled on invoice sync
                        </li>
                        <li>
                          <strong>SLA remaining:</strong> 48 minutes (under 2-hour threshold)
                        </li>
                        <li>
                          <strong>Action taken (approved):</strong> Escalated to{' '}
                          <strong>Tier 2</strong> and notified account owner{' '}
                          <strong>Jordan Patel</strong>.
                        </li>
                      </ul>
                    </div>
                  ) : (
                    <div className="space-y-3 text-sm leading-[1.8] text-[#000000] sm:text-base">
                      <p>
                        I checked open urgent tickets for <strong>Maplewood Logistics (Sample)</strong>{' '}
                        and found ticket <strong>TKT-4821</strong> (48 minutes remaining on SLA).
                      </p>
                      <p className="rounded-xl bg-[#FFBF23]/35 p-4 text-sm font-bold text-[#000000]">
                        Per your confirmation decision, I did not escalate the ticket or notify
                        Jordan Patel. No changes were made in Northstar Desk.
                      </p>
                    </div>
                  )}
                </div>

                <div className="rounded-2xl bg-[#0B1F3A] p-5 text-[#FFFFFF] sm:p-6">
                  <div className="mb-3 flex items-center justify-between gap-2">
                    <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#FFBF23]">
                      <ClipboardList className="h-4 w-4" aria-hidden="true" />
                      <span>Server-side audit log entry</span>
                    </p>
                    <span className="rounded-full bg-[#122B4D] px-2.5 py-0.5 font-mono text-[11px] text-[#56C2F0]">
                      JSON · immutable
                    </span>
                  </div>
                  <pre className="overflow-x-auto rounded-xl bg-[#122B4D] p-4 font-mono text-xs leading-[1.65] text-[#EAF4FD]">
                    <code>{auditLogJson}</code>
                  </pre>
                </div>
              </div>
            </div>
          )}

          {/* Step Footer Navigation Controls */}
          <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-[#EAF4FD] pt-5">
            <button
              type="button"
              onClick={() => selectStep(Math.max(0, stepIndex - 1), 'step_previous')}
              disabled={stepIndex === 0}
              className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full border border-[#20A4E2] px-5 py-2 text-xs font-bold uppercase tracking-wider text-[#0B1F3A] transition-colors hover:bg-[#EAF4FD] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Previous step</span>
            </button>

            <p className="text-xs text-[#000000]/75">
              Tip: click any step above or use left/right arrow keys on the step bar.
            </p>

            {stepIndex < STEPS.length - 1 ? (
              <button
                type="button"
                onClick={() => selectStep(Math.min(STEPS.length - 1, stepIndex + 1), 'step_next')}
                className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full bg-[#20A4E2] px-6 py-2 text-xs font-bold uppercase tracking-wider text-[#FFFFFF] transition-colors hover:bg-[#000000]"
              >
                <span>Next: {STEPS[stepIndex + 1].shortLabel}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            ) : (
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full bg-[#FFBF23] px-6 py-2 text-xs font-bold uppercase tracking-wider text-[#000000] transition-colors hover:bg-[#000000] hover:text-[#FFFFFF]"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                <span>Replay walkthrough</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Nominative non-affiliation note */}
      <p className="text-xs leading-[1.7] text-[#000000]/75">
        {SITE_CONFIG.trademarkDisclaimer} Northstar Desk and Maplewood Logistics are fictional
        sample names created solely for this browser walkthrough.
      </p>

      {/* Code Snippet + What This Proves */}
      <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
        {/* Short MCP Tool-Definition Code Snippet */}
        <div className="lg:col-span-7">
          <div className="overflow-hidden rounded-[24px] bg-[#0B1F3A] text-[#FFFFFF]">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#20A4E2]/30 px-5 py-4 sm:px-6">
              <div className="flex items-center gap-2">
                <Code2 className="h-4 w-4 text-[#FFBF23]" aria-hidden="true" />
                <h3 className="text-sm font-bold uppercase tracking-wider text-[#FFFFFF]">
                  Sample MCP tool definition (TypeScript)
                </h3>
              </div>
              <button
                type="button"
                onClick={handleCopySnippet}
                className="inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-full border border-[#20A4E2]/60 bg-[#122B4D] px-3.5 py-1 text-xs font-bold text-[#EAF4FD] transition-colors hover:border-[#FFBF23] hover:text-[#FFBF23]"
              >
                {copyState === 'copied' ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#FFBF23]" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : copyState === 'failed' ? (
                  <>
                    <Copy className="h-3.5 w-3.5 text-[#FFBF23]" aria-hidden="true" />
                    <span>Select &amp; press Ctrl/Cmd+C</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Copy snippet</span>
                  </>
                )}
              </button>
            </div>
            <pre className="overflow-x-auto p-5 font-mono text-xs leading-[1.7] text-[#EAF4FD] sm:p-6">
              <code>{MCP_SNIPPET}</code>
            </pre>
          </div>
        </div>

        {/* What This Proves Summary */}
        <div className="lg:col-span-5">
          <div className="rounded-[24px] border border-[#20A4E2] bg-[#EAF4FD] p-6 sm:p-7">
            <p className="mb-1 text-xs font-bold uppercase tracking-wider text-[#20A4E2]">
              Production architecture
            </p>
            <h3 className="mb-5 text-2xl font-black leading-[1.25] tracking-tight text-[#000000]">
              What this walkthrough proves
            </h3>
            <ul className="space-y-4">
              {PROVES_ITEMS.map((item) => {
                const Icon = item.icon;
                return (
                  <li key={item.title} className="flex items-start gap-3.5 rounded-2xl bg-[#FFFFFF] p-4">
                    <span
                      className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#0B1F3A] text-[#FFBF23]"
                      aria-hidden="true"
                    >
                      <Icon className="h-4 w-4" />
                    </span>
                    <div>
                      <h4 className="text-base font-bold leading-[1.3] text-[#000000]">
                        {item.title}
                      </h4>
                      <p className="mt-1 text-sm leading-[1.65] text-[#000000]">
                        {item.description}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
