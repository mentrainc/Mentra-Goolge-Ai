/**
 * Business-level content and SEO metadata for the Mentra Inc /demos index
 * and its four dedicated niche demo sub-pages.
 *
 * Copy policy: high-level working agreements and measurable pilot outcomes only —
 * never include prompts, model/tool names, APIs, code, or implementation recipes,
 * and never invent client names, testimonials, or claimed percentage savings.
 */

export type DemoSlug =
  | 'cafe-prep'
  | 'tire-store'
  | 'dental-intake'
  | 'property-maintenance';

export const DEMO_DISCLAIMER_FULL =
  'Demo only — sample data. Outputs are drafts for human review and approval — nothing is ordered, booked, sent, dispatched, or charged automatically.';

export interface DemoSetupGroup {
  label: string;
  detail: string;
}

export interface DemoDefinition {
  slug: DemoSlug;
  order: number;
  nicheLabel: string;
  routePath: string;
  name: string;
  shortLabel: string;
  seoTitle: string;
  seoDescription: string;
  canonicalUrl: string;
  deployedUrl: string;
  heroPromise: string;
  indexProblem: string;
  indexOutcome: string;
  step1Problem: {
    intro: string;
    points: readonly string[];
  };
  step2Setup: {
    intro: string;
    agreements: readonly DemoSetupGroup[];
  };
  step3Guardrails: {
    humanChecks: readonly string[];
    neverAutonomous: readonly string[];
    escalateWhen: readonly string[];
  };
  step4Result: {
    expectedOutcome: string;
    metricsNote: string;
    metrics: readonly string[];
  };
  pilotCtaHeading: string;
  pilotCtaBody: string;
}

export const DEMO_LIST: readonly DemoDefinition[] = [
  {
    slug: 'cafe-prep',
    order: 1,
    nicheLabel: 'Cafés & coffee shops',
    routePath: '/demos/cafe-prep',
    name: 'Café Prep & Ordering Assistant',
    shortLabel: 'Café Prep & Ordering',
    seoTitle: 'Café Prep & Ordering Assistant Demo | Mentra Inc',
    seoDescription:
      'See how a café turns recent sales, weather, stock counts, and par levels into a morning prep list and draft supplier order for manager approval.',
    canonicalUrl: 'https://www.mentrainc.ca/demos/cafe-prep',
    deployedUrl: 'https://mentra-demos.pages.dev/cafe-prep',
    heroPromise:
      'Turn recent sales, day-of-week patterns, weather, and current stock counts into a clear morning prep list, par-level check, and draft supplier order — ready for the manager to review before anything is prepped or ordered.',
    indexProblem:
      'Morning prep guesswork, rushed stock counts, and last-minute supplier orders lead to avoidable food waste or mid-rush stockouts.',
    indexOutcome:
      'Baseline and measure food waste, stockouts, morning prep planning time, and supplier order accuracy.',
    step1Problem: {
      intro:
        'Before opening, café managers and lead baristas juggle pastry counts, milk and bean par levels, and supplier cut-off times while the first rush is already lining up.',
      points: [
        'Prep quantities often rely on memory or rough guesswork rather than recent day-of-week sales and the day’s weather.',
        'Stock counts get scribbled on clipboards or group chats, making it easy to over-order perishables or miss a low-stock item until midday.',
        'Supplier orders are assembled under time pressure, leading to either end-of-day food waste or frustrating stockouts on popular items.',
      ],
    },
    step2Setup: {
      intro:
        'Before piloting a prep and ordering workflow in a real café, we sit down with the owner or manager and agree on four practical business rules.',
      agreements: [
        {
          label: 'Agreed inputs',
          detail:
            'Recent daily sales by item, day of the week and local weather context, current on-hand stock count, and your shop’s agreed par levels and supplier cut-offs.',
        },
        {
          label: 'What a good output contains',
          detail:
            'A clean morning prep list by station, a clear par-level check flagging low or excess items, and an editable draft supplier order grouped by vendor.',
        },
        {
          label: 'Clear boundaries',
          detail:
            'No supplier order is ever placed, emailed, or paid automatically, and all food-safety, expiry, and allergen decisions stay strictly with staff.',
        },
        {
          label: 'Who reviews',
          detail:
            'The café manager or shift lead checks quantities against physical shelves, adjusts for local events, and approves every prep sheet and vendor order.',
        },
      ],
    },
    step3Guardrails: {
      humanChecks: [
        'Verify physical stock on hand, freshness, and shelf-life dates before finalizing the prep sheet.',
        'Confirm food-safety handling, allergen separation, and ingredient substitutions directly with kitchen or bar staff.',
        'Review every draft supplier order quantity, pack size, and delivery date before submitting it yourself.',
      ],
      neverAutonomous: [
        'Never submit a supplier order, send a purchase email, or authorize a vendor payment automatically.',
        'Never override food-safety, shelf-life, or allergen rules.',
        'Never change recipes, par levels, or supplier minimums without explicit manager approval.',
      ],
      escalateWhen: [
        'A supplier is out of a core item or a delivery arrives short or damaged.',
        'A local festival, holiday, catering order, or sudden weather shift breaks normal sales patterns.',
        'Physical stock counts differ significantly from recent sales or spoilage logs.',
      ],
    },
    step4Result: {
      expectedOutcome:
        'Managers start the shift with an organized prep sheet, clear par-level visibility, and a ready-to-review draft order — replacing hurried guesswork with a repeatable daily routine.',
      metricsNote:
        'In a pilot, we baseline a few normal weeks first and measure these indicators against real shop records:',
      metrics: [
        'Daily and weekly food waste tracked by category across perishables and baked goods.',
        'Frequency of mid-shift stockouts on core drinks, milks, and baked items.',
        'Minutes spent each morning building prep lists and compiling supplier orders.',
        'Supplier order accuracy — fewer missed items, duplicate orders, or emergency top-up runs.',
      ],
    },
    pilotCtaHeading: 'Want a calmer morning prep and ordering routine for your café?',
    pilotCtaBody:
      'In a 4-week One-Workflow AI Pilot, we map your shop’s real stock counts, par levels, and supplier list, keep manager approval on every prep sheet and order, and measure waste and planning time before you expand.',
  },
  {
    slug: 'tire-store',
    order: 2,
    nicheLabel: 'Tire & auto service shops',
    routePath: '/demos/tire-store',
    name: 'Tire Store Service & Quote Assistant',
    shortLabel: 'Tire Store Service & Quote',
    seoTitle: 'Tire Store Service & Quote Assistant Demo | Mentra Inc',
    seoDescription:
      'See how a tire and auto service shop turns vehicle, tire size, and service inquiries into a fitment check summary, draft quote, and appointment request for staff approval.',
    canonicalUrl: 'https://www.mentrainc.ca/demos/tire-store',
    deployedUrl: 'https://mentra-demos.pages.dev/tire-store',
    heroPromise:
      'Turn seasonal tire and service inquiries into a structured vehicle and fitment summary, a clear draft quote, and an appointment request — ready for your counter staff to confirm before anything is promised.',
    indexProblem:
      'Seasonal changeover rushes flood the phone and inbox with fitment questions, stock checks, and appointment juggling at the front counter.',
    indexOutcome:
      'Baseline and measure first-response time, quote turnaround, booking conversion, and front-counter interruptions.',
    step1Problem: {
      intro:
        'Every spring and fall changeover season, tire shops face a wave of calls, emails, and web messages while bays are full and customers are standing at the desk.',
      points: [
        'Inquiries arrive missing basic details — vehicle year, trim, exact tire size, rim status, or whether tires are stored on-site.',
        'Front-counter staff repeatedly pause in-person service to look up fitment, check warehouse stock, and write similar quotes from scratch.',
        'Slow callbacks during peak weeks cause ready-to-book drivers to call the next shop down the road.',
      ],
    },
    step2Setup: {
      intro:
        'Before piloting a service and quote intake workflow in a real shop, we agree with your service manager on four clear operating rules.',
      agreements: [
        {
          label: 'Agreed inputs',
          detail:
            'Structured customer inquiry details — vehicle year/make/model, tire size (if known), service needed (changeover, new set, balancing, storage), and preferred timing.',
        },
        {
          label: 'What a good output contains',
          detail:
            'A clean fitment and stock-check summary for the counter, an editable draft quote with explicit confirmation markers, and a structured appointment request.',
        },
        {
          label: 'Clear boundaries',
          detail:
            'No fitment guarantee, final price, bay slot, or payment is ever confirmed or taken automatically — staff review and approve every quote and booking.',
        },
        {
          label: 'Who reviews',
          detail:
            'A service advisor or counter lead verifies tire size, load/speed rating, real inventory, final pricing, and bay availability before replying to the customer.',
        },
      ],
    },
    step3Guardrails: {
      humanChecks: [
        'Verify exact vehicle fitment, tire size, load index, and speed rating against the vehicle placard or shop catalog.',
        'Confirm live tire stock, distributor delivery timing, shop supplies, and final tax-included pricing before quoting.',
        'Check actual bay schedule and technician capacity before confirming any appointment time.',
      ],
      neverAutonomous: [
        'Never guarantee vehicle fitment or safety suitability without qualified staff verification.',
        'Never send a binding price quote, lock a bay slot, or take customer payment automatically.',
        'Never promise special-order delivery dates before a staff member checks supplier stock.',
      ],
      escalateWhen: [
        'The vehicle has staggered sizes, aftermarket wheels, TPMS issues, or unclear trim specifications.',
        'The customer reports brake, suspension, vibration, or safety concerns requiring technician inspection.',
        'Requested tires are out of local stock or require fleet/commercial pricing approval.',
      ],
    },
    step4Result: {
      expectedOutcome:
        'Service advisors receive complete, ready-to-verify inquiry summaries and draft quotes instead of piecing together voicemails — keeping the front counter focused while responding faster during peak season.',
      metricsNote:
        'In a pilot, we baseline your current inquiry and quoting flow first and track these practical metrics:',
      metrics: [
        'First-response time on incoming phone, email, and web tire inquiries.',
        'Quote turnaround time from initial customer inquiry to staff-approved quote sent.',
        'Booking conversion rate from qualified service inquiries to confirmed bay appointments.',
        'Front-counter interruptions during peak morning drop-off and changeover hours.',
      ],
    },
    pilotCtaHeading: 'Want faster, cleaner tire quotes before the next seasonal rush?',
    pilotCtaBody:
      'In a 4-week One-Workflow AI Pilot, we tailor intake and draft quoting around your shop’s services and pricing rules, keep staff approval on every fitment and appointment, and measure response speed and bookings.',
  },
  {
    slug: 'dental-intake',
    order: 3,
    nicheLabel: 'Dental clinics',
    routePath: '/demos/dental-intake',
    name: 'Dental Patient Intake Assistant',
    shortLabel: 'Dental Patient Intake',
    seoTitle: 'Dental Patient Intake Assistant Demo | Mentra Inc',
    seoDescription:
      'See how a dental clinic turns guided patient intake into a clean front-desk summary, missing-information flags, and an appointment request draft with strict clinical and privacy guardrails.',
    canonicalUrl: 'https://www.mentrainc.ca/demos/dental-intake',
    deployedUrl: 'https://mentra-demos.pages.dev/dental-intake',
    heroPromise:
      'Turn new-patient inquiries into a clean front-desk summary, clear missing-information flags, and an appointment request draft — while keeping identity checks, scheduling, and every clinical decision strictly with your team.',
    indexProblem:
      'Incomplete intake forms, missing insurance or contact details, and endless front-desk follow-up calls slow down new-patient onboarding.',
    indexOutcome:
      'Baseline and measure intake completion rate, incomplete forms, front-desk minutes per new patient, and time to confirmed appointment.',
    step1Problem: {
      intro:
        'Front-desk coordinators in busy dental clinics spend hours chasing missing details before a new patient ever sits in the chair.',
      points: [
        'Intake forms routinely arrive with missing insurance policy details, emergency contacts, or incomplete visit preferences.',
        'Coordinators play phone tag between check-ins and checkout just to clarify basic administrative details.',
        'Patients waiting for a callback are left unsure whether their appointment request was received or what to bring.',
      ],
    },
    step2Setup: {
      intro:
        'Before piloting a patient intake workflow in a real clinic, we agree with the clinic owner and office manager on four clear administrative and privacy rules.',
      agreements: [
        {
          label: 'Agreed inputs',
          detail:
            'Only the minimum administrative intake details your front desk needs — contact details, visit reason category, preferred days/times, and basic insurance readiness.',
        },
        {
          label: 'What a good output contains',
          detail:
            'A structured front-desk patient summary, explicit flags for any missing details, and an appointment request draft ready for coordinator review.',
        },
        {
          label: 'Clear boundaries',
          detail:
            'No diagnosis, triage, or treatment advice is ever given; urgent symptoms are immediately directed to call the clinic or emergency services; nothing is booked automatically.',
        },
        {
          label: 'Who reviews',
          detail:
            'Front-desk staff verify identity, insurance details, and chair availability before confirming any booking, while all clinical decisions stay strictly with the dentist.',
        },
      ],
    },
    step3Guardrails: {
      humanChecks: [
        'Front desk verifies patient identity, contact accuracy, and insurance coverage directly before confirming any booking.',
        'Review flagged missing items and collect sensitive health history through your clinic’s approved clinical intake process.',
        'Ensure every clinical question, exam priority, and treatment decision stays strictly with the dentist and licensed clinical team.',
      ],
      neverAutonomous: [
        'Never provide a diagnosis, clinical assessment, medication suggestion, or treatment advice.',
        'Never confirm a chair booking, verify insurance eligibility, or alter patient records automatically.',
        'Never collect unnecessary personal or sensitive details beyond what the agreed administrative step requires.',
      ],
      escalateWhen: [
        'A patient mentions severe pain, swelling, fever, bleeding, or dental trauma — immediately direct them to call the clinic urgently or seek emergency services.',
        'Insurance coordination, coverage exceptions, or accessibility/accommodation needs require direct coordinator support.',
        'A patient asks any clinical, procedural, or medical-history question that must be answered by the dental team.',
      ],
    },
    step4Result: {
      expectedOutcome:
        'Front-desk coordinators review complete, cleanly summarized intake requests with missing fields highlighted upfront — cutting repetitive callback tag while keeping patient care and privacy firmly under human control.',
      metricsNote:
        'In a pilot, we baseline your current new-patient intake workflow first and track these practical metrics:',
      metrics: [
        'New-patient intake completion rate prior to the first appointment.',
        'Share of submitted intake forms arriving with missing contact or insurance details.',
        'Front-desk administrative minutes spent per new patient before confirmation.',
        'Time from initial patient inquiry to a staff-confirmed appointment.',
      ],
    },
    pilotCtaHeading: 'Want cleaner new-patient intake for your dental front desk?',
    pilotCtaBody:
      'In a 4-week One-Workflow AI Pilot, we design intake around your clinic’s exact privacy rules, data minimization standards, and front-desk review steps, and measure admin time saved per new patient.',
  },
  {
    slug: 'property-maintenance',
    order: 4,
    nicheLabel: 'Property managers & landlords',
    routePath: '/demos/property-maintenance',
    name: 'Property Maintenance Triage Assistant',
    shortLabel: 'Property Maintenance Triage',
    seoTitle: 'Property Maintenance Triage Assistant Demo | Mentra Inc',
    seoDescription:
      'See how property managers turn scattered tenant maintenance requests into urgency triage, missing-detail questions, draft work orders, and tenant update drafts for manager approval.',
    canonicalUrl: 'https://www.mentrainc.ca/demos/property-maintenance',
    deployedUrl: 'https://mentra-demos.pages.dev/property-maintenance',
    heroPromise:
      'Turn scattered tenant maintenance messages into clear urgency and category triage, missing-detail questions, a draft work order and vendor message, and a tenant status update — ready for the property manager to approve before dispatch.',
    indexProblem:
      'Tenant requests arrive scattered across phone calls, texts, and emails with unclear urgency, slowing down dispatch and triggering repeat follow-ups.',
    indexOutcome:
      'Baseline and measure first-response time, time to dispatch, repeat follow-up messages, and tenant satisfaction.',
    step1Problem: {
      intro:
        'Property managers and landlords field maintenance issues across texts, voicemails, emails, and hallway conversations — often without unit numbers, photos, or clear urgency.',
      points: [
        'Important details (exact unit, shut-off access, photos, or entry permission) are missing, creating back-and-forth before a trade can even be briefed.',
        'Routine requests and genuinely urgent issues sit mixed together in the same inbox, slowing down triage.',
        'Tenants send repeat follow-up texts when they do not hear back, while vendors wait for clean work-order scope and cost approval.',
      ],
    },
    step2Setup: {
      intro:
        'Before piloting a maintenance triage workflow for your portfolio, we sit down with your team and agree on four clear operational rules.',
      agreements: [
        {
          label: 'Agreed inputs',
          detail:
            'Structured tenant request details — property and unit, issue description, photos or access notes, and your portfolio’s urgency and emergency escalation definitions.',
        },
        {
          label: 'What a good output contains',
          detail:
            'Urgency and trade category triage, targeted missing-detail questions, a draft work order and vendor message, and a clear tenant status update draft.',
        },
        {
          label: 'Clear boundaries',
          detail:
            'No vendor is ever dispatched, no work order or cost is authorized, and no tenant message is sent automatically; emergencies route immediately to a human/urgent line.',
        },
        {
          label: 'Who reviews',
          detail:
            'The property manager or maintenance coordinator confirms urgency, selects the vendor, approves scope and spending limits, and sends every message.',
        },
      ],
    },
    step3Guardrails: {
      humanChecks: [
        'Confirm urgency level, property/unit accuracy, and whether tenant entry notice rules apply before scheduling.',
        'Approve vendor selection, clear scope of work, and cost threshold before any work order is dispatched.',
        'Review every tenant status update and missing-detail question before sending it.',
      ],
      neverAutonomous: [
        'Never dispatch a vendor, authorize repair spending, or commit to an arrival window automatically.',
        'Never send tenant updates or enter lease/legal notices without property manager approval.',
        'Never queue life-safety or active-damage emergencies behind normal triage.',
      ],
      escalateWhen: [
        'A request indicates an active water leak, gas smell, electrical hazard, fire/smoke, no heat in winter, or lock/security failure — escalate immediately to a human and your urgent/emergency line.',
        'Estimated repair scope exceeds spending thresholds or requires owner authorization.',
        'A dispute involves lease responsibility, recurring building-wide faults, or insurance documentation.',
      ],
    },
    step4Result: {
      expectedOutcome:
        'Property managers review structured, complete maintenance tickets with draft vendor work orders and tenant updates ready to approve — speeding up safe dispatch while keeping every dollar and message under human control.',
      metricsNote:
        'In a pilot, we baseline your current maintenance intake and dispatch queue first and measure these practical metrics:',
      metrics: [
        'First-response time to acknowledge and triage incoming tenant maintenance requests.',
        'Time from initial tenant report to manager-approved vendor dispatch.',
        'Volume of repeat tenant follow-up texts, emails, or calls asking for status updates.',
        'Tenant satisfaction ratings collected after completed maintenance tickets.',
      ],
    },
    pilotCtaHeading: 'Want faster, clearer maintenance triage across your units?',
    pilotCtaBody:
      'In a 4-week One-Workflow AI Pilot, we configure triage and draft work orders around your properties, emergency escalation rules, and vendor approval limits, and measure response and dispatch speed.',
  },
];

export const DEMO_BY_SLUG: Record<DemoSlug, DemoDefinition> = {
  'cafe-prep': DEMO_LIST[0],
  'tire-store': DEMO_LIST[1],
  'dental-intake': DEMO_LIST[2],
  'property-maintenance': DEMO_LIST[3],
};

export function getDemoSlugFromPath(pathname: string): DemoSlug | null {
  switch (pathname) {
    case '/demos/cafe-prep':
      return 'cafe-prep';
    case '/demos/tire-store':
      return 'tire-store';
    case '/demos/dental-intake':
      return 'dental-intake';
    case '/demos/property-maintenance':
      return 'property-maintenance';
    default:
      return null;
  }
}
