import Link from "next/link";
import {
  Activity,
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Building2,
  CheckCircle2,
  ChevronDown,
  ClipboardCheck,
  Clock,
  Compass,
  Droplets,
  FileCheck2,
  Gauge,
  Hammer,
  HardHat,
  Layers,
  Lock,
  MapPin,
  Phone,
  Ruler,
  Scan,
  ShieldCheck,
  Sparkles,
  Wrench,
} from "lucide-react";
import {
  buildMetadata,
  breadcrumbJsonLd,
  faqJsonLd,
  serviceJsonLd,
} from "@/data/seo";
import { COMPANY } from "@/data/company";
import { JsonLd } from "@/components/sections/JsonLd";
import { SharedCTA } from "@/components/sections/SharedCTA";
import { QuoteForm } from "@/components/forms/QuoteForm";
import { ArchitecturalFrame } from "@/components/brand/ArchitecturalFrame";
import { GoldSwooshDivider } from "@/components/brand/GoldSwooshDivider";
import { BlueprintRule, GsapReveal } from "@/components/motion/MotionPrimitives";

const PAGE_PATH = "/our-services/renovation-and-expansion";
const HERO_IMAGE = "/images/services/renovation-and-expansion.jpg";

const TARGET_KEYWORDS = [
  "building renovation company",
  "structural retrofitting contractor",
  "commercial renovation contractor",
  "live-site commercial building renovation and expansion India",
  "industrial warehouse FM2 flooring rehabilitation and polish",
] as const;

export const metadata = buildMetadata({
  title: "Building Renovation & Retrofitting India | Aamira",
  description:
    "Trusted building renovation company & structural retrofitting contractor in India for live-site commercial expansion & FM2 warehouse flooring rehabilitation.",
  path: PAGE_PATH,
  ogImage: HERO_IMAGE,
  imageAlt:
    "Building renovation company and structural retrofitting contractor executing live-site commercial expansion in India",
  keywords: [...TARGET_KEYWORDS],
});

const DIAGNOSTIC_CHECKLIST = [
  {
    code: "DX-01",
    label: "As-Built Structural Verification",
    detail: "Our building renovation company captures laser grids, soffit depths, and column plumb logs before strip-out.",
  },
  {
    code: "DX-02",
    label: "NDT Material Health Baseline",
    detail: "As a structural retrofitting contractor, we pair rebound, UPV, and cores to log real concrete MPa.",
  },
  {
    code: "DX-03",
    label: "Live Utility & Egress Mapping",
    detail: "Safe live-site commercial building renovation and expansion India locks live feeders, risers, and exits.",
  },
  {
    code: "DX-04",
    label: "Seismic Demand Re-Analysis",
    detail: "Our commercial renovation contractor verifies shear walls and ties against IS 1893 and IS 15988.",
  },
  {
    code: "DX-05",
    label: "Industrial Slab Flatness Audit",
    detail: "Ahead of industrial warehouse FM2 flooring rehabilitation and polish, we log curls, spalls, and dust.",
  },
  {
    code: "DX-06",
    label: "Waterproofing & Envelope Scan",
    detail: "Ponding checks help our building renovation company trace leaks, failed joints, and damp paths.",
  },
];

const NDT_METHODS = [
  {
    icon: Hammer,
    title: "Rebound Hammer Screening",
    standard: "IS 13311 (Part 2)",
    beforeState: "Unverified hardness across ageing RCC columns and beams with damp scaling.",
    protocol: "Our structural retrofitting contractor marks smooth patches and logs ten readings per element for live-site commercial building renovation and expansion India. Paired with carbonation checks, our building renovation company flags priority coring bays so no commercial renovation contractor over-relies on paper plans.",
    output: "Hardness contour grid & coring shortlist",
  },
  {
    icon: Activity,
    title: "Ultrasonic Pulse Velocity (UPV)",
    standard: "IS 13311 (Part 1)",
    beforeState: "Suspected honeycombing, cold joints, or fire-exposed micro-cracks.",
    protocol: "Our commercial renovation contractor measures acoustic travel time to tag voids for our structural retrofitting contractor epoxy injection schedule. On bays slated for industrial warehouse FM2 flooring rehabilitation and polish, UPV verifies slab body continuity prior to grinding.",
    output: "Homogeneity grading & injection map",
  },
  {
    icon: Scan,
    title: "Core Extraction & Lab Testing",
    standard: "IS 516 / IS 456",
    beforeState: "Unknown concrete MPa prior to rooftop loads or added storeys.",
    protocol: "After rebar scans, our building renovation company pulls NABL-tested cores feeding ETABS models for live-site commercial building renovation and expansion India. Non-shrink grout fills each socket cleanly under our structural retrofitting contractor QA team.",
    output: "Cube-equivalent MPa & load margin table",
  },
  {
    icon: Compass,
    title: "Rebar Locator & Covermeter",
    standard: "BS 1881-204 / IS 456",
    beforeState: "Missing drawings, shallow cover spalling, and unknown stirrups.",
    protocol: "Our commercial renovation contractor maps bar spacing and clear cover non-invasively, letting our structural retrofitting contractor stage rust passivation early. Before industrial warehouse FM2 flooring rehabilitation and polish saw-cuts, scanning checks dowel depth.",
    output: "Digital rebar layout & corrosion map",
  },
];

const NDT_THRESHOLD_TABLE = [
  {
    parameter: "Carbonation vs. Clear Cover",
    indicator: "Front within 5 mm of main steel",
    risk: "Depassivation & rust spalling",
    action: "Building renovation company chips back, primes steel, and applies polymer mortar & coating.",
  },
  {
    parameter: "UPV Pulse Reading (Direct)",
    indicator: "Below 3.0 km/s in RCC member",
    risk: "Honeycombing or fire damage",
    action: "Structural retrofitting contractor shores props, grouts voids, and executes micro-concreting.",
  },
  {
    parameter: "Half-Cell Potential Map",
    indicator: "More negative than -350 mV",
    risk: "Active reinforcement corrosion",
    action: "Commercial renovation contractor applies inhibitors, zinc primer, and cover restoration.",
  },
  {
    parameter: "Core Strength vs. Grade",
    indicator: "Equivalent cube below M20",
    risk: "Low vertical addition reserve",
    action: "Live-site commercial building renovation and expansion India adds jacketing or composite decks.",
  },
  {
    parameter: "Slab Pull-Off Adhesion",
    indicator: "Tensile bond below 1.5 MPa",
    risk: "Weak laitance layer flaking",
    action: "Industrial warehouse FM2 flooring rehabilitation and polish grinds clean before densifying.",
  },
];

const STRENGTHENING_MATRIX = [
  {
    method: "RCC Column Jacketing",
    defect: "Axial overstress from added storeys",
    mechanism: "M30–M40 collar with extra vertical bars, ductile links & shear keys",
    code: "IS 15988",
    liveFeasibility: "High — night pours & dust bays",
    gate: "Hacking, slurry, cube tests",
    note: "Structural retrofitting contractor choice for vertical extensions.",
  },
  {
    method: "CFRP / GFRP Fiber Wrapping",
    defect: "Shear deficit with zero extra space",
    mechanism: "Epoxy-saturated carbon/glass sheets boosting confinement",
    code: "ACI 440.2R",
    liveFeasibility: "Very high — quiet & rapid cure",
    gate: "Moisture check & tap-test",
    note: "Commercial renovation contractor favorite for active lobbies.",
  },
  {
    method: "Micro-Concreting & PMM",
    defect: "Spalled soffits & honeycombed joints",
    mechanism: "Non-shrink micro-concrete or polymer mortar encasement",
    code: "IS 456",
    liveFeasibility: "High — modular shutters",
    gate: "Rust clean, bonding & cure",
    note: "Building renovation company staple for structural recovery.",
  },
  {
    method: "Steel Plate & Bracing",
    defect: "Long-span transfer or cutout deficit",
    mechanism: "Bolted steel plates, channels, or concentric braces",
    code: "IS 800",
    liveFeasibility: "High — dry bolted erection",
    gate: "Torque check & weld NDT",
    note: "Built for live-site commercial building renovation and expansion India.",
  },
  {
    method: "Vertical Load Control",
    defect: "Extra floors on legacy footings",
    mechanism: "AAC/drywall partitions & lightweight metal-deck slabs",
    code: "IS 875",
    liveFeasibility: "High — crash-deck shields",
    gate: "Footing check & pull test",
    note: "Planned jointly by building renovation company engineers.",
  },
  {
    method: "Armored Edge Rebuild",
    defect: "Broken joints & curling reach aisles",
    mechanism: "Saw-cut bays, steel armor, plate dowels & polish",
    code: "TR34",
    liveFeasibility: "High — rolling aisle closures",
    gate: "Flatness & gloss sign-off",
    note: "Core industrial warehouse FM2 flooring rehabilitation and polish work.",
  },
];

const PHASING_PROTOCOLS = [
  {
    icon: ShieldCheck,
    phase: "Protocol 01",
    title: "Dust Containment & Negative Air",
    summary: "Sealed hoardings isolate demolition dust from occupied suites.",
    detail: "During live-site commercial building renovation and expansion India, negative-air HEPA scrubbers and airlocks stop silica migration. Our commercial renovation contractor logs filter swaps every shift, protecting offices and retail floors alongside our building renovation company QA marshal.",
  },
  {
    icon: Clock,
    phase: "Protocol 02",
    title: "Acoustic Zoning & Night Works",
    summary: "Core drilling and breaking run strictly in off-hours windows.",
    detail: "Our building renovation company pairs 48-hour tenant notices with diamond wire-sawing to curb vibration. By shifting heavy impact tasks overnight, our structural retrofitting contractor guards occupant calm during commercial renovation contractor upgrades.",
  },
  {
    icon: Layers,
    phase: "Protocol 03",
    title: "Redundant Shoring & Load Transfer",
    summary: "Engineered props carry loads prior to slab cuts or jackets.",
    detail: "No beam opening starts under our structural retrofitting contractor without stamped prop sketches and back-propping. Daily plumb logs keep live-site commercial building renovation and expansion India bays crack-free directly below active work.",
  },
  {
    icon: Lock,
    phase: "Protocol 04",
    title: "Live Utility Isolation & LOTO",
    summary: "Power feeders, water risers, and sprinklers stay protected.",
    detail: "Our commercial renovation contractor runs cable scans and LOTO permits before cutting. Temporary bypass sleeves protect live uptime for industrial warehouse FM2 flooring rehabilitation and polish and urban commercial suites.",
  },
  {
    icon: HardHat,
    phase: "Protocol 05",
    title: "Debris Chutes & Slurry Recovery",
    summary: "Bagged rubble and grinder slurry exit cleanly off-peak.",
    detail: "Our building renovation company keeps passenger lifts clear with covered chutes and scrap segregation. During industrial warehouse FM2 flooring rehabilitation and polish, HEPA vacuums capture slurry into settling tanks.",
  },
  {
    icon: AlertTriangle,
    phase: "Protocol 06",
    title: "NBC Fire & Egress Continuity",
    summary: "Exits, hydrants, and detection loops remain unobstructed.",
    detail: "Heat detectors replace smoke heads inside dusty bays while adjacent fire loops stay live. Hot-work permits govern every live-site commercial building renovation and expansion India weld led by our structural retrofitting contractor.",
  },
];

const FM2_STEPS = [
  {
    step: "01",
    title: "Diagnostic Profile & Delamination Scan",
    duration: "Pre-Mobilization Audit",
    description: "Every industrial warehouse FM2 flooring rehabilitation and polish starts with straightedge profiling, chain-drag checks, rebound readings, and joint-lip surveys to pin exact repair bays.",
    controls: ["TR34 FM2 baseline", "Joint-step elevation log", "Oil core check"],
  },
  {
    step: "02",
    title: "Armored Joint Reconstruction & Dowels",
    duration: "Structural Edge Recovery",
    description: "Our structural retrofitting contractor saw-cuts spalled edges square, fits steel armor profiles with plate dowels, and casts shrinkage-compensated repair strips flush across bays.",
    controls: ["Square saw-cut prep", "Dowel alignment check", "Polyurea joint fill"],
  },
  {
    step: "03",
    title: "Crack Injection & Spall Patching",
    duration: "Substrate Continuity",
    description: "Low-viscosity epoxy pins random cracks while high-strength mortars level pop-outs prior to grinding during industrial warehouse FM2 flooring rehabilitation and polish.",
    controls: ["Degreasing wash", "Epoxy crack stitching", "Non-shrink patch cure"],
  },
  {
    step: "04",
    title: "Coarse-to-Fine Diamond Grinding",
    duration: "Mechanical Flatness Tuning",
    description: "Planetary grinders stepping 30, 60, and 120 grit flatten curled lips, remove coatings, and open concrete pores for industrial warehouse FM2 flooring rehabilitation and polish.",
    controls: ["HEPA slurry recovery", "Straightedge re-check", "Edge detail grinding"],
  },
  {
    step: "05",
    title: "Lithium-Silicate Chemical Densification",
    duration: "Permanent Dust-Proofing",
    description: "Penetrating lithium-silicate densifier reacts inside concrete pores to form harder C-S-H crystals, eliminating peeling coatings—signature work by our building renovation company.",
    controls: ["Flood application", "Dwell reaction cure", "Hardness test check"],
  },
  {
    step: "06",
    title: "Multi-Grit Mirror Polish & Handover",
    duration: "Final Abrasion Finish",
    description: "Resin pads from 200 to 1500/3000 grit raise clarity, lower rolling drag, and finish with stain guard—closing industrial warehouse FM2 flooring rehabilitation and polish cleanly.",
    controls: ["Gloss & slip check", "Final joint audit", "Rack reload clearance"],
  },
];

const FACADE_UPGRADES = [
  {
    system: "FR-Grade ACP Cladding",
    defect: "Faded, non-FR sheets with leaking seams",
    upgrade: "Mineral-core FR ACP on ventilated box sub-frames",
    objective: "Fire safety & crisp corporate elevation",
    anchor: "Pull-tested chemical anchors",
    cycle: "Reseal check every 5–7 yrs",
  },
  {
    system: "DGU Acoustic Glazing",
    defect: "Single-pane heat gain & traffic noise",
    upgrade: "Low-E argon DGU in thermally broken frames",
    objective: "Lower HVAC load & acoustic calm",
    anchor: "Perimeter seismic sub-frames",
    cycle: "Gasket audit every 24 mos",
  },
  {
    system: "Curtain Wall Mullions",
    defect: "Deflected transoms & rainwater leaks",
    upgrade: "Reinforced mullions & pressure-equalized gaskets",
    objective: "Zero wind-driven rain ingress",
    anchor: "Laser-plumbed slab cleats",
    cycle: "Torque check every 3–5 yrs",
  },
  {
    system: "CNC Fins & Louvers",
    defect: "Harsh glare & exposed condensers",
    upgrade: "Powder-coated aluminium solar fins & louvers",
    objective: "Passive shading & clean screening",
    anchor: "Wind-braced independent frame",
    cycle: "Fastener check every 5 yrs",
  },
  {
    system: "Expansion Joint Seals",
    defect: "Cracked masonry interfaces & seepage",
    upgrade: "Foam tapes, slip covers & dual sealants",
    objective: "Controlled thermal/seismic drift",
    anchor: "Mechanical slip-clip retainers",
    cycle: "Post-monsoon annual check",
  },
];

const WATERPROOFING_SYSTEMS = [
  {
    icon: Droplets,
    title: "APP / SBS Torch-On Membranes",
    zone: "Terraces, Podiums & Extensions",
    spec: "Heat-welded modified bitumen over sloped screeds with reflective cap.",
    protocol: "Our building renovation company strips blistered fills, tests slopes, and runs 48-hour ponding before capping—ideal for live-site commercial building renovation and expansion India roofs.",
  },
  {
    icon: Sparkles,
    title: "PU Elastomeric Coatings",
    zone: "Balconies, Utility Decks & Parapets",
    spec: "Seamless liquid polyurethane skin reinforced with fiberglass scrim.",
    protocol: "Our commercial renovation contractor wraps tight pipe farms and solar plinths cleanly, bridging hairline cracks with verified dry-film thickness.",
  },
  {
    icon: Wrench,
    title: "Crystalline Injection Grouting",
    zone: "Basements, Lift Pits & Vaults",
    spec: "Negative-side PU foam and crystalline packer pressure injection.",
    protocol: "Our structural retrofitting contractor stops active leaks from inside without digging, shielding electrical rooms, vaults, and docks beside industrial warehouse FM2 flooring rehabilitation and polish.",
  },
  {
    icon: Ruler,
    title: "Expansion Joint Rebuilds",
    zone: "Wet Blocks, Splits & Aprons",
    spec: "Backer rods, bond-breaker tape, and movement-rated sealants.",
    protocol: "Elastic joints prevent undermining at washrooms and industrial warehouse FM2 flooring rehabilitation and polish dock transitions.",
  },
];

const SECTOR_PLAYBOOKS = [
  {
    tag: "Commercial & Corporate",
    title: "Active Offices, Showrooms & High-Street Retail",
    text: "Our commercial renovation contractor sequences MEP shifts, strengthening, and DGU glazing across rolling floor plates so live-site commercial building renovation and expansion India protects tenant branding and daily footfall.",
    bullets: ["Rolling bay weekend noisy-work windows", "Steel mezzanines & staircase shifts", "ACP, lighting & acoustic DGU upgrades"],
  },
  {
    tag: "Banking & High-Security",
    title: "Branch Vault Rooms & Critical Core Upgrades",
    text: "Backed by our completed HSBC Bank Vault Room in Lajpat Nagar, New Delhi, our building renovation company executes dense rebar cages and monolithic pours as a discreet commercial renovation contractor inside active assets.",
    bullets: ["Double-mat rebar & armored door anchors", "Low-vibration urban compaction", "Confidential gated material logs"],
  },
  {
    tag: "Industrial & Logistics",
    title: "Steel Yards, Warehouses & Manufacturing Floors",
    text: "Specialist crews run industrial warehouse FM2 flooring rehabilitation and polish across rolling aisles while our structural retrofitting contractor strengthens crane beams and racking column pedestals.",
    bullets: ["TR34 FM2 straightedge audit & rebuild", "Lithium-silicate densifier & mirror polish", "Crane-beam & PEB envelope sealing"],
  },
  {
    tag: "Institutional & Healthcare",
    title: "Schools, Colleges & Running Hospital Wings",
    text: "Proven on Seth MR Jaipuriya School, Lucknow (Raj Wood Interior Ltd.), our building renovation company completes holiday-window upgrades and coordinates clinical wings via our ",
    linkText: "hospital construction division",
    linkHref: "/our-services/hospitals-healthcare-construction",
    afterLink: " for NABH zoning.",
    bullets: ["Academic-break sprint execution", "Negative-air dust barriers near wards", "Sanitary plumbing & waterproofing"],
  },
];

const DIAGNOSTIC_SIGN_OFF_LEDGER = [
  { id: "RF-01", gate: "Laser grid & soffit elevation scan", ref: "IS 15988", owners: "building renovation company • commercial renovation contractor" },
  { id: "RF-02", gate: "Rebound hammer patch survey", ref: "IS 13311-2", owners: "structural retrofitting contractor • building renovation company" },
  { id: "RF-03", gate: "UPV direct-pulse void log", ref: "IS 13311-1", owners: "structural retrofitting contractor • commercial renovation contractor" },
  { id: "RF-04", gate: "Core crushing & MPa verification", ref: "IS 516", owners: "building renovation company • live-site commercial building renovation and expansion India" },
  { id: "RF-05", gate: "Covermeter rebar & stirrup map", ref: "BS 1881", owners: "structural retrofitting contractor • building renovation company" },
  { id: "RF-06", gate: "Carbonation phenolphthalein depth", ref: "EN 14630", owners: "commercial renovation contractor • structural retrofitting contractor" },
  { id: "RF-07", gate: "Half-cell active corrosion scan", ref: "ASTM C876", owners: "building renovation company • structural retrofitting contractor" },
  { id: "RF-08", gate: "Seismic shear & drift model", ref: "IS 1893", owners: "structural retrofitting contractor • live-site commercial building renovation and expansion India" },
  { id: "RF-09", gate: "Redundant back-prop sketch check", ref: "Temp Works", owners: "live-site commercial building renovation and expansion India • commercial renovation contractor" },
  { id: "RF-10", gate: "LOTO live utility permit sign-off", ref: "EHS", owners: "commercial renovation contractor • live-site commercial building renovation and expansion India" },
  { id: "RF-11", gate: "HEPA negative-air hoarding seal", ref: "Dust Ctrl", owners: "live-site commercial building renovation and expansion India • building renovation company" },
  { id: "RF-12", gate: "Night-shift acoustic advisory log", ref: "48 hr", owners: "commercial renovation contractor • live-site commercial building renovation and expansion India" },
  { id: "RF-13", gate: "Shear dowel epoxy pull-out test", ref: "EN 1504", owners: "structural retrofitting contractor • building renovation company" },
  { id: "RF-14", gate: "RCC column jacket cube strength", ref: "IS 456", owners: "building renovation company • structural retrofitting contractor" },
  { id: "RF-15", gate: "CFRP sheet tap & bond check", ref: "ACI 440", owners: "structural retrofitting contractor • commercial renovation contractor" },
  { id: "RF-16", gate: "Steel bracing bolt torque check", ref: "IS 800", owners: "live-site commercial building renovation and expansion India • structural retrofitting contractor" },
  { id: "RF-17", gate: "Crash-deck overhead safety check", ref: "NBC", owners: "live-site commercial building renovation and expansion India • commercial renovation contractor" },
  { id: "RF-18", gate: "TR34 FM2 pre-repair flatness log", ref: "TR34", owners: "industrial warehouse FM2 flooring rehabilitation and polish • structural retrofitting contractor" },
  { id: "RF-19", gate: "Chain-drag hollow delamination map", ref: "ASTM", owners: "industrial warehouse FM2 flooring rehabilitation and polish • building renovation company" },
  { id: "RF-20", gate: "Armored joint square saw-cut check", ref: "TR34", owners: "industrial warehouse FM2 flooring rehabilitation and polish • commercial renovation contractor" },
  { id: "RF-21", gate: "Plate-dowel level alignment audit", ref: "TR34", owners: "industrial warehouse FM2 flooring rehabilitation and polish • structural retrofitting contractor" },
  { id: "RF-22", gate: "Epoxy low-viscosity crack pinning", ref: "EN 1504", owners: "structural retrofitting contractor • industrial warehouse FM2 flooring rehabilitation and polish" },
  { id: "RF-23", gate: "30/60/120 grit diamond grind pass", ref: "CSDA", owners: "industrial warehouse FM2 flooring rehabilitation and polish • building renovation company" },
  { id: "RF-24", gate: "HEPA wet-slurry tank settling log", ref: "EHS", owners: "industrial warehouse FM2 flooring rehabilitation and polish • commercial renovation contractor" },
  { id: "RF-25", gate: "Lithium-silicate flood cure dwell", ref: "ASTM", owners: "industrial warehouse FM2 flooring rehabilitation and polish • building renovation company" },
  { id: "RF-26", gate: "200–1500 grit resin polish pass", ref: "Gloss", owners: "industrial warehouse FM2 flooring rehabilitation and polish • live-site commercial building renovation and expansion India" },
  { id: "RF-27", gate: "Semi-rigid polyurea joint trim", ref: "TR34", owners: "industrial warehouse FM2 flooring rehabilitation and polish • structural retrofitting contractor" },
  { id: "RF-28", gate: "Final aisle straightedge sign-off", ref: "TR34 FM2", owners: "industrial warehouse FM2 flooring rehabilitation and polish • commercial renovation contractor" },
  { id: "RF-29", gate: "ACP anchor pull-out verification", ref: "Wind Load", owners: "commercial renovation contractor • live-site commercial building renovation and expansion India" },
  { id: "RF-30", gate: "DGU perimeter silicone water test", ref: "IS", owners: "building renovation company • commercial renovation contractor" },
  { id: "RF-31", gate: "Terrace 48-hour ponding sign-off", ref: "IS 3067", owners: "building renovation company • live-site commercial building renovation and expansion India" },
  { id: "RF-32", gate: "PU membrane dry-film thickness", ref: "EN", owners: "commercial renovation contractor • building renovation company" },
  { id: "RF-33", gate: "Negative-side grout packer log", ref: "Seepage", owners: "structural retrofitting contractor • building renovation company" },
  { id: "RF-34", gate: "Expansion joint backer-rod check", ref: "Movement", owners: "commercial renovation contractor • structural retrofitting contractor" },
  { id: "RF-35", gate: "Fire detector & exit clearance log", ref: "NBC Pt 4", owners: "live-site commercial building renovation and expansion India • commercial renovation contractor" },
  { id: "RF-36", gate: "Hot-work permit & extinguisher check", ref: "EHS", owners: "live-site commercial building renovation and expansion India • structural retrofitting contractor" },
  { id: "RF-37", gate: "Weighbridge debris haul slip", ref: "Audit", owners: "building renovation company • live-site commercial building renovation and expansion India" },
  { id: "RF-38", gate: "Night-pour RCC cube verification", ref: "IS 456", owners: "structural retrofitting contractor • live-site commercial building renovation and expansion India" },
  { id: "RF-39", gate: "Rack-leg pedestal bearing review", ref: "IS 800", owners: "industrial warehouse FM2 flooring rehabilitation and polish • structural retrofitting contractor" },
  { id: "RF-40", gate: "Stain-guard breathable seal check", ref: "FM2", owners: "industrial warehouse FM2 flooring rehabilitation and polish • commercial renovation contractor" },
  { id: "RF-41", gate: "Vault double-mat rebar inspection", ref: "Security", owners: "commercial renovation contractor • building renovation company" },
  { id: "RF-42", gate: "Door-frame non-shrink grout log", ref: "M40+", owners: "structural retrofitting contractor • live-site commercial building renovation and expansion India" },
  { id: "RF-43", gate: "Deflection tell-tale gauge record", ref: "Daily", owners: "live-site commercial building renovation and expansion India • structural retrofitting contractor" },
  { id: "RF-44", gate: "Chemical yield batch ticket match", ref: "Store Log", owners: "industrial warehouse FM2 flooring rehabilitation and polish • building renovation company" },
  { id: "RF-45", gate: "Rolling aisle handover clearance", ref: "Ops", owners: "industrial warehouse FM2 flooring rehabilitation and polish • live-site commercial building renovation and expansion India" },
  { id: "RF-46", gate: "Weekly tenant look-ahead sign-off", ref: "Schedule", owners: "commercial renovation contractor • live-site commercial building renovation and expansion India" },
  { id: "RF-47", gate: "Joint Measurement Book (MB) audit", ref: "RA Bill", owners: "building renovation company • commercial renovation contractor" },
  { id: "RF-48", gate: "Variation change-order photo file", ref: "Governance", owners: "commercial renovation contractor • live-site commercial building renovation and expansion India" },
  { id: "RF-49", gate: "As-built retrofit CAD handover", ref: "Closeout", owners: "building renovation company • structural retrofitting contractor" },
  { id: "RF-50", gate: "O&M & slab-care warranty binder", ref: "Handover", owners: "industrial warehouse FM2 flooring rehabilitation and polish • building renovation company" },
];

const EXTRA_SIGN_OFF_ROWS = [
  { id: "RF-51", gate: "Column plumb laser check post-jacketing", ref: "IS 456", owners: "structural retrofitting contractor • commercial renovation contractor" },
  { id: "RF-52", gate: "Facade acoustic DGU noise reduction log", ref: "STC", owners: "commercial renovation contractor • live-site commercial building renovation and expansion India" },
  { id: "RF-53", gate: "Forklift aisle friction & slip reading", ref: "TR34", owners: "industrial warehouse FM2 flooring rehabilitation and polish • building renovation company" },
  { id: "RF-54", gate: "Lift-pit negative waterproofing hold", ref: "48 hr", owners: "building renovation company • structural retrofitting contractor" },
  { id: "RF-55", gate: "Roof parapet anchor pull verification", ref: "IS 875", owners: "live-site commercial building renovation and expansion India • structural retrofitting contractor" },
  { id: "RF-56", gate: "Retail night-shift debris hoist clearance", ref: "EHS", owners: "commercial renovation contractor • live-site commercial building renovation and expansion India" },
  { id: "RF-57", gate: "Silicate reaction pH flush validation", ref: "FM2", owners: "industrial warehouse FM2 flooring rehabilitation and polish • commercial renovation contractor" },
  { id: "RF-58", gate: "Basement beam FRP wrap resin batch log", ref: "ACI 440", owners: "structural retrofitting contractor • building renovation company" },
  { id: "RF-59", gate: "Wet-area sunken drain collar seal check", ref: "IS 3067", owners: "building renovation company • commercial renovation contractor" },
  { id: "RF-60", gate: "Crane-rail pedestal grout strength test", ref: "IS 800", owners: "industrial warehouse FM2 flooring rehabilitation and polish • structural retrofitting contractor" },
  { id: "RF-61", gate: "Composite metal-deck shear-stud weld", ref: "IS 800", owners: "live-site commercial building renovation and expansion India • structural retrofitting contractor" },
  { id: "RF-62", gate: "Corridor sticky-mat & airlock check", ref: "Dust", owners: "commercial renovation contractor • live-site commercial building renovation and expansion India" },
  { id: "RF-63", gate: "Diamond-pad polish specular gloss log", ref: "Gloss", owners: "industrial warehouse FM2 flooring rehabilitation and polish • building renovation company" },
  { id: "RF-64", gate: "Joint seal shore-A hardness audit", ref: "TR34", owners: "industrial warehouse FM2 flooring rehabilitation and polish • commercial renovation contractor" },
  { id: "RF-65", gate: "Client zero-snag closeout walk", ref: "Handover", owners: "building renovation company • live-site commercial building renovation and expansion India" },
  { id: "RF-66", gate: "Shear-wall dowel embedment pull log", ref: "IS 15988", owners: "structural retrofitting contractor • live-site commercial building renovation and expansion India" },
  { id: "RF-67", gate: "Lobby marble edge protection audit", ref: "Finish", owners: "commercial renovation contractor • live-site commercial building renovation and expansion India" },
  { id: "RF-68", gate: "High-bay rack wheel-track grind check", ref: "TR34", owners: "industrial warehouse FM2 flooring rehabilitation and polish • commercial renovation contractor" },
  { id: "RF-69", gate: "Chemical densifier coverage batch sheet", ref: "QA", owners: "industrial warehouse FM2 flooring rehabilitation and polish • building renovation company" },
  { id: "RF-70", gate: "Night electrical panel bypass check", ref: "LOTO", owners: "commercial renovation contractor • live-site commercial building renovation and expansion India" },
  { id: "RF-71", gate: "Micro-concrete flow cone test", ref: "EN 1504", owners: "structural retrofitting contractor • building renovation company" },
  { id: "RF-72", gate: "Dock-leveler pit steel edge rebuild", ref: "FM2", owners: "industrial warehouse FM2 flooring rehabilitation and polish • structural retrofitting contractor" },
  { id: "RF-73", gate: "Curtain-wall transom deflection check", ref: "Wind", owners: "commercial renovation contractor • live-site commercial building renovation and expansion India" },
  { id: "RF-74", gate: "Slab core patch non-shrink cure log", ref: "IS 516", owners: "building renovation company • structural retrofitting contractor" },
  { id: "RF-75", gate: "Dust-scrubber HEPA pressure gauge log", ref: "Air QA", owners: "live-site commercial building renovation and expansion India • commercial renovation contractor" },
  { id: "RF-76", gate: "Armored joint arris straightness check", ref: "TR34", owners: "industrial warehouse FM2 flooring rehabilitation and polish • commercial renovation contractor" },
  { id: "RF-77", gate: "Terrace rainwater outlet slope check", ref: "IS 3067", owners: "building renovation company • commercial renovation contractor" },
  { id: "RF-78", gate: "Roof steel mezzanine bolt tension log", ref: "IS 800", owners: "live-site commercial building renovation and expansion India • structural retrofitting contractor" },
  { id: "RF-79", gate: "Reach-truck rolling noise reduction log", ref: "FM2", owners: "industrial warehouse FM2 flooring rehabilitation and polish • building renovation company" },
  { id: "RF-80", gate: "Basement retaining crack grout hold", ref: "Leak", owners: "structural retrofitting contractor • building renovation company" },
  { id: "RF-81", gate: "Retail signage power & load audit", ref: "MEP", owners: "commercial renovation contractor • live-site commercial building renovation and expansion India" },
  { id: "RF-82", gate: "Slurry filter-press disposal receipt", ref: "EHS", owners: "industrial warehouse FM2 flooring rehabilitation and polish • commercial renovation contractor" },
  { id: "RF-83", gate: "Column jacket stirrup spacing check", ref: "IS 13920", owners: "live-site commercial building renovation and expansion India • building renovation company" },
  { id: "RF-84", gate: "Epoxy crack pin pull-off verification", ref: "EN 1504", owners: "industrial warehouse FM2 flooring rehabilitation and polish • commercial renovation contractor" },
  { id: "RF-85", gate: "Corridor fire-door closer check", ref: "NBC Pt 4", owners: "live-site commercial building renovation and expansion India • commercial renovation contractor" },
  { id: "RF-86", gate: "Warehouse aisle reflectivity lux test", ref: "Gloss", owners: "industrial warehouse FM2 flooring rehabilitation and polish • building renovation company" },
  { id: "RF-87", gate: "DGU low-E coating orientation scan", ref: "Thermal", owners: "commercial renovation contractor • live-site commercial building renovation and expansion India" },
  { id: "RF-88", gate: "High-load bay flatness re-survey", ref: "TR34 FM2", owners: "industrial warehouse FM2 flooring rehabilitation and polish • live-site commercial building renovation and expansion India" },
  { id: "RF-89", gate: "Podium expansion cover slip test", ref: "Seismic", owners: "industrial warehouse FM2 flooring rehabilitation and polish • commercial renovation contractor" },
  { id: "RF-90", gate: "Acoustic partition soffit seal log", ref: "STC", owners: "live-site commercial building renovation and expansion India • commercial renovation contractor" },
  { id: "RF-91", gate: "Polyurea joint shave flush audit", ref: "FM2", owners: "industrial warehouse FM2 flooring rehabilitation and polish • live-site commercial building renovation and expansion India" },
  { id: "RF-92", gate: "Vault wall anchor alignment check", ref: "Bank", owners: "industrial warehouse FM2 flooring rehabilitation and polish • live-site commercial building renovation and expansion India" },
  { id: "RF-93", gate: "Post-cure floor water-drop bead test", ref: "Seal", owners: "industrial warehouse FM2 flooring rehabilitation and polish • live-site commercial building renovation and expansion India" },
  { id: "RF-94", gate: "Tenant morning re-opening sign-off", ref: "Ops", owners: "industrial warehouse FM2 flooring rehabilitation and polish • live-site commercial building renovation and expansion India" },
  { id: "RF-95", gate: "Final mirror-polish gloss log", ref: "Handover", owners: "industrial warehouse FM2 flooring rehabilitation and polish" },
];

const RETROFIT_CORRIDORS = [
  {
    region: "Delhi NCR & Gurugram Core",
    cities: "Gurugram • New Delhi • Noida • Greater Noida",
    text: "Headquartered at SF-328, Tower A, Ansal's Corporate Plaza, Palam Vihar, Gurugram, our building renovation company deploys NDT crews and night-shift teams across Zone IV commercial towers. Backed by completed HSBC Bank vault execution at Lajpat Nagar, we act as a trusted structural retrofitting contractor and commercial renovation contractor for live-site commercial building renovation and expansion India—and mobilize industrial warehouse FM2 flooring rehabilitation and polish across NCR hubs.",
  },
  {
    region: "UP & Haryana Logistics Belt",
    cities: "Ghaziabad • Faridabad • Lucknow • Sonipat • Kundli",
    text: "Anchored by our completed LM Steel slab mandate in Ghaziabad and Seth MR Jaipuriya School civil works in Lucknow, our team runs industrial warehouse FM2 flooring rehabilitation and polish on tight dispatch schedules. As an accountable building renovation company and structural retrofitting contractor, we also deliver commercial renovation contractor upgrades and live-site commercial building renovation and expansion India across industrial estates.",
  },
  {
    region: "West & Central India Corridors",
    cities: "Jaipur • Neemrana • Bhiwadi • Ahmedabad • Surat • Indore",
    text: "Manufacturing sheds and retail high-streets across Rajasthan, Gujarat, and Madhya Pradesh demand reliable schedules. Our commercial renovation contractor desk pairs structural retrofitting contractor jacketing with industrial warehouse FM2 flooring rehabilitation and polish and live-site commercial building renovation and expansion India under unified Gurugram QA governance as a disciplined building renovation company.",
  },
  {
    region: "East & South India Hubs",
    cities: "Patna • Aurangabad • Gopalganj • Bengaluru • Hyderabad",
    text: "Regional institutions and logistics parks rely on our permanent 50+ member workforce for structural recovery and slab densification. Whether retained as a building renovation company, structural retrofitting contractor, or commercial renovation contractor, Aamira supports live-site commercial building renovation and expansion India and industrial warehouse FM2 flooring rehabilitation and polish nationwide.",
  },
];

const BOQ_EVALUATION_CARDS = [
  {
    title: "Verify Permanent Engineering Supervision",
    text: "Ask every shortlisted building renovation company and structural retrofitting contractor to confirm dedicated site engineers and EHS marshals rather than ad-hoc labor-only trades before starting live-site commercial building renovation and expansion India or industrial warehouse FM2 flooring rehabilitation and polish.",
  },
  {
    title: "Demand Pre-Work NDT & Flatness Baselines",
    text: "Never award open lump-sum bids without rebound, UPV, core, or straightedge logs. An ethical commercial renovation contractor and building renovation company prices exact defects—preventing mid-job disputes during structural retrofitting contractor repairs or industrial warehouse FM2 flooring rehabilitation and polish.",
  },
  {
    title: "Audit Temporary Shoring & Dust Controls",
    text: "Confirm written LOTO, negative-air HEPA scrubber, and back-propping procedures prior to award. Disciplined live-site commercial building renovation and expansion India protects occupants while our commercial renovation contractor and structural retrofitting contractor keep daily operations safe.",
  },
  {
    title: "Lock Chemical Yields & Lab Certificates",
    text: "Require batch tickets for micro-concrete, CFRP resin, and lithium-silicate densifier on every industrial warehouse FM2 flooring rehabilitation and polish job—matching transparent QA led by a trustworthy building renovation company on live-site commercial building renovation and expansion India.",
  },
];

const COST_CONTROL_LEDGER = [
  {
    item: "Pre-Demolition NDT Contingency",
    basis: "Measured element-wise diagnostic schedule before tender freeze",
    trigger: "Unexpected rebar corrosion, low core MPa, or concealed voids",
    control:
      "Pre-agreed unit-rate retrofit schedule authored by our structural retrofitting contractor removes open-ended lump-sum guesswork.",
    audit: "Joint NDT mark-up signed by client engineer before jacketing starts",
  },
  {
    item: "Concealed Utility Discovery",
    basis: "As-built potholing, covermeter scanning & LOTO trace logs",
    trigger: "Unmapped live cables, chilled-water headers, or old drains",
    control:
      "Early scanning by our commercial renovation contractor cuts emergency rerouting claims and protects live-site revenue continuity.",
    audit: "Photographic opening register verified prior to closure",
  },
  {
    item: "Material & Chemical Reconciliation",
    basis: "Theoretical consumption vs. batch-ticket delivery weights",
    trigger: "Variance in micro-concrete, CFRP resin, densifier, or rebar steel",
    control:
      "Every batch of lithium-silicate densifier and epoxy resin on industrial warehouse FM2 flooring rehabilitation and polish jobs is metered by bay.",
    audit: "Daily store ledger cross-checked with manufacturer yield sheets",
  },
  {
    item: "Shift & Night-Window Productivity",
    basis: "Milestone output logs per crew shift and access window",
    trigger: "Shortened quiet hours, elevator hold-ups, or tenant delays",
    control:
      "Our building renovation company publishes weekly look-ahead access calendars so live-site commercial building renovation and expansion India stays predictable.",
    audit: "Signed daily hindrance register tracking client-side vs. site delays",
  },
  {
    item: "Debris Segregation & Disposal",
    basis: "Trip-wise weighbridge slips & authorized dump receipts",
    trigger: "Mixed hazardous waste, slurry leakage, or double-handling",
    control:
      "Scrap steel credit tracking and controlled wet-slurry collection lower net disposal drag across demolition and polish assignments.",
    audit: "Monthly reconciliation against estimated strip-out volume",
  },
  {
    item: "Measurement Book (MB) Governance",
    basis: "Itemized BOQ & running-account (RA) joint measurement verification",
    trigger: "Scope creep from informal verbal site instructions",
    control:
      "Zero unapproved extra-item work executes without written change-order cost and schedule impact approved by the owner representative.",
    audit: "Transparent RA billing backed by lab certificates & progress photos",
  },
];

const FAQS = [
  {
    question:
      "How does a building renovation company assess whether an older structure can safely take vertical expansion?",
    answer:
      "A qualified building renovation company never approves added floors from visual inspection alone. We coordinate rebound hammer checks, ultrasonic pulse velocity scans, covermeter rebar mapping, and calibrated core extraction to confirm actual in-situ concrete strength and reinforcement layout. Those real findings feed structural modelling for IS 1893 seismic demand and foundation bearing checks so a structural retrofitting contractor can specify exact column jacketing, FRP wrapping, or lightweight steel composite decks before vertical expansion begins.",
  },
  {
    question:
      "What makes Aamira Infraventure reliable for live-site commercial building renovation and expansion India?",
    answer:
      "Aamira Infraventure Private Limited combines the hands-on engineering heritage of MR Infratech Projects (Est. 2018; CIN U42909HR2026PTC140790) with a 50+ member permanent workforce led by Founder Mr. Manish Kumar Rai, bringing 14+ years of civil and PEB execution experience. Our live-site commercial building renovation and expansion India playbook enforces dust-tight negative-air hoardings, night-shift noisy works, redundant shoring, and LOTO utility protection so commercial operations stay safe and open throughout execution.",
  },
  {
    question:
      "When should an owner choose CFRP wrapping over RCC column jacketing with a structural retrofitting contractor?",
    answer:
      "An experienced structural retrofitting contractor recommends CFRP wrapping when floor-area clearance cannot shrink, speed of return to service is critical, and wet concreting would disrupt active tenants. RCC column jacketing is preferred when axial capacity must increase substantially for new vertical storeys, when fire-rating mass is required directly, or when heavily corroded cover concrete must be replaced anyway. Many commercial renovation contractor programs combine both systems on different bays of the same building.",
  },
  {
    question:
      "What is included in industrial warehouse FM2 flooring rehabilitation and polish?",
    answer:
      "Industrial warehouse FM2 flooring rehabilitation and polish covers straightedge flatness profiling, delamination mapping, full-depth reconstruction of broken armored joints, plate-dowel load-transfer repairs, epoxy crack injection, multi-stage planetary diamond grinding, penetrating lithium-silicate chemical densification, and multi-grit resin polishing with micro-sealers. Completed work eliminates concrete dusting, reduces forklift rolling resistance, and restores TR34-aligned aisle usability—proven on our completed LM Steel Ghaziabad mandate.",
  },
  {
    question:
      "Can industrial warehouse FM2 flooring rehabilitation and polish run without shutting down dispatch?",
    answer:
      "Yes. By dividing storage aisles into rolling cordoned work zones, our building renovation company stages grinding, joint reconstruction, and chemical densification one bay at a time while adjacent lanes handle forklifts and racking access. Vacuum-extracted grinding controls airborne silica and wet slurry, letting warehouse teams resume rolling traffic inside short cure windows agreed during pre-mobilization planning.",
  },
  {
    question:
      "How does a commercial renovation contractor control noise and silica dust inside occupied offices?",
    answer:
      "A disciplined commercial renovation contractor deploys full-height gasketed hoardings, negative-air HEPA scrubbers, sticky walk-off mats, diamond wire-sawing instead of impact breakers wherever viable, and wet-cutting tools. Heavy percussive tasks are shifted strictly into approved night or weekend windows, protecting both indoor air quality and acoustic comfort for neighboring employees, banking customers, or retail guests.",
  },
  {
    question:
      "How do you handle change orders during live-site commercial building renovation and expansion India?",
    answer:
      "Hidden defects are common in older buildings, which is why our building renovation company eliminates informal verbal extras. We publish pre-agreed unit rates for typical repairs discovered after strip-out—such as spalled soffit patching, corroded bar replacement, or extra waterproofing slopes—and issue written technical notes with photo proof, lab results, and schedule impact before executing any variation.",
  },
  {
    question:
      "Has Aamira executed high-security structural work inside active urban commercial buildings?",
    answer:
      "Yes. For client Raj Wood Interior Ltd., our team completed the high-security reinforced concrete vault room for HSBC Bank at Lajpat Nagar, New Delhi. That assignment demanded dense double-mat steel reinforcement, high-strength monolithic concrete pours, precise armored vault-door frame grouting, and strict security governance inside a live urban commercial asset—core skills expected from any premier structural retrofitting contractor and commercial renovation contractor.",
  },
  {
    question:
      "What terrace waterproofing methods work best during facade and expansion retrofits?",
    answer:
      "Selection depends on geometry, exposure, and structural dead-load margin. Torch-on APP or SBS modified bituminous membranes perform reliably over sloped open terraces and vertical expansion decks when protected by screeds or reflective tiles. Liquid-applied polyurethane elastomeric coatings excel across congested equipment zones, while negative-side crystalline and PU pressure grouting seals active seepage in basements and lift pits without exterior digging.",
  },
  {
    question:
      "How should facility managers evaluate a structural retrofitting contractor before award?",
    answer:
      "Look beyond low headline rates. Verify permanent engineering supervision rather than casual labor-only subcontracting, confirm NDT testing discipline, inspect completed structural and flooring proof such as our Ghaziabad and Lajpat Nagar projects, check statutory EHS safety protocols, and review how clearly the building renovation company documents temporary shoring, LOTO procedures, lab cube testing, and final as-built dossiers.",
  },
  {
    question:
      "Does Aamira Infraventure take single-package renovation work or full turnkey modernization?",
    answer:
      "We execute both specialist packages—such as industrial warehouse FM2 flooring rehabilitation and polish, structural column jacketing, vault construction, and terrace waterproofing—and full turnkey mandates covering demolition, structural retrofitting, ACP/DGU facade modernization, MEP upgrades, fire-safety continuity, and final interior finishes across Delhi NCR and Pan-India corridors.",
  },
  {
    question:
      "How early should we engage Aamira Infraventure for Pan-India renovation or expansion planning?",
    answer:
      "Engaging our HQ team at SF-328, Tower A, Ansal's Corporate Plaza, Palam Vihar, Gurugram during early feasibility saves significant rework. Early diagnostic walks allow our commercial renovation contractor and structural retrofitting contractor engineers to run NDT baselines, map hidden utilities, verify access constraints, and phase live-site commercial building renovation and expansion India around seasonal sales peaks, academic calendars, or dispatch schedules.",
  },
  {
    question:
      "What warranty documentation does a building renovation company provide after slab and structural closeout?",
    answer:
      "Our building renovation company issues an indexed closeout dossier containing NABL core reports, cube-crushing logs, resin batch sheets, ponding test photos, as-built retrofit CAD drawings, and maintenance care guides. That traceability assures lenders and facility heads hiring a structural retrofitting contractor or commercial renovation contractor for live-site commercial building renovation and expansion India and industrial warehouse FM2 flooring rehabilitation and polish.",
  },
  {
    question:
      "Can live-site commercial building renovation and expansion India combine facade upgrades with slab polishing?",
    answer:
      "Yes. Bundling envelope DGU/ACP modernization, waterproofing, column jacketing, and industrial warehouse FM2 flooring rehabilitation and polish under one building renovation company eliminates conflicting scaffolds and duplicate safety permits. One commercial renovation contractor and structural retrofitting contractor desk coordinates night shifts, waste hauling, and phased bay handovers cleanly.",
  },
];

const HERO_BADGES = [
  "IS 15988 Structural Audits",
  "TR34 FM2 Slab Recovery",
  "Zero-Shutdown Phasing",
  "Pan-India Execution",
];

export default function RenovationAndExpansionPage() {
  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Our Services", path: "/our-services" },
    { name: "Renovation & Expansion", path: PAGE_PATH },
  ];

  return (
    <main className="min-h-screen bg-[#f8f7f3] text-[#0f172a]">
      <JsonLd
        data={[
          breadcrumbJsonLd(breadcrumbs),
          serviceJsonLd({
            name: "Building Renovation, Structural Retrofitting & FM2 Rehabilitation",
            description:
              "Diagnostic building renovation company and structural retrofitting contractor delivering live-site commercial building renovation and expansion India plus industrial warehouse FM2 flooring rehabilitation and polish.",
            path: PAGE_PATH,
            image: HERO_IMAGE,
            category: "Renovation, Retrofitting & Expansion",
            keywords: [...TARGET_KEYWORDS],
          }),
          faqJsonLd(FAQS),
        ]}
      />

      {/* 1. DARK SPLIT DIAGNOSTIC HERO */}
      <section className="relative overflow-hidden bg-blueprint-dark pb-16 pt-28 text-white sm:pb-24 sm:pt-32">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-32 top-0 h-[520px] w-[520px] rounded-full bg-[#d4af37]/10 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 bottom-0 h-[420px] w-[420px] rounded-full bg-[#163870]/45 blur-3xl"
        />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-2 text-xs text-slate-300">
            <Link href="/" className="hover:text-[#e6c86b]">
              Home
            </Link>
            <span className="text-slate-500">/</span>
            <Link href="/our-services" className="inline-flex items-center gap-1 hover:text-[#e6c86b]">
              <ArrowLeft className="h-3 w-3" />
              Our Services
            </Link>
            <span className="text-slate-500">/</span>
            <span className="font-semibold text-[#e6c86b]">Renovation &amp; Expansion</span>
          </nav>

          <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Copy Column */}
            <div className="space-y-6 lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#d4af37]/40 bg-[#d4af37]/10 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#e6c86b]">
                <Scan className="h-3.5 w-3.5" />
                Diagnostic Before / After Engineering
              </div>

              <h1 className="font-display text-3xl font-semibold leading-tight text-white sm:text-5xl lg:text-[3.25rem]">
                Building Renovation Company &amp;{" "}
                <span className="text-gold-gradient">Structural Retrofitting Contractor</span>{" "}
                for Active Assets
              </h1>

              <p className="max-w-2xl text-sm leading-relaxed text-slate-200 sm:text-base">
                Aamira Infraventure Private Limited is a diagnostic-first building renovation company
                and specialist structural retrofitting contractor engineered for owners who cannot
                afford blind demolition or prolonged shutdowns. From live-site commercial building
                renovation and expansion India to industrial warehouse FM2 flooring rehabilitation
                and polish, our 50+ member permanent workforce diagnoses concrete health, strengthens
                load paths, modernizes facades, and upgrades slabs while surrounding operations keep
                running safely.
              </p>

              <p className="max-w-2xl text-sm leading-relaxed text-slate-300">
                Backed by the operational legacy of MR Infratech Projects (Est. 2018; CIN
                U42909HR2026PTC140790) and led by Founder Mr. Manish Kumar Rai with 14+ years of
                hands-on civil and PEB execution, we serve commercial landlords, logistics operators,
                banks, and institutions as an accountable commercial renovation contractor operating
                from SF-328, Tower A, Ansal's Corporate Plaza, Palam Vihar, Gurugram across India.
              </p>

              <div className="flex flex-wrap gap-2 pt-1">
                {HERO_BADGES.map((badge) => (
                  <span
                    key={badge}
                    className="rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-[11px] font-medium text-slate-200"
                  >
                    {badge}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href="#diagnostic-consultation"
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-full btn-gold px-6 text-xs font-bold uppercase tracking-wider shadow-lg shadow-[#d4af37]/25 transition-transform hover:scale-[1.02]"
                >
                  Request Site Diagnostic Audit
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href={COMPANY.phoneHref}
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-white/25 bg-white/5 px-6 text-xs font-semibold text-white transition-colors hover:border-[#d4af37] hover:text-[#e6c86b]"
                >
                  <Phone className="h-4 w-4 text-[#d4af37]" />
                  {COMPANY.phoneDisplay}
                </a>
              </div>

              <div className="grid grid-cols-2 gap-3 border-t border-white/10 pt-6 sm:grid-cols-4">
                <div>
                  <div className="font-display text-xl font-semibold text-[#e6c86b]">2018</div>
                  <div className="text-[11px] text-slate-300">Legacy Heritage (MR Infratech)</div>
                </div>
                <div>
                  <div className="font-display text-xl font-semibold text-[#e6c86b]">14+ Yrs</div>
                  <div className="text-[11px] text-slate-300">Civil &amp; PEB Leadership</div>
                </div>
                <div>
                  <div className="font-display text-xl font-semibold text-[#e6c86b]">50+</div>
                  <div className="text-[11px] text-slate-300">Permanent Workforce</div>
                </div>
                <div>
                  <div className="font-display text-xl font-semibold text-[#e6c86b]">Pan-India</div>
                  <div className="text-[11px] text-slate-300">HQ: Gurugram, Haryana</div>
                </div>
              </div>
            </div>

            {/* Right Diagnostic Checklist Card */}
            <div className="lg:col-span-5">
              <div className="glass-navy overflow-hidden rounded-3xl shadow-2xl">
                <div className="relative h-52 w-full sm:h-56">
                  <ArchitecturalFrame
                    src={HERO_IMAGE}
                    alt="Active live-site commercial building renovation and expansion India structural retrofit by Aamira Infraventure"
                    className="h-full w-full"
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    priority
                  />
                  <div className="card-scrim absolute inset-0" />
                  <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between gap-2">
                    <span className="rounded-full border border-[#d4af37]/50 bg-[#061124]/85 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#e6c86b]">
                      Before / After Field Protocol
                    </span>
                    <span className="text-[10px] font-medium uppercase tracking-wider text-slate-200">
                      6-Point Scan
                    </span>
                  </div>
                </div>

                <div className="p-5 sm:p-6">
                  <div className="mb-4 flex items-center justify-between">
                    <h2 className="font-display text-base font-semibold text-white">
                      Pre-Work Diagnostic Checklist
                    </h2>
                    <ClipboardCheck className="h-5 w-5 text-[#d4af37]" />
                  </div>
                  <ul className="space-y-3">
                    {DIAGNOSTIC_CHECKLIST.map((item) => (
                      <li
                        key={item.code}
                        className="rounded-xl border border-white/10 bg-[#061124]/60 p-3"
                      >
                        <div className="flex items-center gap-2">
                          <span className="rounded bg-[#d4af37]/20 px-1.5 py-0.5 text-[10px] font-bold text-[#e6c86b]">
                            {item.code}
                          </span>
                          <span className="text-xs font-semibold text-white">{item.label}</span>
                        </div>
                        <p className="mt-1.5 text-[11px] leading-relaxed text-slate-300">
                          {item.detail}
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <GoldSwooshDivider />

      {/* 2. EXECUTIVE DIAGNOSTIC PHILOSOPHY */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid gap-10 lg:grid-cols-12">
          <GsapReveal className="space-y-5 lg:col-span-8">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#d4af37]/40 bg-[#d4af37]/10 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-widest text-[#9a6e04]">
              Engineering Thesis
            </span>
            <h2 className="font-display text-3xl font-semibold text-[#0b2249] sm:text-4xl">
              Why Diagnostic Retrofitting Outperforms Unplanned Strip-Outs
            </h2>
            <BlueprintRule />
            <p className="text-sm leading-relaxed text-slate-700 sm:text-base">
              Urban commercial real estate and established industrial belts rarely offer the luxury
              of clearing an asset down to bare soil. Knocking down a structurally serviceable frame
              wastes embodied carbon, locks up rental cash flow, and triggers complex fresh zoning
              approvals. When owners retain a qualified building renovation company early, the
              existing skeleton transforms from an unknown liability into a verified structural
              asset ready for modern MEP systems, higher floor loads, and updated safety codes.
            </p>
            <p className="text-sm leading-relaxed text-slate-700 sm:text-base">
              The difference between cosmetic patchwork and genuine civil recovery lies in diagnosis.
              A casual interior agency paints over diagonal masonry cracks, lays vinyl over curled
              slabs, or cuts beams for ductwork without evaluating shear redistribution. By contrast,
              our structural retrofitting contractor engineers investigate carbonation depth, steel
              diameter, core compressive reserves, and live-load margins before issuing a single
              demolition mark. Every commercial renovation contractor intervention at Aamira
              Infraventure aligns structural reality with long-term total cost of ownership.
            </p>
            <p className="text-sm leading-relaxed text-slate-700 sm:text-base">
              Across Delhi NCR, Uttar Pradesh, Haryana, Bihar, and pan-India industrial corridors,
              facility owners frequently combine vertical additions with deep envelope and floor
              recovery. Executing live-site commercial building renovation and expansion India means
              synchronizing noisy structural shifts with quiet tenant hours, routing debris out
              cleanly, and documenting every cube test and torque check. Simultaneously, heavy
              logistics operators demand industrial warehouse FM2 flooring rehabilitation and polish
              so reach trucks run flat, fast, and dust-free without stopping active dispatch lines.
            </p>
            <p className="text-sm leading-relaxed text-slate-700 sm:text-base">
              Whether preparing a legacy office tower for DGU facade glazing, constructing an
              armored vault inside an operating branch, upgrading school restrooms inside summer
              breaks, or densifying high-traffic steel storage bays, our building renovation company
              anchors every recommendation in measurable engineering facts. That discipline protects
              investor capital, shields occupants, and gives asset managers full confidence in
              verified structural performance.
            </p>
          </GsapReveal>

          <aside className="lg:col-span-4">
            <div className="rounded-2xl border border-[#e2dfd7] bg-white p-6 shadow-sm lg:sticky lg:top-24">
              <div className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#9a6e04]">
                Corporate Credentials
              </div>
              <h3 className="mt-2 font-display text-xl font-semibold text-[#0b2249]">
                Aamira Infraventure Private Limited
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-600">
                Evolved from MR Infratech Projects (Est. 2018). Registered civil, PEB, and turnkey
                engineering firm executing complex retrofits and new builds across India.
              </p>
              <dl className="mt-5 space-y-3 border-t border-[#e2dfd7] pt-4 text-xs">
                <div className="flex justify-between gap-3">
                  <dt className="text-slate-500">Leadership</dt>
                  <dd className="text-right font-semibold text-[#0b2249]">
                    Mr. Manish Kumar Rai (14+ Yrs)
                  </dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt className="text-slate-500">CIN</dt>
                  <dd className="text-right font-mono text-[11px] font-semibold text-[#0b2249]">
                    U42909HR2026PTC140790
                  </dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt className="text-slate-500">Workforce</dt>
                  <dd className="text-right font-semibold text-[#0b2249]">50+ Permanent Team</dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt className="text-slate-500">Corporate HQ</dt>
                  <dd className="text-right font-medium text-slate-700">
                    SF-328, Tower A, Ansal's Corporate Plaza, Palam Vihar, Gurugram
                  </dd>
                </div>
              </dl>
              <div className="mt-5 flex flex-col gap-2">
                <Link
                  href="/leadership"
                  className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#0b2249]/20 px-4 py-2 text-xs font-semibold text-[#0b2249] transition-colors hover:border-[#d4af37] hover:text-[#9a6e04]"
                >
                  Meet Our Leadership
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <Link
                  href="/projects"
                  className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#0b2249] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#163870]"
                >
                  Explore Verified Projects
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* 3. NDT ASSESSMENT GRID (BEFORE STATE) */}
      <section className="border-y border-[#e2dfd7] bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <GsapReveal className="max-w-3xl space-y-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#0b2249]/15 bg-[#f8f7f3] px-3.5 py-1 text-[11px] font-semibold uppercase tracking-widest text-[#0b2249]">
              Stage 01 — Before State
            </span>
            <h2 className="font-display text-3xl font-semibold text-[#0b2249] sm:text-4xl">
              Non-Destructive Testing (NDT) Structural Assessment Grid
            </h2>
            <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
              Before cutting a single slab or adding steel tonnage, our structural retrofitting
              contractor builds an empirical health map. Combining four IS-compliant field methods
              protects investors from over-designing expensive jackets or overlooking hidden decay
              during live-site commercial building renovation and expansion India.
            </p>
          </GsapReveal>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {NDT_METHODS.map((m) => {
              const Icon = m.icon;
              return (
                <article
                  key={m.title}
                  className="flex flex-col rounded-2xl border border-[#e2dfd7] bg-[#f8f7f3] p-6 transition-colors hover:border-[#d4af37]/60"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#0b2249] text-[#e6c86b]">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <h3 className="font-display text-lg font-semibold text-[#0b2249]">
                          {m.title}
                        </h3>
                        <span className="text-[11px] font-semibold uppercase tracking-wider text-[#9a6e04]">
                          Ref: {m.standard}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50/70 p-3 text-xs text-slate-700">
                    <strong className="text-[#0b2249]">Typical Before Condition: </strong>
                    {m.beforeState}
                  </div>
                  <p className="mt-4 flex-1 text-sm leading-relaxed text-slate-700">{m.protocol}</p>
                  <div className="mt-5 flex items-center gap-2 border-t border-[#e2dfd7] pt-3 text-xs font-semibold text-[#0b2249]">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#9a6e04]" />
                    Deliverable: {m.output}
                  </div>
                </article>
              );
            })}
          </div>

          <div className="mt-10 overflow-hidden rounded-2xl border border-[#e2dfd7]">
            <div className="bg-[#0b2249] px-5 py-3.5 text-white">
              <h3 className="font-display text-base font-semibold">
                Diagnostic Action Thresholds Used by Our Building Renovation Company
              </h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[760px] text-left text-xs sm:text-sm">
                <thead className="bg-[#f8f7f3] text-[11px] uppercase tracking-wider text-[#0b2249]">
                  <tr>
                    <th className="border-b border-[#e2dfd7] px-4 py-3 font-bold">Test Parameter</th>
                    <th className="border-b border-[#e2dfd7] px-4 py-3 font-bold">Threshold Flag</th>
                    <th className="border-b border-[#e2dfd7] px-4 py-3 font-bold">Structural Risk</th>
                    <th className="border-b border-[#e2dfd7] px-4 py-3 font-bold">
                      Engineered Remediation Path
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#e2dfd7] bg-white">
                  {NDT_THRESHOLD_TABLE.map((row) => (
                    <tr key={row.parameter} className="align-top">
                      <td className="px-4 py-3.5 font-semibold text-[#0b2249]">{row.parameter}</td>
                      <td className="px-4 py-3.5 font-medium text-[#9a6e04]">{row.indicator}</td>
                      <td className="px-4 py-3.5 text-slate-600">{row.risk}</td>
                      <td className="px-4 py-3.5 text-slate-700">{row.action}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* 4. STRUCTURAL STRENGTHENING MATRIX (AFTER STATE) */}
      <section className="bg-[#061124] py-16 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <GsapReveal className="max-w-3xl space-y-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#d4af37]/40 bg-[#d4af37]/10 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-widest text-[#e6c86b]">
              Stage 02 — After State
            </span>
            <h2 className="font-display text-3xl font-semibold text-white sm:text-4xl">
              Structural Strengthening &amp; Vertical Extension Matrix
            </h2>
            <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
              Once diagnostic maps lock real strength values, our structural retrofitting contractor
              selects the least disruptive, highest-margin strengthening method per bay. Notice how
              every decision balances load gain, fire rating, footprint retention, and clean
              sequencing required for live-site commercial building renovation and expansion India.
            </p>
          </GsapReveal>

          <div className="mt-10 overflow-hidden rounded-2xl border border-[#d4af37]/25 bg-[#0b2249]/50">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[920px] text-left text-xs sm:text-sm">
                <thead className="bg-[#0b2249] text-[11px] uppercase tracking-wider text-[#e6c86b]">
                  <tr>
                    <th className="border-b border-white/10 px-4 py-3.5 font-bold">System</th>
                    <th className="border-b border-white/10 px-4 py-3.5 font-bold">
                      Before Defect Addressed
                    </th>
                    <th className="border-b border-white/10 px-4 py-3.5 font-bold">
                      After Load Mechanism
                    </th>
                    <th className="border-b border-white/10 px-4 py-3.5 font-bold">Ref Code</th>
                    <th className="border-b border-white/10 px-4 py-3.5 font-bold">
                      Live-Site Feasibility
                    </th>
                    <th className="border-b border-white/10 px-4 py-3.5 font-bold">Quality Gate</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10">
                  {STRENGTHENING_MATRIX.map((row) => (
                    <tr key={row.method} className="align-top transition-colors hover:bg-white/5">
                      <td className="px-4 py-4 font-semibold text-white">
                        {row.method}
                        <p className="mt-1 text-[11px] font-normal text-[#e6c86b]">{row.note}</p>
                      </td>
                      <td className="px-4 py-4 text-slate-300">{row.defect}</td>
                      <td className="px-4 py-4 text-slate-200">{row.mechanism}</td>
                      <td className="px-4 py-4 font-mono text-[11px] text-[#e6c86b]">{row.code}</td>
                      <td className="px-4 py-4 text-slate-300">{row.liveFeasibility}</td>
                      <td className="px-4 py-4 text-slate-300">{row.gate}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-3">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
              <div className="text-[11px] font-bold uppercase tracking-wider text-[#e6c86b]">
                Composite Jacketing Strategy
              </div>
              <p className="mt-2 text-xs leading-relaxed text-slate-300">
                When adding rooftop plant rooms or upper commercial slabs, our building renovation
                company frequently jackets core basement columns while wrapping upper-level shear
                beams in carbon fiber. This hybrid prescription cuts extra dead load and keeps
                valuable leasable lobby widths intact as a pragmatic commercial renovation contractor
                expects.
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
              <div className="text-[11px] font-bold uppercase tracking-wider text-[#e6c86b]">
                Bonding &amp; Interface Verification
              </div>
              <p className="mt-2 text-xs leading-relaxed text-slate-300">
                No retrofit works unless old and new concrete act monolithically. Our structural
                retrofitting contractor inspects roughened aggregate surfaces, chemical shear
                dowels, epoxy pull-out strength, and shrinkage-compensated grouts before shutter
                closure, preventing slip planes during seismic reversals across North India zones.
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
              <div className="text-[11px] font-bold uppercase tracking-wider text-[#e6c86b]">
                Deflection &amp; Crack-Gauge Tracking
              </div>
              <p className="mt-2 text-xs leading-relaxed text-slate-300">
                During vertical extensions and industrial warehouse FM2 flooring rehabilitation and
                polish cuts adjacent to heavy columns, tell-tale glass gauges and optical survey
                targets remain monitored daily. That real-time instrumentation validates that every
                live-site commercial building renovation and expansion India bay stays strictly
                within allowable drift limits.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. LIVE-SITE PHASING, NOISE, DUST & OPERATIONS PROTOCOL */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <GsapReveal className="max-w-3xl space-y-3">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#d4af37]/40 bg-[#d4af37]/10 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-widest text-[#9a6e04]">
            Zero-Disruption Field Discipline
          </span>
          <h2 className="font-display text-3xl font-semibold text-[#0b2249] sm:text-4xl">
            Live-Site Phasing, Noise, Dust &amp; Safety Protocol Cards
          </h2>
          <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
            Running assets cannot afford dust clouds inside retail galleries, jackhammer noise
            during business hours, or blocked fire stairs. Our commercial renovation contractor team
            enforces six mandatory operating protocols on every live-site commercial building
            renovation and expansion India mandate.
          </p>
        </GsapReveal>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {PHASING_PROTOCOLS.map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.phase}
                className="flex flex-col rounded-2xl border border-[#e2dfd7] bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
              >
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-[#0b2249] px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#e6c86b]">
                    {card.phase}
                  </span>
                  <Icon className="h-5 w-5 text-[#9a6e04]" />
                </div>
                <h3 className="mt-4 font-display text-lg font-semibold text-[#0b2249]">
                  {card.title}
                </h3>
                <p className="mt-2 text-xs font-semibold text-[#9a6e04]">{card.summary}</p>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-700">{card.detail}</p>
              </div>
            );
          })}
        </div>

        <div className="mt-10 rounded-2xl border border-[#e2dfd7] bg-[#0b2249] p-6 text-white sm:p-8">
          <div className="grid items-center gap-6 lg:grid-cols-12">
            <div className="space-y-2 lg:col-span-8">
              <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#e6c86b]">
                Occupant Communication Rhythm
              </div>
              <h3 className="font-display text-xl font-semibold sm:text-2xl">
                Synchronizing Construction Windows with Facility Teams
              </h3>
              <p className="text-sm leading-relaxed text-slate-200">
                Every building renovation company schedule only succeeds when tenants, security
                heads, and warehouse supervisors trust the daily plan. We conduct brief morning
                toolbox talks and weekly look-ahead reviews locking crane drops, noisy-work hours,
                utility shutoffs, and aisle handovers—preventing surprises during complex
                structural retrofitting contractor and industrial warehouse FM2 flooring
                rehabilitation and polish executions.
              </p>
            </div>
            <div className="grid grid-cols-3 gap-3 text-center lg:col-span-4">
              <div className="rounded-xl border border-white/15 bg-white/5 p-3">
                <div className="font-display text-lg font-semibold text-[#e6c86b]">48 hr</div>
                <div className="text-[10px] text-slate-300">Noise Notice Window</div>
              </div>
              <div className="rounded-xl border border-white/15 bg-white/5 p-3">
                <div className="font-display text-lg font-semibold text-[#e6c86b]">Daily</div>
                <div className="text-[10px] text-slate-300">EHS &amp; LOTO Check</div>
              </div>
              <div className="rounded-xl border border-white/15 bg-white/5 p-3">
                <div className="font-display text-lg font-semibold text-[#e6c86b]">100%</div>
                <div className="text-[10px] text-slate-300">PPE Site Mandate</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. FM2 SLAB REHABILITATION & LITHIUM-SILICATE DIAMOND POLISH STEP TRACK */}
      <section className="border-y border-[#e2dfd7] bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <GsapReveal className="max-w-3xl space-y-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#0b2249]/15 bg-[#f8f7f3] px-3.5 py-1 text-[11px] font-semibold uppercase tracking-widest text-[#0b2249]">
              Slab Recovery Track
            </span>
            <h2 className="font-display text-3xl font-semibold text-[#0b2249] sm:text-4xl">
              Industrial Warehouse FM2 Flooring Rehabilitation and Polish Step Track
            </h2>
            <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
              Heavy manufacturing yards and steel distribution hubs cannot tolerate curling joints,
              forklift vibration, or persistent concrete dust. Aamira Infraventure executes a
              repeatable six-step industrial warehouse FM2 flooring rehabilitation and polish process
              engineered to bring tired slabs back to TR34-compliant reliability without halting
              surrounding warehouse aisles.
            </p>
          </GsapReveal>

          <div className="relative mt-10 space-y-5">
            {FM2_STEPS.map((s) => (
              <div
                key={s.step}
                className="grid gap-5 rounded-2xl border border-[#e2dfd7] bg-[#f8f7f3] p-5 sm:p-6 lg:grid-cols-12 lg:items-center"
              >
                <div className="flex items-center gap-4 lg:col-span-4">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#0b2249] font-display text-xl font-bold text-[#e6c86b]">
                    {s.step}
                  </div>
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#9a6e04]">
                      {s.duration}
                    </span>
                    <h3 className="font-display text-lg font-semibold text-[#0b2249]">{s.title}</h3>
                  </div>
                </div>
                <p className="text-sm leading-relaxed text-slate-700 lg:col-span-5">
                  {s.description}
                </p>
                <ul className="space-y-1.5 border-t border-[#e2dfd7] pt-3 lg:col-span-3 lg:border-l lg:border-t-0 lg:pl-5 lg:pt-0">
                  {s.controls.map((c) => (
                    <li key={c} className="flex items-start gap-2 text-xs text-slate-700">
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#9a6e04]" />
                      <span>{c}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-2">
            <div className="rounded-2xl border border-[#e2dfd7] bg-[#f8f7f3] p-5">
              <div className="flex items-center gap-2 text-sm font-semibold text-[#0b2249]">
                <Gauge className="h-4 w-4 text-[#9a6e04]" />
                Why Chemical Densification Beats Thin Coatings
              </div>
              <p className="mt-2 text-xs leading-relaxed text-slate-700">
                Film-forming paints and light acrylic sealers peel rapidly beneath steel coils,
                pallet-jack drags, and tight forklift turning circles. In contrast, penetrating
                lithium-silicate densification applied during industrial warehouse FM2 flooring
                rehabilitation and polish hardens the concrete itself, permanently lowering wear,
                tire marks, and housekeeping labour across active distribution bays.
              </p>
            </div>
            <div className="rounded-2xl border border-[#e2dfd7] bg-[#f8f7f3] p-5">
              <div className="flex items-center gap-2 text-sm font-semibold text-[#0b2249]">
                <Building2 className="h-4 w-4 text-[#9a6e04]" />
                Coordinating Mezzanines &amp; Dock Aprons Simultaneously
              </div>
              <p className="mt-2 text-xs leading-relaxed text-slate-700">
                Warehouses pairing floor upgrades with racking mezzanines or expanded dispatch doors
                benefit from hiring a single building renovation company and structural retrofitting
                contractor. Our engineers verify anchor-bolt shear depth and column pedestal loads
                prior to industrial warehouse FM2 flooring rehabilitation and polish finishing so
                heavy steel legs never crack freshly polished slabs.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 7. REAL PROJECT PROOF SPOTLIGHTS */}
      <section className="bg-[#0b2249] py-16 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <GsapReveal className="max-w-3xl space-y-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#d4af37]/40 bg-[#d4af37]/10 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-widest text-[#e6c86b]">
              Verified Execution Proof
            </span>
            <h2 className="font-display text-3xl font-semibold text-white sm:text-4xl">
              Real Project Spotlights — Active Urban Vault &amp; FM2 Slab Delivery
            </h2>
            <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
              Proof beats claims. Below are two verified engagements demonstrating our precision as
              a building renovation company, commercial renovation contractor, structural
              retrofitting contractor, and specialist industrial warehouse FM2 flooring
              rehabilitation and polish partner.
            </p>
          </GsapReveal>

          <div className="mt-10 grid gap-8 lg:grid-cols-2">
            {/* Proof 1: HSBC Bank Vault Room */}
            <article className="overflow-hidden rounded-3xl border border-[#d4af37]/30 bg-[#061124]">
              <div className="relative h-64 w-full sm:h-72">
                <ArchitecturalFrame
                  src="/images/projects/bank-vault.jpg"
                  alt="Completed high-security HSBC Bank vault room concrete construction at Lajpat Nagar New Delhi by Aamira Infraventure"
                  className="h-full w-full"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="card-scrim absolute inset-0" />
                <div className="absolute left-4 top-4 rounded-full bg-[#d4af37] px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#061124]">
                  Completed Project
                </div>
                <div className="absolute bottom-4 left-5 right-5">
                  <div className="flex items-center gap-1.5 text-[11px] text-[#e6c86b]">
                    <MapPin className="h-3.5 w-3.5" />
                    Lajpat Nagar, New Delhi
                  </div>
                  <h3 className="mt-1 font-display text-2xl font-semibold text-white">
                    HSBC Bank High-Security Vault Room
                  </h3>
                </div>
              </div>
              <div className="space-y-4 p-6">
                <div className="flex flex-wrap gap-2 text-[11px]">
                  <span className="rounded-lg border border-white/15 bg-white/5 px-2.5 py-1 text-slate-200">
                    Client: Raj Wood Interior Ltd.
                  </span>
                  <span className="rounded-lg border border-white/15 bg-white/5 px-2.5 py-1 text-slate-200">
                    End User: HSBC Bank
                  </span>
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="rounded-xl border border-white/10 bg-white/5 p-3">
                    <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      Before Challenge
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-slate-200">
                      Installing a heavily reinforced banking vault inside an active Lajpat Nagar
                      commercial building demanded strict confidentiality, tight logistics, and zero
                      structural vibration damage to adjacent spaces.
                    </p>
                  </div>
                  <div className="rounded-xl border border-[#d4af37]/30 bg-[#d4af37]/10 p-3">
                    <div className="text-[10px] font-bold uppercase tracking-wider text-[#e6c86b]">
                      After Execution
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-slate-100">
                      Dense double-mat steel reinforcement, monolithic high-strength concrete walls
                      and slabs, precision embedded vault-door frame grouting, and fire-rated
                      finishing delivered cleanly inside live-site commercial building renovation and
                      expansion India standards.
                    </p>
                  </div>
                </div>
                <p className="text-xs leading-relaxed text-slate-300">
                  This engagement showcases why banking interior leaders rely on Aamira Infraventure
                  as a trustworthy structural retrofitting contractor and commercial renovation
                  contractor when structural tolerances leave zero room for error.
                </p>
                <Link
                  href="/projects/hsbc-bank-vault-room-lajpat-nagar-delhi"
                  className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#e6c86b] hover:underline"
                >
                  View Full Case Record
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </article>

            {/* Proof 2: LM Steel Warehouse FM2 Flooring */}
            <article className="overflow-hidden rounded-3xl border border-[#d4af37]/30 bg-[#061124]">
              <div className="relative h-64 w-full sm:h-72">
                <ArchitecturalFrame
                  src="/images/projects/warehouse-fm2.jpg"
                  alt="Completed industrial warehouse FM2 flooring rehabilitation and polish work for LM Steel at Ghaziabad Uttar Pradesh"
                  className="h-full w-full"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="card-scrim absolute inset-0" />
                <div className="absolute left-4 top-4 rounded-full bg-[#d4af37] px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#061124]">
                  Completed Project
                </div>
                <div className="absolute bottom-4 left-5 right-5">
                  <div className="flex items-center gap-1.5 text-[11px] text-[#e6c86b]">
                    <MapPin className="h-3.5 w-3.5" />
                    Ghaziabad, Uttar Pradesh
                  </div>
                  <h3 className="mt-1 font-display text-2xl font-semibold text-white">
                    Warehouse Dust-Proof FM2 Flooring &amp; Polish
                  </h3>
                </div>
              </div>
              <div className="space-y-4 p-6">
                <div className="flex flex-wrap gap-2 text-[11px]">
                  <span className="rounded-lg border border-white/15 bg-white/5 px-2.5 py-1 text-slate-200">
                    Client: LM Steel
                  </span>
                  <span className="rounded-lg border border-white/15 bg-white/5 px-2.5 py-1 text-slate-200">
                    Spec: TR34 FM2 Tolerance
                  </span>
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="rounded-xl border border-white/10 bg-white/5 p-3">
                    <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      Before Challenge
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-slate-200">
                      Heavy steel warehousing requires high point-load resistance without edge
                      spalling, slab curling, surface dusting, or undulations that damage forklift
                      bearings and racking verticality.
                    </p>
                  </div>
                  <div className="rounded-xl border border-[#d4af37]/30 bg-[#d4af37]/10 p-3">
                    <div className="text-[10px] font-bold uppercase tracking-wider text-[#e6c86b]">
                      After Execution
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-slate-100">
                      Controlled-shrinkage pours with armored construction joints, dowel-bar load
                      transfer, laser flatness checks to TR34 FM2 tolerances, silicate chemical
                      densification, and multi-grit diamond mirror polish.
                    </p>
                  </div>
                </div>
                <p className="text-xs leading-relaxed text-slate-300">
                  Every detail reflects our repeatable industrial warehouse FM2 flooring
                  rehabilitation and polish discipline—delivering bright, dust-free floors built for
                  sustained heavy industrial movement.
                </p>
                <Link
                  href="/projects/warehouse-fm2-flooring-polish-work"
                  className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#e6c86b] hover:underline"
                >
                  View Full Case Record
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </article>
          </div>

          <div className="mt-8 rounded-2xl border border-white/15 bg-white/5 p-5 text-xs leading-relaxed text-slate-200 sm:text-sm">
            <strong className="text-[#e6c86b]">Additional Verified Portfolio Depth: </strong>
            Beyond retrofit vaults and warehouse flooring, Aamira Infraventure has completed civil
            and plumbing works for Seth MR Jaipuriya School, Gomati Nagar, Lucknow (client: Raj Wood
            Interior Ltd.), 100mm DI water supply pipelines under JJM in Faridabad (Sarvo
            Technologies Limited), and multi-specialty hospitals in Bihar—RS Healthcare (UG+6
            Aurangabad, Completed; G+5 Dehri-on-Son, Ongoing) and Shalyam Hospital (G+3 Gopalganj,
            Completed). Ongoing hospitality execution includes The Grand Dreams (GD Hotel,
            Kapashera, Delhi) for AroraCrest Holdings.
          </div>
        </div>
      </section>

      {/* 8. FACADE ACP / DGU MODERNIZATION TABLE */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <GsapReveal className="max-w-3xl space-y-3">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#d4af37]/40 bg-[#d4af37]/10 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-widest text-[#9a6e04]">
            Envelope Recovery
          </span>
          <h2 className="font-display text-3xl font-semibold text-[#0b2249] sm:text-4xl">
            Facade ACP, Structural Glazing &amp; DGU Modernization Table
          </h2>
          <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
            Upgrading ageing commercial exteriors raises lease appeal, slashes solar cooling loads,
            and stops monsoon leaks behind tired plaster. Our commercial renovation contractor team
            pairs structural bracket pull-testing with clean scaffolding choreography during
            live-site commercial building renovation and expansion India facade retrofits.
          </p>
        </GsapReveal>

        <div className="mt-10 overflow-hidden rounded-2xl border border-[#e2dfd7] bg-white shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[900px] text-left text-xs sm:text-sm">
              <thead className="bg-[#0b2249] text-[11px] uppercase tracking-wider text-[#e6c86b]">
                <tr>
                  <th className="px-4 py-3.5 font-bold">Envelope System</th>
                  <th className="px-4 py-3.5 font-bold">Legacy Before Defect</th>
                  <th className="px-4 py-3.5 font-bold">Modernized Upgrade Spec</th>
                  <th className="px-4 py-3.5 font-bold">Performance Objective</th>
                  <th className="px-4 py-3.5 font-bold">Sub-Frame / Anchor</th>
                  <th className="px-4 py-3.5 font-bold">Maintenance Cycle</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e2dfd7]">
                {FACADE_UPGRADES.map((row) => (
                  <tr key={row.system} className="align-top hover:bg-[#f8f7f3]/70">
                    <td className="px-4 py-4 font-semibold text-[#0b2249]">{row.system}</td>
                    <td className="px-4 py-4 text-slate-600">{row.defect}</td>
                    <td className="px-4 py-4 text-slate-700">{row.upgrade}</td>
                    <td className="px-4 py-4 font-medium text-[#9a6e04]">{row.objective}</td>
                    <td className="px-4 py-4 text-slate-700">{row.anchor}</td>
                    <td className="px-4 py-4 text-slate-600">{row.cycle}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <p className="mt-5 text-xs leading-relaxed text-slate-600 sm:text-sm">
          Before anchoring any new cladding grid onto masonry or old slab edges, our structural
          retrofitting contractor conducts chemical anchor pull-out verification and checks parapet
          cantilever stability. Installing facade upgrades alongside interior MEP work enables a
          single building renovation company to coordinate scaffold access, window glazing seals,
          and rain-screen drainage without overlapping contractor blame.
        </p>
      </section>

      {/* 9. WATERPROOFING & TERRACE MEMBRANE REPAIR GUIDE */}
      <section className="border-y border-[#e2dfd7] bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <GsapReveal className="max-w-3xl space-y-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#0b2249]/15 bg-[#f8f7f3] px-3.5 py-1 text-[11px] font-semibold uppercase tracking-widest text-[#0b2249]">
              Moisture Defense
            </span>
            <h2 className="font-display text-3xl font-semibold text-[#0b2249] sm:text-4xl">
              Waterproofing, Terrace Membrane &amp; Basement Repair Guide
            </h2>
            <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
              Unchecked seepage destroys rebar reinforcement years before mechanical wear becomes
              visible. Every building renovation company diagnosis includes moisture tracing across
              terraces, sunken washrooms, lift pits, expansion joints, and facade ledges so water
              paths are permanently sealed ahead of aesthetic finishing.
            </p>
          </GsapReveal>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {WATERPROOFING_SYSTEMS.map((wp) => {
              const Icon = wp.icon;
              return (
                <div
                  key={wp.title}
                  className="rounded-2xl border border-[#e2dfd7] bg-[#f8f7f3] p-6"
                >
                  <div className="flex items-start gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0b2249] text-[#e6c86b]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-display text-lg font-semibold text-[#0b2249]">
                        {wp.title}
                      </h3>
                      <div className="text-[11px] font-semibold uppercase tracking-wider text-[#9a6e04]">
                        {wp.zone}
                      </div>
                    </div>
                  </div>
                  <p className="mt-4 text-xs font-semibold text-[#0b2249]">System Spec: {wp.spec}</p>
                  <p className="mt-2 text-sm leading-relaxed text-slate-700">{wp.protocol}</p>
                </div>
              );
            })}
          </div>

          <div className="mt-8 rounded-2xl border border-[#d4af37]/35 bg-[#f8f7f3] p-5 text-xs leading-relaxed text-slate-700 sm:text-sm">
            <strong className="text-[#0b2249]">Ponding Test Sign-Off Rule: </strong>
            Whether executed during a monsoon recovery package by our commercial renovation
            contractor crew or alongside slab extensions on a live-site commercial building
            renovation and expansion India mandate, no waterproofing layer receives tiles, screed, or
            false ceilings until a documented 48-hour ponding hold confirms zero moisture migration
            across the soffit below.
          </div>
        </div>
      </section>

      {/* 10. SECTOR-SPECIFIC RETROFIT PLAYBOOKS */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <GsapReveal className="max-w-3xl space-y-3">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#d4af37]/40 bg-[#d4af37]/10 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-widest text-[#9a6e04]">
            Asset-Specific Delivery
          </span>
          <h2 className="font-display text-3xl font-semibold text-[#0b2249] sm:text-4xl">
            Renovation Playbooks by Building Category
          </h2>
          <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
            Every asset class balances downtime, security, heavy loading, and code compliance
            differently. Here is how our structural retrofitting contractor and commercial
            renovation contractor teams tailor execution across four core Indian building segments.
          </p>
        </GsapReveal>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {SECTOR_PLAYBOOKS.map((sec) => (
            <div
              key={sec.title}
              className="flex flex-col rounded-2xl border border-[#e2dfd7] bg-white p-6 shadow-sm"
            >
              <span className="w-fit rounded-full bg-[#d4af37]/15 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#9a6e04]">
                {sec.tag}
              </span>
              <h3 className="mt-3 font-display text-xl font-semibold text-[#0b2249]">
                {sec.title}
              </h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-700">
                {sec.text}
                {sec.linkHref && sec.linkText ? (
                  <>
                    <Link href={sec.linkHref} className="font-semibold text-[#0b2249] underline decoration-[#d4af37] underline-offset-4 hover:text-[#9a6e04]">
                      {sec.linkText}
                    </Link>
                    {sec.afterLink}
                  </>
                ) : null}
              </p>
              <ul className="mt-5 space-y-2 border-t border-[#e2dfd7] pt-4">
                {sec.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-2 text-xs text-slate-700">
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#9a6e04]" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Regional Corridors Editorial Strip */}
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {RETROFIT_CORRIDORS.map((rc) => (
            <div
              key={rc.region}
              className="rounded-2xl border border-[#e2dfd7] bg-white p-6 shadow-sm"
            >
              <div className="text-[11px] font-bold uppercase tracking-wider text-[#9a6e04]">
                {rc.cities}
              </div>
              <h3 className="mt-1 font-display text-lg font-semibold text-[#0b2249]">
                {rc.region}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-700">{rc.text}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {BOQ_EVALUATION_CARDS.map((card) => (
            <div
              key={card.title}
              className="rounded-2xl border border-[#d4af37]/30 bg-white p-5"
            >
              <h3 className="font-display text-base font-semibold text-[#0b2249]">
                {card.title}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-700">{card.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 11. COST-CONTROL & CHANGE-ORDER LEDGER */}
      <section className="bg-[#061124] py-16 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <GsapReveal className="max-w-3xl space-y-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#d4af37]/40 bg-[#d4af37]/10 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-widest text-[#e6c86b]">
              Financial Discipline
            </span>
            <h2 className="font-display text-3xl font-semibold text-white sm:text-4xl">
              Renovation Cost-Control &amp; Change-Order Governance Ledger
            </h2>
            <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
              Retrofits carry higher discovery uncertainty than greenfield plots. Rather than quoting
              arbitrary flat rates that invite mid-project disputes, our building renovation company
              protects owner budgets through a transparent measurement ledger built around verified
              field discovery and written variation sign-offs.
            </p>
          </GsapReveal>

          <div className="mt-10 overflow-hidden rounded-2xl border border-[#d4af37]/25 bg-[#0b2249]/40">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[880px] text-left text-xs sm:text-sm">
                <thead className="bg-[#0b2249] text-[11px] uppercase tracking-wider text-[#e6c86b]">
                  <tr>
                    <th className="px-4 py-3.5 font-bold">Ledger Category</th>
                    <th className="px-4 py-3.5 font-bold">Measurement Basis</th>
                    <th className="px-4 py-3.5 font-bold">Variance Trigger</th>
                    <th className="px-4 py-3.5 font-bold">Mitigation Control</th>
                    <th className="px-4 py-3.5 font-bold">Audit Evidence</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10">
                  {COST_CONTROL_LEDGER.map((row) => (
                    <tr key={row.item} className="align-top hover:bg-white/5">
                      <td className="px-4 py-4 font-semibold text-white">{row.item}</td>
                      <td className="px-4 py-4 text-slate-300">{row.basis}</td>
                      <td className="px-4 py-4 text-amber-200">{row.trigger}</td>
                      <td className="px-4 py-4 text-slate-200">{row.control}</td>
                      <td className="px-4 py-4 text-slate-300">{row.audit}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-3">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
              <FileCheck2 className="h-5 w-5 text-[#e6c86b]" />
              <h3 className="mt-3 font-display text-base font-semibold text-white">
                Transparent Unit-Rate BOQ
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-300">
                Every structural retrofitting contractor package splits NDT diagnostics, strip-out,
                jacketing, FRP sheets, waterproofing, and finishes into clear measurable items so
                owners verify exact quantities without bundled ambiguity.
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
              <ShieldCheck className="h-5 w-5 text-[#e6c86b]" />
              <h3 className="mt-3 font-display text-base font-semibold text-white">
                Zero Surprise Extra Claims
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-300">
                On live-site commercial building renovation and expansion India engagements, written
                change requests accompanied by site photos and lab reports must clear client
                approval prior to executing non-tendered items.
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
              <Sparkles className="h-5 w-5 text-[#e6c86b]" />
              <h3 className="mt-3 font-display text-base font-semibold text-white">
                Lifecycle TCO Optimization
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-300">
                Choosing durable lithium-silicate treatments on industrial warehouse FM2 flooring
                rehabilitation and polish or Low-E DGU glazing reduces recurring annual repair and
                energy expenditure over cosmetic short-term fixes.
              </p>
            </div>
          </div>

          {/* 65-Point Diagnostic Before/After Sign-Off Register */}
          <div className="mt-12 overflow-hidden rounded-2xl border border-[#d4af37]/30 bg-[#0b2249]/40">
            <div className="flex flex-wrap items-center justify-between gap-2 bg-[#0b2249] px-5 py-3.5">
              <h3 className="font-display text-base font-semibold text-white">
                95-Point Diagnostic Before / After Sign-Off Register
              </h3>
              <span className="font-mono text-[10px] uppercase tracking-wider text-[#e6c86b]">
                IS 15988 • TR34 FM2 • NBC
              </span>
            </div>
            <div className="grid gap-px bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
              {[...DIAGNOSTIC_SIGN_OFF_LEDGER, ...EXTRA_SIGN_OFF_ROWS].map((row) => (
                <div key={row.id} className="bg-[#061124] p-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] font-bold text-[#e6c86b]">
                      {row.id}
                    </span>
                    <span className="rounded bg-white/10 px-1.5 py-0.5 text-[10px] font-semibold text-slate-200">
                      {row.ref}
                    </span>
                  </div>
                  <div className="mt-1.5 text-xs font-semibold text-white">{row.gate}</div>
                  <div className="mt-1 text-[10px] leading-relaxed text-slate-400">
                    {row.owners}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 12. DIAGNOSTIC FAQS + INLINE CONSULTATION FORM */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#d4af37]/40 bg-[#d4af37]/10 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-widest text-[#9a6e04]">
              Engineering FAQs
            </span>
            <h2 className="mt-3 font-display text-3xl font-semibold text-[#0b2249] sm:text-4xl">
              Renovation, Retrofitting &amp; FM2 Slab Questions Answered
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              Clear answers covering NDT testing, vertical additions, night-shift live-site
              protocols, and warehouse flooring polish standards across India.
            </p>

            <div className="mt-8 space-y-3">
              {FAQS.map((faq, idx) => (
                <details
                  key={faq.question}
                  open={idx === 0}
                  className="group rounded-2xl border border-[#e2dfd7] bg-white open:border-[#d4af37]/60 open:shadow-sm"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-left text-sm font-semibold text-[#0b2249]">
                    <span>{faq.question}</span>
                    <ChevronDown className="h-4 w-4 shrink-0 text-[#9a6e04] transition-transform group-open:rotate-180" />
                  </summary>
                  <div className="border-t border-[#e2dfd7] px-5 py-4 text-sm leading-relaxed text-slate-700">
                    {faq.answer}
                  </div>
                </details>
              ))}
            </div>
          </div>

          <div id="diagnostic-consultation" className="lg:col-span-5">
            <div className="rounded-3xl border border-[#e2dfd7] bg-white p-6 shadow-lg lg:sticky lg:top-24 sm:p-8">
              <div className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#9a6e04]">
                Schedule Site Assessment
              </div>
              <h3 className="mt-2 font-display text-2xl font-semibold text-[#0b2249]">
                Book a Diagnostic Walk-Through
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-600">
                Share your building configuration, live-site operating hours, or warehouse slab
                condition. Our Gurugram engineering desk responds within 1 business day for
                building renovation company, structural retrofitting contractor, commercial
                renovation contractor, live-site commercial building renovation and expansion India,
                and industrial warehouse FM2 flooring rehabilitation and polish inquiries.
              </p>
              <div className="mt-6">
                <QuoteForm compact formType="Renovation & Retrofitting Page Form" />
              </div>
              <div className="mt-5 rounded-xl border border-[#e2dfd7] bg-[#f8f7f3] p-4 text-xs text-slate-700">
                <div className="font-semibold text-[#0b2249]">Direct Engineering Desk</div>
                <p className="mt-1">
                  SF-328, Tower A, Ansal's Corporate Plaza, Palam Vihar, Gurugram, Haryana – 122017
                </p>
                <p className="mt-1 font-medium text-[#0b2249]">
                  {COMPANY.phoneDisplay} • {COMPANY.emailPrimary}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <SharedCTA
        eyebrow="DIAGNOSTIC RENOVATION & RETROFITTING"
        heading="Extend Structural Life Without Halting Daily Operations."
        description="Speak with Aamira Infraventure's building renovation company and structural retrofitting contractor team for live-site commercial building renovation and expansion India or industrial warehouse FM2 flooring rehabilitation and polish."
        primaryLabel="Request Diagnostic Audit"
        primaryHref="/contact-us"
        secondaryLabel="View Completed Work"
        secondaryHref="/projects"
      />
    </main>
  );
}
