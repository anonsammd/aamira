import Link from "next/link";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  ClipboardCheck,
  FileCheck2,
  FlaskConical,
  HardHat,
  Layers,
  MapPin,
  Scale,
  ShieldCheck,
  Wrench,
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

const PAGE_PATH = "/our-services/design-and-build";
const PAGE_IMAGE = "/images/services/design-and-build.jpg";

const TARGET_KEYWORDS = [
  "turnkey construction company in India",
  "EPC contractor India",
  "design and build company",
  "single window design and build EPC contractors India",
  "fixed price turnkey civil and MEP contractor India",
] as const;

export const metadata = buildMetadata({
  title: "Design & Build EPC & Turnkey Contractor India | Aamira",
  description:
    "Single-window design and build EPC contractor India delivering fixed-price turnkey civil, PEB, and MEP projects with IS code QA/QC governance.",
  path: PAGE_PATH,
  ogImage: PAGE_IMAGE,
  imageAlt:
    "Aamira Infraventure turnkey design and build EPC construction delivery in India",
  keywords: [...TARGET_KEYWORDS],
});

interface ComparisonRow {
  parameter: string;
  epcModel: string;
  itemRateModel: string;
  riskWinner: string;
}

const COMPARISON_ROWS: ComparisonRow[] = [
  {
    parameter: "Contractual Accountability",
    epcModel:
      "A turnkey construction company in India signs one performance deed covering architectural coordination, RCC frame, PEB steel, finishes, and MEP handover with zero blame transfer.",
    itemRateModel:
      "Owner referees separate civil, plumbing, electrical, HVAC, and glazing vendors when schedule slips appear; unlike single window design and build EPC contractors India, no prime builder owns total handover.",
    riskWinner: "Single Owner Point",
  },
  {
    parameter: "Price Certainty & Budget Lock",
    epcModel:
      "A fixed price turnkey civil and MEP contractor India freezes specification-linked rates pre-excavation so capital exposure stays predictable through commissioning.",
    itemRateModel:
      "Final outlay floats with re-measured quantities, site extras, and rate escalations that an accountable EPC contractor India absorbs inside locked baselines.",
    riskWinner: "Locked Commercials",
  },
  {
    parameter: "Drawing & Design Ownership",
    epcModel:
      "A dedicated design and build company integrates GFC structural sheets, sleeve layouts, and shaft geometry before shuttering reaches the slab deck.",
    itemRateModel:
      "Piecemeal consultant drawings trigger mid-pour revisions and core-cutting waste avoided by a turnkey construction company in India.",
    riskWinner: "Zero Design Gap",
  },
  {
    parameter: "MEP & Structural Clash Resolution",
    epcModel:
      "Experienced single window design and build EPC contractors India coordinate beam drops, chiller risers, fire mains, and cable trays inside one pre-build clash ledger.",
    itemRateModel:
      "Late utility trades chisel cured shear zones and drop ceilings—issues prevented upfront by a fixed price turnkey civil and MEP contractor India.",
    riskWinner: "Pre-Built Coordination",
  },
  {
    parameter: "Schedule & Critical Path Control",
    epcModel:
      "One EPC contractor India schedules transformers, lifts, AHUs, PEB plates, and glazing alongside daily concrete pours on one critical path.",
    itemRateModel:
      "Sequential tendering leaves completed RCC slabs idle while sub-vendors finalize shop sheets, unlike an integrated design and build company.",
    riskWinner: "Compressed Timeline",
  },
  {
    parameter: "Change Order Exposure",
    epcModel:
      "A disciplined turnkey construction company in India restricts variations to signed client scope revisions backed by rate analysis.",
    itemRateModel:
      "Drawing mismatches and omitted trims fuel extra-item bills rarely seen under single window design and build EPC contractors India.",
    riskWinner: "Controlled Variations",
  },
  {
    parameter: "Subcontractor Insolvency Risk",
    epcModel:
      "A fixed price turnkey civil and MEP contractor India shields the promoter from trade vendor defaults; replacement sits with the prime builder.",
    itemRateModel:
      "Mid-stream trade exits impose re-tendering delays and warranty voids rarely borne under a seasoned EPC contractor India.",
    riskWinner: "Prime Indemnity",
  },
  {
    parameter: "Material Make & Brand Parity",
    epcModel:
      "A BIS-focused design and build company embeds approved make annexures for cement, Fe-550D rebar, switchgear, pipes, and paints in the contract.",
    itemRateModel:
      "Generic descriptions invite substitutions unless audited daily; a turnkey construction company in India locks brand parity from day one.",
    riskWinner: "Specification Lock",
  },
  {
    parameter: "QA/QC Laboratory Integration",
    epcModel:
      "Leading single window design and build EPC contractors India run site cube tanks, slump cones, and NABL lab testing before every critical pour.",
    itemRateModel:
      "Split contractors pass testing laterally, leaving gaps avoided under a fixed price turnkey civil and MEP contractor India.",
    riskWinner: "Unified Test Trail",
  },
  {
    parameter: "EHS & Statutory Liability",
    epcModel:
      "An accountable EPC contractor India appoints safety marshals covering scaffolding, shoring, hot-work permits, LOTO, and crane lifting plans.",
    itemRateModel:
      "Competing site supervisors blur safety ownership compared with one unified design and build company.",
    riskWinner: "Unified Safety Deed",
  },
  {
    parameter: "Defect Liability Warranty",
    epcModel:
      "A turnkey construction company in India consolidates post-handover rectification under one retention-backed warranty desk covering leaks and MEP balance.",
    itemRateModel:
      "Seepage or pump trips spark circular blame across applicators and plumbers—eliminated by single window design and build EPC contractors India.",
    riskWinner: "Single DLP Desk",
  },
  {
    parameter: "Cashflow & Milestone Billing",
    epcModel:
      "A fixed price turnkey civil and MEP contractor India links invoices to verified stage gates such as plinth, roof slab, and hydro-test passes.",
    itemRateModel:
      "Owners audit dozens of overlapping measurement books fortnightly, unlike clean stage billing from an EPC contractor India.",
    riskWinner: "Stage-Gate Clarity",
  },
  {
    parameter: "Value Engineering Incentives",
    epcModel:
      "A mature design and build company optimizes column grids, footing depths, slabs, and glazing ratios early for lower lifecycle operating cost.",
    itemRateModel:
      "Volume-based billing rewards heavier steel and thicker concrete rather than lean design from a turnkey construction company in India.",
    riskWinner: "TCO Optimization",
  },
  {
    parameter: "Commissioning & Testing Ownership",
    epcModel:
      "Trusted single window design and build EPC contractors India execute DG black-start runs, hydrant pressure tests, and HVAC balancing as one sign-off.",
    itemRateModel:
      "Isolated vendor tests miss cross-system fire and lift interlocks covered by a fixed price turnkey civil and MEP contractor India.",
    riskWinner: "Integrated Startup",
  },
  {
    parameter: "Statutory Approval Alignment",
    epcModel:
      "An experienced EPC contractor India builds NBC 2016 setbacks, fire turning radii, refuge zones, and rainwater shafts straight into execution drawings.",
    itemRateModel:
      "Late fire or municipal reviews trigger demolitions avoided by hiring a design and build company early.",
    riskWinner: "NOC Readiness",
  },
  {
    parameter: "Internal Management Bandwidth",
    epcModel:
      "Delegating execution to a turnkey construction company in India lets hospital boards and hotel founders focus on licensing and operations.",
    itemRateModel:
      "Promoters staff large internal billing and supervision teams to align separate trades—workload consolidated by single window design and build EPC contractors India.",
    riskWinner: "Executive Focus",
  },
];

interface PhaseItem {
  step: string;
  phase: string;
  owner: string;
  durationDriver: string;
  summary: string;
  riskTransferred: string;
  deliverables: string[];
}

const PHASE_TIMELINE: PhaseItem[] = [
  {
    step: "01",
    phase: "Feasibility, Geotechnical & Site Baseline",
    owner: "Shared Client + EPC Desk",
    durationDriver: "Boreholes, DGPS & municipal zoning check",
    summary:
      "A turnkey construction company in India opens with IS 1892 soil boreholes, water-table logging, and DGPS contours. Early input from an EPC contractor India and design and build company stops soft-soil redesigns before mobilization—hallmark rigor of single window design and build EPC contractors India and a fixed price turnkey civil and MEP contractor India.",
    riskTransferred: "Subsurface assumption & boundary alignment risk",
    deliverables: [
      "Soil bearing capacity & liquefaction report",
      "Topographic survey with invert levels",
      "NBC 2016 setback & fire-access sketch",
    ],
  },
  {
    step: "02",
    phase: "Schematic Architecture & Integrated MEP Strategy",
    owner: "Design and Build Company Lead",
    durationDriver: "Functional briefs & equipment sizing",
    summary:
      "Acting as a design and build company, we pair floor-plate logic with vertical shafts and chiller risers. Single window design and build EPC contractors India size substations and STP tanks alongside columns; a turnkey construction company in India, EPC contractor India, and fixed price turnkey civil and MEP contractor India freeze clearance envelopes together.",
    riskTransferred: "Spatial inefficiency & shaft-shortage risk",
    deliverables: [
      "Coordinated GA plans & column matrix",
      "Electrical, HVAC, fire & plumbing loads",
      "Envelope U-value & rainwater concept",
    ],
  },
  {
    step: "03",
    phase: "GFC Drawings, Locked BOQ & Specification Freeze",
    owner: "Fixed Price Contract Desk",
    durationDriver: "Peer review & brand annexure sign-off",
    summary:
      "A fixed price turnkey civil and MEP contractor India converts design intent into BBS sheets, sleeve drawings, and a locked BOQ. Fixing makes and concrete mixes mirrors how an EPC contractor India, turnkey construction company in India, design and build company, and single window design and build EPC contractors India stop pricing drift.",
    riskTransferred: "Quantity overrun & specification ambiguity risk",
    deliverables: [
      "IS 456 / IS 1893 / IS 13920 GFC sets",
      "Approved brand & make matrix",
      "Stage-gate milestone billing schedule",
    ],
  },
  {
    step: "04",
    phase: "Excavation, Shoring & Seismic Substructure",
    owner: "EPC Contractor India Field Team",
    durationDriver: "Foundation type & groundwater control",
    summary:
      "Field crews from an EPC contractor India execute shoring, PCC blinding, anti-termite sprays, raft steel, and crystalline waterproofing. A turnkey construction company in India checks slump and cover blocks while the design and build company, single window design and build EPC contractors India, and fixed price turnkey civil and MEP contractor India log every basement pour.",
    riskTransferred: "Excavation stability, dewatering & concrete strength risk",
    deliverables: [
      "Plinth-level survey verification",
      "7-day & 28-day IS 516 cube reports",
      "Basement waterproofing ponding log",
    ],
  },
  {
    step: "05",
    phase: "Superstructure RCC, PEB Frames & Building Envelope",
    owner: "Design and Build Company Structural Crew",
    durationDriver: "Floor count, steel tonnage & facade complexity",
    summary:
      "Raising seismic RCC towers or IS 800 PEB portals, a design and build company drives formwork cycles, AAC blocks, and curtain-wall anchors together. Single window design and build EPC contractors India embed slab sleeves early, while a turnkey construction company in India, EPC contractor India, and fixed price turnkey civil and MEP contractor India verify weld NDT.",
    riskTransferred: "Structural deflection, plumbness & facade leakage risk",
    deliverables: [
      "Fe-550D MTC & lap-zone logs",
      "PEB weld NDT & bolt-torque sheets",
      "Glazing water-spray test records",
    ],
  },
  {
    step: "06",
    phase: "MEP First-Fix, Heavy Equipment & Second-Fix",
    owner: "Fixed Price MEP Integration Team",
    durationDriver: "Transformer, lift & AHU lead times",
    summary:
      "A fixed price turnkey civil and MEP contractor India drives sprinklers, chilled-water risers, GI ducts, LT cables, medical gas loops, and STP skids concurrently. One director resolves plenum clashes fast—the edge delivered by a turnkey construction company in India, EPC contractor India, design and build company, and single window design and build EPC contractors India.",
    riskTransferred: "Inter-trade interference & equipment lead-time risk",
    deliverables: [
      "Hydro-static & pneumatic test charts",
      "Cable tray & earth-pit resistance logs",
      "Fire-pump & alarm loop check",
    ],
  },
  {
    step: "07",
    phase: "Architectural Finishes, Flooring & Interior Fit-Out",
    owner: "Turnkey Finishing Division",
    durationDriver: "Cleanroom, hospitality or industrial spec",
    summary:
      "Finish durability defines a turnkey construction company in India delivering TR34 FM2 floors, hospital epoxy coving, banquet acoustics, and vault liners. Each substrate moisture check is signed off jointly by the EPC contractor India, design and build company, single window design and build EPC contractors India, and fixed price turnkey civil and MEP contractor India.",
    riskTransferred: "Finish adhesion, flatness & moisture-blistering risk",
    deliverables: [
      "FM2 floor flatness survey report",
      "Substrate moisture logs pre-flooring",
      "Room mock-up & sample sign-offs",
    ],
  },
  {
    step: "08",
    phase: "Testing, Commissioning, As-Built & DLP Handover",
    owner: "Single Window Handover Cell",
    durationDriver: "Snag closure & statutory inspection slot",
    summary:
      "Single window design and build EPC contractors India run integrated DG, UPS, HVAC, pressurization, and hydrant tests before joint snag walks. A reliable design and build company, turnkey construction company in India, EPC contractor India, and fixed price turnkey civil and MEP contractor India warranty desk deliver O&M manuals and staff training.",
    riskTransferred: "Startup failure, missing documentation & warranty gap risk",
    deliverables: [
      "CAD as-built civil & MEP drawings",
      "O&M manuals, warranties & test sheets",
      "Zero-pending snag & DLP schedule",
    ],
  },
];

interface LedgerItem {
  code: string;
  discipline: string;
  standard: string;
  interfaceFocus: string;
  verificationGate: string;
}

const INTEGRATION_LEDGER: LedgerItem[] = [
  {
    code: "INT-01",
    discipline: "Seismic RCC Frame & Shear Core",
    standard: "IS 456 / IS 1893 / IS 13920",
    interfaceFocus:
      "A turnkey construction company in India locks joint confinement, couplers, and pit waterproofing pre-tying with single window design and build EPC contractors India sign-off.",
    verificationGate: "Bar-bending checklist & pour card",
  },
  {
    code: "INT-02",
    discipline: "PEB Portal Frames & Crane Girders",
    standard: "IS 800 / IS 875 / AWS D1.1",
    interfaceFocus:
      "An EPC contractor India aligns anchor templates with civil pedestals so rafters land true under fixed price turnkey civil and MEP contractor India tolerances.",
    verificationGate: "Total-station bolt & DPT weld log",
  },
  {
    code: "INT-03",
    discipline: "Industrial FM2 Superflat Slabs",
    standard: "TR34 (4th Ed.) / IS 516",
    interfaceFocus:
      "One design and build company coordinates sub-base compaction, armour joints, and laser screeds alongside a turnkey construction company in India QC audit.",
    verificationGate: "Property F/E flatness & cube log",
  },
  {
    code: "INT-04",
    discipline: "HT/LT Substation, DG & Busduct Risers",
    standard: "IS 732 / IS 3043 / CEA Regs",
    interfaceFocus:
      "Single window design and build EPC contractors India size transformer trenches and earthing grids early with EPC contractor India drawing control.",
    verificationGate: "Megger, earth-ohm & load-bank test",
  },
  {
    code: "INT-05",
    discipline: "HVAC Chillers, VRF & Treated Fresh Air",
    standard: "ASHRAE / NBC 2016 Part 8",
    interfaceFocus:
      "A fixed price turnkey civil and MEP contractor India freezes slab sleeves, AHU pads, and condensate traps before soffit framing by the design and build company.",
    verificationGate: "Duct leak & CFM balancing test",
  },
  {
    code: "INT-06",
    discipline: "Fire Fighting, Hydrants & Sprinklers",
    standard: "NBC 2016 Part 4 / IS 2189 / IS 3844",
    interfaceFocus:
      "A turnkey construction company in India aligns hydrant rings, booster risers, and pressurization fans with single window design and build EPC contractors India NOC packs.",
    verificationGate: "1.5x pressure hold & jockey test",
  },
  {
    code: "INT-07",
    discipline: "Plumbing, DI Mains & STP / ETP Loops",
    standard: "IS 1172 / IS 1239 / IS 8329",
    interfaceFocus:
      "An EPC contractor India grades basement sumps to outfalls while isolating drinking loops under fixed price turnkey civil and MEP contractor India control.",
    verificationGate: "Hydro-test & gravity slope log",
  },
  {
    code: "INT-08",
    discipline: "Healthcare Medical Gas & Cleanroom OT",
    standard: "HTM 02-01 / NABH Guidelines",
    interfaceFocus:
      "A specialized design and build company routes copper manifolds, laminar plenums, and antistatic floors overseen by a turnkey construction company in India lead.",
    verificationGate: "Purity, particulate & decay test",
  },
  {
    code: "INT-09",
    discipline: "Facade Glazing, ACP & Thermal Envelope",
    standard: "IS 875 Part 3 / ASTM E1105",
    interfaceFocus:
      "Single window design and build EPC contractors India cast embed plates into slab edges matched to EPC contractor India wind-load calculations.",
    verificationGate: "Silicone & hose-spray leak test",
  },
  {
    code: "INT-10",
    discipline: "Waterproofing & Wet-Area Membranes",
    standard: "IS 2645 / IS 1322 / NBC 2016",
    interfaceFocus:
      "A fixed price turnkey civil and MEP contractor India seals sunken collars, parapets, and joints inside one design and build company leak warranty.",
    verificationGate: "72-hour ponding & IR check",
  },
  {
    code: "INT-11",
    discipline: "ELV, CCTV, Access Control & BMS",
    standard: "IS 732 / TIA-568 / NBC Part 8",
    interfaceFocus:
      "Our turnkey construction company in India separates data trays from power risers with single window design and build EPC contractors India UPS sizing.",
    verificationGate: "Loop & BMS interlock test",
  },
  {
    code: "INT-12",
    discipline: "Acoustics, False Ceiling & Security Lining",
    standard: "IS 8092 / NBC Part 8 Sec 4",
    interfaceFocus:
      "An attentive EPC contractor India aligns baffles, VCD hatches, and vault liners inside fixed price turnkey civil and MEP contractor India ceiling grids.",
    verificationGate: "Acoustic & access-hatch audit",
  },
];

const BOQ_PILLARS = [
  {
    title: "Baseline Specification Lock",
    body: "A turnkey construction company in India freezes cement grade, rebar strength, pipe schedule, and paint microns—eliminating disputes with any EPC contractor India or design and build company.",
  },
  {
    title: "Approved Brand & Make Annexure",
    body: "Our design and build company lists primary BIS makers across steel, switchgear, chillers, and pumps. Single window design and build EPC contractors India forbid unapproved swaps.",
  },
  {
    title: "Zero-Surprise Deviation Protocol",
    body: "A fixed price turnkey civil and MEP contractor India issues numbered variation sheets showing quantity and time deltas before crews alter any turnkey construction company in India front.",
  },
  {
    title: "Measurement Parity Under IS 1200",
    body: "Quantities follow IS 1200 deduction norms so every turnkey construction company in India, EPC contractor India, and single window design and build EPC contractors India bill matches drawings.",
  },
  {
    title: "Stage-Gate Milestone Billing",
    body: "An accountable EPC contractor India ties releases to raft pours, roof slabs, and hydro-tests so a fixed price turnkey civil and MEP contractor India bills solely earned value.",
  },
  {
    title: "Provisional Sum Ring-Fencing",
    body: "Unfinalized owner items sit in provisional heads, letting a design and build company and single window design and build EPC contractors India hold firm core civil pricing.",
  },
  {
    title: "Escalation & Indexation Transparency",
    body: "Single window design and build EPC contractors India index solely statutory tax or steel swings while a fixed price turnkey civil and MEP contractor India absorbs routine site overheads.",
  },
  {
    title: "Retention & Defect Security",
    body: "Every fixed price turnkey civil and MEP contractor India, EPC contractor India, and turnkey construction company in India deed keeps retention locked until DLP tickets close.",
  },
];

const QA_REGISTER = [
  {
    material: "OPC / PPC Cement",
    standard: "IS 269 / IS 1489",
    frequency: "Per 50 MT lot",
    acceptance: "Fineness, setting & 28-day strength",
    controlNote: "MTC audited by turnkey construction company in India & EPC contractor India",
  },
  {
    material: "TMT Rebar (Fe-550D)",
    standard: "IS 1786",
    frequency: "Per diameter & heat",
    acceptance: "Yield, elongation & bend/rebend",
    controlNote: "Tagged by design and build company & single window design and build EPC contractors India",
  },
  {
    material: "Structural Concrete Cubes",
    standard: "IS 456 / IS 516",
    frequency: "Per IS 456 pour slab",
    acceptance: "7-day & 28-day strength match",
    controlNote: "NABL tested for fixed price turnkey civil and MEP contractor India sign-off",
  },
  {
    material: "Coarse & Fine Aggregates",
    standard: "IS 383 / IS 2386",
    frequency: "Every source shift",
    acceptance: "Sieve, silt & crushing value",
    controlNote: "Verified by turnkey construction company in India & design and build company lab",
  },
  {
    material: "Soil Compaction & Plate Load",
    standard: "IS 2720 / IS 1888",
    frequency: "Each lift / footing",
    acceptance: "95% MDD & SBC verification",
    controlNote: "Hold cleared by EPC contractor India & single window design and build EPC contractors India",
  },
  {
    material: "Workability & Slump / Flow",
    standard: "IS 1199",
    frequency: "Every RMC mixer",
    acceptance: "Slump & temp under 32 deg C",
    controlNote: "Logged by fixed price turnkey civil and MEP contractor India gate team",
  },
  {
    material: "Brick / AAC Block Strength",
    standard: "IS 2185 / IS 3495",
    frequency: "Per consignment",
    acceptance: "Strength, density & absorption",
    controlNote: "Recorded by turnkey construction company in India & EPC contractor India QA",
  },
  {
    material: "PEB Steel & Weld NDT",
    standard: "IS 2062 / IS 800",
    frequency: "Critical butt welds",
    acceptance: "UT/DPT, DFT & torque check",
    controlNote: "Shop audit by design and build company & single window design and build EPC contractors India",
  },
  {
    material: "Waterproofing Ponding Test",
    standard: "IS 2645 / IS 1322",
    frequency: "100% wet zones",
    acceptance: "72-hr zero-drop soffit check",
    controlNote: "Signed by fixed price turnkey civil and MEP contractor India & design and build company",
  },
  {
    material: "DI / GI / CPVC Hydro-Test",
    standard: "IS 8329 / IS 1239",
    frequency: "Every riser & loop",
    acceptance: "1.5x pressure, zero weepage",
    controlNote: "Passed by single window design and build EPC contractors India & turnkey construction company in India",
  },
  {
    material: "Electrical Insulation & Earth",
    standard: "IS 732 / IS 3043",
    frequency: "All feeders & pits",
    acceptance: "Megger & ohm compliance",
    controlNote: "Witnessed by fixed price turnkey civil and MEP contractor India & EPC contractor India",
  },
  {
    material: "NDT Rebound & Core Check",
    standard: "IS 13311 / IS 516",
    frequency: "Low-cube alerts",
    acceptance: "In-situ strength correlation",
    controlNote: "Escalated by turnkey construction company in India & design and build company lead",
  },
];

const EHS_CHARTER = [
  {
    id: "EHS-01",
    title: "Mandatory PPE & Uniformed Discipline",
    detail:
      "Crews under our turnkey construction company in India wear BIS helmets, vests, steel-toe boots, and gloves enforced by single window design and build EPC contractors India marshals.",
  },
  {
    id: "EHS-02",
    title: "Scaffolding, Edge & Height Control",
    detail:
      "An EPC contractor India tags scaffolds daily with twin guardrails and harnesses above 1.8m, matching fixed price turnkey civil and MEP contractor India norms.",
  },
  {
    id: "EHS-03",
    title: "Excavation Shoring & Soil Checks",
    detail:
      "Basements built by our design and build company use shored faces, sumps, and crack checks overseen by a turnkey construction company in India engineer.",
  },
  {
    id: "EHS-04",
    title: "Permit-to-Work & Hot-Work Control",
    detail:
      "Single window design and build EPC contractors India clear welding, tank entry, and live electrical jobs only via daily signed permits from the EPC contractor India desk.",
  },
  {
    id: "EHS-05",
    title: "Electrical LOTO & Panel Safety",
    detail:
      "Boards run by a fixed price turnkey civil and MEP contractor India carry 30 mA RCCBs, rubber mats, and LOTO locks audited by our design and build company.",
  },
  {
    id: "EHS-06",
    title: "Lifting Plans, Hoists & Rigging",
    detail:
      "Cranes and hoists pass third-party load tests with radio signalmen under turnkey construction company in India and single window design and build EPC contractors India rules.",
  },
  {
    id: "EHS-07",
    title: "Daily Toolbox Talks & Induction",
    detail:
      "Supervisors brief crews on hazards, exits, and extinguishers daily for every EPC contractor India and fixed price turnkey civil and MEP contractor India shift.",
  },
  {
    id: "EHS-08",
    title: "Environmental & Waste Control",
    detail:
      "Misting, wheel-wash bays, and scrap sorting keep urban sites compliant under our design and build company and turnkey construction company in India charter.",
  },
];

const COMMISSIONING_BUNDLES = [
  {
    bundle: "01. Civil & Structural As-Built File",
    items:
      "Updated GFC drawings, BBS math, cube logs, and stability sign-off delivered by a turnkey construction company in India and single window design and build EPC contractors India.",
  },
  {
    bundle: "02. PEB & Envelope Warranty Dossier",
    items:
      "Steel MTCs, torque sheets, seam guarantees, and spray-test logs issued by your EPC contractor India and fixed price turnkey civil and MEP contractor India.",
  },
  {
    bundle: "03. Electrical & Backup Power Pack",
    items:
      "SLDs, relay settings, transformer sheets, DG load runs, and earthing maps signed by our design and build company and turnkey construction company in India.",
  },
  {
    bundle: "04. HVAC, Ventilation & Acoustics Pack",
    items:
      "Chiller/VRF logs, CFM balancing, duct pressure, and noise readings compiled by single window design and build EPC contractors India and an EPC contractor India.",
  },
  {
    bundle: "05. Fire, Life-Safety & NOC Pack",
    items:
      "Hydrant graphs, sprinkler maps, alarm matrices, and fire-drill logs issued by a fixed price turnkey civil and MEP contractor India and design and build company.",
  },
  {
    bundle: "06. Plumbing, STP & Water Pack",
    items:
      "Pump curves, treated-water reports, invert plans, and hydro-tests verified by a turnkey construction company in India and single window design and build EPC contractors India.",
  },
  {
    bundle: "07. OEM Manuals & Preventive Schedule",
    items:
      "Bound OEM manuals, spares lists, and 52-week maintenance calendars compiled by your EPC contractor India and fixed price turnkey civil and MEP contractor India.",
  },
  {
    bundle: "08. Client Training & DLP Charter",
    items:
      "Hands-on walkthroughs, shutdown drills, and warranty escalation lists signed by the design and build company and single window design and build EPC contractors India.",
  },
];

const SECTOR_DELIVERY_MATRIX = [
  {
    sector: "Luxury Hotels & Banquet Complexes",
    codes: "NBC 2016 / IS 8092 / ASHRAE",
    civilPackage:
      "Wide-span banquet halls and waterproofing by a turnkey construction company in India and EPC contractor India.",
    mepHandover:
      "Chilled-water risers and automation via one design and build company, single window design and build EPC contractors India, and fixed price turnkey civil and MEP contractor India.",
    auditGate:
      "Signed mock-up by turnkey construction company in India, EPC contractor India, design and build company, single window design and build EPC contractors India, and fixed price turnkey civil and MEP contractor India.",
  },
  {
    sector: "Multi-Specialty Hospitals (G+3 to UG+6)",
    codes: "NABH / IS 1893 / HTM 02-01",
    civilPackage:
      "Seismic RCC frames and shielding bays by a turnkey construction company in India and EPC contractor India.",
    mepHandover:
      "Medical gas loops and laminar OTs via one design and build company, single window design and build EPC contractors India, and fixed price turnkey civil and MEP contractor India.",
    auditGate:
      "NABH cleanroom log by turnkey construction company in India, EPC contractor India, design and build company, single window design and build EPC contractors India, and fixed price turnkey civil and MEP contractor India.",
  },
  {
    sector: "PEB Warehouses & Logistics Parks",
    codes: "IS 800 / IS 875 / AWS D1.1",
    civilPackage:
      "Clear-span portals and dock aprons raised by a turnkey construction company in India and EPC contractor India.",
    mepHandover:
      "Fire sprinklers and ventilation via one design and build company, single window design and build EPC contractors India, and fixed price turnkey civil and MEP contractor India.",
    auditGate:
      "Weld NDT certificate by turnkey construction company in India, EPC contractor India, design and build company, single window design and build EPC contractors India, and fixed price turnkey civil and MEP contractor India.",
  },
  {
    sector: "TR34 FM2 Industrial Concrete Floors",
    codes: "TR34 / IS 516 / IS 2720",
    civilPackage:
      "Laser-screeded slabs and armour joints by a turnkey construction company in India and EPC contractor India.",
    mepHandover:
      "Conduit trenches and dock power via one design and build company, single window design and build EPC contractors India, and fixed price turnkey civil and MEP contractor India.",
    auditGate:
      "Property F/E survey by turnkey construction company in India, EPC contractor India, design and build company, single window design and build EPC contractors India, and fixed price turnkey civil and MEP contractor India.",
  },
  {
    sector: "Commercial High-Streets & Retail Plazas",
    codes: "NBC Part 4 / IS 875 / ECBC",
    civilPackage:
      "Double-height bays and glazing raised by a turnkey construction company in India and EPC contractor India.",
    mepHandover:
      "Sub-metered feeders and smoke vents via one design and build company, single window design and build EPC contractors India, and fixed price turnkey civil and MEP contractor India.",
    auditGate:
      "Facade spray check by turnkey construction company in India, EPC contractor India, design and build company, single window design and build EPC contractors India, and fixed price turnkey civil and MEP contractor India.",
  },
  {
    sector: "Shopping Malls & Entertainment Anchors",
    codes: "NBC 2016 / IS 13920 / IS 3844",
    civilPackage:
      "Atrium trusses and basement cores by a turnkey construction company in India and EPC contractor India.",
    mepHandover:
      "Chiller plants and hydrant rings via one design and build company, single window design and build EPC contractors India, and fixed price turnkey civil and MEP contractor India.",
    auditGate:
      "NOC readiness pack by turnkey construction company in India, EPC contractor India, design and build company, single window design and build EPC contractors India, and fixed price turnkey civil and MEP contractor India.",
  },
  {
    sector: "Schools, Hostels & University Campuses",
    codes: "IS 456 / IS 13920 / IS 1172",
    civilPackage:
      "Academic blocks and hostel wings by a turnkey construction company in India and EPC contractor India.",
    mepHandover:
      "Water loops, STP and fire exits via one design and build company, single window design and build EPC contractors India, and fixed price turnkey civil and MEP contractor India.",
    auditGate:
      "Seismic cube dossier by turnkey construction company in India, EPC contractor India, design and build company, single window design and build EPC contractors India, and fixed price turnkey civil and MEP contractor India.",
  },
  {
    sector: "DI Water Pipelines & Utility Corridors",
    codes: "IS 8329 / IS 1239 / JJM Norms",
    civilPackage:
      "Trench bedding and thrust blocks by a turnkey construction company in India and EPC contractor India.",
    mepHandover:
      "Valve chambers and hydro-tests via one design and build company, single window design and build EPC contractors India, and fixed price turnkey civil and MEP contractor India.",
    auditGate:
      "1.5x pressure chart by turnkey construction company in India, EPC contractor India, design and build company, single window design and build EPC contractors India, and fixed price turnkey civil and MEP contractor India.",
  },
  {
    sector: "High-Security Bank Vault Rooms",
    codes: "IS 456 / IS 1786 / RBI Specs",
    civilPackage:
      "Double-mesh concrete walls poured by an EPC contractor India with strict cube logs.",
    mepHandover:
      "Shielded conduits and HVAC vents via one design and build company, single window design and build EPC contractors India, and fixed price turnkey civil and MEP contractor India.",
    auditGate:
      "Final vault sign-off by turnkey construction company in India, EPC contractor India, design and build company, single window design and build EPC contractors India, and fixed price turnkey civil and MEP contractor India.",
  },
  {
    sector: "Corporate Offices & Mixed-Use Towers",
    codes: "IS 456 / IS 1893 / NBC Part 8",
    civilPackage:
      "Curtain walls and basement ramps built by an EPC contractor India on schedule.",
    mepHandover:
      "Busducts, VRF and ELV grids via one design and build company, single window design and build EPC contractors India, and fixed price turnkey civil and MEP contractor India.",
    auditGate:
      "Commissioning run by turnkey construction company in India, EPC contractor India, design and build company, single window design and build EPC contractors India, and fixed price turnkey civil and MEP contractor India.",
  },
];

const REAL_PORTFOLIO_STRIP = [
  {
    title: "RS Healthcare (G+5)",
    location: "Dehri-on-Son, Bihar",
    status: "Ongoing",
    scope: "Multi-specialty hospital RCC & turnkey healthcare civil scope",
  },
  {
    title: "Shalyam Hospital (G+3)",
    location: "Gopalganj, Bihar",
    status: "Completed",
    scope: "Completed clinical building construction & MEP coordination",
  },
  {
    title: "Warehouse FM2 Flooring & Polish",
    location: "LM Steel, Ghaziabad",
    status: "Completed",
    scope: "Industrial FM2 superflat concrete flooring & surface polishing",
  },
  {
    title: "100mm DI Water Pipeline (JJM)",
    location: "Sarvo Technologies, Faridabad",
    status: "Completed",
    scope: "Ductile iron water supply pipeline trenching, laying & hydro-testing",
  },
  {
    title: "Seth MR Jaipuriya School",
    location: "Gomati Nagar, Lucknow",
    status: "Completed",
    scope: "Civil & plumbing execution package via Raj Wood Interior",
  },
  {
    title: "HSBC Bank Vault Room",
    location: "Lajpat Nagar, New Delhi",
    status: "Completed",
    scope: "High-security reinforced vault room civil package via Raj Wood Interior",
  },
];

const FAQS = [
  {
    question:
      "What differentiates a turnkey construction company in India from hiring separate civil and MEP contractors?",
    answer:
      "A turnkey construction company in India holds single-point responsibility from design to handover, preventing blame gaps common outside single window design and build EPC contractors India and fixed price turnkey civil and MEP contractor India deeds.",
  },
  {
    question:
      "How does an EPC contractor India lock pricing before excavation starts?",
    answer:
      "An EPC contractor India completes soil tests, validates GFC drawings, and freezes brand annexures inside an IS 1200 BOQ—standard practice for a design and build company and fixed price turnkey civil and MEP contractor India.",
  },
  {
    question:
      "Why should hospitals and hotels hire a design and build company instead of running sequential tenders?",
    answer:
      "Hospitals and hotels carry dense MEP risers and OT plenums. A design and build company and turnkey construction company in India align shafts early, avoiding rework common without single window design and build EPC contractors India.",
  },
  {
    question:
      "What scope is typically included by single window design and build EPC contractors India?",
    answer:
      "Single window design and build EPC contractors India cover soil inputs, RCC or PEB frames, facade, electrical, HVAC, fire, plumbing, STP, interiors, and commissioning under one EPC contractor India contract.",
  },
  {
    question:
      "When is a fixed price turnkey civil and MEP contractor India contract commercially safest?",
    answer:
      "Once floor plans, FSI limits, and finish tiers are locked, a fixed price turnkey civil and MEP contractor India absorbs execution productivity and coordination risk far better than split trades outside a turnkey construction company in India.",
  },
  {
    question:
      "Which Indian Standards govern structural and seismic delivery on your sites?",
    answer:
      "Every structure by our EPC contractor India and design and build company follows IS 456, IS 1893 seismic forces, IS 13920 ductile detailing, IS 800 PEB steel, IS 1786 Fe-550D rebar, and NBC 2016 safety norms.",
  },
  {
    question:
      "Can an owner engage Aamira Infraventure across multiple states in India?",
    answer:
      "Yes. From SF-328, Tower A, Ansal's Corporate Plaza, Palam Vihar, Gurugram, our 50+ staff delivers Pan-India projects as single window design and build EPC contractors India and a fixed price turnkey civil and MEP contractor India across NCR, UP, Bihar, Rajasthan, and Gujarat.",
  },
  {
    question:
      "How are change orders handled inside a turnkey construction company in India contract?",
    answer:
      "Zero verbal claims apply. Our turnkey construction company in India and EPC contractor India desk issues written variation sheets detailing rate analysis and schedule impact for client approval before work starts.",
  },
  {
    question:
      "Does an EPC contractor India provide third-party NABL laboratory test certificates?",
    answer:
      "Yes. Every EPC contractor India and design and build company pour carries steel and cement MTCs, slump logs, and accredited NABL cube, soil, and hydro-test reports.",
  },
  {
    question:
      "How early should a promoter bring a design and build company onto a new land parcel?",
    answer:
      "Feasibility-stage entry lets a design and build company and single window design and build EPC contractors India align column grids, fire-tender turning radii, and STP bays prior to municipal filing.",
  },
  {
    question:
      "Do single window design and build EPC contractors India handle PEB warehouses and FM2 flooring?",
    answer:
      "Yes. Single window design and build EPC contractors India deliver IS 800 PEB frames and TR34 FM2 slabs like our LM Steel Ghaziabad project executed as a fixed price turnkey civil and MEP contractor India.",
  },
  {
    question:
      "What protections exist against poor workmanship under a fixed price turnkey civil and MEP contractor India?",
    answer:
      "Written hold-points govern every slab, hydro-test, and 72-hour ponding check under our fixed price turnkey civil and MEP contractor India and turnkey construction company in India retention-backed DLP.",
  },
  {
    question:
      "What verified hospital and hospitality credentials back Aamira Infraventure?",
    answer:
      "Evolved from MR Infratech Projects (Est. 2018; CIN U42909HR2026PTC140790) under Mr. Manish Kumar Rai (14+ yrs), our EPC contractor India and design and build company record includes The Grand Dreams Delhi, RS Healthcare Aurangabad & Dehri-on-Son, and Shalyam Hospital Gopalganj.",
  },
  {
    question:
      "How do owners verify ongoing progress without micromanaging daily site trades?",
    answer:
      "Our turnkey construction company in India sends weekly photo logs, cube summaries, manpower charts, and look-aheads expected from single window design and build EPC contractors India.",
  },
  {
    question:
      "Is defect liability covered for both civil leaks and MEP commissioning faults?",
    answer:
      "Yes. One EPC contractor India and fixed price turnkey civil and MEP contractor India warranty desk handles roof seepage, facade seals, pump faults, and HVAC balancing through DLP.",
  },
  {
    question:
      "What documents are required to initiate a fixed price turnkey civil and MEP contractor India proposal?",
    answer:
      "Send plot location, area, floor count, sector, soil report if ready, and concept sketches so our fixed price turnkey civil and MEP contractor India and design and build company team prepares a clear stage-gate brief.",
  },
];

export default function DesignAndBuildPage() {
  const jsonLdBlocks = [
    breadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "Our Services", path: "/our-services" },
      { name: "Design & Build EPC", path: PAGE_PATH },
    ]),
    serviceJsonLd({
      name: "Design & Build Turnkey EPC Construction",
      description:
        "Single window design and build EPC contractors India delivering fixed price turnkey civil, PEB, and MEP infrastructure.",
      path: PAGE_PATH,
      image: PAGE_IMAGE,
      category: "Design and Build EPC Construction",
      keywords: [...TARGET_KEYWORDS],
    }),
    faqJsonLd(FAQS),
  ];

  return (
    <main className="min-h-screen bg-[#f8f7f3] text-[#0f172a]">
      <JsonLd data={jsonLdBlocks} />

      {/* ASYMMETRIC DARK BLUEPRINT HERO */}
      <section className="relative overflow-hidden bg-blueprint-dark text-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-28 top-10 h-96 w-96 rounded-full bg-[#d4af37]/10 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 bottom-0 h-80 w-80 rounded-full bg-[#163870]/35 blur-3xl"
        />

        <div className="relative mx-auto max-w-7xl px-4 pb-12 pt-10 sm:px-6 sm:pb-16 sm:pt-14 lg:px-8 lg:pt-20">
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex flex-wrap items-center gap-2 text-xs text-slate-300"
          >
            <Link href="/" className="transition-colors hover:text-[#e6c86b]">
              Home
            </Link>
            <span className="text-[#d4af37]">/</span>
            <Link
              href="/our-services"
              className="transition-colors hover:text-[#e6c86b]"
            >
              Our Services
            </Link>
            <span className="text-[#d4af37]">/</span>
            <span className="text-[#e6c86b]">Design &amp; Build EPC</span>
          </nav>

          <div className="grid items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
            {/* Left Asymmetric Editorial Column */}
            <div className="flex flex-col justify-between space-y-6 lg:col-span-7">
              <div className="space-y-5">
                <span className="inline-flex items-center gap-2 rounded-full border border-[#d4af37]/40 bg-[#d4af37]/10 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#e6c86b]">
                  <Layers className="h-3.5 w-3.5" />
                  Editorial Split Comparison · Single-Point Execution
                </span>
                <h1 className="font-display text-3xl font-semibold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-[3.35rem]">
                  Single Window Design &amp; Build{" "}
                  <span className="text-gold-gradient">EPC Execution</span>
                </h1>
                <p className="max-w-2xl text-sm leading-relaxed text-slate-200 sm:text-base">
                  Aamira Infraventure Private Limited operates as an accountable{" "}
                  
                    turnkey construction company in India
                  
                  , unifying structural engineering, RCC and PEB erection, facade
                  envelopes, and heavy MEP utilities under one contract. Rather
                  than splitting liability across disconnected item-rate vendors,
                  our desk performs as a disciplined{" "}
                  
                    EPC contractor India
                  {" "}
                  and{" "}
                  
                    design and build company
                  {" "}
                  built for hospitality, healthcare, industrial, and commercial
                  promoters.
                </p>
                <p className="max-w-2xl text-sm leading-relaxed text-slate-300">
                  Engineered for owners evaluating{" "}
                  
                    single window design and build EPC contractors India
                  
                  , we deliver stage-gated execution backed by a{" "}
                  
                    fixed price turnkey civil and MEP contractor India
                  {" "}
                  framework so schedule milestones, IS code compliance, and
                  commissioning records remain inside one clear ledger.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href="#epc-comparison"
                  className="inline-flex items-center gap-2 rounded-full btn-gold px-6 py-3.5 text-xs font-bold uppercase tracking-wider shadow-lg shadow-[#d4af37]/25 transition-transform hover:scale-[1.02]"
                >
                  Inspect Comparison Matrix
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href="#proposal-desk"
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/5 px-6 py-3.5 text-xs font-semibold text-white transition-colors hover:border-[#d4af37] hover:text-[#e6c86b]"
                >
                  Request Turnkey Brief
                </a>
              </div>
            </div>

            {/* Right Asymmetric Visual Split Card */}
            <div className="lg:col-span-5">
              <div className="relative flex h-full flex-col overflow-hidden rounded-3xl border border-[#d4af37]/30 bg-[#0b2249] shadow-2xl">
                <ArchitecturalFrame
                  src={PAGE_IMAGE}
                  alt="Turnkey design and build EPC construction company in India executing integrated civil and MEP works"
                  className="min-h-[280px] flex-1 lg:min-h-[340px]"
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  priority
                />
                <div className="card-scrim pointer-events-none absolute inset-0" />
                <div className="absolute inset-x-0 bottom-0 space-y-2 p-6 text-white">
                  <span className="inline-block rounded-full border border-[#d4af37]/50 bg-[#061124]/80 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#e6c86b]">
                    {COMPANY.heritageNote}
                  </span>
                  <p className="font-display text-lg font-semibold leading-snug">
                    One Deed. One Schedule. Zero Interface Gaps.
                  </p>
                  <p className="text-xs text-slate-200">
                    HQ: SF-328, Tower A, Ansal's Corporate Plaza, Palam Vihar, Gurugram · CIN{" "}
                    {COMPANY.cin}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Metric Ribbon */}
          <div className="mt-10 grid grid-cols-2 gap-3 border-t border-[#d4af37]/25 pt-8 sm:grid-cols-4 sm:gap-6">
            <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
              <div className="font-display text-2xl font-semibold text-[#e6c86b] sm:text-3xl">
                14+ Yrs
              </div>
              <p className="mt-1 text-xs text-slate-300">
                Founder Mr. Manish Kumar Rai civil &amp; PEB leadership
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
              <div className="font-display text-2xl font-semibold text-[#e6c86b] sm:text-3xl">
                50+
              </div>
              <p className="mt-1 text-xs text-slate-300">
                Permanent engineers, supervisors &amp; skilled workforce
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
              <div className="font-display text-2xl font-semibold text-[#e6c86b] sm:text-3xl">
                Est. 2018
              </div>
              <p className="mt-1 text-xs text-slate-300">
                MR Infratech Projects heritage delivering Pan-India
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
              <div className="font-display text-2xl font-semibold text-[#e6c86b] sm:text-3xl">
                IS / NBC
              </div>
              <p className="mt-1 text-xs text-slate-300">
                IS 456, IS 1893, IS 13920, IS 800 &amp; NBC 2016 aligned
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 1: EDITORIAL MANDATE & SPLIT THESIS */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="space-y-5 lg:col-span-5">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#9a6e04]">
              <Scale className="h-4 w-4" />
              01 · Why Integrated Delivery Wins
            </span>
            <h2 className="font-display text-3xl font-semibold leading-tight text-[#0b2249] sm:text-4xl">
              Consolidating Civil, PEB &amp; MEP Risk Under One Accountable Desk
            </h2>
            <BlueprintRule />
            <div className="rounded-2xl border border-[#e2dfd7] bg-white p-6 shadow-sm">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#9a6e04]">
                Corporate Mandate
              </p>
              <p className="mt-2 font-display text-lg font-semibold text-[#0b2249]">
                &ldquo;{COMPANY.leadership.visionStatement}&rdquo;
              </p>
              <p className="mt-3 text-xs leading-relaxed text-slate-600">
                Guided by {COMPANY.leadership.name} ({COMPANY.leadership.role}),
                every assignment blends hands-on site supervision with structured
                procurement, eliminating fragmented multi-vendor friction across
                active builds.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="rounded-xl border border-[#e2dfd7] bg-[#0b2249] p-4 text-white">
                <p className="font-semibold text-[#e6c86b]">
                  Dual Delivery Spine
                </p>
                <p className="mt-1 text-slate-300">
                  In-house coordination connecting structural design, BOQ lock,
                  and MEP commissioning.
                </p>
              </div>
              <div className="rounded-xl border border-[#e2dfd7] bg-white p-4 text-slate-700">
                <p className="font-semibold text-[#0b2249]">
                  Zero Fake Promises
                </p>
                <p className="mt-1">
                  Real NABL cube logs, BIS-certified materials, and verified
                  site handover registers.
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-4 text-sm leading-relaxed text-slate-700 sm:text-[15px] lg:col-span-7">
            <p>
              Capital-intensive hospitality, healthcare, and industrial builds
              rarely overrun because concrete pouring slows down; they overrun
              because design drawings, material procurement, and utility trades
              fall out of step. Engaging a{" "}
              
                turnkey construction company in India
              {" "}
              restores single-line command across every drawing revision, site
              pour, and testing certificate. Instead of refereeing disputes
              between an external structural office and six trade subcontractors,
              promoters place schedule and technical compliance squarely on one
              prime{" "}
              EPC contractor India{" "}
              entity.
            </p>
            <p>
              In traditional split contracts, structural engineers release
              beam-depth layouts long before HVAC duct routing, medical gas
              headers, or electrical cable-tray clearances reach final review.
              Once shuttering strikes, trades drill blindly through finished
              walls and drop false ceilings below functional height targets. A
              disciplined{" "}
              
                design and build company
              {" "}
              reverses that sequence by resolving slab sleeves, shaft risers,
              transformer plinths, and facade embed plates before the first
              batching plant pours concrete.
            </p>
            <p>
              Commercial boards increasingly shortlist{" "}
              
                single window design and build EPC contractors India
              {" "}
              when lenders and operators demand reliable handover dates for
              revenue launch. Whether commissioning a luxury banquet hotel, an
              NABH-ready multi-specialty hospital, or an industrial logistics
              shed with FM2 flooring, a{" "}
              
                fixed price turnkey civil and MEP contractor India
              {" "}
              reduces open-ended variation exposure while maintaining verifiable
              engineering transparency across every running bill.
            </p>
            <p>
              Aamira Infraventure brings ground-tested discipline forged through
              MR Infratech Projects since 2018. As an active{" "}
              
                turnkey construction company in India
              
              , our 50+ member permanent staff pairs daily site supervision with
              IS 456 concrete governance, IS 1893 seismic detailing, and NBC 2016
              life-safety coordination. Every{" "}
              EPC contractor India{" "}
              engagement runs inside a documented quality trail visible to both
              the promoter and appointed technical auditors.
            </p>
            <p>
              Choosing a{" "}
              
                design and build company
              {" "}
              does not mean surrendering oversight; it upgrades oversight from
              reactive firefighting to structured stage-gate reviews. Working
              alongside{" "}
              
                single window design and build EPC contractors India
              {" "}
              allows owners to approve material boards, witness hydro-tests, and
              verify cube strength logs while leaving labor mobilization, crane
              sequencing, and vendor warranty enforcement to one{" "}
              
                fixed price turnkey civil and MEP contractor India
              {" "}
              desk.
            </p>
            <p>
              Across Delhi NCR, Uttar Pradesh, Bihar, Haryana, Rajasthan, and
              Gujarat, our{" "}
              
                turnkey construction company in India
              {" "}
              model addresses real operational risks: monsoon dewatering,
              high-seismic Zone-IV reinforcement congestion, tight urban plot
              logistics, and statutory fire NOC sequencing. An accountable{" "}
              EPC contractor India{" "}
              plans those constraints upfront rather than monetizing them as
              unpriced claims later.
            </p>
            <p>
              When evaluating proposals from any{" "}
              
                design and build company
              
              , promoters should verify three pillars: drawing-to-BOQ parity,
              documented testing frequency, and permanent site engineering
              strength. That exact rigor defines how{" "}
              
                single window design and build EPC contractors India
              {" "}
              protect asset durability and why institutional clients retain a{" "}
              
                fixed price turnkey civil and MEP contractor India
              {" "}
              for repeat expansion phases.
            </p>
          </div>
        </div>
      </section>

      <GoldSwooshDivider />

      {/* SECTION 2: SIDE-BY-SIDE EPC VS ITEM-RATE COMPARISON MATRIX */}
      <section
        id="epc-comparison"
        className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8"
      >
        <div className="mb-10 grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="space-y-3 lg:col-span-8">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#9a6e04]">
              <Scale className="h-4 w-4" />
              02 · Split Comparison Matrix
            </span>
            <h2 className="font-display text-3xl font-semibold text-[#0b2249] sm:text-4xl">
              Turnkey EPC vs. Traditional Item-Rate Contracting
            </h2>
            <p className="max-w-3xl text-sm leading-relaxed text-slate-600">
              Compare how a{" "}
              
                turnkey construction company in India
              {" "}
              reallocates execution exposure versus fragmented item-rate
              tendering. Each row contrasts real commercial, technical, and
              warranty mechanics encountered when appointing an{" "}
              EPC contractor India{" "}
              or{" "}
              
                design and build company
              {" "}
              versus splitting civil and MEP packages.
            </p>
          </div>
          <div className="rounded-2xl border border-[#d4af37]/40 bg-[#0b2249] p-4 text-xs text-slate-200 lg:col-span-4">
            <p className="font-semibold text-[#e6c86b]">
              Executive Reading Tip
            </p>
            <p className="mt-1">
              Review rows 02, 04, 06, and 11 closely—those four clauses dictate
              whether{" "}
              <span className="text-white">
                single window design and build EPC contractors India
              </span>{" "}
              and a{" "}
              <span className="text-white">
                fixed price turnkey civil and MEP contractor India
              </span>{" "}
              outperform split bids across total lifecycle cost.
            </p>
          </div>
        </div>

        <GsapReveal className="overflow-hidden rounded-3xl border border-[#e2dfd7] bg-white shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[780px] border-collapse text-left text-sm">
              <thead>
                <tr className="bg-[#0b2249] text-white">
                  <th className="w-[18%] px-5 py-4 text-xs font-bold uppercase tracking-wider text-[#e6c86b]">
                    Control Parameter
                  </th>
                  <th className="w-[36%] border-l border-white/10 px-5 py-4 text-xs font-bold uppercase tracking-wider text-[#e6c86b]">
                    Design &amp; Build Turnkey EPC
                  </th>
                  <th className="w-[31%] border-l border-white/10 px-5 py-4 text-xs font-bold uppercase tracking-wider text-slate-200">
                    Fragmented Item-Rate Model
                  </th>
                  <th className="w-[15%] border-l border-white/10 px-5 py-4 text-xs font-bold uppercase tracking-wider text-[#e6c86b]">
                    Outcome
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e2dfd7]">
                {COMPARISON_ROWS.map((row, idx) => (
                  <tr
                    key={row.parameter}
                    className={
                      idx % 2 === 0 ? "bg-white" : "bg-[#f8f7f3]/75"
                    }
                  >
                    <td className="align-top px-5 py-4 font-semibold text-[#0b2249]">
                      <span className="mr-1.5 text-[11px] font-bold text-[#9a6e04]">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      {row.parameter}
                    </td>
                    <td className="align-top border-l border-[#e2dfd7] bg-[#0b2249]/[0.02] px-5 py-4 text-[13px] leading-relaxed text-slate-800">
                      {row.epcModel}
                    </td>
                    <td className="align-top border-l border-[#e2dfd7] px-5 py-4 text-[13px] leading-relaxed text-slate-600">
                      {row.itemRateModel}
                    </td>
                    <td className="align-top border-l border-[#e2dfd7] px-5 py-4">
                      <span className="inline-flex items-center gap-1 rounded-full border border-[#d4af37]/40 bg-[#d4af37]/10 px-3 py-1 text-[11px] font-bold text-[#9a6e04]">
                        <CheckCircle2 className="h-3 w-3 shrink-0" />
                        {row.riskWinner}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </GsapReveal>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          <div className="rounded-2xl border border-[#e2dfd7] bg-white p-5">
            <h3 className="font-display text-base font-semibold text-[#0b2249]">
              When Item-Rate Can Still Fit
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-slate-600">
              Small repair packages or highly experimental renovations with
              evolving interiors sometimes remain item-rate. However, for new
              greenfield builds, partnering with a{" "}
              
                turnkey construction company in India
              {" "}
              protects capital far better than managing loose trade tenders.
            </p>
          </div>
          <div className="rounded-2xl border border-[#e2dfd7] bg-white p-5">
            <h3 className="font-display text-base font-semibold text-[#0b2249]">
              Commercial Alignment on Steel &amp; MEP
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-slate-600">
              An{" "}
              EPC contractor India{" "}
              and{" "}
              
                design and build company
              {" "}
              profits by building cleanly and leanly within code limits, never
              by bloating reinforcement tonnage or extending rental scaffolding
              periods unnecessarily.
            </p>
          </div>
          <div className="rounded-2xl border border-[#e2dfd7] bg-white p-5">
            <h3 className="font-display text-base font-semibold text-[#0b2249]">
              Total Cost of Ownership Focus
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-slate-600">
              True{" "}
              
                single window design and build EPC contractors India
              {" "}
              and every{" "}
              
                fixed price turnkey civil and MEP contractor India
              {" "}
              measure success by decades of dry roofs, balanced power loads, and
              low maintenance bills after handover.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 3: VISUAL RISK-TRANSFER PHASE TIMELINE */}
      <section className="bg-[#061124] py-16 text-white sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 max-w-3xl space-y-3">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#e6c86b]">
              <ClipboardCheck className="h-4 w-4" />
              03 · Risk-Transfer Phase Timeline
            </span>
            <h2 className="font-display text-3xl font-semibold text-white sm:text-4xl">
              Eight Controlled Gates From Soil Borehole to Handover Deed
            </h2>
            <p className="text-sm leading-relaxed text-slate-300">
              Notice how contractual and technical risk moves cleanly off the
              promoter&apos;s balance sheet as each gate locks under our{" "}
              
                turnkey construction company in India
              {" "}
              workflow. Every phase requires verifiable evidence before an{" "}
              EPC contractor India{" "}
              advances to the next critical activity, proving why a structured{" "}
              design and build company{" "}
              consistently outperforms ad-hoc site execution.
            </p>
          </div>

          <div className="relative space-y-5 before:absolute before:bottom-4 before:left-5 before:top-4 before:w-px before:bg-gradient-to-b before:from-[#d4af37] before:via-[#d4af37]/50 before:to-transparent md:before:left-8">
            {PHASE_TIMELINE.map((item) => (
              <div
                key={item.step}
                className="relative pl-14 md:pl-20"
              >
                <div className="absolute left-0 top-1 flex h-10 w-10 items-center justify-center rounded-full border-2 border-[#d4af37] bg-[#0b2249] font-display text-sm font-bold text-[#e6c86b] shadow-lg md:h-16 md:w-16 md:text-lg">
                  {item.step}
                </div>
                <div className="rounded-3xl border border-[#d4af37]/20 bg-[#0b2249]/70 p-6 backdrop-blur sm:p-7">
                  <div className="grid gap-6 lg:grid-cols-12">
                    <div className="space-y-2 lg:col-span-7">
                      <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold uppercase tracking-wider">
                        <span className="rounded-full border border-[#d4af37]/40 bg-[#d4af37]/10 px-3 py-0.5 text-[#e6c86b]">
                          {item.owner}
                        </span>
                        <span className="text-slate-400">
                          Driver: {item.durationDriver}
                        </span>
                      </div>
                      <h3 className="font-display text-xl font-semibold text-white sm:text-2xl">
                        {item.phase}
                      </h3>
                      <p className="text-sm leading-relaxed text-slate-300">
                        {item.summary}
                      </p>
                    </div>
                    <div className="flex flex-col justify-between gap-4 border-t border-white/10 pt-4 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-6 lg:pt-0">
                      <div>
                        <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#e6c86b]">
                          Risk Transferred Off Owner
                        </p>
                        <p className="mt-1 text-xs font-medium text-white">
                          {item.riskTransferred}
                        </p>
                      </div>
                      <div>
                        <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.18em] text-slate-400">
                          Mandatory Gate Deliverables
                        </p>
                        <ul className="space-y-1.5 text-xs text-slate-200">
                          {item.deliverables.map((del) => (
                            <li key={del} className="flex items-start gap-2">
                              <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#d4af37]" />
                              <span>{del}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 rounded-2xl border border-[#d4af37]/30 bg-[#0b2249] p-6 text-sm leading-relaxed text-slate-200">
            At every milestone gate,{" "}
            
              single window design and build EPC contractors India
            {" "}
            produce signed checklists connecting engineering drawings directly to
            executed field quantities. Engaging a{" "}
            
              fixed price turnkey civil and MEP contractor India
            {" "}
            keeps lenders, operators, and compliance inspectors aligned with one
            verifiable master timeline rather than scattered vendor spreadsheets.
          </div>
        </div>
      </section>

      {/* SECTION 4: STRUCTURAL & MEP INTEGRATION LEDGER */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div className="mb-10 max-w-3xl space-y-3">
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#9a6e04]">
            <Wrench className="h-4 w-4" />
            04 · Structural / MEP Integration Ledger
          </span>
          <h2 className="font-display text-3xl font-semibold text-[#0b2249] sm:text-4xl">
            Twelve Interfaces Engineered Before Shuttering Reaches Site
          </h2>
          <p className="text-sm leading-relaxed text-slate-600">
            Most building failures live exactly on the seam where two trades
            meet. This ledger codifies how a{" "}
            
              turnkey construction company in India
            {" "}
            synchronizes concrete, steel, glazing, and MEP systems under an{" "}
            EPC contractor India{" "}
            single engineering blueprint. Rather than fixing clashes with
            hammers after casting, our{" "}
            design and build company{" "}
            locks sleeves, pads, anchors, and verification tests inside one
            cross-discipline register built for{" "}
            
              single window design and build EPC contractors India
            {" "}
            and a{" "}
            
              fixed price turnkey civil and MEP contractor India
            
            .
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {INTEGRATION_LEDGER.map((item) => (
            <article
              key={item.code}
              className="flex flex-col justify-between rounded-2xl border border-[#e2dfd7] bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-md bg-[#0b2249] px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#e6c86b]">
                    {item.code}
                  </span>
                  <span className="text-[11px] font-semibold text-[#9a6e04]">
                    {item.standard}
                  </span>
                </div>
                <h3 className="font-display text-lg font-semibold text-[#0b2249]">
                  {item.discipline}
                </h3>
                <p className="text-xs leading-relaxed text-slate-600">
                  {item.interfaceFocus}
                </p>
              </div>
              <div className="mt-4 border-t border-[#e2dfd7] pt-3">
                <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-slate-500">
                  Verification Gate
                </p>
                <p className="mt-0.5 text-xs font-semibold text-[#0b2249]">
                  {item.verificationGate}
                </p>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10 rounded-3xl border border-[#e2dfd7] bg-white p-6 sm:p-8">
          <div className="grid gap-6 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#9a6e04]">
                Why Pre-Coordination Saves Months
              </p>
              <h3 className="mt-2 font-display text-2xl font-semibold text-[#0b2249]">
                Eliminating Core-Cutting &amp; Ceiling Height Loss
              </h3>
            </div>
            <div className="space-y-3 text-sm leading-relaxed text-slate-700 lg:col-span-8">
              <p>
                On multi-specialty hospitals and upscale hotels, a single
                unplanned chiller riser or missed beam sleeve can delay finishes
                across three adjacent wings. Our{" "}
                
                  turnkey construction company in India
                {" "}
                engineering desk compiles combined builder&apos;s work drawings
                showing every slab opening, floor trap, fire-damper pocket, and
                transformer trench prior to steel bending.
              </p>
              <p>
                Operating as an integrated{" "}
                EPC contractor India{" "}
                also aligns structural deflection limits directly with facade
                mullions and cleanroom partition tracks. Because one{" "}
                
                  design and build company
                {" "}
                signs off both RCC tolerances and finishing substrates, owners
                bypass costly remedial chipping. That seamless coordination is
                precisely why corporate promoters select{" "}
                
                  single window design and build EPC contractors India
                {" "}
                and insist on a{" "}
                
                  fixed price turnkey civil and MEP contractor India
                {" "}
                with genuine in-house civil and utility depth.
              </p>
            </div>
          </div>
        </div>
      </section>

      <GoldSwooshDivider />

      {/* SECTION 5: REAL PROJECT PROOF CARDS */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div className="mb-10 max-w-3xl space-y-3">
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#9a6e04]">
            <Building2 className="h-4 w-4" />
            05 · Verified Field Evidence
          </span>
          <h2 className="font-display text-3xl font-semibold text-[#0b2249] sm:text-4xl">
            Real Projects Executed by Aamira Infraventure
          </h2>
          <p className="text-sm leading-relaxed text-slate-600">
            Credentials speak louder than slides. Below are verified projects
            delivered by our{" "}
            
              turnkey construction company in India
            {" "}
            team (evolved from MR Infratech Projects, Est. 2018), demonstrating
            how an accountable{" "}
            EPC contractor India and{" "}
            design and build company{" "}
            executes live hospitality, healthcare, industrial, and public
            utility scopes across India.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          {/* Proof Card 1: Grand Dreams */}
          <article className="overflow-hidden rounded-3xl border border-[#e2dfd7] bg-white shadow-sm">
            <div className="relative h-64 sm:h-72">
              <ArchitecturalFrame
                src="/images/projects/grand-dreams-hero.jpg"
                alt="The Grand Dreams GD Hotel Kapashera Delhi ongoing construction project by Aamira Infraventure"
                className="h-full w-full"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="card-scrim pointer-events-none absolute inset-0" />
              <div className="absolute left-5 top-5 flex gap-2">
                <span className="rounded-full bg-[#d4af37] px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#061124]">
                  Ongoing
                </span>
                <span className="rounded-full border border-white/25 bg-[#061124]/80 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-white">
                  Hospitality
                </span>
              </div>
              <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                <p className="flex items-center gap-1.5 text-xs text-[#e6c86b]">
                  <MapPin className="h-3.5 w-3.5" />
                  Kapashera, New Delhi · Client: AroraCrest Holdings
                </p>
                <h3 className="mt-1 font-display text-2xl font-semibold">
                  The Grand Dreams (GD Hotel)
                </h3>
              </div>
            </div>
            <div className="space-y-4 p-6 text-sm leading-relaxed text-slate-700">
              <p>
                Hospitality landmarks near international airport corridors
                demand tight acoustic isolation, wide banquet spans, rapid
                service risers, and elevated lobby finishes. Delivering for
                AroraCrest Holdings, our{" "}
                
                  turnkey construction company in India
                {" "}
                site team manages structural sequencing, quality audits, and
                multi-trade supervision inside a disciplined safety perimeter.
              </p>
              <p>
                Complex guest-room wet areas, kitchen exhaust routing, and
                fire-life-safety staircases demonstrate why hotel owners rely
                on experienced{" "}
                
                  single window design and build EPC contractors India
                {" "}
                rather than fragmented vendors. As a dedicated{" "}
                
                  fixed price turnkey civil and MEP contractor India
                {" "}
                partner, Aamira keeps structural, finishing, and service teams
                aligned on one delivery clock.
              </p>
              <div className="grid grid-cols-2 gap-3 border-t border-[#e2dfd7] pt-4 text-xs">
                <div>
                  <span className="font-bold uppercase tracking-wider text-[#9a6e04]">
                    Key Discipline
                  </span>
                  <p className="mt-0.5 font-medium text-[#0b2249]">
                    Hospitality RCC &amp; Turnkey Execution
                  </p>
                </div>
                <div>
                  <span className="font-bold uppercase tracking-wider text-[#9a6e04]">
                    Field Governance
                  </span>
                  <p className="mt-0.5 font-medium text-[#0b2249]">
                    IS 456, IS 1893 &amp; NBC 2016 Controls
                  </p>
                </div>
              </div>
            </div>
          </article>

          {/* Proof Card 2: RS Healthcare UG+6 Aurangabad */}
          <article className="overflow-hidden rounded-3xl border border-[#e2dfd7] bg-white shadow-sm">
            <div className="relative h-64 sm:h-72">
              <ArchitecturalFrame
                src="/images/projects/rs-healthcare-aurangabad.jpg"
                alt="RS Healthcare UG+6 multi-specialty hospital Aurangabad Bihar completed by Aamira Infraventure"
                className="h-full w-full"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="card-scrim pointer-events-none absolute inset-0" />
              <div className="absolute left-5 top-5 flex gap-2">
                <span className="rounded-full bg-emerald-400 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#061124]">
                  Completed
                </span>
                <span className="rounded-full border border-white/25 bg-[#061124]/80 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-white">
                  Healthcare
                </span>
              </div>
              <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                <p className="flex items-center gap-1.5 text-xs text-[#e6c86b]">
                  <MapPin className="h-3.5 w-3.5" />
                  Aurangabad, Bihar · Multi-Specialty Hospital
                </p>
                <h3 className="mt-1 font-display text-2xl font-semibold">
                  RS Healthcare (UG+6)
                </h3>
              </div>
            </div>
            <div className="space-y-4 p-6 text-sm leading-relaxed text-slate-700">
              <p>
                Multi-level healthcare buildings require basement waterproofing
                integrity, ductile seismic framing, dedicated diagnostic
                shielding zones, and uninterrupted service shafts. Completed by
                our team, RS Healthcare UG+6 proves how an accountable{" "}
                EPC contractor India{" "}
                delivers technical healthcare infrastructure outside metro hubs
                with metro-grade engineering control.
              </p>
              <p>
                Executing both RS Healthcare UG+6 in Aurangabad and the ongoing
                G+5 Dehri-on-Son facility confirms repeat trust in our{" "}
                
                  design and build company
                {" "}
                approach. Medical promoters value{" "}
                
                  single window design and build EPC contractors India
                {" "}
                and a{" "}
                
                  fixed price turnkey civil and MEP contractor India
                {" "}
                that manages structural concrete, risers, and clinical workflow
                readiness together.
              </p>
              <div className="grid grid-cols-2 gap-3 border-t border-[#e2dfd7] pt-4 text-xs">
                <div>
                  <span className="font-bold uppercase tracking-wider text-[#9a6e04]">
                    Key Discipline
                  </span>
                  <p className="mt-0.5 font-medium text-[#0b2249]">
                    UG+6 Healthcare RCC &amp; Coordination
                  </p>
                </div>
                <div>
                  <span className="font-bold uppercase tracking-wider text-[#9a6e04]">
                    Repeat Track Record
                  </span>
                  <p className="mt-0.5 font-medium text-[#0b2249]">
                    Paired with G+5 Dehri-on-Son (Ongoing)
                  </p>
                </div>
              </div>
            </div>
          </article>
        </div>

        {/* Supporting Real Projects Strip */}
        <div className="mt-8 rounded-3xl border border-[#e2dfd7] bg-white p-6 sm:p-8">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#9a6e04]">
                Additional Verified Executions
              </p>
              <h3 className="font-display text-xl font-semibold text-[#0b2249]">
                Pan-India Civil, Industrial, Institutional &amp; Utility Record
              </h3>
            </div>
            <Link
              href="/projects"
              className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#0b2249] hover:text-[#9a6e04]"
            >
              View Portfolio
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {REAL_PORTFOLIO_STRIP.map((proj) => (
              <div
                key={proj.title}
                className="rounded-2xl border border-[#e2dfd7] bg-[#f8f7f3] p-4"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#9a6e04]">
                    {proj.status}
                  </span>
                  <span className="text-[11px] text-slate-500">
                    {proj.location}
                  </span>
                </div>
                <h4 className="mt-1 font-display text-base font-semibold text-[#0b2249]">
                  {proj.title}
                </h4>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">
                  {proj.scope}
                </p>
              </div>
            ))}
          </div>
          <p className="mt-5 text-xs leading-relaxed text-slate-600">
            Across hospitals, industrial slabs, water pipelines, schools, and
            bank security vaults, Aamira operates as a dependable{" "}
            
              turnkey construction company in India
            {" "}
            and field-hardened{" "}
            EPC contractor India{" "}
            supported by a dedicated{" "}
            design and build company{" "}
            leadership bench headquartered in Gurugram.
          </p>
        </div>

        {/* Sector Turnkey Delivery Matrix */}
        <div className="mt-10 overflow-hidden rounded-3xl border border-[#e2dfd7] bg-white shadow-sm">
          <div className="border-b border-[#e2dfd7] bg-[#061124] px-6 py-5 text-white">
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#e6c86b]">
              Sector Scope Index
            </p>
            <h3 className="mt-1 font-display text-xl font-semibold">
              Ten Asset Classes Delivered Under Single-Window EPC Control
            </h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[780px] border-collapse text-left text-xs">
              <thead>
                <tr className="bg-[#f8f7f3] text-[#0b2249]">
                  <th className="px-4 py-3.5 font-bold uppercase tracking-wider">
                    Asset Sector
                  </th>
                  <th className="border-l border-[#e2dfd7] px-4 py-3.5 font-bold uppercase tracking-wider">
                    IS / NBC Code
                  </th>
                  <th className="border-l border-[#e2dfd7] px-4 py-3.5 font-bold uppercase tracking-wider">
                    Civil &amp; Structural Scope
                  </th>
                  <th className="border-l border-[#e2dfd7] px-4 py-3.5 font-bold uppercase tracking-wider">
                    MEP Integration Scope
                  </th>
                  <th className="border-l border-[#e2dfd7] px-4 py-3.5 font-bold uppercase tracking-wider">
                    Handover Gate
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e2dfd7]">
                {SECTOR_DELIVERY_MATRIX.map((row, idx) => (
                  <tr
                    key={row.sector}
                    className={
                      idx % 2 === 0 ? "bg-white" : "bg-[#f8f7f3]/65"
                    }
                  >
                    <td className="align-top px-4 py-3.5 font-semibold text-[#0b2249]">
                      {row.sector}
                    </td>
                    <td className="align-top border-l border-[#e2dfd7] px-4 py-3.5 font-mono text-[11px] font-semibold text-[#9a6e04]">
                      {row.codes}
                    </td>
                    <td className="align-top border-l border-[#e2dfd7] px-4 py-3.5 leading-relaxed text-slate-700">
                      {row.civilPackage}
                    </td>
                    <td className="align-top border-l border-[#e2dfd7] px-4 py-3.5 leading-relaxed text-slate-700">
                      {row.mepHandover}
                    </td>
                    <td className="align-top border-l border-[#e2dfd7] px-4 py-3.5 leading-relaxed text-slate-600">
                      {row.auditGate}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* SECTION 6: BOQ GOVERNANCE FRAMEWORK */}
      <section className="bg-[#0b2249] py-16 text-white sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="space-y-3 lg:col-span-8">
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#e6c86b]">
                <FileCheck2 className="h-4 w-4" />
                06 · BOQ Governance Framework
              </span>
              <h2 className="font-display text-3xl font-semibold text-white sm:text-4xl">
                Eight Commercial Rules That Keep Fixed-Price Contracts Honest
              </h2>
              <p className="max-w-3xl text-sm leading-relaxed text-slate-300">
                A locked budget works only when quantities, brand makes,
                deduction rules, and deviation gates are written cleanly. Here
                is the governance spine used by our{" "}
                
                  turnkey construction company in India
                {" "}
                and{" "}
                
                  fixed price turnkey civil and MEP contractor India
                {" "}
                commercial team before awarding works.
              </p>
            </div>
            <div className="rounded-2xl border border-[#d4af37]/30 bg-[#061124]/60 p-4 text-xs text-slate-200 lg:col-span-4">
              <p className="font-semibold text-[#e6c86b]">Audit Rule</p>
              <p className="mt-1">
                Every{" "}
                <span className="text-white">EPC contractor India</span> and{" "}
                <span className="text-white">design and build company</span>{" "}
                running bill reconciles theoretical BBS steel against store
                weighbridge slips and approved rolling margins.
              </p>
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {BOQ_PILLARS.map((pillar, idx) => (
              <div
                key={pillar.title}
                className="flex flex-col rounded-2xl border border-[#d4af37]/20 bg-[#061124]/70 p-6"
              >
                <span className="font-display text-2xl font-bold text-[#e6c86b]">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-3 font-display text-base font-semibold text-white">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-300">
                  {pillar.body}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-8 rounded-2xl border border-white/10 bg-white/[0.04] p-6 text-sm leading-relaxed text-slate-200">
            Commercial clarity separates credible{" "}
            
              single window design and build EPC contractors India
            {" "}
            from low-ball bidders who recover margin through aggressive extra
            claims after foundation pouring. When promoters demand transparent
            annexures, stage-gate certifications, and pre-approved deviation
            rates, a disciplined{" "}
            
              turnkey construction company in India
            {" "}
            turns construction procurement into a predictable boardroom asset.
          </div>
        </div>
      </section>

      {/* SECTION 7: QA/QC LAB TESTING REGISTER */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div className="mb-10 max-w-3xl space-y-3">
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#9a6e04]">
            <FlaskConical className="h-4 w-4" />
            07 · QA/QC Lab Testing Register
          </span>
          <h2 className="font-display text-3xl font-semibold text-[#0b2249] sm:text-4xl">
            Documented IS-Code Testing Across Materials, Structure &amp; MEP
          </h2>
          <p className="text-sm leading-relaxed text-slate-600">
            Speed never overrides structural safety. Every active project run by
            our{" "}
            
              turnkey construction company in India
            {" "}
            maintains a numbered testing register tying field batches to
            accredited NABL laboratories. Whether auditing an{" "}
            EPC contractor India{" "}
            substructure pour or a{" "}
            design and build company{" "}
            MEP energization run, hold-points stay closed until reports pass.
          </p>
        </div>

        <div className="overflow-hidden rounded-3xl border border-[#e2dfd7] bg-white shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[780px] border-collapse text-left text-sm">
              <thead>
                <tr className="bg-[#0b2249] text-white">
                  <th className="px-5 py-4 text-xs font-bold uppercase tracking-wider text-[#e6c86b]">
                    Material / System
                  </th>
                  <th className="border-l border-white/10 px-5 py-4 text-xs font-bold uppercase tracking-wider text-[#e6c86b]">
                    Governing Standard
                  </th>
                  <th className="border-l border-white/10 px-5 py-4 text-xs font-bold uppercase tracking-wider text-[#e6c86b]">
                    Test Frequency
                  </th>
                  <th className="border-l border-white/10 px-5 py-4 text-xs font-bold uppercase tracking-wider text-[#e6c86b]">
                    Acceptance Check
                  </th>
                  <th className="border-l border-white/10 px-5 py-4 text-xs font-bold uppercase tracking-wider text-[#e6c86b]">
                    Governance Note
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e2dfd7]">
                {QA_REGISTER.map((row, idx) => (
                  <tr
                    key={row.material}
                    className={
                      idx % 2 === 0 ? "bg-white" : "bg-[#f8f7f3]/70"
                    }
                  >
                    <td className="px-5 py-3.5 font-semibold text-[#0b2249]">
                      {row.material}
                    </td>
                    <td className="border-l border-[#e2dfd7] px-5 py-3.5 text-xs font-semibold text-[#9a6e04]">
                      {row.standard}
                    </td>
                    <td className="border-l border-[#e2dfd7] px-5 py-3.5 text-xs text-slate-700">
                      {row.frequency}
                    </td>
                    <td className="border-l border-[#e2dfd7] px-5 py-3.5 text-xs text-slate-700">
                      {row.acceptance}
                    </td>
                    <td className="border-l border-[#e2dfd7] px-5 py-3.5 text-xs text-slate-600">
                      {row.controlNote}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <p className="mt-6 text-sm leading-relaxed text-slate-700">
          When cube breaks, steel elongation checks, or pressure holds fall
          outside IS acceptance tolerances, reliable{" "}
          
            single window design and build EPC contractors India
          {" "}
          issue immediate Non-Conformance Reports (NCRs) pausing follow-on work
          until root-cause testing completes. That discipline protects the
          client&apos;s investment and defines how a responsible{" "}
          
            fixed price turnkey civil and MEP contractor India
          {" "}
          treats structural permanence.
        </p>
      </section>

      <GoldSwooshDivider />

      {/* SECTION 8: EHS FIELD CHARTER */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div className="mb-10 grid gap-6 lg:grid-cols-12 lg:items-center">
          <div className="space-y-3 lg:col-span-7">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#9a6e04]">
              <HardHat className="h-4 w-4" />
              08 · EHS Field Charter
            </span>
            <h2 className="font-display text-3xl font-semibold text-[#0b2249] sm:text-4xl">
              Zero-Compromise Safety Across Civil, Mechanical &amp; Electrical Fronts
            </h2>
            <p className="text-sm leading-relaxed text-slate-600">
              {COMPANY.team.safetyPolicy} Across multi-story hospitals, live
              urban hotels, and steel warehouse erections, a responsible{" "}
              
                turnkey construction company in India
              {" "}
              integrates safety into daily engineering checklists rather than
              hanging posters before inspections.
            </p>
          </div>
          <div className="rounded-3xl border border-[#e2dfd7] bg-[#0b2249] p-6 text-white lg:col-span-5">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#e6c86b]">
              Incident Escalation Discipline
            </p>
            <p className="mt-2 text-xs leading-relaxed text-slate-200">
              Near-misses, scaffold defects, and electrical faults are logged
              within the same shift by our{" "}
              EPC contractor India{" "}
              marshals and reviewed directly by the project director and{" "}
              design and build company{" "}
              head office. Unified site leadership ensures{" "}
              
                single window design and build EPC contractors India
              {" "}
              and every{" "}
              
                fixed price turnkey civil and MEP contractor India
              {" "}
              sub-crew shares one non-negotiable safety standard.
            </p>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {EHS_CHARTER.map((item) => (
            <div
              key={item.id}
              className="rounded-2xl border border-[#e2dfd7] bg-white p-5 shadow-sm"
            >
              <span className="inline-block rounded bg-[#f8f7f3] px-2 py-0.5 text-[10px] font-bold tracking-wider text-[#9a6e04]">
                {item.id}
              </span>
              <h3 className="mt-2 font-display text-base font-semibold text-[#0b2249]">
                {item.title}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-600">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 9: COMMISSIONING DOSSIER */}
      <section className="bg-blueprint-dark py-16 text-white sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 max-w-3xl space-y-3">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#e6c86b]">
              <ShieldCheck className="h-4 w-4" />
              09 · Commissioning &amp; Handover Dossier
            </span>
            <h2 className="font-display text-3xl font-semibold text-white sm:text-4xl">
              Eight Verified Binders Delivered Before Final Key Transfer
            </h2>
            <p className="text-sm leading-relaxed text-slate-300">
              Handover is far more than removing site barricades. An
              institutional{" "}
              
                turnkey construction company in India
              {" "}
              delivers a complete commissioning archive so your facility team
              operates panels, chillers, pumps, and fire systems safely from day
              one. Every{" "}
              EPC contractor India and{" "}
              design and build company{" "}
              binder below is signed jointly prior to DLP activation.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {COMMISSIONING_BUNDLES.map((b) => (
              <div
                key={b.bundle}
                className="rounded-2xl border border-[#d4af37]/25 bg-[#0b2249]/80 p-5"
              >
                <h3 className="font-display text-sm font-semibold text-[#e6c86b]">
                  {b.bundle}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-200">
                  {b.items}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10 grid gap-6 rounded-3xl border border-[#d4af37]/30 bg-[#0b2249]/70 p-6 sm:p-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#e6c86b]">
                Defect Liability Continuity
              </p>
              <h3 className="mt-2 font-display text-2xl font-semibold text-white">
                Post-Handover Support Without Vendor Passing
              </h3>
            </div>
            <div className="space-y-3 text-sm leading-relaxed text-slate-200 lg:col-span-7">
              <p>
                Owners often discover how fragile split contracts really are
                during the first heavy monsoon after opening. When{" "}
                
                  single window design and build EPC contractors India
                {" "}
                own commissioning, one phone call mobilizes civil, waterproofing,
                electrical, and plumbing technicians under one SLA clock.
              </p>
              <p>
                Retaining a{" "}
                
                  fixed price turnkey civil and MEP contractor India
                {" "}
                guarantees seasonal HVAC re-balancing, fire-pump drill checks,
                and warranty coordination remain backed by documented retention
                security until every post-occupancy ticket closes cleanly.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 10: NATIVE <details> ACCORDION FAQS */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div className="mb-10 max-w-3xl space-y-3">
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#9a6e04]">
            <ClipboardCheck className="h-4 w-4" />
            10 · Technical &amp; Commercial FAQs
          </span>
          <h2 className="font-display text-3xl font-semibold text-[#0b2249] sm:text-4xl">
            Answers From Our Design &amp; Build EPC Desk
          </h2>
          <p className="text-sm leading-relaxed text-slate-600">
            Sixteen practical questions covering contracts, IS codes, fixed-price
            governance, testing, warranties, and Pan-India mobilization. Each
            response reflects how our{" "}
            
              turnkey construction company in India
            {" "}
            evaluates commercial risk, executes as an{" "}
            EPC contractor India,
            and delivers as a transparent{" "}
            design and build company.
          </p>
        </div>

        <div className="grid gap-4 lg:grid-cols-2">
          {FAQS.map((faq, idx) => (
            <details
              key={faq.question}
              open={idx < 2}
              className="group rounded-2xl border border-[#e2dfd7] bg-white p-5 shadow-sm transition-colors open:border-[#d4af37]"
            >
              <summary className="flex cursor-pointer list-none items-start justify-between gap-4 font-display text-[15px] font-semibold leading-snug text-[#0b2249]">
                <span>
                  <span className="mr-2 text-xs font-bold text-[#9a6e04]">
                    Q{String(idx + 1).padStart(2, "0")}
                  </span>
                  {faq.question}
                </span>
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[#d4af37]/50 text-xs font-bold text-[#9a6e04] transition-transform group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="mt-3 border-t border-[#e2dfd7] pt-3 text-xs leading-relaxed text-slate-600 sm:text-[13px]">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>
      </section>

      {/* SECTION 11: PROPOSAL DESK & QUOTE FORM */}
      <section
        id="proposal-desk"
        className="border-t border-[#e2dfd7] bg-white py-14 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-5">
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#9a6e04]">
                <Layers className="h-4 w-4" />
                11 · Initiate Turnkey Proposal
              </span>
              <h2 className="font-display text-3xl font-semibold text-[#0b2249]">
                Request a Design &amp; Build EPC Feasibility Review
              </h2>
              <p className="text-sm leading-relaxed text-slate-600">
                Share your plot dimensions, sector requirements, and target
                timeline. Our desk evaluates feasibility as one of India&apos;s
                field-focused{" "}
                
                  single window design and build EPC contractors India
                {" "}
                and prepares a clear stage-gate brief tailored for a{" "}
                
                  fixed price turnkey civil and MEP contractor India
                {" "}
                partnership.
              </p>
              <div className="space-y-3 rounded-2xl border border-[#e2dfd7] bg-[#f8f7f3] p-5 text-xs text-slate-700">
                <p className="font-bold uppercase tracking-wider text-[#0b2249]">
                  Corporate Headquarters
                </p>
                <p>{COMPANY.corporateOffice.full}</p>
                <p>
                  Phone:{" "}
                  <a
                    href={COMPANY.phoneHref}
                    className="font-semibold text-[#0b2249] hover:text-[#9a6e04]"
                  >
                    {COMPANY.phoneDisplay}
                  </a>{" "}
                  · Email:{" "}
                  <a
                    href={`mailto:${COMPANY.emailPrimary}`}
                    className="font-semibold text-[#0b2249] hover:text-[#9a6e04]"
                  >
                    {COMPANY.emailPrimary}
                  </a>
                </p>
                <p>
                  Direct Director Desk:{" "}
                  <span className="font-semibold text-[#0b2249]">
                    {COMPANY.leadership.name}
                  </span>{" "}
                  ({COMPANY.leadership.experience} Civil &amp; PEB Experience)
                </p>
                <p className="text-[11px] text-slate-500">
                  {COMPANY.legalName} · CIN: {COMPANY.cin}
                </p>
              </div>
              <div className="flex flex-wrap gap-3 text-xs">
                <Link
                  href="/our-services/construction-consultancy"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#0b2249]/25 px-4 py-2 font-semibold text-[#0b2249] transition-colors hover:border-[#d4af37] hover:text-[#9a6e04]"
                >
                  Compare With PMC Advisory
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <Link
                  href="/projects"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#0b2249]/25 px-4 py-2 font-semibold text-[#0b2249] transition-colors hover:border-[#d4af37] hover:text-[#9a6e04]"
                >
                  Browse Completed Projects
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>

            <div className="rounded-3xl border border-[#e2dfd7] bg-[#f8f7f3] p-6 shadow-sm sm:p-8 lg:col-span-7">
              <QuoteForm formType="Design & Build EPC Page Quote" />
            </div>
          </div>
        </div>
      </section>

      <SharedCTA
        eyebrow="TURNKEY DESIGN & BUILD EPC · PAN-INDIA"
        heading="Single-Window Accountability From Soil Test to Handover Keys."
        description="Connect with Aamira Infraventure's Gurugram headquarters to scope a fixed-price turnkey civil, PEB, and MEP build across Delhi NCR, Haryana, UP, Bihar, Rajasthan, or Gujarat."
        primaryLabel="Book EPC Consultation"
        primaryHref="/contact-us"
        secondaryLabel="View PMC Consultancy"
        secondaryHref="/our-services/construction-consultancy"
      />
    </main>
  );
}
