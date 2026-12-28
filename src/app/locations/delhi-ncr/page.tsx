import Link from "next/link";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  ChevronDown,
  ClipboardCheck,
  Clock,
  Droplets,
  Factory,
  FileCheck2,
  Gauge,
  HardHat,
  Hospital,
  Hotel,
  Layers,
  Mail,
  MapPin,
  Navigation,
  Network,
  Phone,
  Route,
  ShieldCheck,
  Truck,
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
  title: "Best Construction Company in Delhi NCR | Aamira Infra",
  description:
    "Best construction company in Delhi NCR for turnkey commercial, hospital, hotel, PEB warehouse, FM2 flooring & DI pipeline EPC across 4 cities.",
  path: "/locations/delhi-ncr",
  ogImage: "/images/projects/warehouse-fm2.jpg",
  imageAlt:
    "Industrial warehouse dust-proof FM2 flooring and turnkey civil engineering across Delhi NCR by Aamira Infraventure",
  keywords: [
    "best construction company in Delhi NCR",
    "best EPC contractor in Delhi NCR",
    "best PEB construction company in Delhi NCR",
    "best multi-city turnkey commercial and hospital contractors Delhi NCR",
    "best industrial warehouse and FM2 flooring contractors across NCR",
  ],
});

const CITY_PINS = [
  {
    code: "HUB 01",
    city: "Gurugram, Haryana",
    tag: "Corporate HQ",
    authority: "GMDA / DTCP / HSPCB",
    proof:
      "Ansal's Corporate Plaza, Palam Vihar headquarters anchors the best construction company in Delhi NCR and directs steel procurement for the best PEB construction company in Delhi NCR.",
  },
  {
    code: "PIN 02",
    city: "New Delhi",
    tag: "Ongoing + Completed",
    authority: "MCD / DDA / DPCC",
    proof:
      "GD Hotel Kapashera and HSBC Vault Lajpat Nagar verify the best EPC contractor in Delhi NCR alongside the best multi-city turnkey commercial and hospital contractors Delhi NCR.",
  },
  {
    code: "PIN 03",
    city: "Faridabad, Haryana",
    tag: "Completed Utility",
    authority: "MCF / HSVP / JJM-PHD",
    proof:
      "The 100mm DI pipeline for Sarvo Technologies showcases the best EPC contractor in Delhi NCR supporting industrial yards built by the best PEB construction company in Delhi NCR.",
  },
  {
    code: "PIN 04",
    city: "Ghaziabad, UP",
    tag: "Completed Industrial",
    authority: "GDA / UPPCB / UP Fire",
    proof:
      "LM Steel dust-proof TR34 flooring confirms the best industrial warehouse and FM2 flooring contractors across NCR working under the best construction company in Delhi NCR.",
  },
];

const AUTHORITY_MATRIX = [
  {
    parameter: "Permits",
    haryana: "GMDA/DTCP permits: best construction company in Delhi NCR.",
    delhi: "MCD/DDA filings: best EPC contractor in Delhi NCR.",
    up: "NOIDA/GDA bylaws: best multi-city turnkey commercial and hospital contractors Delhi NCR.",
    faridabad: "MCF/HSVP permits: best PEB construction company in Delhi NCR.",
  },
  {
    parameter: "FAR & Setbacks",
    haryana: "Logistics setbacks: best PEB construction company in Delhi NCR.",
    delhi: "Urban basements: best construction company in Delhi NCR.",
    up: "Dock clearances: best industrial warehouse and FM2 flooring contractors across NCR.",
    faridabad: "Pipeline easements: best EPC contractor in Delhi NCR.",
  },
  {
    parameter: "Fire NOC",
    haryana: "Haryana risers: best multi-city turnkey commercial and hospital contractors Delhi NCR.",
    delhi: "Delhi escape cores: best construction company in Delhi NCR.",
    up: "UP Fire hydrants: best industrial warehouse and FM2 flooring contractors across NCR.",
    faridabad: "Pump aprons: best PEB construction company in Delhi NCR.",
  },
  {
    parameter: "CAQM & GRAP",
    haryana: "HSPCB misting: best EPC contractor in Delhi NCR.",
    delhi: "DPCC steel shifts: best PEB construction company in Delhi NCR.",
    up: "UPPCB barricades: best industrial warehouse and FM2 flooring contractors across NCR.",
    faridabad: "Moist trenching: best construction company in Delhi NCR.",
  },
  {
    parameter: "Seismic Zone IV",
    haryana: "IS 13920 joints: best multi-city turnkey commercial and hospital contractors Delhi NCR.",
    delhi: "M40+ vault walls: best EPC contractor in Delhi NCR.",
    up: "Low-curl slabs: best industrial warehouse and FM2 flooring contractors across NCR.",
    faridabad: "Thrust blocks: best construction company in Delhi NCR.",
  },
  {
    parameter: "Utilities",
    haryana: "STP & harvesting: best EPC contractor in Delhi NCR.",
    delhi: "DJB & HT sync: best multi-city turnkey commercial and hospital contractors Delhi NCR.",
    up: "Dock power: best PEB construction company in Delhi NCR.",
    faridabad: "JJM tap lines: best industrial warehouse and FM2 flooring contractors across NCR.",
  },
  {
    parameter: "Environment",
    haryana: "Soil manifests: best construction company in Delhi NCR.",
    delhi: "Noise barriers: best multi-city turnkey commercial and hospital contractors Delhi NCR.",
    up: "DG enclosures: best PEB construction company in Delhi NCR.",
    faridabad: "Silt traps: best EPC contractor in Delhi NCR.",
  },
  {
    parameter: "Structural Audit",
    haryana: "Portal stamps: best PEB construction company in Delhi NCR.",
    delhi: "Retrofit logs: best construction company in Delhi NCR.",
    up: "Point-load certs: best industrial warehouse and FM2 flooring contractors across NCR.",
    faridabad: "Leak dossiers: best multi-city turnkey commercial and hospital contractors Delhi NCR.",
  },
  {
    parameter: "Occupancy",
    haryana: "As-built sets: best multi-city turnkey commercial and hospital contractors Delhi NCR.",
    delhi: "Fire sign-offs: best EPC contractor in Delhi NCR.",
    up: "Shed certs: best industrial warehouse and FM2 flooring contractors across NCR.",
    faridabad: "Road handover: best construction company in Delhi NCR.",
  },
  {
    parameter: "Warranty",
    haryana: "Slab checks: best industrial warehouse and FM2 flooring contractors across NCR.",
    delhi: "MEP logs: best multi-city turnkey commercial and hospital contractors Delhi NCR.",
    up: "Fastener audits: best PEB construction company in Delhi NCR.",
    faridabad: "Valve checks: best EPC contractor in Delhi NCR.",
  },
];

const JURISDICTION_NOTES = [
  {
    region: "Haryana Corridor — GMDA & DTCP (Gurugram)",
    summary:
      "Ansal's Corporate Plaza, Palam Vihar headquarters gives the best construction company in Delhi NCR immediate access to GMDA, DTCP, and HSPCB submission windows.",
    bullets: [
      "Unified IS 1893 audits handled by the best multi-city turnkey commercial and hospital contractors Delhi NCR.",
      "Pre-monsoon dewatering schedules led by the best EPC contractor in Delhi NCR.",
      "Portal-frame fire aprons planned by the best PEB construction company in Delhi NCR.",
      "Winter dust-control calendars applied by the best industrial warehouse and FM2 flooring contractors across NCR.",
    ],
  },
  {
    region: "NCT of Delhi — MCD, DDA & DPCC",
    summary:
      "Active urban plots reward the best EPC contractor in Delhi NCR with tight traffic planning, noise caps, and DPCC compliance.",
    bullets: [
      "GD Hotel Kapashera frames prove the best construction company in Delhi NCR.",
      "HSBC Vault Lajpat Nagar backs the best multi-city turnkey commercial and hospital contractors Delhi NCR.",
      "Off-site steel prep strengthens the best PEB construction company in Delhi NCR.",
      "HEPA grinding protects adjacent offices for the best industrial warehouse and FM2 flooring contractors across NCR.",
    ],
  },
  {
    region: "Uttar Pradesh Belt — NOIDA, GNIDA & GDA (Ghaziabad)",
    summary:
      "East of the Yamuna, alluvial soils demand precision slabs from the best industrial warehouse and FM2 flooring contractors across NCR.",
    bullets: [
      "LM Steel Ghaziabad validates the best industrial warehouse and FM2 flooring contractors across NCR.",
      "Standing-seam insulated roofs distinguish the best PEB construction company in Delhi NCR.",
      "UP Fire NOC checklists guide the best multi-city turnkey commercial and hospital contractors Delhi NCR.",
      "Alluvial foundation bearing checks anchor the best construction company in Delhi NCR.",
    ],
  },
  {
    region: "Faridabad Industrial Zone — MCF & HSVP",
    summary:
      "Manufacturing estates and civic water upgrades depend on the best EPC contractor in Delhi NCR for unified execution.",
    bullets: [
      "Sarvo Technologies 100mm DI mains prove the best EPC contractor in Delhi NCR.",
      "Factory aprons and bays align under the best PEB construction company in Delhi NCR.",
      "Integrated utility easements benefit the best construction company in Delhi NCR.",
      "Heavy loading slabs rely on the best industrial warehouse and FM2 flooring contractors across NCR.",
    ],
  },
];

const CITY_DOSSIERS = [
  {
    city: "Gurugram, Haryana",
    status: "HQ & Dispatch Hub",
    projectTitle: "Corporate Engineering Office — Ansal's Corporate Plaza, Palam Vihar",
    clientLine: "Aamira Infraventure Private Limited (CIN: U42909HR2026PTC140790)",
    body:
      "Led by Mr. Manish Kumar Rai with 14+ years of hands-on experience, our Gurugram command desk anchors the best construction company in Delhi NCR. Centralized estimation and quantity surveying empower the best EPC contractor in Delhi NCR to dispatch steel, formwork, and site supervisors across borders.",
    specs: [
      "50+ skilled workforce mobilized by the best construction company in Delhi NCR.",
      "Central Fe-550D rate desk backing the best PEB construction company in Delhi NCR.",
      "Unified clinical tender reviews for the best multi-city turnkey commercial and hospital contractors Delhi NCR.",
      "Single-window slab scheduling run by the best industrial warehouse and FM2 flooring contractors across NCR.",
    ],
    href: "/locations/gurugram",
    linkLabel: "Gurugram HQ Hub",
  },
  {
    city: "New Delhi",
    status: "Ongoing & Completed",
    projectTitle: "GD Hotel (Kapashera) & HSBC Bank Vault Room (Lajpat Nagar)",
    clientLine: "AroraCrest Holdings (Ongoing) | Raj Wood Interior Ltd. (Completed)",
    body:
      "Column-free banquet frames at GD Hotel Kapashera highlight why hoteliers hire the best construction company in Delhi NCR. Completing the M40+ HSBC Bank vault room inside an active Lajpat Nagar building verifies the best multi-city turnkey commercial and hospital contractors Delhi NCR.",
    specs: [
      "Tower-crane vertical framing led by the best EPC contractor in Delhi NCR.",
      "Double-mat monolithic vault concrete poured by the best construction company in Delhi NCR.",
      "Prefabricated steel inserts aligned by the best PEB construction company in Delhi NCR.",
      "Low-dust commercial aprons finished by the best industrial warehouse and FM2 flooring contractors across NCR.",
    ],
    href: "/projects/the-grand-dreams-hotel-kapashera-delhi",
    linkLabel: "GD Hotel Case Study",
  },
  {
    city: "Faridabad, Haryana",
    status: "Completed",
    projectTitle: "100mm I/D DI/CI Water Supply Pipeline & JJM Tap Connections",
    clientLine: "Client: Sarvo Technologies Limited (Jal Jeevan Mission — PHD)",
    body:
      "Trenching, sand bedding, RCC thrust blocks, and hydrostatic testing under Jal Jeevan Mission prove the best EPC contractor in Delhi NCR. Combining buried water mains with factory plinths gives industrial clients direct continuity with the best PEB construction company in Delhi NCR.",
    specs: [
      "Laser-graded pipe alignment delivered by the best EPC contractor in Delhi NCR.",
      "Functional household tap networks commissioned by the best construction company in Delhi NCR.",
      "Utility easements pre-coordinated for the best multi-city turnkey commercial and hospital contractors Delhi NCR.",
      "Concrete dock reinstatement led by the best industrial warehouse and FM2 flooring contractors across NCR.",
    ],
    href: "/projects/laying-di-pipe-line",
    linkLabel: "Faridabad Pipeline Case",
  },
  {
    city: "Ghaziabad, Uttar Pradesh",
    status: "Completed",
    projectTitle: "Warehouse Dust-Proof FM2 Superflat Flooring & Concrete Polish",
    clientLine: "Client: LM Steel",
    body:
      "Precision slab pours, armored joints, silicate densification, and diamond polishing for LM Steel define the best industrial warehouse and FM2 flooring contractors across NCR. Matching slab flatness with steel column grids strengthens every shed built by the best PEB construction company in Delhi NCR.",
    specs: [
      "TR34 FM2 tolerances checked by the best industrial warehouse and FM2 flooring contractors across NCR.",
      "Dowel-bar load transfer installed by the best PEB construction company in Delhi NCR.",
      "Abrasion-resistant finishes delivered by the best construction company in Delhi NCR.",
      "Logistics utility integration managed by the best EPC contractor in Delhi NCR.",
    ],
    href: "/projects/warehouse-fm2-flooring-polish-work",
    linkLabel: "Ghaziabad FM2 Case",
  },
];

const PROCUREMENT_ROWS = [
  {
    material: "Fe-550D TMT Steel",
    source: "Primary mills & NCR yards",
    hub: "Gurugram central rate desk",
    qa: "Mill certificates audited by the best construction company in Delhi NCR.",
    grap: "Covered night flatbeds routed by the best EPC contractor in Delhi NCR.",
  },
  {
    material: "RMC M25–M40+ Concrete",
    source: "Audited batching plants",
    hub: "Dual-plant city backup",
    qa: "Cube strength logs run by the best multi-city turnkey commercial and hospital contractors Delhi NCR.",
    grap: "Enclosed mixers monitored by the best industrial warehouse and FM2 flooring contractors across NCR.",
  },
  {
    material: "PEB Portal Frames",
    source: "CNC welding yards",
    hub: "Direct plot staging",
    qa: "Ultrasonic weld checks by the best PEB construction company in Delhi NCR.",
    grap: "Shop-primed steel dispatched by the best construction company in Delhi NCR.",
  },
  {
    material: "DI/CI Pipes & Valves",
    source: "IS 8329 foundries",
    hub: "Faridabad linear staging",
    qa: "Hydrostatic holds signed by the best EPC contractor in Delhi NCR.",
    grap: "Moist trench backfill run by the best multi-city turnkey commercial and hospital contractors Delhi NCR.",
  },
  {
    material: "Armored Floor Joints",
    source: "Industrial flooring OEMs",
    hub: "Ghaziabad dispatch kits",
    qa: "Dowel alignment verified by the best industrial warehouse and FM2 flooring contractors across NCR.",
    grap: "Vacuum HEPA grinding led by the best PEB construction company in Delhi NCR.",
  },
  {
    material: "Lithium Densifiers",
    source: "Specialty chemical brands",
    hub: "Covered NCR pallet drops",
    qa: "Abrasion tests logged by the best industrial warehouse and FM2 flooring contractors across NCR.",
    grap: "Zero-VOC coating applied by the best construction company in Delhi NCR.",
  },
  {
    material: "DGU Glazing & ACP",
    source: "Curtain-wall fabricators",
    hub: "Hoist-sequenced kits",
    qa: "Wind-load seals verified by the best multi-city turnkey commercial and hospital contractors Delhi NCR.",
    grap: "Dry clamping eliminates slurry for the best EPC contractor in Delhi NCR.",
  },
  {
    material: "HVAC & Fire Risers",
    source: "UL/FM-aligned suppliers",
    hub: "Floor-wise staging",
    qa: "Pressure tests signed by the best multi-city turnkey commercial and hospital contractors Delhi NCR.",
    grap: "Off-site duct flanging aids the best PEB construction company in Delhi NCR.",
  },
  {
    material: "Modular Steel Shuttering",
    source: "Owned rotational fleet",
    hub: "Inter-site transfer",
    qa: "Prop deflection audited by the best construction company in Delhi NCR.",
    grap: "Timber-free formwork lowers waste for the best EPC contractor in Delhi NCR.",
  },
  {
    material: "Insulated Roof Panels",
    source: "Roll-forming plants",
    hub: "Crane-ready bundles",
    qa: "Fastener torque checked by the best PEB construction company in Delhi NCR.",
    grap: "Zero-cut site assembly used by the best industrial warehouse and FM2 flooring contractors across NCR.",
  },
];

const VERTICAL_BANDS = [
  {
    code: "VERTICAL 01",
    title: "Commercial High-Streets, Offices & High-Security Banking",
    icon: "Building2",
    theme: "cream",
    lead:
      "Retail plazas and office towers depend on the best construction company in Delhi NCR to synchronize basement waterproofing, column-free floor plates, and rapid leasing handovers.",
    paragraphs: [
      "Our completed HSBC Bank vault room in Lajpat Nagar demonstrates why institutional clients appoint the best EPC contractor in Delhi NCR for M40+ monolithic concrete and dense double-mat reinforcement inside live commercial buildings.",
      "High-street envelopes pair DGU aluminum glazing with ACP cladding engineered by the best multi-city turnkey commercial and hospital contractors Delhi NCR to cut cooling loads and protect tenant comfort.",
      "Subterranean parking decks and retail loading aprons incorporate dust-proof hardeners adapted from the best industrial warehouse and FM2 flooring contractors across NCR alongside canopy framing from the best PEB construction company in Delhi NCR.",
    ],
    checklist: [
      "Crystal basement waterproofing delivered by the best construction company in Delhi NCR.",
      "Addressable fire and HVAC risers run by the best EPC contractor in Delhi NCR.",
      "Banking vaults and retail anchors built by the best multi-city turnkey commercial and hospital contractors Delhi NCR.",
      "Heavy-duty dock slabs hardened by the best industrial warehouse and FM2 flooring contractors across NCR.",
    ],
    linkHref: "/services/commercial-high-streets",
    linkLabel: "Commercial High-Streets",
  },
  {
    code: "VERTICAL 02",
    title: "Multi-Specialty Hospitals & NABH-Ready Healthcare",
    icon: "Hospital",
    theme: "dark",
    lead:
      "Healthcare trusts choose the best multi-city turnkey commercial and hospital contractors Delhi NCR, backed by UG+6 Aurangabad, G+3 Gopalganj, and ongoing G+5 Dehri-on-Son hospitals.",
    paragraphs: [
      "Diagnostic MRI plinths, modular operation theatres, and stretcher corridors demand zero-vibration structural decks pre-planned by the best construction company in Delhi NCR before slab pouring begins.",
      "Medical gas pipeline chases, clean-versus-dirty lift cores, and redundant DG synchronization are integrated cleanly by the best EPC contractor in Delhi NCR to stop expensive post-pour coring.",
      "Rooftop chiller penthouses rely on light steel trusses from the best PEB construction company in Delhi NCR, while sterile utility bays apply seamless finishes from the best industrial warehouse and FM2 flooring contractors across NCR.",
    ],
    checklist: [
      "NABH-ready clinical zoning engineered by the best multi-city turnkey commercial and hospital contractors Delhi NCR.",
      "Zone IV non-structural bracing verified by the best construction company in Delhi NCR.",
      "Medical gas and HVAC shafts installed by the best EPC contractor in Delhi NCR.",
      "Pharmacy and CSSD seamless floors finished by the best industrial warehouse and FM2 flooring contractors across NCR.",
    ],
    linkHref: "/services/hospitals-healthcare-construction",
    linkLabel: "Healthcare Construction",
  },
  {
    code: "VERTICAL 03",
    title: "Luxury Hotels, Banquet Complexes & Hospitality",
    icon: "Hotel",
    theme: "cream",
    lead:
      "Ongoing execution at GD Hotel Kapashera for AroraCrest Holdings positions Aamira as the best construction company in Delhi NCR for flagship hotels and banquet complexes.",
    paragraphs: [
      "Column-free ballrooms carry multi-story guestrooms above high-capacity RCC transfer beams staged accurately by the best EPC contractor in Delhi NCR with tower-crane logistics.",
      "Service cores linking commercial kitchens, laundries, cold rooms, and exhaust shafts preserve suite acoustics under the best multi-city turnkey commercial and hospital contractors Delhi NCR.",
      "Portico canopies and banquet roof domes accelerate schedules through the best PEB construction company in Delhi NCR, while back-of-house bays adopt coatings from the best industrial warehouse and FM2 flooring contractors across NCR.",
    ],
    checklist: [
      "Large-span banquet transfer beams poured by the best construction company in Delhi NCR.",
      "3D structural MEP models coordinated by the best EPC contractor in Delhi NCR.",
      "Acoustic guestroom framing delivered by the best multi-city turnkey commercial and hospital contractors Delhi NCR.",
      "Kitchen loading aprons sealed by the best industrial warehouse and FM2 flooring contractors across NCR.",
    ],
    linkHref: "/services/hotels-hospitality-construction",
    linkLabel: "Hotel & Hospitality",
  },
  {
    code: "VERTICAL 04",
    title: "PEB Warehouses, Logistics Parks & FM2 Flooring",
    icon: "Factory",
    theme: "dark",
    lead:
      "Proven by LM Steel Ghaziabad, Aamira unites the best PEB construction company in Delhi NCR with the best industrial warehouse and FM2 flooring contractors across NCR.",
    paragraphs: [
      "Single-contract delivery keeps anchor-bolt templates, crane girders, gutters, and concrete slab joints aligned cleanly under the best PEB construction company in Delhi NCR.",
      "High-bay racking demands TR34 flatness, dowel-bar armored joints, and silicate densification perfected by the best industrial warehouse and FM2 flooring contractors across NCR.",
      "Industrial admin blocks, fire pump houses, and boundary walls integrate seamlessly under the best EPC contractor in Delhi NCR and the best construction company in Delhi NCR.",
    ],
    checklist: [
      "Insulated portal bays erected by the best PEB construction company in Delhi NCR.",
      "TR34 FM2 diamond-polished slabs delivered by the best industrial warehouse and FM2 flooring contractors across NCR.",
      "Weighbridge pits and hydrant rings built by the best EPC contractor in Delhi NCR.",
      "Annex office blocks finished by the best multi-city turnkey commercial and hospital contractors Delhi NCR.",
    ],
    linkHref: "/services/peb-industrial-warehouses",
    linkLabel: "PEB & Warehousing",
  },
  {
    code: "VERTICAL 05",
    title: "Water Supply, DI Pipelines & Public Utilities",
    icon: "Droplets",
    theme: "cream",
    lead:
      "Our completed 100mm I/D DI pipeline and JJM tap network in Faridabad for Sarvo Technologies confirms the best EPC contractor in Delhi NCR.",
    paragraphs: [
      "Laser-guided excavation, granular sand bedding, gasket jointing, and RCC thrust blocks undergo hydrostatic testing mandated by the best construction company in Delhi NCR.",
      "Linking storm drains, STP chambers, and rainwater harvesting pits early shields hospital and commercial basements managed by the best multi-city turnkey commercial and hospital contractors Delhi NCR.",
      "Heavy CC approach roads and utility caps carry trailer loads safely for the best PEB construction company in Delhi NCR and the best industrial warehouse and FM2 flooring contractors across NCR.",
    ],
    checklist: [
      "100mm DI/CI water mains laid by the best EPC contractor in Delhi NCR.",
      "Culverts and campus roads built by the best construction company in Delhi NCR.",
      "Pre-plinth drainage sleeves mapped for the best PEB construction company in Delhi NCR.",
      "Pressure-tested STP lines delivered by the best multi-city turnkey commercial and hospital contractors Delhi NCR.",
    ],
    linkHref: "/services/design-and-build",
    linkLabel: "Turnkey EPC & Utilities",
  },
];

const QUALITY_GATES = [
  {
    gate: "GATE 01",
    title: "Batching Plant Audits",
    detail:
      "Aggregate gradation, moisture compensation, and trial-mix cubes are checked before pours start for the best construction company in Delhi NCR.",
    sub: "IS 10262 audited by the best EPC contractor in Delhi NCR.",
  },
  {
    gate: "GATE 02",
    title: "Fe-550D Rebar Inspection",
    detail:
      "Mill certificates, bend tests, and 135-degree seismic hooks follow IS 13920 drawings inspected by the best multi-city turnkey commercial and hospital contractors Delhi NCR.",
    sub: "Zero substitution policy under the best PEB construction company in Delhi NCR.",
  },
  {
    gate: "GATE 03",
    title: "Inter-State Slump Control",
    detail:
      "Border traffic retarder dosing and strict temperature checks protect workability across sites of the best construction company in Delhi NCR.",
    sub: "Flat-pour continuity held by the best industrial warehouse and FM2 flooring contractors across NCR.",
  },
  {
    gate: "GATE 04",
    title: "PEB Weld & DFT Logs",
    detail:
      "Ultrasonic splice testing and dry-film-thickness readings clear every rafter dispatched by the best PEB construction company in Delhi NCR.",
    sub: "Bolted site torque verified by the best EPC contractor in Delhi NCR.",
  },
  {
    gate: "GATE 05",
    title: "TR34 Laser Floor Scans",
    detail:
      "Straightedge tolerance runs, silicate absorption, and diamond gloss logs close slabs for the best industrial warehouse and FM2 flooring contractors across NCR.",
    sub: "Armored joint tilt checked by the best construction company in Delhi NCR.",
  },
  {
    gate: "GATE 06",
    title: "NDT & As-Built Dossiers",
    detail:
      "7-day and 28-day cube crushes, rebound hammer checks, and red-line drawings ship with handovers from the best multi-city turnkey commercial and hospital contractors Delhi NCR.",
    sub: "Statutory records signed by the best EPC contractor in Delhi NCR.",
  },
];

const TURNKEY_MATRIX = [
  {
    dimension: "Authority & Permit Accountability",
    split:
      "Separate vendors shift permit delays onto owners, unlike the best construction company in Delhi NCR.",
    turnkey:
      "One filing desk clears GMDA, MCD, GDA, and MCF approvals for the best EPC contractor in Delhi NCR.",
  },
  {
    dimension: "PEB Frame & Anchor-Bolt Sync",
    split:
      "Civil teams miss base-plate levels when detached from the best PEB construction company in Delhi NCR.",
    turnkey:
      "Integrated bolts and footings match crane bays under the best PEB construction company in Delhi NCR.",
  },
  {
    dimension: "Slab Flatness & Joint Protection",
    split:
      "Uncoordinated pours cause curling unless managed by the best industrial warehouse and FM2 flooring contractors across NCR.",
    turnkey:
      "Laser screeds and dowel joints lock tolerances for the best industrial warehouse and FM2 flooring contractors across NCR.",
  },
  {
    dimension: "Hospital MEP & Structural Risers",
    split:
      "Core cutting weakens slabs when teams bypass the best multi-city turnkey commercial and hospital contractors Delhi NCR.",
    turnkey:
      "Pre-sleeved chases preserve clean hospital zoning for the best multi-city turnkey commercial and hospital contractors Delhi NCR.",
  },
  {
    dimension: "Seismic Zone IV Quality Control",
    split:
      "Mixed rebar sources dilute checks compared with the best construction company in Delhi NCR.",
    turnkey:
      "Heat-tracked Fe-550D steel underpins frames from the best multi-city turnkey commercial and hospital contractors Delhi NCR.",
  },
  {
    dimension: "Fire NOC & Life-Safety Readiness",
    split:
      "Late hydrant routing stalls inspections avoided by the best EPC contractor in Delhi NCR.",
    turnkey:
      "Sprinkler loops and stairs pass audits cleanly with the best construction company in Delhi NCR.",
  },
  {
    dimension: "Winter GRAP Continuity",
    split:
      "Idle sites stall schedules outside systems built by the best PEB construction company in Delhi NCR.",
    turnkey:
      "Shop-primed steel and dry tasks keep pace under the best industrial warehouse and FM2 flooring contractors across NCR.",
  },
  {
    dimension: "Commercial Vault & Retrofit Safety",
    split:
      "Dust and noise disrupt tenants without controls from the best EPC contractor in Delhi NCR.",
    turnkey:
      "Sealed partitions protect live offices for the best multi-city turnkey commercial and hospital contractors Delhi NCR.",
  },
  {
    dimension: "Buried Utilities & Road Reinstatement",
    split:
      "Disconnected trenching cracks aprons missed by the best industrial warehouse and FM2 flooring contractors across NCR.",
    turnkey:
      "Hydrostatic DI lines integrate cleanly under the best EPC contractor in Delhi NCR.",
  },
  {
    dimension: "Single-Window Warranty Handover",
    split:
      "Disputes linger across trades without backing from the best construction company in Delhi NCR.",
    turnkey:
      "One O&M dossier covers structure and roofs from the best PEB construction company in Delhi NCR.",
  },
];

const DISPATCH_SLAS = [
  {
    corridor: "Gurugram HQ -> Kapashera (Delhi)",
    focus: "Tower-crane RCC & banquet framing via the best construction company in Delhi NCR.",
    backup: "Night RMC routing supported by the best EPC contractor in Delhi NCR.",
  },
  {
    corridor: "Gurugram HQ -> Lajpat Nagar (Delhi)",
    focus: "Live-building vault pours via the best multi-city turnkey commercial and hospital contractors Delhi NCR.",
    backup: "Covered debris haulage handled by the best construction company in Delhi NCR.",
  },
  {
    corridor: "Gurugram HQ -> Faridabad (Haryana)",
    focus: "100mm DI water mains via the best EPC contractor in Delhi NCR.",
    backup: "Utility apron slabs poured by the best PEB construction company in Delhi NCR.",
  },
  {
    corridor: "Gurugram HQ -> Ghaziabad (UP)",
    focus: "Dust-proof TR34 floors via the best industrial warehouse and FM2 flooring contractors across NCR.",
    backup: "Steel shed mobilization aligned by the best PEB construction company in Delhi NCR.",
  },
  {
    corridor: "Ghaziabad -> Noida / Greater Noida",
    focus: "Commercial & hospital shells via the best multi-city turnkey commercial and hospital contractors Delhi NCR.",
    backup: "Flat-slab crews deployed by the best industrial warehouse and FM2 flooring contractors across NCR.",
  },
  {
    corridor: "Gurugram HQ -> Manesar & NH-48 Belt",
    focus: "High-bay factory bays via the best PEB construction company in Delhi NCR.",
    backup: "Clinical annex readiness backed by the best multi-city turnkey commercial and hospital contractors Delhi NCR.",
  },
];

const SECTOR_SPECS = [
  {
    asset: "Commercial High-Street",
    spec: "Column-free retail spans, glazing & basements by the best construction company in Delhi NCR.",
    code: "IS 456 / NBC 2016 — coordinated by the best multi-city turnkey commercial and hospital contractors Delhi NCR.",
  },
  {
    asset: "Banking Vault Room",
    spec: "M40+ monolithic walls & double-mat rebar by the best EPC contractor in Delhi NCR.",
    code: "High-security door grouting — executed by the best construction company in Delhi NCR.",
  },
  {
    asset: "Multi-Specialty Hospital",
    spec: "NABH zoning, stretcher corridors & gas risers by the best multi-city turnkey commercial and hospital contractors Delhi NCR.",
    code: "Zone IV non-structural bracing — verified by the best EPC contractor in Delhi NCR.",
  },
  {
    asset: "Diagnostic & ICU Block",
    spec: "Vibration-isolated MRI plinths & clean air shafts by the best multi-city turnkey commercial and hospital contractors Delhi NCR.",
    code: "Dust-free utility bays — finished by the best industrial warehouse and FM2 flooring contractors across NCR.",
  },
  {
    asset: "Luxury Hotel & Banquet",
    spec: "Large-span transfer beams & tower-crane staging by the best construction company in Delhi NCR.",
    code: "Roof canopies & domes — fabricated by the best PEB construction company in Delhi NCR.",
  },
  {
    asset: "PEB Factory Unit",
    spec: "Tapered portal frames & crane girders by the best PEB construction company in Delhi NCR.",
    code: "Hardened machine plinths — poured by the best industrial warehouse and FM2 flooring contractors across NCR.",
  },
  {
    asset: "Grade-A Warehouse",
    spec: "Insulated standing-seam roofs & dock bays by the best PEB construction company in Delhi NCR.",
    code: "TR34 FM2 laser-screed slabs — polished by the best industrial warehouse and FM2 flooring contractors across NCR.",
  },
  {
    asset: "Cold-Chain Logistics Hub",
    spec: "Vapor-tight sandwich panels & pit levelers by the best PEB construction company in Delhi NCR.",
    code: "Thermal floor sub-bases — sealed by the best industrial warehouse and FM2 flooring contractors across NCR.",
  },
  {
    asset: "DI Water Supply Main",
    spec: "100mm IS 8329 pipes & thrust blocks by the best EPC contractor in Delhi NCR.",
    code: "FHTC tap connections — commissioned by the best construction company in Delhi NCR.",
  },
  {
    asset: "Campus Roads & STP",
    spec: "CC/bituminous aprons & harvesting wells by the best EPC contractor in Delhi NCR.",
    code: "Clinical & office hook-ups — integrated by the best multi-city turnkey commercial and hospital contractors Delhi NCR.",
  },
];

const GOVERNANCE_TABLE = [
  {
    test: "7 / 28-Day Concrete Cubes",
    code: "IS 516 / IS 456",
    owner: "Logged across pours by the best construction company in Delhi NCR.",
  },
  {
    test: "Tensile & Bend Rebar Tests",
    code: "IS 1786 (Fe-550D)",
    owner: "Sampled per heat by the best multi-city turnkey commercial and hospital contractors Delhi NCR.",
  },
  {
    test: "Ultrasonic Weld NDT",
    code: "IS 800 / AWS D1.1",
    owner: "Cleared before dispatch by the best PEB construction company in Delhi NCR.",
  },
  {
    test: "Hydrostatic Pipeline Test",
    code: "IS 8329 (DI Mains)",
    owner: "Witnessed pre-backfill by the best EPC contractor in Delhi NCR.",
  },
  {
    test: "FM2 Flatness Profile",
    code: "Concrete Society TR34",
    owner: "Scanned post-cure by the best industrial warehouse and FM2 flooring contractors across NCR.",
  },
  {
    test: "Soil SPT & Bearing Audit",
    code: "IS 2131 / IS 6403",
    owner: "Verified pre-excavation by the best multi-city turnkey commercial and hospital contractors Delhi NCR.",
  },
  {
    test: "Dewatering & Water-Table Log",
    code: "IS 9759 Well-Point",
    owner: "Monitored daily for basement safety by the best industrial warehouse and FM2 flooring contractors across NCR.",
  },
  {
    test: "Anchor-Bolt Plumb & Level",
    code: "IS 800 Erection",
    owner: "Total-station checked by the best PEB construction company in Delhi NCR.",
  },
  {
    test: "Fire Hydrant Pressure Hold",
    code: "NBC 2016 Part 4",
    owner: "Witnessed pre-NOC by the best multi-city turnkey commercial and hospital contractors Delhi NCR.",
  },
  {
    test: "Rebound Hammer & UPV NDT",
    code: "IS 13311",
    owner: "Run during floor audits by the best industrial warehouse and FM2 flooring contractors across NCR.",
  },
];

const SCURVE_PHASES = [
  {
    phase: "Phase 1 — Mobilization",
    weight: "0%–8%",
    milestones:
      "Soil boring, survey, and GRAP setup launched by the best construction company in Delhi NCR.",
    deliverable:
      "Approved S-curve baseline issued by the best EPC contractor in Delhi NCR.",
  },
  {
    phase: "Phase 2 — Substructure",
    weight: "8%–28%",
    milestones:
      "Dewatering, footings, and basement waterproofing led by the best multi-city turnkey commercial and hospital contractors Delhi NCR.",
    deliverable:
      "Plinth-level survey signed by the best PEB construction company in Delhi NCR.",
  },
  {
    phase: "Phase 3 — Superstructure & PEB",
    weight: "28%–62%",
    milestones:
      "RCC slabs, transfer beams, and portal erection driven by the best PEB construction company in Delhi NCR.",
    deliverable:
      "Cube registers archived by the best construction company in Delhi NCR.",
  },
  {
    phase: "Phase 4 — FM2 Slab & Core MEP",
    weight: "62%–86%",
    milestones:
      "Laser-screed flooring, glazing, HVAC, and pipes installed by the best industrial warehouse and FM2 flooring contractors across NCR.",
    deliverable:
      "TR34 and pressure logs certified by the best EPC contractor in Delhi NCR.",
  },
  {
    phase: "Phase 5 — Commissioning",
    weight: "86%–100%",
    milestones:
      "Fire pumps, DG sync, and snag closure run by the best multi-city turnkey commercial and hospital contractors Delhi NCR.",
    deliverable:
      "O&M warranty packs closed by the best industrial warehouse and FM2 flooring contractors across NCR.",
  },
];

const EHS_PILLARS = [
  {
    title: "Mandatory PPE Control",
    body: "Helmets, boots, and vests enforced daily by the best construction company in Delhi NCR.",
  },
  {
    title: "Rigging & Height Safety",
    body: "Certified cranes and tag-lines audited by the best PEB construction company in Delhi NCR.",
  },
  {
    title: "Trench Shoring Rules",
    body: "Ladder egress and barricades maintained by the best EPC contractor in Delhi NCR.",
  },
  {
    title: "Electrical Lockout",
    body: "ELCB panels checked weekly by the best multi-city turnkey commercial and hospital contractors Delhi NCR.",
  },
  {
    title: "GRAP Dust Suppression",
    body: "Misting and HEPA vacuum grinders run by the best industrial warehouse and FM2 flooring contractors across NCR.",
  },
  {
    title: "Scaffolding Tag Audits",
    body: "Green-tag inspections clear decks built by the best construction company in Delhi NCR.",
  },
  {
    title: "Fire Extinguisher Points",
    body: "Hot-work stations stay guarded under the best EPC contractor in Delhi NCR.",
  },
  {
    title: "Anchor-Line Roof Safety",
    body: "Lifelines secure steel crews from the best PEB construction company in Delhi NCR.",
  },
  {
    title: "Hospital Site Isolation",
    body: "Acoustic fencing protects active wards near the best multi-city turnkey commercial and hospital contractors Delhi NCR.",
  },
  {
    title: "Vacuum Grinding Controls",
    body: "Silica dust capture operates under the best industrial warehouse and FM2 flooring contractors across NCR.",
  },
];

const FAQS = [
  {
    question: "Why hire Aamira as the best construction company in Delhi NCR?",
    answer:
      "Ansal's Corporate Plaza, Palam Vihar HQ unites New Delhi, Faridabad, and Ghaziabad under one 50+ team. Accountability defines the best construction company in Delhi NCR alongside the best EPC contractor in Delhi NCR.",
  },
  {
    question: "How does the best EPC contractor in Delhi NCR handle multi-state bylaws?",
    answer:
      "Checklists map GMDA, MCD, NOIDA, GDA, and MCF permits early. Proactive filing lets the best EPC contractor in Delhi NCR align with the best multi-city turnkey commercial and hospital contractors Delhi NCR.",
  },
  {
    question: "Which New Delhi projects prove the best construction company in Delhi NCR?",
    answer:
      "GD Hotel Kapashera shows banquet transfer beams by the best construction company in Delhi NCR. HSBC Vault Lajpat Nagar proves monolithic pours by the best EPC contractor in Delhi NCR.",
  },
  {
    question: "Can one firm act as the best PEB construction company in Delhi NCR and floor expert?",
    answer:
      "Yes. Combining the best PEB construction company in Delhi NCR with the best industrial warehouse and FM2 flooring contractors across NCR aligns anchor bolts, gutters, and slabs.",
  },
  {
    question: "What tolerance do the best industrial warehouse and FM2 flooring contractors across NCR deliver?",
    answer:
      "LM Steel Ghaziabad met TR34 FM2 flatness under heavy loads for the best industrial warehouse and FM2 flooring contractors across NCR. Framing matches the best PEB construction company in Delhi NCR.",
  },
  {
    question: "How do the best multi-city turnkey commercial and hospital contractors Delhi NCR build NABH hospitals?",
    answer:
      "UG+6 Aurangabad, G+3 Gopalganj, and G+5 Dehri-on-Son back the best multi-city turnkey commercial and hospital contractors Delhi NCR. Zone IV framing follows the best construction company in Delhi NCR.",
  },
  {
    question: "Does the best EPC contractor in Delhi NCR lay municipal water pipelines?",
    answer:
      "Yes. Our 100mm DI pipeline in Faridabad for Sarvo Technologies verifies the best EPC contractor in Delhi NCR. Campus sheds connect through the best PEB construction company in Delhi NCR.",
  },
  {
    question: "How are winter GRAP curbs managed across NCR cities?",
    answer:
      "Misting protects sites for the best construction company in Delhi NCR. Shop-primed frames aid the best PEB construction company in Delhi NCR, while HEPA grinding helps the best industrial warehouse and FM2 flooring contractors across NCR.",
  },
  {
    question: "What seismic codes bind the best construction company in Delhi NCR?",
    answer:
      "Seismic Zone IV demands IS 1893 and IS 13920 detailing from the best construction company in Delhi NCR. Steel sheds apply IS 800 under the best PEB construction company in Delhi NCR.",
  },
  {
    question: "How does centralized sourcing support the best EPC contractor in Delhi NCR?",
    answer:
      "Gurugram contracts standardize Fe-550D steel and dual-plant RMC for the best EPC contractor in Delhi NCR. Bulk supply protects pours for the best multi-city turnkey commercial and hospital contractors Delhi NCR.",
  },
  {
    question: "Do the best multi-city turnkey commercial and hospital contractors Delhi NCR build retail high-streets?",
    answer:
      "Yes. Offices, plazas, vaults, and hotels ship via the best multi-city turnkey commercial and hospital contractors Delhi NCR. Utility loops integrate with the best EPC contractor in Delhi NCR.",
  },
  {
    question: "What defines the best PEB construction company in Delhi NCR for factories?",
    answer:
      "Tapered columns, insulated roofs, and weld NDT define the best PEB construction company in Delhi NCR. Base-plates match slabs from the best industrial warehouse and FM2 flooring contractors across NCR.",
  },
  {
    question: "How do the best industrial warehouse and FM2 flooring contractors across NCR stop spalling?",
    answer:
      "Armored dowel joints protect aisles built by the best industrial warehouse and FM2 flooring contractors across NCR. Plinth drainage is graded by the best construction company in Delhi NCR.",
  },
  {
    question: "Can live buildings hire the best construction company in Delhi NCR for retrofits?",
    answer:
      "Yes. HSBC Vault Lajpat Nagar proves clean work by the best construction company in Delhi NCR. Old slabs revive with the best industrial warehouse and FM2 flooring contractors across NCR and the best PEB construction company in Delhi NCR.",
  },
  {
    question: "How are high groundwater basements built by the best EPC contractor in Delhi NCR?",
    answer:
      "Soil boring guides well-point dewatering and waterproofing under the best EPC contractor in Delhi NCR. Uplift-safe rafts protect hospitals from the best multi-city turnkey commercial and hospital contractors Delhi NCR.",
  },
  {
    question: "Which cities connect via the best multi-city turnkey commercial and hospital contractors Delhi NCR?",
    answer:
      "Gurugram, Delhi, Faridabad, Ghaziabad, Noida, and Greater Noida link through the best multi-city turnkey commercial and hospital contractors Delhi NCR under the best construction company in Delhi NCR.",
  },
  {
    question: "What role does TR34 play for the best industrial warehouse and FM2 flooring contractors across NCR?",
    answer:
      "TR34 curbs forklift mast sway across floors by the best industrial warehouse and FM2 flooring contractors across NCR. Shed bays coordinate through the best PEB construction company in Delhi NCR.",
  },
  {
    question: "How is progress reported by the best EPC contractor in Delhi NCR?",
    answer:
      "S-curve dashboards track quantities and cube tests for the best EPC contractor in Delhi NCR. Hospitals verify MEP holds with the best multi-city turnkey commercial and hospital contractors Delhi NCR.",
  },
  {
    question: "Are schools supported by the best multi-city turnkey commercial and hospital contractors Delhi NCR?",
    answer:
      "Yes. Seth MR Jaipuriya School Lucknow backs the best multi-city turnkey commercial and hospital contractors Delhi NCR alongside the best construction company in Delhi NCR.",
  },
  {
    question: "Can the best PEB construction company in Delhi NCR build cold-chain hubs?",
    answer:
      "Insulated panels and dock pits suit cold storage by the best PEB construction company in Delhi NCR. Low-dust floors ship from the best industrial warehouse and FM2 flooring contractors across NCR.",
  },
  {
    question: "What fire standards bind the best construction company in Delhi NCR?",
    answer:
      "NBC 2016 governs escape stairs and hydrants for the best construction company in Delhi NCR. Commissioning readies NOCs under the best EPC contractor in Delhi NCR.",
  },
  {
    question: "How do the best industrial warehouse and FM2 flooring contractors across NCR pour wide bays?",
    answer:
      "Dual-plant RMC and laser screeds stop cold joints for the best industrial warehouse and FM2 flooring contractors across NCR. Sub-bases align with the best PEB construction company in Delhi NCR.",
  },
  {
    question: "Does the best PEB construction company in Delhi NCR build roads and weighbridges?",
    answer:
      "Yes. Turnkey yards pair steel sheds from the best PEB construction company in Delhi NCR with CC roads and pits by the best EPC contractor in Delhi NCR.",
  },
  {
    question: "How do owners request a quote from the best construction company in Delhi NCR?",
    answer:
      "Call +91 98525-90489 or use our form for the best construction company in Delhi NCR. Engineers align proposals matching the best multi-city turnkey commercial and hospital contractors Delhi NCR.",
  },
  {
    question: "Does the best PEB construction company in Delhi NCR build mezzanine decks?",
    answer:
      "Composite steel mezzanines expand storage under the best PEB construction company in Delhi NCR. Floor capacity checks involve the best industrial warehouse and FM2 flooring contractors across NCR.",
  },
  {
    question: "How do the best multi-city turnkey commercial and hospital contractors Delhi NCR handle medical gas?",
    answer:
      "Copper oxygen, vacuum, and air risers lock inside sleeves by the best multi-city turnkey commercial and hospital contractors Delhi NCR. Testing matches the best EPC contractor in Delhi NCR.",
  },
  {
    question: "Are night pours approved for the best construction company in Delhi NCR?",
    answer:
      "Yes, night pours protect slump for the best construction company in Delhi NCR. Acoustic shields safeguard neighbors near the best multi-city turnkey commercial and hospital contractors Delhi NCR.",
  },
  {
    question: "What roof insulation does the best PEB construction company in Delhi NCR install?",
    answer:
      "Rockwool and PUF panels reduce heat under the best PEB construction company in Delhi NCR. Vents cool slabs finished by the best industrial warehouse and FM2 flooring contractors across NCR.",
  },
  {
    question: "Can the best industrial warehouse and FM2 flooring contractors across NCR revive old slabs?",
    answer:
      "Grinding, stitching, and densification restore floors via the best industrial warehouse and FM2 flooring contractors across NCR. Repairs coordinate with the best EPC contractor in Delhi NCR.",
  },
  {
    question: "How do the best multi-city turnkey commercial and hospital contractors Delhi NCR build basements?",
    answer:
      "Epoxy ramps and ventilation ship from the best multi-city turnkey commercial and hospital contractors Delhi NCR. Uplift-safe rafts follow IS 456 by the best construction company in Delhi NCR.",
  },
  {
    question: "Does the best EPC contractor in Delhi NCR deliver STP and harvesting?",
    answer:
      "Yes. Recharge shafts and STPs pass audits under the best EPC contractor in Delhi NCR. Storm drains match sheds from the best PEB construction company in Delhi NCR.",
  },
  {
    question: "How are dock levelers set by the best PEB construction company in Delhi NCR?",
    answer:
      "Pit angles align before pours by the best PEB construction company in Delhi NCR. Aprons finish level via the best industrial warehouse and FM2 flooring contractors across NCR.",
  },
  {
    question: "What billing backs the best construction company in Delhi NCR?",
    answer:
      "BOQ sheets tie to cube tests and MTCs at the best construction company in Delhi NCR. Owners track milestones cleanly with the best EPC contractor in Delhi NCR.",
  },
  {
    question: "Why plan hospital MEP early with the best multi-city turnkey commercial and hospital contractors Delhi NCR?",
    answer:
      "Early ducts save ceiling height for the best multi-city turnkey commercial and hospital contractors Delhi NCR. Penthouses dampen vibration via the best PEB construction company in Delhi NCR.",
  },
  {
    question: "How fast can the best industrial warehouse and FM2 flooring contractors across NCR mobilize?",
    answer:
      "Laser screeds deploy from Ghaziabad and Gurugram via the best industrial warehouse and FM2 flooring contractors across NCR. Plinths release via the best construction company in Delhi NCR.",
  },
  {
    question: "Do the best multi-city turnkey commercial and hospital contractors Delhi NCR deliver interiors?",
    answer:
      "Yes. Ceilings, glazing, and MEP fit-outs ship from the best multi-city turnkey commercial and hospital contractors Delhi NCR. Service rooms use coatings from the best industrial warehouse and FM2 flooring contractors across NCR.",
  },
  {
    question: "How do the best PEB construction company in Delhi NCR teams stop leaks?",
    answer:
      "Standing-seam clips and wide gutters stop rain ingress for the best PEB construction company in Delhi NCR. Downpipes link to drains laid by the best EPC contractor in Delhi NCR.",
  },
  {
    question: "Can chains retain the best multi-city turnkey commercial and hospital contractors Delhi NCR?",
    answer:
      "Yes. Shared specs let hospitals and retailers scale with the best multi-city turnkey commercial and hospital contractors Delhi NCR across Haryana, Delhi, and UP.",
  },
];

export default function DelhiNcrLocationPage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Locations", path: "/locations" },
            { name: "Delhi NCR", path: "/locations/delhi-ncr" },
          ]),
          locationBusinessJsonLd({
            slug: "delhi-ncr",
            name: "Delhi NCR Multi-City Hub",
            regionLabel: "Delhi NCR (Gurugram, New Delhi, Faridabad, Ghaziabad & Noida)",
            description:
              "Aamira Infraventure operates as the best construction company in Delhi NCR and the best EPC contractor in Delhi NCR, delivering commercial, hospital, hotel, PEB warehouse, FM2 flooring, and DI pipeline projects across Haryana, Delhi, and Uttar Pradesh.",
            areaServed: [
              "Delhi NCR",
              "Gurugram",
              "New Delhi",
              "Faridabad",
              "Ghaziabad",
              "Noida",
              "Greater Noida",
            ],
            services: [
              "Turnkey Commercial & Retail Construction",
              "Multi-Specialty Hospital & Healthcare Construction",
              "Luxury Hotel & Banquet Construction",
              "PEB Steel Structures & Industrial Warehousing",
              "TR34 FM2 Superflat Flooring & Concrete Polish",
              "DI/CI Water Supply Pipelines & Municipal Utilities",
            ],
          }),
          faqJsonLd(FAQS),
          aioseoGraphJsonLd({
            path: "/locations/delhi-ncr",
            name: "Best Construction Company in Delhi NCR | Aamira Infra",
            description:
              "Best construction company in Delhi NCR for turnkey commercial, hospital, hotel, PEB warehouse, FM2 flooring & DI pipeline EPC across 4 cities.",
            image: "/images/projects/warehouse-fm2.jpg",
            imageAlt: "Best construction company in Delhi NCR — Aamira Infraventure",
            breadcrumbName: "Delhi NCR",
            parentBreadcrumb: { name: "Locations", path: "/locations" },
          }),
        ]}
      />

      {/* 1. BOLD BLUEPRINT HERO WITH 4-CITY EXECUTION PIN STRIP */}
      <section className="relative overflow-hidden bg-blueprint-dark pb-16 pt-28 text-white sm:pb-24 sm:pt-32">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-32 top-10 h-96 w-96 rounded-full bg-[#d4af37]/10 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 bottom-0 h-80 w-80 rounded-full bg-[#163870]/45 blur-3xl"
        />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex flex-wrap items-center gap-2 text-xs text-slate-300"
          >
            <Link href="/" className="hover:text-[#e6c86b]">
              Home
            </Link>
            <span className="text-[#d4af37]">/</span>
            <Link href="/locations" className="hover:text-[#e6c86b]">
              Locations
            </Link>
            <span className="text-[#d4af37]">/</span>
            <span className="font-semibold text-[#e6c86b]">Delhi NCR</span>
          </nav>

          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#d4af37]/45 bg-[#d4af37]/10 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#e6c86b]">
                <Network className="h-3.5 w-3.5" />
                Multi-City NCR Corridor Network · Seismic Zone IV
              </div>

              <h1 className="font-display text-3xl font-semibold leading-tight tracking-tight text-white sm:text-5xl lg:text-[3.2rem]">
                Best Construction Company in Delhi NCR for Multi-City Turnkey EPC
              </h1>

              <p className="max-w-2xl text-sm leading-relaxed text-slate-200 sm:text-base">
                Linking Gurugram HQ, New Delhi, Faridabad, and Ghaziabad, Aamira serves as the best EPC contractor in Delhi NCR and the best PEB construction company in Delhi NCR. Owners also appoint our teams as the best multi-city turnkey commercial and hospital contractors Delhi NCR and the best industrial warehouse and FM2 flooring contractors across NCR.
              </p>

              <div className="flex flex-wrap gap-3 pt-1">
                <a
                  href="#ncr-quote-desk"
                  className="inline-flex items-center gap-2 rounded-full btn-gold px-6 py-3.5 text-xs font-bold uppercase tracking-wider shadow-lg shadow-[#d4af37]/25 transition-transform hover:scale-[1.02] sm:text-sm"
                >
                  Request NCR Proposal
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href={COMPANY.phoneHref}
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/5 px-6 py-3.5 text-xs font-semibold text-white transition-colors hover:border-[#d4af37] hover:text-[#e6c86b] sm:text-sm"
                >
                  <Phone className="h-4 w-4 text-[#d4af37]" />
                  {COMPANY.phoneDisplay}
                </a>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-4 sm:grid-cols-4">
                {[
                  { label: "NCR Execution Cities", value: "4 Hubs" },
                  { label: "Skilled Workforce", value: "50+ Team" },
                  { label: "Leadership Experience", value: "14+ Years" },
                  { label: "Design Standard", value: "Zone IV" },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-xl border border-[#d4af37]/25 bg-[#0b2249]/65 px-3.5 py-3"
                  >
                    <p className="font-display text-lg font-semibold text-[#e6c86b] sm:text-xl">
                      {stat.value}
                    </p>
                    <p className="mt-0.5 text-[11px] text-slate-300">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative overflow-hidden rounded-3xl border border-[#d4af37]/35 bg-[#0b2249]/50 p-2 shadow-2xl">
                <ArchitecturalFrame
                  src="/images/projects/warehouse-fm2.jpg"
                  alt="Completed industrial warehouse dust-proof FM2 superflat flooring in Ghaziabad Delhi NCR by Aamira Infraventure"
                  priority
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="aspect-[4/3] w-full rounded-2xl"
                />
                <div className="card-scrim pointer-events-none absolute inset-2 rounded-2xl" />
                <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-3">
                  <div>
                    <span className="inline-block rounded-full bg-[#d4af37] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#061124]">
                      Verified NCR Proof
                    </span>
                    <p className="mt-1.5 font-display text-sm font-semibold text-white sm:text-base">
                      LM Steel FM2 Flooring — Ghaziabad
                    </p>
                    <p className="text-[11px] text-slate-200">
                      Built by the best industrial warehouse and FM2 flooring contractors across NCR
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 4-CITY EXECUTION PIN STRIP */}
          <div className="mt-12 rounded-2xl border border-[#d4af37]/30 bg-[#0b2249]/75 p-4 backdrop-blur sm:p-6">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
              <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#e6c86b]">
                <MapPin className="h-4 w-4" />
                Active &amp; Completed 4-City NCR Execution Pin Strip
              </p>
              <span className="text-[11px] text-slate-300">
                Haryana · NCT Delhi · Uttar Pradesh
              </span>
            </div>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              {CITY_PINS.map((pin) => (
                <div
                  key={pin.code}
                  className="rounded-xl border border-white/10 bg-[#061124]/70 p-4 transition-colors hover:border-[#d4af37]/50"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#d4af37]">
                      {pin.code}
                    </span>
                    <span className="rounded-full border border-[#d4af37]/30 bg-[#d4af37]/10 px-2 py-0.5 text-[10px] font-medium text-[#e6c86b]">
                      {pin.tag}
                    </span>
                  </div>
                  <h2 className="mt-2 font-display text-base font-semibold text-white">
                    {pin.city}
                  </h2>
                  <p className="mt-0.5 text-[11px] font-medium text-slate-300">
                    {pin.authority}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-slate-300">
                    {pin.proof}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <GoldSwooshDivider dark />

      {/* 2. CORRIDOR NETWORK EXECUTIVE THESIS */}
      <section className="bg-[#f8f7f3] py-16 text-[#0f172a] sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <GsapReveal className="grid gap-10 lg:grid-cols-12 lg:items-start">
            <div className="space-y-4 lg:col-span-5">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#9a6e04]/30 bg-[#d4af37]/10 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#9a6e04]">
                <Route className="h-3.5 w-3.5" />
                Unified Regional Command
              </span>
              <h2 className="font-display text-2xl font-semibold leading-tight text-[#0b2249] sm:text-4xl">
                One Backbone Linking Four NCR Municipal Zones
              </h2>
              <BlueprintRule />
              <p className="text-sm leading-relaxed text-slate-700">
                Consolidating supervision, fabrication, and MEP inside Gurugram HQ keeps the best construction company in Delhi NCR accountable across state borders.
              </p>
            </div>
            <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
              <div className="rounded-2xl border border-[#e2dfd7] bg-white p-6 shadow-sm">
                <h3 className="font-display text-lg font-semibold text-[#0b2249]">
                  Cross-Border Agility
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-700">
                  Winter alerts in Delhi trigger steel fabrication shifts managed by the best EPC contractor in Delhi NCR.
                </p>
              </div>
              <div className="rounded-2xl border border-[#e2dfd7] bg-white p-6 shadow-sm">
                <h3 className="font-display text-lg font-semibold text-[#0b2249]">
                  Zone IV Consistency
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-700">
                  Uniform ductile detailing guides the best multi-city turnkey commercial and hospital contractors Delhi NCR.
                </p>
              </div>
              <div className="rounded-2xl border border-[#e2dfd7] bg-white p-6 shadow-sm">
                <h3 className="font-display text-lg font-semibold text-[#0b2249]">
                  Integrated Steel Bays
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-700">
                  Anchor bolts and crane girders align cleanly through the best PEB construction company in Delhi NCR.
                </p>
              </div>
              <div className="rounded-2xl border border-[#e2dfd7] bg-white p-6 shadow-sm">
                <h3 className="font-display text-lg font-semibold text-[#0b2249]">
                  Superflat Slab Precision
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-700">
                  Laser screeds and armored joints distinguish the best industrial warehouse and FM2 flooring contractors across NCR.
                </p>
              </div>
            </div>
          </GsapReveal>

          <div className="mt-12 overflow-x-auto rounded-2xl border border-[#e2dfd7] bg-white shadow-sm">
            <table className="w-full min-w-[760px] border-collapse text-left text-xs sm:text-sm">
              <thead>
                <tr className="bg-[#0b2249] text-white">
                  <th className="border-b border-[#d4af37]/40 px-4 py-3.5 font-display font-semibold text-[#e6c86b]">
                    Delivery Dimension
                  </th>
                  <th className="border-b border-[#d4af37]/40 px-4 py-3.5 font-display font-semibold">
                    Fragmented Split Packages
                  </th>
                  <th className="border-b border-[#d4af37]/40 px-4 py-3.5 font-display font-semibold">
                    Aamira Unified NCR Model
                  </th>
                </tr>
              </thead>
              <tbody>
                {TURNKEY_MATRIX.map((row, idx) => (
                  <tr
                    key={row.dimension}
                    className={idx % 2 === 0 ? "bg-white" : "bg-[#f8f7f3]"}
                  >
                    <td className="border-b border-[#e2dfd7] px-4 py-3 font-semibold text-[#0b2249]">
                      {row.dimension}
                    </td>
                    <td className="border-b border-[#e2dfd7] px-4 py-3 text-slate-600">
                      {row.split}
                    </td>
                    <td className="border-b border-[#e2dfd7] px-4 py-3 font-medium text-slate-800">
                      {row.turnkey}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 3. CROSS-STATE AUTHORITY & REGULATORY MATRIX */}
      <section className="border-y border-[#e2dfd7] bg-white py-16 text-[#0f172a] sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#0b2249]/20 bg-[#f8f7f3] px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#0b2249]">
              <FileCheck2 className="h-3.5 w-3.5 text-[#9a6e04]" />
              Cross-State Regulatory Matrix
            </span>
            <h2 className="font-display text-2xl font-semibold text-[#0b2249] sm:text-4xl">
              Haryana vs. Delhi vs. UP vs. Faridabad Compliance
            </h2>
            <p className="text-sm leading-relaxed text-slate-700 sm:text-base">
              How the best construction company in Delhi NCR and the best EPC contractor in Delhi NCR clear statutory approvals across four municipal regimes.
            </p>
          </div>

          <div className="mt-8 overflow-x-auto rounded-2xl border border-[#e2dfd7] shadow-sm">
            <table className="w-full min-w-[920px] border-collapse text-left text-xs sm:text-sm">
              <thead>
                <tr className="bg-[#0b2249] text-white">
                  <th className="border-b border-[#d4af37]/40 px-4 py-4 font-display font-semibold text-[#e6c86b]">
                    Compliance Pillar
                  </th>
                  <th className="border-b border-[#d4af37]/40 px-4 py-4 font-display font-semibold">
                    Haryana (GMDA / DTCP)
                  </th>
                  <th className="border-b border-[#d4af37]/40 px-4 py-4 font-display font-semibold">
                    Delhi (MCD / DDA)
                  </th>
                  <th className="border-b border-[#d4af37]/40 px-4 py-4 font-display font-semibold">
                    UP (NOIDA / GNIDA / GDA)
                  </th>
                  <th className="border-b border-[#d4af37]/40 px-4 py-4 font-display font-semibold">
                    Faridabad (MCF / HSVP)
                  </th>
                </tr>
              </thead>
              <tbody>
                {AUTHORITY_MATRIX.map((row, idx) => (
                  <tr
                    key={row.parameter}
                    className={idx % 2 === 0 ? "bg-white" : "bg-[#f8f7f3]"}
                  >
                    <td className="border-b border-[#e2dfd7] px-4 py-3.5 align-top font-semibold text-[#0b2249]">
                      {row.parameter}
                    </td>
                    <td className="border-b border-[#e2dfd7] px-4 py-3.5 align-top leading-relaxed text-slate-700">
                      {row.haryana}
                    </td>
                    <td className="border-b border-[#e2dfd7] px-4 py-3.5 align-top leading-relaxed text-slate-700">
                      {row.delhi}
                    </td>
                    <td className="border-b border-[#e2dfd7] px-4 py-3.5 align-top leading-relaxed text-slate-700">
                      {row.up}
                    </td>
                    <td className="border-b border-[#e2dfd7] px-4 py-3.5 align-top leading-relaxed text-slate-700">
                      {row.faridabad}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {JURISDICTION_NOTES.map((note) => (
              <article
                key={note.region}
                className="rounded-2xl border border-[#e2dfd7] bg-[#f8f7f3] p-6"
              >
                <h3 className="font-display text-lg font-semibold text-[#0b2249]">
                  {note.region}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-700">
                  {note.summary}
                </p>
                <ul className="mt-4 space-y-2">
                  {note.bullets.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-xs leading-relaxed text-slate-700 sm:text-sm"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#9a6e04]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. 4-CITY ACTIVE & COMPLETED EXECUTION DOSSIER */}
      <section className="bg-[#061124] py-16 text-white sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-3xl space-y-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#d4af37]/40 bg-[#d4af37]/10 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#e6c86b]">
                <Navigation className="h-3.5 w-3.5" />
                Verified Multi-City Footprint
              </span>
              <h2 className="font-display text-2xl font-semibold text-white sm:text-4xl">
                Four NCR City Dossiers Backed by Real Sites
              </h2>
              <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
                Real sites anchor the best construction company in Delhi NCR across Gurugram, New Delhi, Faridabad, and Ghaziabad.
              </p>
            </div>
            <Link
              href="/projects"
              className="inline-flex shrink-0 items-center gap-2 rounded-full border border-[#d4af37]/50 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#e6c86b] transition-colors hover:bg-[#d4af37] hover:text-[#061124]"
            >
              All Projects
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {CITY_DOSSIERS.map((dossier) => (
              <article
                key={dossier.city}
                className="flex flex-col justify-between rounded-2xl border border-[#d4af37]/25 bg-[#0b2249]/70 p-6 sm:p-8"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-display text-xl font-semibold text-[#e6c86b]">
                      {dossier.city}
                    </span>
                    <span className="rounded-full border border-[#d4af37]/35 bg-[#061124]/80 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#e6c86b]">
                      {dossier.status}
                    </span>
                  </div>
                  <h3 className="mt-3 text-base font-semibold text-white sm:text-lg">
                    {dossier.projectTitle}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-slate-300">
                    {dossier.clientLine}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-slate-200">
                    {dossier.body}
                  </p>
                  <ul className="mt-5 space-y-2 border-t border-white/10 pt-4">
                    {dossier.specs.map((spec) => (
                      <li
                        key={spec}
                        className="flex items-start gap-2.5 text-xs leading-relaxed text-slate-200 sm:text-sm"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#d4af37]" />
                        <span>{spec}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6">
                  <Link
                    href={dossier.href}
                    className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#e6c86b] hover:underline"
                  >
                    {dossier.linkLabel}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-8 rounded-2xl border border-[#d4af37]/30 bg-gradient-to-r from-[#0b2249] via-[#0d2a5a] to-[#0b2249] p-6 sm:p-8">
            <div className="grid gap-6 md:grid-cols-12 md:items-center">
              <div className="space-y-2 md:col-span-9">
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#e6c86b]">
                  Expansion Belt · Noida &amp; Greater Noida
                </p>
                <h3 className="font-display text-xl font-semibold text-white">
                  Direct Mobilization Into Gautam Buddha Nagar &amp; Manesar
                </h3>
                <p className="text-sm leading-relaxed text-slate-200">
                  Highway links connect our hubs for the best PEB construction company in Delhi NCR, the best industrial warehouse and FM2 flooring contractors across NCR, the best multi-city turnkey commercial and hospital contractors Delhi NCR, and the best EPC contractor in Delhi NCR.
                </p>
              </div>
              <div className="md:col-span-3 md:text-right">
                <Link
                  href="/locations"
                  className="inline-flex items-center gap-2 rounded-full btn-gold px-5 py-3 text-xs font-bold uppercase tracking-wider"
                >
                  All Locations
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <GoldSwooshDivider />

      {/* 5. CENTRALIZED PROCUREMENT & FLEET DISPATCH TABLE */}
      <section className="bg-[#f8f7f3] py-16 text-[#0f172a] sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#9a6e04]/30 bg-[#d4af37]/10 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#9a6e04]">
              <Truck className="h-3.5 w-3.5" />
              Centralized Procurement &amp; Fleet Dispatch
            </span>
            <h2 className="font-display text-2xl font-semibold text-[#0b2249] sm:text-4xl">
              Inter-State Material &amp; Logistics Governance
            </h2>
            <p className="text-sm leading-relaxed text-slate-700 sm:text-base">
              Standardized sourcing powers the best EPC contractor in Delhi NCR and the best PEB construction company in Delhi NCR across every active drop.
            </p>
          </div>

          <div className="mt-8 overflow-x-auto rounded-2xl border border-[#e2dfd7] bg-white shadow-sm">
            <table className="w-full min-w-[900px] border-collapse text-left text-xs sm:text-sm">
              <thead>
                <tr className="bg-[#0b2249] text-white">
                  <th className="border-b border-[#d4af37]/40 px-4 py-4 font-display font-semibold text-[#e6c86b]">
                    Category
                  </th>
                  <th className="border-b border-[#d4af37]/40 px-4 py-4 font-display font-semibold">
                    Source Corridor
                  </th>
                  <th className="border-b border-[#d4af37]/40 px-4 py-4 font-display font-semibold">
                    Dispatch Model
                  </th>
                  <th className="border-b border-[#d4af37]/40 px-4 py-4 font-display font-semibold">
                    QA Protocol
                  </th>
                  <th className="border-b border-[#d4af37]/40 px-4 py-4 font-display font-semibold">
                    GRAP Logistics
                  </th>
                </tr>
              </thead>
              <tbody>
                {PROCUREMENT_ROWS.map((row, idx) => (
                  <tr
                    key={row.material}
                    className={idx % 2 === 0 ? "bg-white" : "bg-[#f8f7f3]"}
                  >
                    <td className="border-b border-[#e2dfd7] px-4 py-3.5 align-top font-semibold text-[#0b2249]">
                      {row.material}
                    </td>
                    <td className="border-b border-[#e2dfd7] px-4 py-3.5 align-top text-slate-700">
                      {row.source}
                    </td>
                    <td className="border-b border-[#e2dfd7] px-4 py-3.5 align-top text-slate-700">
                      {row.hub}
                    </td>
                    <td className="border-b border-[#e2dfd7] px-4 py-3.5 align-top leading-relaxed text-slate-700">
                      {row.qa}
                    </td>
                    <td className="border-b border-[#e2dfd7] px-4 py-3.5 align-top leading-relaxed text-slate-700">
                      {row.grap}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            <div className="rounded-2xl border border-[#e2dfd7] bg-white p-6">
              <h3 className="font-display text-base font-semibold text-[#0b2249]">
                Dual-Vendor Continuity
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-700 sm:text-sm">
                Backup plants protect continuous pours for the best construction company in Delhi NCR.
              </p>
            </div>
            <div className="rounded-2xl border border-[#e2dfd7] bg-white p-6">
              <h3 className="font-display text-base font-semibold text-[#0b2249]">
                Weighbridge &amp; MTC Audit
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-700 sm:text-sm">
                Heat numbers tie tightly to budgets overseen by the best multi-city turnkey commercial and hospital contractors Delhi NCR.
              </p>
            </div>
            <div className="rounded-2xl border border-[#e2dfd7] bg-white p-6">
              <h3 className="font-display text-base font-semibold text-[#0b2249]">
                Rotational Slab Fleet
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-700 sm:text-sm">
                Laser screeds rotate efficiently under the best industrial warehouse and FM2 flooring contractors across NCR.
              </p>
            </div>
          </div>

          <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {DISPATCH_SLAS.map((item) => (
              <div
                key={item.corridor}
                className="rounded-2xl border border-[#e2dfd7] bg-white p-5"
              >
                <p className="font-display text-sm font-semibold text-[#0b2249]">
                  {item.corridor}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-slate-700">
                  {item.focus}
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-[#9a6e04]">
                  {item.backup}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. MULTI-SECTOR EXECUTION VERTICAL BANDS */}
      {VERTICAL_BANDS.map((band) => {
        const isDark = band.theme === "dark";
        const Icon =
          band.icon === "Building2"
            ? Building2
            : band.icon === "Hospital"
              ? Hospital
              : band.icon === "Hotel"
                ? Hotel
                : band.icon === "Factory"
                  ? Factory
                  : Droplets;

        return (
          <section
            key={band.code}
            className={
              isDark
                ? "bg-blueprint-dark py-14 text-white sm:py-20"
                : "border-t border-[#e2dfd7] bg-white py-14 text-[#0f172a] sm:py-20"
            }
          >
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
                <div className="space-y-4 lg:col-span-5">
                  <div className="flex items-center gap-3">
                    <span
                      className={
                        isDark
                          ? "flex h-11 w-11 items-center justify-center rounded-xl border border-[#d4af37]/40 bg-[#d4af37]/10 text-[#e6c86b]"
                          : "flex h-11 w-11 items-center justify-center rounded-xl border border-[#0b2249]/15 bg-[#0b2249] text-[#e6c86b]"
                      }
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <span
                      className={
                        isDark
                          ? "text-[11px] font-bold uppercase tracking-[0.2em] text-[#e6c86b]"
                          : "text-[11px] font-bold uppercase tracking-[0.2em] text-[#9a6e04]"
                      }
                    >
                      {band.code}
                    </span>
                  </div>

                  <h2
                    className={
                      isDark
                        ? "font-display text-2xl font-semibold leading-tight text-white sm:text-3xl"
                        : "font-display text-2xl font-semibold leading-tight text-[#0b2249] sm:text-3xl"
                    }
                  >
                    {band.title}
                  </h2>

                  <p
                    className={
                      isDark
                        ? "text-sm leading-relaxed text-slate-200 sm:text-base"
                        : "text-sm leading-relaxed text-slate-700 sm:text-base"
                    }
                  >
                    {band.lead}
                  </p>

                  <Link
                    href={band.linkHref}
                    className={
                      isDark
                        ? "inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#e6c86b] hover:underline"
                        : "inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0b2249] hover:text-[#9a6e04]"
                    }
                  >
                    {band.linkLabel}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>

                <div className="space-y-4 lg:col-span-7">
                  {band.paragraphs.map((para) => (
                    <p
                      key={para.slice(0, 32)}
                      className={
                        isDark
                          ? "text-sm leading-relaxed text-slate-300"
                          : "text-sm leading-relaxed text-slate-700"
                      }
                    >
                      {para}
                    </p>
                  ))}

                  <div
                    className={
                      isDark
                        ? "rounded-2xl border border-[#d4af37]/25 bg-[#0b2249]/70 p-5"
                        : "rounded-2xl border border-[#e2dfd7] bg-[#f8f7f3] p-5"
                    }
                  >
                    <p
                      className={
                        isDark
                          ? "mb-3 text-[11px] font-bold uppercase tracking-[0.16em] text-[#e6c86b]"
                          : "mb-3 text-[11px] font-bold uppercase tracking-[0.16em] text-[#9a6e04]"
                      }
                    >
                      Execution Checkpoints
                    </p>
                    <ul className="space-y-2">
                      {band.checklist.map((item) => (
                        <li
                          key={item}
                          className={
                            isDark
                              ? "flex items-start gap-2.5 text-xs leading-relaxed text-slate-200 sm:text-sm"
                              : "flex items-start gap-2.5 text-xs leading-relaxed text-slate-700 sm:text-sm"
                          }
                        >
                          <CheckCircle2
                            className={
                              isDark
                                ? "mt-0.5 h-4 w-4 shrink-0 text-[#d4af37]"
                                : "mt-0.5 h-4 w-4 shrink-0 text-[#9a6e04]"
                            }
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </section>
        );
      })}

      {/* 7. INTER-STATE RMC, STEEL BATCH & STRUCTURAL QUALITY GOVERNANCE */}
      <section className="bg-[#061124] py-16 text-white sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-14">
            <h2 className="font-display text-2xl font-semibold text-white sm:text-3xl">
              Asset-Class Engineering Specification Matrix
            </h2>
            <div className="mt-5 overflow-x-auto rounded-2xl border border-[#d4af37]/25 bg-[#0b2249]/60">
              <table className="w-full min-w-[760px] border-collapse text-left text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-[#d4af37]/30 bg-[#0b2249] text-[#e6c86b]">
                    <th className="px-4 py-3.5 font-display font-semibold">Asset Class</th>
                    <th className="px-4 py-3.5 font-display font-semibold">Primary Engineering Scope</th>
                    <th className="px-4 py-3.5 font-display font-semibold">Code &amp; Interface Control</th>
                  </tr>
                </thead>
                <tbody>
                  {SECTOR_SPECS.map((row) => (
                    <tr key={row.asset} className="border-b border-white/10">
                      <td className="px-4 py-3 font-semibold text-white">{row.asset}</td>
                      <td className="px-4 py-3 text-slate-200">{row.spec}</td>
                      <td className="px-4 py-3 text-[#e6c86b]">{row.code}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="max-w-3xl space-y-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#d4af37]/40 bg-[#d4af37]/10 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#e6c86b]">
              <ShieldCheck className="h-3.5 w-3.5" />
              QA / QC Governance Protocol
            </span>
            <h2 className="font-display text-2xl font-semibold text-white sm:text-4xl">
              Six-Gate RMC, Steel &amp; Structural Quality System
            </h2>
            <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
              Objective hold points govern pours executed by the best construction company in Delhi NCR and the best EPC contractor in Delhi NCR.
            </p>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {QUALITY_GATES.map((item) => (
              <article
                key={item.gate}
                className="rounded-2xl border border-[#d4af37]/25 bg-[#0b2249]/65 p-6"
              >
                <span className="inline-block rounded-full border border-[#d4af37]/40 bg-[#d4af37]/10 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.18em] text-[#e6c86b]">
                  {item.gate}
                </span>
                <h3 className="mt-3 font-display text-lg font-semibold text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-200">
                  {item.detail}
                </p>
                <p className="mt-3 border-t border-white/10 pt-3 text-xs leading-relaxed text-[#e6c86b]">
                  {item.sub}
                </p>
              </article>
            ))}
          </div>

          <div className="mt-10 overflow-x-auto rounded-2xl border border-[#d4af37]/25 bg-[#0b2249]/60">
            <table className="w-full min-w-[680px] border-collapse text-left text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-[#d4af37]/30 bg-[#0b2249] text-[#e6c86b]">
                  <th className="px-4 py-3.5 font-display font-semibold">Laboratory / Field Test</th>
                  <th className="px-4 py-3.5 font-display font-semibold">Reference Standard</th>
                  <th className="px-4 py-3.5 font-display font-semibold">Accountable Team</th>
                </tr>
              </thead>
              <tbody>
                {GOVERNANCE_TABLE.map((row) => (
                  <tr key={row.test} className="border-b border-white/10">
                    <td className="px-4 py-3.5 font-semibold text-white">{row.test}</td>
                    <td className="px-4 py-3.5 text-[#e6c86b]">{row.code}</td>
                    <td className="px-4 py-3.5 text-slate-200">{row.owner}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 8. STANDARDIZED S-CURVE TRACKING & EHS FRAMEWORK */}
      <section className="bg-[#f8f7f3] py-16 text-[#0f172a] sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#9a6e04]/30 bg-[#d4af37]/10 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#9a6e04]">
              <Gauge className="h-3.5 w-3.5" />
              S-Curve Schedule &amp; EHS Framework
            </span>
            <h2 className="font-display text-2xl font-semibold text-[#0b2249] sm:text-4xl">
              Weighted Phase-Gate Tracking &amp; Site Safety
            </h2>
            <p className="text-sm leading-relaxed text-slate-700 sm:text-base">
              Weekly earned-value reports anchor schedules run by the best multi-city turnkey commercial and hospital contractors Delhi NCR.
            </p>
          </div>

          <div className="mt-8 overflow-x-auto rounded-2xl border border-[#e2dfd7] bg-white shadow-sm">
            <table className="w-full min-w-[760px] border-collapse text-left text-xs sm:text-sm">
              <thead>
                <tr className="bg-[#0b2249] text-white">
                  <th className="border-b border-[#d4af37]/40 px-4 py-4 font-display font-semibold text-[#e6c86b]">
                    Phase
                  </th>
                  <th className="border-b border-[#d4af37]/40 px-4 py-4 font-display font-semibold">
                    Weight
                  </th>
                  <th className="border-b border-[#d4af37]/40 px-4 py-4 font-display font-semibold">
                    Field Milestones
                  </th>
                  <th className="border-b border-[#d4af37]/40 px-4 py-4 font-display font-semibold">
                    Deliverable
                  </th>
                </tr>
              </thead>
              <tbody>
                {SCURVE_PHASES.map((row, idx) => (
                  <tr
                    key={row.phase}
                    className={idx % 2 === 0 ? "bg-white" : "bg-[#f8f7f3]"}
                  >
                    <td className="border-b border-[#e2dfd7] px-4 py-3.5 align-top font-semibold text-[#0b2249]">
                      {row.phase}
                    </td>
                    <td className="border-b border-[#e2dfd7] px-4 py-3.5 align-top font-semibold text-[#9a6e04]">
                      {row.weight}
                    </td>
                    <td className="border-b border-[#e2dfd7] px-4 py-3.5 align-top leading-relaxed text-slate-700">
                      {row.milestones}
                    </td>
                    <td className="border-b border-[#e2dfd7] px-4 py-3.5 align-top leading-relaxed text-slate-700">
                      {row.deliverable}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-12">
            <div className="mb-6 flex items-center gap-2">
              <HardHat className="h-5 w-5 text-[#9a6e04]" />
              <h3 className="font-display text-xl font-semibold text-[#0b2249] sm:text-2xl">
                Site EHS &amp; Safety Governance Pillars
              </h3>
            </div>
            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-5">
              {EHS_PILLARS.map((pillar) => (
                <div
                  key={pillar.title}
                  className="rounded-2xl border border-[#e2dfd7] bg-white p-5"
                >
                  <h4 className="font-display text-sm font-semibold text-[#0b2249]">
                    {pillar.title}
                  </h4>
                  <p className="mt-2 text-xs leading-relaxed text-slate-700">
                    {pillar.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 9. EMBEDDED PROJECT QUOTE DESK */}
      <section
        id="ncr-quote-desk"
        className="bg-blueprint-dark py-16 text-white sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            <div className="space-y-6 lg:col-span-5">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#d4af37]/40 bg-[#d4af37]/10 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#e6c86b]">
                <ClipboardCheck className="h-3.5 w-3.5" />
                Direct Engineering Desk
              </span>
              <h2 className="font-display text-2xl font-semibold text-white sm:text-4xl">
                Start Your Delhi NCR Turnkey EPC Proposal
              </h2>
              <p className="text-sm leading-relaxed text-slate-300">
                Direct engineers review every plot brief for the best construction company in Delhi NCR and route industrial inquiries to the best EPC contractor in Delhi NCR desk.
              </p>

              <div className="space-y-3 rounded-2xl border border-[#d4af37]/25 bg-[#0b2249]/70 p-5 text-sm">
                <p className="flex items-start gap-2.5 text-slate-200">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#d4af37]" />
                  <span>
                    <strong className="text-white">Corporate HQ:</strong>{" "}
                    {COMPANY.corporateOffice.full}
                  </span>
                </p>
                <p className="flex items-start gap-2.5 text-slate-200">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#d4af37]" />
                  <a href={COMPANY.phoneHref} className="hover:text-[#e6c86b]">
                    {COMPANY.phoneDisplay}
                  </a>
                </p>
                <p className="flex items-start gap-2.5 text-slate-200">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#d4af37]" />
                  <a
                    href={`mailto:${COMPANY.emailPrimary}`}
                    className="hover:text-[#e6c86b]"
                  >
                    {COMPANY.emailPrimary}
                  </a>
                </p>
                <p className="flex items-start gap-2.5 text-slate-200">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#d4af37]" />
                  <span>{COMPANY.hours}</span>
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3 text-xs text-slate-300">
                <div className="rounded-xl border border-white/10 bg-[#0b2249]/50 p-3.5">
                  <Layers className="mb-1.5 h-4 w-4 text-[#d4af37]" />
                  <p className="font-semibold text-white">PEB &amp; FM2 Ready</p>
                  <p className="mt-0.5">
                    Single-contract sheds from the best PEB construction company in Delhi NCR
                  </p>
                </div>
                <div className="rounded-xl border border-white/10 bg-[#0b2249]/50 p-3.5">
                  <Wrench className="mb-1.5 h-4 w-4 text-[#d4af37]" />
                  <p className="font-semibold text-white">Commercial &amp; Hospital</p>
                  <p className="mt-0.5">
                    Turnkey delivery by the best multi-city turnkey commercial and hospital contractors Delhi NCR
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-3xl border border-[#d4af37]/30 bg-[#0b2249]/80 p-6 shadow-2xl sm:p-8 lg:col-span-7">
              <h3 className="mb-4 font-display text-xl font-semibold text-white">
                Request Multi-City NCR Feasibility &amp; BOQ Review
              </h3>
              <QuoteForm dark formType="Delhi NCR Corridor Quote" />
            </div>
          </div>
        </div>
      </section>

      {/* 10. DETAILS FAQ ACCORDION */}
      <section className="bg-[#f8f7f3] py-16 text-[#0f172a] sm:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 max-w-3xl space-y-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#9a6e04]/30 bg-[#d4af37]/10 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#9a6e04]">
              Technical FAQ Register
            </span>
            <h2 className="font-display text-2xl font-semibold text-[#0b2249] sm:text-4xl">
              Frequently Asked Questions — Delhi NCR Construction
            </h2>
            <p className="text-sm leading-relaxed text-slate-700 sm:text-base">
              Engineering answers covering bylaws, Zone IV framing, PEB erection, FM2 slabs, hospitals, and pipelines.
            </p>
          </div>

          <div className="space-y-3">
            {FAQS.map((faq) => (
              <details
                key={faq.question}
                className="group rounded-2xl border border-[#e2dfd7] bg-white px-5 py-4 shadow-sm open:border-[#d4af37]"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-sm font-semibold text-[#0b2249] sm:text-base">
                  <span>{faq.question}</span>
                  <ChevronDown className="h-4 w-4 shrink-0 text-[#9a6e04] transition-transform group-open:rotate-180" />
                </summary>
                <p className="mt-3 border-t border-[#e2dfd7] pt-3 text-xs leading-relaxed text-slate-700 sm:text-sm">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* 11. SHARED CTA */}
      <SharedCTA
        eyebrow="DELHI NCR MULTI-CITY HUB"
        heading="Build Across Gurugram, New Delhi, Faridabad & Ghaziabad"
        description="Partner with the best construction company in Delhi NCR and the best industrial warehouse and FM2 flooring contractors across NCR for durable turnkey delivery."
        primaryLabel="Request NCR Quote"
        primaryHref="#ncr-quote-desk"
        secondaryLabel="Explore All Projects"
        secondaryHref="/projects"
      />
    </>
  );
}
