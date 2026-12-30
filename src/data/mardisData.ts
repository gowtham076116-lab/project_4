export type DeckId =
  | 'leakage-map'
  | 'revenue-os'
  | 'revops'
  | 'frontend-growth'
  | 'sectors-pricing'

export type ArtworkVariant =
  // Deck 01 · Revenue Leakage Map (MARDIS / 02)
  | 'os-acquire'
  | 'os-respond'
  | 'os-convert'
  | 'traditional-stack'
  | 'mardis-revenue-os'
  // Deck 02 · The MARDIS Revenue OS (MARDIS / 03)
  | 'sys-01-revops'
  | 'sys-02-web'
  | 'sys-03-growth'
  | 'sys-04-creative'
  // Deck 03 · RevOps Infrastructure (MARDIS / 04)
  | 'system-pipeline'
  | 'speed-to-lead'
  | 'proposal-drips'
  | 'pipeline-control'
  // Deck 04 · Web + Creative + Acquisition (MARDIS / 05)
  | 'frontend-funnel'
  | 'web-conversion'
  | 'commercial-creative'
  | 'performance-growth'
  // Deck 05 · Sectors & Pricing (MARDIS / 06–07 · Wide Landscape)
  | 'sector-b2b-industrial'
  | 'sector-high-ticket'
  | 'sector-retainer-dist'
  | 'pricing-revops'
  | 'pricing-growth'
  | 'pricing-engine'

export interface SystemCard {
  id: string
  deckId: DeckId
  indexLabel: string
  title: string
  tag: string
  artwork: ArtworkVariant
  cardAccent?: string
  urlBar?: string
  isPricingTier?: boolean
  auditTierDefault?: string
  // Detail View Editorial Content (100% official deck copy)
  badge: string
  subtitle: string
  headlineLines: { text: string; accent?: boolean }[]
  summary: string
  problemTitle: string
  problemPoints: string[]
  architectureFlow: string[]
  deliverables: string[]
  specLeft: { value: string; label: string }
  specRight: { value: string; label: string }
}

export interface CoverflowDeckData {
  id: DeckId
  slideCode: string
  orderLabel: string
  name: string
  subtitle: string
  kicker: string
  accent: string
  accentGlow: string
  landscape?: boolean
  cards: SystemCard[]
}

export interface HeroTileData {
  id: string
  label: string
  category: string
  artwork: ArtworkVariant
  targetCardId: string
  targetDeckId: DeckId
}

export interface DirectoryWorkflowNode {
  title: string
  subtitle?: string
  icon: 'search' | 'nodes' | 'crm' | 'whatsapp' | 'eye'
  active?: boolean
}

export interface DirectoryRowTelemetry {
  statusStripTitle: string
  activeTag: string
  rightBadge: string
  sparkline: number[]
  workflowTitle: string
  workflowNodes: [
    DirectoryWorkflowNode,
    DirectoryWorkflowNode,
    DirectoryWorkflowNode,
    DirectoryWorkflowNode,
    DirectoryWorkflowNode,
  ]
  slaText: string
  card01: {
    kicker: string
    pill: string
    value: string
    unit: string
    gaugePct: number
    flow: [string, string, string]
    targetCardId: string
  }
  card02: {
    kicker: string
    query: string
    chips: [string, string, string]
    highlightValue: string
    highlightLabel: string
    channelLabel: string
    targetCardId: string
  }
  card03: {
    kicker: string
    url: string
    caption: string
    builderTitle: string
    targetCardId: string
  }
  card04: {
    kicker: string
    steps: [string, string, string]
    badgeValue: string
    badgeLabel: string
    bars: number[]
    targetCardId: string
  }
  comparison: {
    traditional: string
    mardis: string
  }
  auditTier: string
}

export interface TerminalRow {
  id: string
  num: string
  label: string
  slug: string
  description: string
  cardIds: string[]
  telemetry: DirectoryRowTelemetry
}

export const SYSTEM_ACCENTS = {
  revopsGold: '#D4AF37',
  webTeal: '#2DD4BF',
  growthBlue: '#5B82D6',
  creativeCopper: '#E08652',
  ctaOrange: '#F2541B',
  sectorsSlateGold: '#8A7B4F',
} as const

export const MARDIS_META = {
  brand: 'MARDIS Business Solutions',
  shortName: 'MARDIS',
  subName: 'BUSINESS SOLUTIONS',
  city: 'Coimbatore, Tamil Nadu',
  founder: 'Yuvaraj Sethupathi',
  tagline: 'YOU KNOW THE BUSINESS. WE KNOW THE CHEMISTRY.',
  pillars: 'RevOps · Growth · Automation · Creatives',
  audienceLine: 'B2B INDUSTRIAL · HIGH-TICKET SERVICES · SCALING ENTERPRISES · COIMBATORE / 2026',
  auditKicker: 'MARDIS / 08 · BOOK THE REVENUE AUDIT',
  auditHeadline: '20 minutes to map where revenue is leaking',
  auditSubtitle:
    'Complimentary 20-Minute Revenue Leak Audit — We map the journey from first inquiry to delivery and retention, then identify the highest-friction operating points.',
  industries: [
    {
      name: '01 B2B Industrial',
      slug: 'b2b-industrial',
      flow: 'RFQ → Quote → Follow-up',
      examples: 'Manufacturing · Machinery · Component suppliers',
    },
    {
      name: '02 High-Ticket',
      slug: 'high-ticket-services',
      flow: 'Lead → Consult → Close',
      examples: 'Clinics · Interiors · Real estate',
    },
    {
      name: '03 Retainer / Distribution',
      slug: 'retainer-distribution',
      flow: 'Onboard → Renew → Expand',
      examples: 'Wholesalers · Agencies · Maintenance',
    },
  ],
  auditSectors: [
    'B2B Industrial (Manufacturing / Machinery / Components)',
    'High-Ticket (Clinics / Interiors / Real Estate)',
    'Retainer / Distribution (Wholesalers / Agencies / Maintenance)',
    'Scaling Enterprise / Other',
  ],
  pricingTiers: [
    'Not sure yet — Start with 20-Min Audit',
    '01 RevOps Setup (₹25K – ₹45K · Infrastructure)',
    '02 Growth Retainer (₹15K – ₹30K / MO · Optimization)',
    '03 Revenue Engine (₹1.35L – ₹1.85L · Transformation)',
  ],
}

export const COVERFLOW_DECKS: CoverflowDeckData[] = [
  // ──────────────────────────────────────────────────────────────────────────
  // DECK 01 / 05 · Revenue Leakage Map (MARDIS / 02 — Steel Blue #5B82D6)
  // ──────────────────────────────────────────────────────────────────────────
  {
    id: 'leakage-map',
    slideCode: 'MARDIS / 02',
    orderLabel: '01 / 05',
    name: 'Revenue Leakage Map',
    subtitle: 'From First Click → Closed Deal → Retention',
    kicker: 'MARDIS / 02 · 01 / 05',
    accent: '#5B82D6',
    accentGlow: 'rgba(91, 130, 214, 0.34)',
    cards: [
      {
        id: 'leak-01-acquire',
        deckId: 'leakage-map',
        indexLabel: '01 / 05',
        title: '01 / Acquire',
        tag: 'ADS & INBOUND LEADS · WEBSITE CONVERSION · LEAD CAPTURE',
        artwork: 'os-acquire',
        auditTierDefault: '03 Revenue Engine (₹1.35L – ₹1.85L · Transformation)',
        badge: 'MARDIS / 02 · STAGE 01',
        subtitle: 'From First Click → Closed Deal → Retention',
        headlineLines: [
          { text: 'Stage 01:' },
          { text: 'Acquire.', accent: true },
          { text: 'Capture demand' },
          { text: 'without friction.', accent: true },
        ],
        summary:
          'Every revenue journey begins with how demand enters your system—connecting ads and inbound leads, website conversion paths, and structured webhook lead capture into one clean entry point.',
        problemTitle: 'The Traditional Stack',
        problemPoints: [
          'Leads sit in inboxes / spreadsheets without clean source tracking.',
          'Ad traffic lands on slow pages disconnected from real buyer intent.',
          'Inbound inquiries leak before ever reaching the sales pipeline.',
        ],
        architectureFlow: ['ADS & INBOUND LEADS', 'WEBSITE CONVERSION', 'WEBHOOK LEAD CAPTURE', 'CRM ENTRY'],
        deliverables: [
          'Ads & inbound lead capture wired directly into your operating layer',
          'Website conversion architecture built for B2B & D2C buyer paths',
          'Structured webhook lead capture replacing manual copy-paste',
          'Clean source attribution from first click to CRM deal',
        ],
        specLeft: { value: 'STAGE 01', label: 'Acquisition Layer' },
        specRight: { value: 'MARDIS / 02', label: 'Revenue Leakage Map' },
      },
      {
        id: 'leak-02-respond',
        deckId: 'leakage-map',
        indexLabel: '02 / 05',
        title: '02 / Respond',
        tag: 'SPEED-TO-LEAD · REP ASSIGNMENT · WHATSAPP ROUTING',
        artwork: 'os-respond',
        auditTierDefault: '01 RevOps Setup (₹25K – ₹45K · Infrastructure)',
        badge: 'MARDIS / 02 · STAGE 02',
        subtitle: 'From First Click → Closed Deal → Retention',
        headlineLines: [
          { text: 'Stage 02:' },
          { text: 'Respond.', accent: true },
          { text: 'Speed-to-lead' },
          { text: 'under 60 seconds.', accent: true },
        ],
        summary:
          'Once a prospect raises their hand, response speed decides who wins the conversation. MARDIS automates instant assignment, round-robin routing, and immediate WhatsApp routing.',
        problemTitle: 'The Traditional Stack',
        problemPoints: [
          'Leads sit in inboxes / spreadsheets waiting for manual follow-up.',
          'No structured rep assignment or round-robin ownership.',
          'WhatsApp inquiries stay fragmented across personal phones.',
        ],
        architectureFlow: ['INQUIRY CAPTURED', 'SPEED-TO-LEAD (<60s)', 'REP ASSIGNMENT', 'WHATSAPP ROUTING'],
        deliverables: [
          'Speed-to-lead automation with < 60s response target',
          'Instant assignment and round-robin routing across sales reps',
          'WhatsApp routing and acknowledgement wired into CRM',
          'Clear response accountability across every incoming channel',
        ],
        specLeft: { value: '< 60s', label: 'Response Target' },
        specRight: { value: 'STAGE 02', label: 'Response Velocity' },
      },
      {
        id: 'leak-03-convert',
        deckId: 'leakage-map',
        indexLabel: '03 / 05',
        title: '03 / Convert',
        tag: 'QUOTE / RFQ · FOLLOW-UP ENGINE · PIPELINE VISIBILITY',
        artwork: 'os-convert',
        auditTierDefault: '01 RevOps Setup (₹25K – ₹45K · Infrastructure)',
        badge: 'MARDIS / 02 · STAGE 03',
        subtitle: 'From First Click → Closed Deal → Retention',
        headlineLines: [
          { text: 'Stage 03:' },
          { text: 'Convert.', accent: true },
          { text: 'Structured quotes,' },
          { text: 'visible pipeline.', accent: true },
        ],
        summary:
          'Turning qualified inquiries into closed deals requires disciplined Quote / RFQ tracking, an automated 3/7/14-day follow-up engine, and real-time founder-level pipeline visibility.',
        problemTitle: 'The Traditional Stack',
        problemPoints: [
          'Quotes go out with no structured follow-up cadence.',
          'Customer history remains fragmented across emails and spreadsheets.',
          'Management lacks live visibility into stalled quotes and deal stages.',
        ],
        architectureFlow: ['QUOTE / RFQ', '3 / 7 / 14 FOLLOW-UP ENGINE', 'DEAL STAGES', 'PIPELINE VISIBILITY'],
        deliverables: [
          'Structured Quote / RFQ stage progression inside CRM',
          'Automated 3-day, 7-day, and 14-day follow-up engine',
          'Founder-level pipeline visibility across active deals and rep activity',
          'Connected handoff from closed deal into delivery and retention',
        ],
        specLeft: { value: '3 / 7 / 14', label: 'Day Follow-Ups' },
        specRight: { value: 'STAGE 03', label: 'Conversion Layer' },
      },
      {
        id: 'leak-traditional-stack',
        deckId: 'leakage-map',
        indexLabel: '04 / 05',
        title: 'The Traditional Stack',
        tag: 'INBOXES · UNSTRUCTURED QUOTES · FRAGMENTED HISTORY',
        artwork: 'traditional-stack',
        auditTierDefault: 'Not sure yet — Start with 20-Min Audit',
        badge: 'MARDIS / 02 · DIAGNOSIS',
        subtitle: 'Where Revenue Silently Leaks Today',
        headlineLines: [
          { text: 'The Traditional' },
          { text: 'Stack leaks', accent: true },
          { text: 'at every handoff' },
          { text: 'after the click.', accent: true },
        ],
        summary:
          'Most businesses do not suffer from a lack of effort—they suffer from disconnected tools. Leads sit in spreadsheets, quotes go out without structured follow-up, and customer history stays scattered.',
        problemTitle: 'Traditional Stack Friction Points',
        problemPoints: [
          'Leads sit in inboxes / spreadsheets with slow or missed responses.',
          'Quotes go out with no structured follow-up after the initial send.',
          'Customer history remains fragmented across staff phones and files.',
        ],
        architectureFlow: ['INBOX / SHEET', 'SLOW MANUAL REPLY', 'UNTRACKED QUOTE', 'FRAGMENTED HISTORY'],
        deliverables: [
          '20-Minute Revenue Leak Audit mapping every operating handoff',
          'Clear diagnosis of highest-friction leakage points from click to retention',
          'Blueprint to replace fragmented tools with one connected Revenue OS',
          'Prioritized roadmap matched to your current team reality',
        ],
        specLeft: { value: '20 MIN', label: 'Revenue Leak Audit' },
        specRight: { value: 'DIAGNOSIS', label: 'Operating Friction' },
      },
      {
        id: 'leak-mardis-os',
        deckId: 'leakage-map',
        indexLabel: '05 / 05',
        title: 'The MARDIS Revenue OS',
        tag: 'MARKETING → SALES → DELIVERY → RETENTION',
        artwork: 'mardis-revenue-os',
        auditTierDefault: '03 Revenue Engine (₹1.35L – ₹1.85L · Transformation)',
        badge: 'MARDIS / 02 · SOLUTION',
        subtitle: 'From First Click → Closed Deal → Retention',
        headlineLines: [
          { text: 'The MARDIS' },
          { text: 'Revenue OS.', accent: true },
          { text: 'One connected' },
          { text: 'operating layer.', accent: true },
        ],
        summary:
          'MARDIS unifies Marketing → Sales → Delivery → Retention into a single operating layer with < 60s response targets, automated 3/7/14-day follow-ups, and founder-level pipeline visibility.',
        problemTitle: 'Replaced by MARDIS Revenue OS',
        problemPoints: [
          'Replaces scattered spreadsheets with automated n8n → CRM routing.',
          'Replaces ad-hoc chasing with automated 3/7/14-day follow-ups.',
          'Replaces blind spots with founder-level pipeline visibility.',
        ],
        architectureFlow: ['MARKETING', 'SALES', 'DELIVERY', 'RETENTION'],
        deliverables: [
          'Connected Marketing → Sales → Delivery → Retention operating flow',
          'Automated 3/7/14-day follow-ups built directly into deal stages',
          'Founder-level pipeline visibility across every inquiry and quote',
          'Four connected systems working under one accountable architecture',
        ],
        specLeft: { value: '4 SYSTEMS', label: 'One Operating Layer' },
        specRight: { value: 'END-TO-END', label: 'Click → Retention' },
      },
    ],
  },

  // ──────────────────────────────────────────────────────────────────────────
  // DECK 02 / 05 · The MARDIS Revenue OS (MARDIS / 03 — Gold #D4AF37)
  // ──────────────────────────────────────────────────────────────────────────
  {
    id: 'revenue-os',
    slideCode: 'MARDIS / 03',
    orderLabel: '02 / 05',
    name: 'The MARDIS Revenue OS',
    subtitle: 'Four Connected Systems — One Operating Layer',
    kicker: 'MARDIS / 03 · 02 / 05',
    accent: '#D4AF37',
    accentGlow: 'rgba(212, 175, 55, 0.32)',
    cards: [
      {
        id: 'sys-01-revops',
        deckId: 'revenue-os',
        indexLabel: '01 / 04',
        title: '01 REVOPS',
        tag: 'SYSTEM / 01 · ROUTE · AUTOMATE · MEASURE',
        artwork: 'sys-01-revops',
        cardAccent: '#D4AF37',
        auditTierDefault: '01 RevOps Setup (₹25K – ₹45K · Infrastructure)',
        badge: 'MARDIS / 03 · SYSTEM / 01',
        subtitle: 'Four Connected Systems — One Operating Layer',
        headlineLines: [
          { text: 'System / 01:' },
          { text: '01 REVOPS.', accent: true },
          { text: 'Route. Automate.' },
          { text: 'Measure.', accent: true },
        ],
        summary:
          'The operational backbone of the MARDIS Revenue OS—routing every incoming lead automatically, automating 3/7/14-day follow-ups via n8n and CRM, and measuring stage-by-stage execution.',
        problemTitle: 'Without System / 01',
        problemPoints: [
          'Leads sit unassigned in inboxes and Excel trackers.',
          'Follow-up consistency depends entirely on rep memory.',
          'Founders have no clean measurement of deal stage health.',
        ],
        architectureFlow: ['WEB / ADS', 'n8n', 'CRM', 'WHATSAPP / MAIL'],
        deliverables: [
          'Route: Instant lead assignment and round-robin routing (< 60s target)',
          'Automate: n8n orchestration and 3/7/14-day proposal drips',
          'Measure: Deal stages, rep activity, and management visibility',
          'Unified CRM backbone owned by your organization',
        ],
        specLeft: { value: 'SYSTEM / 01', label: 'RevOps Backbone' },
        specRight: { value: 'ROUTE · AUTO', label: 'Measure Every Stage' },
      },
      {
        id: 'sys-02-web',
        deckId: 'revenue-os',
        indexLabel: '02 / 04',
        title: '02 WEB',
        tag: 'SYSTEM / 02 · CONVERT · CAPTURE · QUALIFY',
        artwork: 'sys-02-web',
        cardAccent: '#2DD4BF',
        auditTierDefault: '03 Revenue Engine (₹1.35L – ₹1.85L · Transformation)',
        badge: 'MARDIS / 03 · SYSTEM / 02',
        subtitle: 'Four Connected Systems — One Operating Layer',
        headlineLines: [
          { text: 'System / 02:' },
          { text: '02 WEB.', accent: true },
          { text: 'Convert. Capture.' },
          { text: 'Qualify.', accent: true },
        ],
        summary:
          'Mobile-first web conversion systems engineered for both B2B Industrial RFQ paths and High-Ticket D2C consultation journeys—wired directly into webhook lead capture.',
        problemTitle: 'Without System / 02',
        problemPoints: [
          'Static brochure sites fail to convert mobile visitors into structured inquiries.',
          'Generic contact forms capture unqualified noise without context.',
          'Web leads disconnect from CRM and WhatsApp routing.',
        ],
        architectureFlow: ['LANDING PAGE', 'B2B / D2C PATH', 'WEBHOOK CAPTURE', 'CRM QUALIFIED'],
        deliverables: [
          'Convert: Mobile-first UX designed around clear buyer decisions',
          'Capture: Direct webhook lead capture into n8n and CRM',
          'Qualify: Tailored B2B RFQ and D2C consultation qualification paths',
          'Seamless alignment with front-end ad campaigns and creative',
        ],
        specLeft: { value: 'SYSTEM / 02', label: 'Web Conversion' },
        specRight: { value: 'B2B / D2C', label: 'Mobile-First UX' },
      },
      {
        id: 'sys-03-growth',
        deckId: 'revenue-os',
        indexLabel: '03 / 04',
        title: '03 GROWTH',
        tag: 'SYSTEM / 03 · ACQUIRE · ATTRIBUTE · OPTIMIZE',
        artwork: 'sys-03-growth',
        cardAccent: '#5B82D6',
        auditTierDefault: '02 Growth Retainer (₹15K – ₹30K / MO · Optimization)',
        badge: 'MARDIS / 03 · SYSTEM / 03',
        subtitle: 'Four Connected Systems — One Operating Layer',
        headlineLines: [
          { text: 'System / 03:' },
          { text: '03 GROWTH.', accent: true },
          { text: 'Acquire. Attribute.' },
          { text: 'Optimize.', accent: true },
        ],
        summary:
          'Performance acquisition across Meta and Google with regional targeting and closed-revenue attribution—ensuring ad budgets feed real sales pipeline rather than vanity clicks.',
        problemTitle: 'Without System / 03',
        problemPoints: [
          'Ad campaigns run disconnected from CRM outcomes and closed deals.',
          'Broad targeting wastes spend outside serviceable regions and ICPs.',
          'No revenue leak analysis connecting landing pages to ad performance.',
        ],
        architectureFlow: ['META + GOOGLE', 'REGIONAL TARGETING', 'LANDING UX', 'CLOSED-REVENUE ATTR.'],
        deliverables: [
          'Acquire: Structured Meta + Google performance campaign management',
          'Attribute: Closed-revenue attribution tied directly to CRM stages',
          'Optimize: Ongoing revenue leak analysis and landing page optimization',
          'Regional targeting tuned to Coimbatore, Tamil Nadu, and growth markets',
        ],
        specLeft: { value: 'SYSTEM / 03', label: 'Performance Growth' },
        specRight: { value: 'META + GOOG', label: 'Closed Attribution' },
      },
      {
        id: 'sys-04-creative',
        deckId: 'revenue-os',
        indexLabel: '04 / 04',
        title: '04 CREATIVE',
        tag: 'SYSTEM / 04 · POSITION · COMMUNICATE · SCALE',
        artwork: 'sys-04-creative',
        cardAccent: '#E08652',
        auditTierDefault: '03 Revenue Engine (₹1.35L – ₹1.85L · Transformation)',
        badge: 'MARDIS / 03 · SYSTEM / 04',
        subtitle: 'Four Connected Systems — One Operating Layer',
        headlineLines: [
          { text: 'System / 04:' },
          { text: '04 CREATIVE.', accent: true },
          { text: 'Position. Communicate.' },
          { text: 'Scale.', accent: true },
        ],
        summary:
          'Commercial creative built to command attention and convert—spanning script and storyboard architecture, high-production edits, and Reels, hero films, and direct-response ad assets.',
        problemTitle: 'Without System / 04',
        problemPoints: [
          'Generic visuals fail to communicate technical capability or category leadership.',
          'Paid ads fatigue quickly without structured script and hook systems.',
          'Brand positioning across web, social, and sales decks feels inconsistent.',
        ],
        architectureFlow: ['SCRIPT + STORYBOARD', 'HIGH-PROD EDITS', 'REELS / HERO / ADS', 'ATTENTION → INTENT'],
        deliverables: [
          'Position: Clear category positioning for B2B & high-ticket buyers',
          'Communicate: Script + storyboard paired with high-production edits',
          'Scale: Reels, hero films, and performance ad creative assets',
          'Unified visual language feeding web conversion and growth campaigns',
        ],
        specLeft: { value: 'SYSTEM / 04', label: 'Commercial Creative' },
        specRight: { value: 'REELS / HERO', label: 'Script → Scale' },
      },
    ],
  },

  // ──────────────────────────────────────────────────────────────────────────
  // DECK 03 / 05 · RevOps Infrastructure (MARDIS / 04 — Copper #E08652)
  // ──────────────────────────────────────────────────────────────────────────
  {
    id: 'revops',
    slideCode: 'MARDIS / 04',
    orderLabel: '03 / 05',
    name: 'RevOps Infrastructure',
    subtitle: 'The Automation Layer Behind the Revenue Engine',
    kicker: 'MARDIS / 04 · 03 / 05',
    accent: '#E08652',
    accentGlow: 'rgba(224, 134, 82, 0.34)',
    cards: [
      {
        id: 'revops-system-pipeline',
        deckId: 'revops',
        indexLabel: '01 / 04',
        title: 'System Pipeline',
        tag: 'WEB / ADS → n8n → CRM → WHATSAPP / MAIL',
        artwork: 'system-pipeline',
        auditTierDefault: '01 RevOps Setup (₹25K – ₹45K · Infrastructure)',
        badge: 'MARDIS / 04 · 01 / 04',
        subtitle: 'The Automation Layer Behind the Revenue Engine',
        headlineLines: [
          { text: 'WEB / ADS → n8n' },
          { text: '→ CRM →', accent: true },
          { text: 'WHATSAPP / MAIL.' },
          { text: 'Zero manual gaps.', accent: true },
        ],
        summary:
          'Every inquiry from your website or ad platforms flows automatically through n8n into your CRM and triggers immediate WhatsApp and email communication—eliminating manual data entry.',
        problemTitle: 'The Traditional Stack',
        problemPoints: [
          'Leads sit in inboxes / spreadsheets waiting for manual sorting.',
          'Disconnected ad forms, websites, and WhatsApp chats drop inquiries.',
          'Sales reps spend productive hours copying contact details manually.',
        ],
        architectureFlow: ['WEB / ADS', 'n8n', 'CRM', 'WHATSAPP / MAIL'],
        deliverables: [
          'End-to-end WEB / ADS → n8n → CRM → WHATSAPP / MAIL integration',
          'Automated webhook capture, contact creation, and deal logging',
          'Structured routing rules tailored to your products and regions',
          'Full system documentation and team handover',
        ],
        specLeft: { value: 'n8n → CRM', label: 'Automation Layer' },
        specRight: { value: 'WA / MAIL', label: 'Connected Dispatch' },
      },
      {
        id: 'revops-speed-to-lead',
        deckId: 'revops',
        indexLabel: '02 / 04',
        title: 'Speed-to-Lead',
        tag: 'INSTANT ASSIGNMENT · ROUND-ROBIN ROUTING · < 60S RESPONSE TARGET',
        artwork: 'speed-to-lead',
        auditTierDefault: '01 RevOps Setup (₹25K – ₹45K · Infrastructure)',
        badge: 'MARDIS / 04 · 02 / 04',
        subtitle: 'The Automation Layer Behind the Revenue Engine',
        headlineLines: [
          { text: 'Speed-to-Lead.' },
          { text: 'Instant assignment.', accent: true },
          { text: 'Round-robin routing.' },
          { text: '< 60s target.', accent: true },
        ],
        summary:
          'Respond while buyer intent is at its peak. MARDIS automates instant rep assignment, round-robin routing, and immediate first-touch messaging engineered for a < 60s response target.',
        problemTitle: 'The Traditional Stack',
        problemPoints: [
          'Inquiries wait hours in shared inboxes before anyone responds.',
          'No automatic ownership means multiple reps miss or duplicate outreach.',
          'High-intent buyers move on to faster competitors.',
        ],
        architectureFlow: ['INBOUND LEAD', 'INSTANT ASSIGNMENT', 'ROUND-ROBIN ROUTING', '< 60s RESPONSE TARGET'],
        deliverables: [
          'Instant assignment triggered automatically on every new inquiry',
          'Round-robin routing across sales reps or territories',
          '< 60s response target via automated WhatsApp / Mail acknowledgement',
          'Live response tracking inside your CRM pipeline',
        ],
        specLeft: { value: '< 60s', label: 'Response Target' },
        specRight: { value: 'ROUND-ROBIN', label: 'Instant Assignment' },
      },
      {
        id: 'revops-proposal-drips',
        deckId: 'revops',
        indexLabel: '03 / 04',
        title: 'Proposal Drips',
        tag: '3-DAY FOLLOW-UP · 7-DAY FOLLOW-UP · 14-DAY REACTIVATION',
        artwork: 'proposal-drips',
        auditTierDefault: '01 RevOps Setup (₹25K – ₹45K · Infrastructure)',
        badge: 'MARDIS / 04 · 03 / 04',
        subtitle: 'The Automation Layer Behind the Revenue Engine',
        headlineLines: [
          { text: 'Proposal Drips.' },
          { text: '3-day follow-up.', accent: true },
          { text: '7-day follow-up.' },
          { text: '14-day reactivation.', accent: true },
        ],
        summary:
          'Quotes should never go silent after being sent. MARDIS builds structured 3-day follow-ups, 7-day follow-ups, and 14-day reactivation sequences triggered directly from your CRM quote stage.',
        problemTitle: 'The Traditional Stack',
        problemPoints: [
          'Quotes go out with no structured follow-up after Day 1.',
          'Busy sales teams forget older proposals while chasing new leads.',
          'Dormant quotes sit untouched with no reactivation workflow.',
        ],
        architectureFlow: ['QUOTE SENT', '3-DAY FOLLOW-UP', '7-DAY FOLLOW-UP', '14-DAY REACTIVATION'],
        deliverables: [
          '3-day follow-up sequence checking spec clarity and buyer questions',
          '7-day follow-up delivering credibility proof and next-step prompts',
          '14-day reactivation touchpoint for quiet or stalled proposals',
          'Automatic pause the moment a buyer replies or books a call',
        ],
        specLeft: { value: '3 / 7 / 14', label: 'Day Drip Cadence' },
        specRight: { value: 'AUTOMATED', label: 'Quote Follow-Up' },
      },
      {
        id: 'revops-pipeline-control',
        deckId: 'revops',
        indexLabel: '04 / 04',
        title: 'Pipeline Control',
        tag: 'DEAL STAGES · REP ACTIVITY · MANAGEMENT VISIBILITY',
        artwork: 'pipeline-control',
        auditTierDefault: '01 RevOps Setup (₹25K – ₹45K · Infrastructure)',
        badge: 'MARDIS / 04 · 04 / 04',
        subtitle: 'The Automation Layer Behind the Revenue Engine',
        headlineLines: [
          { text: 'Pipeline Control.' },
          { text: 'Deal stages.', accent: true },
          { text: 'Rep activity.' },
          { text: 'Management visibility.', accent: true },
        ],
        summary:
          'Replace fragmented spreadsheets and verbal updates with structured deal stages, tracked rep activity, and clean management visibility from inquiry to closed revenue.',
        problemTitle: 'The Traditional Stack',
        problemPoints: [
          'Customer history remains fragmented across personal phones and sheets.',
          'Management lacks live visibility into deal stages and rep activity.',
          'Bottlenecks only surface at month-end after deals are already lost.',
        ],
        architectureFlow: ['DEAL STAGES', 'REP ACTIVITY', 'STAGE GOVERNANCE', 'MANAGEMENT VISIBILITY'],
        deliverables: [
          'Custom CRM deal stages mapped to your exact sales process',
          'Tracked rep activity across calls, WhatsApp, and quotations',
          'Founder-level management visibility across active pipeline',
          'Sales funnel improvements grounded in real stage data',
        ],
        specLeft: { value: 'DEAL STAGES', label: 'Rep Activity Tracked' },
        specRight: { value: 'FOUNDER VIEW', label: 'Management Visibility' },
      },
    ],
  },

  // ──────────────────────────────────────────────────────────────────────────
  // DECK 04 / 05 · Web + Creative + Acquisition (MARDIS / 05 — Teal #2DD4BF)
  // ──────────────────────────────────────────────────────────────────────────
  {
    id: 'frontend-growth',
    slideCode: 'MARDIS / 05',
    orderLabel: '04 / 05',
    name: 'Web + Creative + Acquisition',
    subtitle: 'The Front-End Experience That Feeds the System',
    kicker: 'MARDIS / 05 · 04 / 05',
    accent: '#2DD4BF',
    accentGlow: 'rgba(45, 212, 191, 0.30)',
    cards: [
      {
        id: 'fe-funnel',
        deckId: 'frontend-growth',
        indexLabel: '01 / 04',
        title: 'Front-End Funnel',
        tag: 'ATTENTION → INTEREST → INTENT → REVENUE',
        artwork: 'frontend-funnel',
        auditTierDefault: '03 Revenue Engine (₹1.35L – ₹1.85L · Transformation)',
        badge: 'MARDIS / 05 · 01 / 04',
        subtitle: 'The Front-End Experience That Feeds the System',
        headlineLines: [
          { text: 'Attention → Interest' },
          { text: '→ Intent →', accent: true },
          { text: 'Revenue.' },
          { text: 'One front-end funnel.', accent: true },
        ],
        summary:
          'Every front-end asset exists to feed the revenue engine: Creative earns Attention, Landing pages build Interest, Lead capture qualifies Intent, and CRM / Sales converts it into Revenue.',
        problemTitle: 'The Traditional Stack',
        problemPoints: [
          'Creative, web pages, and ad buying are split across separate vendors.',
          'Ad messaging breaks continuity with the landing page experience.',
          'Captured leads lack structured handoff into CRM / Sales.',
        ],
        architectureFlow: [
          'ATTENTION (Creative)',
          'INTEREST (Landing page)',
          'INTENT (Lead capture)',
          'REVENUE (CRM / Sales)',
        ],
        deliverables: [
          'Aligned Attention (Creative) → Interest (Landing page) messaging',
          'Structured Intent (Lead capture) connected to CRM / Sales',
          'Cohesive front-end funnel feeding the RevOps automation layer',
          'Continuous optimization across creative, landing UX, and targeting',
        ],
        specLeft: { value: '4 STAGES', label: 'Attention → Revenue' },
        specRight: { value: 'MARDIS / 05', label: 'Front-End Funnel' },
      },
      {
        id: 'fe-web-conversion',
        deckId: 'frontend-growth',
        indexLabel: '02 / 04',
        title: 'Web Conversion',
        tag: 'MOBILE-FIRST UX · B2B / D2C PATHS · WEBHOOK LEAD CAPTURE',
        artwork: 'web-conversion',
        auditTierDefault: '03 Revenue Engine (₹1.35L – ₹1.85L · Transformation)',
        badge: 'MARDIS / 05 · 02 / 04',
        subtitle: 'The Front-End Experience That Feeds the System',
        headlineLines: [
          { text: 'Web Conversion.' },
          { text: 'Mobile-first UX.', accent: true },
          { text: 'B2B / D2C paths.' },
          { text: 'Webhook capture.', accent: true },
        ],
        summary:
          'High-clarity web experiences built mobile-first for B2B Industrial RFQ journeys and High-Ticket D2C consultations—wired directly into webhook lead capture.',
        problemTitle: 'The Traditional Stack',
        problemPoints: [
          'Cluttered desktop-only layouts frustrate mobile decision-makers.',
          'One generic contact form tries to serve completely different buyer paths.',
          'Form submissions land in unmonitored email inboxes instead of CRM.',
        ],
        architectureFlow: ['MOBILE-FIRST UX', 'B2B / D2C PATHS', 'WEBHOOK LEAD CAPTURE', 'n8n → CRM'],
        deliverables: [
          'Mobile-first UX designed for clarity, speed, and buyer trust',
          'Dedicated B2B / D2C conversion paths tailored to your offer',
          'Webhook lead capture pushing structured data straight into n8n',
          'Landing page optimization tied to real campaign performance',
        ],
        specLeft: { value: 'MOBILE-1ST', label: 'B2B / D2C Paths' },
        specRight: { value: 'WEBHOOK', label: 'Direct Lead Capture' },
      },
      {
        id: 'fe-commercial-creative',
        deckId: 'frontend-growth',
        indexLabel: '03 / 04',
        title: 'Commercial Creative',
        tag: 'SCRIPT + STORYBOARD · HIGH-PRODUCTION EDITS · REELS / HERO / ADS',
        artwork: 'commercial-creative',
        auditTierDefault: '03 Revenue Engine (₹1.35L – ₹1.85L · Transformation)',
        badge: 'MARDIS / 05 · 03 / 04',
        subtitle: 'The Front-End Experience That Feeds the System',
        headlineLines: [
          { text: 'Commercial Creative.' },
          { text: 'Script + storyboard.', accent: true },
          { text: 'High-production edits.' },
          { text: 'Reels / hero / ads.', accent: true },
        ],
        summary:
          'Intentional commercial production that positions your business as the category authority—from script and storyboard planning to high-production edits for Reels, hero films, and paid ads.',
        problemTitle: 'The Traditional Stack',
        problemPoints: [
          'Random social posts with no script, narrative, or commercial objective.',
          'Low-effort visuals undermine trust for high-ticket and industrial brands.',
          'Creative production is disconnected from ad performance needs.',
        ],
        architectureFlow: ['SCRIPT + STORYBOARD', 'HIGH-PRODUCTION EDITS', 'REELS / HERO / ADS', 'BRANDING & PROMOTIONS'],
        deliverables: [
          'Script + storyboard engineered around buyer objections and clarity',
          'High-production edits with sharp pacing, visuals, and sound',
          'Reels, hero films, and ad creatives ready for multi-channel deployment',
          'Consistent brand positioning across web and paid campaigns',
        ],
        specLeft: { value: 'SCRIPT → EDIT', label: 'Commercial Production' },
        specRight: { value: 'REELS / ADS', label: 'Hero & Performance' },
      },
      {
        id: 'fe-performance',
        deckId: 'frontend-growth',
        indexLabel: '04 / 04',
        title: 'Performance',
        tag: 'META + GOOGLE · REGIONAL TARGETING · CLOSED-REVENUE ATTRIBUTION',
        artwork: 'performance-growth',
        auditTierDefault: '02 Growth Retainer (₹15K – ₹30K / MO · Optimization)',
        badge: 'MARDIS / 05 · 04 / 04',
        subtitle: 'The Front-End Experience That Feeds the System',
        headlineLines: [
          { text: 'Performance.' },
          { text: 'Meta + Google.', accent: true },
          { text: 'Regional targeting.' },
          { text: 'Closed attribution.', accent: true },
        ],
        summary:
          'Disciplined paid acquisition across Meta and Google built around regional targeting and closed-revenue attribution—measuring campaigns by real pipeline outcomes.',
        problemTitle: 'The Traditional Stack',
        problemPoints: [
          'Ad reports celebrate clicks and impressions without showing closed revenue.',
          'Untargeted geographic spend leaks budget outside serviceable areas.',
          'No feedback loop between sales pipeline quality and ad optimization.',
        ],
        architectureFlow: ['META + GOOGLE', 'REGIONAL TARGETING', 'LANDING CAPTURE', 'CLOSED-REVENUE ATTRIBUTION'],
        deliverables: [
          'Meta + Google ad campaign management aligned with sales capacity',
          'Regional targeting across Coimbatore, Tamil Nadu, and target belts',
          'Closed-revenue attribution connecting ad spend to CRM deal outcomes',
          'Ongoing revenue leak analysis and landing page optimization',
        ],
        specLeft: { value: 'META + GOOG', label: 'Regional Targeting' },
        specRight: { value: 'CLOSED ATTR.', label: 'Pipeline-Linked' },
      },
    ],
  },

  // ──────────────────────────────────────────────────────────────────────────
  // DECK 05 / 05 · Sectors & Pricing (MARDIS / 06–07 — Slate/Gold #8A7B4F · WIDE)
  // ──────────────────────────────────────────────────────────────────────────
  {
    id: 'sectors-pricing',
    slideCode: 'MARDIS / 06–07',
    orderLabel: '05 / 05',
    name: 'Sectors & Pricing',
    subtitle: 'Built Around Operating Reality · Choose the Depth of Transformation',
    kicker: 'MARDIS / 06–07 · 05 / 05',
    accent: '#8A7B4F',
    accentGlow: 'rgba(138, 123, 79, 0.34)',
    landscape: true,
    cards: [
      {
        id: 'sector-01-b2b-industrial',
        deckId: 'sectors-pricing',
        indexLabel: '01 / 06',
        title: '01 B2B Industrial',
        tag: 'RFQ → QUOTE → FOLLOW-UP · MANUFACTURING · MACHINERY · COMPONENTS',
        artwork: 'sector-b2b-industrial',
        urlBar: 'mardis.systems/sectors/01-b2b-industrial',
        auditTierDefault: '03 Revenue Engine (₹1.35L – ₹1.85L · Transformation)',
        badge: 'MARDIS / 06 · SECTOR 01',
        subtitle: 'Built Around Operating Reality',
        headlineLines: [
          { text: '01 B2B Industrial.' },
          { text: 'RFQ → Quote →', accent: true },
          { text: 'Follow-up.' },
          { text: 'Engineered for scale.', accent: true },
        ],
        summary:
          'Purpose-built for Manufacturing, Machinery, and Component suppliers across Coimbatore and industrial hubs—connecting incoming RFQs, quotation tracking, and structured 3/7/14-day follow-ups.',
        problemTitle: 'Typical Industrial Friction',
        problemPoints: [
          'RFQs arrive across web, WhatsApp, and email with slow manual responses.',
          'Quotations go out without systematic 3/7/14-day follow-up.',
          'Founders lack clear visibility into quoted value and rep activity.',
        ],
        architectureFlow: ['RFQ CAPTURE', 'INSTANT ROUTING', 'QUOTE SENT', '3 / 7 / 14 FOLLOW-UP'],
        deliverables: [
          'B2B Industrial web & RFQ capture wired into n8n and CRM',
          'Speed-to-Lead (< 60s response target) with instant rep assignment',
          'Automated 3-day, 7-day, and 14-day quotation follow-up drips',
          'Founder-level pipeline visibility across active RFQs and deals',
        ],
        specLeft: { value: 'RFQ → QUOTE', label: 'Follow-Up Motion' },
        specRight: { value: 'INDUSTRIAL', label: 'Mfg · Machinery · Parts' },
      },
      {
        id: 'sector-02-high-ticket',
        deckId: 'sectors-pricing',
        indexLabel: '02 / 06',
        title: '02 High-Ticket',
        tag: 'LEAD → CONSULT → CLOSE · CLINICS · INTERIORS · REAL ESTATE',
        artwork: 'sector-high-ticket',
        urlBar: 'mardis.systems/sectors/02-high-ticket',
        auditTierDefault: '03 Revenue Engine (₹1.35L – ₹1.85L · Transformation)',
        badge: 'MARDIS / 06 · SECTOR 02',
        subtitle: 'Built Around Operating Reality',
        headlineLines: [
          { text: '02 High-Ticket.' },
          { text: 'Lead → Consult →', accent: true },
          { text: 'Close.' },
          { text: 'Built for trust.', accent: true },
        ],
        summary:
          'Designed for Clinics, Interiors, and Real Estate teams where buyer trust and response speed directly drive booked consultations and closed high-value projects.',
        problemTitle: 'Typical High-Ticket Friction',
        problemPoints: [
          'High-intent inquiries cool down when replies take hours.',
          'Unqualified leads consume consultant and designer calendars.',
          'No structured follow-up after initial consultations or proposals.',
        ],
        architectureFlow: ['LEAD CAPTURE', 'WHATSAPP QUALIFY', 'CONSULTATION', 'CLOSE'],
        deliverables: [
          'High-trust mobile-first landing pages & commercial creative assets',
          'Speed-to-Lead (< 60s response target) + WhatsApp routing',
          'Structured CRM pipeline from Lead → Consult → Close',
          'Automated consultation & proposal follow-up drips',
        ],
        specLeft: { value: 'LEAD → CLOSE', label: 'Consult Motion' },
        specRight: { value: 'HIGH-TICKET', label: 'Clinics · Interiors · RE' },
      },
      {
        id: 'sector-03-retainer-dist',
        deckId: 'sectors-pricing',
        indexLabel: '03 / 06',
        title: '03 Retainer / Distribution',
        tag: 'ONBOARD → RENEW → EXPAND · WHOLESALERS · AGENCIES · MAINTENANCE',
        artwork: 'sector-retainer-dist',
        urlBar: 'mardis.systems/sectors/03-retainer-distribution',
        auditTierDefault: '02 Growth Retainer (₹15K – ₹30K / MO · Optimization)',
        badge: 'MARDIS / 06 · SECTOR 03',
        subtitle: 'Built Around Operating Reality',
        headlineLines: [
          { text: '03 Retainer /' },
          { text: 'Distribution.', accent: true },
          { text: 'Onboard → Renew' },
          { text: '→ Expand.', accent: true },
        ],
        summary:
          'Structured for Wholesalers, Agencies, and Maintenance businesses where customer history, timely renewals, and repeat-account expansion drive long-term compounding revenue.',
        problemTitle: 'Typical Retainer & Distribution Friction',
        problemPoints: [
          'Customer history remains fragmented across billing sheets and chats.',
          'Renewals and repeat orders rely on manual reminders.',
          'Account expansion opportunities are missed without CRM visibility.',
        ],
        architectureFlow: ['ONBOARD', 'DELIVERY SYNC', 'RENEW CADENCE', 'EXPAND ACCOUNT'],
        deliverables: [
          'Centralized CRM account history and stage governance',
          'Automated onboarding, renewal, and reactivation workflows via n8n',
          'WhatsApp / Mail communication flows keeping accounts engaged',
          'Management visibility across active accounts and renewal cycles',
        ],
        specLeft: { value: 'RENEW → GROW', label: 'Account Motion' },
        specRight: { value: 'DISTRIBUTION', label: 'Wholesale · Agencies · AMC' },
      },
      {
        id: 'pricing-01-revops-setup',
        deckId: 'sectors-pricing',
        indexLabel: '04 / 06',
        title: '01 RevOps Setup · ₹25K – ₹45K',
        tag: 'INFRASTRUCTURE · SPEED TO LEAD · CRM · AUTOMATED FOLLOW-UPS',
        artwork: 'pricing-revops',
        urlBar: 'mardis.co/tiers/01-revops-setup',
        isPricingTier: true,
        auditTierDefault: '01 RevOps Setup (₹25K – ₹45K · Infrastructure)',
        badge: 'MARDIS / 07 · INFRASTRUCTURE',
        subtitle: 'Choose the Depth of Transformation',
        headlineLines: [
          { text: '01 RevOps Setup.' },
          { text: '₹25K – ₹45K.', accent: true },
          { text: 'Core revenue' },
          { text: 'infrastructure.', accent: true },
        ],
        summary:
          'The Infrastructure tier for businesses ready to install a disciplined Speed to Lead system, structured CRM setup, automated follow-ups, and clean sales funnel improvements.',
        problemTitle: 'What This Tier Solves',
        problemPoints: [
          'Stops leads from sitting untouched in inboxes and spreadsheets.',
          'Eliminates missed quotation follow-ups with structured 3/7/14 drips.',
          'Gives founders live visibility over deal stages and rep activity.',
        ],
        architectureFlow: ['SPEED TO LEAD', 'CRM SETUP', 'AUTOMATED FOLLOW-UPS', 'SALES FUNNEL IMPROVEMENTS'],
        deliverables: [
          'Speed to Lead System (< 60s response target & instant routing)',
          'CRM Setup (structured deal stages, rep activity & management visibility)',
          'Automated Follow-ups (3-day, 7-day & 14-day reactivation drips)',
          'Sales Funnel Improvements removing handoff friction',
        ],
        specLeft: { value: '₹25K – ₹45K', label: 'Infrastructure Tier' },
        specRight: { value: 'TIER 01', label: 'RevOps Setup' },
      },
      {
        id: 'pricing-02-growth-retainer',
        deckId: 'sectors-pricing',
        indexLabel: '05 / 06',
        title: '02 Growth Retainer · ₹15K – ₹30K / MO',
        tag: 'OPTIMIZATION · AD CAMPAIGNS · LEAK ANALYSIS · LANDING UX',
        artwork: 'pricing-growth',
        urlBar: 'mardis.co/tiers/02-growth-retainer',
        isPricingTier: true,
        auditTierDefault: '02 Growth Retainer (₹15K – ₹30K / MO · Optimization)',
        badge: 'MARDIS / 07 · OPTIMIZATION',
        subtitle: 'Choose the Depth of Transformation',
        headlineLines: [
          { text: '02 Growth Retainer.' },
          { text: '₹15K – ₹30K / MO.', accent: true },
          { text: 'Continuous' },
          { text: 'optimization.', accent: true },
        ],
        summary:
          'The Optimization tier combining disciplined AD Campaign Management, ongoing Revenue Leak Analysis, landing page optimization, and consistent online presence.',
        problemTitle: 'What This Tier Solves',
        problemPoints: [
          'Replaces ad-hoc boosting with structured Meta + Google campaign management.',
          'Continuously identifies and patches funnel drop-offs via leak analysis.',
          'Keeps landing pages and online presence aligned with buyer intent.',
        ],
        architectureFlow: ['AD CAMPAIGN MGMT', 'REVENUE LEAK ANALYSIS', 'LANDING PAGE OPT.', 'ONLINE PRESENCE'],
        deliverables: [
          'AD Campaign Management across Meta + Google with regional targeting',
          'Revenue Leak Analysis tracking funnel health from click to CRM',
          'Landing page optimization for higher conversion clarity',
          'Online Presence alignment supporting buyer trust',
        ],
        specLeft: { value: '₹15K–₹30K/MO', label: 'Optimization Tier' },
        specRight: { value: 'TIER 02', label: 'Growth Retainer' },
      },
      {
        id: 'pricing-03-revenue-engine',
        deckId: 'sectors-pricing',
        indexLabel: '06 / 06',
        title: '03 Revenue Engine · ₹1.35L – ₹1.85L',
        tag: 'TRANSFORMATION · B2B & D2C · COMPLETE INFRASTRUCTURE · BRANDING',
        artwork: 'pricing-engine',
        urlBar: 'mardis.co/tiers/03-revenue-engine',
        isPricingTier: true,
        auditTierDefault: '03 Revenue Engine (₹1.35L – ₹1.85L · Transformation)',
        badge: 'MARDIS / 07 · TRANSFORMATION',
        subtitle: 'Choose the Depth of Transformation',
        headlineLines: [
          { text: '03 Revenue Engine.' },
          { text: '₹1.35L – ₹1.85L.', accent: true },
          { text: 'Full-stack' },
          { text: 'transformation.', accent: true },
        ],
        summary:
          'Our flagship Transformation tier—installing the complete MARDIS Revenue OS across B2B & D2C Architecture, Complete Infrastructure, Complete Optimization, and Branding & Promotions.',
        problemTitle: 'What This Tier Solves',
        problemPoints: [
          'Eliminates vendor silos by uniting RevOps, Web, Growth, and Creative.',
          'Installs one connected operating layer from first click to retention.',
          'Equips scaling enterprises with owned infrastructure and market authority.',
        ],
        architectureFlow: ['B2B & D2C ARCH.', 'COMPLETE INFRASTRUCTURE', 'COMPLETE OPTIMIZATION', 'BRANDING & PROMOTIONS'],
        deliverables: [
          'B2B & D2C Architecture (mobile-first web conversion & webhook capture)',
          'Complete Infrastructure (n8n, CRM, < 60s Speed-to-Lead & 3/7/14 drips)',
          'Complete Optimization (Meta + Google campaigns & closed attribution)',
          'Branding & Promotions (commercial creative, Reels, hero films & ads)',
        ],
        specLeft: { value: '₹1.35L–₹1.85L', label: 'Transformation Tier' },
        specRight: { value: 'TIER 03', label: 'Revenue Engine' },
      },
    ],
  },
]

export const ALL_SYSTEM_CARDS: SystemCard[] = COVERFLOW_DECKS.flatMap((d) => d.cards)

export const CARD_BY_ID: Record<string, SystemCard> = Object.fromEntries(
  ALL_SYSTEM_CARDS.map((card) => [card.id, card])
)

export const DECK_BY_ID: Record<DeckId, CoverflowDeckData> = Object.fromEntries(
  COVERFLOW_DECKS.map((deck) => [deck.id, deck])
) as Record<DeckId, CoverflowDeckData>

// 24 Hero Mosaic Wall tiles (3 rows x 8) — every tile represents a real module from Slides 02–07
export const HERO_MOSAIC_TILES: HeroTileData[] = [
  // Row 1 (8 tiles)
  { id: 't01', label: '01 / Acquire', category: 'MARDIS / 02', artwork: 'os-acquire', targetCardId: 'leak-01-acquire', targetDeckId: 'leakage-map' },
  { id: 't02', label: '02 / Respond', category: 'MARDIS / 02', artwork: 'os-respond', targetCardId: 'leak-02-respond', targetDeckId: 'leakage-map' },
  { id: 't03', label: '03 / Convert', category: 'MARDIS / 02', artwork: 'os-convert', targetCardId: 'leak-03-convert', targetDeckId: 'leakage-map' },
  { id: 't04', label: 'Traditional vs MARDIS OS', category: 'MARDIS / 02', artwork: 'mardis-revenue-os', targetCardId: 'leak-mardis-os', targetDeckId: 'leakage-map' },
  { id: 't05', label: '01 RevOps', category: 'SYSTEM / 01', artwork: 'sys-01-revops', targetCardId: 'sys-01-revops', targetDeckId: 'revenue-os' },
  { id: 't06', label: '02 Web', category: 'SYSTEM / 02', artwork: 'sys-02-web', targetCardId: 'sys-02-web', targetDeckId: 'revenue-os' },
  { id: 't07', label: '03 Growth', category: 'SYSTEM / 03', artwork: 'sys-03-growth', targetCardId: 'sys-03-growth', targetDeckId: 'revenue-os' },
  { id: 't08', label: '04 Creative', category: 'SYSTEM / 04', artwork: 'sys-04-creative', targetCardId: 'sys-04-creative', targetDeckId: 'revenue-os' },

  // Row 2 (8 tiles)
  { id: 't09', label: 'WEB / ADS → n8n → CRM', category: 'MARDIS / 04', artwork: 'system-pipeline', targetCardId: 'revops-system-pipeline', targetDeckId: 'revops' },
  { id: 't10', label: 'Speed-to-Lead <60s', category: 'MARDIS / 04', artwork: 'speed-to-lead', targetCardId: 'revops-speed-to-lead', targetDeckId: 'revops' },
  { id: 't11', label: '3/7/14 Proposal Drips', category: 'MARDIS / 04', artwork: 'proposal-drips', targetCardId: 'revops-proposal-drips', targetDeckId: 'revops' },
  { id: 't12', label: 'Pipeline Control', category: 'MARDIS / 04', artwork: 'pipeline-control', targetCardId: 'revops-pipeline-control', targetDeckId: 'revops' },
  { id: 't13', label: 'Attention → Revenue Funnel', category: 'MARDIS / 05', artwork: 'frontend-funnel', targetCardId: 'fe-funnel', targetDeckId: 'frontend-growth' },
  { id: 't14', label: 'Web Conversion', category: 'MARDIS / 05', artwork: 'web-conversion', targetCardId: 'fe-web-conversion', targetDeckId: 'frontend-growth' },
  { id: 't15', label: 'Commercial Creative', category: 'MARDIS / 05', artwork: 'commercial-creative', targetCardId: 'fe-commercial-creative', targetDeckId: 'frontend-growth' },
  { id: 't16', label: 'Meta + Google Attribution', category: 'MARDIS / 05', artwork: 'performance-growth', targetCardId: 'fe-performance', targetDeckId: 'frontend-growth' },

  // Row 3 (8 tiles)
  { id: 't17', label: 'B2B Industrial', category: 'MARDIS / 06', artwork: 'sector-b2b-industrial', targetCardId: 'sector-01-b2b-industrial', targetDeckId: 'sectors-pricing' },
  { id: 't18', label: 'High-Ticket', category: 'MARDIS / 06', artwork: 'sector-high-ticket', targetCardId: 'sector-02-high-ticket', targetDeckId: 'sectors-pricing' },
  { id: 't19', label: 'Retainer / Distribution', category: 'MARDIS / 06', artwork: 'sector-retainer-dist', targetCardId: 'sector-03-retainer-dist', targetDeckId: 'sectors-pricing' },
  { id: 't20', label: 'RevOps Setup ₹25K–₹45K', category: 'MARDIS / 07', artwork: 'pricing-revops', targetCardId: 'pricing-01-revops-setup', targetDeckId: 'sectors-pricing' },
  { id: 't21', label: 'Growth Retainer ₹15K–₹30K/MO', category: 'MARDIS / 07', artwork: 'pricing-growth', targetCardId: 'pricing-02-growth-retainer', targetDeckId: 'sectors-pricing' },
  { id: 't22', label: 'Revenue Engine ₹1.35L–₹1.85L', category: 'MARDIS / 07', artwork: 'pricing-engine', targetCardId: 'pricing-03-revenue-engine', targetDeckId: 'sectors-pricing' },
  { id: 't23', label: 'The Traditional Stack', category: 'MARDIS / 02', artwork: 'traditional-stack', targetCardId: 'leak-traditional-stack', targetDeckId: 'leakage-map' },
  { id: 't24', label: 'The MARDIS Revenue OS', category: 'MARDIS / 02', artwork: 'mardis-revenue-os', targetCardId: 'leak-mardis-os', targetDeckId: 'leakage-map' },
]

// 11 Clean Official Deck Directory Rows — ZERO fabricated percentages or fake stats
export const TERMINAL_ROWS: TerminalRow[] = [
  {
    id: 'revenue-leakage-map',
    num: '01',
    label: 'Revenue Leakage Map',
    slug: 'revenue-leakage-map',
    description: 'From First Click → Closed Deal → Retention. Mapping 01 Acquire, 02 Respond, and 03 Convert.',
    cardIds: ['leak-01-acquire', 'leak-02-respond', 'leak-03-convert', 'leak-traditional-stack', 'leak-mardis-os'],
    telemetry: {
      statusStripTitle: 'MARDIS / 02 · REVENUE LEAKAGE MAP',
      activeTag: 'ACTIVE / OS MAP',
      rightBadge: 'MARDIS / 02',
      sparkline: [25, 40, 38, 56, 62, 78, 88],
      workflowTitle: 'FROM FIRST CLICK → CLOSED DEAL → RETENTION',
      workflowNodes: [
        { title: '01 / ACQUIRE', subtitle: '(Ads & Web)', icon: 'search' },
        { title: '02 / RESPOND', subtitle: '(< 60s Target)', icon: 'nodes', active: true },
        { title: '03 / CONVERT', subtitle: '(Quote / RFQ)', icon: 'crm' },
        { title: 'DELIVERY', subtitle: '(Unified History)', icon: 'whatsapp' },
        { title: 'RETENTION', subtitle: '(Founder View)', icon: 'eye' },
      ],
      slaText: 'MARDIS REVENUE OS // MARKETING → SALES → DELIVERY → RETENTION',
      card01: {
        kicker: '01 // SPEED-TO-LEAD TARGET',
        pill: 'INSTANT ROUTE',
        value: '< 60',
        unit: 'SEC TARGET',
        gaugePct: 82,
        flow: ['WEB / ADS', 'n8n', 'CRM'],
        targetCardId: 'leak-02-respond',
      },
      card02: {
        kicker: '02 // FRONT-END ACQUISITION',
        query: 'Meta + Google · Regional Targeting',
        chips: ['ADS & INBOUND', 'WEBSITE CONV.', 'WEBHOOK CAPTURE'],
        highlightValue: '01–03',
        highlightLabel: 'STAGES MAPPED',
        channelLabel: 'CLOSED ATTR.',
        targetCardId: 'leak-01-acquire',
      },
      card03: {
        kicker: '03 // OPERATING REALITY',
        url: 'mardis.systems/revenue-leakage-map',
        caption: 'MARKETING → SALES → DELIVERY → RETENTION',
        builderTitle: 'STAGE MAP',
        targetCardId: 'leak-mardis-os',
      },
      card04: {
        kicker: '04 // 3 / 7 / 14-DAY PROPOSAL DRIPS',
        steps: ['D03 FOLLOW-UP', 'D07 FOLLOW-UP', 'D14 REACTIVATE'],
        badgeValue: '3/7/14',
        badgeLabel: 'CADENCE',
        bars: [35, 48, 42, 60, 54, 72, 66, 86],
        targetCardId: 'leak-03-convert',
      },
      comparison: {
        traditional: 'Leads sit in inboxes / spreadsheets · Quotes go out with no follow-up',
        mardis: 'Automated 3/7/14-day follow-ups · Founder-level pipeline visibility',
      },
      auditTier: 'Not sure yet — Start with 20-Min Audit',
    },
  },
  {
    id: 'b2b-industrial',
    num: '02',
    label: 'B2B Industrial',
    slug: 'b2b-industrial',
    description: 'Manufacturing · Machinery · Component suppliers — RFQ → Quote → Follow-up.',
    cardIds: ['sector-01-b2b-industrial', 'revops-system-pipeline', 'revops-speed-to-lead', 'revops-proposal-drips'],
    telemetry: {
      statusStripTitle: 'MARDIS / 06 · B2B INDUSTRIAL',
      activeTag: 'ACTIVE / RFQ',
      rightBadge: 'SECTOR 01',
      sparkline: [28, 42, 36, 58, 52, 74, 86],
      workflowTitle: 'B2B INDUSTRIAL MOTION (RFQ → QUOTE → FOLLOW-UP)',
      workflowNodes: [
        { title: 'RFQ INQUIRY', subtitle: '(Web / Ads)', icon: 'search' },
        { title: 'n8n ROUTER', subtitle: '(Instant Assign)', icon: 'nodes', active: true },
        { title: 'CRM PIPELINE', subtitle: '(Quote Stage)', icon: 'crm' },
        { title: 'WHATSAPP', subtitle: '& Mail Drips', icon: 'whatsapp' },
        { title: 'FOUNDER', subtitle: 'VISIBILITY', icon: 'eye' },
      ],
      slaText: 'OPERATING FLOW // RFQ → QUOTE → 3 / 7 / 14-DAY FOLLOW-UP',
      card01: {
        kicker: '01 // SPEED-TO-LEAD',
        pill: '< 60S TARGET',
        value: '< 60',
        unit: 'SEC TARGET',
        gaugePct: 80,
        flow: ['RFQ', 'n8n', 'WHATSAPP'],
        targetCardId: 'revops-speed-to-lead',
      },
      card02: {
        kicker: '02 // FRONT-END ACQUISITION',
        query: 'Manufacturing · Machinery · Components',
        chips: ['META + GOOGLE', 'REGIONAL TARGET', 'WEBHOOK CAPTURE'],
        highlightValue: 'B2B',
        highlightLabel: 'INDUSTRIAL PATH',
        channelLabel: 'COIMBATORE',
        targetCardId: 'fe-performance',
      },
      card03: {
        kicker: '03 // OPERATING REALITY',
        url: 'mardis.systems/sectors/01-b2b-industrial',
        caption: 'RFQ → QUOTE → FOLLOW-UP · MANUFACTURING & MACHINERY',
        builderTitle: 'RFQ CAPTURE',
        targetCardId: 'sector-01-b2b-industrial',
      },
      card04: {
        kicker: '04 // 3 / 7 / 14-DAY PROPOSAL DRIPS',
        steps: ['D03 FOLLOW-UP', 'D07 FOLLOW-UP', 'D14 REACTIVATE'],
        badgeValue: '3/7/14',
        badgeLabel: 'AUTO DRIP',
        bars: [34, 48, 42, 64, 58, 76, 68, 88],
        targetCardId: 'revops-proposal-drips',
      },
      comparison: {
        traditional: 'RFQs sit in inboxes · Quotes go out with no structured follow-up',
        mardis: 'WEB / ADS → n8n → CRM · Structured 3/7/14 quotation drips',
      },
      auditTier: '03 Revenue Engine (₹1.35L – ₹1.85L · Transformation)',
    },
  },
  {
    id: 'high-ticket-services',
    num: '03',
    label: 'High-Ticket Services',
    slug: 'high-ticket-services',
    description: 'Clinics · Interiors · Real estate — Lead → Consult → Close.',
    cardIds: ['sector-02-high-ticket', 'fe-web-conversion', 'fe-commercial-creative', 'revops-speed-to-lead'],
    telemetry: {
      statusStripTitle: 'MARDIS / 06 · HIGH-TICKET SERVICES',
      activeTag: 'ACTIVE / CONSULT',
      rightBadge: 'SECTOR 02',
      sparkline: [32, 38, 52, 48, 66, 72, 85],
      workflowTitle: 'HIGH-TICKET MOTION (LEAD → CONSULT → CLOSE)',
      workflowNodes: [
        { title: 'LEAD CAPTURE', subtitle: '(Creative + Web)', icon: 'search' },
        { title: 'n8n ROUTING', subtitle: '(< 60s Target)', icon: 'nodes', active: true },
        { title: 'CONSULTATION', subtitle: '(CRM Stage)', icon: 'crm' },
        { title: 'WHATSAPP', subtitle: 'FOLLOW-UP', icon: 'whatsapp' },
        { title: 'CLOSE', subtitle: 'PIPELINE VIEW', icon: 'eye' },
      ],
      slaText: 'OPERATING FLOW // LEAD → CONSULT → CLOSE',
      card01: {
        kicker: '01 // SPEED-TO-LEAD',
        pill: 'ROUND-ROBIN',
        value: '< 60',
        unit: 'SEC TARGET',
        gaugePct: 84,
        flow: ['LEAD', 'n8n', 'CONSULT'],
        targetCardId: 'revops-speed-to-lead',
      },
      card02: {
        kicker: '02 // FRONT-END ACQUISITION',
        query: 'Clinics · Interiors · Real Estate',
        chips: ['META + GOOGLE', 'REGIONAL TARGET', 'WEBHOOK CAPTURE'],
        highlightValue: 'D2C',
        highlightLabel: 'CONSULT PATH',
        channelLabel: 'HIGH-TRUST',
        targetCardId: 'fe-web-conversion',
      },
      card03: {
        kicker: '03 // OPERATING REALITY',
        url: 'mardis.systems/sectors/02-high-ticket',
        caption: 'LEAD → CONSULT → CLOSE · CLINICS · INTERIORS · REAL ESTATE',
        builderTitle: 'CONSULT PATH',
        targetCardId: 'sector-02-high-ticket',
      },
      card04: {
        kicker: '04 // 3 / 7 / 14-DAY PROPOSAL DRIPS',
        steps: ['D03 FOLLOW-UP', 'D07 FOLLOW-UP', 'D14 REACTIVATE'],
        badgeValue: '3/7/14',
        badgeLabel: 'CADENCE',
        bars: [38, 52, 48, 66, 62, 78, 74, 90],
        targetCardId: 'revops-proposal-drips',
      },
      comparison: {
        traditional: 'Inquiries wait in spreadsheets · Consultations stall without follow-up',
        mardis: 'Instant WhatsApp routing · Structured consultation-to-close pipeline',
      },
      auditTier: '03 Revenue Engine (₹1.35L – ₹1.85L · Transformation)',
    },
  },
  {
    id: 'retainer-distribution',
    num: '04',
    label: 'Retainer & Distribution',
    slug: 'retainer-distribution',
    description: 'Wholesalers · Agencies · Maintenance — Onboard → Renew → Expand.',
    cardIds: ['sector-03-retainer-dist', 'revops-pipeline-control', 'revops-system-pipeline', 'pricing-02-growth-retainer'],
    telemetry: {
      statusStripTitle: 'MARDIS / 06 · RETAINER & DISTRIBUTION',
      activeTag: 'ACTIVE / RENEW',
      rightBadge: 'SECTOR 03',
      sparkline: [30, 44, 48, 58, 64, 76, 88],
      workflowTitle: 'RETAINER / DISTRIBUTION MOTION (ONBOARD → RENEW → EXPAND)',
      workflowNodes: [
        { title: 'ONBOARD', subtitle: '(CRM Account)', icon: 'search' },
        { title: 'n8n TRIGGERS', subtitle: '(Lifecycle)', icon: 'nodes', active: true },
        { title: 'DELIVERY', subtitle: '(Unified Log)', icon: 'crm' },
        { title: 'RENEW', subtitle: '(WA / Mail)', icon: 'whatsapp' },
        { title: 'EXPAND', subtitle: '(Account View)', icon: 'eye' },
      ],
      slaText: 'OPERATING FLOW // ONBOARD → RENEW → EXPAND',
      card01: {
        kicker: '01 // SPEED-TO-LEAD',
        pill: 'INSTANT ASSIGN',
        value: '< 60',
        unit: 'SEC TARGET',
        gaugePct: 78,
        flow: ['ONBOARD', 'RENEW', 'EXPAND'],
        targetCardId: 'sector-03-retainer-dist',
      },
      card02: {
        kicker: '02 // FRONT-END ACQUISITION',
        query: 'Wholesalers · Agencies · Maintenance',
        chips: ['META + GOOGLE', 'REGIONAL TARGET', 'CRM HISTORY'],
        highlightValue: 'LTV',
        highlightLabel: 'ACCOUNT FLOW',
        channelLabel: 'RETENTION',
        targetCardId: 'revops-pipeline-control',
      },
      card03: {
        kicker: '03 // OPERATING REALITY',
        url: 'mardis.systems/sectors/03-retainer-distribution',
        caption: 'ONBOARD → RENEW → EXPAND · WHOLESALERS · AGENCIES · AMC',
        builderTitle: 'ACCOUNT LOG',
        targetCardId: 'sector-03-retainer-dist',
      },
      card04: {
        kicker: '04 // 3 / 7 / 14-DAY PROPOSAL DRIPS',
        steps: ['D03 FOLLOW-UP', 'D07 FOLLOW-UP', 'D14 REACTIVATE'],
        badgeValue: '3/7/14',
        badgeLabel: 'RENEWAL',
        bars: [36, 46, 52, 62, 68, 74, 82, 88],
        targetCardId: 'revops-proposal-drips',
      },
      comparison: {
        traditional: 'Customer history remains fragmented · Renewals tracked manually',
        mardis: 'Unified CRM history · Automated onboarding & renewal touchpoints',
      },
      auditTier: '02 Growth Retainer (₹15K – ₹30K / MO · Optimization)',
    },
  },
  {
    id: 'revops-infrastructure',
    num: '05',
    label: 'RevOps Infrastructure',
    slug: 'revops-infrastructure',
    description: 'The Automation Layer Behind the Revenue Engine — WEB / ADS → n8n → CRM → WHATSAPP / MAIL.',
    cardIds: ['revops-system-pipeline', 'revops-speed-to-lead', 'revops-proposal-drips', 'revops-pipeline-control'],
    telemetry: {
      statusStripTitle: 'MARDIS / 04 · REVOPS INFRASTRUCTURE',
      activeTag: 'SYSTEM / 01',
      rightBadge: 'MARDIS / 04',
      sparkline: [34, 48, 44, 62, 70, 80, 92],
      workflowTitle: 'SYSTEM PIPELINE (WEB / ADS → n8n → CRM → WHATSAPP / MAIL)',
      workflowNodes: [
        { title: 'WEB / ADS', subtitle: '(Lead Capture)', icon: 'search' },
        { title: 'n8n ENGINE', subtitle: '(Automation)', icon: 'nodes', active: true },
        { title: 'CRM PIPELINE', subtitle: '(Deal Stages)', icon: 'crm' },
        { title: 'WHATSAPP', subtitle: '/ Mail Dispatch', icon: 'whatsapp' },
        { title: 'PIPELINE', subtitle: 'CONTROL', icon: 'eye' },
      ],
      slaText: 'SYSTEM / 01 REVOPS // ROUTE · AUTOMATE · MEASURE',
      card01: {
        kicker: '01 // SPEED-TO-LEAD',
        pill: 'ROUND-ROBIN',
        value: '< 60',
        unit: 'SEC TARGET',
        gaugePct: 86,
        flow: ['WEB / ADS', 'n8n', 'WHATSAPP'],
        targetCardId: 'revops-speed-to-lead',
      },
      card02: {
        kicker: '02 // AUTOMATION LAYER',
        query: 'WEB / ADS → n8n → CRM → WHATSAPP / MAIL',
        chips: ['INSTANT ASSIGN', 'ROUND-ROBIN', 'DEAL STAGES'],
        highlightValue: 'n8n',
        highlightLabel: 'ORCHESTRATOR',
        channelLabel: 'WA / MAIL',
        targetCardId: 'revops-system-pipeline',
      },
      card03: {
        kicker: '03 // PIPELINE CONTROL',
        url: 'mardis.systems/revops/pipeline-control',
        caption: 'DEAL STAGES · REP ACTIVITY · MANAGEMENT VISIBILITY',
        builderTitle: 'CRM STAGES',
        targetCardId: 'revops-pipeline-control',
      },
      card04: {
        kicker: '04 // 3 / 7 / 14-DAY PROPOSAL DRIPS',
        steps: ['D03 FOLLOW-UP', 'D07 FOLLOW-UP', 'D14 REACTIVATE'],
        badgeValue: '3/7/14',
        badgeLabel: 'PROPOSAL DRIP',
        bars: [40, 50, 58, 66, 72, 78, 86, 92],
        targetCardId: 'revops-proposal-drips',
      },
      comparison: {
        traditional: 'Manual inbox sorting · Unstructured follow-ups · Blind spots',
        mardis: 'Instant < 60s assignment · Automated drips · Founder visibility',
      },
      auditTier: '01 RevOps Setup (₹25K – ₹45K · Infrastructure)',
    },
  },
  {
    id: 'web-conversion',
    num: '06',
    label: 'Web Conversion',
    slug: 'web-conversion',
    description: 'Mobile-first UX · B2B / D2C paths · Webhook lead capture.',
    cardIds: ['fe-web-conversion', 'sys-02-web', 'fe-funnel'],
    telemetry: {
      statusStripTitle: 'MARDIS / 05 · WEB CONVERSION',
      activeTag: 'SYSTEM / 02',
      rightBadge: 'WEB UX',
      sparkline: [32, 46, 52, 60, 68, 76, 86],
      workflowTitle: 'FRONT-END WEB CONVERSION (CONVERT · CAPTURE · QUALIFY)',
      workflowNodes: [
        { title: 'ATTENTION', subtitle: '(Creative)', icon: 'search' },
        { title: 'INTEREST', subtitle: '(Landing UX)', icon: 'nodes', active: true },
        { title: 'INTENT', subtitle: '(Lead Capture)', icon: 'crm' },
        { title: 'WEBHOOK', subtitle: '→ n8n', icon: 'whatsapp' },
        { title: 'REVENUE', subtitle: '(CRM / Sales)', icon: 'eye' },
      ],
      slaText: 'SYSTEM / 02 WEB // MOBILE-FIRST UX · B2B / D2C PATHS · WEBHOOK CAPTURE',
      card01: {
        kicker: '01 // SPEED-TO-LEAD HANDOFF',
        pill: 'WEBHOOK LIVE',
        value: '< 60',
        unit: 'SEC TARGET',
        gaugePct: 82,
        flow: ['LANDING UX', 'WEBHOOK', 'CRM'],
        targetCardId: 'fe-web-conversion',
      },
      card02: {
        kicker: '02 // CONVERSION ARCHITECTURE',
        query: 'Mobile-first UX · B2B / D2C buyer paths',
        chips: ['MOBILE-FIRST', 'B2B / D2C', 'WEBHOOK CAPTURE'],
        highlightValue: '02',
        highlightLabel: 'WEB SYSTEM',
        channelLabel: 'CONVERT',
        targetCardId: 'sys-02-web',
      },
      card03: {
        kicker: '03 // OPERATING REALITY',
        url: 'mardis.systems/web-conversion',
        caption: 'MOBILE-FIRST UX · B2B / D2C PATHS · WEBHOOK LEAD CAPTURE',
        builderTitle: 'FUNNEL UX',
        targetCardId: 'fe-web-conversion',
      },
      card04: {
        kicker: '04 // FRONT-END TO DRIP HANDOFF',
        steps: ['D03 FOLLOW-UP', 'D07 FOLLOW-UP', 'D14 REACTIVATE'],
        badgeValue: 'WEBHOOK',
        badgeLabel: 'DIRECT SYNC',
        bars: [38, 48, 56, 64, 70, 78, 84, 90],
        targetCardId: 'fe-funnel',
      },
      comparison: {
        traditional: 'Static brochure site · Generic contact form to unread inbox',
        mardis: 'Mobile-first conversion paths · Direct webhook capture to CRM',
      },
      auditTier: '03 Revenue Engine (₹1.35L – ₹1.85L · Transformation)',
    },
  },
  {
    id: 'commercial-creative',
    num: '07',
    label: 'Commercial Creative',
    slug: 'commercial-creative',
    description: 'Script + storyboard · High-production edits · Reels / hero / ads.',
    cardIds: ['fe-commercial-creative', 'sys-04-creative', 'fe-funnel'],
    telemetry: {
      statusStripTitle: 'MARDIS / 05 · COMMERCIAL CREATIVE',
      activeTag: 'SYSTEM / 04',
      rightBadge: 'CREATIVE',
      sparkline: [30, 42, 46, 58, 66, 74, 86],
      workflowTitle: 'COMMERCIAL CREATIVE (POSITION · COMMUNICATE · SCALE)',
      workflowNodes: [
        { title: 'SCRIPT +', subtitle: 'Storyboard', icon: 'search' },
        { title: 'HIGH-PROD', subtitle: 'Edits', icon: 'nodes', active: true },
        { title: 'REELS / HERO', subtitle: '/ Ads', icon: 'crm' },
        { title: 'ATTENTION', subtitle: '→ Interest', icon: 'whatsapp' },
        { title: 'REVENUE', subtitle: 'FUNNEL', icon: 'eye' },
      ],
      slaText: 'SYSTEM / 04 CREATIVE // POSITION · COMMUNICATE · SCALE',
      card01: {
        kicker: '01 // ATTENTION TO RESPONSE',
        pill: 'AD TO CRM',
        value: '< 60',
        unit: 'SEC TARGET',
        gaugePct: 78,
        flow: ['CREATIVE', 'LANDING', 'CRM'],
        targetCardId: 'fe-funnel',
      },
      card02: {
        kicker: '02 // PRODUCTION STACK',
        query: 'Script + Storyboard · High-Production Edits',
        chips: ['SCRIPT + BOARD', 'HIGH-PROD EDITS', 'REELS / HERO / ADS'],
        highlightValue: '04',
        highlightLabel: 'CREATIVE SYS',
        channelLabel: 'SCALE',
        targetCardId: 'fe-commercial-creative',
      },
      card03: {
        kicker: '03 // OPERATING REALITY',
        url: 'mardis.systems/commercial-creative',
        caption: 'SCRIPT + STORYBOARD · HIGH-PRODUCTION EDITS · REELS / HERO / ADS',
        builderTitle: 'STORYBOARD',
        targetCardId: 'sys-04-creative',
      },
      card04: {
        kicker: '04 // CREATIVE TO PIPELINE',
        steps: ['01 POSITION', '02 COMMUNICATE', '03 SCALE'],
        badgeValue: 'REELS',
        badgeLabel: 'HERO / ADS',
        bars: [34, 46, 52, 64, 70, 76, 84, 88],
        targetCardId: 'fe-commercial-creative',
      },
      comparison: {
        traditional: 'Ad-hoc visuals disconnected from landing pages and sales goals',
        mardis: 'Scripted commercial creative built to feed Attention → Revenue',
      },
      auditTier: '03 Revenue Engine (₹1.35L – ₹1.85L · Transformation)',
    },
  },
  {
    id: 'performance-growth',
    num: '08',
    label: 'Performance Growth',
    slug: 'performance-growth',
    description: 'Meta + Google · Regional targeting · Closed-revenue attribution.',
    cardIds: ['fe-performance', 'sys-03-growth', 'pricing-02-growth-retainer'],
    telemetry: {
      statusStripTitle: 'MARDIS / 05 · PERFORMANCE GROWTH',
      activeTag: 'SYSTEM / 03',
      rightBadge: 'GROWTH',
      sparkline: [32, 44, 52, 64, 70, 80, 90],
      workflowTitle: 'PERFORMANCE ACQUISITION (ACQUIRE · ATTRIBUTE · OPTIMIZE)',
      workflowNodes: [
        { title: 'META + GOOG', subtitle: '(Campaigns)', icon: 'search' },
        { title: 'REGIONAL', subtitle: 'Targeting', icon: 'nodes', active: true },
        { title: 'LANDING UX', subtitle: '(Capture)', icon: 'crm' },
        { title: 'CRM DEALS', subtitle: '(Pipeline)', icon: 'whatsapp' },
        { title: 'CLOSED', subtitle: 'ATTRIBUTION', icon: 'eye' },
      ],
      slaText: 'SYSTEM / 03 GROWTH // META + GOOGLE · REGIONAL TARGETING · CLOSED ATTRIBUTION',
      card01: {
        kicker: '01 // SPEED-TO-LEAD ON AD CLICKS',
        pill: 'META + GOOG',
        value: '< 60',
        unit: 'SEC TARGET',
        gaugePct: 84,
        flow: ['AD CLICK', 'n8n', 'WHATSAPP'],
        targetCardId: 'fe-performance',
      },
      card02: {
        kicker: '02 // FRONT-END ACQUISITION',
        query: 'Meta + Google · Regional Targeting',
        chips: ['META + GOOGLE', 'REGIONAL TARGET', 'CLOSED ATTR.'],
        highlightValue: '03',
        highlightLabel: 'GROWTH SYS',
        channelLabel: 'ATTRIBUTION',
        targetCardId: 'sys-03-growth',
      },
      card03: {
        kicker: '03 // OPERATING REALITY',
        url: 'mardis.systems/performance-growth',
        caption: 'META + GOOGLE · REGIONAL TARGETING · CLOSED-REVENUE ATTRIBUTION',
        builderTitle: 'ATTRIBUTION',
        targetCardId: 'fe-performance',
      },
      card04: {
        kicker: '04 // 3 / 7 / 14-DAY PROPOSAL DRIPS',
        steps: ['D03 FOLLOW-UP', 'D07 FOLLOW-UP', 'D14 REACTIVATE'],
        badgeValue: 'CLOSED',
        badgeLabel: 'ATTRIBUTION',
        bars: [40, 52, 60, 68, 74, 82, 86, 92],
        targetCardId: 'pricing-02-growth-retainer',
      },
      comparison: {
        traditional: 'Vanity click reports with zero connection to closed sales',
        mardis: 'Regional Meta + Google acquisition tied to closed-revenue CRM deals',
      },
      auditTier: '02 Growth Retainer (₹15K – ₹30K / MO · Optimization)',
    },
  },
  {
    id: 'pricing-revops-setup',
    num: '09',
    label: 'RevOps Setup (₹25K–₹45K)',
    slug: 'revops-setup',
    description: 'Infrastructure Tier — Speed to Lead System · CRM Setup · Automated Follow-ups · Sales Funnel Improvements.',
    cardIds: ['pricing-01-revops-setup', 'revops-system-pipeline', 'revops-speed-to-lead', 'revops-proposal-drips'],
    telemetry: {
      statusStripTitle: 'MARDIS / 07 · 01 REVOPS SETUP',
      activeTag: 'INFRASTRUCTURE',
      rightBadge: '₹25K–₹45K',
      sparkline: [36, 46, 54, 62, 72, 82, 90],
      workflowTitle: '01 REVOPS SETUP (₹25K – ₹45K · INFRASTRUCTURE)',
      workflowNodes: [
        { title: 'SPEED TO', subtitle: 'Lead System', icon: 'search' },
        { title: 'CRM SETUP', subtitle: '(Deal Stages)', icon: 'nodes', active: true },
        { title: 'AUTOMATED', subtitle: 'Follow-ups', icon: 'crm' },
        { title: 'FUNNEL', subtitle: 'Improvements', icon: 'whatsapp' },
        { title: 'PIPELINE', subtitle: 'CONTROL', icon: 'eye' },
      ],
      slaText: 'TIER 01 INFRASTRUCTURE // ₹25K – ₹45K',
      card01: {
        kicker: '01 // SPEED TO LEAD SYSTEM',
        pill: 'INFRASTRUCTURE',
        value: '< 60',
        unit: 'SEC TARGET',
        gaugePct: 84,
        flow: ['WEB / ADS', 'n8n', 'CRM'],
        targetCardId: 'pricing-01-revops-setup',
      },
      card02: {
        kicker: '02 // INCLUDED SCOPE',
        query: 'Speed to Lead · CRM · Follow-ups · Funnel',
        chips: ['SPEED TO LEAD', 'CRM SETUP', 'AUTO FOLLOW-UPS'],
        highlightValue: '₹25K–45K',
        highlightLabel: 'INFRASTRUCTURE',
        channelLabel: 'TIER 01',
        targetCardId: 'pricing-01-revops-setup',
      },
      card03: {
        kicker: '03 // ENGAGEMENT DEPTH',
        url: 'mardis.co/tiers/01-revops-setup',
        caption: '01 REVOPS SETUP · ₹25K – ₹45K · CORE INFRASTRUCTURE',
        builderTitle: 'TIER 01 SCOPE',
        targetCardId: 'pricing-01-revops-setup',
      },
      card04: {
        kicker: '04 // 3 / 7 / 14-DAY PROPOSAL DRIPS',
        steps: ['D03 FOLLOW-UP', 'D07 FOLLOW-UP', 'D14 REACTIVATE'],
        badgeValue: 'TIER 01',
        badgeLabel: 'REVOPS',
        bars: [42, 54, 62, 70, 76, 82, 88, 92],
        targetCardId: 'revops-proposal-drips',
      },
      comparison: {
        traditional: 'Manual lead handling in spreadsheets & missed quote follow-ups',
        mardis: 'Speed to Lead + CRM + Automated Follow-ups + Funnel Improvements',
      },
      auditTier: '01 RevOps Setup (₹25K – ₹45K · Infrastructure)',
    },
  },
  {
    id: 'pricing-growth-retainer',
    num: '10',
    label: 'Growth Retainer (₹15K–₹30K/MO)',
    slug: 'growth-retainer',
    description: 'Optimization Tier — AD Campaign Management · Revenue Leak Analysis · Landing page optimization · Online Presence.',
    cardIds: ['pricing-02-growth-retainer', 'fe-performance', 'fe-web-conversion'],
    telemetry: {
      statusStripTitle: 'MARDIS / 07 · 02 GROWTH RETAINER',
      activeTag: 'OPTIMIZATION',
      rightBadge: '₹15K–₹30K/MO',
      sparkline: [34, 46, 54, 64, 72, 82, 92],
      workflowTitle: '02 GROWTH RETAINER (₹15K – ₹30K / MO · OPTIMIZATION)',
      workflowNodes: [
        { title: 'AD CAMPAIGN', subtitle: 'Management', icon: 'search' },
        { title: 'REVENUE LEAK', subtitle: 'Analysis', icon: 'nodes', active: true },
        { title: 'LANDING PAGE', subtitle: 'Optimization', icon: 'crm' },
        { title: 'ONLINE', subtitle: 'Presence', icon: 'whatsapp' },
        { title: 'CLOSED', subtitle: 'ATTRIBUTION', icon: 'eye' },
      ],
      slaText: 'TIER 02 OPTIMIZATION // ₹15K – ₹30K / MO',
      card01: {
        kicker: '01 // RESPONSE ALIGNMENT',
        pill: 'OPTIMIZATION',
        value: '< 60',
        unit: 'SEC TARGET',
        gaugePct: 82,
        flow: ['META + GOOG', 'LANDING', 'CRM'],
        targetCardId: 'pricing-02-growth-retainer',
      },
      card02: {
        kicker: '02 // MONTHLY SCOPE',
        query: 'AD Campaigns · Leak Analysis · Landing UX',
        chips: ['AD CAMPAIGNS', 'LEAK ANALYSIS', 'LANDING OPT.'],
        highlightValue: '₹15–30K',
        highlightLabel: 'PER MONTH',
        channelLabel: 'TIER 02',
        targetCardId: 'pricing-02-growth-retainer',
      },
      card03: {
        kicker: '03 // ENGAGEMENT DEPTH',
        url: 'mardis.co/tiers/02-growth-retainer',
        caption: '02 GROWTH RETAINER · ₹15K – ₹30K / MO · OPTIMIZATION',
        builderTitle: 'TIER 02 SCOPE',
        targetCardId: 'pricing-02-growth-retainer',
      },
      card04: {
        kicker: '04 // CONTINUOUS OPTIMIZATION',
        steps: ['AD MGMT', 'LEAK AUDIT', 'LANDING UX'],
        badgeValue: 'TIER 02',
        badgeLabel: 'MONTHLY',
        bars: [40, 52, 60, 68, 76, 82, 88, 94],
        targetCardId: 'fe-performance',
      },
      comparison: {
        traditional: 'Unmonitored ad spend and static landing pages with silent leaks',
        mardis: 'AD Campaigns + Revenue Leak Analysis + Landing Optimization',
      },
      auditTier: '02 Growth Retainer (₹15K – ₹30K / MO · Optimization)',
    },
  },
  {
    id: 'pricing-revenue-engine',
    num: '11',
    label: 'Revenue Engine (₹1.35L–₹1.85L)',
    slug: 'revenue-engine',
    description: 'Transformation Tier — B2B & D2C Architecture · Complete Infrastructure · Complete Optimization · Branding & Promotions.',
    cardIds: ['pricing-03-revenue-engine', 'leak-mardis-os', 'sys-01-revops', 'sys-02-web', 'sys-03-growth', 'sys-04-creative'],
    telemetry: {
      statusStripTitle: 'MARDIS / 07 · 03 REVENUE ENGINE',
      activeTag: 'TRANSFORMATION',
      rightBadge: '₹1.35L–₹1.85L',
      sparkline: [36, 48, 58, 68, 78, 88, 96],
      workflowTitle: '03 REVENUE ENGINE (₹1.35L – ₹1.85L · TRANSFORMATION)',
      workflowNodes: [
        { title: 'B2B & D2C', subtitle: 'Architecture', icon: 'search' },
        { title: 'COMPLETE', subtitle: 'Infrastructure', icon: 'nodes', active: true },
        { title: 'COMPLETE', subtitle: 'Optimization', icon: 'crm' },
        { title: 'BRANDING &', subtitle: 'Promotions', icon: 'whatsapp' },
        { title: 'MARDIS OS', subtitle: 'UNIFIED', icon: 'eye' },
      ],
      slaText: 'TIER 03 TRANSFORMATION // ₹1.35L – ₹1.85L',
      card01: {
        kicker: '01 // FULL OS VELOCITY',
        pill: 'TRANSFORMATION',
        value: '< 60',
        unit: 'SEC TARGET',
        gaugePct: 92,
        flow: ['ACQUIRE', 'RESPOND', 'CONVERT'],
        targetCardId: 'pricing-03-revenue-engine',
      },
      card02: {
        kicker: '02 // FOUR CONNECTED SYSTEMS',
        query: 'RevOps + Web + Growth + Commercial Creative',
        chips: ['B2B & D2C ARCH', 'COMPLETE INFRA', 'BRANDING'],
        highlightValue: '₹1.35–1.85L',
        highlightLabel: 'FULL ENGINE',
        channelLabel: 'TIER 03',
        targetCardId: 'pricing-03-revenue-engine',
      },
      card03: {
        kicker: '03 // ENGAGEMENT DEPTH',
        url: 'mardis.co/tiers/03-revenue-engine',
        caption: '03 REVENUE ENGINE · ₹1.35L – ₹1.85L · FULL TRANSFORMATION',
        builderTitle: 'TIER 03 OS',
        targetCardId: 'pricing-03-revenue-engine',
      },
      card04: {
        kicker: '04 // 3 / 7 / 14-DAY PROPOSAL DRIPS',
        steps: ['D03 FOLLOW-UP', 'D07 FOLLOW-UP', 'D14 REACTIVATE'],
        badgeValue: 'TIER 03',
        badgeLabel: 'FULL OS',
        bars: [48, 58, 66, 74, 82, 88, 92, 98],
        targetCardId: 'leak-mardis-os',
      },
      comparison: {
        traditional: 'Fragmented agencies, slow spreadsheets, disconnected tools',
        mardis: 'All 4 systems unified: RevOps · Web · Growth · Creative',
      },
      auditTier: '03 Revenue Engine (₹1.35L – ₹1.85L · Transformation)',
    },
  },
]
