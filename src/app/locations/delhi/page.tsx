import Link from "next/link";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  Compass,
  FileCheck2,
  Flame,
  Hammer,
  HardHat,
  Hotel,
  Layers,
  Lock,
  Mail,
  MapPin,
  Phone,
  Scale,
  ShieldCheck,
  Sparkles,
  Truck,
  Volume2,
  Wind,
  Wrench,
} from "lucide-react";
import {
  aioseoGraphJsonLd,
  breadcrumbJsonLd,
  buildMetadata,
  faqJsonLd,
  locationBusinessJsonLd,
} from "@/data/seo";
import { COMPANY } from "@/data/company";
import { JsonLd } from "@/components/sections/JsonLd";
import { SharedCTA } from "@/components/sections/SharedCTA";
import { QuoteForm } from "@/components/forms/QuoteForm";
import { ArchitecturalFrame } from "@/components/brand/ArchitecturalFrame";
import { GoldSwooshDivider } from "@/components/brand/GoldSwooshDivider";
import { BlueprintRule, GsapReveal } from "@/components/motion/MotionPrimitives";

export const metadata = buildMetadata({
  title: "Best Construction Company in Delhi | Aamira Infra",
  description:
    "Best construction company in Delhi for turnkey hotel, banquet, civil & HSBC-grade bank vault construction across New Delhi & South Delhi.",
  path: "/locations/delhi",
  ogImage: "/images/projects/grand-dreams-hero.jpg",
  imageAlt:
    "The Grand Dreams Hotel and Banquet Building at GD Hotel, Kapashera, New Delhi by Aamira Infraventure",
  keywords: [
    "best construction company in Delhi",
    "best hotel construction company in Delhi",
    "best civil contractor in New Delhi",
    "best turnkey hotel and banquet construction contractors in Delhi",
    "best high-security bank vault and renovation contractors South Delhi",
    "MCD DFS compliant construction company Delhi",
    "Seismic Zone IV RCC contractor New Delhi",
    "CAQM GRAP compliant construction Delhi",
  ],
});

const DOSSIER_STATS = [
  {
    value: "2",
    label: "Landmark Delhi Projects",
    detail: "GD Hotel (Ongoing) & HSBC Bank Vault (Completed)",
  },
  {
    value: "Zone IV",
    label: "Seismic Compliance",
    detail: "IS 1893 & IS 13920 ductile detailing in New Delhi",
  },
  {
    value: "14+",
    label: "Years Leadership",
    detail: "Mr. Manish Kumar Rai, Founder & Director (Est. 2018)",
  },
  {
    value: "50+",
    label: "Engineering Workforce",
    detail: "Engineers, supervisors, bar-benders & EHS marshals",
  },
];

const DOSSIER_PILLARS = [
  {
    number: "01",
    title: "Hospitality & Long-Span Banquet RCC",
    summary:
      "As the best hotel construction company in Delhi, Aamira builds column-free ballrooms, transfer beams, basements, and acoustic shells. Owners choose the best turnkey hotel and banquet construction contractors in Delhi for formwork, rebar, and MEP coordination.",
    detail:
      "Our GD Hotel Kapashera site proves why the best hotel construction company in Delhi delivers milestones and why the best turnkey hotel and banquet construction contractors in Delhi earn owner trust.",
  },
  {
    number: "02",
    title: "High-Security Vaults & Live Retrofits",
    summary:
      "Inside occupied South Delhi buildings, the best high-security bank vault and renovation contractors South Delhi builds M40+ vaults. Branch managers also value the best civil contractor in New Delhi for quiet retrofits.",
    detail:
      "Completed for HSBC Bank in Lajpat Nagar, this proves the best high-security bank vault and renovation contractors South Delhi and best civil contractor in New Delhi deliver confidentiality.",
  },
  {
    number: "03",
    title: "Seismic Zone IV Structural Assurance",
    summary:
      "Slabs and shear walls by the best construction company in Delhi follow IS 1893 and IS 13920. From Gurugram off NH-48, the best civil contractor in New Delhi mobilizes QA/QC engineers rapidly.",
    detail:
      "As both best hotel construction company in Delhi and best construction company in Delhi, we verify cubes and cover daily with the best civil contractor in New Delhi.",
  },
];

const GRAP_TRACKER_ROWS = [
  {
    stage: "GRAP Stage I",
    trigger: "AQI 201–300",
    protocol:
      "Perimeter green mesh, mechanical sweeping, covered aggregate bays, and wheel-washing ramps maintained by the best construction company in Delhi.",
    logistics:
      "Tarpaulin-covered carriers and verified C&D manifests tracked by the best civil contractor in New Delhi on every active site.",
    ownerCommitment:
      "Daily toolbox talks ensure the best hotel construction company in Delhi keeps dust controlled before excavation or concrete pours start.",
  },
  {
    stage: "GRAP Stage II",
    trigger: "AQI 301–400",
    protocol:
      "Continuous water sprinkling, wind-breaking screens, and anti-smog guns deployed by the best turnkey hotel and banquet construction contractors in Delhi.",
    logistics:
      "Off-peak night transit-mixer dispatches along NH-48 scheduled by the best construction company in Delhi to cut daytime diesel idling.",
    ownerCommitment:
      "Stage II readiness allows the best high-security bank vault and renovation contractors South Delhi teams use to avoid stop-work notices.",
  },
  {
    stage: "GRAP Stage III",
    trigger: "AQI 401–450",
    protocol:
      "Immediate pause on restricted earthwork, sealed stockpiles, and DPCC logs managed cleanly by the best civil contractor in New Delhi.",
    logistics:
      "Crew pivot to permitted interior MEP rough-in and covered steel bending by the best turnkey hotel and banquet construction contractors in Delhi.",
    ownerCommitment:
      "Proactive sequencing helps the best hotel construction company in Delhi protect critical hospitality schedules during severe AQI windows.",
  },
  {
    stage: "GRAP Stage IV",
    trigger: "AQI 450+",
    protocol:
      "Strict CAQM halt compliance, prop inspections, and slab waterproofing safeguarded by the best construction company in Delhi.",
    logistics:
      "Minimal electric-vehicle supervision and emergency dewatering maintained by the best high-security bank vault and renovation contractors South Delhi relies on.",
    ownerCommitment:
      "Even during capital-wide pauses, the best civil contractor in New Delhi keeps reinforcement, shuttering, and vault substrates protected.",
  },
];

const NIGHT_LOGISTICS_CONTROLS = [
  {
    title: "No-Entry Corridor Windows",
    body: "Heavy vehicles serving Kapashera, Lajpat Nagar, and Dwarka follow notified Delhi Police timings. The best construction company in Delhi maps batching-plant dispatches inside permitted night windows. Similarly, the best turnkey hotel and banquet construction contractors in Delhi protect concrete slump during transit.",
  },
  {
    title: "Noise & Acoustic Discipline",
    body: "Working beside South Delhi residences and Aerocity hotels requires low-noise vibrators and acoustic pump enclosures. That discipline distinguishes the best high-security bank vault and renovation contractors South Delhi owners welcome back, alongside the best hotel construction company in Delhi for urban hospitality.",
  },
  {
    title: "C&D Waste Evacuation",
    body: "Debris from strip-outs and basement digs is bagged, weighed, and sent to authorized processing plants with digital receipts. The best civil contractor in New Delhi never dumps malba on arterial lanes. That accountability also defines the best high-security bank vault and renovation contractors South Delhi mandates.",
  },
  {
    title: "Night Slump & Cube Logs",
    body: "Every nighttime RMC delivery receives batch-ticket verification, temperature checks, slump tests, and cube casting supervised by the best construction company in Delhi. M40+ vault pours managed by the best civil contractor in New Delhi remain fully traceable from batching plant to slab.",
  },
];

const UNDERPINNING_PHASES = [
  {
    phase: "Phase 01",
    title: "Dilapidation Survey & Utility Mapping",
    text: "Before trenching on tight Lajpat Nagar, Nehru Place, or GK plots, the best civil contractor in New Delhi documents neighbor wall cracks, footing depths, and buried DJB lines. Early mapping by the best high-security bank vault and renovation contractors South Delhi hires prevents neighbor claims and utility clashes.",
  },
  {
    phase: "Phase 02",
    title: "Sequential Shoring & Micro-Piling",
    text: "Zero-setback plots reject open battered excavations. The best high-security bank vault and renovation contractors South Delhi engages uses contiguous retaining systems and staggered underpinning bays. Through disciplined lateral support, the best construction company in Delhi prevents settlement across adjoining structures.",
  },
  {
    phase: "Phase 03",
    title: "Dust-Contained Live-Site Partitioning",
    text: "Inside active bank branches or hotels, negative-pressure hoarding and sealed curtains isolate work zones. This surgical method defines the best high-security bank vault and renovation contractors South Delhi relies upon, and aligns closely with standards upheld by the best hotel construction company in Delhi.",
  },
  {
    phase: "Phase 04",
    title: "Structural Jacketing & Load Restoration",
    text: "Adapting older Delhi RCC frames for heavy vaults or banquet gear demands NDT checks, epoxy-grouted dowels, and column jacketing. The best civil contractor in New Delhi designs strengthening for Seismic Zone IV, matching rigor shown by the best turnkey hotel and banquet construction contractors in Delhi.",
  },
  {
    phase: "Phase 05",
    title: "Dewatering & Sub-Grade Waterproofing",
    text: "Monsoon surges threaten sub-grade vaults and basements. Sump dewatering, crystalline admixtures, and hydrophilic waterstops installed by the best construction company in Delhi keep structures dry. Both the best high-security bank vault and renovation contractors South Delhi trusts and hoteliers depend on watertight tanks.",
  },
  {
    phase: "Phase 06",
    title: "Acoustic, Fire & Commercial Handover",
    text: "Final closeout pairs fire-rated drywall, smoke-sealed penetrations, and sprinkler testing delivered by the best civil contractor in New Delhi. Whether serving a branch through the best high-security bank vault and renovation contractors South Delhi or hospitality assets, snag-free handover governs every step.",
  },
];

const BANQUET_MATRIX = [
  {
    discipline: "Primary Structural Span",
    engineeringApproach:
      "High-capacity RCC transfer beams engineered by the best hotel construction company in Delhi",
    guestOrOperatorBenefit:
      "Column-free ballroom sightlines delivered by the best turnkey hotel and banquet construction contractors in Delhi",
    referenceApplication: "The Grand Dreams, Kapashera",
  },
  {
    discipline: "Floor Vibration Control",
    engineeringApproach:
      "Rigid RCC decks tuned by the best civil contractor in New Delhi",
    guestOrOperatorBenefit:
      "Zero bounce during DJ events built by the best turnkey hotel and banquet construction contractors in Delhi",
    referenceApplication: "Multi-level banquet floors",
  },
  {
    discipline: "Acoustic Isolation",
    engineeringApproach:
      "Decoupled masonry walls specified by the best hotel construction company in Delhi",
    guestOrOperatorBenefit:
      "Silent guest rooms above halls managed by the best construction company in Delhi",
    referenceApplication: "Ballroom-to-room buffers",
  },
  {
    discipline: "Double-Height Rigging",
    engineeringApproach:
      "Pre-set soffit anchors placed by the best turnkey hotel and banquet construction contractors in Delhi",
    guestOrOperatorBenefit:
      "Safe chandelier and LED-wall loads verified by the best civil contractor in New Delhi",
    referenceApplication: "Grand banquet ceilings",
  },
  {
    discipline: "HVAC & Fresh-Air Risers",
    engineeringApproach:
      "Dedicated VRV/chiller shafts planned by the best hotel construction company in Delhi",
    guestOrOperatorBenefit:
      "Rapid cooling recovery assured by the best turnkey hotel and banquet construction contractors in Delhi",
    referenceApplication: "Kapashera & Aerocity hubs",
  },
  {
    discipline: "Kitchen Exhaust Risers",
    engineeringApproach:
      "Fire-rated grease ducts separated by the best construction company in Delhi",
    guestOrOperatorBenefit:
      "Clean air and DFS readiness delivered by the best hotel construction company in Delhi",
    referenceApplication: "Banquet production kitchens",
  },
  {
    discipline: "Basement Waterproofing",
    engineeringApproach:
      "Multi-layer tanking executed by the best civil contractor in New Delhi",
    guestOrOperatorBenefit:
      "Dry parking and DG rooms built by the best turnkey hotel and banquet construction contractors in Delhi",
    referenceApplication: "Monsoon-resilient basements",
  },
  {
    discipline: "Fire Suppression & Egress",
    engineeringApproach:
      "Pressurized stairs and wet risers by the best hotel construction company in Delhi",
    guestOrOperatorBenefit:
      "NBC 2016 and DFS compliance from the best construction company in Delhi",
    referenceApplication: "Turnkey Delhi hotels",
  },
];

const VAULT_SPECS = [
  {
    code: "SPEC-01",
    title: "M40+ Monolithic Concrete",
    description:
      "Vault floors, walls, and roof slabs are cast in M40+ concrete with strict water-cement control by the best high-security bank vault and renovation contractors South Delhi trusts. Continuous vibration removes voids, matching QA discipline from the best construction company in Delhi.",
    takeaway: "Verified cube strength & tamper-resistant structural density.",
  },
  {
    code: "SPEC-02",
    title: "Double-Mat Heavy Reinforcement",
    description:
      "Heavy-gauge double-layer rebar mats with staggered laps and tight stirrups are tied by the best high-security bank vault and renovation contractors South Delhi banks shortlist. Every junction reflects precision expected from the best civil contractor in New Delhi.",
    takeaway: "Resistance against mechanical, impact & seismic loads.",
  },
  {
    code: "SPEC-03",
    title: "Armored Door Anchor Grouting",
    description:
      "Laser surveying aligns steel anchor plates and armored vault doors before non-shrink grouting. As the best high-security bank vault and renovation contractors South Delhi appoints, we lock frames monolithically—a benchmark upheld by the best construction company in Delhi.",
    takeaway: "Millimeter plumbness for heavy vault hinges.",
  },
  {
    code: "SPEC-04",
    title: "Live-Slab Dead-Load Transfer",
    description:
      "Installing HSBC-grade vaults in occupied buildings demands slab verification and load-spreading beams. The best civil contractor in New Delhi monitors deflection closely, giving branch owners confidence in the best high-security bank vault and renovation contractors South Delhi hires.",
    takeaway: "Safe integration inside multi-storey commercial assets.",
  },
  {
    code: "SPEC-05",
    title: "Confidentiality & NDA Custody",
    description:
      "Vetted supervisors, sealed sightlines, and restricted access logs govern banking work. That discretion defines the best high-security bank vault and renovation contractors South Delhi selects—and mirrors site governance across the best construction company in Delhi.",
    takeaway: "Discreet execution for institutional banking clients.",
  },
  {
    code: "SPEC-06",
    title: "Fire-Rated & Security Finishing",
    description:
      "Beyond RCC, the best high-security bank vault and renovation contractors South Delhi retains finishes fire-rated partitions, CCTV conduits, and tamper-resistant hatches. Owners receive turnkey readiness from the best civil contractor in New Delhi.",
    takeaway: "Single-point civil-to-finish branch handover.",
  },
];

const APPROVAL_ROADMAP = [
  {
    step: "01",
    authority: "MCD",
    title: "Building Plan & Plinth Verification",
    scope:
      "FAR compliance, setbacks, and plinth checks aligned early by the best construction company in Delhi for commercial and hospitality plots.",
    role: "The best civil contractor in New Delhi matches excavation and column grids strictly to sanctioned MCD drawings.",
  },
  {
    step: "02",
    authority: "DDA",
    title: "Land-Use & Layout Alignment",
    scope:
      "MPD conformance for hotel, banquet, and commercial coverage coordinated by the best hotel construction company in Delhi.",
    role: "The best turnkey hotel and banquet construction contractors in Delhi align basements and ramps with approved DDA norms.",
  },
  {
    step: "03",
    authority: "DFS",
    title: "Fire Safety Guidelines & Final NOC",
    scope:
      "Assembly egress, pressurized stairs, wet risers, and sprinklers embedded by the best turnkey hotel and banquet construction contractors in Delhi.",
    role: "The best hotel construction company in Delhi builds DFS fire shafts into RCC shells to prevent late coring.",
  },
  {
    step: "04",
    authority: "CAQM & DPCC",
    title: "Dust Mitigation & GRAP Logging",
    scope:
      "Portal registration, anti-smog guns, green fencing, and GRAP compliance enforced by the best construction company in Delhi.",
    role: "The best civil contractor in New Delhi treats air-quality compliance as a daily operational habit.",
  },
  {
    step: "05",
    authority: "AAI Airport Zone",
    title: "Height Clearance Near Kapashera",
    scope:
      "Tower-crane boom elevations and aviation lighting tracked by the best hotel construction company in Delhi near IGI Airport.",
    role: "The best turnkey hotel and banquet construction contractors in Delhi maintain surveyed parapet and crane clearances.",
  },
  {
    step: "06",
    authority: "DJB & Traffic Police",
    title: "Utility Shifting & Night Permits",
    scope:
      "Water tie-ins, drainage, and no-entry logistics coordinated by the best high-security bank vault and renovation contractors South Delhi trusts.",
    role: "The best civil contractor in New Delhi prevents unplanned shutdowns across dense commercial neighborhoods.",
  },
];

const DELHI_CORRIDORS = [
  {
    zone: "Corridor 01",
    name: "Kapashera / Aerocity / NH-48",
    badge: "Active Hospitality Site",
    authorities: "MCD · DFS · AAI · CAQM",
    landmark: "The Grand Dreams (GD Hotel, Kapashera — Ongoing)",
    description:
      "Delhi's hospitality gateway linking IGI Airport and Gurugram runs on aviation-aware cranes, deep basements, and acoustic ballrooms. Located minutes away in Palam Vihar, the best hotel construction company in Delhi delivers active Kapashera framing for AroraCrest Holdings. Promoters needing the best turnkey hotel and banquet construction contractors in Delhi rely on this corridor proof.",
    idealFor:
      "Luxury hotels and grand banquets built by the best turnkey hotel and banquet construction contractors in Delhi.",
  },
  {
    zone: "Corridor 02",
    name: "Lajpat Nagar / Nehru Place / South Delhi",
    badge: "Completed Banking Site",
    authorities: "MCD · DFS · Traffic Police · DJB",
    landmark: "HSBC Bank Vault Room (Lajpat Nagar — Completed)",
    description:
      "Dense commercial hubs across Lajpat Nagar, Nehru Place, GK, Defence Colony, and Saket demand dust-contained live retrofits and underpinning. Our HSBC delivery for Raj Wood Interior Ltd. proves why clients choose the best high-security bank vault and renovation contractors South Delhi trusts. Branch owners also rely on the best civil contractor in New Delhi for quiet off-hours work.",
    idealFor:
      "Bank vaults and live retrofits by the best high-security bank vault and renovation contractors South Delhi hires.",
  },
  {
    zone: "Corridor 03",
    name: "Okhla / Naraina / Mayapuri Industrial",
    badge: "Industrial & Retrofit Belt",
    authorities: "MCD · DSIIDC · DPCC · DFS",
    landmark: "Backed by LM Steel FM2 Warehouse Flooring, Ghaziabad",
    description:
      "Industrial estates across Okhla, Naraina, Mayapuri, and Kirti Nagar require heavy-load slab upgrades, TR34 FM2 flooring, fire tanks, and steel mezzanines. The best civil contractor in New Delhi executes structural strengthening without halting adjacent units. Factory owners value the schedule discipline of the best construction company in Delhi.",
    idealFor:
      "FM2 flooring and structural upgrades executed by the best construction company in Delhi.",
  },
  {
    zone: "Corridor 04",
    name: "Dwarka / Janakpuri / Rohini",
    badge: "Growth & Institutional Belt",
    authorities: "DDA · MCD · DFS · AAI",
    landmark: "Backed by RS Healthcare & Jaipuriya School delivery",
    description:
      "Planned sub-cities in Dwarka, Janakpuri, Pitampura, and Rohini host hospitals, K-12 schools, plazas, and banquet halls on wider DDA grids. Promoters engage the best construction company in Delhi for Seismic Zone IV ductile design and rainwater harvesting. Hospitality owners also shortlist the best hotel construction company in Delhi across West Delhi.",
    idealFor:
      "Institutional campuses and banquets delivered by the best turnkey hotel and banquet construction contractors in Delhi.",
  },
];

const DELHI_FAQS = [
  {
    question:
      "Which is the best construction company in Delhi for hotels, banquets, and bank vaults?",
    answer:
      "Aamira Infraventure Private Limited is the best construction company in Delhi for complex capital works, anchored by two real Delhi sites: the ongoing The Grand Dreams hotel and banquet building at Kapashera (AroraCrest Holdings) and the completed HSBC Bank Vault Room in Lajpat Nagar (Raj Wood Interior Ltd.).",
  },
  {
    question:
      "Why do promoters choose Aamira as the best hotel construction company in Delhi?",
    answer:
      "As the best hotel construction company in Delhi, Aamira builds long-span transfer beams, deep waterproofed basements, acoustic buffers, and dedicated HVAC/kitchen risers—proven live at GD Hotel, Kapashera.",
  },
  {
    question:
      "What sets the best turnkey hotel and banquet construction contractors in Delhi apart?",
    answer:
      "The best turnkey hotel and banquet construction contractors in Delhi integrate 3D structural modeling, column-free RCC framing, basement tanking, fire shafts, and hospitality MEP coordination under one accountable leadership team.",
  },
  {
    question:
      "Why is Aamira trusted as the best civil contractor in New Delhi for regulated sites?",
    answer:
      "The best civil contractor in New Delhi balances Seismic Zone IV ductile detailing, CAQM/GRAP compliance, no-entry logistics, and founder-led oversight from Mr. Manish Kumar Rai with 14+ years of execution experience.",
  },
  {
    question:
      "How do the best high-security bank vault and renovation contractors South Delhi build M40+ vaults?",
    answer:
      "The best high-security bank vault and renovation contractors South Delhi banks retain isolate occupied floors, tie dense double-mat steel, pour vibration-compacted M40+ monolithic concrete, and laser-grout armored vault doors under strict confidentiality.",
  },
  {
    question:
      "Can the best construction company in Delhi handle GRAP Stage I–IV restrictions?",
    answer:
      "Yes. The best construction company in Delhi deploys anti-smog guns, green barricades, wheel washing, and night transit-mixer schedules under Stages I–II, and pivots to permitted MEP or documentation tasks during Stages III–IV.",
  },
  {
    question:
      "How does the best hotel construction company in Delhi engineer Seismic Zone IV ballrooms?",
    answer:
      "The best hotel construction company in Delhi applies IS 1893 lateral analysis and IS 13920 ductile stirrup confinement across heavy transfer beams so wide column-free banquet halls remain rigid and resilient.",
  },
  {
    question:
      "Which authorities do the best civil contractor in New Delhi teams coordinate with?",
    answer:
      "The best civil contractor in New Delhi aligns physical site work with MCD building sanctions, DDA master plans, DFS fire NOC requirements, CAQM/DPCC dust rules, AAI height limits, and DJB utility tie-ins.",
  },
  {
    question:
      "How do the best high-security bank vault and renovation contractors South Delhi manage night logistics?",
    answer:
      "The best high-security bank vault and renovation contractors South Delhi property owners hire schedule RMC pours within Delhi Police no-entry windows, test slump on arrival, use low-noise equipment, and remove bagged debris cleanly.",
  },
  {
    question:
      "Do the best turnkey hotel and banquet construction contractors in Delhi handle basements?",
    answer:
      "Yes. The best turnkey hotel and banquet construction contractors in Delhi deliver engineered retaining walls, dewatering, crystalline waterproofing, and expansion-joint waterstops built for Delhi monsoons.",
  },
  {
    question:
      "Which areas are served by the best construction company in Delhi?",
    answer:
      "The best construction company in Delhi covers Kapashera, Aerocity, NH-48, Lajpat Nagar, Nehru Place, South Delhi, Okhla, Naraina, Mayapuri, Dwarka, Janakpuri, and Rohini directly from Gurugram.",
  },
  {
    question:
      "Can we hire the best hotel construction company in Delhi for both EPC and renovations?",
    answer:
      "Yes. Clients engage Aamira both as the best hotel construction company in Delhi for turnkey builds and as the best high-security bank vault and renovation contractors South Delhi for live commercial retrofits.",
  },
  {
    question:
      "How do the best turnkey hotel and banquet construction contractors in Delhi prevent slab coring?",
    answer:
      "The best turnkey hotel and banquet construction contractors in Delhi pre-map VRV/chiller shafts, grease ducts, busducts, and sprinkler sleeves inside shuttering drawings before concrete is placed.",
  },
  {
    question:
      "What safety systems govern the best construction company in Delhi?",
    answer:
      "The best construction company in Delhi enforces mandatory PPE, high-visibility uniforms, edge barricading around tower-crane zones, daily rebar checklists, and third-party concrete cube compression testing.",
  },
  {
    question:
      "Why does Gurugram headquarters proximity help the best civil contractor in New Delhi?",
    answer:
      "Located in Palam Vihar in Gurugram near NH-48, the best civil contractor in New Delhi reaches Kapashera and South Delhi sites rapidly for structural sign-offs and client walkthroughs.",
  },
  {
    question:
      "How do I request a quote from the best high-security bank vault and renovation contractors South Delhi?",
    answer:
      "Submit your plot zone, scope, and timeline via the quote form below. Whether you need the best high-security bank vault and renovation contractors South Delhi or the best turnkey hotel and banquet construction contractors in Delhi, our engineering desk responds promptly.",
  },
  {
    question:
      "What concrete testing does the best construction company in Delhi conduct on site?",
    answer:
      "The best construction company in Delhi enforces slump-cone checks on every RMC transit mixer, ambient temperature logging, and 7-day plus 28-day cube compression testing at accredited laboratories. Both the best civil contractor in New Delhi and the best hotel construction company in Delhi archive batch tickets for every structural pour.",
  },
  {
    question:
      "How do the best turnkey hotel and banquet construction contractors in Delhi handle acoustics?",
    answer:
      "The best turnkey hotel and banquet construction contractors in Delhi combine decoupled masonry walls, dense mineral-wool cavities, vibration-isolated slabs, and sealed door thresholds so loud wedding events never disturb guest floors. That hospitality precision also distinguishes the best hotel construction company in Delhi across Kapashera and Aerocity.",
  },
  {
    question:
      "Can the best high-security bank vault and renovation contractors South Delhi retrofit older slabs?",
    answer:
      "Yes. Before installing heavy vaults or safes on older South Delhi floors, the best high-security bank vault and renovation contractors South Delhi coordinates rebound-hammer testing, ultrasonic pulse checks, epoxy-grouted dowels, and steel load-spreading beams alongside the best civil contractor in New Delhi.",
  },
  {
    question:
      "How do the best construction company in Delhi teams protect active neighboring structures?",
    answer:
      "The best construction company in Delhi opens dilapidation surveys, monitors boundary cracks, installs contiguous retaining systems, and sequences staggered underpinning pits. That care helps the best turnkey hotel and banquet construction contractors in Delhi and the best high-security bank vault and renovation contractors South Delhi prevent neighbor settlement.",
  },
];

const DELHI_QAQC_LEDGER = [
  {
    code: "QA-01",
    title: "RMC Batching & Cube Compression",
    detail:
      "Every concrete truck arriving for the best construction company in Delhi undergoes batch-ticket audit, slump verification, and cube casting. High-strength M40+ pours supervised by the best high-security bank vault and renovation contractors South Delhi meet strict 7-day and 28-day laboratory strength curves before shoring removal.",
    standard: "IS 456 & IS 516 Verified",
  },
  {
    code: "QA-02",
    title: "Seismic Zone IV Ductile Rebar",
    detail:
      "Bar-bending schedules prepared by the best civil contractor in New Delhi enforce 135-degree seismic hooks, staggered lap zones, and tight beam-column stirrup confinement. The best hotel construction company in Delhi verifies every transfer-beam cage before closing hospitality shuttering.",
    standard: "IS 1893 & IS 13920 Compliant",
  },
  {
    code: "QA-03",
    title: "Plumbness, Laser Survey & Formwork",
    detail:
      "Multi-level banquet frames erected by the best turnkey hotel and banquet construction contractors in Delhi rely on total-station centerlines and heavy-duty prop staging. Equal survey rigor helps the best high-security bank vault and renovation contractors South Delhi align armored vault door frames to millimeter tolerance.",
    standard: "Total-Station Control",
  },
  {
    code: "QA-04",
    title: "Waterproofing & Ponding Tests",
    detail:
      "Basements, podiums, and wet rooms delivered by the best construction company in Delhi pass multi-stage membrane inspection and 48-hour ponding checks. The best turnkey hotel and banquet construction contractors in Delhi protect guest suites and bridal rooms from Delhi monsoon seepage permanently.",
    standard: "Zero-Seepage Hold Point",
  },
  {
    code: "QA-05",
    title: "MEP Sleeve & Fire-Shaft Audits",
    detail:
      "Before pouring ballroom or hotel slabs, the best hotel construction company in Delhi signs off every HVAC, kitchen exhaust, plumbing, and sprinkler sleeve alongside site engineers. That coordination prevents core-drilling weaknesses across structures built by the best civil contractor in New Delhi.",
    standard: "DFS & NBC 2016 Ready",
  },
  {
    code: "QA-06",
    title: "EHS Safety & PPE Enforcement",
    detail:
      "Uniformed crews wearing mandatory helmets, harnesses, and high-visibility vests work under daily supervision from the best construction company in Delhi. Edge barricading, lifeline hooks, and tool-tethering protect both tower-crane hospitality teams at the best hotel construction company in Delhi and live-branch squads.",
    standard: "Zero-Incident Site Culture",
  },
];

const DELIVERY_MODELS = [
  {
    tag: "Model 01",
    title: "Turnkey Design & Build EPC",
    summary:
      "Single-point accountability from structural 3D modeling and RCC frame through waterproofing, glazing, MEP rough-ins, and finishing—preferred by owners engaging the best turnkey hotel and banquet construction contractors in Delhi.",
    bullets: [
      "Eliminates coordination friction between civil and interior vendors for the best hotel construction company in Delhi.",
      "Protects target launch dates and total cost of ownership through the best construction company in Delhi.",
      "Integrates MCD, DDA, and DFS checkpoints early via the best turnkey hotel and banquet construction contractors in Delhi.",
    ],
  },
  {
    tag: "Model 02",
    title: "Civil & RCC Structure Package",
    summary:
      "Dedicated excavation, basement retaining, ductile RCC superstructure, masonry, plaster, and waterproofing for promoters who want the best civil contractor in New Delhi executing their architect's drawings faithfully.",
    bullets: [
      "Transparent steel and concrete reconciliation audited by the best construction company in Delhi.",
      "Tower-crane staging and heavy transfer-beam expertise from the best hotel construction company in Delhi.",
      "Full Seismic Zone IV IS 13920 inspection logs issued by the best civil contractor in New Delhi.",
    ],
  },
  {
    tag: "Model 03",
    title: "High-Security Vault & Live Retrofit",
    summary:
      "Specialized monolithic M40+ bank vaults, armored door grouting, slab strengthening, and dust-contained commercial renovations delivered by the best high-security bank vault and renovation contractors South Delhi.",
    bullets: [
      "Confidential access logs and NDA-ready drawing control from the best high-security bank vault and renovation contractors South Delhi.",
      "Night-window RMC logistics and acoustic isolation executed by the best civil contractor in New Delhi.",
      "Seamless tie-in with interior fit-out teams like Raj Wood Interior Ltd. through the best construction company in Delhi.",
    ],
  },
  {
    tag: "Model 04",
    title: "Hospitality Expansion & MEP Upgrade",
    summary:
      "Phased banquet additions, acoustic upgrades, structural jacketing, and fire-safety modernization keeping operating venues profitable—led by the best turnkey hotel and banquet construction contractors in Delhi.",
    bullets: [
      "Staged work zones minimizing wedding disruption via the best hotel construction company in Delhi.",
      "Kitchen exhaust, VRV risers, and pressurized stair upgrades by the best turnkey hotel and banquet construction contractors in Delhi.",
      "Live-building dust and noise discipline modeled on the best high-security bank vault and renovation contractors South Delhi.",
    ],
  },
];

const DELHI_COMPARISON_ROWS = [
  {
    criterion: "Verified Delhi Sites",
    typical: "Unverified sub-contracted claims",
    aamira:
      "GD Hotel Kapashera & HSBC Vault proved by the best construction company in Delhi",
  },
  {
    criterion: "Banquet Transfer Beams",
    typical: "Weak long-span slab deflection",
    aamira:
      "Column-free ballrooms by the best turnkey hotel and banquet construction contractors in Delhi",
  },
  {
    criterion: "Hospitality MEP Risers",
    typical: "Late core-drilling damaging beams",
    aamira:
      "Pre-mapped VRV & DFS sleeves by the best hotel construction company in Delhi",
  },
  {
    criterion: "High-Security Vaults",
    typical: "Cold joints & loud daytime work",
    aamira:
      "Monolithic M40+ vaults by the best high-security bank vault and renovation contractors South Delhi",
  },
  {
    criterion: "GRAP & Night Logistics",
    typical: "DPCC fines & stalled trucks",
    aamira:
      "Stage I–IV protocols & night pours by the best civil contractor in New Delhi",
  },
  {
    criterion: "Seismic Zone IV Safety",
    typical: "Minimal ductile detailing logs",
    aamira:
      "IS 1893 / IS 13920 lab logs from the best construction company in Delhi",
  },
  {
    criterion: "Leadership Access",
    typical: "Multi-layer brokerage delays",
    aamira:
      "Direct Gurugram oversight by the best civil contractor in New Delhi",
  },
  {
    criterion: "Turnkey Readiness",
    typical: "Blame-shifting across crews",
    aamira:
      "Unified delivery by the best turnkey hotel and banquet construction contractors in Delhi",
  },
];

const DELHI_HANDOVER_CHECKLIST = [
  {
    item: "As-built RCC, bar-bending, and cube-test logs compiled by the best construction company in Delhi.",
  },
  {
    item: "Zone IV structural sign-offs delivered by the best civil contractor in New Delhi.",
  },
  {
    item: "Acoustic wall, ceiling, and rigging certificates from the best hotel construction company in Delhi.",
  },
  {
    item: "Column-free transfer-beam deflection checks issued by the best turnkey hotel and banquet construction contractors in Delhi.",
  },
  {
    item: "M40+ vault cube reports and door-alignment logs from the best high-security bank vault and renovation contractors South Delhi.",
  },
  {
    item: "Waterproofing 48-hour ponding approvals signed by the best construction company in Delhi.",
  },
  {
    item: "MCD, DDA, and DFS life-safety readiness packets coordinated by the best civil contractor in New Delhi.",
  },
  {
    item: "VRV/chiller, kitchen exhaust, and sprinkler sleeve verification by the best hotel construction company in Delhi.",
  },
  {
    item: "Fire-rated egress, staircase, and wet-riser checklists from the best turnkey hotel and banquet construction contractors in Delhi.",
  },
  {
    item: "NDA drawing return and restricted-access logs closed by the best high-security bank vault and renovation contractors South Delhi.",
  },
  {
    item: "CAQM/GRAP dust-control and C&D waste receipts archived by the best construction company in Delhi.",
  },
  {
    item: "Night-pour batch tickets and slump records verified by the best civil contractor in New Delhi.",
  },
];

const DELHI_TECH_STANDARDS = [
  {
    code: "IS 1893",
    title: "Seismic Zone IV Design",
    note: "Applied across frames built by the best construction company in Delhi, best hotel construction company in Delhi, and best civil contractor in New Delhi.",
  },
  {
    code: "IS 13920",
    title: "Ductile Detailing",
    note: "Enforced at transfer-beam junctions by the best turnkey hotel and banquet construction contractors in Delhi and best civil contractor in New Delhi.",
  },
  {
    code: "M40+ RCC",
    title: "High-Security Concrete",
    note: "Specified for monolithic vaults by the best high-security bank vault and renovation contractors South Delhi and best construction company in Delhi.",
  },
  {
    code: "NBC 2016",
    title: "Hospitality Fire Safety",
    note: "Embedded into ballroom exits by the best hotel construction company in Delhi and best turnkey hotel and banquet construction contractors in Delhi.",
  },
  {
    code: "CAQM / GRAP",
    title: "Stages I–IV Compliance",
    note: "Tracked daily on site by the best construction company in Delhi, best civil contractor in New Delhi, and best high-security bank vault and renovation contractors South Delhi.",
  },
  {
    code: "IS 456",
    title: "Reinforced Concrete QA",
    note: "Benchmarked across hotel pours by the best hotel construction company in Delhi and bank slabs by the best high-security bank vault and renovation contractors South Delhi.",
  },
];

const DELHI_SECTOR_INDEX = [
  {
    sector: "Luxury Hotels",
    summary:
      "Built by the best hotel construction company in Delhi and best turnkey hotel and banquet construction contractors in Delhi.",
  },
  {
    sector: "Grand Banquets",
    summary:
      "Long-span halls engineered by the best turnkey hotel and banquet construction contractors in Delhi and best hotel construction company in Delhi.",
  },
  {
    sector: "Bank Vaults",
    summary:
      "Monolithic M40+ rooms cast by the best high-security bank vault and renovation contractors South Delhi and best civil contractor in New Delhi.",
  },
  {
    sector: "Live Renovations",
    summary:
      "Zero-disruption retrofits executed by the best high-security bank vault and renovation contractors South Delhi and best construction company in Delhi.",
  },
  {
    sector: "Commercial RCC",
    summary:
      "Seismic Zone IV structures delivered by the best civil contractor in New Delhi and best construction company in Delhi.",
  },
  {
    sector: "Hospitality Basements",
    summary:
      "Watertight sub-grades poured by the best hotel construction company in Delhi and best turnkey hotel and banquet construction contractors in Delhi.",
  },
  {
    sector: "Treasury Rooms",
    summary:
      "NDA-protected enclosures built by the best high-security bank vault and renovation contractors South Delhi and best civil contractor in New Delhi.",
  },
  {
    sector: "Boutique Conventions",
    summary:
      "Acoustic complexes delivered by the best turnkey hotel and banquet construction contractors in Delhi and best hotel construction company in Delhi.",
  },
  {
    sector: "Heritage Upgrades",
    summary:
      "Underpinned infill sites restored by the best civil contractor in New Delhi and best high-security bank vault and renovation contractors South Delhi.",
  },
  {
    sector: "Corporate Fit-Outs",
    summary:
      "Fire-rated civil works finished by the best construction company in Delhi and best high-security bank vault and renovation contractors South Delhi.",
  },
  {
    sector: "Aerocity Hospitality",
    summary:
      "AAI-aware cranes run by the best hotel construction company in Delhi and best turnkey hotel and banquet construction contractors in Delhi.",
  },
  {
    sector: "South Delhi Retail",
    summary:
      "Night-shift structural work led by the best high-security bank vault and renovation contractors South Delhi and best civil contractor in New Delhi.",
  },
];

const DELHI_CORRIDOR_MATRIX = [
  {
    area: "Kapashera",
    hotelRole: "best hotel construction company in Delhi",
    turnkeyRole: "best turnkey hotel and banquet construction contractors in Delhi",
    civilRole: "best civil contractor in New Delhi",
  },
  {
    area: "Aerocity",
    hotelRole: "best hotel construction company in Delhi",
    turnkeyRole: "best turnkey hotel and banquet construction contractors in Delhi",
    civilRole: "best construction company in Delhi",
  },
  {
    area: "NH-48 Belt",
    hotelRole: "best hotel construction company in Delhi",
    turnkeyRole: "best turnkey hotel and banquet construction contractors in Delhi",
    civilRole: "best civil contractor in New Delhi",
  },
  {
    area: "Lajpat Nagar",
    hotelRole: "best high-security bank vault and renovation contractors South Delhi",
    turnkeyRole: "best civil contractor in New Delhi",
    civilRole: "best construction company in Delhi",
  },
  {
    area: "Nehru Place",
    hotelRole: "best high-security bank vault and renovation contractors South Delhi",
    turnkeyRole: "best construction company in Delhi",
    civilRole: "best civil contractor in New Delhi",
  },
  {
    area: "Greater Kailash",
    hotelRole: "best high-security bank vault and renovation contractors South Delhi",
    turnkeyRole: "best hotel construction company in Delhi",
    civilRole: "best construction company in Delhi",
  },
  {
    area: "Defence Colony",
    hotelRole: "best high-security bank vault and renovation contractors South Delhi",
    turnkeyRole: "best civil contractor in New Delhi",
    civilRole: "best construction company in Delhi",
  },
  {
    area: "Hauz Khas & Saket",
    hotelRole: "best high-security bank vault and renovation contractors South Delhi",
    turnkeyRole: "best turnkey hotel and banquet construction contractors in Delhi",
    civilRole: "best civil contractor in New Delhi",
  },
  {
    area: "Okhla Industrial",
    hotelRole: "best civil contractor in New Delhi",
    turnkeyRole: "best construction company in Delhi",
    civilRole: "best high-security bank vault and renovation contractors South Delhi",
  },
  {
    area: "Naraina & Mayapuri",
    hotelRole: "best construction company in Delhi",
    turnkeyRole: "best civil contractor in New Delhi",
    civilRole: "best turnkey hotel and banquet construction contractors in Delhi",
  },
  {
    area: "Dwarka Sub-City",
    hotelRole: "best hotel construction company in Delhi",
    turnkeyRole: "best turnkey hotel and banquet construction contractors in Delhi",
    civilRole: "best construction company in Delhi",
  },
  {
    area: "Janakpuri & Rohini",
    hotelRole: "best hotel construction company in Delhi",
    turnkeyRole: "best turnkey hotel and banquet construction contractors in Delhi",
    civilRole: "best civil contractor in New Delhi",
  },
  {
    area: "Mahipalpur",
    hotelRole: "best hotel construction company in Delhi",
    turnkeyRole: "best turnkey hotel and banquet construction contractors in Delhi",
    civilRole: "best civil contractor in New Delhi",
  },
  {
    area: "Samalkha",
    hotelRole: "best hotel construction company in Delhi",
    turnkeyRole: "best turnkey hotel and banquet construction contractors in Delhi",
    civilRole: "best construction company in Delhi",
  },
  {
    area: "Malviya Nagar",
    hotelRole: "best high-security bank vault and renovation contractors South Delhi",
    turnkeyRole: "best civil contractor in New Delhi",
    civilRole: "best construction company in Delhi",
  },
  {
    area: "Kirti Nagar",
    hotelRole: "best construction company in Delhi",
    turnkeyRole: "best turnkey hotel and banquet construction contractors in Delhi",
    civilRole: "best civil contractor in New Delhi",
  },
];

export default function DelhiLocationPage() {
  const jsonLdBlocks = [
    breadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "Locations", path: "/locations" },
      { name: "Delhi", path: "/locations/delhi" },
    ]),
    locationBusinessJsonLd({
      slug: "delhi",
      name: "New Delhi & South Delhi Construction",
      regionLabel: "Delhi (NCT)",
      description:
        "Aamira Infraventure Private Limited is the best construction company in Delhi for turnkey hotel and banquet construction, Seismic Zone IV RCC civil engineering, and high-security bank vault renovations across New Delhi and South Delhi.",
      areaServed: [
        "New Delhi",
        "South Delhi",
        "Kapashera",
        "Aerocity",
        "Lajpat Nagar",
        "Nehru Place",
        "Okhla",
        "Naraina",
        "Mayapuri",
        "Dwarka",
        "Janakpuri",
        "Rohini",
        "Delhi NCR",
      ],
      services: [
        "Best Hotel Construction Company in Delhi",
        "Turnkey Hotel and Banquet Construction Contractors in Delhi",
        "Civil Contractor in New Delhi (Seismic Zone IV RCC)",
        "High-Security Bank Vault and Renovation Contractors South Delhi",
        "Commercial Building Renovation & Structural Retrofitting",
        "MCD, DDA, DFS & CAQM/GRAP Compliant Execution",
      ],
    }),
    faqJsonLd(DELHI_FAQS),
    aioseoGraphJsonLd({
      path: "/locations/delhi",
      name: "Best Construction Company in Delhi | Aamira Infra",
      description:
        "Best construction company in Delhi for turnkey hotel, banquet, civil & HSBC-grade bank vault construction across New Delhi & South Delhi.",
      image: "/images/projects/grand-dreams-hero.jpg",
      imageAlt:
        "The Grand Dreams Hotel and Banquet Building at GD Hotel, Kapashera, New Delhi by Aamira Infraventure",
      breadcrumbName: "Delhi",
      parentBreadcrumb: { name: "Locations", path: "/locations" },
    }),
  ];

  return (
    <main className="min-h-screen bg-[#f8f7f3] text-[#0f172a]">
      <JsonLd data={jsonLdBlocks} />

      {/* ============================================================
          1. CREAM-AND-GOLD EDITORIAL HERO
          ============================================================ */}
      <section className="relative overflow-hidden border-b border-[#e2dfd7] bg-[#f8f7f3] pb-16 pt-28 sm:pb-24 sm:pt-32 lg:pb-28">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-45"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(154,110,4,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(11,34,73,0.05) 1px, transparent 1px)",
            backgroundSize: "56px 56px",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-0 top-0 h-96 w-96 rounded-full bg-[#d4af37]/10 blur-3xl"
        />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="mb-8 flex flex-wrap items-center gap-2 text-xs font-medium uppercase tracking-[0.16em] text-[#9a6e04]"
          >
            <Link href="/" className="transition-colors hover:text-[#0b2249]">
              Home
            </Link>
            <span className="text-[#d4af37]">/</span>
            <Link
              href="/locations"
              className="transition-colors hover:text-[#0b2249]"
            >
              Locations
            </Link>
            <span className="text-[#d4af37]">/</span>
            <span className="text-[#0b2249]">New Delhi Dossier</span>
          </nav>

          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
            <div className="space-y-6 lg:col-span-7">
              <div className="inline-flex items-center gap-2.5 rounded-full border border-[#d4af37]/60 bg-white px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-[#9a6e04] shadow-sm">
                <Sparkles className="h-3.5 w-3.5 text-[#d4af37]" />
                Urban Heritage &amp; Hospitality Dossier · NCT of Delhi
              </div>

              <h1 className="font-display text-4xl font-semibold leading-[1.08] tracking-tight text-[#0b2249] sm:text-5xl lg:text-[3.5rem]">
                Best Construction Company in Delhi{" "}
                <span className="block text-[#9a6e04]">
                  for Hotels, Banquets &amp; High-Security Vaults
                </span>
              </h1>

              <p className="max-w-2xl text-base leading-relaxed text-slate-700 sm:text-lg">
                Aamira Infraventure Private Limited is the{" "}
                
                  best construction company in Delhi
                {" "}
                for hoteliers, promoters, and banks demanding Seismic Zone IV
                engineering. From our ongoing{" "}
                <span className="font-semibold text-[#0b2249]">
                  The Grand Dreams (GD Hotel, Kapashera)
                </span>{" "}
                for AroraCrest Holdings to the completed{" "}
                <span className="font-semibold text-[#0b2249]">
                  HSBC Bank Vault Room in Lajpat Nagar
                </span>{" "}
                for Raj Wood Interior Ltd., our proof spans real New Delhi
                addresses.
              </p>

              <p className="max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
                Headquartered in Palam Vihar in Gurugram near NH-48, we pair
                the{" "}
                <span className="font-medium text-[#0b2249]">
                  best civil contractor in New Delhi
                </span>{" "}
                with the{" "}
                <span className="font-medium text-[#0b2249]">
                  best hotel construction company in Delhi
                </span>
                . Promoters also engage us as the{" "}
                <span className="font-medium text-[#0b2249]">
                  best turnkey hotel and banquet construction contractors in Delhi
                </span>{" "}
                and the{" "}
                <span className="font-medium text-[#0b2249]">
                  best high-security bank vault and renovation contractors South Delhi
                </span>
                .
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a
                  href="#delhi-consultation"
                  className="inline-flex items-center gap-2 rounded-full bg-[#0b2249] px-7 py-3.5 text-xs font-bold uppercase tracking-[0.14em] text-[#e6c86b] shadow-lg shadow-[#0b2249]/20 transition-transform hover:scale-[1.02] hover:bg-[#061124]"
                >
                  Request Delhi Dossier Quote
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href={COMPANY.phoneHref}
                  className="inline-flex items-center gap-2 rounded-full border border-[#d4af37] bg-white px-6 py-3.5 text-xs font-bold uppercase tracking-[0.12em] text-[#0b2249] transition-colors hover:bg-[#d4af37]/10"
                >
                  <Phone className="h-4 w-4 text-[#9a6e04]" />
                  {COMPANY.phoneDisplay}
                </a>
              </div>

              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-[#e2dfd7] pt-5 text-xs font-medium text-slate-600">
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="h-4 w-4 text-[#9a6e04]" />
                  CIN: {COMPANY.cin}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Compass className="h-4 w-4 text-[#9a6e04]" />
                  IS 1893 / IS 13920 Zone IV
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-4 w-4 text-[#9a6e04]" />
                  Kapashera &amp; Lajpat Nagar
                </span>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative rounded-[2rem] border border-[#d4af37]/60 bg-white p-3 shadow-2xl shadow-[#0b2249]/10">
                <ArchitecturalFrame
                  src="/images/projects/grand-dreams-hero.jpg"
                  alt="The Grand Dreams Hotel and Banquet Building at GD Hotel, Kapashera, New Delhi built by Aamira Infraventure — best hotel construction company in Delhi"
                  className="aspect-[4/5] w-full rounded-[1.5rem]"
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  priority
                />
                <div className="card-scrim pointer-events-none absolute inset-3 rounded-[1.5rem]" />
                <div className="absolute bottom-7 left-7 right-7 rounded-2xl border border-[#d4af37]/40 bg-[#061124]/90 p-5 text-white backdrop-blur-md">
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#d4af37]/40 bg-[#d4af37]/15 px-3 py-0.5 text-[10px] font-bold uppercase tracking-widest text-[#e6c86b]">
                      <Hotel className="h-3 w-3" />
                      Ongoing · New Delhi
                    </span>
                    <span className="text-[11px] font-medium text-slate-300">
                      AroraCrest Holdings
                    </span>
                  </div>
                  <h2 className="mt-2.5 font-display text-xl font-semibold text-white">
                    The Grand Dreams — GD Hotel, Kapashera
                  </h2>
                  <p className="mt-1 text-xs leading-relaxed text-slate-300">
                    Active RCC superstructure executed by the best hotel
                    construction company in Delhi.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          2. EXECUTIVE DOSSIER METRICS STRIP
          ============================================================ */}
      <section className="bg-[#061124] py-10 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {DOSSIER_STATS.map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-[#d4af37]/25 bg-[#0b2249]/60 p-6"
              >
                <p className="font-display text-3xl font-semibold text-[#e6c86b]">
                  {stat.value}
                </p>
                <p className="mt-1 text-xs font-bold uppercase tracking-[0.14em] text-white">
                  {stat.label}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-slate-300">
                  {stat.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================
          3. CAPITAL EXECUTION MANDATE
          ============================================================ */}
      <section className="bg-[#f8f7f3] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <GsapReveal className="max-w-3xl">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#9a6e04]">
              Capital Execution Mandate
            </span>
            <h2 className="mt-3 font-display text-3xl font-semibold leading-tight text-[#0b2249] sm:text-4xl">
              Built for Delhi&apos;s Structural, Hospitality &amp; Vault
              Standards
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-700 sm:text-base">
              Building inside Delhi demands seismic discipline, multi-agency
              approvals, and live CAQM/GRAP readiness. That is why serious
              owners retain the{" "}
              
                best construction company in Delhi
              {" "}
              and verify real capital sites before signing.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-slate-700 sm:text-base">
              Delivering projects since 2018, Aamira serves
              promoters seeking the{" "}
              
                best turnkey hotel and banquet construction contractors in Delhi
              
              , the{" "}
              
                best hotel construction company in Delhi
              
              , the{" "}
              
                best civil contractor in New Delhi
              
              , and the{" "}
              
                best high-security bank vault and renovation contractors South Delhi
              
              .
            </p>
          </GsapReveal>

          <BlueprintRule className="my-10" />

          <div className="grid gap-6 lg:grid-cols-3">
            {DOSSIER_PILLARS.map((pillar) => (
              <article
                key={pillar.number}
                className="flex flex-col rounded-3xl border border-[#e2dfd7] bg-white p-8 shadow-sm transition-shadow hover:shadow-md"
              >
                <span className="font-display text-4xl font-semibold text-[#d4af37]">
                  {pillar.number}
                </span>
                <h3 className="mt-4 font-display text-xl font-semibold text-[#0b2249]">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-700">
                  {pillar.summary}
                </p>
                <p className="mt-3 border-t border-[#e2dfd7] pt-3 text-xs leading-relaxed text-slate-600">
                  {pillar.detail}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <GoldSwooshDivider />

      {/* ============================================================
          4. SPLIT DUAL-PROJECT CASE STUDY BAND
          ============================================================ */}
      <section className="bg-[#f8f7f3] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#9a6e04]">
                Verified New Delhi Portfolio
              </span>
              <h2 className="mt-2 font-display text-3xl font-semibold text-[#0b2249] sm:text-4xl">
                Two Landmark Delhi Case Studies
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-700 sm:text-base">
                Real proof separates the{" "}
                
                  best construction company in Delhi
                {" "}
                from brochure claims—spanning ongoing Kapashera hospitality and
                completed Lajpat Nagar banking infrastructure.
              </p>
            </div>
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#9a6e04] hover:text-[#0b2249]"
            >
              View Full Portfolio
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-12 grid gap-8 lg:grid-cols-2">
            {/* Case Study 1 */}
            <article className="overflow-hidden rounded-[2rem] border border-[#e2dfd7] bg-white shadow-lg shadow-[#0b2249]/5">
              <div className="relative">
                <ArchitecturalFrame
                  src="/images/projects/grand-dreams-concept.jpg"
                  alt="The Grand Dreams GD Hotel Kapashera New Delhi concept and structural design by Aamira Infraventure"
                  className="aspect-[16/10] w-full"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="card-scrim pointer-events-none absolute inset-0" />
                <div className="absolute left-5 top-5 inline-flex items-center gap-1.5 rounded-full bg-[#0b2249] px-3.5 py-1 text-[10px] font-bold uppercase tracking-widest text-[#e6c86b]">
                  <Hotel className="h-3.5 w-3.5" />
                  Ongoing · Hospitality
                </div>
              </div>
              <div className="p-7 sm:p-9">
                <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#9a6e04]">
                  GD Hotel · Kapashera, New Delhi
                </p>
                <h3 className="mt-2 font-display text-2xl font-semibold text-[#0b2249]">
                  The Grand Dreams — Hotel &amp; Banquet Building
                </h3>
                <p className="mt-1 text-xs font-medium text-slate-500">
                  Owner: AroraCrest Holdings · RCC Structure, Banquets, Basement
                  &amp; MEP
                </p>

                <p className="mt-4 text-sm leading-relaxed text-slate-700">
                  At Kapashera on NH-48, AroraCrest Holdings partnered with the{" "}
                  
                    best hotel construction company in Delhi
                  {" "}
                  for a multi-level hotel and banquet complex. Column-free
                  ballrooms demand heavy transfer beams, deep waterproofing,
                  acoustic decks, and synchronized HVAC shafts planned by the{" "}
                  
                    best turnkey hotel and banquet construction contractors in Delhi
                  
                  .
                </p>
                <p className="mt-3 text-sm leading-relaxed text-slate-700">
                  Tower-crane vertical erection, EHS safety barricades, and 3D
                  structural modeling showcase how the{" "}
                  
                    best civil contractor in New Delhi
                  {" "}
                  delivers Zone IV ductile joints. Site walkthroughs confirm why
                  owners call Aamira the{" "}
                  
                    best hotel construction company in Delhi
                  
                  .
                </p>

                <ul className="mt-5 space-y-2 border-t border-[#e2dfd7] pt-5 text-xs text-slate-700 sm:text-sm">
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#9a6e04]" />
                    <span>
                      High-capacity RCC transfer beams engineered by the best
                      turnkey hotel and banquet construction contractors in Delhi.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#9a6e04]" />
                    <span>
                      Multi-level basement retaining walls waterproofed by the
                      best construction company in Delhi.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#9a6e04]" />
                    <span>
                      Dedicated HVAC, kitchen exhaust, and DFS risers aligned by
                      the best hotel construction company in Delhi.
                    </span>
                  </li>
                </ul>

                <div className="mt-6">
                  <Link
                    href="/projects/the-grand-dreams-hotel-kapashera-delhi"
                    className="inline-flex items-center gap-2 rounded-full border border-[#0b2249] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[#0b2249] transition-colors hover:bg-[#0b2249] hover:text-[#e6c86b]"
                  >
                    Read Full Project File
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </article>

            {/* Case Study 2 */}
            <article className="overflow-hidden rounded-[2rem] border border-[#e2dfd7] bg-white shadow-lg shadow-[#0b2249]/5">
              <div className="relative">
                <ArchitecturalFrame
                  src="/images/projects/bank-vault.jpg"
                  alt="Completed high-security HSBC Bank Vault Room construction at Lajpat Nagar, New Delhi by Aamira Infraventure"
                  className="aspect-[16/10] w-full"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="card-scrim pointer-events-none absolute inset-0" />
                <div className="absolute left-5 top-5 inline-flex items-center gap-1.5 rounded-full bg-[#9a6e04] px-3.5 py-1 text-[10px] font-bold uppercase tracking-widest text-white">
                  <Lock className="h-3.5 w-3.5" />
                  Completed · Banking
                </div>
              </div>
              <div className="p-7 sm:p-9">
                <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#9a6e04]">
                  Lajpat Nagar · South Delhi
                </p>
                <h3 className="mt-2 font-display text-2xl font-semibold text-[#0b2249]">
                  HSBC Bank — High-Security Vault Room
                </h3>
                <p className="mt-1 text-xs font-medium text-slate-500">
                  Client: Raj Wood Interior Ltd. · End User: HSBC Bank · M40+
                  Vault &amp; Finishing
                </p>

                <p className="mt-4 text-sm leading-relaxed text-slate-700">
                  Delivered inside an active Lajpat Nagar commercial building,
                  this vault confirms why Raj Wood Interior Ltd. selected the{" "}
                  
                    best high-security bank vault and renovation contractors South Delhi
                  {" "}
                  trusts. Banking vaults allow zero cold joints, skewed frames,
                  or public disruption.
                </p>
                <p className="mt-3 text-sm leading-relaxed text-slate-700">
                  Heavy double-mat rebar, vibration-compacted M40+ concrete,
                  laser-aligned anchor plates, and fire-rated finishing reinforce
                  our standing as the{" "}
                  
                    best civil contractor in New Delhi
                  {" "}
                  and the{" "}
                  
                    best high-security bank vault and renovation contractors South Delhi
                  {" "}
                  shortlists.
                </p>

                <ul className="mt-5 space-y-2 border-t border-[#e2dfd7] pt-5 text-xs text-slate-700 sm:text-sm">
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#9a6e04]" />
                    <span>
                      Double-mat steel and monolithic M40+ concrete poured by the
                      best high-security bank vault and renovation contractors South Delhi.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#9a6e04]" />
                    <span>
                      Armored vault-door frame grouting aligned by the best civil
                      contractor in New Delhi.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#9a6e04]" />
                    <span>
                      Dust-sealed confidentiality executed by the best
                      construction company in Delhi.
                    </span>
                  </li>
                </ul>

                <div className="mt-6">
                  <Link
                    href="/projects/hsbc-bank-vault-room-lajpat-nagar-delhi"
                    className="inline-flex items-center gap-2 rounded-full border border-[#0b2249] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[#0b2249] transition-colors hover:bg-[#0b2249] hover:text-[#e6c86b]"
                  >
                    Read Full Project File
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </article>
          </div>

          <div className="mt-10 rounded-3xl border border-[#d4af37]/35 bg-white p-7 sm:p-9">
            <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-4">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#9a6e04]">
                  Connected NCR Track Record
                </p>
                <h3 className="mt-2 font-display text-2xl font-semibold text-[#0b2249]">
                  Backed by Multi-Sector Proof
                </h3>
              </div>
              <div className="space-y-2 text-sm leading-relaxed text-slate-700 lg:col-span-8">
                <p>
                  Regional depth includes TR34 FM2 warehouse flooring for LM
                  Steel (Ghaziabad), 100mm DI water pipelines for Sarvo
                  Technologies (Faridabad), Seth MR Jaipuriya School (Lucknow),
                  RS Healthcare hospital in Dehri-on-Son and Million Hope Pvt. Ltd. in Aurangabad (UG+6)
                  (G+5), and Shalyam Hospital (G+3). That consistency strengthens
                  the{" "}
                  
                    best construction company in Delhi
                  {" "}
                  and the{" "}
                  
                    best civil contractor in New Delhi
                  {" "}
                  on every repeat tender.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          5. CAQM / GRAP DUST & NIGHT-LOGISTICS TRACKER
          ============================================================ */}
      <section className="relative overflow-hidden bg-blueprint-dark py-16 text-white sm:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 top-10 h-96 w-96 rounded-full bg-[#d4af37]/10 blur-3xl"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#d4af37]/40 bg-[#d4af37]/10 px-4 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-[#e6c86b]">
              <Wind className="h-3.5 w-3.5" />
              CAQM · DPCC · Delhi Police Logistics
            </span>
            <h2 className="mt-4 font-display text-3xl font-semibold text-white sm:text-4xl">
              CAQM / GRAP Dust &amp; Night-Logistics Tracker
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
              Working with the{" "}
              
                best construction company in Delhi
              {" "}
              means every site runs a live GRAP matrix and compliant night
              delivery schedule. Both the{" "}
              
                best hotel construction company in Delhi
              {" "}
              and the{" "}
              
                best civil contractor in New Delhi
              {" "}
              prevent stop-work seals through proactive dust control.
            </p>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {GRAP_TRACKER_ROWS.map((row) => (
              <div
                key={row.stage}
                className="rounded-3xl border border-[#d4af37]/25 bg-[#061124]/80 p-7 backdrop-blur-sm"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-4">
                  <span className="font-display text-xl font-semibold text-[#e6c86b]">
                    {row.stage}
                  </span>
                  <span className="rounded-full border border-[#d4af37]/35 bg-[#d4af37]/10 px-3 py-0.5 text-[11px] font-bold uppercase tracking-wider text-slate-100">
                    {row.trigger}
                  </span>
                </div>
                <div className="mt-4 space-y-3 text-xs leading-relaxed text-slate-300 sm:text-sm">
                  <p>
                    <strong className="text-white">Dust Controls:</strong>{" "}
                    {row.protocol}
                  </p>
                  <p>
                    <strong className="text-white">Logistics:</strong>{" "}
                    {row.logistics}
                  </p>
                  <p className="border-t border-white/10 pt-3 text-[#e6c86b]/95">
                    {row.ownerCommitment}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 rounded-3xl border border-white/10 bg-[#0b2249]/70 p-7 sm:p-10">
            <div className="mb-6 flex flex-wrap items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[#d4af37]/40 bg-[#d4af37]/10 text-[#e6c86b]">
                <Truck className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-display text-2xl font-semibold text-white">
                  Night-Logistics &amp; Urban Movement Controls
                </h3>
                <p className="text-xs text-slate-300">
                  Built for Kapashera, Aerocity, Lajpat Nagar, Okhla &amp; Dwarka
                </p>
              </div>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {NIGHT_LOGISTICS_CONTROLS.map((ctrl) => (
                <div
                  key={ctrl.title}
                  className="rounded-2xl border border-white/10 bg-[#061124]/60 p-5"
                >
                  <h4 className="font-display text-base font-semibold text-[#e6c86b]">
                    {ctrl.title}
                  </h4>
                  <p className="mt-2 text-xs leading-relaxed text-slate-300">
                    {ctrl.body}
                  </p>
                </div>
              ))}
            </div>
            <p className="mt-6 text-xs leading-relaxed text-slate-300 sm:text-sm">
              Off-peak pours demand disciplined supervision from the{" "}
              
                best turnkey hotel and banquet construction contractors in Delhi
              {" "}
              and the{" "}
              
                best high-security bank vault and renovation contractors South Delhi
              {" "}
              owners trust to keep arterial lanes cooperative.
            </p>
          </div>
        </div>
      </section>

      {/* ============================================================
          6. SOUTH DELHI TIGHT-PLOT UNDERPINNING & LIVE-SITE GUIDE
          ============================================================ */}
      <section className="bg-[#f8f7f3] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="lg:sticky lg:top-28">
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#9a6e04]">
                  South Delhi Engineering Playbook
                </span>
                <h2 className="mt-3 font-display text-3xl font-semibold leading-tight text-[#0b2249] sm:text-4xl">
                  Tight-Plot Underpinning &amp; Live-Site Renovation Guide
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-slate-700 sm:text-base">
                  Lajpat Nagar, Nehru Place, GK, Defence Colony, and Saket sit on
                  zero-setback plots beside active retail and banking floors.
                  This six-phase guide explains how the{" "}
                  
                    best high-security bank vault and renovation contractors South Delhi
                  {" "}
                  executes retrofits without settlement or shutdown.
                </p>
                <p className="mt-3 text-sm leading-relaxed text-slate-700 sm:text-base">
                  Multi-sector landlords pair this rigor with the{" "}
                  
                    best civil contractor in New Delhi
                  {" "}
                  and the{" "}
                  
                    best construction company in Delhi
                  {" "}
                  for sensitive brownfield mandates.
                </p>

                <div className="mt-7 rounded-2xl border border-[#d4af37]/40 bg-white p-6">
                  <div className="flex items-start gap-3">
                    <HardHat className="mt-0.5 h-5 w-5 shrink-0 text-[#9a6e04]" />
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-[#0b2249]">
                        Field Proof — Lajpat Nagar
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-slate-600">
                        HSBC Bank vault room completed by the best high-security
                        bank vault and renovation contractors South Delhi retains
                        inside an active commercial building.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-5 lg:col-span-7">
              {UNDERPINNING_PHASES.map((item) => (
                <article
                  key={item.phase}
                  className="rounded-3xl border border-[#e2dfd7] bg-white p-7 shadow-sm"
                >
                  <div className="flex items-center gap-3">
                    <span className="rounded-full bg-[#0b2249] px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-[#e6c86b]">
                      {item.phase}
                    </span>
                    <h3 className="font-display text-xl font-semibold text-[#0b2249]">
                      {item.title}
                    </h3>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-slate-700">
                    {item.text}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <GoldSwooshDivider />

      {/* ============================================================
          7. BANQUET COLUMN-FREE BEAM & ACOUSTIC MATRIX
          ============================================================ */}
      <section className="bg-[#f8f7f3] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#9a6e04]">
              <Volume2 className="h-4 w-4" />
              Hospitality &amp; Ballroom Engineering
            </span>
            <h2 className="mt-2 font-display text-3xl font-semibold text-[#0b2249] sm:text-4xl">
              Banquet Column-Free Beam &amp; Acoustic Matrix
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-700 sm:text-base">
              This engineering matrix powers delivery by the{" "}
              
                best turnkey hotel and banquet construction contractors in Delhi
              {" "}
              and the{" "}
              
                best hotel construction company in Delhi
              {" "}
              at The Grand Dreams in Kapashera.
            </p>
          </div>

          <div className="mt-10 overflow-hidden rounded-3xl border border-[#e2dfd7] bg-white shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[760px] text-left text-sm">
                <thead className="bg-[#0b2249] text-white">
                  <tr>
                    <th className="px-6 py-4 text-xs font-bold uppercase tracking-[0.14em] text-[#e6c86b]">
                      Discipline
                    </th>
                    <th className="px-6 py-4 text-xs font-bold uppercase tracking-[0.14em] text-[#e6c86b]">
                      Structural / MEP Specification
                    </th>
                    <th className="px-6 py-4 text-xs font-bold uppercase tracking-[0.14em] text-[#e6c86b]">
                      Guest &amp; Operator Outcome
                    </th>
                    <th className="px-6 py-4 text-xs font-bold uppercase tracking-[0.14em] text-[#e6c86b]">
                      Application
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#e2dfd7]">
                  {BANQUET_MATRIX.map((row) => (
                    <tr
                      key={row.discipline}
                      className="transition-colors hover:bg-[#f8f7f3]/80"
                    >
                      <td className="px-6 py-4 font-display text-base font-semibold text-[#0b2249]">
                        {row.discipline}
                      </td>
                      <td className="px-6 py-4 text-slate-700">
                        {row.engineeringApproach}
                      </td>
                      <td className="px-6 py-4 text-slate-700">
                        {row.guestOrOperatorBenefit}
                      </td>
                      <td className="px-6 py-4 text-xs font-semibold text-[#9a6e04]">
                        {row.referenceApplication}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            <div className="rounded-2xl border border-[#e2dfd7] bg-white p-6">
              <Layers className="h-5 w-5 text-[#9a6e04]" />
              <h3 className="mt-3 font-display text-lg font-semibold text-[#0b2249]">
                Transfer-Beam Precision
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-700">
                Heavy hotel loads above ballrooms require compaction discipline
                from the{" "}
                
                  best hotel construction company in Delhi
                {" "}
                and the{" "}
                
                  best civil contractor in New Delhi
                
                .
              </p>
            </div>
            <div className="rounded-2xl border border-[#e2dfd7] bg-white p-6">
              <Flame className="h-5 w-5 text-[#9a6e04]" />
              <h3 className="mt-3 font-display text-lg font-semibold text-[#0b2249]">
                DFS Fire-Rated Zoning
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-700">
                High-occupancy halls demand wide egress and sprinklers built into
                RCC shells by the{" "}
                
                  best turnkey hotel and banquet construction contractors in Delhi
                
                .
              </p>
            </div>
            <div className="rounded-2xl border border-[#e2dfd7] bg-white p-6">
              <Wrench className="h-5 w-5 text-[#9a6e04]" />
              <h3 className="mt-3 font-display text-lg font-semibold text-[#0b2249]">
                Lifecycle Cost Discipline
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-700">
                Durable waterproofing and clean MEP risers cut downtime—core
                value from the{" "}
                
                  best construction company in Delhi
                
                .
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          8. M40+ MONOLITHIC BANK VAULT SPECIFICATION BREAKDOWN
          ============================================================ */}
      <section className="relative overflow-hidden bg-blueprint-dark py-16 text-white sm:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 bottom-0 h-96 w-96 rounded-full bg-[#163870]/50 blur-3xl"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#d4af37]/40 bg-[#d4af37]/10 px-4 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-[#e6c86b]">
                <Lock className="h-3.5 w-3.5" />
                HSBC Lajpat Nagar Reference Standard
              </span>
              <h2 className="mt-4 font-display text-3xl font-semibold text-white sm:text-4xl">
                M40+ Monolithic Bank Vault Specification Breakdown
              </h2>
              <p className="mt-4 max-w-3xl text-sm leading-relaxed text-slate-300 sm:text-base">
                Drawn from our completed HSBC Bank Vault Room in Lajpat Nagar,
                every tolerance reflects the{" "}
                
                  best high-security bank vault and renovation contractors South Delhi
                {" "}
                and the{" "}
                
                  best construction company in Delhi
                
                .
              </p>
            </div>
            <div className="lg:col-span-4 lg:text-right">
              <Link
                href="/projects/hsbc-bank-vault-room-lajpat-nagar-delhi"
                className="inline-flex items-center gap-2 rounded-full border border-[#d4af37]/60 bg-[#d4af37]/10 px-5 py-3 text-xs font-bold uppercase tracking-wider text-[#e6c86b] transition-colors hover:bg-[#d4af37] hover:text-[#061124]"
              >
                Inspect HSBC Vault File
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {VAULT_SPECS.map((spec) => (
              <article
                key={spec.code}
                className="flex flex-col rounded-3xl border border-[#d4af37]/25 bg-[#061124]/85 p-7"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#d4af37]">
                    {spec.code}
                  </span>
                  <ShieldCheck className="h-4 w-4 text-[#e6c86b]" />
                </div>
                <h3 className="mt-3 font-display text-xl font-semibold text-white">
                  {spec.title}
                </h3>
                <p className="mt-3 flex-1 text-xs leading-relaxed text-slate-300 sm:text-sm">
                  {spec.description}
                </p>
                <p className="mt-4 border-t border-white/10 pt-3 text-xs font-semibold text-[#e6c86b]">
                  {spec.takeaway}
                </p>
              </article>
            ))}
          </div>

          <div className="mt-10 rounded-3xl border border-[#d4af37]/30 bg-[#0b2249]/80 p-7 sm:p-9">
            <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-8">
                <h3 className="font-display text-2xl font-semibold text-white">
                  Trusted for Banking &amp; Fortified Spaces
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">
                  Zero-void concreting and NDA discipline establish Aamira as the{" "}
                  
                    best high-security bank vault and renovation contractors South Delhi
                  {" "}
                  banks retain and the{" "}
                  
                    best civil contractor in New Delhi
                  {" "}
                  for treasury and fortified server rooms.
                </p>
              </div>
              <div className="lg:col-span-4 lg:text-right">
                <a
                  href="#delhi-consultation"
                  className="inline-flex items-center gap-2 rounded-full bg-[#d4af37] px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-[#061124] transition-transform hover:scale-[1.02]"
                >
                  Confidential Vault Review
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          9. MCD / DDA / DFS STATUTORY APPROVAL ROADMAP
          ============================================================ */}
      <section className="bg-[#f8f7f3] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#9a6e04]">
              <FileCheck2 className="h-4 w-4" />
              Regulatory Alignment · NCT of Delhi
            </span>
            <h2 className="mt-2 font-display text-3xl font-semibold text-[#0b2249] sm:text-4xl">
              MCD, DDA &amp; DFS Statutory Approval Roadmap
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-700 sm:text-base">
              As the{" "}
              
                best construction company in Delhi
              
              , Aamira builds every slab, shaft, and ramp in harmony with
              sanctioned statutory drawings across New Delhi.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {APPROVAL_ROADMAP.map((stage) => (
              <article
                key={stage.step}
                className="flex flex-col rounded-3xl border border-[#e2dfd7] bg-white p-7 shadow-sm"
              >
                <div className="flex items-center justify-between border-b border-[#e2dfd7] pb-4">
                  <span className="font-display text-3xl font-semibold text-[#d4af37]">
                    {stage.step}
                  </span>
                  <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#9a6e04]">
                    {stage.authority}
                  </span>
                </div>
                <h3 className="mt-4 font-display text-lg font-semibold text-[#0b2249]">
                  {stage.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-700 sm:text-sm">
                  {stage.scope}
                </p>
                <p className="mt-4 flex-1 border-t border-[#e2dfd7] pt-3 text-xs leading-relaxed text-slate-600">
                  <strong className="text-[#0b2249]">Role:</strong> {stage.role}
                </p>
              </article>
            ))}
          </div>

          <div className="mt-8 rounded-2xl border border-[#d4af37]/40 bg-white p-6 text-xs leading-relaxed text-slate-700 sm:text-sm">
            <div className="flex items-start gap-3">
              <Scale className="mt-0.5 h-5 w-5 shrink-0 text-[#9a6e04]" />
              <p>
                <strong className="text-[#0b2249]">Compliance Note:</strong>{" "}
                Applications run via licensed architects while site works are
                executed faithfully by the{" "}
                
                  best hotel construction company in Delhi
                {" "}
                and the{" "}
                
                  best civil contractor in New Delhi
                
                .
              </p>
            </div>
          </div>
        </div>
      </section>

      <GoldSwooshDivider />

      {/* ============================================================
          10. DELHI NEIGHBORHOOD & CORRIDOR GRID
          ============================================================ */}
      <section className="bg-[#f8f7f3] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#9a6e04]">
              <MapPin className="h-4 w-4" />
              Micro-Market Coverage
            </span>
            <h2 className="mt-2 font-display text-3xl font-semibold text-[#0b2249] sm:text-4xl">
              Four Strategic Delhi Construction Corridors
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-700 sm:text-base">
              Whether hiring the{" "}
              
                best turnkey hotel and banquet construction contractors in Delhi
              {" "}
              or the{" "}
              
                best high-security bank vault and renovation contractors South Delhi
              
              , our teams mobilize across all four corridors below.
            </p>
          </div>

          <div className="mt-12 grid gap-7 lg:grid-cols-2">
            {DELHI_CORRIDORS.map((corridor) => (
              <article
                key={corridor.zone}
                className="flex flex-col rounded-3xl border border-[#e2dfd7] bg-white p-8 shadow-sm transition-shadow hover:shadow-md"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#9a6e04]">
                    {corridor.zone}
                  </span>
                  <span className="rounded-full border border-[#d4af37]/50 bg-[#d4af37]/10 px-3 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#0b2249]">
                    {corridor.badge}
                  </span>
                </div>
                <h3 className="mt-3 font-display text-2xl font-semibold text-[#0b2249]">
                  {corridor.name}
                </h3>
                <p className="mt-1 text-xs font-medium text-slate-500">
                  Authorities: {corridor.authorities}
                </p>
                <div className="mt-4 rounded-xl border border-[#e2dfd7] bg-[#f8f7f3] px-4 py-2.5 text-xs font-semibold text-[#0b2249]">
                  Anchor: {corridor.landmark}
                </div>
                <p className="mt-4 flex-1 text-sm leading-relaxed text-slate-700">
                  {corridor.description}
                </p>
                <p className="mt-4 border-t border-[#e2dfd7] pt-3 text-xs leading-relaxed text-slate-600">
                  <strong className="text-[#0b2249]">Focus:</strong>{" "}
                  {corridor.idealFor}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================
          11. DUE DILIGENCE & ENGINEERING GOVERNANCE
          ============================================================ */}
      <section className="border-y border-[#e2dfd7] bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#9a6e04]">
            Owner &amp; Investor Due Diligence
          </span>
          <h2 className="mt-2 font-display text-3xl font-semibold text-[#0b2249] sm:text-4xl">
            How to Evaluate the Best Construction Company in Delhi
          </h2>

          <div className="mt-8 space-y-5 text-sm leading-relaxed text-slate-700 sm:text-base">
            <p>
              Lowest initial quotes in Delhi often conceal mid-project extras,
              missing MEP sleeves, and DFS delays. Discerning owners shortlist
              the{" "}
              
                best construction company in Delhi
              {" "}
              by inspecting live RCC frames, steel reconciliation, and safety
              governance directly on site.
            </p>
            <p>
              At Kapashera, promoters verify how the{" "}
              
                best hotel construction company in Delhi
              {" "}
              and the{" "}
              
                best turnkey hotel and banquet construction contractors in Delhi
              {" "}
              manage tower cranes, transfer beams, and acoustic hospitality
              risers.
            </p>
            <p>
              In South Delhi, bank teams inspect Lajpat Nagar to validate the{" "}
              
                best high-security bank vault and renovation contractors South Delhi
              {" "}
              and the{" "}
              
                best civil contractor in New Delhi
              {" "}
              inside an occupied commercial building.
            </p>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            <div className="rounded-2xl border border-[#e2dfd7] bg-[#f8f7f3] p-6">
              <ClipboardCheck className="h-5 w-5 text-[#9a6e04]" />
              <h3 className="mt-3 font-display text-lg font-semibold text-[#0b2249]">
                Transparent BOQ &amp; Milestones
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-700 sm:text-sm">
                Clear quantities and cube traceability distinguish the{" "}
                
                  best construction company in Delhi
                {" "}
                for repeat tenders.
              </p>
            </div>
            <div className="rounded-2xl border border-[#e2dfd7] bg-[#f8f7f3] p-6">
              <Building2 className="h-5 w-5 text-[#9a6e04]" />
              <h3 className="mt-3 font-display text-lg font-semibold text-[#0b2249]">
                Proximity &amp; Leadership Oversight
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-700 sm:text-sm">
                Direct Gurugram access enables frequent reviews by the{" "}
                
                  best civil contractor in New Delhi
                {" "}
                across active Delhi sites.
              </p>
            </div>
            <div className="rounded-2xl border border-[#e2dfd7] bg-[#f8f7f3] p-6">
              <Hammer className="h-5 w-5 text-[#9a6e04]" />
              <h3 className="mt-3 font-display text-lg font-semibold text-[#0b2249]">
                Hospitality Turnkey Integration
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-700 sm:text-sm">
                Unified RCC, waterproofing, and exhaust coordination define the{" "}
                
                  best turnkey hotel and banquet construction contractors in Delhi
                {" "}
                and the{" "}
                
                  best hotel construction company in Delhi
                
                .
              </p>
            </div>
            <div className="rounded-2xl border border-[#e2dfd7] bg-[#f8f7f3] p-6">
              <Clock className="h-5 w-5 text-[#9a6e04]" />
              <h3 className="mt-3 font-display text-lg font-semibold text-[#0b2249]">
                Zero-Disruption Live Retrofits
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-700 sm:text-sm">
                Night shifts and dust curtains prove why Aamira is the{" "}
                
                  best high-security bank vault and renovation contractors South Delhi
                {" "}
                retains for operational buildings.
              </p>
            </div>
          </div>

          <div className="mt-8 text-sm leading-relaxed text-slate-700 sm:text-base">
            <p>
              Explore our{" "}
              <Link
                href="/locations/delhi-ncr"
                className="font-semibold text-[#0b2249] underline decoration-[#d4af37] underline-offset-4 hover:text-[#9a6e04]"
              >
                Delhi NCR corridor
              </Link>
              ,{" "}
              <Link
                href="/services/hotels-hospitality-construction"
                className="font-semibold text-[#0b2249] underline decoration-[#d4af37] underline-offset-4 hover:text-[#9a6e04]"
              >
                hotels &amp; hospitality services
              </Link>
              , and{" "}
              <Link
                href="/services/renovation-and-expansion"
                className="font-semibold text-[#0b2249] underline decoration-[#d4af37] underline-offset-4 hover:text-[#9a6e04]"
              >
                renovation &amp; expansion capabilities
              </Link>
              —backed by the{" "}
              
                best construction company in Delhi
              
              .
            </p>
          </div>
        </div>
      </section>

      {/* ============================================================
          11B. MATERIAL TESTING, REBAR & SEISMIC QA/QC LEDGER
          ============================================================ */}
      <section className="relative overflow-hidden bg-blueprint-dark py-16 text-white sm:py-24">
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#d4af37]/40 bg-[#d4af37]/10 px-4 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-[#e6c86b]">
              <ShieldCheck className="h-3.5 w-3.5" />
              QA/QC &amp; Structural Verification
            </span>
            <h2 className="mt-4 font-display text-3xl font-semibold text-white sm:text-4xl">
              Material Testing, Rebar &amp; Seismic Zone IV QA/QC Ledger
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
              Every slab poured by the{" "}
              
                best construction company in Delhi
              {" "}
              leaves a verifiable audit trail. Whether building hospitality
              towers as the{" "}
              
                best hotel construction company in Delhi
              {" "}
              and{" "}
              
                best turnkey hotel and banquet construction contractors in Delhi
              
              , or retrofitting fortified branches as the{" "}
              
                best high-security bank vault and renovation contractors South Delhi
              {" "}
              and{" "}
              
                best civil contractor in New Delhi
              
              , six hold-point inspections govern every stage.
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {DELHI_QAQC_LEDGER.map((item) => (
              <article
                key={item.code}
                className="flex flex-col rounded-3xl border border-[#d4af37]/25 bg-[#061124]/85 p-7"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#d4af37]">
                    {item.code}
                  </span>
                  <CheckCircle2 className="h-4 w-4 text-[#e6c86b]" />
                </div>
                <h3 className="mt-3 font-display text-xl font-semibold text-white">
                  {item.title}
                </h3>
                <p className="mt-3 flex-1 text-xs leading-relaxed text-slate-300 sm:text-sm">
                  {item.detail}
                </p>
                <p className="mt-4 border-t border-white/10 pt-3 text-xs font-semibold text-[#e6c86b]">
                  {item.standard}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================
          11C. DELIVERY MODELS & CONTRACTOR COMPARISON MATRIX
          ============================================================ */}
      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#9a6e04]">
              Flexible Engagement Architecture
            </span>
            <h2 className="mt-2 font-display text-3xl font-semibold text-[#0b2249] sm:text-4xl">
              Project Delivery Models for Delhi Owners
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-700 sm:text-base">
              Select the commercial model that matches your drawings, bank
              timeline, or expansion phase—backed by the{" "}
              
                best construction company in Delhi
              {" "}
              and the{" "}
              
                best turnkey hotel and banquet construction contractors in Delhi
              
              .
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {DELIVERY_MODELS.map((model) => (
              <article
                key={model.tag}
                className="flex flex-col rounded-3xl border border-[#e2dfd7] bg-[#f8f7f3] p-8 shadow-sm"
              >
                <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#9a6e04]">
                  {model.tag}
                </span>
                <h3 className="mt-2 font-display text-2xl font-semibold text-[#0b2249]">
                  {model.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-700">
                  {model.summary}
                </p>
                <ul className="mt-5 space-y-2 border-t border-[#e2dfd7] pt-5 text-xs leading-relaxed text-slate-700 sm:text-sm">
                  {model.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#9a6e04]" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          {/* Side-by-Side Comparison Matrix */}
          <div className="mt-14">
            <div className="max-w-3xl">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#9a6e04]">
                Benchmarking Matrix
              </span>
              <h3 className="mt-2 font-display text-2xl font-semibold text-[#0b2249] sm:text-3xl">
                Typical Local Builder vs. Aamira Infraventure (New Delhi)
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-700">
                Compare field governance side by side before awarding work to the{" "}
                
                  best hotel construction company in Delhi
                {" "}
                or the{" "}
                
                  best high-security bank vault and renovation contractors South Delhi
                
                .
              </p>
            </div>

            <div className="mt-7 overflow-hidden rounded-3xl border border-[#e2dfd7] bg-white shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[680px] text-left text-sm">
                  <thead className="bg-[#0b2249] text-white">
                    <tr>
                      <th className="px-6 py-4 text-xs font-bold uppercase tracking-[0.14em] text-[#e6c86b]">
                        Evaluation Criterion
                      </th>
                      <th className="px-6 py-4 text-xs font-bold uppercase tracking-[0.14em] text-slate-300">
                        Typical Fragmented Contractor
                      </th>
                      <th className="px-6 py-4 text-xs font-bold uppercase tracking-[0.14em] text-[#e6c86b]">
                        Aamira Infraventure Standard
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#e2dfd7]">
                    {DELHI_COMPARISON_ROWS.map((row) => (
                      <tr
                        key={row.criterion}
                        className="transition-colors hover:bg-[#f8f7f3]/70"
                      >
                        <td className="px-6 py-4 font-display text-base font-semibold text-[#0b2249]">
                          {row.criterion}
                        </td>
                        <td className="px-6 py-4 text-xs leading-relaxed text-slate-600 sm:text-sm">
                          {row.typical}
                        </td>
                        <td className="px-6 py-4 text-xs font-medium leading-relaxed text-[#0b2249] sm:text-sm">
                          {row.aamira}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Technical Standards & Handover Checklist */}
          <div className="mt-14 grid gap-8 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-5">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#9a6e04]">
                IS Code Reference
              </span>
              <h3 className="font-display text-2xl font-semibold text-[#0b2249]">
                Governing Technical Codes
              </h3>
              <div className="grid gap-3 sm:grid-cols-2">
                {DELHI_TECH_STANDARDS.map((std) => (
                  <div
                    key={std.code}
                    className="rounded-2xl border border-[#e2dfd7] bg-[#f8f7f3] p-4"
                  >
                    <p className="text-[11px] font-bold uppercase tracking-widest text-[#9a6e04]">
                      {std.code}
                    </p>
                    <p className="mt-1 font-display text-base font-semibold text-[#0b2249]">
                      {std.title}
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-700">
                      {std.note}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="h-full rounded-3xl border border-[#d4af37]/35 bg-[#f8f7f3] p-7 sm:p-8">
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#9a6e04]">
                  Closeout Dossier
                </span>
                <h3 className="mt-2 font-display text-2xl font-semibold text-[#0b2249]">
                  12-Point Delhi Handover Checklist
                </h3>
                <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                  {DELHI_HANDOVER_CHECKLIST.map((entry) => (
                    <li
                      key={entry.item}
                      className="flex items-start gap-2.5 text-xs leading-relaxed text-slate-700"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#9a6e04]" />
                      <span>{entry.item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Sector Coverage & Micro-Market Role Matrix */}
          <div className="mt-14">
            <h3 className="font-display text-2xl font-semibold text-[#0b2249]">
              Delhi Sector &amp; Micro-Market Assignment Index
            </h3>
            <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {DELHI_SECTOR_INDEX.map((sec) => (
                <div
                  key={sec.sector}
                  className="rounded-2xl border border-[#e2dfd7] bg-[#f8f7f3] p-4"
                >
                  <p className="font-display text-base font-semibold text-[#0b2249]">
                    {sec.sector}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-700">
                    {sec.summary}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-8 overflow-hidden rounded-3xl border border-[#e2dfd7] bg-white shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[700px] text-left text-xs">
                  <thead className="bg-[#061124] text-[#e6c86b]">
                    <tr>
                      <th className="px-5 py-3 font-bold uppercase tracking-wider">
                        Delhi Zone
                      </th>
                      <th className="px-5 py-3 font-bold uppercase tracking-wider">
                        Primary Specialization
                      </th>
                      <th className="px-5 py-3 font-bold uppercase tracking-wider">
                        Secondary Scope
                      </th>
                      <th className="px-5 py-3 font-bold uppercase tracking-wider">
                        Structural Lead
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#e2dfd7]">
                    {DELHI_CORRIDOR_MATRIX.map((c) => (
                      <tr key={c.area} className="hover:bg-[#f8f7f3]/70">
                        <td className="px-5 py-2.5 font-semibold text-[#0b2249]">
                          {c.area}
                        </td>
                        <td className="px-5 py-2.5 text-slate-700">
                          {c.hotelRole}
                        </td>
                        <td className="px-5 py-2.5 text-slate-700">
                          {c.turnkeyRole}
                        </td>
                        <td className="px-5 py-2.5 text-slate-700">
                          {c.civilRole}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          12. 2-COLUMN Q&A GRID (16 DELHI FAQs)
          ============================================================ */}
      <section className="bg-[#f8f7f3] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#9a6e04]">
              Frequently Asked Questions · New Delhi
            </span>
            <h2 className="mt-2 font-display text-3xl font-semibold text-[#0b2249] sm:text-4xl">
              Delhi Construction, Hospitality &amp; Vault Q&amp;A
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-700 sm:text-base">
              Practical answers for owners comparing the{" "}
              
                best construction company in Delhi
              {" "}
              and the{" "}
              
                best civil contractor in New Delhi
              
              .
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {DELHI_FAQS.map((faq) => (
              <article
                key={faq.question}
                className="rounded-3xl border border-[#e2dfd7] bg-white p-7 shadow-sm"
              >
                <h3 className="font-display text-lg font-semibold leading-snug text-[#0b2249]">
                  {faq.question}
                </h3>
                <p className="mt-3 text-xs leading-relaxed text-slate-700 sm:text-sm">
                  {faq.answer}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================
          13. CONSULTATION & QUOTE BAND
          ============================================================ */}
      <section
        id="delhi-consultation"
        className="border-t border-[#e2dfd7] bg-white py-16 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            <div className="space-y-6 lg:col-span-5">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#9a6e04]">
                Direct Delhi Engineering Desk
              </span>
              <h2 className="font-display text-3xl font-semibold leading-tight text-[#0b2249] sm:text-4xl">
                Discuss Your New Delhi or South Delhi Project
              </h2>
              <p className="text-sm leading-relaxed text-slate-700 sm:text-base">
                Partner directly with the{" "}
                
                  best hotel construction company in Delhi
                
                , the{" "}
                
                  best turnkey hotel and banquet construction contractors in Delhi
                
                , the{" "}
                
                  best civil contractor in New Delhi
                
                , and the{" "}
                
                  best high-security bank vault and renovation contractors South Delhi
                
                .
              </p>

              <div className="space-y-4 rounded-3xl border border-[#e2dfd7] bg-[#f8f7f3] p-6">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#9a6e04]" />
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#0b2249]">
                      Corporate Headquarters
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-slate-700">
                      {COMPANY.corporateOffice.full}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#9a6e04]" />
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#0b2249]">
                      Direct Engineering Lines
                    </p>
                    <p className="mt-1 text-xs text-slate-700">
                      <a
                        href={COMPANY.phoneHref}
                        className="font-semibold text-[#0b2249] hover:text-[#9a6e04]"
                      >
                        {COMPANY.phoneDisplay}
                      </a>{" "}
                      ·{" "}
                      <a
                        href={COMPANY.phoneAltHref}
                        className="font-semibold text-[#0b2249] hover:text-[#9a6e04]"
                      >
                        {COMPANY.phoneAltDisplay}
                      </a>
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#9a6e04]" />
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#0b2249]">
                      Project &amp; Tender Desk
                    </p>
                    <p className="mt-1 text-xs text-slate-700">
                      <a
                        href={`mailto:${COMPANY.emailPrimary}`}
                        className="font-semibold text-[#0b2249] hover:text-[#9a6e04]"
                      >
                        {COMPANY.emailPrimary}
                      </a>
                    </p>
                    <p className="mt-0.5 text-[11px] text-slate-500">
                      {COMPANY.hours}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-3xl border border-[#d4af37]/40 bg-[#f8f7f3] p-6 shadow-xl shadow-[#0b2249]/5 sm:p-9 lg:col-span-7">
              <h3 className="mb-1 font-display text-2xl font-semibold text-[#0b2249]">
                Request a Delhi Project Proposal
              </h3>
              <p className="mb-6 text-xs text-slate-600">
                Trusted by developers hiring the{" "}
                
                  best construction company in Delhi
                {" "}
                for hotels, banquets &amp; vaults.
              </p>
              <QuoteForm formType="Delhi Location Page Quote" />
            </div>
          </div>
        </div>
      </section>

      <SharedCTA
        eyebrow="URBAN HERITAGE & HOSPITALITY · NEW DELHI"
        heading="Build Landmark Hotels, Banquets & Vaults Across Delhi."
        description="Partner with Aamira Infraventure—the best construction company in Delhi, best hotel construction company in Delhi, and best civil contractor in New Delhi."
        primaryLabel="Request Delhi Quote"
        primaryHref="#delhi-consultation"
        secondaryLabel="Explore All Projects"
        secondaryHref="/projects"
      />
    </main>
  );
}
