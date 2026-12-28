import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  CalendarClock,
  CheckCircle2,
  ClipboardList,
  FileSpreadsheet,
  FlaskConical,
  Gavel,
  Layers,
  Scale,
  ShieldAlert,
  TrendingDown,
} from "lucide-react";
import {
  breadcrumbJsonLd,
  buildMetadata,
  faqJsonLd,
  serviceJsonLd,
} from "@/data/seo";
import { COMPANY } from "@/data/company";
import { JsonLd } from "@/components/sections/JsonLd";
import { SharedCTA } from "@/components/sections/SharedCTA";
import { QuoteForm } from "@/components/forms/QuoteForm";
import { ArchitecturalFrame } from "@/components/brand/ArchitecturalFrame";
import { GoldSwooshDivider } from "@/components/brand/GoldSwooshDivider";
import {
  BlueprintRule,
  GsapReveal,
} from "@/components/motion/MotionPrimitives";

const PAGE_PATH = "/our-services/construction-consultancy";
const PAGE_IMAGE = "/images/team/team-dedication-works.jpg";

const TARGET_KEYWORDS = [
  "construction consultancy India",
  "PMC company in India",
  "project management consultant",
  "construction BOQ estimation and value engineering consultancy",
  "independent civil engineering PMC services India",
] as const;

export const metadata = buildMetadata({
  title: "Construction Consultancy & PMC Services India | Aamira",
  description:
    "Independent construction consultancy India and PMC services for BOQ estimation, value engineering, tender audits, QA/QC, and billing control.",
  path: PAGE_PATH,
  ogImage: PAGE_IMAGE,
  imageAlt:
    "Aamira Infraventure engineers conducting independent civil engineering PMC site audit and reinforcement inspection",
  keywords: [...TARGET_KEYWORDS],
});

const NAV_CHAPTERS = [
  { id: "mandate", code: "01", label: "Advisory Mandate" },
  { id: "leakage-waterfall", code: "02", label: "Cost-Leakage Waterfall" },
  { id: "tender-scorecard", code: "03", label: "Tender Normalization" },
  { id: "value-engineering", code: "04", label: "Value Engineering Ledger" },
  { id: "billing-mb", code: "05", label: "RA & MB Verification" },
  { id: "lab-matrix", code: "06", label: "Third-Party Lab Matrix" },
  { id: "audit-cadence", code: "07", label: "Site Audit Cadence" },
  { id: "dispute-protocol", code: "08", label: "Dispute Prevention" },
  { id: "field-pedigree", code: "09", label: "Verified Pedigree" },
  { id: "advisory-faqs", code: "10", label: "2-Column Q&A Grid" },
  { id: "advisory-desk", code: "11", label: "Book Advisory Audit" },
];

const LEAKAGE_WATERFALL = [
  {
    stage: "L1 · Concept & Brief Ambiguity",
    mechanism:
      "Missing room-data sheets, unconfirmed bed/key capacities, and vague finish tiers force late redesigns after structural casting.",
    severity: "Critical Upstream",
    controlAction:
      "A construction consultancy India desk locks user-requirement dossiers and equipment schedules prior to schematic freeze with project management consultant oversight.",
    verificationArtifact: "Signed Design Basis Report (DBR)",
  },
  {
    stage: "L2 · Unreconciled Architectural & Structural Drawings",
    mechanism:
      "Beam depths collide with ducting, shaft openings shift post-pour, and core-cutting compromises reinforcement durability.",
    severity: "High Rework",
    controlAction:
      "An accountable PMC company in India runs multidisciplinary overlay checks before releasing GFC sheets, backed by independent civil engineering PMC services India peer audits.",
    verificationArtifact: "Clash Clearance Sign-Off Log",
  },
  {
    stage: "L3 · Non-Standardized BOQ & Tender Exclusions",
    mechanism:
      "Low-quoting bidders omit dewatering, scaffolding, testing fees, or floor protection only to recover margins via extra items.",
    severity: "High Commercial",
    controlAction:
      "Through construction BOQ estimation and value engineering consultancy, every bid converts into one comparable matrix reviewed by construction consultancy India analysts.",
    verificationArtifact: "Normalized Comparative Statement",
  },
  {
    stage: "L4 · Rebar Rolling Margin & Scrap Drift",
    mechanism:
      "Unmonitored lap lengths, casual off-cut habits, and missing bar-bending reconciliations quietly inflate steel consumption.",
    severity: "Recurring Drain",
    controlAction:
      "A site-resident project management consultant audits BBS sheets against theoretical weights and weighbridge slips alongside our PMC company in India QS team.",
    verificationArtifact: "Fortnightly Steel Reconciliation Sheet",
  },
  {
    stage: "L5 · Unapproved Material Substitutions",
    mechanism:
      "Down-specced cables, thinner pipe schedules, or non-BIS waterproofing chemicals shorten asset life and trigger early leaks.",
    severity: "Lifecycle Risk",
    controlAction:
      "Delivering independent civil engineering PMC services India enforces strict brand-make approvals, gate-entry batch logs, and construction BOQ estimation and value engineering consultancy checks.",
    verificationArtifact: "Approved Material Submittal File",
  },
  {
    stage: "L6 · Concrete Mix & Slump Neglect",
    mechanism:
      "Adding extra site water for easy placement lowers compressive strength and creates honeycombing behind formwork.",
    severity: "Structural Hazard",
    controlAction:
      "Resident construction consultancy India inspectors verify batch slips, slump cones, and curing durations before stripping, coordinated with the project management consultant.",
    verificationArtifact: "Pour Card & Cube Break Register",
  },
  {
    stage: "L7 · Over-Measured Running Account (RA) Bills",
    mechanism:
      "Un-deducted window openings, double-counted plaster returns, or unverified earthwork leads silently inflate contractor payouts.",
    severity: "Direct Cash Leak",
    controlAction:
      "An alert PMC company in India certifies measurements solely from joint physical checks aligned to IS 1200 deduction norms under independent civil engineering PMC services India review.",
    verificationArtifact: "Countersigned Measurement Book",
  },
  {
    stage: "L8 · Verbal Variation Instructions",
    mechanism:
      "Site supervisors accept quick layout tweaks informally, generating contested lump-sum claims months later at closeout.",
    severity: "Dispute Trigger",
    controlAction:
      "Every project management consultant gate requires written variation sheets priced under construction BOQ estimation and value engineering consultancy rules before work starts.",
    verificationArtifact: "Numbered Variation Order Register",
  },
  {
    stage: "L9 · Skipped Hidden-Item Hold Points",
    mechanism:
      "Conduits, buried pipelines, and sunken-slab membranes get covered prior to pressure or ponding tests, forcing costly demolition.",
    severity: "High Rework",
    controlAction:
      "Specialized independent civil engineering PMC services India mandate timestamped photos and hydro-test passes audited by our construction consultancy India quality lead.",
    verificationArtifact: "Concealed Work Release Sheet",
  },
  {
    stage: "L10 · Late Long-Lead Procurement",
    mechanism:
      "Delayed ordering of lifts, chillers, transformers, or custom glazing idles completed floors and postpones revenue opening.",
    severity: "Schedule Drag",
    controlAction:
      "Disciplined construction BOQ estimation and value engineering consultancy teams pair lead trackers with weekly look-aheads managed by the PMC company in India desk.",
    verificationArtifact: "Long-Lead Submittal & PO Tracker",
  },
  {
    stage: "L11 · Idle Labor & Sequenced Trade Jams",
    mechanism:
      "Poor floor-handover zoning lets painters enter dusty corridors or traps MEP scaffolds inside finishing zones.",
    severity: "Productivity Loss",
    controlAction:
      "A field-tested construction consultancy India planner tracks crew histograms against zone readiness checklists approved by the project management consultant each week.",
    verificationArtifact: "Rolling Three-Week Look-Ahead",
  },
  {
    stage: "L12 · Undocumented Snagging & Closeout Gaps",
    mechanism:
      "Contractors demobilize without delivering as-built drawings, O&M manuals, or warranty letters, stranding facility teams.",
    severity: "Asset Handover Risk",
    controlAction:
      "Final certification by a PMC company in India stays locked until punch-lists, NOCs, and handover binders pass independent civil engineering PMC services India verification.",
    verificationArtifact: "Handover Clearance & Retention Release",
  },
];

const TENDER_SCORECARD = [
  {
    criterion: "Technical & Sector Experience",
    weight: "20%",
    auditCheck:
      "Verified hospital, hotel, PEB, or commercial completions inspected by a project management consultant and construction consultancy India panel.",
    normalizationRule: "Exclude unrelated small repairs when scoring complex MEP structures.",
    redFlag: "Unverifiable brochures with no client engineer references.",
  },
  {
    criterion: "BOQ Completeness & Exclusions",
    weight: "20%",
    auditCheck:
      "Cross-checking every blank rate, provisional line, and footnote under construction BOQ estimation and value engineering consultancy and PMC company in India review.",
    normalizationRule: "Load omitted testing, shoring, or lead items onto outlier bids for parity.",
    redFlag: "Heavy asterisk clauses shifting dewatering or debris removal to owner.",
  },
  {
    criterion: "Rate Balance & Front-Loading Check",
    weight: "15%",
    auditCheck:
      "Testing earthwork and plinth rates versus late finishing rates via independent civil engineering PMC services India and construction consultancy India analysts.",
    normalizationRule: "Flag bidders pricing early stages steeply while under-pricing commissioning.",
    redFlag: "Abnormally low finishing quotes signaling future abandonment risk.",
  },
  {
    criterion: "Approved Make & Specification Parity",
    weight: "10%",
    auditCheck:
      "Confirming identical cement, Fe-550D rebar, cable, pipe, and paint grades recommended by construction consultancy India and construction BOQ estimation and value engineering consultancy specialists.",
    normalizationRule: "Require written equivalence calculations before accepting alternate brands.",
    redFlag: "Generic phrases such as 'equivalent standard make' with zero brand list.",
  },
  {
    criterion: "Permanent Staff & Equipment Mobilization",
    weight: "10%",
    auditCheck:
      "Reviewing named site engineers, batching access, shuttering inventory, and tower cranes through a PMC company in India and project management consultant lens.",
    normalizationRule: "Deduct score for heavy reliance on unvetted spot labor contractors.",
    redFlag: "Zero named QA/QC or dedicated safety officer inside org chart.",
  },
  {
    criterion: "Baseline Schedule & Critical Path",
    weight: "10%",
    auditCheck:
      "Checking realistic curing intervals, monsoon buffers, and procurement durations reviewed by the project management consultant and independent civil engineering PMC services India planner.",
    normalizationRule: "Benchmark claimed slab-cycle speed against formwork quantity proposed.",
    redFlag: "Aggressive handover dates missing lift, transformer, or NOC lead times.",
  },
  {
    criterion: "EHS & Statutory Compliance Record",
    weight: "5%",
    auditCheck:
      "Verifying PF/ESIC hygiene, labor license readiness, and PPE systems inside construction consultancy India and PMC company in India prequalification.",
    normalizationRule: "Pass/fail gate on minimum safety induction and scaffold tagging plans.",
    redFlag: "No written emergency response plan or hot-work permit format.",
  },
  {
    criterion: "Commercial Terms, Retention & Guarantees",
    weight: "10%",
    auditCheck:
      "Harmonizing mobilization advances, stage deductions, liquidated damages, and DLP terms across independent civil engineering PMC services India and construction BOQ estimation and value engineering consultancy reviews.",
    normalizationRule: "Compute net financing impact whenever advance requests differ across bids.",
    redFlag: "Uncapped advance releases disconnected from physical progress banks.",
  },
];

const VE_LEDGER = [
  {
    category: "Structural Steel & PEB Systems",
    icon: "STEEL",
    items: [
      {
        lever: "Tapered Built-Up Member Optimization",
        code: "IS 800 / IS 875",
        action:
          "Replacing uniform rolled sections with tapered moment-matched web profiles trims excess dead weight without sacrificing deflection stiffness.",
        guardrail:
          "Validated strictly through independent civil engineering PMC services India peer review and connection bolt-group checks.",
      },
      {
        lever: "Fe-550D High-Yield Rebar & Couplers",
        code: "IS 1786 / IS 16172",
        action:
          "Deploying higher-yield ductile bars and mechanical couplers in heavy columns clears congestion and reduces wasted lap zones.",
        guardrail:
          "Approved only after construction BOQ estimation and value engineering consultancy confirms heat-lot elongation compliance.",
      },
      {
        lever: "Purlin Spacing & Bay Grid Rationalization",
        code: "IS 800 / Cold-Formed",
        action:
          "Standardizing bay modules across warehouses enables faster fabrication jigs and cuts erection crane shifts substantially.",
        guardrail:
          "Checked by the project management consultant against racking layouts and forklift turning clearances.",
      },
    ],
  },
  {
    category: "Concrete Grades & Formwork Cycles",
    icon: "RCC",
    items: [
      {
        lever: "Blended Fly-Ash / GGBS Mix Design",
        code: "IS 456 / IS 10262",
        action:
          "Engineered supplementary cementitious mixes lower thermal cracking in thick rafts while meeting long-term durability targets.",
        guardrail:
          "Requires trial-batch cube data reviewed by a construction consultancy India materials engineer prior to site pours.",
      },
      {
        lever: "Grade Zoning Between Vertical & Horizontal",
        code: "IS 456 / IS 13920",
        action:
          "Tailoring higher grades strictly to heavily loaded lower columns avoids paying for unneeded strength on parapet and tie elements.",
        guardrail:
          "Enforced on-site by a PMC company in India using strict color-coded pump pour cards so mixes never swap.",
      },
      {
        lever: "Modular System Formwork Reuse",
        code: "IS 14687",
        action:
          "Aluminum or engineered ply systems cut plastering thickness, speed floor cycles, and preserve true plumb geometry.",
        guardrail:
          "Reconciled under construction BOQ estimation and value engineering consultancy against repetition count across floors.",
      },
    ],
  },
  {
    category: "MEP Routing & Equipment Zoning",
    icon: "MEP",
    items: [
      {
        lever: "Centralized Vertical Wet & Power Shafts",
        code: "NBC 2016 Part 8",
        action:
          "Stacking toilets, pantry risers, and electrical closets vertically minimizes long horizontal pipe runs, bends, and ceiling drops.",
        guardrail:
          "Coordinated early through independent civil engineering PMC services India sleeve maps before slab casting.",
      },
      {
        lever: "Modular Chiller / VRF Load Staging",
        code: "ASHRAE / ECBC",
        action:
          "Right-sizing part-load staging prevents oversized plants running inefficiently during low-occupancy hotel or hospital hours.",
        guardrail:
          "Cross-checked by a project management consultant against realistic diversity factors rather than peak assumptions.",
      },
      {
        lever: "Consolidated Cable Trays & Busducts",
        code: "IS 732 / CEA Regs",
        action:
          "Grouping power risers along straight service spines shortens copper/aluminum runs while preserving fire-barrier compartmentation.",
        guardrail:
          "Verified by construction consultancy India electrical audits separating ELV data lines from high-voltage paths.",
      },
    ],
  },
  {
    category: "Building Envelope & Lifecycle Energy",
    icon: "ENV",
    items: [
      {
        lever: "AAC Masonry & Reduced Dead Load",
        code: "IS 2185 Part 3",
        action:
          "Lightweight aerated blocks cut seismic lateral mass on tall frames while boosting thermal insulation and reducing mortar waste.",
        guardrail:
          "Audited by a PMC company in India for proper chicken-mesh or fiberglass reinforcement at RCC-block junctions.",
      },
      {
        lever: "Low-E Glazing & Solar Orientation",
        code: "ECBC / IS 875",
        action:
          "Limiting oversized west-facing glass drops cooling tonnage permanently while delivering balanced daylight indoors.",
        guardrail:
          "Evaluated via construction BOQ estimation and value engineering consultancy comparing upfront glass cost against recurring power draw.",
      },
      {
        lever: "Reflective Roofing & Rainwater Recharge",
        code: "NBC 2016 Part 9",
        action:
          "High-albedo terrace treatments reduce top-floor heat gain and extend waterproofing membrane elasticity across Indian summers.",
        guardrail:
          "Signed off during monsoon ponding inspections led by independent civil engineering PMC services India teams.",
      },
    ],
  },
];

const MB_STEPS = [
  {
    step: "01",
    title: "Joint Physical Site Measurement",
    detail:
      "Site engineers and contractor representatives measure executed lengths, widths, and depths directly on the floor before drafting the bill. A disciplined construction consultancy India team prohibits desktop estimates divorced from tape-verified dimensions reviewed by a project management consultant.",
  },
  {
    step: "02",
    title: "IS 1200 Deduction Enforcement",
    detail:
      "Door openings, window voids, column intersections, and beam junctions are deducted strictly per IS 1200 norms. Every PMC company in India verifies net payable areas with independent civil engineering PMC services India backup rather than accepting inflated gross wall measurements.",
  },
  {
    step: "03",
    title: "Bar-Bending Schedule & Steel Match",
    detail:
      "Theoretical steel quantities pulled from approved drawings reconcile against mill-invoice weights, rolling margins, and physical yard stock. Your project management consultant and construction BOQ estimation and value engineering consultancy team flag scrap surges beyond contract tolerances.",
  },
  {
    step: "04",
    title: "Hidden-Item Photographic Proof",
    detail:
      "Underground conduits, buried DI pipes, anti-termite sprays, and tank membranes must carry date-stamped photos and witness signatures. Through independent civil engineering PMC services India and construction consultancy India checks, invisible lines never bill unsubstantiated.",
  },
  {
    step: "05",
    title: "QA/QC Test Certificate Linkage",
    detail:
      "Running account bills attach matching 7-day and 28-day concrete cube breaks, steel test reports, slump records, and hydro-test logs. Our construction BOQ estimation and value engineering consultancy and PMC company in India workflow withholds affected quantities when reports stay pending.",
  },
  {
    step: "06",
    title: "Advance Recovery & Retention Math",
    detail:
      "Mobilization advances, secured material-on-site adjustments, statutory TDS/GST holdbacks, and contractual retention percentages are deducted cumulatively by our project management consultant and construction consultancy India commercial desk so owners never overpay earned value.",
  },
  {
    step: "07",
    title: "Variation Order Cross-Reference",
    detail:
      "Extra items enter an RA bill strictly when backed by a sequentially numbered, client-signed variation deed reviewed by a PMC company in India. Any unapproved verbal change stays parked outside independent civil engineering PMC services India certification.",
  },
  {
    step: "08",
    title: "Three-Tier Certification Trail",
    detail:
      "Site QS drafts checks, resident engineer certifies physical completeness, and central commercial desk signs compliance—delivering clean audit trails under construction BOQ estimation and value engineering consultancy and construction consultancy India standards for boards and banks.",
  },
];

const LAB_MATRIX = [
  {
    testGroup: "Concrete Cube Compressive Strength",
    code: "IS 456 / IS 516",
    sampleRule: "Per pour-volume slab & grade change",
    labRoute: "NABL Third-Party + Site Reference Tank",
    triggerNote: "Low 28-day results escalate to rebound/core check under construction consultancy India and PMC company in India hold.",
  },
  {
    testGroup: "TMT Reinforcement Steel (Fe-550D)",
    code: "IS 1786",
    sampleRule: "Each diameter & rolling heat lot",
    labRoute: "NABL Tensile / Bend / Rebend Lab",
    triggerNote: "Heat-lot tags locked by PMC company in India and project management consultant store audits pre-fabrication.",
  },
  {
    testGroup: "OPC / PPC Cement Physical Tests",
    code: "IS 269 / IS 1489",
    sampleRule: "Per lot / extended storage batch",
    labRoute: "NABL Lab + Manufacturer MTC",
    triggerNote: "Project management consultant and independent civil engineering PMC services India team reject expired bags at gate.",
  },
  {
    testGroup: "Sand, Silt & Coarse Aggregates",
    code: "IS 383 / IS 2386",
    sampleRule: "Per quarry shift & moisture change",
    labRoute: "Site Sieve Bench + Periodic NABL",
    triggerNote: "Controls water-cement drift flagged by independent civil engineering PMC services India and construction consultancy India labs.",
  },
  {
    testGroup: "Soil Density & Plate Load Test",
    code: "IS 2720 / IS 1888",
    sampleRule: "Each compacted lift & foundation zone",
    labRoute: "Field Core Cutter / Sand Replacement",
    triggerNote: "Protects industrial slabs under construction BOQ estimation and value engineering consultancy and PMC company in India specs.",
  },
  {
    testGroup: "Waterproofing 72-Hr Ponding & Adhesion",
    code: "IS 2645 / IS 1322",
    sampleRule: "100% of roofs, toilets, shafts & tanks",
    labRoute: "Witnessed Site Hold-Point Check",
    triggerNote: "Zero dampness tolerated pre-screed under project management consultant and construction consultancy India release rules.",
  },
  {
    testGroup: "Structural Steel Weld NDT & Paint DFT",
    code: "IS 800 / AWS D1.1",
    sampleRule: "Critical flange & butt-weld joints",
    labRoute: "Certified UT/DPT Inspection Agency",
    triggerNote: "Signed before lifting girders via independent civil engineering PMC services India and construction BOQ estimation and value engineering consultancy QA.",
  },
  {
    testGroup: "Pipeline Hydro-Static & Drainage Slope",
    code: "IS 8329 / IS 1239",
    sampleRule: "All rising mains, loops & gravity lines",
    labRoute: "Calibrated Gauge Witness Test",
    triggerNote: "Mandatory prior to backfilling under PMC company in India and construction consultancy India sign-off.",
  },
  {
    testGroup: "Electrical Megger, Earth Pit & Load",
    code: "IS 732 / IS 3043",
    sampleRule: "Every panel, feeder & earthing electrode",
    labRoute: "Calibrated Insulation & Earth Tester",
    triggerNote: "Verified before energization by the project management consultant and independent civil engineering PMC services India engineer.",
  },
  {
    testGroup: "Fire Hydrant & Sprinkler Pressure",
    code: "NBC 2016 Part 4 / IS 3844",
    sampleRule: "Full ring mains & remote test valves",
    labRoute: "Pump-Room Flow & Drop Witness Log",
    triggerNote: "Fire NOC gate tracked under construction BOQ estimation and value engineering consultancy and PMC company in India audits.",
  },
];

const AUDIT_CADENCE = [
  {
    frequency: "Daily Field Control",
    participants: "Site Engineer, Safety Marshal, Trade Foremen",
    focus:
      "Toolbox talks, scaffold tags, pour-card readiness, slump tests, PPE compliance, rebar cover-block checks, curing mist logs, and daily manpower headcount reconciled by our construction consultancy India field lead and independent civil engineering PMC services India supervisor.",
    output: "Daily Site Report (DSR) & Photo Register",
  },
  {
    frequency: "Weekly Coordination Review",
    participants: "Project Management Consultant, Architect, MEP Lead, Contractors",
    focus:
      "Three-week rolling look-ahead, RFI aging queue, shop-drawing clearance, long-lead equipment status, open NCR closure, and zone handover sign-offs steered by the PMC company in India desk and construction BOQ estimation and value engineering consultancy lead.",
    output: "Minutes of Meeting (MOM) & Action Tracker",
  },
  {
    frequency: "Fortnightly Commercial Audit",
    participants: "PMC Company in India QS Desk, Storekeeper, Accounts",
    focus:
      "Steel and cement theoretical-versus-actual reconciliation, RA bill joint checks, variation register status, rolling scrap variance, and near-term cashflow projection signed by your project management consultant and construction consultancy India auditor.",
    output: "Cost-to-Complete & Reconciliation Summary",
  },
  {
    frequency: "Monthly Executive Steering",
    participants: "Promoter Board, Director, Independent Civil Engineering PMC Services India Head",
    focus:
      "Baseline versus actual S-curve variance, critical-path delay recovery options, pending municipal approvals, budget contingency balance, and value-engineering savings audited by our PMC company in India and construction BOQ estimation and value engineering consultancy leadership.",
    output: "Boardroom Executive Dashboard PDF",
  },
  {
    frequency: "Stage-Gate Hold Audits",
    participants: "Structural Peer, QA/QC Head, Commissioning Engineer",
    focus:
      "Mandatory freeze checks at excavation bottom, plinth completion, terrace waterproofing, shaft closure, energization, and pre-handover snag clearance guided by independent civil engineering PMC services India, project management consultant, and construction consultancy India rules.",
    output: "Signed Stage-Gate Release Certificate",
  },
];

const DISPUTE_PROTOCOLS = [
  {
    code: "DP-01",
    title: "Contemporaneous Event Logging",
    text: "Rain halts, drawing delays, client holds, and utility obstructions are photographed daily. Objective construction consultancy India and independent civil engineering PMC services India logs strip emotion out of schedule claims.",
  },
  {
    code: "DP-02",
    title: "Strict RFI & Submittal SLAs",
    text: "Every Request for Information carries a numbered response clock managed by a PMC company in India and project management consultant desk so designers and contractors clear queues promptly.",
  },
  {
    code: "DP-03",
    title: "Pre-Approved Variation Gates",
    text: "Zero out-of-scope work starts without rate analysis verified under construction BOQ estimation and value engineering consultancy plus client signature—eliminating Indian construction arbitration traps.",
  },
  {
    code: "DP-04",
    title: "Critical-Path EOT Analysis",
    text: "Extension-of-time claims undergo window analysis by a construction consultancy India planner and project management consultant weighing concurrent contractor delays against genuine owner impacts.",
  },
  {
    code: "DP-05",
    title: "Quality Hold & NCR Escalation",
    text: "Failed tests trigger designer-approved rectification—never quiet patching—governed transparently through independent civil engineering PMC services India and PMC company in India records.",
  },
  {
    code: "DP-06",
    title: "Final Account & Snag Settlement Deed",
    text: "Closeout locks final quantities, resolved variations, zero-pending snags, and DLP terms backed by construction BOQ estimation and value engineering consultancy and construction consultancy India sign-off.",
  },
];

const SECTOR_ADVISORY_BRIEFS = [
  {
    sector: "Multi-Specialty Hospitals & Clinics",
    codes: "NABH / HTM 02-01 / IS 1893",
    brief:
      "Clinical buildings fail when diagnostic loads, radiation shielding, and medical-gas risers are coordinated late. A construction consultancy India healthcare specialist and PMC company in India audit OT laminar plenums, backup DG changeover, and STP biomedical segregation before shaft closure.",
    focusCheck: "Independent civil engineering PMC services India cleanliness & pressure decay audit",
  },
  {
    sector: "Luxury Hotels, Banquets & Resorts",
    codes: "NBC 2016 / ASHRAE / IS 8092",
    brief:
      "Hospitality investors need tight acoustic separation, leak-free wet areas, and timely pre-opening handover. Your project management consultant pairs room mock-up sign-offs with construction BOQ estimation and value engineering consultancy checks across chiller plants, kitchen exhaust, and banquet lighting.",
    focusCheck: "Room-by-room snag audit & 72-hour wet-area ponding verification",
  },
  {
    sector: "PEB Warehouses & FM2 Industrial Floors",
    codes: "IS 800 / TR34 FM2 / IS 516",
    brief:
      "High-bay logistics parks demand strict anchor-bolt plumbness, weld NDT clearance, and superflat slab joint durability. Deploying independent civil engineering PMC services India alongside construction consultancy India soil compaction audits protects racking tolerances and forklift uptime.",
    focusCheck: "Flatness survey, sub-base proctor density & steel flange weld UT logs",
  },
  {
    sector: "Commercial High-Streets & Retail Plazas",
    codes: "NBC 2016 Part 4 / IS 875 / ECBC",
    brief:
      "Retail campuses balance fast fit-out handover with heavy footfall fire safety and parking circulation. A PMC company in India and project management consultant govern facade water-spray tests, tenant utility sub-metering, and basement ventilation sizing transparently.",
    focusCheck: "Tenant handover matrix & glazing hose-spray leakage sign-off",
  },
  {
    sector: "Schools, Hostels & University Campuses",
    codes: "IS 456 / IS 13920 / NBC Safety",
    brief:
      "Institutional boards operate fixed academic launch calendars and strict grant budgets. Through construction BOQ estimation and value engineering consultancy, our construction consultancy India advisors eliminate unpriced extras while checking staircase widths, plumbing durability, and daylight orientation.",
    focusCheck: "Seismic rebar checks & academic-term milestone critical-path audit",
  },
  {
    sector: "DI Water Pipelines & Utility Infrastructure",
    codes: "IS 8329 / IS 1239 / JJM Norms",
    brief:
      "Linear utility projects hide defects rapidly under backfilled soil. Dedicated independent civil engineering PMC services India inspectors witness trench bedding, pipe joint alignment, thrust blocks, and hydro-static pressure tests before trench closure under project management consultant logs.",
    focusCheck: "Calibrated pressure-gauge chart & invert-level survey archive",
  },
];

const PRE_HANDOVER_AUDIT = [
  {
    gate: "PH-01 · Structural Stability & Test File",
    check: "28-day cubes, Fe-550D MTCs, NDT reports & designer stability certificate audited by a PMC company in India.",
    ownerAction: "Clear prior to occupancy filing",
  },
  {
    gate: "PH-02 · Fire & Life-Safety Mock Drill",
    check: "Hydrant pressure, sprinkler flow, refuge signage & alarm interlocks verified by construction consultancy India fire lead.",
    ownerAction: "Required for Fire NOC readiness",
  },
  {
    gate: "PH-03 · MEP Integrated Load Run",
    check: "DG black-start, transformer sync, HVAC CFM balance & panel thermography witnessed by project management consultant.",
    ownerAction: "Sign off 72-hour continuous run",
  },
  {
    gate: "PH-04 · Waterproofing & Envelope Check",
    check: "Terrace, basement, podium & glazing seals audited via independent civil engineering PMC services India moisture scans.",
    ownerAction: "Hold retention through first monsoon",
  },
  {
    gate: "PH-05 · Final Account & Variation Lock",
    check: "All IS 1200 measurements, steel reconciliations & signed variations reconciled under construction BOQ estimation and value engineering consultancy.",
    ownerAction: "Sign full & final commercial deed",
  },
  {
    gate: "PH-06 · As-Built Archive & O&M Handover",
    check: "Editable CAD drawings, OEM warranties, spares list & staff training videos signed by PMC company in India desk.",
    ownerAction: "Release handover completion certificate",
  },
];

const ADVISORY_FAQS = [
  {
    question:
      "What does a construction consultancy India partner deliver beyond an architect's site visits?",
    answer:
      "Architects guide aesthetics and periodic reviews, whereas a construction consultancy India desk and PMC company in India staff daily supervision, run BOQ audits, check BBS steel, monitor cubes, and certify RA bills against field measurements.",
  },
  {
    question:
      "When should a promoter hire a PMC company in India—before tendering or after contractor award?",
    answer:
      "Maximum leverage happens pre-tendering. Hiring a PMC company in India and project management consultant early scrubs drawing clashes, builds airtight IS 1200 BOQs, and removes predatory exclusions before bids arrive.",
  },
  {
    question:
      "How does a project management consultant protect my budget from extra-item claims?",
    answer:
      "A project management consultant locks scope upfront, enforces zero verbal instructions, and pairs every proposed change with construction BOQ estimation and value engineering consultancy rate checks before work begins.",
  },
  {
    question:
      "What is covered under construction BOQ estimation and value engineering consultancy?",
    answer:
      "Our construction BOQ estimation and value engineering consultancy audits elemental quantities, benchmarks market rates, trims redundant steel and concrete mass, and optimizes MEP routing under independent civil engineering PMC services India oversight.",
  },
  {
    question:
      "Why choose independent civil engineering PMC services India if we already have an EPC bidder?",
    answer:
      "Even on turnkey builds, independent civil engineering PMC services India and construction consultancy India engineers act strictly as the owner's shield—witnessing cube breaks, confirming brand makes, and verifying commissioning runs.",
  },
  {
    question:
      "Can PMC oversight coexist peacefully with our existing architect and contractors?",
    answer:
      "Yes. A mature construction consultancy India and PMC company in India team turns design intent into clear RFIs, realistic look-aheads, and fair measurement records that help compliant contractors get paid promptly.",
  },
  {
    question:
      "How do you detect over-billing or steel leakage on multi-story builds?",
    answer:
      "Our PMC company in India and project management consultant reconcile theoretical BBS steel directly against weighbridge slips, heat-lot tags, rolling margins, and yard stock every fortnight—exposing scrap spikes fast.",
  },
  {
    question:
      "Do you audit MEP systems such as HVAC, fire fighting, electrical, and STP?",
    answer:
      "Yes. An institutional project management consultant with independent civil engineering PMC services India depth audits conduit sizing, pipe hydro-tests, cable megger resistance, DG black-starts, and NBC 2016 fire hydrant pressures.",
  },
  {
    question:
      "Does Aamira offer standalone BOQ audits for projects already midway?",
    answer:
      "Yes. Through construction BOQ estimation and value engineering consultancy and construction consultancy India mandates, we audit live builds to measure earned-versus-billed gaps, pending variations, and completion forecasts.",
  },
  {
    question:
      "What makes Aamira's PMC advice grounded in real site execution?",
    answer:
      "Evolved from MR Infratech Projects (Est. 2018; CIN U42909HR2026PTC140790) under Mr. Manish Kumar Rai (14+ yrs), our PMC company in India builds real hospitals, hotels, FM2 floors, and DI pipelines with a 50+ permanent workforce.",
  },
  {
    question:
      "Can we appoint independent civil engineering PMC services India across Tier-2 and Tier-3 cities?",
    answer:
      "Yes. From SF-328, Tower A, Ansal's Corporate Plaza, Palam Vihar, Gurugram, our independent civil engineering PMC services India and project management consultant desk serves NCR, Haryana, UP, Bihar, Rajasthan, Gujarat, and adjoining belts.",
  },
  {
    question:
      "How do you structure tender normalization when bids look wildly different in total value?",
    answer:
      "A construction consultancy India analyst unbundles bids line by line, adds missing testing or dewatering costs, and applies construction BOQ estimation and value engineering consultancy parity checks to spot front-loading.",
  },
  {
    question:
      "What role does a PMC company in India play in statutory fire and occupancy readiness?",
    answer:
      "A diligent PMC company in India tracks NBC 2016 setbacks, refuge floors, staircase pressurization, rainwater shafts, and STP discharge norms early alongside independent civil engineering PMC services India auditors.",
  },
  {
    question:
      "How frequently does the promoter receive progress and risk reports?",
    answer:
      "Your project management consultant and construction consultancy India team deliver weekly look-ahead trackers, fortnightly steel reconciliations, and monthly steering dashboards highlighting S-curve variance and recovery steps.",
  },
  {
    question:
      "Will value engineering compromise structural safety margins or IS compliance?",
    answer:
      "Never. Authentic construction BOQ estimation and value engineering consultancy and PMC company in India reviews stay strictly inside IS 456, IS 1893, IS 13920, IS 800, and NBC 2016 safety envelopes—cutting waste, never strength.",
  },
  {
    question:
      "What files should I share to scope an independent civil engineering PMC services India proposal?",
    answer:
      "Share site city, plot size, sector, drawing stage, live build status, and contractor award stage so our independent civil engineering PMC services India and project management consultant desk issues a crisp audit brief.",
  },
];

const DRAWING_AUDIT_CHECKLIST = [
  {
    sheet: "Architectural GA & Grid Plans",
    check: "Setbacks, room heights & shaft stacks cleared by a construction consultancy India and PMC company in India team with project management consultant oversight.",
    riskStopped: "Late municipal rejection & construction BOQ estimation and value engineering consultancy rework via independent civil engineering PMC services India.",
  },
  {
    sheet: "Foundation & Soil Bearing Match",
    check: "Raft or footing sizes tied to IS 1892 boreholes by a construction consultancy India and PMC company in India desk with project management consultant sign-off.",
    riskStopped: "Avoids dewatering extras flagged in construction BOQ estimation and value engineering consultancy and independent civil engineering PMC services India reviews.",
  },
  {
    sheet: "Ductile RCC Shear Core Detailing",
    check: "IS 13920 stirrups & joint confinement checked by a construction consultancy India and PMC company in India peer with project management consultant tracking.",
    riskStopped: "Prevents steel congestion noted under construction BOQ estimation and value engineering consultancy and independent civil engineering PMC services India.",
  },
  {
    sheet: "Bar-Bending Schedules (BBS)",
    check: "Lap lengths, coupler zones & bends audited by a construction consultancy India and PMC company in India engineer plus project management consultant QS.",
    riskStopped: "Stops rebar scrap losses tracked by construction BOQ estimation and value engineering consultancy and independent civil engineering PMC services India.",
  },
  {
    sheet: "HVAC Ducting & AHU Plant Layout",
    check: "Beam drops & plenum depths matched by a construction consultancy India and PMC company in India overlay with project management consultant input.",
    riskStopped: "Eliminates ceiling loss under construction BOQ estimation and value engineering consultancy and independent civil engineering PMC services India.",
  },
  {
    sheet: "Plumbing, Wet Risers & STP Inverts",
    check: "Gravity slopes & sump levels checked by a construction consultancy India and PMC company in India lead plus project management consultant review.",
    riskStopped: "Prevents backflow rework flagged in construction BOQ estimation and value engineering consultancy and independent civil engineering PMC services India.",
  },
  {
    sheet: "HT/LT Electrical SLD & Earthing",
    check: "Cable trays, breakers & earth grids audited by a construction consultancy India and PMC company in India panel with project management consultant approval.",
    riskStopped: "Stops panel resizing flagged under construction BOQ estimation and value engineering consultancy and independent civil engineering PMC services India.",
  },
  {
    sheet: "Fire Pressurization & Hydrant Ring",
    check: "NBC Part 4 egress & booster headers verified by a construction consultancy India and PMC company in India auditor plus project management consultant check.",
    riskStopped: "Protects Fire NOC via construction BOQ estimation and value engineering consultancy and independent civil engineering PMC services India.",
  },
  {
    sheet: "Waterproofing & Expansion Joints",
    check: "Coves, collars & membrane overlaps checked by a construction consultancy India and PMC company in India expert with project management consultant logs.",
    riskStopped: "Cuts seepage repairs via construction BOQ estimation and value engineering consultancy and independent civil engineering PMC services India.",
  },
  {
    sheet: "Facade Glazing & Embed Templates",
    check: "Wind loads & bracket anchors verified by a construction consultancy India and PMC company in India reviewer plus project management consultant sign-off.",
    riskStopped: "Prevents leak claims inside construction BOQ estimation and value engineering consultancy and independent civil engineering PMC services India.",
  },
];

const COMMERCIAL_CONTROL_LEDGER = [
  {
    control: "Mobilization Advance Guardrails",
    rule: "Bank-guarantee backed recovery tracked by our construction consultancy India lead, certified via the PMC company in India desk, and signed by the project management consultant.",
    linkedAudit: "Cross-checked under construction BOQ estimation and value engineering consultancy with independent civil engineering PMC services India oversight.",
  },
  {
    control: "Material-on-Site Valuation",
    rule: "BIS test passes and store locks checked by a construction consultancy India engineer alongside our PMC company in India auditor and project management consultant.",
    linkedAudit: "Verified under construction BOQ estimation and value engineering consultancy inside independent civil engineering PMC services India logs.",
  },
  {
    control: "Rebar Rolling Margin Cap",
    rule: "Weight tolerance audits run by a construction consultancy India QS, reviewed by the PMC company in India desk, and approved by the project management consultant.",
    linkedAudit: "Matched through construction BOQ estimation and value engineering consultancy backed by independent civil engineering PMC services India weighbridge slips.",
  },
  {
    control: "Cement Theoretical Match",
    rule: "Mix-design bag consumption tracked by construction consultancy India staff, validated by our PMC company in India reviewer, and signed by the project management consultant.",
    linkedAudit: "Closed inside construction BOQ estimation and value engineering consultancy with independent civil engineering PMC services India records.",
  },
  {
    control: "Extra-Item Rate Analysis",
    rule: "Market quotes scrutinized by a construction consultancy India analyst, checked by the PMC company in India head, and cleared by the project management consultant.",
    linkedAudit: "Approved via construction BOQ estimation and value engineering consultancy prior to independent civil engineering PMC services India release.",
  },
  {
    control: "Index Escalation Trigger",
    rule: "Base-index math audited by a construction consultancy India specialist, verified by our PMC company in India office, and countersigned by the project management consultant.",
    linkedAudit: "Signed under construction BOQ estimation and value engineering consultancy aligned to independent civil engineering PMC services India terms.",
  },
  {
    control: "Retention Release Gate",
    rule: "DLP leak checks held by construction consultancy India teams, witnessed by the PMC company in India lead, and cleared by the project management consultant.",
    linkedAudit: "Released via construction BOQ estimation and value engineering consultancy once independent civil engineering PMC services India snags close.",
  },
  {
    control: "Liquidated Damages Tracking",
    rule: "Delay logs verified by a construction consultancy India planner, reconciled by our PMC company in India team, and reported by the project management consultant.",
    linkedAudit: "Computed under construction BOQ estimation and value engineering consultancy using independent civil engineering PMC services India window logs.",
  },
  {
    control: "CAR Insurance & Labor Policy",
    rule: "PF/ESIC and risk policies checked by a construction consultancy India officer, filed by our PMC company in India admin, and audited by the project management consultant.",
    linkedAudit: "Logged under construction BOQ estimation and value engineering consultancy for independent civil engineering PMC services India compliance.",
  },
  {
    control: "Bank Guarantee Validity",
    rule: "Expiry alerts monitored by our construction consultancy India desk, tracked by the PMC company in India cell, and flagged by the project management consultant.",
    linkedAudit: "Protected inside construction BOQ estimation and value engineering consultancy and independent civil engineering PMC services India checklists.",
  },
  {
    control: "Statutory GST / TDS Check",
    rule: "Invoice HSN compliance reviewed by a construction consultancy India clerk, audited by our PMC company in India QS, and certified by the project management consultant.",
    linkedAudit: "Verified under construction BOQ estimation and value engineering consultancy with independent civil engineering PMC services India sign-off.",
  },
  {
    control: "Final Account Reconciliation",
    rule: "IS 1200 net quantities signed by a construction consultancy India QS, matched by our PMC company in India lead, and closed by the project management consultant.",
    linkedAudit: "Finalized via construction BOQ estimation and value engineering consultancy and independent civil engineering PMC services India handover deeds.",
  },
];

const ADVISOR_EVALUATION_MATRIX = [
  {
    trait: "Hands-On Build Background",
    benchmark: "Real concrete & PEB history backs our construction consultancy India and PMC company in India team.",
    check: "Crucial filter when hiring a project management consultant for construction BOQ estimation and value engineering consultancy.",
  },
  {
    trait: "Owner-Side Independence",
    benchmark: "Zero hidden vendor links across every PMC company in India and independent civil engineering PMC services India file.",
    check: "Defines an objective construction consultancy India and project management consultant fiduciary delivering construction BOQ estimation and value engineering consultancy.",
  },
  {
    trait: "Resident Site Engineer Ratio",
    benchmark: "Dedicated civil & MEP eyes monitor pours for your project management consultant and PMC company in India.",
    check: "Protects standards inside independent civil engineering PMC services India and construction BOQ estimation and value engineering consultancy audits.",
  },
  {
    trait: "IS & NBC Code Fluency",
    benchmark: "Live checks against IS 456, IS 1893 & IS 800 by construction consultancy India and independent civil engineering PMC services India.",
    check: "Verified inside construction BOQ estimation and value engineering consultancy memos approved by a project management consultant.",
  },
  {
    trait: "Quantity Surveying Depth",
    benchmark: "BBS math & IS 1200 deductions led by a PMC company in India and project management consultant QS desk.",
    check: "Backbone of construction BOQ estimation and value engineering consultancy plus independent civil engineering PMC services India billing.",
  },
  {
    trait: "NABL Lab Witness Policy",
    benchmark: "Independent cube & steel testing routed by independent civil engineering PMC services India and construction consultancy India.",
    check: "Required discipline for any PMC company in India running construction BOQ estimation and value engineering consultancy.",
  },
  {
    trait: "Issue Escalation Speed",
    benchmark: "Same-shift NCR reporting by the project management consultant and construction consultancy India head office.",
    check: "Prevents silent rework flagged in construction BOQ estimation and value engineering consultancy for your PMC company in India.",
  },
  {
    trait: "Multi-State Reach",
    benchmark: "Pan-India mobilization via our PMC company in India and independent civil engineering PMC services India bench.",
    check: "Delivers uniform rigor across states for project management consultant and construction BOQ estimation and value engineering consultancy mandates.",
  },
  {
    trait: "Closeout & DLP Rigor",
    benchmark: "Locked as-built archive & zero snags signed by construction consultancy India and PMC company in India.",
    check: "Completes construction BOQ estimation and value engineering consultancy and independent civil engineering PMC services India handover.",
  },
  {
    trait: "Value-Engineering Transparency",
    benchmark: "Alternate specs priced openly by a construction consultancy India lead, vetted by the project management consultant, and approved inside a PMC company in India board memo.",
    check: "Every proposal carries construction BOQ estimation and value engineering consultancy math with independent civil engineering PMC services India sign-off.",
  },
  {
    trait: "Digital Photo & Register Archive",
    benchmark: "Timestamped slab and shaft photos organized by the project management consultant and PMC company in India.",
    check: "Links site progress directly to construction BOQ estimation and value engineering consultancy and independent civil engineering PMC services India audits.",
  },
  {
    trait: "Statutory NOC Coordination",
    benchmark: "Fire, lift, and municipal readiness tracked by our construction consultancy India desk and project management consultant.",
    check: "Supports smooth approvals via construction BOQ estimation and value engineering consultancy and independent civil engineering PMC services India reviews.",
  },
];

const REAL_PEDIGREE_ITEMS = [
  {
    name: "The Grand Dreams (GD Hotel)",
    meta: "Kapashera, Delhi · AroraCrest Holdings · Ongoing",
    note: "Complex hospitality execution demanding multi-trade coordination and tight schedule control.",
  },
  {
    name: "RS Healthcare (UG+6 & G+5)",
    meta: "Aurangabad (Completed) & Dehri-on-Son (Ongoing)",
    note: "Multi-specialty hospital RCC structures, waterproofing, and clinical utility alignment.",
  },
  {
    name: "Shalyam Hospital (G+3)",
    meta: "Gopalganj, Bihar · Completed",
    note: "Delivered clinical facility backed by structured supervision and quality logs.",
  },
  {
    name: "Warehouse FM2 Flooring & Polish",
    meta: "LM Steel, Ghaziabad · Completed",
    note: "Industrial superflat concrete slab execution verifying sub-base and flatness standards.",
  },
  {
    name: "100mm DI Water Pipeline (JJM)",
    meta: "Sarvo Technologies, Faridabad · Completed",
    note: "Civil trenching, ductile iron laying, jointing, and pressure hydro-test compliance.",
  },
  {
    name: "Seth MR Jaipuriya School & HSBC Vault",
    meta: "Lucknow & Lajpat Nagar Delhi · Raj Wood Interior · Completed",
    note: "Institutional civil/plumbing works and high-security reinforced bank vault room delivery.",
  },
];

export default function ConstructionConsultancyPage() {
  const jsonLdBlocks = [
    breadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "Our Services", path: "/our-services" },
      { name: "Construction Consultancy & PMC", path: PAGE_PATH },
    ]),
    serviceJsonLd({
      name: "Construction Consultancy & Independent PMC Services",
      description:
        "Independent civil engineering PMC services India covering BOQ estimation, value engineering, tender audits, QA/QC supervision, and RA billing control.",
      path: PAGE_PATH,
      image: PAGE_IMAGE,
      category: "Construction Project Management Consultancy",
      keywords: [...TARGET_KEYWORDS],
    }),
    faqJsonLd(ADVISORY_FAQS),
  ];

  return (
    <main className="min-h-screen bg-[#f8f7f3] text-[#0f172a]">
      <JsonLd data={jsonLdBlocks} />

      {/* CRISP LIGHT CREAM ADVISORY DOSSIER HEADER WITH NAVY VERTICAL ACCENT BAR */}
      <header className="border-b border-[#e2dfd7] bg-[#f8f7f3]">
        <div className="mx-auto max-w-7xl px-4 pb-12 pt-10 sm:px-6 sm:pb-16 sm:pt-14 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="mb-8 flex flex-wrap items-center gap-2 text-xs text-slate-600"
          >
            <Link href="/" className="transition-colors hover:text-[#0b2249]">
              Home
            </Link>
            <span className="text-[#9a6e04]">/</span>
            <Link
              href="/our-services"
              className="transition-colors hover:text-[#0b2249]"
            >
              Our Services
            </Link>
            <span className="text-[#9a6e04]">/</span>
            <span className="font-semibold text-[#0b2249]">
              Construction Consultancy &amp; PMC
            </span>
          </nav>

          <div className="grid items-center gap-10 lg:grid-cols-12">
            {/* Left Dossier Heading with Signature Navy Accent Bar */}
            <div className="border-l-4 border-[#0b2249] pl-6 sm:pl-8 lg:col-span-7">
              <div className="mb-4 inline-flex items-center gap-2 rounded-sm border border-[#0b2249]/20 bg-white px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-[#0b2249]">
                <BookOpen className="h-3.5 w-3.5 text-[#9a6e04]" />
                Advisory Dossier · Process Audit &amp; Cost Control
              </div>
              <h1 className="font-display text-3xl font-semibold leading-[1.12] tracking-tight text-[#0b2249] sm:text-5xl">
                Independent Construction Consultancy &amp;{" "}
                <span className="text-[#9a6e04]">PMC Governance</span>
              </h1>
              <p className="mt-5 text-sm leading-relaxed text-slate-700 sm:text-base">
                As an execution-hardened{" "}
                
                  construction consultancy India
                {" "}
                practice and fiduciary{" "}
                PMC company in India
                , Aamira Infraventure safeguards capital before soil excavation
                begins through final snag closure. Acting as your dedicated{" "}
                <strong className="text-[#0b2249]">
                  project management consultant
                </strong>
                , we audit drawings, eliminate hidden tender traps, verify rebar
                consumption, and certify every running bill strictly on field
                evidence.
              </p>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                Built around{" "}
                
                  construction BOQ estimation and value engineering consultancy
                {" "}
                plus{" "}
                
                  independent civil engineering PMC services India
                
                , this dossier maps the exact controls our Gurugram-based team
                deploys to stop cost leakage across hotels, hospitals, schools,
                industrial plants, and commercial developments.
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href="#leakage-waterfall"
                  className="inline-flex items-center gap-2 rounded-sm bg-[#0b2249] px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-[#163870]"
                >
                  Open Audit Dossier
                  <ArrowRight className="h-4 w-4 text-[#e6c86b]" />
                </a>
                <a
                  href="#advisory-desk"
                  className="inline-flex items-center gap-2 rounded-sm border border-[#0b2249] bg-white px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-[#0b2249] transition-colors hover:bg-[#0b2249]/5"
                >
                  Schedule BOQ Review
                </a>
              </div>
            </div>

            {/* Right Clean Dossier Image Card */}
            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-2xl border border-[#e2dfd7] bg-white p-2.5 shadow-lg">
                <div className="relative h-64 overflow-hidden rounded-xl sm:h-80">
                  <ArchitecturalFrame
                    src={PAGE_IMAGE}
                    alt="Independent civil engineering PMC services India engineers inspecting reinforcement bar bending on site"
                    className="h-full w-full"
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    priority
                  />
                  <div className="card-scrim pointer-events-none absolute inset-0" />
                  <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                    <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#e6c86b]">
                      Live Field Inspection Pedigree
                    </p>
                    <p className="mt-1 font-display text-base font-semibold">
                      50+ Permanent Engineers, Supervisors &amp; Site Technicians
                    </p>
                  </div>
                </div>
                <div className="grid grid-cols-3 divide-x divide-[#e2dfd7] px-2 pb-2 pt-4 text-center">
                  <div>
                    <p className="font-display text-lg font-semibold text-[#0b2249]">
                      14+ Yrs
                    </p>
                    <p className="text-[10px] uppercase tracking-wider text-slate-500">
                      Leadership
                    </p>
                  </div>
                  <div>
                    <p className="font-display text-lg font-semibold text-[#0b2249]">
                      Est. 2018
                    </p>
                    <p className="text-[10px] uppercase tracking-wider text-slate-500">
                      MR Infratech
                    </p>
                  </div>
                  <div>
                    <p className="font-display text-lg font-semibold text-[#0b2249]">
                      IS / NBC
                    </p>
                    <p className="text-[10px] uppercase tracking-wider text-slate-500">
                      Audit Basis
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* MAIN DOSSIER BODY WITH STICKY LEFT ANCHOR NAVIGATION INDEX */}
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* STICKY LEFT ANCHOR INDEX */}
          <aside className="lg:col-span-3">
            <div className="rounded-2xl border border-[#e2dfd7] bg-white p-5 shadow-sm lg:sticky lg:top-24">
              <div className="mb-4 border-b border-[#e2dfd7] pb-3">
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#9a6e04]">
                  Dossier Contents
                </p>
                <p className="mt-1 font-display text-sm font-semibold text-[#0b2249]">
                  Process Audit Index
                </p>
              </div>
              <nav
                aria-label="Advisory dossier chapters"
                className="flex gap-2 overflow-x-auto pb-2 no-scrollbar lg:flex-col lg:gap-1 lg:overflow-visible lg:pb-0"
              >
                {NAV_CHAPTERS.map((ch) => (
                  <a
                    key={ch.id}
                    href={`#${ch.id}`}
                    className="flex shrink-0 items-center gap-2.5 rounded-lg px-3 py-2 text-xs font-medium text-slate-700 transition-colors hover:bg-[#0b2249] hover:text-white lg:shrink"
                  >
                    <span className="font-mono text-[10px] font-bold text-[#9a6e04]">
                      {ch.code}
                    </span>
                    <span className="whitespace-nowrap lg:whitespace-normal">
                      {ch.label}
                    </span>
                  </a>
                ))}
              </nav>
              <div className="mt-5 hidden rounded-xl bg-[#0b2249] p-4 text-xs text-slate-200 lg:block">
                <p className="font-semibold text-[#e6c86b]">
                  Corporate Office
                </p>
                <p className="mt-1 leading-relaxed">
                  SF-328, Tower A, Ansal's Corporate Plaza, Palam Vihar, Gurugram, Haryana – 122017
                </p>
                <p className="mt-2 font-mono text-[10px] text-slate-300">
                  CIN: {COMPANY.cin}
                </p>
                <a
                  href={COMPANY.phoneHref}
                  className="mt-3 inline-flex items-center gap-1.5 font-semibold text-[#e6c86b] hover:underline"
                >
                  {COMPANY.phoneDisplay}
                </a>
              </div>
            </div>
          </aside>

          {/* RIGHT CONTENT DOSSIER COLUMN */}
          <div className="space-y-16 lg:col-span-9">
            {/* CHAPTER 01: ADVISORY MANDATE */}
            <section id="mandate" className="scroll-mt-24 space-y-6">
              <div className="space-y-2 border-b border-[#e2dfd7] pb-4">
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#9a6e04]">
                  Chapter 01 · Advisory Mandate
                </span>
                <h2 className="font-display text-2xl font-semibold text-[#0b2249] sm:text-3xl">
                  Why Execution-Born Advisory Outperforms Paper Consulting
                </h2>
              </div>

              <div className="space-y-4 text-sm leading-relaxed text-slate-700 sm:text-[15px]">
                <p>
                  Too many Indian building owners experience the same painful
                  surprise: drawings look impressive inside conference rooms,
                  early tenders appear competitively priced, and yet budgets
                  drift steadily upward once excavation starts. Hiring an
                  execution-literate{" "}
                  
                    construction consultancy India
                  {" "}
                  desk interrupts that cycle early by stress-testing drawings,
                  quantities, and vendor obligations against real field physics.
                </p>
                <p>
                  An effective{" "}
                  
                    PMC company in India
                  {" "}
                  never acts as a passive courier forwarding contractor emails.
                  Instead, your appointed{" "}
                  <strong className="text-[#0b2249]">
                    project management consultant
                  </strong>{" "}
                  stands firmly on the promoter&apos;s side of the table—auditing
                  every reinforcement lap length, checking concrete mix slips
                  against IS 10262 trial designs, challenging inflated plaster
                  measurements, and protecting schedule critical paths.
                </p>
                <p>
                  What makes Aamira Infraventure distinct is our dual heritage.
                  Evolved from MR Infratech Projects (Est. 2018) under founder{" "}
                  {COMPANY.leadership.name}, our engineers pour real concrete,
                  erect real PEB frames, test real DI water pipelines, and
                  commission complex hospitals and hotels. That hands-on memory
                  powers our{" "}
                  
                    construction BOQ estimation and value engineering consultancy
                  {" "}
                  as well as our{" "}
                  
                    independent civil engineering PMC services India
                  {" "}
                  practice because our auditors already know every shortcut
                  unscrupulous contractors attempt behind closed shuttering.
                </p>
                <p>
                  Whether advising family hospital trusts expanding multi-bed
                  wings, hospitality groups launching banquet destinations, or
                  industrial promoters commissioning high-bay warehouses, a
                  disciplined{" "}
                  
                    construction consultancy India
                  {" "}
                  framework converts gut-feel project monitoring into traceable,
                  IS-code-backed governance. Every meeting ends with assigned
                  owners, closure dates, and verifiable site evidence.
                </p>
                <p>
                  Corporate lenders and joint-venture landowners increasingly
                  require an accredited{" "}
                  
                    PMC company in India
                  {" "}
                  to independently certify physical completion prior to tranche
                  disbursements. When a competent{" "}
                  <strong className="text-[#0b2249]">
                    project management consultant
                  </strong>{" "}
                  links bank drawdowns strictly to tested steel, passed cube
                  breaks, and verified measurement books, both investor equity
                  and construction timelines stay shielded.
                </p>
                <p>
                  Before awarding any civil or MEP tender, promoters gain the
                  highest leverage from{" "}
                  
                    construction BOQ estimation and value engineering consultancy
                  {" "}
                  paired with{" "}
                  
                    independent civil engineering PMC services India
                  
                  . Catching an oversized footing, a missing fire shaft, or an
                  ambiguous dewatering clause on paper costs a fraction of
                  correcting it mid-structure under live crane standby charges.
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <div className="rounded-xl border border-[#e2dfd7] bg-white p-5">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#9a6e04]">
                    Fiduciary Stance
                  </p>
                  <p className="mt-1.5 font-display text-base font-semibold text-[#0b2249]">
                    100% Owner-Side Audit
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">
                    Zero undisclosed vendor kickbacks; every make substitution
                    and variation flows strictly through written owner sign-off.
                  </p>
                </div>
                <div className="rounded-xl border border-[#e2dfd7] bg-white p-5">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#9a6e04]">
                    Technical Depth
                  </p>
                  <p className="mt-1.5 font-display text-base font-semibold text-[#0b2249]">
                    IS &amp; NBC Code Anchored
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">
                    Reviews benchmarked to IS 456, IS 1893, IS 13920, IS 800,
                    IS 1200 measurement norms, and NBC 2016 fire safety.
                  </p>
                </div>
                <div className="rounded-xl border border-[#e2dfd7] bg-white p-5">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#9a6e04]">
                    Commercial Lens
                  </p>
                  <p className="mt-1.5 font-display text-base font-semibold text-[#0b2249]">
                    TCO Over Lowest Quote
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">
                    Balances capital efficiency against durability, energy load,
                    waterproofing longevity, and zero-dispute closeouts.
                  </p>
                </div>
              </div>
            </section>

            <GoldSwooshDivider />

            {/* CHAPTER 02: COST-LEAKAGE WATERFALL TABLE */}
            <section id="leakage-waterfall" className="scroll-mt-24 space-y-6">
              <div className="space-y-2 border-b border-[#e2dfd7] pb-4">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.2em] text-[#9a6e04]">
                  <TrendingDown className="h-4 w-4" />
                  Chapter 02 · Cost-Leakage Waterfall Table
                </span>
                <h2 className="font-display text-2xl font-semibold text-[#0b2249] sm:text-3xl">
                  Twelve Places Capital Quietly Escapes on Unaudited Sites
                </h2>
                <p className="text-sm leading-relaxed text-slate-600">
                  Cost overruns rarely arrive as one catastrophic invoice; they
                  accumulate steadily across twelve predictable cracks from
                  concept brief through handover. Review this waterfall audited
                  regularly by our{" "}
                  
                    construction consultancy India
                  {" "}
                  specialists,{" "}
                  
                    PMC company in India
                  {" "}
                  site leads, and{" "}
                  <strong className="text-[#0b2249]">
                    project management consultant
                  </strong>{" "}
                  commercial desk.
                </p>
              </div>

              <GsapReveal className="overflow-hidden rounded-2xl border border-[#e2dfd7] bg-white shadow-sm">
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[760px] border-collapse text-left text-xs sm:text-[13px]">
                    <thead>
                      <tr className="bg-[#0b2249] text-white">
                        <th className="px-4 py-3.5 text-[11px] font-bold uppercase tracking-wider text-[#e6c86b]">
                          Leakage Stage
                        </th>
                        <th className="border-l border-white/10 px-4 py-3.5 text-[11px] font-bold uppercase tracking-wider text-slate-200">
                          Failure Mechanism
                        </th>
                        <th className="border-l border-white/10 px-4 py-3.5 text-[11px] font-bold uppercase tracking-wider text-[#e6c86b]">
                          Impact Class
                        </th>
                        <th className="border-l border-white/10 px-4 py-3.5 text-[11px] font-bold uppercase tracking-wider text-[#e6c86b]">
                          PMC Control Intervention
                        </th>
                        <th className="border-l border-white/10 px-4 py-3.5 text-[11px] font-bold uppercase tracking-wider text-slate-200">
                          Artifact
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#e2dfd7]">
                      {LEAKAGE_WATERFALL.map((row, idx) => (
                        <tr
                          key={row.stage}
                          className={
                            idx % 2 === 0 ? "bg-white" : "bg-[#f8f7f3]/75"
                          }
                        >
                          <td className="align-top px-4 py-3.5 font-semibold text-[#0b2249]">
                            {row.stage}
                          </td>
                          <td className="align-top border-l border-[#e2dfd7] px-4 py-3.5 leading-relaxed text-slate-600">
                            {row.mechanism}
                          </td>
                          <td className="align-top border-l border-[#e2dfd7] px-4 py-3.5">
                            <span className="inline-block rounded-full border border-[#d4af37]/40 bg-[#d4af37]/10 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-[#9a6e04]">
                              {row.severity}
                            </span>
                          </td>
                          <td className="align-top border-l border-[#e2dfd7] px-4 py-3.5 leading-relaxed text-slate-800">
                            {row.controlAction}
                          </td>
                          <td className="align-top border-l border-[#e2dfd7] px-4 py-3.5 font-medium text-[#0b2249]">
                            {row.verificationArtifact}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </GsapReveal>

              <p className="text-xs leading-relaxed text-slate-600 sm:text-sm">
                Notice how upstream leaks (L1 to L3) compound every downstream
                stage. Investing early in{" "}
                
                  construction BOQ estimation and value engineering consultancy
                {" "}
                alongside resident{" "}
                
                  independent civil engineering PMC services India
                {" "}
                seals the waterfall before capital enters concrete pours or
                irrecoverable MEP trenches.
              </p>

              {/* DRAWING AUDIT CHECKLIST */}
              <div className="overflow-hidden rounded-2xl border border-[#e2dfd7] bg-white shadow-sm">
                <div className="border-b border-[#e2dfd7] bg-[#f8f7f3] px-5 py-3.5">
                  <h3 className="font-display text-base font-semibold text-[#0b2249]">
                    Ten Pre-Construction Drawing Checks Before Site Release
                  </h3>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[680px] border-collapse text-left text-xs">
                    <thead>
                      <tr className="bg-[#0b2249] text-white">
                        <th className="px-4 py-3 font-bold uppercase tracking-wider text-[#e6c86b]">
                          Drawing Package
                        </th>
                        <th className="border-l border-white/10 px-4 py-3 font-bold uppercase tracking-wider text-slate-200">
                          Mandatory Audit Check
                        </th>
                        <th className="border-l border-white/10 px-4 py-3 font-bold uppercase tracking-wider text-[#e6c86b]">
                          Exposure Stopped
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#e2dfd7]">
                      {DRAWING_AUDIT_CHECKLIST.map((row, idx) => (
                        <tr
                          key={row.sheet}
                          className={
                            idx % 2 === 0 ? "bg-white" : "bg-[#f8f7f3]/65"
                          }
                        >
                          <td className="px-4 py-3 font-semibold text-[#0b2249]">
                            {row.sheet}
                          </td>
                          <td className="border-l border-[#e2dfd7] px-4 py-3 leading-relaxed text-slate-700">
                            {row.check}
                          </td>
                          <td className="border-l border-[#e2dfd7] px-4 py-3 leading-relaxed text-slate-600">
                            {row.riskStopped}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </section>

            {/* CHAPTER 03: TENDER NORMALIZATION SCORECARD */}
            <section id="tender-scorecard" className="scroll-mt-24 space-y-6">
              <div className="space-y-2 border-b border-[#e2dfd7] pb-4">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.2em] text-[#9a6e04]">
                  <FileSpreadsheet className="h-4 w-4" />
                  Chapter 03 · Tender Normalization Scorecard
                </span>
                <h2 className="font-display text-2xl font-semibold text-[#0b2249] sm:text-3xl">
                  Weighted Evaluation Matrix for Apples-to-Apples Bid Selection
                </h2>
                <p className="text-sm leading-relaxed text-slate-600">
                  Lowest headline price rarely equals lowest finished cost. Use
                  this weighted scorecard developed by our{" "}
                  
                    construction consultancy India
                  {" "}
                  procurement unit so boards compare contractors honestly on
                  technical depth, omissions, and cashflow risk before awarding.
                </p>
              </div>

              <div className="overflow-hidden rounded-2xl border border-[#e2dfd7] bg-white shadow-sm">
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[740px] border-collapse text-left text-xs sm:text-[13px]">
                    <thead>
                      <tr className="bg-[#061124] text-white">
                        <th className="px-4 py-3.5 text-[11px] font-bold uppercase tracking-wider text-[#e6c86b]">
                          Criterion
                        </th>
                        <th className="border-l border-white/10 px-4 py-3.5 text-[11px] font-bold uppercase tracking-wider text-[#e6c86b]">
                          Weight
                        </th>
                        <th className="border-l border-white/10 px-4 py-3.5 text-[11px] font-bold uppercase tracking-wider text-slate-200">
                          Audit Verification Focus
                        </th>
                        <th className="border-l border-white/10 px-4 py-3.5 text-[11px] font-bold uppercase tracking-wider text-[#e6c86b]">
                          Normalization Action
                        </th>
                        <th className="border-l border-white/10 px-4 py-3.5 text-[11px] font-bold uppercase tracking-wider text-slate-200">
                          Red Flag
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#e2dfd7]">
                      {TENDER_SCORECARD.map((row, idx) => (
                        <tr
                          key={row.criterion}
                          className={
                            idx % 2 === 0 ? "bg-white" : "bg-[#f8f7f3]/70"
                          }
                        >
                          <td className="align-top px-4 py-3.5 font-semibold text-[#0b2249]">
                            {row.criterion}
                          </td>
                          <td className="align-top border-l border-[#e2dfd7] px-4 py-3.5 font-display text-sm font-bold text-[#9a6e04]">
                            {row.weight}
                          </td>
                          <td className="align-top border-l border-[#e2dfd7] px-4 py-3.5 leading-relaxed text-slate-700">
                            {row.auditCheck}
                          </td>
                          <td className="align-top border-l border-[#e2dfd7] px-4 py-3.5 leading-relaxed text-slate-700">
                            {row.normalizationRule}
                          </td>
                          <td className="align-top border-l border-[#e2dfd7] px-4 py-3.5 leading-relaxed text-rose-800">
                            {row.redFlag}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="rounded-2xl border-l-4 border-[#d4af37] bg-white p-5 text-xs leading-relaxed text-slate-700 shadow-sm sm:text-sm">
                <strong className="text-[#0b2249]">Advisory Note:</strong> A
                rigorous{" "}
                
                  PMC company in India
                {" "}
                runs post-tender technical clarification interviews with the top
                two or three normalized bidders—recording signed confirmations
                on scaffolding, testing fees, GST applicability, and monsoon
                protection—so your{" "}
                <strong className="text-[#0b2249]">
                  project management consultant
                </strong>{" "}
                eliminates post-award surprises before contract execution.
              </div>
            </section>

            <GoldSwooshDivider />

            {/* CHAPTER 04: VALUE ENGINEERING SAVINGS LEDGER */}
            <section id="value-engineering" className="scroll-mt-24 space-y-6">
              <div className="space-y-2 border-b border-[#e2dfd7] pb-4">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.2em] text-[#9a6e04]">
                  <Layers className="h-4 w-4" />
                  Chapter 04 · Value Engineering Savings Ledger
                </span>
                <h2 className="font-display text-2xl font-semibold text-[#0b2249] sm:text-3xl">
                  Four Engineering Disciplines Where Smarter Design Cuts Waste
                </h2>
                <p className="text-sm leading-relaxed text-slate-600">
                  Value engineering never means cheapening finishes or trimming
                  safety margins. True{" "}
                  
                    construction BOQ estimation and value engineering consultancy
                  {" "}
                  removes excess dead weight, duplicated routing, and oversized
                  assumptions while upholding full IS and NBC durability. Below
                  is the core ledger audited by our{" "}
                  
                    independent civil engineering PMC services India
                  {" "}
                  specialists across steel, concrete, MEP, and envelopes.
                </p>
              </div>

              <div className="grid gap-6 md:grid-cols-2">
                {VE_LEDGER.map((group) => (
                  <div
                    key={group.category}
                    className="rounded-2xl border border-[#e2dfd7] bg-white p-6 shadow-sm"
                  >
                    <div className="mb-4 flex items-center justify-between border-b border-[#e2dfd7] pb-3">
                      <h3 className="font-display text-lg font-semibold text-[#0b2249]">
                        {group.category}
                      </h3>
                      <span className="rounded bg-[#0b2249] px-2 py-0.5 font-mono text-[10px] font-bold text-[#e6c86b]">
                        {group.icon}
                      </span>
                    </div>
                    <div className="space-y-4">
                      {group.items.map((item) => (
                        <div
                          key={item.lever}
                          className="rounded-xl border border-[#e2dfd7]/80 bg-[#f8f7f3] p-4"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <h4 className="text-sm font-semibold text-[#0b2249]">
                              {item.lever}
                            </h4>
                            <span className="text-[10px] font-bold uppercase tracking-wider text-[#9a6e04]">
                              {item.code}
                            </span>
                          </div>
                          <p className="mt-1.5 text-xs leading-relaxed text-slate-700">
                            {item.action}
                          </p>
                          <p className="mt-2 border-t border-[#e2dfd7] pt-2 text-[11px] leading-relaxed text-slate-600">
                            <strong className="text-[#0b2249]">
                              Guardrail:
                            </strong>{" "}
                            {item.guardrail}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <p className="text-xs leading-relaxed text-slate-600 sm:text-sm">
                Every substitution tabled by a{" "}
                
                  construction consultancy India
                {" "}
                team passes a formal structural, acoustic, thermal, and warranty
                sign-off before a{" "}
                
                  PMC company in India
                {" "}
                recommends adoption to the promoter. Smarter engineering delivers
                lasting efficiency without degrading building longevity.
              </p>
            </section>

            {/* CHAPTER 05: BILLING & RA MEASUREMENT BOOK VERIFICATION */}
            <section id="billing-mb" className="scroll-mt-24 space-y-6">
              <div className="space-y-2 border-b border-[#e2dfd7] pb-4">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.2em] text-[#9a6e04]">
                  <ClipboardList className="h-4 w-4" />
                  Chapter 05 · Billing &amp; RA Measurement-Book Verification Guide
                </span>
                <h2 className="font-display text-2xl font-semibold text-[#0b2249] sm:text-3xl">
                  Eight-Step Certification Gate Before Any Rupee Leaves Treasury
                </h2>
                <p className="text-sm leading-relaxed text-slate-600">
                  Accurate billing certification is the financial backbone of
                  every{" "}
                  <strong className="text-[#0b2249]">
                    project management consultant
                  </strong>{" "}
                  mandate. Follow this eight-step protocol applied across
                  ongoing sites by our{" "}
                  
                    independent civil engineering PMC services India
                  {" "}
                  quantity surveyors to eliminate double measurements, phantom
                  rebar claims, and unverified advance releases.
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                {MB_STEPS.map((s) => (
                  <div
                    key={s.step}
                    className="flex gap-4 rounded-2xl border border-[#e2dfd7] bg-white p-5 shadow-sm"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#0b2249] font-display text-sm font-bold text-[#e6c86b]">
                      {s.step}
                    </div>
                    <div>
                      <h3 className="font-display text-base font-semibold text-[#0b2249]">
                        {s.title}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                        {s.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="rounded-2xl bg-[#0b2249] p-6 text-xs leading-relaxed text-slate-200 sm:text-sm">
                <p className="font-display text-base font-semibold text-[#e6c86b]">
                  Reconciliation Rule for Free-Issue Owner Materials
                </p>
                <p className="mt-2">
                  Whenever owners supply cement or TMT rebar directly to control
                  tax or wholesale discounts, our{" "}
                  
                    construction consultancy India
                  {" "}
                  desk and{" "}
                  PMC company in India{" "}
                  quantity surveyors enforce strict theoretical-consumption
                  reconciliations. Excess wastage beyond contractual norms is
                  recovered directly inside the running certificate backed by{" "}
                  
                    construction BOQ estimation and value engineering consultancy
                  {" "}
                  documentation.
                </p>
              </div>

              {/* COMMERCIAL CONTROL LEDGER */}
              <div className="overflow-hidden rounded-2xl border border-[#e2dfd7] bg-white shadow-sm">
                <div className="border-b border-[#e2dfd7] bg-[#f8f7f3] px-5 py-3.5">
                  <h3 className="font-display text-base font-semibold text-[#0b2249]">
                    Twelve Commercial Controls Governing Running Bills &amp; Advances
                  </h3>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[680px] border-collapse text-left text-xs">
                    <thead>
                      <tr className="bg-[#061124] text-white">
                        <th className="px-4 py-3 font-bold uppercase tracking-wider text-[#e6c86b]">
                          Commercial Control
                        </th>
                        <th className="border-l border-white/10 px-4 py-3 font-bold uppercase tracking-wider text-slate-200">
                          Governance Rule
                        </th>
                        <th className="border-l border-white/10 px-4 py-3 font-bold uppercase tracking-wider text-[#e6c86b]">
                          Audit Linkage
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#e2dfd7]">
                      {COMMERCIAL_CONTROL_LEDGER.map((row, idx) => (
                        <tr
                          key={row.control}
                          className={
                            idx % 2 === 0 ? "bg-white" : "bg-[#f8f7f3]/65"
                          }
                        >
                          <td className="px-4 py-3 font-semibold text-[#0b2249]">
                            {row.control}
                          </td>
                          <td className="border-l border-[#e2dfd7] px-4 py-3 leading-relaxed text-slate-700">
                            {row.rule}
                          </td>
                          <td className="border-l border-[#e2dfd7] px-4 py-3 leading-relaxed text-slate-600">
                            {row.linkedAudit}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </section>

            <GoldSwooshDivider />

            {/* CHAPTER 06: THIRD-PARTY LAB TESTING MATRIX */}
            <section id="lab-matrix" className="scroll-mt-24 space-y-6">
              <div className="space-y-2 border-b border-[#e2dfd7] pb-4">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.2em] text-[#9a6e04]">
                  <FlaskConical className="h-4 w-4" />
                  Chapter 06 · Third-Party Lab Testing Matrix
                </span>
                <h2 className="font-display text-2xl font-semibold text-[#0b2249] sm:text-3xl">
                  Independent Material &amp; System Testing Under Indian Standards
                </h2>
                <p className="text-sm leading-relaxed text-slate-600">
                  Visual inspection alone cannot verify 28-day concrete strength
                  or weld integrity. Our{" "}
                  <strong className="text-[#0b2249]">
                    project management consultant
                  </strong>{" "}
                  engineers witness sampling personally, dispatch sealed batches
                  to accredited NABL labs, and pause subsequent trades until
                  written clearance lands inside the site quality binder.
                </p>
              </div>

              <div className="overflow-hidden rounded-2xl border border-[#e2dfd7] bg-white shadow-sm">
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[700px] border-collapse text-left text-xs sm:text-[13px]">
                    <thead>
                      <tr className="bg-[#0b2249] text-white">
                        <th className="px-4 py-3.5 text-[11px] font-bold uppercase tracking-wider text-[#e6c86b]">
                          Inspection / Test Group
                        </th>
                        <th className="border-l border-white/10 px-4 py-3.5 text-[11px] font-bold uppercase tracking-wider text-[#e6c86b]">
                          IS / NBC Code
                        </th>
                        <th className="border-l border-white/10 px-4 py-3.5 text-[11px] font-bold uppercase tracking-wider text-slate-200">
                          Sampling Rule
                        </th>
                        <th className="border-l border-white/10 px-4 py-3.5 text-[11px] font-bold uppercase tracking-wider text-slate-200">
                          Lab Route
                        </th>
                        <th className="border-l border-white/10 px-4 py-3.5 text-[11px] font-bold uppercase tracking-wider text-[#e6c86b]">
                          Escalation / Action
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#e2dfd7]">
                      {LAB_MATRIX.map((row, idx) => (
                        <tr
                          key={row.testGroup}
                          className={
                            idx % 2 === 0 ? "bg-white" : "bg-[#f8f7f3]/70"
                          }
                        >
                          <td className="px-4 py-3.5 font-semibold text-[#0b2249]">
                            {row.testGroup}
                          </td>
                          <td className="border-l border-[#e2dfd7] px-4 py-3.5 font-mono text-[11px] font-semibold text-[#9a6e04]">
                            {row.code}
                          </td>
                          <td className="border-l border-[#e2dfd7] px-4 py-3.5 text-slate-700">
                            {row.sampleRule}
                          </td>
                          <td className="border-l border-[#e2dfd7] px-4 py-3.5 text-slate-700">
                            {row.labRoute}
                          </td>
                          <td className="border-l border-[#e2dfd7] px-4 py-3.5 text-slate-600">
                            {row.triggerNote}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </section>

            {/* CHAPTER 07: SITE AUDIT CADENCE SCHEDULE */}
            <section id="audit-cadence" className="scroll-mt-24 space-y-6">
              <div className="space-y-2 border-b border-[#e2dfd7] pb-4">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.2em] text-[#9a6e04]">
                  <CalendarClock className="h-4 w-4" />
                  Chapter 07 · Site Audit Cadence Schedule
                </span>
                <h2 className="font-display text-2xl font-semibold text-[#0b2249] sm:text-3xl">
                  Predictable Reporting Rhythm From Ground Crew to Boardroom
                </h2>
                <p className="text-sm leading-relaxed text-slate-600">
                  Consistent oversight catches schedule drift while recovery is
                  still affordable. This five-tier cadence keeps every{" "}
                  
                    construction consultancy India
                  {" "}
                  client,{" "}
                  
                    PMC company in India
                  {" "}
                  resident lead, and{" "}
                  
                    independent civil engineering PMC services India
                  {" "}
                  auditor operating from one shared factual baseline.
                </p>
              </div>

              <div className="space-y-4">
                {AUDIT_CADENCE.map((tier, idx) => (
                  <div
                    key={tier.frequency}
                    className="rounded-2xl border border-[#e2dfd7] bg-white p-5 shadow-sm sm:p-6"
                  >
                    <div className="grid gap-4 md:grid-cols-12 md:items-center">
                      <div className="md:col-span-3">
                        <span className="font-mono text-[11px] font-bold text-[#9a6e04]">
                          TIER 0{idx + 1}
                        </span>
                        <h3 className="font-display text-lg font-semibold text-[#0b2249]">
                          {tier.frequency}
                        </h3>
                        <p className="mt-1 text-[11px] text-slate-500">
                          {tier.participants}
                        </p>
                      </div>
                      <p className="text-xs leading-relaxed text-slate-700 sm:text-[13px] md:col-span-6">
                        {tier.focus}
                      </p>
                      <div className="md:col-span-3 md:text-right">
                        <span className="inline-block rounded-lg border border-[#d4af37]/40 bg-[#f8f7f3] px-3 py-2 text-[11px] font-semibold text-[#0b2249]">
                          {tier.output}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <GoldSwooshDivider />

            {/* CHAPTER 08: DISPUTE-PREVENTION PROTOCOLS */}
            <section id="dispute-protocol" className="scroll-mt-24 space-y-6">
              <div className="space-y-2 border-b border-[#e2dfd7] pb-4">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.2em] text-[#9a6e04]">
                  <Gavel className="h-4 w-4" />
                  Chapter 08 · Dispute-Prevention Protocols
                </span>
                <h2 className="font-display text-2xl font-semibold text-[#0b2249] sm:text-3xl">
                  Six Documentation Safeguards Against Claims &amp; Stalemates
                </h2>
                <p className="text-sm leading-relaxed text-slate-600">
                  Litigation freezes capital and leaves half-built structures
                  vulnerable to weather. By enforcing contemporaneous written
                  records, our{" "}
                  <strong className="text-[#0b2249]">
                    project management consultant
                  </strong>{" "}
                  and{" "}
                  
                    construction BOQ estimation and value engineering consultancy
                  {" "}
                  team resolves friction inside site conference rooms long before
                  lawyers enter the picture.
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {DISPUTE_PROTOCOLS.map((dp) => (
                  <div
                    key={dp.code}
                    className="rounded-2xl border border-[#e2dfd7] bg-white p-5 shadow-sm"
                  >
                    <div className="flex items-center justify-between">
                      <span className="rounded bg-[#0b2249] px-2 py-0.5 font-mono text-[10px] font-bold text-[#e6c86b]">
                        {dp.code}
                      </span>
                      <ShieldAlert className="h-4 w-4 text-[#9a6e04]" />
                    </div>
                    <h3 className="mt-3 font-display text-base font-semibold text-[#0b2249]">
                      {dp.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                      {dp.text}
                    </p>
                  </div>
                ))}
              </div>

              {/* PRE-HANDOVER AUDIT CHECKLIST */}
              <div className="mt-8 overflow-hidden rounded-2xl border border-[#e2dfd7] bg-white shadow-sm">
                <div className="border-b border-[#e2dfd7] bg-[#061124] px-5 py-4 text-white">
                  <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#e6c86b]">
                    Closeout Verification Gate
                  </p>
                  <h3 className="font-display text-lg font-semibold">
                    Six Pre-Handover Audit Checks Before Retention Release
                  </h3>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[640px] border-collapse text-left text-xs">
                    <thead>
                      <tr className="bg-[#f8f7f3] text-[#0b2249]">
                        <th className="px-4 py-3 font-bold uppercase tracking-wider">
                          Audit Gate
                        </th>
                        <th className="border-l border-[#e2dfd7] px-4 py-3 font-bold uppercase tracking-wider">
                          Verification Scope
                        </th>
                        <th className="border-l border-[#e2dfd7] px-4 py-3 font-bold uppercase tracking-wider">
                          Owner Action
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#e2dfd7]">
                      {PRE_HANDOVER_AUDIT.map((ph, idx) => (
                        <tr
                          key={ph.gate}
                          className={
                            idx % 2 === 0 ? "bg-white" : "bg-[#f8f7f3]/60"
                          }
                        >
                          <td className="px-4 py-3 font-semibold text-[#0b2249]">
                            {ph.gate}
                          </td>
                          <td className="border-l border-[#e2dfd7] px-4 py-3 leading-relaxed text-slate-700">
                            {ph.check}
                          </td>
                          <td className="border-l border-[#e2dfd7] px-4 py-3 font-semibold text-[#9a6e04]">
                            {ph.ownerAction}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </section>

            {/* SECTOR-SPECIFIC ADVISORY BRIEFS */}
            <section className="space-y-6">
              <div className="space-y-2 border-b border-[#e2dfd7] pb-4">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.2em] text-[#9a6e04]">
                  <Layers className="h-4 w-4" />
                  Sector Advisory Briefs
                </span>
                <h2 className="font-display text-2xl font-semibold text-[#0b2249] sm:text-3xl">
                  Tailored PMC Audits Across Six High-Stakes Asset Classes
                </h2>
                <p className="text-sm leading-relaxed text-slate-600">
                  Generic checklists miss sector physics. Every{" "}
                  
                    construction consultancy India
                  {" "}
                  assignment,{" "}
                  
                    PMC company in India
                  {" "}
                  deployment, and{" "}
                  <strong className="text-[#0b2249]">
                    project management consultant
                  </strong>{" "}
                  audit adapts IS code hold-points directly to how each building
                  generates revenue and resists wear.
                </p>
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                {SECTOR_ADVISORY_BRIEFS.map((sb) => (
                  <article
                    key={sb.sector}
                    className="flex flex-col justify-between rounded-2xl border border-[#e2dfd7] bg-white p-5 shadow-sm"
                  >
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3 className="font-display text-base font-semibold text-[#0b2249]">
                          {sb.sector}
                        </h3>
                        <span className="font-mono text-[10px] font-bold text-[#9a6e04]">
                          {sb.codes}
                        </span>
                      </div>
                      <p className="mt-2 text-xs leading-relaxed text-slate-600">
                        {sb.brief}
                      </p>
                    </div>
                    <p className="mt-3 border-t border-[#e2dfd7] pt-2.5 text-[11px] font-semibold text-[#0b2249]">
                      Key Audit Gate:{" "}
                      <span className="font-normal text-slate-600">
                        {sb.focusCheck}
                      </span>
                    </p>
                  </article>
                ))}
              </div>
            </section>

            {/* CHAPTER 09: VERIFIED FIELD PEDIGREE */}
            <section id="field-pedigree" className="scroll-mt-24 space-y-6">
              <div className="space-y-2 border-b border-[#e2dfd7] pb-4">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.2em] text-[#9a6e04]">
                  <Scale className="h-4 w-4" />
                  Chapter 09 · Grounded Execution Pedigree
                </span>
                <h2 className="font-display text-2xl font-semibold text-[#0b2249] sm:text-3xl">
                  Real Projects Backing Our Advisory Credentials
                </h2>
                <p className="text-sm leading-relaxed text-slate-600">
                  Advice carries weight only when advisors know the realities of
                  live pours, crane mobilization, utility hydro-tests, and
                  statutory inspections. Operating as{" "}
                  <strong className="text-[#0b2249]">
                    Aamira Infraventure Private Limited
                  </strong>{" "}
                  (evolved from MR Infratech Projects, Est. 2018; CIN{" "}
                  {COMPANY.cin}), our{" "}
                  
                    construction consultancy India
                  {" "}
                  and{" "}
                  
                    PMC company in India
                  {" "}
                  practice draws directly on the field builds listed below.
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                {REAL_PEDIGREE_ITEMS.map((item) => (
                  <div
                    key={item.name}
                    className="rounded-2xl border border-[#e2dfd7] bg-white p-5 shadow-sm"
                  >
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#9a6e04]">
                      {item.meta}
                    </p>
                    <h3 className="mt-1 font-display text-base font-semibold text-[#0b2249]">
                      {item.name}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                      {item.note}
                    </p>
                  </div>
                ))}
              </div>

              <div className="rounded-2xl border border-[#d4af37]/40 bg-[#f8f7f3] p-5 text-xs leading-relaxed text-slate-700 sm:text-sm">
                <p>
                  Every advisory mandate is supervised personally from our
                  Gurugram headquarters at Ansal's Corporate Plaza, Palam Vihar by{" "}
                  <strong className="text-[#0b2249]">
                    {COMPANY.leadership.name}
                  </strong>{" "}
                  (14+ years civil &amp; PEB experience), translating real build
                  know-how into unbiased{" "}
                  <strong className="text-[#0b2249]">
                    project management consultant
                  </strong>{" "}
                  judgment,{" "}
                  
                    construction BOQ estimation and value engineering consultancy
                  
                  , and{" "}
                  
                    independent civil engineering PMC services India
                  
                  .
                </p>
              </div>

              {/* ADVISOR EVALUATION MATRIX */}
              <div className="overflow-hidden rounded-2xl border border-[#e2dfd7] bg-white shadow-sm">
                <div className="border-b border-[#e2dfd7] bg-[#0b2249] px-5 py-3.5 text-white">
                  <h3 className="font-display text-base font-semibold text-[#e6c86b]">
                    Nine-Point Checklist When Appointing an Advisory Partner
                  </h3>
                </div>
                <div className="grid divide-y divide-[#e2dfd7] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
                  {ADVISOR_EVALUATION_MATRIX.map((row) => (
                    <div
                      key={row.trait}
                      className="border-b border-[#e2dfd7] p-4 last:border-b-0 sm:border-b"
                    >
                      <h4 className="font-display text-sm font-semibold text-[#0b2249]">
                        {row.trait}
                      </h4>
                      <p className="mt-1 text-xs leading-relaxed text-slate-700">
                        {row.benchmark}
                      </p>
                      <p className="mt-1.5 text-[11px] leading-relaxed text-slate-500">
                        {row.check}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            <GoldSwooshDivider />

            {/* CHAPTER 10: 2-COLUMN Q&A GRID */}
            <section id="advisory-faqs" className="scroll-mt-24 space-y-6">
              <div className="space-y-2 border-b border-[#e2dfd7] pb-4">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.2em] text-[#9a6e04]">
                  <CheckCircle2 className="h-4 w-4" />
                  Chapter 10 · Advisory Q&amp;A Grid
                </span>
                <h2 className="font-display text-2xl font-semibold text-[#0b2249] sm:text-3xl">
                  Sixteen Practical Questions on PMC, BOQ Audits &amp; Governance
                </h2>
                <p className="text-sm leading-relaxed text-slate-600">
                  Direct answers drawn from real hospital, hotel, industrial,
                  and institutional supervision mandates delivered by our{" "}
                  
                    construction consultancy India
                  {" "}
                  desk and{" "}
                  
                    PMC company in India
                  {" "}
                  engineering partners.
                </p>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                {ADVISORY_FAQS.map((faq, idx) => (
                  <article
                    key={faq.question}
                    className="flex flex-col rounded-2xl border border-[#e2dfd7] bg-white p-5 shadow-sm"
                  >
                    <div className="mb-2 flex items-center justify-between gap-2">
                      <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#9a6e04]">
                        FAQ {String(idx + 1).padStart(2, "0")}
                      </span>
                      <span className="h-px flex-1 bg-[#e2dfd7]" />
                    </div>
                    <h3 className="font-display text-[15px] font-semibold leading-snug text-[#0b2249]">
                      {faq.question}
                    </h3>
                    <p className="mt-2.5 text-xs leading-relaxed text-slate-600 sm:text-[13px]">
                      {faq.answer}
                    </p>
                  </article>
                ))}
              </div>
            </section>

            {/* CHAPTER 11: BOOK ADVISORY AUDIT */}
            <section id="advisory-desk" className="scroll-mt-24 space-y-6">
              <div className="space-y-2 border-b border-[#e2dfd7] pb-4">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.2em] text-[#9a6e04]">
                  <BookOpen className="h-4 w-4" />
                  Chapter 11 · Advisory Desk
                </span>
                <h2 className="font-display text-2xl font-semibold text-[#0b2249] sm:text-3xl">
                  Request a BOQ Audit, Tender Review or PMC Deployment Brief
                </h2>
                <BlueprintRule />
              </div>

              <div className="rounded-3xl border border-[#e2dfd7] bg-white p-6 shadow-sm sm:p-8">
                <p className="mb-6 text-sm leading-relaxed text-slate-600">
                  Outline your project sector, location, drawing stage, and
                  supervision requirements below. Our{" "}
                  
                    construction consultancy India
                  {" "}
                  leads prepare a tailored engagement scope covering{" "}
                  <strong className="text-[#0b2249]">
                    project management consultant
                  </strong>{" "}
                  staffing,{" "}
                  
                    construction BOQ estimation and value engineering consultancy
                  {" "}
                  deliverables, or{" "}
                  
                    independent civil engineering PMC services India
                  {" "}
                  site audits—or compare with our turnkey{" "}
                  <Link
                    href="/our-services/design-and-build"
                    className="font-semibold text-[#0b2249] underline decoration-[#d4af37] underline-offset-4 hover:text-[#9a6e04]"
                  >
                    Design &amp; Build EPC
                  </Link>{" "}
                  delivery model.
                </p>
                <QuoteForm formType="Construction Consultancy PMC Page Quote" />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#e2dfd7] bg-[#f8f7f3] px-6 py-4 text-xs text-slate-700">
                <div>
                  <strong className="text-[#0b2249]">
                    {COMPANY.legalName}
                  </strong>{" "}
                  · {COMPANY.corporateOffice.full} ·{" "}
                  <a
                    href={COMPANY.phoneHref}
                    className="font-semibold text-[#0b2249] hover:text-[#9a6e04]"
                  >
                    {COMPANY.phoneDisplay}
                  </a>
                </div>
                <div className="flex gap-3">
                  <Link
                    href="/our-services/design-and-build"
                    className="inline-flex items-center gap-1 font-semibold text-[#0b2249] hover:text-[#9a6e04]"
                  >
                    Design &amp; Build EPC
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                  <Link
                    href="/projects"
                    className="inline-flex items-center gap-1 font-semibold text-[#0b2249] hover:text-[#9a6e04]"
                  >
                    Projects
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </section>
          </div>
        </div>
      </div>

      <SharedCTA
        eyebrow="INDEPENDENT PMC & ADVISORY · PAN-INDIA"
        heading="Protect Every Rupee Before Shuttering Reaches Site."
        description="Appoint Aamira Infraventure as your independent construction consultancy India and PMC partner for BOQ estimation, tender normalization, value engineering, QA/QC lab governance, and RA bill audits."
        primaryLabel="Request PMC Proposal"
        primaryHref="/contact-us"
        secondaryLabel="Explore Design & Build"
        secondaryHref="/our-services/design-and-build"
      />
    </main>
  );
}
