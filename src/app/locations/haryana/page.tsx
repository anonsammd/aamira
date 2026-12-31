import Link from "next/link";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  ChevronDown,
  ClipboardCheck,
  Compass,
  Droplets,
  Factory,
  HardHat,
  Hospital,
  Hotel,
  Layers,
  Mail,
  MapPin,
  Phone,
  Route,
  ShieldCheck,
  Warehouse,
} from "lucide-react";
import {
  aioseoGraphJsonLd,
  buildMetadata,
  breadcrumbJsonLd,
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

const K1 = "best construction company in Haryana";
const K2 = "best industrial builders in Haryana";
const K3 = "best PEB contractor in Haryana";
const K4 = "best HSIIDC turnkey factory and warehouse EPC contractors Haryana";
const K5 = "best commercial, hospital and DI pipeline contractors NH-48 NH-44";

export const metadata = buildMetadata({
  title: "Best Construction Company in Haryana | Aamira Infra",
  description:
    "Gurugram-HQ Aamira Infraventure: HSIIDC PEB factories, warehouses, hospitals, SCO builds & JJM DI pipelines across NH-48, NE-4 & NH-44 Haryana.",
  path: "/locations/haryana",
  ogImage: "/images/team/team-dedication-works.jpg",
  imageAlt:
    "Aamira Infraventure engineers supervising structural reinforcement and civil construction in Haryana",
  keywords: [K1, K2, K3, K4, K5],
});

const HIGHWAY_STATS = [
  {
    code: "NH-48",
    title: "Gurugram • Manesar • Bawal",
    detail: `HQ corridor: ${K1}, ${K2} & ${K4}.`,
  },
  {
    code: "NE-4",
    title: "Faridabad • Palwal • Ballabgarh",
    detail: `JJM DI pipeline hub: ${K5} & ${K3}.`,
  },
  {
    code: "NH-44",
    title: "Sonipat • Kharkhoda • Panipat • Karnal",
    detail: `Cold-chain belt: ${K2}, ${K3} & ${K4}.`,
  },
  {
    code: "Z III–IV",
    title: "IS 1893 Seismic Design",
    detail: `Seismic design: ${K3}, ${K1} & ${K5}.`,
  },
];

const ANCHOR_LINKS = [
  { label: "4-Belt Matrix", href: "#corridors" },
  { label: "HQ & Faridabad", href: "#dual-hubs" },
  { label: "PEB & FM2 Slabs", href: "#peb-fm2" },
  { label: "DI & JJM Track", href: "#di-jjm" },
  { label: "Compliance", href: "#compliance" },
  { label: "Tier-2 Expansion", href: "#tier2-commercial" },
  { label: "EPC Phases", href: "#process-milestones" },
  { label: "Quote", href: "#haryana-quote" },
  { label: "FAQs", href: "#faqs" },
];

const CORRIDOR_MATRIX = [
  {
    belt: "NH-48 Belt",
    nodes: "Gurugram, Manesar, Dharuhera, Bawal",
    seismic: "Zone IV/III edge • 47 m/s wind",
    soil: "Alluvial silty sand; raft or pile footings",
    authorities: "GMDA, DTCP, HSVP, HSIIDC, HSPCB",
    assets: "Offices, SCOs, auto plants, warehouses, hospitals",
    priority: `FM2 slabs & steel: ${K4}, ${K1} & ${K3}.`,
  },
  {
    belt: "Faridabad / NE-4",
    nodes: "Faridabad, Ballabgarh, Prithla, Palwal",
    seismic: "Zone IV • 47 m/s wind",
    soil: "Yamuna alluvium with clay pockets",
    authorities: "MCF, HSVP, HSIIDC, PHED, HSPCB",
    assets: "Factories, sheds, DI/CI mains, commercial",
    priority: `Live expansions & mains: ${K5}, ${K2} & ${K1}.`,
  },
  {
    belt: "NH-44 Belt",
    nodes: "Sonipat, Kharkhoda, Panipat, Karnal, Ambala",
    seismic: "Zone IV • 47 m/s wind",
    soil: "Deep alluvium; dewatering & sub-base prep",
    authorities: "HSIIDC, HSVP, DTCP, PHED, HSPCB",
    assets: "EV/auto, textiles, cold-chain, hospitals, hotels",
    priority: `Long-span sheds: ${K3}, ${K4} & ${K2}.`,
  },
  {
    belt: "West Haryana (Z-III)",
    nodes: "Rohtak, Rewari, Jhajjar, Bhiwani, Hisar, Sirsa",
    seismic: "Zone III • 47 m/s wind",
    soil: "Semi-arid loam & kankar nodules",
    authorities: "HSIIDC, HSVP, DTCP, PHED, HSPCB",
    assets: "Agro storage, SCOs, hospitals, hostels, halls",
    priority: `Heat-shielded builds: ${K1}, ${K2}, ${K3} & ${K5}.`,
  },
];

const CORRIDOR_DEEP_CARDS = [
  {
    id: "NH-48",
    title: "NH-48 Expressway Belt: Gurugram, IMT Manesar, Dharuhera & Bawal",
    subtitle: "HQ Corporate, Auto & Logistics Spine",
    paragraphs: [
      `Operating from Ansal's Corporate Plaza, Palam Vihar in Gurugram keeps Aamira Infraventure positioned along Haryana's flagship expressway. Promoters planning plots from IMT Manesar to Bawal evaluate the ${K1} on supervision rigor and single-point coordination. Rapid civil work preserves tight investment timelines.`,
      `Automotive OEMs and logistics parks engage the ${K2} for clear-span halls paired with recessed docks. High-bay racking makes the ${K3} essential for crane girders, bracing, and leak-proof standing-seam roofing.`,
      `HSIIDC plots require aligned setbacks, fire tanks, and drainage profiles. Appointing the ${K4} eliminates delays between footings and steel erection. Urban parcels also demand the ${K5} for deep basements, clinics, and utility mains under live traffic.`,
      `Whether building an engineering plant in Dharuhera or a multi-level office near Gurugram, owners compare the ${K1} against the ${K2} and the ${K3} on transparent BOQs, mill test certificates, and daily safety logs.`,
    ],
    highlights: [
      `Direct mobilization from Gurugram HQ by the ${K1}`,
      `Zone IV ductile detailing via the ${K5}`,
      `HSIIDC turnkey plants via the ${K4} & ${K2}`,
    ],
  },
  {
    id: "NE-4",
    title: "Faridabad, Ballabgarh, Palwal & NE-4 Corridor",
    subtitle: "Heavy Engineering & Completed JJM Hub",
    paragraphs: [
      `Faridabad blends legacy manufacturing clusters with rapid NE-4 growth toward Palwal. Owners upgrading live plants need the ${K1} to pour footings beside operating lines without halting dispatch. Strict barricading protects workers and cranes.`,
      `Our completed 100 mm I/D DI pipeline and JJM tap connections for Sarvo Technologies Limited validate our utility execution. Public and private clients value the ${K5} who treat trenching, bedding, and hydrostatic tests rigorously.`,
      `When retrofitting sheds for solar loads, manufacturers hire the ${K3} to inspect anchor bolts and upgrade purlins. Industrial estates near Prithla rely on the ${K2} and the ${K4} to unify sheds, boundary walls, and ETP basins.`,
      `MCF Faridabad infill sites move faster when coordinated by the ${K5} alongside experienced ${K4} supervisors who sequence utility shifts ahead of paving.`,
    ],
    highlights: [
      `Verified Faridabad JJM mains via the ${K5} & ${K1}`,
      `Brownfield shed extensions via the ${K2} & ${K3}`,
      `Estate infrastructure from the ${K4}`,
    ],
  },
  {
    id: "NH-44",
    title: "NH-44 Belt: Sonipat, Kharkhoda, Panipat, Karnal & Ambala",
    subtitle: "Agro, Textile, Mobility & Cold-Chain Spine",
    paragraphs: [
      `Growth accelerates northward through Rai, Kundli, Panipat, Karnal, and Ambala—paired with Kharkhoda's expanding industrial zone. Agro-processors hire the ${K1} to solve high alluvial water tables and monsoon dewatering before heavy slab pours.`,
      `Textile and packaging units trust the ${K2} for daylight monitors, effluent channels, and welfare blocks. Wide automated lines benefit when the ${K3} designs rigid portal frames with thermal sandwich panels.`,
      `Large allotments reward promoters choosing the ${K4} for milestone-linked steel procurement and FM2 floor flatness. Rising urban demand around Sonipat and Panipat simultaneously calls for the ${K5} to build hospitals, hotels, and water mains.`,
      `From cold-storage docks to highway banquet complexes, teams combining the ${K3} with the ${K4} deliver tighter handovers along NH-44.`,
    ],
    highlights: [
      `Dewatering & sub-base control via the ${K2} & ${K3}`,
      `Cold-chain roofs via the ${K3} & ${K4}`,
      `Clinics & water grids via the ${K5} & ${K1}`,
    ],
  },
  {
    id: "Z-III",
    title: "Rohtak, Rewari, Jhajjar, Bhiwani, Hisar & Sirsa",
    subtitle: "Zone III West & Central Haryana Hubs",
    paragraphs: [
      `Expressway links have unlocked strong commercial and institutional momentum across Rohtak, Rewari, Jhajjar, Hisar, and Sirsa. District investors seek the ${K1} for metro-grade civil quality with practical local aggregate sourcing.`,
      `Agro-warehousing and machinery firms partner with the ${K2} for high-plinth storage resistant to dust and runoff. Wide roofs endure summer gusts cleanly when designed by the ${K3} using proper flange bracing.`,
      `New plots around IMT Rohtak and Rewari benefit from the ${K4} bundling concrete roads, transformer plinths, and warehouse bays. City centers engage the ${K5} for NABH-ready hospitals, SCO plazas, and potable water supply networks.`,
      `Balanced Zone III structural steel optimization lets the ${K1} and the ${K4} control lifecycle cost without compromising wind or thermal durability.`,
    ],
    highlights: [
      `Zone III steel frames via the ${K3} & ${K2}`,
      `Regional parks via the ${K4} & ${K1}`,
      `Hospitals, SCOs & mains via the ${K5} & ${K3}`,
    ],
  },
];

const PEB_SPEC_TABLE = [
  {
    facility: "Light Assembly Unit",
    foundation: "Isolated RCC footings & GSB sub-base",
    structure: `Tapered PEB frame by the ${K3}`,
    flooring: `Laser-screeded densified slab via the ${K2}`,
    envelope: `Insulated roof & skylights by the ${K3}`,
    utilities: `Fire tank & trenches by the ${K2}`,
  },
  {
    facility: "Heavy Manufacturing Factory",
    foundation: "Stepped pedestals & machine pits",
    structure: `Columns & EOT girders via the ${K4}`,
    flooring: `High-MPA armored slab via the ${K4}`,
    envelope: `Standing-seam roof & vents by the ${K3}`,
    utilities: `DG yard & ETP/STP by the ${K1}`,
  },
  {
    facility: "Grade-A High-Bay Warehouse",
    foundation: `Geotech footings & dock walls via the ${K1}`,
    structure: `Solar-ready PEB frame by the ${K3}`,
    flooring: `TR34 FM2 polished floor by the ${K4}`,
    envelope: `Thermal liner & dock bays via the ${K2}`,
    utilities: `Fire road & DI hydrant loop by the ${K5}`,
  },
];

const DI_MILESTONES = [
  {
    step: "01",
    title: "Route Survey & Utility Mapping",
    desc: `Total-station route & cable mapping by the ${K5} and the ${K1}.`,
  },
  {
    step: "02",
    title: "Controlled Trenching & Shoring",
    desc: `Hydraulic breaking, shoring & barricades by the ${K1} and the ${K2}.`,
  },
  {
    step: "03",
    title: "Granular Bedding & Laser Invert",
    desc: `Compacted sand bedding & laser invert via the ${K2} and the ${K5}.`,
  },
  {
    step: "04",
    title: "100 mm DI Jointing & Thrust Blocks",
    desc: `EPDM jointing & thrust blocks for Sarvo Technologies via the ${K5} and the ${K4}.`,
  },
  {
    step: "05",
    title: "Hydrostatic Pressure Testing",
    desc: `Zero-leak logs & disinfection via the ${K4} and the ${K3}.`,
  },
  {
    step: "06",
    title: "FHTC Taps & Road Reinstatement",
    desc: `JJM taps & flush road patching via the ${K5} and the ${K2}.`,
  },
];

const AUTHORITY_ROWS = [
  {
    authority: "HSIIDC",
    scope: "IMT Manesar, Bawal, Kundli, Rai, Kharkhoda, Rohtak",
    focus: `Setbacks, FAR & fire radii via the ${K4} and the ${K3}.`,
  },
  {
    authority: "HSVP",
    scope: "Urban institutional, hospital & SCO markets",
    focus: `Zoning, DPC & basement safety via the ${K1} and the ${K5}.`,
  },
  {
    authority: "DTCP Haryana",
    scope: "Licensed commercial, CLU warehouses & hotels",
    focus: `Building plans & CLU buffers via the ${K2} and the ${K4}.`,
  },
  {
    authority: "GMDA",
    scope: "Gurugram roads, drainage & potable supply",
    focus: `Utility shifting & storm drains via the ${K5} and the ${K1}.`,
  },
  {
    authority: "MCF Faridabad",
    scope: "Urban plans, water/sewer & road cuts",
    focus: `Clean trenches & reinstatement via the ${K5} and the ${K2}.`,
  },
  {
    authority: "PHED Haryana",
    scope: "JJM water mains, boosters & FHTC taps",
    focus: `Pipe class & pressure logs via the ${K1} and the ${K5}.`,
  },
  {
    authority: "HSPCB",
    scope: "CTE/CTO, STP/ETP & dust-control norms",
    focus: `Wheel-wash, screens & ETP tanks via the ${K3} and the ${K4}.`,
  },
];

const COMPLIANCE_CHECKLIST = [
  {
    stage: "Geotechnical & Survey Checks",
    items: [
      `Soil bores & SBC risk checks by the ${K1} and the ${K2}`,
      `Topographical plinth alignment by the ${K4} and the ${K3}`,
      `Utility mapping & shoring checks by the ${K5} and the ${K1}`,
    ],
  },
  {
    stage: "IS & NBC Code Governance",
    items: [
      `Zone IV/III detailing (IS 1893) by the ${K2} and the ${K3}`,
      `47 m/s wind PEB checks (IS 875) by the ${K3} and the ${K4}`,
      `NBC 2016 fire stairs & cubes by the ${K1} and the ${K5}`,
    ],
  },
  {
    stage: "Environmental & EHS Controls",
    items: [
      `Recharge pits & ETP basins by the ${K4} and the ${K5}`,
      `Mandatory PPE & shoring by the ${K2} and the ${K1}`,
      `Dust screens & debris staging by the ${K3} and the ${K2}`,
    ],
  },
  {
    stage: "Testing & Handover Dossiers",
    items: [
      `Hydrostatic DI test logs by the ${K5} and the ${K2}`,
      `TR34 FM2 flatness audits by the ${K4} and the ${K3}`,
      `As-built civil & MEP dossiers by the ${K1} and the ${K4}`,
    ],
  },
];

const TIER2_TRACKS = [
  {
    icon: Building2,
    tag: "Commercial",
    title: "SCO Plots, Retail & Office Campuses",
    cities: "Gurugram • Faridabad • Sonipat • Panipat • Karnal • Rohtak • Hisar",
    body: [
      `HSVP markets and DTCP belts are scaling rapidly into multi-level SCO blocks and banking offices. Owners hire the ${K1} for basement waterproofing, efficient column grids, and solar-resistant glazing/ACP facades.`,
      `Active commercial streets require tight lift-shaft precision, VRV decks, and fire-sprinkler coordination delivered by the ${K5} and supported by the ${K2}.`,
    ],
    points: [
      "Crystalline basement waterproofing & lift-pit seepage control",
      "Glazing, ACP cladding & flexible carpet-efficient RCC slabs",
    ],
  },
  {
    icon: Hospital,
    tag: "Healthcare",
    title: "Multi-Specialty NABH-Ready Hospitals",
    cities: "Panipat • Karnal • Sonipat • Rohtak • Rewari • Ambala • Hisar",
    body: [
      `Using real hospital builds (Million Hope Pvt. Ltd. Aurangabad, RS Healthcare Dehri-on-Son, Shalyam Hospital Gopalganj), the ${K1} and ${K5} deliver clinical precision.`,
      `Promoters trust the ${K5} for wide stretcher corridors, vibration-controlled OT slabs, medical gas risers, and clean ambulance aprons—paired with dependable civil execution from the ${K4}.`,
    ],
    points: [
      "NABH-aligned OPD, ICU, OT & inpatient circulation",
      "Dedicated medical gas, laminar HVAC & STP/ETP shafts",
    ],
  },
  {
    icon: Hotel,
    tag: "Hospitality",
    title: "Hotels, Banquets & Institutional Campuses",
    cities: "NH-44 Karnal–Panipat • NH-48 Bawal • Rohtak • Rewari • Ambala",
    body: [
      `Highway hotels, banquets, and schools—backed by The Grand Dreams (Delhi) and Seth MR Jaipuriya School (Lucknow)—rely on the ${K1} and ${K5}.`,
      `Combining RCC cores with steel banquet roofs allows the ${K3} to accelerate spans while the ${K2} delivers campus utilities on academic deadlines.`,
    ],
    points: [
      "Column-free banquet halls with heavy RCC transfer beams",
      "Kitchen exhaust shafts, acoustic walls & wet-area waterproofing",
    ],
  },
];

const EPC_PHASES = [
  {
    phase: "Phase 01",
    title: "Geotech & Feasibility",
    desc: `Soil bores & TCO value engineering via the ${K1} and the ${K3}.`,
  },
  {
    phase: "Phase 02",
    title: "Drawings & Statutory Pack",
    desc: `Clash-checked RCC, PEB & MEP packs via the ${K4} and the ${K5}.`,
  },
  {
    phase: "Phase 03",
    title: "Substructure & Utilities",
    desc: `Footings, fire tanks & mains via the ${K2} and the ${K1}.`,
  },
  {
    phase: "Phase 04",
    title: "RCC & PEB Erection",
    desc: `Column, rafter & roof erection via the ${K3} and the ${K2}.`,
  },
  {
    phase: "Phase 05",
    title: "FM2 Slabs, Facade & MEP",
    desc: `FM2 slabs, glazing & MEP via the ${K4} and the ${K3}.`,
  },
  {
    phase: "Phase 06",
    title: "Testing & Handover",
    desc: `Pressure tests & O&M dossiers via the ${K5} and the ${K1}.`,
  },
];

const DISTRICT_MATRIX = [
  {
    city: "Gurugram & Golf Course Ext.",
    zone: "Zone IV • NH-48",
    note: `Offices, SCO retail, and deep basements rely on the ${K1}, ${K4}, and ${K5}.`,
  },
  {
    city: "IMT Manesar & Dharuhera",
    zone: "Zone IV • NH-48",
    note: `Tier-1 auto suppliers appoint the ${K2}, the ${K3}, and the ${K4} for clear-span fabrication bays, crane beams, and armored floor slabs.`,
  },
  {
    city: "Bawal Industrial Estate",
    zone: "Zone III Edge • NH-48",
    note: `Export factories expanding near Bawal choose the ${K3} and the ${K4} to align HSIIDC setbacks, solar-ready roofs, and TR34 FM2 warehouse aisles.`,
  },
  {
    city: "Faridabad & Ballabgarh",
    zone: "Zone IV • NE-4",
    note: `After our Sarvo Technologies JJM pipeline, owners trust the ${K5}, ${K2}, and ${K1} for live expansions.`,
  },
  {
    city: "Prithla & Palwal",
    zone: "Zone IV • NE-4",
    note: `Expressway logistics parks near Palwal trust the ${K4} and the ${K3} for raised dock retaining walls, canopies, and heavy-duty fire roads.`,
  },
  {
    city: "Sonipat, Kundli & Rai",
    zone: "Zone IV • NH-44",
    note: `Food-processing plants and e-commerce hubs hire the ${K2}, the ${K3}, and the ${K4} to solve monsoon dewatering and high-bay racking loads.`,
  },
  {
    city: "Kharkhoda Mobility Zone",
    zone: "Zone IV • KMP West",
    note: `Emerging supplier plots near Kharkhoda require the ${K1}, the ${K3}, and the ${K4} for rapid anchor-bolt civil work and coordinated PEB erection.`,
  },
  {
    city: "Panipat & Karnal",
    zone: "Zone IV • NH-44",
    note: `Mills, hospitals, and hotels hire the ${K1}, ${K2}, ${K4}, and ${K5} for roofs and mains.`,
  },
  {
    city: "Ambala Industrial Nodes",
    zone: "Zone IV • NH-44",
    note: `Northern logistics depots and healthcare centers verify the ${K1}, the ${K3}, and the ${K5} on structural steel MTCs and fire-compliant staircases.`,
  },
  {
    city: "Rohtak, Rewari & Jhajjar",
    zone: "Zone III • Central/West",
    note: `IMT Rohtak and Rewari investors turn to the ${K2}, the ${K3}, and the ${K4} for thermally efficient factory bays and concrete yard paving.`,
  },
  {
    city: "Hisar, Bhiwani & Sirsa",
    zone: "Zone III • West Haryana",
    note: `Agro warehouses, SCO plazas, and regional hospitals choose the ${K1}, the ${K4}, and the ${K5} for wind-safe envelopes and leak-proof utility grids.`,
  },
  {
    city: "Panchkula & Pinjore Belt",
    zone: "Zone IV • Foothills",
    note: `Foothill slopes rely on the ${K1}, ${K2}, and ${K5} for retaining walls and drains.`,
  },
];

const PEB_QA_CHECKPOINTS = [
  {
    title: "Anchor-Bolt Tolerance",
    text: `Surveyed templates align steel erection by the ${K3}, ${K4}, and ${K2}.`,
  },
  {
    title: "Armored Slab Joints",
    text: `Steel rails & dowels protect FM2 aisles built by the ${K2}, ${K4}, and ${K5}.`,
  },
  {
    title: "Standing-Seam Roofing",
    text: `Concealed clips keep 47 m/s wind-tight roofs via the ${K3} and ${K1}.`,
  },
  {
    title: "Crane Girder Checks",
    text: `Surge girders stabilize EOT cranes built by the ${K2}, ${K3}, and ${K4}.`,
  },
  {
    title: "Dock & Apron Slabs",
    text: `Trailer turning zones endure cycles via the ${K4}, ${K2}, and ${K3}.`,
  },
  {
    title: "ETP/STP & Hydrants",
    text: `Effluent tanks & DI loops stay coordinated via the ${K5}, ${K1}, and ${K3}.`,
  },
];

const PIPELINE_QA_NOTES = [
  {
    title: "Invert & Air Control",
    text: `Laser gradients & air valves keep lines clear via the ${K5} and ${K1}.`,
  },
  {
    title: "RCC Thrust Blocks",
    text: `Bends lock axial surge safely via the ${K2}, ${K5}, and ${K3}.`,
  },
  {
    title: "Cross-Utility Safety",
    text: `Trial pits map buried lines via the ${K4} and ${K5}.`,
  },
  {
    title: "FHTC & Chlorination",
    text: `Tap verification closes JJM milestones via the ${K5} and ${K2}.`,
  },
];

const FAQS = [
  {
    question: `Why choose Aamira Infraventure as the ${K1}?`,
    answer: `Headquartered in Gurugram (Ansal's Corporate Plaza, Palam Vihar) with a 50+ member workforce led by Founder & Director Mr. Manish Kumar Rai (14+ years experience), Aamira has been delivering since 2018—executing RCC, PEB, FM2 slabs, pipelines, hospitals, and hotels with transparent QA/EHS discipline expected from the ${K1}.`,
  },
  {
    question: `Which Haryana corridors do the ${K2} cover from Gurugram HQ?`,
    answer: `We cover NH-48 (Gurugram, IMT Manesar, Dharuhera, Bawal), NE-4 (Faridabad, Ballabgarh, Palwal), NH-44 (Sonipat, Kharkhoda, Panipat, Karnal, Ambala), and West Haryana (Rohtak, Rewari, Jhajjar, Hisar, Sirsa). Promoters hiring the ${K2} receive direct HQ supervision.`,
  },
  {
    question: `What real Haryana utility project proves the ${K5}?`,
    answer: `In Faridabad, Aamira completed laying of a 100 mm I/D DI/CI water supply pipeline and JJM (PHD) Functional Household Tap Connections for Sarvo Technologies Limited—covering trenching, bedding, thrust blocks, hydrostatic testing, and reinstatement as the ${K5}.`,
  },
  {
    question: `How does Seismic Zone IV vs III affect builds led by the ${K1}?`,
    answer: `Gurugram, Faridabad, Sonipat, Panipat, Karnal, and Ambala fall in Zone IV, requiring IS 13920 ductile detailing. Rohtak, Rewari, Hisar, and Sirsa sit mainly in Zone III. The ${K1} calibrates every foundation and bracing frame accordingly.`,
  },
  {
    question: `Why hire the ${K3} for manufacturing sheds and warehouses?`,
    answer: `Clear-span portal frames, EOT crane girders, solar-ready purlins, and standing-seam roofs demand precision fabrication. The ${K3} cuts erection timelines while protecting IS 800 structural safety and 47 m/s wind resistance.`,
  },
  {
    question: `Can the ${K4} deliver TR34 FM2 superflat warehouse flooring?`,
    answer: `Yes. Applying our completed dust-proof FM2 warehouse flooring and polish experience for LM Steel (Ghaziabad), the ${K4} executes controlled-shrinkage pours, armored joints, laser flatness audits, and silicate densification.`,
  },
  {
    question: `Which authorities do the ${K4} coordinate across Haryana?`,
    answer: `Key agencies include HSIIDC, HSVP, DTCP Haryana, GMDA, MCF Faridabad, PHED Haryana, and HSPCB. Early coordination by the ${K4} keeps setbacks, fire radii, STP/ETP tanks, and CTE/CTO filings aligned.`,
  },
  {
    question: `Do the ${K2} handle both greenfield plants and brownfield expansions?`,
    answer: `Yes. From new HSIIDC allotments to bay extensions beside operating machinery, the ${K2} deploy dust screens, shoring, and staged utility tie-ins so factory output stays uninterrupted.`,
  },
  {
    question: `What scope is covered by the ${K5} for JJM water pipelines?`,
    answer: `Survey, utility detection, trenching, granular bedding, 100 mm DI/CI jointing, thrust blocks, valve chambers, hydrostatic testing, disinfection, FHTC taps, and road reinstatement are all executed by the ${K5}.`,
  },
  {
    question: `How do the ${K5} approach hospital construction in Tier-2 Haryana?`,
    answer: `Using real delivery experience from Million Hope Pvt. Ltd. (Aurangabad), RS Healthcare (Dehri-on-Son), and Shalyam Hospital (Gopalganj), the ${K5} integrate NABH-ready stretcher corridors, OT vibration control, medical gas risers, and HVAC shafts cleanly.`,
  },
  {
    question: `Should I choose PEB or RCC with the ${K3}?`,
    answer: `PEB excels for clear-span factories, high-bay warehouses, and crane sheds; RCC suits multi-story offices, hospitals, hotels, and vaults. Hybrid campuses built by the ${K3} combine both systems seamlessly.`,
  },
  {
    question: `Do the ${K1} construct commercial SCO plots and banquet hotels?`,
    answer: `Yes. We execute HSVP SCO buildings, glazing/ACP facades, basements, and large-span banquet hotels—leveraging active work at The Grand Dreams (Kapashera, Delhi)—under one accountable ${K1} contract.`,
  },
  {
    question: `How do the ${K2} enforce EHS safety and quality on site?`,
    answer: `Mandatory PPE, height harnesses, trench shoring, third-party concrete cube testing, steel mill test certificates, and engineer-signed rebar inspections guide every shift under the ${K2}.`,
  },
  {
    question: `Can the ${K3} upgrade existing Haryana factories for rooftop solar?`,
    answer: `Yes. Structural audits verify existing column and purlin reserves before adding bracing, gussets, or standing-seam clamps—keeping assets wind-safe under the ${K3}.`,
  },
  {
    question: `Do the ${K4} manage monsoon dewatering along NH-44?`,
    answer: `High water tables around Sonipat, Panipat, and low-lying Faridabad pockets require sump/wellpoint dewatering, elevated aggregate pads, and RMC backup plans managed proactively by the ${K4}.`,
  },
  {
    question: `How can I contact the ${K1} Gurugram HQ for a quote?`,
    answer: `Visit SF-328, Tower A, Ansal's Corporate Plaza, Palam Vihar, Gurugram – 122017 (Mon–Sat, 11:00 AM–8:00 PM), call ${COMPANY.phoneDisplay}, or email ${COMPANY.emailPrimary} to brief the ${K1} engineering desk directly.`,
  },
  {
    question: `Do the ${K2} build internal concrete roads and fire-tender aprons?`,
    answer: `Yes. Heavy-axle CC/bituminous driveways, weighbridge slabs, and perimeter turning radii are routinely executed alongside industrial sheds by the ${K2} and the ${K4}.`,
  },
  {
    question: `What warranty and testing records accompany PEB roofs from the ${K3}?`,
    answer: `Steel mill test certificates, weld inspection checks, bolt-torque logs, and watertight standing-seam checks accompany every structure delivered by the ${K3}.`,
  },
  {
    question: `How do the ${K4} coordinate STP and ETP civil tanks for HSPCB compliance?`,
    answer: `Watertight M30/crystalline-admixed RCC tanks, baffle walls, oil traps, and discharge chambers are sized directly into site layouts by the ${K4} ahead of CTE/CTO reviews.`,
  },
  {
    question: `Can the ${K5} integrate hospital medical gas shafts inside existing plans?`,
    answer: `Coordinated RCC sleeves, dedicated risers, and clean/dirty shaft separation prevent structural core cutting later—standard hospital practice for the ${K5}.`,
  },
  {
    question: `How do the ${K1} keep industrial and commercial BOQs transparent?`,
    answer: `Itemized concrete grades, TMT steel specs, PEB tonnage parameters, flooring standards, and pipeline classes are locked upfront so owners comparing the ${K1}, the ${K2}, and the ${K3} review clear scope boundaries.`,
  },
  {
    question: `What dock height and canopy clearances do the ${K4} recommend on NH-48 and NH-44?`,
    answer: `Dock heights follow actual trailer fleets while cantilevered canopies shelter loading bays from monsoon runoff—engineered cleanly by the ${K3} and the ${K4}.`,
  },
  {
    question: `Can the ${K5} execute DI fire-hydrant loops inside private HSIIDC factories?`,
    answer: `Yes. Pressurized DI/CI external hydrant rings, sluice-valve chambers, and thrust blocks follow the exact hydrostatic test discipline delivered by the ${K5} in Faridabad.`,
  },
  {
    question: `Why do institutional developers verify past work with the ${K2} before award?`,
    answer: `Inspecting live rebar logs, safety PPE discipline, and real completed builds separates accountable firms like the ${K2}, the ${K3}, and the ${K1} from unverified brokers.`,
  },
  {
    question: `Do the ${K3} and the ${K4} support phased factory expansion?`,
    answer: `Expandable end-wall bays, reserve column loads, and stub-out utility sleeves let Haryana manufacturers scale seamlessly with the ${K3} and the ${K4}.`,
  },
  {
    question: `How fast can the ${K1} mobilize to Panipat, Karnal, Rohtak, or Hisar?`,
    answer: `Connected through NH-48, KMP, and NH-44, our Gurugram command desk mobilizes site engineers, surveying tools, and labor rapidly to serve owners hiring the ${K1} and the ${K5}.`,
  },
  {
    question: `What geotechnical tests do the ${K2} require before footing excavation?`,
    answer: `Borehole logs, SBC bearing capacity, water-table depth, and chemical soil checks guide isolated, raft, or pile foundations executed by the ${K2}.`,
  },
  {
    question: `Do the ${K4} offer single-point turnkey responsibility for both shed and office wing?`,
    answer: `Yes. Pairing RCC corporate admin blocks with PEB manufacturing bays under one schedule gives promoters streamlined delivery from the ${K4} and the ${K3}.`,
  },
  {
    question: `Are structural retrofits and brownfield slab repairs offered by the ${K2}?`,
    answer: `Yes. Industrial bay extensions, floor densification upgrades, and column strengthening alongside live production lines fall squarely within the expertise of the ${K2} and the ${K1}.`,
  },
  {
    question: `How do the ${K5} protect urban traffic during municipal pipeline trenching?`,
    answer: `Reflective barricading, night warning lights, staged spoil clearance, shoring, and flush road reinstatement safeguard commuters under the ${K5}.`,
  },
  {
    question: `Does Aamira offer both turnkey EPC and PMC consultancy as the ${K1}?`,
    answer: `Yes. Clients select full Design & Build EPC, item-rate civil contracts, PMC consultancy, or landowner joint ventures directly with the ${K1}, the ${K2}, and the ${K4}.`,
  },
];

export default function HaryanaLocationPage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Locations", path: "/locations" },
            { name: "Haryana", path: "/locations/haryana" },
          ]),
          locationBusinessJsonLd({
            slug: "haryana",
            name: "Haryana (Corporate HQ State)",
            regionLabel: "Haryana — NH-48, NE-4 & NH-44 Corridors",
            description:
              "Gurugram-headquartered civil construction, PEB factory, TR34 FM2 warehouse, hospital, hotel, commercial SCO, and JJM DI water pipeline EPC contractor across Haryana.",
            areaServed: [
              "Haryana",
              "Gurugram",
              "IMT Manesar",
              "Dharuhera",
              "Bawal",
              "Faridabad",
              "Palwal",
              "Sonipat",
              "Kharkhoda",
              "Panipat",
              "Karnal",
              "Ambala",
              "Rohtak",
              "Rewari",
              "Jhajjar",
              "Hisar",
              "Sirsa",
            ],
            services: [
              "Turnkey Design & Build EPC",
              "HSIIDC Factory & PEB Steel Construction",
              "Grade-A Warehouse & TR34 FM2 Flooring",
              "100mm DI/CI Water Supply Pipeline & JJM Tap Connections",
              "Multi-Specialty Hospital & NABH-Ready Construction",
              "Commercial SCO & Office Construction",
              "Hotel, Banquet & Institutional Campus Construction",
            ],
          }),
          faqJsonLd(FAQS),
          aioseoGraphJsonLd({
            path: "/locations/haryana",
            name: "Best Construction Company in Haryana | Aamira Infra",
            description:
              "Gurugram-HQ Aamira Infraventure: HSIIDC PEB factories, warehouses, hospitals, SCO builds & JJM DI pipelines across NH-48, NE-4 & NH-44 Haryana.",
            image: "/images/team/team-dedication-works.jpg",
            imageAlt: "Best construction company in Haryana — Aamira Infraventure",
            breadcrumbName: "Haryana",
            parentBreadcrumb: { name: "Locations", path: "/locations" },
          }),
        ]}
      />

      {/* ==================== SECTION 1: HERO + HIGHWAY BAR ==================== */}
      <section className="relative overflow-hidden bg-blueprint-dark text-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 top-10 h-80 w-80 rounded-full bg-[#d4af37]/10 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 bottom-0 h-96 w-96 rounded-full bg-[#163870]/45 blur-3xl"
        />

        <div className="relative mx-auto max-w-7xl px-4 pb-12 pt-10 sm:px-6 sm:pb-16 sm:pt-14 lg:px-8 lg:pb-20">
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex flex-wrap items-center gap-2 text-xs text-slate-300"
          >
            <Link href="/" className="transition-colors hover:text-[#e6c86b]">
              Home
            </Link>
            <span className="text-[#d4af37]/60">/</span>
            <Link
              href="/locations"
              className="transition-colors hover:text-[#e6c86b]"
            >
              Locations
            </Link>
            <span className="text-[#d4af37]/60">/</span>
            <span className="font-semibold text-[#e6c86b]">
              Haryana (HQ State)
            </span>
          </nav>

          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="space-y-6 lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#d4af37]/40 bg-[#d4af37]/10 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#e6c86b]">
                <MapPin className="h-3.5 w-3.5 text-[#d4af37]" />
                Haryana HQ State • Gurugram &amp; Faridabad Network
              </div>

              <h1 className="font-display text-3xl font-semibold leading-[1.15] tracking-tight text-white sm:text-5xl lg:text-[3.1rem]">
                State-Wide Industrial, Commercial &amp; Utility EPC —{" "}
                <span className="text-[#e6c86b]">
                  Best Construction Company in Haryana
                </span>
              </h1>

              <p className="max-w-2xl text-sm leading-relaxed text-slate-200 sm:text-base">
                Headquartered in Gurugram and proven through our completed JJM
                (PHD) 100 mm I/D DI water pipeline in Faridabad for Sarvo
                Technologies Limited, Aamira Infraventure executes across NH-48,
                NE-4, NH-44, and West Haryana. Clients comparing the {K1}, the{" "}
                {K2}, and the {K3} partner with our 50+ member team—trusted
                alike as the {K4} and the {K5}.
              </p>

              <p className="max-w-2xl text-xs leading-relaxed text-slate-300 sm:text-sm">
                From Seismic Zone IV high-rise commercial frames to Zone III
                warehousing slabs, our Gurugram command desk pairs the rigor of
                the {K2} with fabrication precision from the {K3}, turnkey speed
                from the {K4}, and utility reliability expected from the {K5}.
              </p>

              <div className="flex flex-wrap gap-3 pt-1">
                <a
                  href="#haryana-quote"
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-full btn-gold px-6 text-xs font-bold uppercase tracking-wider shadow-lg shadow-[#d4af37]/20 transition-transform hover:scale-[1.02]"
                >
                  Request Haryana EPC Quote
                  <ArrowRight className="h-4 w-4" />
                </a>
                <Link
                  href="/projects/laying-di-pipe-line"
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-white/25 bg-white/5 px-6 text-xs font-semibold text-white transition-colors hover:border-[#d4af37] hover:text-[#e6c86b]"
                >
                  Faridabad DI Pipeline Case
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative overflow-hidden rounded-3xl border border-[#d4af37]/30 bg-[#0b2249] shadow-2xl">
                <ArchitecturalFrame
                  src="/images/team/team-dedication-works.jpg"
                  alt="Aamira Infraventure engineers supervising structural reinforcement and shuttering in Haryana"
                  className="aspect-[4/3] w-full"
                  priority
                  sizes="(max-width: 1024px) 100vw, 42vw"
                />
                <div className="card-scrim pointer-events-none absolute inset-0" />
                <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                  <span className="inline-block rounded-full border border-[#d4af37]/40 bg-[#061124]/80 px-3 py-1 text-[10px] font-semibold uppercase tracking-widest text-[#e6c86b]">
                    Live Structural Supervision
                  </span>
                  <p className="mt-2 font-display text-lg font-semibold text-white">
                    NH-48 • NE-4 • NH-44 • Zone III–IV
                  </p>
                  <p className="mt-1 text-xs text-slate-200">
                    CIN: {COMPANY.cin} • Est. {COMPANY.legacyFoundedYear} Legacy
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-10 grid gap-3 border-t border-[#d4af37]/25 pt-7 sm:grid-cols-2 lg:grid-cols-4">
            {HIGHWAY_STATS.map((item) => (
              <div
                key={item.code}
                className="rounded-2xl border border-[#d4af37]/20 bg-[#0b2249]/70 p-4 backdrop-blur-sm"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-display text-lg font-bold text-[#e6c86b]">
                    {item.code}
                  </span>
                  <Route className="h-4 w-4 text-[#d4af37]" />
                </div>
                <p className="mt-1 text-xs font-semibold text-white">
                  {item.title}
                </p>
                <p className="mt-1 text-[11px] leading-relaxed text-slate-300">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== SECTION 2: ANCHOR JUMP BAR ==================== */}
      <nav
        aria-label="Haryana page sections"
        className="sticky top-0 z-30 border-b border-[#e2dfd7] bg-[#f8f7f3]/95 backdrop-blur-md"
      >
        <div className="mx-auto flex max-w-7xl items-center gap-2 overflow-x-auto px-4 py-3 no-scrollbar sm:px-6 lg:px-8">
          {ANCHOR_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap rounded-full border border-[#e2dfd7] bg-white px-3.5 py-1.5 text-[11px] font-semibold text-[#0b2249] transition-colors hover:border-[#d4af37] hover:bg-[#0b2249] hover:text-[#e6c86b]"
            >
              {link.label}
            </a>
          ))}
        </div>
      </nav>

      {/* ==================== SECTION 3: 4-BELT MATRIX ==================== */}
      <section id="corridors" className="bg-[#f8f7f3] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <GsapReveal className="max-w-3xl">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#9a6e04]">
              <Compass className="h-4 w-4" />
              State-Wide Highway Network
            </span>
            <h2 className="mt-3 font-display text-3xl font-semibold text-[#0b2249] sm:text-4xl">
              4-Belt Haryana Industrial &amp; Geotechnical Matrix
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#0f172a]/85 sm:text-base">
              Alluvial soils along NH-44 differ sharply from kankar deposits
              near Hisar or shallow basements in Gurugram. Evaluating actual
              seismicity, wind speeds, and HSIIDC plot rules explains why owners
              verify field discipline before choosing the {K1}, the {K2}, or the{" "}
              {K3}.
            </p>
          </GsapReveal>

          <BlueprintRule className="my-8" />

          <div className="overflow-x-auto rounded-2xl border border-[#e2dfd7] bg-white shadow-sm">
            <table className="w-full min-w-[920px] border-collapse text-left text-xs sm:text-sm">
              <thead>
                <tr className="bg-[#0b2249] text-white">
                  <th className="px-4 py-4 font-display font-semibold text-[#e6c86b]">
                    Corridor &amp; Nodes
                  </th>
                  <th className="px-4 py-4 font-display font-semibold">
                    Seismic &amp; Wind
                  </th>
                  <th className="px-4 py-4 font-display font-semibold">
                    Soil &amp; Foundations
                  </th>
                  <th className="px-4 py-4 font-display font-semibold">
                    Authorities
                  </th>
                  <th className="px-4 py-4 font-display font-semibold">
                    Dominant Assets
                  </th>
                  <th className="px-4 py-4 font-display font-semibold">
                    Execution Priority
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e2dfd7]">
                {CORRIDOR_MATRIX.map((row, idx) => (
                  <tr
                    key={row.belt}
                    className={idx % 2 === 1 ? "bg-[#f8f7f3]/70" : "bg-white"}
                  >
                    <td className="px-4 py-4 align-top">
                      <p className="font-semibold text-[#0b2249]">{row.belt}</p>
                      <p className="mt-1 text-xs text-slate-600">{row.nodes}</p>
                    </td>
                    <td className="px-4 py-4 align-top text-xs leading-relaxed text-[#0f172a]">
                      {row.seismic}
                    </td>
                    <td className="px-4 py-4 align-top text-xs leading-relaxed text-[#0f172a]">
                      {row.soil}
                    </td>
                    <td className="px-4 py-4 align-top text-xs font-medium text-[#0b2249]">
                      {row.authorities}
                    </td>
                    <td className="px-4 py-4 align-top text-xs leading-relaxed text-[#0f172a]">
                      {row.assets}
                    </td>
                    <td className="px-4 py-4 align-top text-xs leading-relaxed text-[#0f172a]">
                      {row.priority}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {CORRIDOR_DEEP_CARDS.map((card) => (
              <article
                key={card.id}
                className="flex flex-col rounded-3xl border border-[#e2dfd7] bg-white p-6 shadow-sm sm:p-8"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="rounded-full bg-[#0b2249] px-3.5 py-1 text-[11px] font-bold uppercase tracking-wider text-[#e6c86b]">
                    {card.id} Belt
                  </span>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[#9a6e04]">
                    {card.subtitle}
                  </span>
                </div>
                <h3 className="mt-4 font-display text-xl font-semibold text-[#0b2249]">
                  {card.title}
                </h3>
                <div className="mt-4 space-y-3 text-xs leading-relaxed text-[#0f172a]/85 sm:text-sm">
                  {card.paragraphs.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>
                <ul className="mt-5 grid gap-2 border-t border-[#e2dfd7] pt-4 text-xs text-[#0b2249]">
                  {card.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#9a6e04]" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          <div className="mt-10">
            <h3 className="font-display text-xl font-semibold text-[#0b2249] sm:text-2xl">
              District-by-District Haryana Execution Snapshot
            </h3>
            <p className="mt-2 max-w-3xl text-xs leading-relaxed text-[#0f172a]/80 sm:text-sm">
              Quick engineering reference mapping every major Haryana district
              across seismic exposure, highway access, and primary asset focus
              served by the {K1}, the {K2}, the {K3}, the {K4}, and the {K5}.
            </p>
            <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {DISTRICT_MATRIX.map((d) => (
                <div
                  key={d.city}
                  className="rounded-2xl border border-[#e2dfd7] bg-white p-5 shadow-sm"
                >
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-display text-sm font-semibold text-[#0b2249]">
                      {d.city}
                    </p>
                    <span className="rounded-full bg-[#f8f7f3] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-[#9a6e04]">
                      {d.zone}
                    </span>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-[#0f172a]/85">
                    {d.note}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-8 rounded-2xl border border-[#d4af37]/35 bg-[#0b2249] p-6 text-white sm:p-8">
            <div className="grid items-center gap-6 lg:grid-cols-12">
              <div className="space-y-2 lg:col-span-8">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#e6c86b]">
                  Integrated KMP &amp; Expressway Mobility
                </p>
                <p className="text-sm leading-relaxed text-slate-200">
                  Direct NH-48, NE-4, KMP, and NH-44 access lets Aamira deploy
                  engineers and steel crews rapidly across Haryana. That field
                  reach backs our standing as the {K1}, the {K2}, the {K3}, the{" "}
                  {K4}, and the {K5}.
                </p>
              </div>
              <div className="flex flex-col gap-2.5 lg:col-span-4 lg:items-end">
                <Link
                  href="/locations/gurugram"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#d4af37]/50 bg-[#d4af37]/10 px-5 py-2.5 text-xs font-semibold text-[#e6c86b] hover:bg-[#d4af37]/20 lg:w-auto"
                >
                  Gurugram HQ Page
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <Link
                  href="/locations/delhi-ncr"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/20 px-5 py-2.5 text-xs font-semibold text-white hover:border-[#d4af37] hover:text-[#e6c86b] lg:w-auto"
                >
                  Delhi NCR Corridor
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <GoldSwooshDivider />

      {/* ==================== SECTION 4: DUAL-HUB DOSSIER ==================== */}
      <section
        id="dual-hubs"
        className="bg-blueprint-dark py-16 text-white sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <GsapReveal className="max-w-3xl">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#e6c86b]">
              <ShieldCheck className="h-4 w-4 text-[#d4af37]" />
              Two Verified Haryana Hubs
            </span>
            <h2 className="mt-3 font-display text-3xl font-semibold text-white sm:text-4xl">
              Gurugram Corporate HQ &amp; Faridabad Completed Pipeline Dossier
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
              Real presence defines trustworthy EPC execution. Anchor your
              evaluation on two verified Haryana hubs: our corporate office in
              Gurugram and our completed JJM pipeline delivery in Faridabad—both
              demonstrating the discipline expected from the {K1}.
            </p>
          </GsapReveal>

          <div className="mt-10 grid gap-8 lg:grid-cols-2">
            {/* HUB 01 */}
            <article className="flex flex-col rounded-3xl border border-[#d4af37]/30 bg-[#0b2249]/75 p-6 shadow-xl backdrop-blur-sm sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="rounded-full bg-[#d4af37] px-3.5 py-1 text-[11px] font-bold uppercase tracking-wider text-[#061124]">
                  Hub 01 • Corporate HQ
                </span>
                <span className="text-[11px] font-semibold uppercase tracking-wider text-[#e6c86b]">
                  Ansal's Corporate Plaza, Palam Vihar, Gurugram
                </span>
              </div>
              <h3 className="mt-4 font-display text-2xl font-semibold text-white">
                Gurugram Corporate &amp; Registered Offices
              </h3>
              <div className="mt-4 space-y-2 rounded-2xl border border-white/10 bg-[#061124]/60 p-4 text-xs leading-relaxed text-slate-200">
                <p>
                  Corporate Office:{" "}
                  {COMPANY.corporateOffice.full}
                </p>
                <p>
                  Registered Office:{" "}
                  {COMPANY.registeredOffice.full}
                </p>
                <p>
                  <strong className="text-[#e6c86b]">Entity:</strong>{" "}
                  {COMPANY.legalName} ({COMPANY.cin})
                </p>
                <p>
                  <strong className="text-[#e6c86b]">Leadership:</strong>{" "}
                  {COMPANY.leadership.name} ({COMPANY.leadership.experience}{" "}
                  Experience)
                </p>
              </div>
              <div className="mt-5 space-y-3 text-sm leading-relaxed text-slate-200">
                <p>
                  Delivering projects since 2018 with a 50+
                  member engineering and site team, our Gurugram HQ leads
                  estimation, EHS audits, and drawing reviews for clients hiring
                  the {K1} and the {K2}. Direct founder oversight accelerates
                  every industrial and commercial milestone.
                </p>
                <p>
                  Here we coordinate structural fabrication vendors for the {K3},
                  manage turnkey packages as the {K4}, and schedule utility and
                  healthcare tenders for owners searching for the {K5}.
                </p>
                <p>
                  In-person project reviews ensure clear BOQ scopes across the{" "}
                  {K1}, {K2}, {K3}, {K4}, and {K5} before mobilization starts.
                </p>
              </div>
              <div className="mt-6 flex flex-wrap gap-3 border-t border-white/10 pt-5">
                <Link
                  href="/leadership"
                  className="inline-flex items-center gap-2 rounded-full border border-[#d4af37]/50 px-4 py-2 text-xs font-semibold text-[#e6c86b] hover:bg-[#d4af37]/10"
                >
                  Leadership Profile
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <a
                  href={COMPANY.phoneHref}
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-xs font-semibold text-white hover:border-[#d4af37]"
                >
                  <Phone className="h-3.5 w-3.5 text-[#d4af37]" />
                  {COMPANY.phoneDisplay}
                </a>
              </div>
            </article>

            {/* HUB 02 */}
            <article className="flex flex-col overflow-hidden rounded-3xl border border-[#d4af37]/30 bg-[#0b2249]/75 shadow-xl backdrop-blur-sm">
              <div className="relative">
                <ArchitecturalFrame
                  src="/images/projects/di-pipeline.jpg"
                  alt="Completed 100mm DI water supply pipeline and JJM tap connections in Faridabad for Sarvo Technologies Limited"
                  className="aspect-[16/9] w-full"
                  sizes="(max-width: 1024px) 100vw, 48vw"
                />
                <div className="card-scrim pointer-events-none absolute inset-0" />
                <div className="absolute left-5 top-5 flex flex-wrap gap-2">
                  <span className="rounded-full bg-emerald-500/95 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white">
                    Hub 02 • Completed
                  </span>
                  <span className="rounded-full bg-[#061124]/85 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#e6c86b]">
                    JJM – PHD Faridabad
                  </span>
                </div>
              </div>
              <div className="flex flex-1 flex-col p-6 sm:p-8">
                <h3 className="font-display text-2xl font-semibold text-white">
                  100 mm I/D DI Water Supply Pipeline &amp; JJM Tap Connections
                </h3>
                <p className="mt-2 text-xs font-semibold uppercase tracking-wider text-[#e6c86b]">
                  Sarvo Technologies Limited • Faridabad, Haryana
                </p>
                <div className="mt-4 space-y-3 text-sm leading-relaxed text-slate-200">
                  <p>
                    Completed trenching, granular sand bedding, 100 mm I/D DI/CI
                    water main jointing, RCC thrust blocks, hydrostatic leak
                    testing, and Functional Household Tap Connections (FHTC)
                    under Jal Jeevan Mission (JJM – PHD) for Sarvo Technologies
                    Limited.
                  </p>
                  <p>
                    Delivering leak-free mains in active Faridabad lanes proves
                    why public and private boards trust the {K5} alongside the{" "}
                    {K2}, the {K3}, and the {K4}—all backed by HQ accountability
                    from the {K1}.
                  </p>
                  <p>
                    Clean road reinstatement and shoring standards set by the{" "}
                    {K5} and the {K4} translate directly to factory utility
                    rings across industrial Haryana.
                  </p>
                </div>
                <div className="mt-6 flex flex-wrap gap-3 border-t border-white/10 pt-5">
                  <Link
                    href="/projects/laying-di-pipe-line"
                    className="inline-flex items-center gap-2 rounded-full btn-gold px-5 py-2 text-xs font-bold uppercase tracking-wider"
                  >
                    View Case Study
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                  <Link
                    href="/projects"
                    className="inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-xs font-semibold text-white hover:border-[#d4af37]"
                  >
                    All Projects
                  </Link>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* ==================== SECTION 5: PEB & TR34 FM2 GUIDE ==================== */}
      <section id="peb-fm2" className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <GsapReveal className="max-w-3xl">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#9a6e04]">
              <Factory className="h-4 w-4" />
              Industrial Specification Guide
            </span>
            <h2 className="mt-3 font-display text-3xl font-semibold text-[#0b2249] sm:text-4xl">
              HSIIDC Factory, PEB Steel &amp; TR34 FM2 Superflat Slab Standards
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#0f172a]/85 sm:text-base">
              Industrial plots in IMT Manesar, Bawal, Rai, Kundli, Kharkhoda,
              and Rohtak reward engineered durability. Partnering with the {K4}{" "}
              unifies footings, steel frames, crane beams, and FM2 slabs built
              by the {K3} and the {K2}.
            </p>
          </GsapReveal>

          <BlueprintRule className="my-8" />

          <div className="grid gap-6 lg:grid-cols-3">
            <div className="rounded-3xl border border-[#e2dfd7] bg-[#f8f7f3] p-6 sm:p-7">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#0b2249] text-[#e6c86b]">
                <Layers className="h-5 w-5" />
              </div>
              <h3 className="mt-4 font-display text-xl font-semibold text-[#0b2249]">
                PEB Primary &amp; Secondary Frames
              </h3>
              <p className="mt-3 text-xs leading-relaxed text-[#0f172a]/85 sm:text-sm">
                Tapered I-sections, rigid bracing, Z/C purlins, and Galvalume
                standing-seam roofs engineered to IS 800, IS 1893, and 47 m/s
                wind speed separate the {K3} from undersized fabricators. Crane
                runway girders, skylights, and solar reserves are baked in early
                by the {K1} and the {K3}.
              </p>
              <p className="mt-3 text-xs leading-relaxed text-[#0f172a]/85 sm:text-sm">
                Insulated sandwich panels cut peak summer loads across plants
                executed by the {K4} and the {K2}.
              </p>
            </div>

            <div className="rounded-3xl border border-[#e2dfd7] bg-[#f8f7f3] p-6 sm:p-7">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#0b2249] text-[#e6c86b]">
                <Warehouse className="h-5 w-5" />
              </div>
              <h3 className="mt-4 font-display text-xl font-semibold text-[#0b2249]">
                TR34 FM2 Superflat Flooring
              </h3>
              <p className="mt-3 text-xs leading-relaxed text-[#0f172a]/85 sm:text-sm">
                Backed by completed dust-proof FM2 warehouse flooring and polish
                work for LM Steel (Ghaziabad), our teams execute compacted
                sub-bases, armored construction joints, dowel-bar transfer,
                laser flatness checks, and silicate densification. Operators
                rely on the {K4} and the {K2} for wobble-free high-bay aisles.
              </p>
              <p className="mt-3 text-xs leading-relaxed text-[#0f172a]/85 sm:text-sm">
                Multi-grit diamond polishing eliminates concrete dusting on
                floors delivered by the {K1}.
              </p>
            </div>

            <div className="rounded-3xl border border-[#e2dfd7] bg-[#f8f7f3] p-6 sm:p-7">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#0b2249] text-[#e6c86b]">
                <HardHat className="h-5 w-5" />
              </div>
              <h3 className="mt-4 font-display text-xl font-semibold text-[#0b2249]">
                Yards, Docks &amp; Plant Utilities
              </h3>
              <p className="mt-3 text-xs leading-relaxed text-[#0f172a]/85 sm:text-sm">
                Heavy-axle CC/bituminous fire roads, dock levellers, dispatch
                canopies, weighbridge pits, STP/ETP chambers, and underground
                fire tanks proceed in sync under the {K2} and the {K4}.
              </p>
              <p className="mt-3 text-xs leading-relaxed text-[#0f172a]/85 sm:text-sm">
                Where potable rings tie into municipal networks, the {K5}{" "}
                coordinate trenches ahead of final paving alongside the {K3}.
              </p>
            </div>
          </div>

          <div className="mt-10 overflow-x-auto rounded-2xl border border-[#e2dfd7] shadow-sm">
            <table className="w-full min-w-[900px] border-collapse text-left text-xs sm:text-sm">
              <thead>
                <tr className="bg-[#0b2249] text-white">
                  <th className="px-4 py-4 font-display font-semibold text-[#e6c86b]">
                    Asset Type
                  </th>
                  <th className="px-4 py-4 font-display font-semibold">
                    Foundation
                  </th>
                  <th className="px-4 py-4 font-display font-semibold">
                    Frame &amp; Roof
                  </th>
                  <th className="px-4 py-4 font-display font-semibold">
                    Flooring Spec
                  </th>
                  <th className="px-4 py-4 font-display font-semibold">
                    Envelope
                  </th>
                  <th className="px-4 py-4 font-display font-semibold">
                    Fire &amp; Utilities
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e2dfd7]">
                {PEB_SPEC_TABLE.map((row, i) => (
                  <tr
                    key={row.facility}
                    className={i % 2 === 1 ? "bg-[#f8f7f3]" : "bg-white"}
                  >
                    <td className="px-4 py-4 align-top font-semibold text-[#0b2249]">
                      {row.facility}
                    </td>
                    <td className="px-4 py-4 align-top text-xs leading-relaxed text-[#0f172a]">
                      {row.foundation}
                    </td>
                    <td className="px-4 py-4 align-top text-xs leading-relaxed text-[#0f172a]">
                      {row.structure}
                    </td>
                    <td className="px-4 py-4 align-top text-xs leading-relaxed text-[#0f172a]">
                      {row.flooring}
                    </td>
                    <td className="px-4 py-4 align-top text-xs leading-relaxed text-[#0f172a]">
                      {row.envelope}
                    </td>
                    <td className="px-4 py-4 align-top text-xs leading-relaxed text-[#0f172a]">
                      {row.utilities}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {PEB_QA_CHECKPOINTS.map((cp) => (
              <div
                key={cp.title}
                className="rounded-2xl border border-[#e2dfd7] bg-white p-5 shadow-sm"
              >
                <p className="font-display text-sm font-semibold text-[#0b2249]">
                  {cp.title}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-[#0f172a]/85">
                  {cp.text}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-8 grid gap-6 rounded-3xl border border-[#e2dfd7] bg-[#f8f7f3] p-6 sm:p-8 lg:grid-cols-2">
            <div>
              <h3 className="font-display text-lg font-semibold text-[#0b2249]">
                Single-Point Design-Build Ownership
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#0f172a]/85 sm:text-sm">
                Split contracts stall over bolt tolerances. Hiring the {K4}, the{" "}
                {K3}, the {K1}, and the {K5} gives one sign-off from excavation
                to handover.
              </p>
            </div>
            <div>
              <h3 className="font-display text-lg font-semibold text-[#0b2249]">
                Expansion-Ready Bays &amp; Utility Tie-Ins
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#0f172a]/85 sm:text-sm">
                Expandable end-walls, stub columns, and solar-ready purlins let{" "}
                {K2} clients grow later without demolition, while the {K5}{" "}
                preserve clean service corridors for water and drainage lines.
              </p>
            </div>
          </div>
        </div>
      </section>

      <GoldSwooshDivider />

      {/* ==================== SECTION 6: DI PIPELINE & JJM TRACK ==================== */}
      <section id="di-jjm" className="bg-[#f8f7f3] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <GsapReveal className="max-w-3xl">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#9a6e04]">
              <Droplets className="h-4 w-4" />
              Water &amp; Utility Infrastructure
            </span>
            <h2 className="mt-3 font-display text-3xl font-semibold text-[#0b2249] sm:text-4xl">
              DI Water Pipeline &amp; JJM Engineering Track
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#0f172a]/85 sm:text-base">
              Modelled on our completed Faridabad 100 mm I/D DI pipeline and JJM
              tap connections for Sarvo Technologies Limited, this 6-step track
              reflects the precision of the {K5} paired with oversight from the{" "}
              {K1} and the {K2}.
            </p>
          </GsapReveal>

          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {DI_MILESTONES.map((m) => (
              <div
                key={m.step}
                className="rounded-2xl border border-[#e2dfd7] bg-white p-6 shadow-sm"
              >
                <div className="flex items-center gap-3">
                  <span className="font-display text-2xl font-bold text-[#d4af37]">
                    {m.step}
                  </span>
                  <span className="h-px flex-1 bg-gradient-to-r from-[#d4af37]/60 to-transparent" />
                </div>
                <h3 className="mt-3 font-display text-lg font-semibold text-[#0b2249]">
                  {m.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#0f172a]/85 sm:text-sm">
                  {m.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {PIPELINE_QA_NOTES.map((n) => (
              <div
                key={n.title}
                className="rounded-2xl border border-[#e2dfd7] bg-white p-5 shadow-sm"
              >
                <p className="font-display text-sm font-semibold text-[#0b2249]">
                  {n.title}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-[#0f172a]/85">
                  {n.text}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            <div className="rounded-3xl border border-[#e2dfd7] bg-white p-6 sm:p-8">
              <h3 className="font-display text-xl font-semibold text-[#0b2249]">
                DI / CI Trunk Mains &amp; Valve Chambers
              </h3>
              <p className="mt-3 text-xs leading-relaxed text-[#0f172a]/85 sm:text-sm">
                Ductile Iron mains resist heavy NH-48, NE-4, and NH-44 traffic
                loads while maintaining clean cement-mortar linings. Pairing{" "}
                {K4} shed schedules with {K5} trenching prevents cutting newly
                paved fire roads.
              </p>
            </div>
            <div className="rounded-3xl border border-[#d4af37]/30 bg-[#0b2249] p-6 text-white sm:p-8">
              <h3 className="font-display text-xl font-semibold text-[#e6c86b]">
                Compaction &amp; Reinstatement QA
              </h3>
              <p className="mt-3 text-xs leading-relaxed text-slate-200 sm:text-sm">
                Layered vibratory compaction stops monsoon settlement cracks.
                Promoters hiring the {K3} for sheds alongside the {K2} and the{" "}
                {K5} gain durable roads, drains, and hydrant loops built once.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== SECTION 7: STATUTORY COMPLIANCE ==================== */}
      <section id="compliance" className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <GsapReveal className="max-w-3xl">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#9a6e04]">
              <ClipboardCheck className="h-4 w-4" />
              Statutory &amp; Seismic Governance
            </span>
            <h2 className="mt-3 font-display text-3xl font-semibold text-[#0b2249] sm:text-4xl">
              DTCP, HSVP, HSIIDC, GMDA, MCF, PHED &amp; HSPCB Checklist
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#0f172a]/85 sm:text-base">
              Clean documentation speeds occupation certificates and factory
              licenses. Early compliance planning by the {K1}, the {K4}, and the{" "}
              {K5} prevents costly last-minute rework.
            </p>
          </GsapReveal>

          <BlueprintRule className="my-8" />

          <div className="overflow-x-auto rounded-2xl border border-[#e2dfd7] shadow-sm">
            <table className="w-full min-w-[760px] border-collapse text-left text-xs sm:text-sm">
              <thead>
                <tr className="bg-[#0b2249] text-white">
                  <th className="px-4 py-4 font-display font-semibold text-[#e6c86b]">
                    Authority
                  </th>
                  <th className="px-4 py-4 font-display font-semibold">
                    Typical Scope
                  </th>
                  <th className="px-4 py-4 font-display font-semibold">
                    Compliance Priority
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e2dfd7]">
                {AUTHORITY_ROWS.map((row, idx) => (
                  <tr
                    key={row.authority}
                    className={idx % 2 === 1 ? "bg-[#f8f7f3]" : "bg-white"}
                  >
                    <td className="px-4 py-3.5 font-display font-bold text-[#0b2249]">
                      {row.authority}
                    </td>
                    <td className="px-4 py-3.5 text-xs text-slate-700">
                      {row.scope}
                    </td>
                    <td className="px-4 py-3.5 text-xs text-[#0f172a]">
                      {row.focus}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {COMPLIANCE_CHECKLIST.map((block) => (
              <div
                key={block.stage}
                className="rounded-3xl border border-[#e2dfd7] bg-[#f8f7f3] p-6"
              >
                <h3 className="font-display text-lg font-semibold text-[#0b2249]">
                  {block.stage}
                </h3>
                <ul className="mt-4 space-y-2 text-xs leading-relaxed text-[#0f172a]/90 sm:text-sm">
                  {block.items.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#9a6e04]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            <div className="rounded-3xl border border-[#d4af37]/40 bg-[#0b2249] p-6 text-white sm:p-8">
              <span className="inline-block rounded-full border border-[#d4af37]/40 bg-[#d4af37]/15 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-[#e6c86b]">
                Seismic Zone IV
              </span>
              <h3 className="mt-3 font-display text-xl font-semibold">
                Gurugram, Faridabad, Sonipat, Panipat, Karnal &amp; Ambala
              </h3>
              <p className="mt-3 text-xs leading-relaxed text-slate-200 sm:text-sm">
                IS 13920 ductile stirrups, verified lap zones, and diagonal PEB
                bracing keep Zone IV towers resilient under the supervision of
                the {K1}, the {K3}, and the {K5}.
              </p>
            </div>
            <div className="rounded-3xl border border-[#e2dfd7] bg-[#f8f7f3] p-6 sm:p-8">
              <span className="inline-block rounded-full bg-[#0b2249] px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-[#e6c86b]">
                Seismic Zone III
              </span>
              <h3 className="mt-3 font-display text-xl font-semibold text-[#0b2249]">
                Hisar, Rohtak, Rewari, Bhiwani &amp; Sirsa
              </h3>
              <p className="mt-3 text-xs leading-relaxed text-[#0f172a]/85 sm:text-sm">
                Optimized structural steel and thermal expansion joints protect
                western plots built by the {K2} and the {K4} while keeping
                47 m/s wind safety intact.
              </p>
            </div>
          </div>
        </div>
      </section>

      <GoldSwooshDivider />

      {/* ==================== SECTION 8: TIER-2 EXPANSION ==================== */}
      <section id="tier2-commercial" className="bg-[#f8f7f3] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <GsapReveal className="max-w-3xl">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#9a6e04]">
              <Building2 className="h-4 w-4" />
              Beyond Metro NCR
            </span>
            <h2 className="mt-3 font-display text-3xl font-semibold text-[#0b2249] sm:text-4xl">
              SCO, Hospital &amp; Hotel Expansion Across Tier-2 Haryana
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#0f172a]/85 sm:text-base">
              Tier-2 cities along NH-44, NH-48, and West Haryana need metro-grade
              builders. Investors engage the {K1}, the {K5}, and the {K3} for
              retail, healthcare, and hospitality landmarks.
            </p>
          </GsapReveal>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {TIER2_TRACKS.map((track) => {
              const Icon = track.icon;
              return (
                <article
                  key={track.title}
                  className="flex flex-col rounded-3xl border border-[#e2dfd7] bg-white p-6 shadow-sm sm:p-7"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#0b2249] text-[#e6c86b]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="rounded-full border border-[#d4af37]/35 bg-[#f8f7f3] px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#9a6e04]">
                      {track.tag}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-xl font-semibold text-[#0b2249]">
                    {track.title}
                  </h3>
                  <p className="mt-1 text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                    {track.cities}
                  </p>
                  <div className="mt-4 space-y-3 text-xs leading-relaxed text-[#0f172a]/85 sm:text-sm">
                    {track.body.map((p, i) => (
                      <p key={i}>{p}</p>
                    ))}
                  </div>
                  <ul className="mt-5 space-y-2 border-t border-[#e2dfd7] pt-4 text-xs text-[#0b2249]">
                    {track.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#9a6e04]" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>

          <div className="mt-8 rounded-3xl border border-[#e2dfd7] bg-white p-6 sm:p-8">
            <h3 className="font-display text-xl font-semibold text-[#0b2249]">
              Unified Industrial &amp; Urban Campus Delivery
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-[#0f172a]/85 sm:text-sm">
              Industrial parks rapidly spawn SCO plots, clinics, hostels, and
              water lines. One contractor operating as the {K1}, {K2}, {K3},
              {K4}, and {K5} removes vendor fragmentation. Promoters seeking
              the {K5} alongside the {K3} and the {K2} achieve tighter schedules
              from feasibility to handover.
            </p>
          </div>
        </div>
      </section>

      {/* ==================== SECTION 9: 6-PHASE EPC WORKFLOW ==================== */}
      <section
        id="process-milestones"
        className="bg-blueprint-dark py-16 text-white sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <GsapReveal className="max-w-3xl">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#e6c86b]">
              <HardHat className="h-4 w-4 text-[#d4af37]" />
              Execution Discipline &amp; EHS
            </span>
            <h2 className="mt-3 font-display text-3xl font-semibold text-white sm:text-4xl">
              Six-Phase Turnkey EPC Workflow &amp; Site Safety
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
              Guided by strict EHS rules and milestone scheduling, the {K1} and
              the {K2} carry every Haryana build from soil bore to occupation
              handover.
            </p>
          </GsapReveal>

          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {EPC_PHASES.map((p) => (
              <div
                key={p.phase}
                className="rounded-2xl border border-[#d4af37]/25 bg-[#0b2249]/70 p-6 backdrop-blur-sm"
              >
                <span className="inline-block rounded-full border border-[#d4af37]/40 bg-[#d4af37]/10 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-[#e6c86b]">
                  {p.phase}
                </span>
                <h3 className="mt-3 font-display text-lg font-semibold text-white">
                  {p.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-300 sm:text-sm">
                  {p.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10 grid gap-6 rounded-3xl border border-[#d4af37]/30 bg-[#0b2249]/80 p-6 sm:p-8 lg:grid-cols-12">
            <div className="space-y-3 lg:col-span-8">
              <h3 className="font-display text-xl font-semibold text-[#e6c86b]">
                Safety Policy, Lower TCO &amp; Sustainability
              </h3>
              <p className="text-xs leading-relaxed text-slate-200 sm:text-sm">
                {COMPANY.team.safetyPolicy} Rainwater harvesting, efficient
                envelopes, and optimized steel keep TCO low via the {K3}, {K4},{" "}
                {K5}, and {K1}.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-3 lg:col-span-4">
              {COMPANY.stats.map((s) => (
                <div
                  key={s.label}
                  className="rounded-2xl border border-white/10 bg-[#061124]/60 p-4 text-center"
                >
                  <p className="font-display text-2xl font-bold text-[#e6c86b]">
                    {s.value}
                    {s.suffix}
                  </p>
                  <p className="mt-1 text-[11px] font-semibold leading-tight text-white">
                    {s.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ==================== SECTION 10: QUOTE FORM ==================== */}
      <section id="haryana-quote" className="bg-[#f8f7f3] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-start gap-10 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-5">
              <div>
                <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#9a6e04]">
                  <MapPin className="h-4 w-4" />
                  Direct Haryana Desk
                </span>
                <h2 className="mt-3 font-display text-3xl font-semibold text-[#0b2249] sm:text-4xl">
                  Request a Haryana Construction or Pipeline Proposal
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#0f172a]/85">
                  Brief our Gurugram HQ directly—trusted as the {K1}, the {K2},
                  the {K4}, and the {K5}—for rapid engineering feedback within
                  one business day.
                </p>
              </div>

              <div className="space-y-4 rounded-3xl border border-[#e2dfd7] bg-white p-6 shadow-sm">
                <div className="flex items-start gap-3">
                  <Building2 className="mt-0.5 h-5 w-5 shrink-0 text-[#9a6e04]" />
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#0b2249]">
                      Corporate Office (HQ)
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-slate-700">
                      {COMPANY.corporateOffice.full}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3 border-t border-[#e2dfd7] pt-4">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#9a6e04]" />
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#0b2249]">
                      Registered Office
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-slate-700">
                      {COMPANY.registeredOffice.full}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3 border-t border-[#e2dfd7] pt-4">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#9a6e04]" />
                  <div className="space-y-1 text-xs">
                    <p className="font-bold uppercase tracking-wider text-[#0b2249]">
                      Phone &amp; Hours
                    </p>
                    <a
                      href={COMPANY.phoneHref}
                      className="block font-semibold text-[#0b2249] hover:text-[#9a6e04]"
                    >
                      {COMPANY.phoneDisplay}
                    </a>
                    <a
                      href={COMPANY.phoneAltHref}
                      className="block text-slate-700 hover:text-[#9a6e04]"
                    >
                      {COMPANY.phoneAltDisplay}
                    </a>
                    <p className="text-slate-600">{COMPANY.hours}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 border-t border-[#e2dfd7] pt-4">
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#9a6e04]" />
                  <div className="text-xs">
                    <p className="font-bold uppercase tracking-wider text-[#0b2249]">
                      Email
                    </p>
                    <a
                      href={`mailto:${COMPANY.emailPrimary}`}
                      className="font-semibold text-[#0b2249] hover:text-[#9a6e04]"
                    >
                      {COMPANY.emailPrimary}
                    </a>
                  </div>
                </div>
              </div>

              <p className="text-xs leading-relaxed text-slate-600">
                Consult our desk when shortlisting the {K2} and the {K3} for
                factories, warehouses, or multi-level builds across Haryana.
              </p>
            </div>

            <div className="rounded-3xl border border-[#e2dfd7] bg-white p-6 shadow-lg sm:p-8 lg:col-span-7">
              <div className="mb-6 border-b border-[#e2dfd7] pb-4">
                <h3 className="font-display text-2xl font-semibold text-[#0b2249]">
                  Start Your Project Consultation
                </h3>
                <p className="mt-1 text-xs text-slate-600">
                  Share plot location, building category, and drawing status for
                  a tailored response.
                </p>
              </div>
              <QuoteForm formType="Haryana Location Page Quote" />
            </div>
          </div>
        </div>
      </section>

      <GoldSwooshDivider />

      {/* ==================== SECTION 11: <details> FAQs ==================== */}
      <section id="faqs" className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <GsapReveal className="text-center">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#9a6e04]">
              Engineering &amp; Compliance Q&amp;A
            </span>
            <h2 className="mt-3 font-display text-3xl font-semibold text-[#0b2249] sm:text-4xl">
              Frequently Asked Questions — Haryana EPC &amp; Pipelines
            </h2>
          </GsapReveal>

          <div className="mt-10 space-y-3">
            {FAQS.map((faq, idx) => (
              <details
                key={faq.question}
                open={idx === 0}
                className="group rounded-2xl border border-[#e2dfd7] bg-[#f8f7f3] transition-colors open:border-[#d4af37]/60 open:bg-white open:shadow-sm"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-left text-sm font-semibold text-[#0b2249] sm:px-6 sm:py-5 sm:text-base [&::-webkit-details-marker]:hidden">
                  <span>{faq.question}</span>
                  <ChevronDown className="h-4 w-4 shrink-0 text-[#9a6e04] transition-transform duration-200 group-open:rotate-180" />
                </summary>
                <div className="border-t border-[#e2dfd7] px-5 pb-5 pt-4 text-xs leading-relaxed text-[#0f172a]/85 sm:px-6 sm:text-sm">
                  {faq.answer}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== SECTION 12: CROSS-LINKS + SHARED CTA ==================== */}
      <section className="border-t border-[#e2dfd7] bg-[#f8f7f3] py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#9a6e04]">
                Connected Network
              </p>
              <h3 className="mt-1 font-display text-xl font-semibold text-[#0b2249]">
                Explore Neighboring Corridors &amp; Real Work
              </h3>
            </div>
            <div className="flex flex-wrap gap-2.5">
              {[
                { label: "Gurugram HQ", href: "/locations/gurugram" },
                { label: "Delhi NCR", href: "/locations/delhi-ncr" },
                { label: "New Delhi", href: "/locations/delhi" },
                { label: "All Locations", href: "/locations" },
                { label: "Services", href: "/services" },
                {
                  label: "Faridabad DI Pipeline",
                  href: "/projects/laying-di-pipe-line",
                },
                { label: "Projects", href: "/projects" },
                { label: "Partnerships", href: "/partnership" },
              ].map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#e2dfd7] bg-white px-4 py-2 text-xs font-semibold text-[#0b2249] transition-colors hover:border-[#d4af37] hover:bg-[#0b2249] hover:text-[#e6c86b]"
                >
                  {item.label}
                  <ArrowRight className="h-3 w-3" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <SharedCTA
        eyebrow="HARYANA HQ • NH-48 • NE-4 • NH-44"
        heading="Build Stronger Assets Across Haryana with Aamira Infraventure"
        description={`Connect with our Gurugram HQ—the ${K1} and ${K5}—for PEB factories, FM2 warehouses, hospitals, SCOs, hotels, and JJM DI pipelines.`}
        primaryLabel="Request a Haryana Quote"
        primaryHref="#haryana-quote"
        secondaryLabel="Explore All Projects"
        secondaryHref="/projects"
      />
    </>
  );
}
