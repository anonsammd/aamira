import Link from "next/link";
import {
  Activity,
  ArrowLeft,
  ArrowRight,
  Award,
  Building2,
  Calendar,
  CheckCircle2,
  ChevronDown,
  ClipboardCheck,
  Droplets,
  FileCheck2,
  Flame,
  Gauge,
  HeartPulse,
  Layers,
  MapPin,
  Phone,
  Radiation,
  Shield,
  ShieldCheck,
  Stethoscope,
  Thermometer,
  Users,
  Wind,
  Zap,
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

const PAGE_PATH = "/our-services/hospitals-healthcare-construction";
const HERO_IMAGE = "/images/projects/rs-healthcare-aurangabad.jpg";

const TARGET_KEYWORDS = [
  "hospital construction company India",
  "healthcare construction contractor",
  "hospital builders India",
  "NABH compliant multi-specialty hospital construction contractors",
  "modular OT cleanroom and medical gas civil work India",
] as const;

export const metadata = buildMetadata({
  title: "Hospital Construction Company India | Aamira Infra",
  description:
    "NABH-compliant hospital construction company India & healthcare contractor delivering multi-specialty hospitals, modular OT cleanrooms & MGPS civil works.",
  path: PAGE_PATH,
  ogImage: HERO_IMAGE,
  imageAlt:
    "Hospital construction company India and NABH compliant multi-specialty hospital Million Hope Pvt. Ltd. Aurangabad by Aamira Infraventure",
  keywords: [...TARGET_KEYWORDS],
});

const ZONE_RIBBON = [
  { code: "Z-01", label: "OT Suite", sub: "ISO Class 5–7" },
  { code: "Z-02", label: "ICU / HDU", sub: "Critical Care" },
  { code: "Z-03", label: "Radiology", sub: "AERB Shielded" },
  { code: "Z-04", label: "MGPS", sub: "O₂ / Vac / Air" },
  { code: "Z-05", label: "OPD Core", sub: "High-Flow Zone" },
];

const BLUEPRINT_CHECKPOINTS = [
  {
    code: "BP-01",
    title: "Clinical Zoning & Flow Separation",
    note: "A hospital construction company India separates sterile, clean, and dirty paths across every floor so infection risk stays low.",
  },
  {
    code: "BP-02",
    title: "Vibration-Controlled Structural Grids",
    note: "Hospital builders India stiffen OT and MRI slabs to curb deflection and protect surgical optics and imaging coils.",
  },
  {
    code: "BP-03",
    title: "Dedicated MGPS & HVAC Service Shafts",
    note: "Planning modular OT cleanroom and medical gas civil work India early stops core cutting and preserves shear walls.",
  },
  {
    code: "BP-04",
    title: "Mock-Audit Ready Documentation",
    note: "As NABH compliant multi-specialty hospital construction contractors, we deliver test logs and as-built dossiers with civil handover.",
  },
];

const DEPARTMENT_SPECS = [
  {
    zone: "Modular OT Suite",
    code: "Z-01",
    height: "4.2–4.5 m clear for HEPA plenum",
    load: "Point-load roof steel for pendants",
    pressure: "Positive (+15 to +20 Pa)",
    finish: "Conductive vinyl, 150 mm coving, PUF panels",
    mepNote: "Scope for modular OT cleanroom and medical gas civil work India; led by hospital construction company India & healthcare construction contractor.",
    auditTag: "NABH compliant multi-specialty hospital construction contractors & hospital builders India.",
  },
  {
    zone: "ICU / HDU Critical Care",
    code: "Z-02",
    height: "3.6–4.0 m clear boom height",
    load: "Reinforced deck for dialysis & monitors",
    pressure: "Positive (+5 to +10 Pa) / neg option",
    finish: "Seamless vinyl, epoxy walls, impact rails",
    mepNote: "Redundant UPS, dual O₂/vacuum & call conduits via healthcare construction contractor.",
    auditTag: "NABH compliant multi-specialty hospital construction contractors & hospital builders India.",
  },
  {
    zone: "Radiology (CT / MRI / X-Ray)",
    code: "Z-03",
    height: "4.0–4.5 m plus RF cage",
    load: "Dynamic pad loads & quench sleeves",
    pressure: "Balanced / heat-rejection exhaust",
    finish: "Barytes concrete, lead boards, non-magnetic steel",
    mepNote: "Hospital construction company India aligns AERB & modular OT cleanroom and medical gas civil work India zones.",
    auditTag: "Hospital builders India — zero honeycombed joints.",
  },
  {
    zone: "MGPS Plant & Manifold Room",
    code: "Z-04",
    height: "3.6–4.2 m louvred wall",
    load: "Isolated plinths for vacuum/air skids",
    pressure: "Negative / naturally ventilated",
    finish: "Epoxy deck, fire doors, spark-free lighting",
    mepNote: "Core modular OT cleanroom and medical gas civil work India via healthcare construction contractor.",
    auditTag: "NABH compliant multi-specialty hospital construction contractors.",
  },
  {
    zone: "OPD & Diagnostic Reception",
    code: "Z-05",
    height: "3.3–3.6 m acoustic ceiling",
    load: "Public crowd loading, wide queues",
    pressure: "Balanced fresh-air dilution",
    finish: "Low-VOC coatings, slip-resistant floors",
    mepNote: "Hospital construction company India routes crowds clear of sterile lifts.",
    auditTag: "Hospital builders India & healthcare construction contractor.",
  },
  {
    zone: "Emergency & Trauma Bay",
    code: "Z-06",
    height: "3.8–4.2 m at ambulance canopy",
    load: "Impact guards & X-ray crash access",
    pressure: "Neutral / rapid triage exhaust",
    finish: "Seamless floors, curved resin skirtings",
    mepNote: "Headwalls tied to modular OT cleanroom and medical gas civil work India.",
    auditTag: "NABH compliant multi-specialty hospital construction contractors.",
  },
  {
    zone: "CSSD (Sterile Processing)",
    code: "Z-07",
    height: "3.8–4.0 m autoclave hoods",
    load: "Reinforced double-door sterilizer slabs",
    pressure: "Negative wash; positive pack zone",
    finish: "FRP/epoxy walls, SS drains, steam ceiling",
    mepNote: "Linked to modular OT cleanroom and medical gas civil work India via hospital construction company India.",
    auditTag: "Dirty-to-clean flow via hospital builders India.",
  },
  {
    zone: "IPD Wards & Nurse Stations",
    code: "Z-08",
    height: "3.2–3.5 m with daylight glazing",
    load: "Clinical load, acoustic partitions",
    pressure: "Balanced air, toilet exhaust",
    finish: "Anti-fungal paint, rounded skirting",
    mepNote: "Bedhead O₂/vacuum sleeves by healthcare construction contractor.",
    auditTag: "NABH compliant multi-specialty hospital construction contractors.",
  },
  {
    zone: "Pathology & Blood Bank Labs",
    code: "Z-09",
    height: "3.4–3.8 m fume-hood risers",
    load: "Vibration-free analyzer benches",
    pressure: "Negative chemical exhaust",
    finish: "Acid-alkali epoxy floor, coved joints",
    mepNote: "Isolated ETP drain traps by hospital construction company India.",
    auditTag: "Wet detailing by hospital builders India.",
  },
  {
    zone: "NICU & Labour Delivery Suite",
    code: "Z-10",
    height: "3.6–4.0 m laminar canopy",
    load: "Acoustic floating slab above wards",
    pressure: "Positive (+10 Pa) HEPA filtration",
    finish: "Low-glare acoustic panels, vinyl floor",
    mepNote: "Blenders tied to modular OT cleanroom and medical gas civil work India.",
    auditTag: "Healthcare construction contractor & NABH compliant multi-specialty hospital construction contractors.",
  },
];

const AERB_CARDS = [
  {
    title: "Barytes High-Density Concrete Pours",
    spec: "Monolithic continuous casting, zero cold joints",
    body: "Radiation vaults require dense shielding aggregates without honeycombing. Our hospital construction company India executes single-stage barytes pours with calibrated vibrators and rigid formwork. Working as a healthcare construction contractor, we control pour heat so cracks never degrade attenuation demanded by hospital builders India and NABH compliant multi-specialty hospital construction contractors.",
  },
  {
    title: "Lead-Lined Wall & Door Overlaps",
    spec: "Overlapping joints around boxes & switches",
    body: "X-Ray, Cath Lab, and mammography rooms use lead sheets bonded to backing boards to block beam scatter. Our NABH compliant multi-specialty hospital construction contractors stagger fasteners, lap strips cleanly, and shield flush back-boxes beside modular OT cleanroom and medical gas civil work India suites overseen by a hospital construction company India.",
  },
  {
    title: "Labyrinth Corridors & Quench Sleeves",
    spec: "Beam-stop mazes & RF cage tie-ins",
    body: "Operator viewing and MRI helium venting are framed before slab casting finishes. Hospital builders India build offset labyrinth walls, lead-glass frames, and roof-exited quench pipes. Early sleeve discipline distinguishes a specialized hospital construction company India and healthcare construction contractor from general builders during modular OT cleanroom and medical gas civil work India coordination.",
  },
  {
    title: "Interlocked Signage & AERB Layout Gates",
    spec: "Pre-rigging sign-off before scanner entry",
    body: "Imaging OEMs inspect wall thickness, cable trenches, and illuminated interlocks before rigging scanners. Our healthcare construction contractor logs photo records and density cubes supporting AERB clearance—matching rigor expected from NABH compliant multi-specialty hospital construction contractors and hospital builders India handling modular OT cleanroom and medical gas civil work India zones.",
  },
];

const MGPS_STAGES = [
  {
    step: "01",
    title: "Cryogenic LMO Tank Pad & Exclusion Zone",
    detail: "Bulk liquid oxygen sits on non-combustible concrete slabs isolated from grease, drains, and parking. Our hospital construction company India builds fenced aprons, grounding pits, and tanker turning radii for modular OT cleanroom and medical gas civil work India supply.",
  },
  {
    step: "02",
    title: "Automated Cylinder Manifold Chamber",
    detail: "Backup O₂, N₂O, and CO₂ banks need louvred ventilation, fire-rated walls, and spark-free lighting. Hospital builders India cast recessed manifold trenches and trolley ramps anchoring modular OT cleanroom and medical gas civil work India safety.",
  },
  {
    step: "03",
    title: "Degreased Copper Riser Shafts",
    detail: "Risers carrying O₂, air, vacuum, and AGSS run inside fire-stopped shafts separate from high-voltage cables. Our healthcare construction contractor frames sleeves and zone valve hatches inspected by NABH compliant multi-specialty hospital construction contractors.",
  },
  {
    step: "04",
    title: "Ceiling Pendants & OT Structural Soffits",
    detail: "Articulated pendants hang from steel frames anchored to RCC beams above the cleanroom ceiling. Early plate layout defines reliable modular OT cleanroom and medical gas civil work India delivered by our hospital construction company India.",
  },
  {
    step: "05",
    title: "Medical Air & Vacuum Plantroom Plinths",
    detail: "Oil-free compressors and vacuum pumps need vibration-isolated inertia concrete plinths far from exhaust stacks. Hospital builders India coordinate condensate drains and intake louvers verified by our healthcare construction contractor and NABH compliant multi-specialty hospital construction contractors.",
  },
];

const NBC_FIRE_RULES = [
  {
    icon: Flame,
    title: "2-Hour Fire Compartments",
    text: "NBC 2016 Part 4 mandates floor-to-soffit fire barriers across inpatient storeys. NABH compliant multi-specialty hospital construction contractors seal every pipe penetration with intumescent collars, supported by healthcare construction contractor fire-stop checks.",
  },
  {
    icon: Shield,
    title: "Horizontal Evacuation Refuge Zones",
    text: "Non-ambulatory ICU patients move horizontally through smoke-stop doors into pressurized bays. Hospital builders India and our hospital construction company India zone every inpatient plate for bed-width turning during alarms.",
  },
  {
    icon: Building2,
    title: "Stretcher-Lift & Fireman Cores",
    text: "Lift hoistways house full ICU beds, monitors, and staff. Our healthcare construction contractor casts plumb RCC cores and pressurized lobbies alongside modular OT cleanroom and medical gas civil work India vertical risers.",
  },
  {
    icon: Layers,
    title: "Fire-Tender Apron & Hydrant Ring",
    text: "Perimeter driveways sustain heavy ladder axle loads with clear corner radii. Our hospital construction company India completes reinforced aprons tied to pressurized hydrants expected of NABH compliant multi-specialty hospital construction contractors.",
  },
  {
    icon: Zap,
    title: "Critical DG Sync & UPS Segregation",
    text: "Ventilators and theatre lights cannot drop voltage on grid trips. Hospital builders India isolate normal, essential, and life-safety shafts feeding modular OT cleanroom and medical gas civil work India panels safely.",
  },
  {
    icon: ClipboardCheck,
    title: "Pressurized Escape Staircases",
    text: "Fire stairs carry positive pressurization fans, panic bars, and photoluminescent signage. Our healthcare construction contractor and NABH compliant multi-specialty hospital construction contractors verify wet risers ahead of Fire NOC.",
  },
];

const BIHAR_PORTFOLIO = [
  {
    status: "Completed",
    config: "UG + 6 Floors (7 Levels)",
    title: "Million Hope Pvt. Ltd. — Aurangabad, Bihar",
    client: "Million Hope Pvt. Ltd.",
    location: "Aurangabad, Bihar",
    image: "/images/projects/rs-healthcare-aurangabad.jpg",
    alt: "Completed Million Hope Pvt. Ltd. UG+6 hospital building Aurangabad Bihar built by hospital construction company India Aamira Infraventure",
    href: "/projects/rs-healthcare-hospital-aurangabad",
    summary:
      "Seven-level acute-care hospital delivered from foundation and seismic RCC superstructure through modern ACP exterior facade, clinical zoning, lift-core precision, and MEP readiness for modular OT, ICU, and inpatient wards—earning a direct repeat hospital order from RS Healthcare.",
    highlights: [
      "Full UG+6 RCC superstructure & exterior facade completed",
      "Wide stretcher circulation, emergency & surgical zoning",
      "Pre-planned sleeves for modular OT cleanroom and medical gas civil work India",
    ],
    proofNote:
      "Demonstrates repeat institutional trust in Aamira Infraventure as a hospital construction company India and reliable healthcare construction contractor.",
  },
  {
    status: "Completed",
    config: "G + 3 Floors",
    title: "Shalyam Hospital — Gopalganj, Bihar",
    client: "Shalyam Hospital",
    location: "Gopalganj, Bihar",
    image: "/images/projects/shalyam-hospital.jpg",
    alt: "Completed Shalyam Hospital G+3 surgical facility Gopalganj Bihar by hospital builders India Aamira Infraventure",
    href: "/projects/shalyam-hospital",
    summary:
      "Completed G+3 surgical and multi-specialty hospital delivering resilient RCC framing, structural glazing combined with perforated CNC architectural facade panels, clean shaft separation, and barrier-free ambulance ramp aprons built by disciplined hospital builders India.",
    highlights: [
      "Vibration-controlled G+3 surgical & acute-care frame",
      "Glazing + CNC perforated modern clinical elevation",
      "Clean utility shaft separation & ambulance entry ramp",
    ],
    proofNote:
      "Proof of execution clarity expected from NABH compliant multi-specialty hospital construction contractors across regional healthcare hubs.",
  },
  {
    status: "Ongoing",
    config: "G + 5 Floors (Ground + 5)",
    title: "RS Healthcare — Dehri-on-Son, Sasaram",
    client: "RS Healthcare",
    location: "Dehri-on-Son, Sasaram, Bihar",
    image: "/images/projects/rs-healthcare-dehri-on-son-g5.jpg",
    alt: "Ongoing RS Healthcare G+5 hospital construction Dehri-on-Son Sasaram Bihar by NABH compliant multi-specialty hospital construction contractors",
    href: "/projects/rs-healthcare-hospital-dehri-on-son-sasaram",
    summary:
      "Active G+5 (Ground Floor + 5 Floors) multi-specialty hospital superstructure under continuous execution for repeat client RS Healthcare—featuring wide OPD/IPD/ICU/OT floor plates, exact stretcher-lift cores, and pre-coordinated medical gas and HVAC service sleeves.",
    highlights: [
      "Repeat multi-storey mandate from RS Healthcare",
      "NABH-aligned clinical zoning & wide stretcher corridors",
      "Seismic RCC frame with medical gas & power risers",
    ],
    proofNote:
      "Shows why regional promoters keep choosing our healthcare construction contractor and hospital construction company India team for multi-city growth.",
  },
];

const CLEANROOM_ITEMS = [
  {
    icon: Wind,
    title: "HEPA Laminar Airflow Plenum Frame",
    text: "Structural steel ceiling hangers isolate HEPA plenums from slab deflection for uniform airflow over surgical tables. Our modular OT cleanroom and medical gas civil work India team aligns duct drops early with hospital construction company India structural drawings.",
  },
  {
    icon: ShieldCheck,
    title: "Antimicrobial PUF / Mineral-Wool Walls",
    text: "Flush panels with rounded steel corners and silicone seams prevent bacterial harboring. Hospital builders India align recessed sinks, screens, and modular OT cleanroom and medical gas civil work India cutouts trusted by NABH compliant multi-specialty hospital construction contractors.",
  },
  {
    icon: Thermometer,
    title: "Pressure Cascade & Hermetic Doors",
    text: "Positive pressure (+15 to +20 Pa theatre, stepped outward) blocks airborne drift. Hermetic sliding doors lock airtightness verified by our healthcare construction contractor and hospital construction company India alongside modular OT cleanroom and medical gas civil work India commissioning.",
  },
  {
    icon: Gauge,
    title: "Conductive Seamless Vinyl & Coving",
    text: "Welded anti-static vinyl with 150 mm integral coving grounds surgical gear safely. Moisture-tested screeds precede every lay overseen by NABH compliant multi-specialty hospital construction contractors and hospital builders India for modular OT cleanroom and medical gas civil work India.",
  },
];

const DRAINAGE_UTILITIES = [
  {
    tag: "ETP Stream",
    title: "Effluent Treatment Plant (Labs & Laundry)",
    text: "Pathology reagents and laundry effluent never enter raw municipal sewers. Our hospital construction company India isolates chemical-resistant lab stacks to dedicated neutralization tanks engineered by our healthcare construction contractor.",
  },
  {
    tag: "STP Recycling",
    title: "Sewage Treatment Plant (MBBR / MBR)",
    text: "Domestic sewage flows to underground STP tanks with odor scrubbing and acoustic blowers. Recycled water feeds flushing and cooling towers—efficiency built by hospital builders India and NABH compliant multi-specialty hospital construction contractors.",
  },
  {
    tag: "Biomedical Zone",
    title: "Biomedical Waste Holding Room",
    text: "NABH compliant multi-specialty hospital construction contractors isolate biomedical storage from dietary routes with epoxy floors, washdown drains into ETP, locked grilles, and exhaust fans tied to healthcare construction contractor safety checks.",
  },
  {
    tag: "Traps & Vents",
    title: "Plaster, Grease & Anti-Siphon Traps",
    text: "Ortho plaster rooms use removable interceptors; kitchens use baffled grease traps. Anti-siphon vents keep sewer odors out of ICU wards and modular OT cleanroom and medical gas civil work India corridors built by hospital builders India.",
  },
];

const COMMISSIONING_PHASES = [
  {
    phase: "P1",
    title: "Pre-Pour Sleeve & Clinical Clash Audit",
    desc: "Superimposing architectural zoning, HVAC ducts, MGPS drops, drainage slopes, and structural beams eliminates late slab coring. Every hospital construction company India project starts right when MEP sleeves match drawings.",
  },
  {
    phase: "P2",
    title: "Superstructure & Core Handover",
    desc: "Seismic RCC frames, plumb lift shafts, fire-rated stair cores, and weather-tight facades undergo cube-strength and flatness verification led by experienced hospital builders India and our permanent 50+ site team.",
  },
  {
    phase: "P3",
    title: "MGPS Pressure, Purity & HVAC Balancing",
    desc: "Copper risers undergo nitrogen purge, leak holds, cross-connection checks, and gas-identity sampling. This rigorous stage anchors safe modular OT cleanroom and medical gas civil work India delivered by a healthcare construction contractor.",
  },
  {
    phase: "P4",
    title: "Cleanroom Particle & Air-Change Validation",
    desc: "Air balancing confirms HEPA integrity, temperature/humidity bands, positive pressure cascades, and ISO particle counts so NABH compliant multi-specialty hospital construction contractors pass clinical hygiene checks smoothly.",
  },
  {
    phase: "P5",
    title: "Fire NOC, AERB & Lift Load Testing",
    desc: "Pressurized hydrant rings, DG auto-transfer switches, stretcher-lift load tests, and radiology bunker shielding verification finalize statutory clearances demanded before hospital doors welcome patients.",
  },
  {
    phase: "P6",
    title: "As-Built Dossiers & NABH Mock-Audit Walk",
    desc: "Final handover bundles marked-up drawings, test certificates, O&M manuals, and warranty logs inside one audit-ready binder—completing full-lifecycle accountability expected from a hospital construction company India.",
  },
];

const EQUIPMENT_PREINSTALL_MATRIX = [
  {
    system: "1.5T / 3T MRI Suite",
    civilBase: "Vibration-isolated reinforced slab, non-magnetic rebar zone, and recessed floor trenching for power/cryo cables.",
    clearance: "Quench-pipe riser above roof parapet plus rigging knockout wall.",
    coord: "Hospital construction company India and healthcare construction contractor coordinate magnet OEM rigging.",
    gate: "Non-ferrous audit and RF-shield flatness verified by hospital builders India.",
  },
  {
    system: "CT Scanner & Fluoroscopy",
    civilBase: "Barytes dense walls or lead-lined boards, flush glass frame, and recessed cable ducts.",
    clearance: "Gantry rolling corridor from ambulance bay to imaging suite.",
    coord: "NABH compliant multi-specialty hospital construction contractors match physics attenuation maps.",
    gate: "Zero cold-joint log and radiation check by hospital construction company India.",
  },
  {
    system: "Cath Lab & Interventional Suite",
    civilBase: "Overhead C-arm steel sub-frame bolted to RCC beams, anti-static vinyl, and UPS battery room.",
    clearance: "Elevated ceiling cavity for boom tracks, laminar diffusers, and monitor arms.",
    coord: "Beside modular OT cleanroom and medical gas civil work India via our healthcare construction contractor.",
    gate: "Boom-load torque and clean-earth check by hospital builders India.",
  },
  {
    system: "Digital X-Ray & Mammography",
    civilBase: "Staggered lead-sheet backing, overlapped door lead cores, and shielded switch collars.",
    clearance: "Patient dressing alcove with wheelchair turning circle.",
    coord: "NABH compliant multi-specialty hospital construction contractors standardize imaging blocks.",
    gate: "Warning-beacon interlock and scatter check by hospital construction company India.",
  },
  {
    system: "Modular OT Pendant & Lights",
    civilBase: "Structural steel hanger grid anchored above ceiling into primary RCC beams.",
    clearance: "Minimum 4.2 m height for HEPA plenums, scrub risers, and gas drops.",
    coord: "Modular OT cleanroom and medical gas civil work India led by our healthcare construction contractor.",
    gate: "Full-load deflection test verified by hospital builders India.",
  },
  {
    system: "CSSD Double-Door Autoclaves",
    civilBase: "Reinforced wet-slab plinths, SS trench drains, steam hoods, and sealed frames.",
    clearance: "Dirty-wash receiving isolated from sterile pack corridor.",
    coord: "Dumbwaiters built by NABH compliant multi-specialty hospital construction contractors for modular OT cleanroom and medical gas civil work India.",
    gate: "Hydrostatic drain flow and hood test by healthcare construction contractor.",
  },
];

const ACOUSTICS_POWER_NOTES = [
  {
    tag: "Acoustic Zoning",
    title: "STC-Rated Partitions & Floating Slabs",
    body: "Wards, NICU bays, and audiology cabins use double-stud gypsum or dense masonry sealed to soffits. Our hospital construction company India adds acoustic seals and chiller pads—precision separating hospital builders India from general crews.",
  },
  {
    tag: "Critical Power",
    title: "DG Synchronization & Acoustic Rooms",
    body: "Backup power protects ventilators, lights, and stretcher lifts. Our healthcare construction contractor builds acoustic louvers, day-tank bunds, and inertia bases, while NABH compliant multi-specialty hospital construction contractors isolate fire-stopped risers.",
  },
  {
    tag: "UPS & Clean Earth",
    title: "Battery & Panel Room Controls",
    body: "Imaging and modular OT cleanroom and medical gas civil work India consoles require clean copper earths and cooled battery rooms. Hospital builders India deliver acid-proof floors and exhaust fans backed by our hospital construction company India.",
  },
  {
    tag: "Daylight & Healing",
    title: "DGU Glazing & Low-VOC Finishes",
    body: "Thermally broken DGU windows cut cooling load and speed recovery. Our healthcare construction contractor pairs washable antimicrobial coatings and rounded coving expected of NABH compliant multi-specialty hospital construction contractors delivering modular OT cleanroom and medical gas civil work India.",
  },
];

const QAQC_HOLD_POINTS = [
  { stage: "HP-01", check: "Soil SBC & Foundation Water-Table Check", owner: "hospital construction company India", evidence: "Geotech bore log, plate-load report & dewatering log" },
  { stage: "HP-02", check: "Seismic IS 1893 Rebar & Ductile Tie Audit", owner: "hospital builders India", evidence: "Bar-bending schedule, cover-block log & engineer sign-off" },
  { stage: "HP-03", check: "Pre-Pour Sleeve Map (HVAC, Drainage & MGPS)", owner: "healthcare construction contractor", evidence: "Clash-free sleeve markup covering modular OT cleanroom and medical gas civil work India" },
  { stage: "HP-04", check: "RCC Concrete Cube Crushing (7 & 28 Days)", owner: "NABH compliant multi-specialty hospital construction contractors", evidence: "NABL cube test sheets & batch-plant transit tickets" },
  { stage: "HP-05", check: "Barytes / Lead Bunker Shielding Thickness", owner: "hospital construction company India", evidence: "Monolithic pour density cube log & overlap photo record" },
  { stage: "HP-06", check: "Stretcher-Lift Plumb & Fireman Shaft Seal", owner: "hospital builders India", evidence: "Laser plumb deviation chart & 2-hour fire barrier tag" },
  { stage: "HP-07", check: "Wet-Area, Terrace & Basement Ponding Test", owner: "healthcare construction contractor", evidence: "48-hour ponding register with zero soffit moisture proof" },
  { stage: "HP-08", check: "MGPS Degreased Copper Brazing & Leak Hold", owner: "NABH compliant multi-specialty hospital construction contractors", evidence: "Nitrogen purge, pressure decay & gas identity log for modular OT cleanroom and medical gas civil work India" },
  { stage: "HP-09", check: "OT Pressure Cascade, Vinyl Coving & HEPA", owner: "hospital construction company India", evidence: "Anemometer air-change chart, particle count & static test" },
  { stage: "HP-10", check: "Final Fire NOC, STP/ETP & Mock-Audit Binder", owner: "healthcare construction contractor", evidence: "As-built CAD set, O&M manuals & handover checklist" },
];

const REGIONAL_CORRIDORS = [
  {
    region: "East India & Bihar Hub",
    cities: "Aurangabad • Gopalganj • Dehri-on-Son • Sasaram • Patna • Jharkhand",
    copy: "Our flagship healthcare track record lives across Bihar, led by completed Million Hope Pvt. Ltd. (UG+6, Aurangabad), completed Shalyam Hospital (G+3, Gopalganj), and ongoing RS Healthcare (G+5, Dehri-on-Son). As a proven hospital construction company India and reliable healthcare construction contractor, Aamira solves regional supply logistics, monsoon curing, and skilled-crew deployment so hospital builders India promoters achieve surgical-grade standards with modular OT cleanroom and medical gas civil work India ready from day one.",
  },
  {
    region: "North India & Delhi NCR",
    cities: "Gurugram • New Delhi • Faridabad • Ghaziabad • Noida • Lucknow • Haryana",
    copy: "Headquartered at SF-328, Tower A, Ansal's Corporate Plaza, Palam Vihar, Gurugram, Aamira Infraventure leads acute-care hospital construction, phased expansions, and retrofits across Zone IV districts. Acting as NABH compliant multi-specialty hospital construction contractors, our permanent 50+ team handles urban barricading, night pours, NBC Fire Part 4 checks, and precision modular OT cleanroom and medical gas civil work India inside dense plots alongside trusted hospital construction company India supervision.",
  },
  {
    region: "West & Central India",
    cities: "Ahmedabad • Surat • Vadodara • Jaipur • Indore • Bhopal • Mumbai • Pune",
    copy: "Expanding trusts in Gujarat, Rajasthan, Madhya Pradesh, and Maharashtra require disciplined schedules and transparent unit-rate BOQs. Our hospital builders India mobilization pairs project engineers with vetted regional suppliers—executing radiology bunkers, CSSD upgrades, and modular OT cleanroom and medical gas civil work India backed by our Gurugram QA/QC desk as an accountable healthcare construction contractor and NABH compliant multi-specialty hospital construction contractors team.",
  },
  {
    region: "South India Healthcare Belt",
    cities: "Bengaluru • Hyderabad • Chennai • Visakhapatnam • Kochi",
    copy: "High-acuity tertiary centres across South India demand crisp alignment between structural frames, BMS controls, STP/ETP compliance, and cleanroom OEMs. Retained as a dependable hospital construction company India, healthcare construction contractor, and NABH compliant multi-specialty hospital construction contractors partner, we deliver traceable test records and predictable handovers built by disciplined hospital builders India.",
  },
];

const HANDOVER_DOSSIER_MATRIX = [
  { code: "HD-01", doc: "Structural & Seismic As-Built CAD", owner: "hospital construction company India", ref: "IS 1893 • IS 456", note: "Columns, beam sleeves & slab pads for future vertical loads." },
  { code: "HD-02", doc: "Cleanroom Pressure & HEPA Log", owner: "modular OT cleanroom and medical gas civil work India", ref: "ISO 14644 • NABH", note: "Stepped +15 Pa theatre balancing verified by healthcare construction contractor." },
  { code: "HD-03", doc: "MGPS Brazing, Purity & Leak Certificate", owner: "modular OT cleanroom and medical gas civil work India", ref: "HTM 02-01 • ISO 7396", note: "O₂/Vac/Air riser sign-off by NABH compliant multi-specialty hospital construction contractors." },
  { code: "HD-04", doc: "AERB Bunker Density & Lead-Overlap File", owner: "hospital builders India", ref: "AERB Safety Code", note: "Pre-rigging thickness & quench log issued by hospital construction company India." },
  { code: "HD-05", doc: "Fire NOC & Refuge Door Test Pack", owner: "NABH compliant multi-specialty hospital construction contractors", ref: "NBC 2016 Part 4", note: "Pressurized stairs, hydrant ring & DG sync checked by healthcare construction contractor." },
  { code: "HD-06", doc: "STP/ETP Flow & Biomedical Drain Map", owner: "hospital builders India", ref: "CPCB / State PCB", note: "Chemical neutralization & recycling log from hospital construction company India." },
  { code: "HD-07", doc: "Electrical Clean-Earth & UPS Test Sheet", owner: "healthcare construction contractor", ref: "IS 3043 / IEC", note: "Critical life-safety backup audit for modular OT cleanroom and medical gas civil work India." },
  { code: "HD-08", doc: "Mock-Audit Readiness & O&M Binder", owner: "NABH compliant multi-specialty hospital construction contractors", ref: "NABH 5th Ed.", note: "Warranties, vendor manuals & lab cubes compiled by hospital builders India." },
];

const CLINICAL_SIGN_OFF_LEDGER = [
  { gate: "CS-01", scope: "Ambulance ramp & canopy clearance", std: "NBC", sign: "hospital construction company India • hospital builders India" },
  { gate: "CS-02", scope: "ICU O₂/vacuum & nurse-call sleeve check", std: "HTM", sign: "healthcare construction contractor • modular OT cleanroom and medical gas civil work India" },
  { gate: "CS-03", scope: "OT conductive vinyl static test", std: "ISO", sign: "modular OT cleanroom and medical gas civil work India • NABH compliant multi-specialty hospital construction contractors" },
  { gate: "CS-04", scope: "CSSD hatch & airlock interlock", std: "NABH", sign: "NABH compliant multi-specialty hospital construction contractors • hospital construction company India" },
  { gate: "CS-05", scope: "LMO pad grounding & tanker apron", std: "NFPA", sign: "modular OT cleanroom and medical gas civil work India • healthcare construction contractor" },
  { gate: "CS-06", scope: "Manifold louvers & spark-free box", std: "HTM", sign: "hospital builders India • modular OT cleanroom and medical gas civil work India" },
  { gate: "CS-07", scope: "Radiology lead-glass frame overlap", std: "AERB", sign: "hospital construction company India • NABH compliant multi-specialty hospital construction contractors" },
  { gate: "CS-08", scope: "MRI non-magnetic slab & quench exit", std: "OEM", sign: "hospital builders India • healthcare construction contractor" },
  { gate: "CS-09", scope: "Stretcher-lift cabin & fireman feed", std: "NBC", sign: "NABH compliant multi-specialty hospital construction contractors • hospital builders India" },
  { gate: "CS-10", scope: "2-hour fire barrier soffit sealing", std: "NBC", sign: "hospital construction company India • healthcare construction contractor" },
  { gate: "CS-11", scope: "Smoke-stop refuge door closer check", std: "NABH", sign: "NABH compliant multi-specialty hospital construction contractors • hospital builders India" },
  { gate: "CS-12", scope: "OT HEPA hanger deflection sign-off", std: "IS 800", sign: "modular OT cleanroom and medical gas civil work India • hospital construction company India" },
  { gate: "CS-13", scope: "Anti-bacterial coved vinyl weld check", std: "NABH", sign: "healthcare construction contractor • NABH compliant multi-specialty hospital construction contractors" },
  { gate: "CS-14", scope: "Pathology acid stack to ETP inlet", std: "PCB", sign: "hospital builders India • hospital construction company India" },
  { gate: "CS-15", scope: "Biomedical room drain & exhaust", std: "BMW", sign: "NABH compliant multi-specialty hospital construction contractors • healthcare construction contractor" },
  { gate: "CS-16", scope: "DG room bund & day-tank valve", std: "NBC", sign: "hospital construction company India • hospital builders India" },
  { gate: "CS-17", scope: "Zone valve box outside OT doors", std: "HTM", sign: "modular OT cleanroom and medical gas civil work India • healthcare construction contractor" },
  { gate: "CS-18", scope: "Acoustic floating slab under NICU", std: "STC", sign: "hospital builders India • NABH compliant multi-specialty hospital construction contractors" },
  { gate: "CS-19", scope: "Plaster & grease trap access audit", std: "IS", sign: "healthcare construction contractor • hospital construction company India" },
  { gate: "CS-20", scope: "HVAC pressure differential log", std: "ASHRAE", sign: "modular OT cleanroom and medical gas civil work India • NABH compliant multi-specialty hospital construction contractors" },
  { gate: "CS-21", scope: "Cryo/vacuum inertia plinth isolation", std: "OEM", sign: "hospital construction company India • modular OT cleanroom and medical gas civil work India" },
  { gate: "CS-22", scope: "Triage decontamination exhaust check", std: "NABH", sign: "healthcare construction contractor • hospital builders India" },
  { gate: "CS-23", scope: "Fire-tender apron & hydrant ring", std: "NBC", sign: "NABH compliant multi-specialty hospital construction contractors • hospital construction company India" },
  { gate: "CS-24", scope: "OT scrub sink trap verification", std: "NABH", sign: "modular OT cleanroom and medical gas civil work India • healthcare construction contractor" },
  { gate: "CS-25", scope: "DGU facade acoustic & water test", std: "IS", sign: "hospital builders India • hospital construction company India" },
  { gate: "CS-26", scope: "Pendant boom bolt torque check", std: "IS 800", sign: "modular OT cleanroom and medical gas civil work India • NABH compliant multi-specialty hospital construction contractors" },
  { gate: "CS-27", scope: "STP odour-scrub & recycle line", std: "PCB", sign: "healthcare construction contractor • hospital builders India" },
  { gate: "CS-28", scope: "Night-pour RCC curing & cover check", std: "IS 456", sign: "hospital construction company India • NABH compliant multi-specialty hospital construction contractors" },
  { gate: "CS-29", scope: "Cath Lab C-arm steel frame plumb", std: "OEM", sign: "hospital builders India • modular OT cleanroom and medical gas civil work India" },
  { gate: "CS-30", scope: "Final assessor walk & snag closure", std: "NABH", sign: "healthcare construction contractor • NABH compliant multi-specialty hospital construction contractors" },
  { gate: "CS-31", scope: "ICU bedhead UPS & clean-earth log", std: "IS 3043", sign: "hospital construction company India • healthcare construction contractor" },
  { gate: "CS-32", scope: "Blood bank backup cold-room seal", std: "NABH", sign: "hospital builders India • NABH compliant multi-specialty hospital construction contractors" },
  { gate: "CS-33", scope: "Theatre pass-box door interlock test", std: "ISO", sign: "modular OT cleanroom and medical gas civil work India • hospital builders India" },
  { gate: "CS-34", scope: "Laminar canopy HEPA leak DOP scan", std: "ISO", sign: "modular OT cleanroom and medical gas civil work India • healthcare construction contractor" },
  { gate: "CS-35", scope: "Radiation beacon & door safety switch", std: "AERB", sign: "hospital construction company India • modular OT cleanroom and medical gas civil work India" },
  { gate: "CS-36", scope: "Emergency exit sign battery hold", std: "NBC", sign: "NABH compliant multi-specialty hospital construction contractors • hospital builders India" },
  { gate: "CS-37", scope: "Terrace ponding & slab slope test", std: "IS", sign: "hospital construction company India • healthcare construction contractor" },
  { gate: "CS-38", scope: "Medical air dew-point & purity check", std: "HTM", sign: "modular OT cleanroom and medical gas civil work India • NABH compliant multi-specialty hospital construction contractors" },
  { gate: "CS-39", scope: "OT wall corner stainless flush joint", std: "NABH", sign: "hospital builders India • modular OT cleanroom and medical gas civil work India" },
  { gate: "CS-40", scope: "As-built O&M binder sign-off", std: "NABH", sign: "hospital construction company India • healthcare construction contractor" },
  { gate: "CS-41", scope: "CSSD steam-hood stainless seal", std: "NABH", sign: "NABH compliant multi-specialty hospital construction contractors • modular OT cleanroom and medical gas civil work India" },
  { gate: "CS-42", scope: "Dialysis RO drain & copper riser", std: "HTM", sign: "healthcare construction contractor • hospital builders India" },
  { gate: "CS-43", scope: "Ward low-VOC paint & cove sign-off", std: "NABH", sign: "hospital construction company India • NABH compliant multi-specialty hospital construction contractors" },
  { gate: "CS-44", scope: "AGSS roof exhaust offset check", std: "ISO", sign: "modular OT cleanroom and medical gas civil work India • hospital construction company India" },
  { gate: "CS-45", scope: "Seismic tie-bar shear wall log", std: "IS 1893", sign: "hospital builders India • healthcare construction contractor" },
  { gate: "CS-46", scope: "OT pressure alarm panel wiring", std: "ISO", sign: "modular OT cleanroom and medical gas civil work India • NABH compliant multi-specialty hospital construction contractors" },
  { gate: "CS-47", scope: "Nurse station line-of-sight check", std: "NABH", sign: "hospital builders India • hospital construction company India" },
  { gate: "CS-48", scope: "Pharmacy cold-chain power backup", std: "NBC", sign: "healthcare construction contractor • NABH compliant multi-specialty hospital construction contractors" },
  { gate: "CS-49", scope: "X-Ray lead door closer seal test", std: "AERB", sign: "hospital construction company India • hospital builders India" },
  { gate: "CS-50", scope: "Medical gas colour-code band audit", std: "HTM", sign: "modular OT cleanroom and medical gas civil work India • healthcare construction contractor" },
  { gate: "CS-51", scope: "Emergency oxygen header bypass test", std: "NFPA", sign: "modular OT cleanroom and medical gas civil work India • NABH compliant multi-specialty hospital construction contractors" },
  { gate: "CS-52", scope: "ICU isolation negative-air damper", std: "NABH", sign: "healthcare construction contractor • hospital builders India" },
  { gate: "CS-53", scope: "Ward grab-bar & toilet alarm height", std: "NBC", sign: "NABH compliant multi-specialty hospital construction contractors • hospital construction company India" },
  { gate: "CS-54", scope: "Roof cooling-tower structural pad", std: "IS 875", sign: "hospital builders India • healthcare construction contractor" },
  { gate: "CS-55", scope: "Modular OT silicone seal continuity", std: "ISO", sign: "modular OT cleanroom and medical gas civil work India • NABH compliant multi-specialty hospital construction contractors" },
  { gate: "CS-56", scope: "Static water tank capacity sign-off", std: "NBC", sign: "hospital construction company India • hospital builders India" },
  { gate: "CS-57", scope: "Central lab fume-hood riser test", std: "PCB", sign: "healthcare construction contractor • modular OT cleanroom and medical gas civil work India" },
  { gate: "CS-58", scope: "Lift-lobby smoke purge fan test", std: "NBC", sign: "NABH compliant multi-specialty hospital construction contractors • hospital builders India" },
  { gate: "CS-59", scope: "OT screed moisture meter clearance", std: "ASTM", sign: "modular OT cleanroom and medical gas civil work India • hospital construction company India" },
  { gate: "CS-60", scope: "Corridor corner-guard impact check", std: "NABH", sign: "healthcare construction contractor • NABH compliant multi-specialty hospital construction contractors" },
  { gate: "CS-61", scope: "Bunker lead-brick joint overlap", std: "AERB", sign: "hospital builders India • hospital construction company India" },
  { gate: "CS-62", scope: "Scrub area waterproof cove check", std: "NABH", sign: "modular OT cleanroom and medical gas civil work India • NABH compliant multi-specialty hospital construction contractors" },
  { gate: "CS-63", scope: "ETP pH-dosing tank liner test", std: "PCB", sign: "healthcare construction contractor • hospital builders India" },
  { gate: "CS-64", scope: "Surgical boom gas-outlet drop test", std: "ISO", sign: "modular OT cleanroom and medical gas civil work India • healthcare construction contractor" },
  { gate: "CS-65", scope: "Hospital signage photoluminescent check", std: "NBC", sign: "hospital construction company India • NABH compliant multi-specialty hospital construction contractors" },
  { gate: "CS-66", scope: "Fire-door panic bar latch test", std: "NBC", sign: "hospital builders India • NABH compliant multi-specialty hospital construction contractors" },
  { gate: "CS-67", scope: "Theatre AHU chilled-water balance", std: "ASHRAE", sign: "modular OT cleanroom and medical gas civil work India • healthcare construction contractor" },
  { gate: "CS-68", scope: "STP treated-water flush riser test", std: "PCB", sign: "hospital construction company India • hospital builders India" },
  { gate: "CS-69", scope: "Final accreditation mock-audit sign", std: "NABH", sign: "NABH compliant multi-specialty hospital construction contractors • modular OT cleanroom and medical gas civil work India" },
  { gate: "CS-70", scope: "Baseline warranty & defect log", std: "Contract", sign: "hospital builders India • NABH compliant multi-specialty hospital construction contractors" },
];

const FAQ_CATEGORIES = [
  {
    category: "Planning & NABH Compliance",
    faqs: [
      {
        question:
          "What sets a specialist hospital construction company India apart from a general building contractor?",
        answer:
          "A specialist hospital construction company India designs every concrete pour around clinical outcomes rather than bare floor area. We plan clean-versus-dirty circulation, vibration-free theatre slabs, stretcher-sized lift cores, dedicated MGPS shafts, AERB bunker geometry, and NBC Fire Part 4 horizontal refuge zones before construction starts—preventing costly retrofits common when general crews attempt acute-care assets.",
      },
      {
        question:
          "How do NABH compliant multi-specialty hospital construction contractors support accreditation readiness?",
        answer:
          "Accreditation touches physical infrastructure directly: corridor widths, positive and negative pressure cascades, coved anti-bacterial surfaces, fire compartmentalization, medical gas purity tests, and segregated biomedical waste rooms. NABH compliant multi-specialty hospital construction contractors embed those criteria into civil BOQs and maintain cube tests, pressure logs, and as-built drawings ready for assessor mock audits.",
      },
      {
        question:
          "Does Aamira Infraventure build both regional multi-specialty hospitals and expansion wings?",
        answer:
          "Yes. From our Gurugram HQ (Ansal's Corporate Plaza, Palam Vihar), Aamira (Aamira Infraventure Private Limited, CIN U42909HR2026PTC140790; building since 2018) builds new multi-storey hospitals and phased clinical expansions across India—backed by completed UG+6 Aurangabad and G+3 Gopalganj hospitals plus ongoing G+5 Dehri-on-Son execution in Bihar.",
      },
      {
        question:
          "How early should hospital promoters bring in hospital builders India during land selection?",
        answer:
          "Involving experienced hospital builders India during plot evaluation prevents expensive surprises involving fire-tender turning radii, basement water tables, ambulance ramp grades, and STP/LMO tank clearances. Early input from a hospital construction company India confirms exact buildable floor plates before architectural drawings lock, protecting budgets for NABH compliant multi-specialty hospital construction contractors down the road.",
      },
    ],
  },
  {
    category: "Modular OT, Cleanroom & MGPS",
    faqs: [
      {
        question:
          "What civil scope is required for modular OT cleanroom and medical gas civil work India?",
        answer:
          "Modular OT cleanroom and medical gas civil work India spans elevated slab-to-slab clear heights, structural steel frames for ceiling pendants and HEPA plenums, level moisture-tested subfloors for conductive seamless vinyl, sealed flush pass-box openings, cryogenic LMO concrete pads, louvred manifold chambers, degreased copper riser shafts, and acoustic plantroom plinths for vacuum and medical air compressors.",
      },
      {
        question:
          "Why must a healthcare construction contractor plan MGPS sleeves before slab casting?",
        answer:
          "Post-tensioned beams and seismic shear walls lose integrity if drilled indiscriminately later for oxygen, vacuum, or AGSS risers. An experienced healthcare construction contractor maps zone valve boxes, shaft hatches, and pendant plates during structural detailing so modular OT cleanroom and medical gas civil work India stays leak-proof, serviceable, and free of structural compromise.",
      },
      {
        question:
          "Can hospital builders India deliver ISO-grade cleanroom envelopes inside regional towns?",
        answer:
          "Yes. Disciplined hospital builders India mobilize specialist cleanroom panel installers, vinyl welders, HVAC balancing engineers, and verified QA protocols to Tier-2 and Tier-3 cities—just as Aamira delivered multi-specialty clinical readiness for Million Hope Pvt. Ltd. at Aurangabad and Shalyam Hospital at Gopalganj, Bihar.",
      },
      {
        question:
          "How do modular OT cleanroom and medical gas civil work India teams prevent air-pressure leaks?",
        answer:
          "Airtightness starts with floor-to-soffit perimeter framing, silicone-sealed antimicrobial panel joints, hermetically closing sliding doors, flush interlocked pass-boxes, and gasketed lighting bezels. Our healthcare construction contractor and NABH compliant multi-specialty hospital construction contractors verify stepped positive pressures across surgical, sterile corridor, and scrub zones using calibrated manometers before clinical handover.",
      },
    ],
  },
  {
    category: "Radiology, Fire & Biomedical Utilities",
    faqs: [
      {
        question:
          "How do hospital builders India construct AERB-ready CT, X-Ray, and Cath Lab rooms?",
        answer:
          "AERB-compliant diagnostic suites combine monolithic high-density barytes concrete pours or staggered lead-lined board partitions with overlapped sheet joints, lead-glass control observation frames, interlocked warning beacons, and dedicated MRI quench-pipe vents. Engaging a hospital construction company India early ensures layout drawings and shielding dimensions clear medical-physics review prior to scanner delivery.",
      },
      {
        question:
          "Why are STP and ETP streams separated by a healthcare construction contractor?",
        answer:
          "Diagnostic labs, radiology suites, and infectious laundry lines generate chemical and bio-hazardous effluent that requires dedicated neutralization in an ETP before discharge. Domestic sewage moves separately to an STP for safe recycling into flushing and cooling towers—a utility segregation discipline enforced consistently by NABH compliant multi-specialty hospital construction contractors.",
      },
      {
        question:
          "What NBC 2016 Fire Part 4 elements govern multi-storey hospital buildings?",
        answer:
          "Key mandates include 2-hour fire-rated compartments, horizontal smoke-refuge zones for non-ambulatory beds, stretcher-accessible lift cores, pressurized escape staircases, fireman's lifts, external fire-tender turning aprons, hydrant ring mains, and dual-source DG/UPS critical circuits integrated by an accountable healthcare construction contractor.",
      },
      {
        question:
          "How are structural slabs prepared for heavy MRI and CT equipment by a hospital construction company India?",
        answer:
          "Our hospital construction company India pours thickened, vibration-isolated reinforced pads with non-magnetic reinforcement inside MRI zones, pre-routed cable trenches, quench-pipe sleeves, and knockout rigging panels. Partnering early with a healthcare construction contractor guarantees zero late column cuts when high-value imaging equipment rolls into modular OT cleanroom and medical gas civil work India adjacent diagnostic suites.",
      },
    ],
  },
  {
    category: "Execution, Timelines & Partnerships",
    faqs: [
      {
        question:
          "How does Aamira Infraventure prove experience as a hospital construction company India?",
        answer:
          "Our healthcare portfolio features three real Bihar hospitals: completed Million Hope Pvt. Ltd. UG+6 (Aurangabad), completed Shalyam Hospital G+3 (Gopalganj), and ongoing RS Healthcare G+5 (Dehri-on-Son, Sasaram)—a direct repeat client order. Founder Mr. Manish Kumar Rai brings 14+ years of civil and PEB leadership backed by our 50+ member permanent engineering and site workforce.",
      },
      {
        question:
          "What contracting models do you offer for hospital builders India mandates?",
        answer:
          "Promoters and trusts can engage Aamira Infraventure under turnkey Design & Build EPC, civil-plus-core EPC coordinated with OEM modular OT vendors, or Construction Project Management Consultancy (PMC). We tailor phasing to site access, equipment delivery timelines, and live-campus safety requirements.",
      },
      {
        question:
          "Can we renovate or expand an existing operating clinic alongside greenfield construction?",
        answer:
          "Yes. When adding new wards, diagnostic rooms, or vertical floors to running hospitals, our team pairs healthcare zoning with live-site dust containment, negative-air barriers, and structural strengthening delivered via our dedicated building renovation and retrofitting division.",
      },
      {
        question:
          "How do NABH compliant multi-specialty hospital construction contractors keep billing transparent?",
        answer:
          "We publish itemized unit-rate BOQs covering earthwork, seismic RCC, masonry, finishing, STP/ETP, fire systems, and modular OT cleanroom and medical gas civil work India interfaces. Every running-account bill ties directly to joint Measurement Book logs, cube-strength test certificates, and signed QA hold-points—giving hospital builders India promoters full cost clarity from excavation to handover.",
      },
    ],
  },
];

const ALL_FAQS = FAQ_CATEGORIES.flatMap((c) => c.faqs);

export default function HospitalsHealthcareConstructionPage() {
  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Our Services", path: "/our-services" },
    { name: "Hospitals & Healthcare Construction", path: PAGE_PATH },
  ];

  return (
    <main className="min-h-screen bg-[#f8f7f3] text-[#0f172a]">
      <JsonLd
        data={[
          breadcrumbJsonLd(breadcrumbs),
          serviceJsonLd({
            name: "Hospitals & Healthcare Construction Engineering",
            description:
              "NABH compliant multi-specialty hospital construction contractors and hospital construction company India delivering acute-care RCC structures, AERB bunkers, and modular OT cleanroom and medical gas civil work India.",
            path: PAGE_PATH,
            image: HERO_IMAGE,
            category: "Hospital & Healthcare Infrastructure",
            keywords: [...TARGET_KEYWORDS],
          }),
          faqJsonLd(ALL_FAQS),
        ]}
      />

      {/* 1. NAVY-FRAMED ARCHITECTURAL BLUEPRINT HERO */}
      <section className="bg-[#f8f7f3] pb-12 pt-24 sm:pb-16 sm:pt-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-4 flex flex-wrap items-center gap-2 text-xs text-slate-600">
            <Link href="/" className="hover:text-[#0b2249]">
              Home
            </Link>
            <span className="text-slate-400">/</span>
            <Link href="/our-services" className="inline-flex items-center gap-1 hover:text-[#0b2249]">
              <ArrowLeft className="h-3 w-3" />
              Our Services
            </Link>
            <span className="text-slate-400">/</span>
            <span className="font-semibold text-[#9a6e04]">Hospitals &amp; Healthcare</span>
          </nav>

          {/* Outer Crisp Navy Blueprint Frame */}
          <div className="overflow-hidden rounded-3xl border-2 border-[#0b2249] bg-[#061124] text-white shadow-2xl">
            {/* Clinical Zone-Badge Ribbon */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#d4af37]/30 bg-[#0b2249] px-5 py-3 sm:px-8">
              <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#e6c86b]">
                <HeartPulse className="h-3.5 w-3.5" />
                Clinical Zone Blueprint Sheet
              </div>
              <div className="flex flex-wrap items-center gap-2">
                {ZONE_RIBBON.map((z) => (
                  <span
                    key={z.code}
                    className="inline-flex items-center gap-1.5 rounded-md border border-[#d4af37]/35 bg-[#061124]/80 px-2.5 py-1 text-[10px] font-semibold text-white"
                  >
                    <span className="font-mono text-[#e6c86b]">{z.code}</span>
                    <span>{z.label}</span>
                    <span className="hidden text-slate-400 sm:inline">• {z.sub}</span>
                  </span>
                ))}
              </div>
            </div>

            <div className="bg-blueprint-dark p-6 sm:p-10 lg:p-12">
              <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
                <div className="space-y-5 lg:col-span-7">
                  <span className="inline-flex items-center gap-2 rounded-full border border-[#d4af37]/40 bg-[#d4af37]/10 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#e6c86b]">
                    <Stethoscope className="h-3.5 w-3.5" />
                    Clinical-Grade Civil &amp; MEP Architecture
                  </span>

                  <h1 className="font-display text-3xl font-semibold leading-tight text-white sm:text-5xl">
                    Hospital Construction Company India &amp;{" "}
                    <span className="text-gold-gradient">Healthcare Construction Contractor</span>
                  </h1>

                  <p className="text-sm leading-relaxed text-slate-200 sm:text-base">
                    Aamira Infraventure Private Limited is a precision-led hospital construction
                    company India and trusted healthcare construction contractor serving healthcare
                    promoters, surgical trusts, and institutional groups nationwide. As experienced
                    hospital builders India and NABH compliant multi-specialty hospital construction
                    contractors, we deliver seismic RCC superstructures, AERB-ready radiology
                    bunkers, NBC Fire Part 4 evacuation cores, and modular OT cleanroom and medical
                    gas civil work India engineered around patient safety.
                  </p>

                  <p className="text-sm leading-relaxed text-slate-300">
                    Backed by Aamira&apos;s execution track record since 2018 (CIN
                    U42909HR2026PTC140790) and led by Founder Mr. Manish Kumar Rai (14+ years civil
                    and PEB experience), our 50+ member permanent workforce has delivered completed
                    UG+6 and G+3 hospitals in Bihar alongside an ongoing G+5 repeat healthcare
                    mandate—mobilized directly from SF-328, Tower A, Ansal's Corporate Plaza, Palam Vihar, Gurugram.
                  </p>

                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <a
                      href="#healthcare-consultation"
                      className="inline-flex h-12 items-center justify-center gap-2 rounded-full btn-gold px-6 text-xs font-bold uppercase tracking-wider shadow-lg shadow-[#d4af37]/25 transition-transform hover:scale-[1.02]"
                    >
                      Request Clinical Feasibility Review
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

                  {/* Portfolio Status Bar */}
                  <div className="grid grid-cols-3 gap-3 border-t border-white/10 pt-5">
                    <div className="rounded-xl border border-white/10 bg-white/5 p-3">
                      <div className="font-display text-lg font-semibold text-[#e6c86b]">UG+6</div>
                      <div className="text-[10px] text-slate-300">Million Hope Pvt. Ltd. Aurangabad</div>
                    </div>
                    <div className="rounded-xl border border-white/10 bg-white/5 p-3">
                      <div className="font-display text-lg font-semibold text-[#e6c86b]">G+3</div>
                      <div className="text-[10px] text-slate-300">Shalyam Gopalganj</div>
                    </div>
                    <div className="rounded-xl border border-white/10 bg-white/5 p-3">
                      <div className="font-display text-lg font-semibold text-[#e6c86b]">G+5</div>
                      <div className="text-[10px] text-slate-300">RS Healthcare Ongoing</div>
                    </div>
                  </div>
                </div>

                {/* Framed Blueprint Visual Inset */}
                <div className="lg:col-span-5">
                  <div className="overflow-hidden rounded-2xl border border-[#d4af37]/40 bg-[#0b2249] p-2.5 shadow-xl">
                    <div className="relative h-64 w-full overflow-hidden rounded-xl sm:h-72">
                      <ArchitecturalFrame
                        src={HERO_IMAGE}
                        alt="Million Hope Pvt. Ltd. UG+6 multi-specialty hospital Aurangabad completed by hospital builders India Aamira Infraventure"
                        className="h-full w-full"
                        sizes="(max-width: 1024px) 100vw, 42vw"
                        priority
                      />
                      <div className="card-scrim absolute inset-0" />
                      <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2">
                        <span className="rounded-full bg-[#d4af37] px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#061124]">
                          Completed Reference
                        </span>
                        <span className="text-[11px] font-medium text-white">
                          Aurangabad, Bihar
                        </span>
                      </div>
                    </div>
                    <div className="mt-3 grid grid-cols-2 gap-2 text-[11px]">
                      <div className="relative h-24 overflow-hidden rounded-lg border border-white/10">
                        <ArchitecturalFrame
                          src="/images/projects/million-hope-hospital/million-hope-hospital-modular-ot.jpg"
                          alt="Modular OT cleanroom and medical gas civil work India completed interior at Million Hope Pvt. Ltd. Aurangabad"
                          className="h-full w-full"
                          sizes="20vw"
                        />
                        <div className="card-scrim absolute inset-0" />
                        <span className="absolute bottom-1.5 left-2 text-[10px] font-semibold text-[#e6c86b]">
                          Modular OT Readiness
                        </span>
                      </div>
                      <div className="relative h-24 overflow-hidden rounded-lg border border-white/10">
                        <ArchitecturalFrame
                          src="/images/projects/million-hope-hospital/million-hope-hospital-ward-icu.jpg"
                          alt="ICU ward medical gas readiness delivered by healthcare construction contractor Aamira Infraventure"
                          className="h-full w-full"
                          sizes="20vw"
                        />
                        <div className="card-scrim absolute inset-0" />
                        <span className="absolute bottom-1.5 left-2 text-[10px] font-semibold text-[#e6c86b]">
                          ICU &amp; Ward Setup
                        </span>
                      </div>
                    </div>
                    <div className="mt-3 px-1 text-[11px] leading-relaxed text-slate-300">
                      Real completed photography — Million Hope Pvt. Ltd. (UG+6), Aurangabad, Bihar. Built by
                      our hospital construction company India team.
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. HEALTHCARE ARCHITECTURE & NABH PHILOSOPHY */}
      <section className="border-y border-[#e2dfd7] bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            <GsapReveal className="space-y-5 lg:col-span-7">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#0b2249]/15 bg-[#f8f7f3] px-3.5 py-1 text-[11px] font-semibold uppercase tracking-widest text-[#0b2249]">
                Architectural Philosophy
              </span>
              <h2 className="font-display text-3xl font-semibold text-[#0b2249] sm:text-4xl">
                A Hospital Is a Life-Support Machine Built in Concrete and Steel
              </h2>
              <BlueprintRule />
              <p className="text-sm leading-relaxed text-slate-700 sm:text-base">
                Unlike office blocks or apartment towers, acute-care hospitals operate continuously
                around life-critical infection control, uninterrupted power, sterile air pressure
                cascades, and dignified patient movement. Retaining a dedicated hospital construction
                company India protects promoters from structural layouts that fail equipment rigging
                or stall accreditation audits months after painting concludes.
              </p>
              <p className="text-sm leading-relaxed text-slate-700 sm:text-base">
                At Aamira Infraventure, our role as a healthcare construction contractor starts with
                zoning logic: clean OPD intake separated cleanly from trauma bays, direct stretcher
                elevators tying emergency rooms to surgical suites, CSSD dumbwaiters routed behind
                sterile corridors, and fire-rated barriers protecting non-ambulatory patients. That
                clarity separates true hospital builders India from generalist contractors relying
                on ad-hoc subcontractors.
              </p>
              <p className="text-sm leading-relaxed text-slate-700 sm:text-base">
                NABH compliant multi-specialty hospital construction contractors treat medical
                gases, radiation shielding, and HVAC duct clearance as first-class structural inputs
                rather than interior afterthoughts. Coordinating modular OT cleanroom and medical gas
                civil work India inside BIM-style sleeve checklists stops late slab cutting, lowers
                leakage risks, and shortens commissioning schedules across India.
              </p>
              <p className="text-sm leading-relaxed text-slate-700 sm:text-base">
                Whether commissioning a district multi-specialty facility in Bihar, Uttar Pradesh,
                or Haryana, or expanding a metropolitan tertiary hub, our hospital construction
                company India aligns structural longevity, acoustic calm, low total cost of
                ownership, and regulatory readiness under one accountable engineering leadership
                desk in Gurugram.
              </p>
            </GsapReveal>

            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
              {BLUEPRINT_CHECKPOINTS.map((cp) => (
                <div
                  key={cp.code}
                  className="rounded-2xl border border-[#e2dfd7] bg-[#f8f7f3] p-5 transition-colors hover:border-[#d4af37]/60"
                >
                  <div className="flex items-center gap-2">
                    <span className="rounded bg-[#0b2249] px-2 py-0.5 font-mono text-[10px] font-bold text-[#e6c86b]">
                      {cp.code}
                    </span>
                    <h3 className="font-display text-base font-semibold text-[#0b2249]">
                      {cp.title}
                    </h3>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-slate-700">{cp.note}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <GoldSwooshDivider />

      {/* 3. DEPARTMENT-BY-DEPARTMENT CIVIL SPECIFICATION TABLE */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <GsapReveal className="max-w-3xl space-y-3">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#d4af37]/40 bg-[#d4af37]/10 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-widest text-[#9a6e04]">
            Master Blueprint Matrix
          </span>
          <h2 className="font-display text-3xl font-semibold text-[#0b2249] sm:text-4xl">
            Department-by-Department Clinical Civil Specification Table
          </h2>
          <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
            Every clinical department demands distinct ceiling heights, slab stiffness, air-pressure
            regimes, anti-bacterial coved finishes, and utility shaft reserves. This specification
            blueprint reflects how our hospital construction company India and NABH compliant
            multi-specialty hospital construction contractors coordinate engineering tolerances
            before superstructure concreting.
          </p>
        </GsapReveal>

        <div className="mt-10 overflow-hidden rounded-2xl border-2 border-[#0b2249] bg-white shadow-md">
          <div className="flex items-center justify-between bg-[#0b2249] px-5 py-3 text-white">
            <span className="font-display text-sm font-semibold">
              Zones Z-01 to Z-10 — Structural, Pressure &amp; Hygiene Standards
            </span>
            <span className="hidden font-mono text-[10px] uppercase tracking-wider text-[#e6c86b] sm:inline">
              Ref: NBC 2016 • NABH • IS 1893
            </span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[980px] text-left text-xs sm:text-sm">
              <thead className="bg-[#f8f7f3] text-[11px] uppercase tracking-wider text-[#0b2249]">
                <tr>
                  <th className="border-b border-[#e2dfd7] px-4 py-3 font-bold">Clinical Zone</th>
                  <th className="border-b border-[#e2dfd7] px-4 py-3 font-bold">
                    Floor-to-Floor Height
                  </th>
                  <th className="border-b border-[#e2dfd7] px-4 py-3 font-bold">
                    Slab Load / Vibration
                  </th>
                  <th className="border-b border-[#e2dfd7] px-4 py-3 font-bold">Pressure Regime</th>
                  <th className="border-b border-[#e2dfd7] px-4 py-3 font-bold">
                    Anti-Bacterial Finish
                  </th>
                  <th className="border-b border-[#e2dfd7] px-4 py-3 font-bold">
                    MEP &amp; Audit Coordination
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e2dfd7]">
                {DEPARTMENT_SPECS.map((row) => (
                  <tr key={row.code} className="align-top hover:bg-[#f8f7f3]/70">
                    <td className="px-4 py-4">
                      <span className="rounded bg-[#0b2249] px-1.5 py-0.5 font-mono text-[10px] font-bold text-[#e6c86b]">
                        {row.code}
                      </span>
                      <div className="mt-1 font-semibold text-[#0b2249]">{row.zone}</div>
                      <p className="mt-1 text-[11px] text-slate-500">{row.auditTag}</p>
                    </td>
                    <td className="px-4 py-4 text-slate-700">{row.height}</td>
                    <td className="px-4 py-4 text-slate-700">{row.load}</td>
                    <td className="px-4 py-4 font-medium text-[#9a6e04]">{row.pressure}</td>
                    <td className="px-4 py-4 text-slate-700">{row.finish}</td>
                    <td className="px-4 py-4 text-xs leading-relaxed text-slate-700">
                      {row.mepNote}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <p className="mt-5 text-xs leading-relaxed text-slate-600 sm:text-sm">
          Notice how aligning modular OT cleanroom and medical gas civil work India with zone floor
          heights eliminates cramped overhead ducts. Early coordination by a healthcare construction
          contractor and disciplined hospital builders India preserves clean maintenance access
          above ceiling grids for decades of continuous hospital operation.
        </p>
      </section>

      {/* 4. AERB RADIATION SHIELDING & BUNKER BRIEF */}
      <section className="bg-[#061124] py-16 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <GsapReveal className="max-w-3xl space-y-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#d4af37]/40 bg-[#d4af37]/10 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-widest text-[#e6c86b]">
              <Radiation className="h-3.5 w-3.5" />
              Diagnostic Bunker Protocol
            </span>
            <h2 className="font-display text-3xl font-semibold text-white sm:text-4xl">
              AERB Radiation Shielding &amp; Imaging Suite Civil Brief
            </h2>
            <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
              Imaging floors leave zero forgiveness for poured voids, mismatched switch back-boxes,
              or weak cable trenches. As a specialist hospital construction company India and
              healthcare construction contractor, Aamira coordinates structural mass, lead overlaps,
              and quench risers directly with medical-physics layouts prior to concrete ordering.
            </p>
          </GsapReveal>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {AERB_CARDS.map((card) => (
              <div
                key={card.title}
                className="rounded-2xl border border-[#d4af37]/25 bg-[#0b2249]/60 p-6"
              >
                <div className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#e6c86b]">
                  {card.spec}
                </div>
                <h3 className="mt-2 font-display text-xl font-semibold text-white">{card.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">{card.body}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 rounded-2xl border border-white/15 bg-white/5 p-5 text-xs leading-relaxed text-slate-200 sm:text-sm">
            <strong className="text-[#e6c86b]">Equipment Rigging Access Note: </strong>
            Wide knockout brick panels or temporary hoist shafts allow heavy MRI magnets and CT
            gantries to roll inside cleanly without cutting load-bearing columns—a foresight rule
            routinely implemented by trusted hospital builders India and NABH compliant
            multi-specialty hospital construction contractors alongside modular OT cleanroom and
            medical gas civil work India zones.
          </div>
        </div>
      </section>

      {/* 5. MEDICAL GAS PIPELINE (MGPS) SHAFT & OXYGEN MANIFOLD GUIDE */}
      <section className="border-y border-[#e2dfd7] bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <GsapReveal className="max-w-3xl space-y-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#0b2249]/15 bg-[#f8f7f3] px-3.5 py-1 text-[11px] font-semibold uppercase tracking-widest text-[#0b2249]">
              Critical Life-Support Spine
            </span>
            <h2 className="font-display text-3xl font-semibold text-[#0b2249] sm:text-4xl">
              Medical Gas Pipeline (MGPS) Shaft, Vacuum &amp; Oxygen Manifold Guide
            </h2>
            <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
              Reliable medical gases save lives only when outdoor tank pads, manifold rooms,
              degreased copper risers, and ceiling pendant supports work as one leak-free spine.
              Here is how our healthcare construction contractor team executes modular OT cleanroom
              and medical gas civil work India from ground pad to surgical ceiling column.
            </p>
          </GsapReveal>

          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {MGPS_STAGES.map((stage) => (
              <div
                key={stage.step}
                className="flex flex-col rounded-2xl border border-[#e2dfd7] bg-[#f8f7f3] p-6"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#0b2249] font-display text-lg font-bold text-[#e6c86b]">
                  {stage.step}
                </span>
                <h3 className="mt-4 font-display text-lg font-semibold text-[#0b2249]">
                  {stage.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-700">{stage.detail}</p>
              </div>
            ))}

            <div className="flex flex-col justify-between rounded-2xl border-2 border-[#0b2249] bg-[#0b2249] p-6 text-white">
              <div>
                <Activity className="h-6 w-6 text-[#e6c86b]" />
                <h3 className="mt-3 font-display text-lg font-semibold">
                  Zone Valve Box &amp; Alarm Discipline
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-200">
                  Emergency shut-off valves must remain reachable immediately outside every OT and
                  ICU entry door. Coordinated early by a hospital construction company India and
                  NABH compliant multi-specialty hospital construction contractors, recessed wall
                  niches prevent corridor clutter and safeguard emergency isolation speed during
                  active modular OT cleanroom and medical gas civil work India handovers.
                </p>
              </div>
              <div className="mt-4 border-t border-white/15 pt-3 text-[11px] font-semibold text-[#e6c86b]">
                Standards: HTM 02-01 / NFPA 99 / ISO 7396
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. NBC FIRE PART 4, EVACUATION & STRETCHER-LIFT CORE RULES */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <GsapReveal className="max-w-3xl space-y-3">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#d4af37]/40 bg-[#d4af37]/10 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-widest text-[#9a6e04]">
            Life-Safety Code Compliance
          </span>
          <h2 className="font-display text-3xl font-semibold text-[#0b2249] sm:text-4xl">
            NBC 2016 Fire Part 4, Horizontal Evacuation &amp; Stretcher-Lift Core Rules
          </h2>
          <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
            Hospital fire engineering differs sharply from offices because bed-ridden patients must
            move horizontally to protected refuge zones before vertical evacuation. Our hospital
            builders India and NABH compliant multi-specialty hospital construction contractors embed
            six mandatory life-safety provisions inside every structural floor plate.
          </p>
        </GsapReveal>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {NBC_FIRE_RULES.map((rule) => {
            const Icon = rule.icon;
            return (
              <div
                key={rule.title}
                className="rounded-2xl border border-[#e2dfd7] bg-white p-6 shadow-sm"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0b2249] text-[#e6c86b]">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-display text-lg font-semibold text-[#0b2249]">
                  {rule.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-700">{rule.text}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 7. REAL 3-PROJECT BIHAR HOSPITAL PORTFOLIO BAND */}
      <section className="bg-[#0b2249] py-16 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <GsapReveal className="max-w-3xl space-y-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#d4af37]/40 bg-[#d4af37]/10 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-widest text-[#e6c86b]">
              <Award className="h-3.5 w-3.5" />
              Verified Healthcare Portfolio
            </span>
            <h2 className="font-display text-3xl font-semibold text-white sm:text-4xl">
              Real 3-Project Bihar Hospital Portfolio Band
            </h2>
            <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
              Nothing validates a hospital construction company India faster than a repeat clinical
              order. Explore our three verified multi-specialty hospital builds in Bihar—two
              completed and one actively rising—proving consistent delivery as a healthcare
              construction contractor and trusted hospital builders India.
            </p>
          </GsapReveal>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {BIHAR_PORTFOLIO.map((proj) => (
              <article
                key={proj.title}
                className="flex flex-col overflow-hidden rounded-3xl border border-[#d4af37]/30 bg-[#061124]"
              >
                <div className="relative h-56 w-full">
                  <ArchitecturalFrame
                    src={proj.image}
                    alt={proj.alt}
                    className="h-full w-full"
                    sizes="(max-width: 1024px) 100vw, 33vw"
                  />
                  <div className="card-scrim absolute inset-0" />
                  <div className="absolute left-4 top-4 flex items-center gap-2">
                    <span
                      className={
                        proj.status === "Completed"
                          ? "rounded-full bg-[#d4af37] px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#061124]"
                          : "rounded-full border border-[#e6c86b] bg-[#061124]/90 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#e6c86b]"
                      }
                    >
                      {proj.status}
                    </span>
                    <span className="rounded-full bg-[#061124]/85 px-2.5 py-1 text-[10px] font-semibold text-white">
                      {proj.config}
                    </span>
                  </div>
                  <div className="absolute bottom-3 left-4 right-4">
                    <div className="flex items-center gap-1 text-[11px] text-[#e6c86b]">
                      <MapPin className="h-3.5 w-3.5" />
                      {proj.location}
                    </div>
                    <h3 className="mt-0.5 font-display text-xl font-semibold text-white">
                      {proj.title}
                    </h3>
                  </div>
                </div>
                <div className="flex flex-1 flex-col space-y-4 p-5">
                  <p className="text-xs leading-relaxed text-slate-300">{proj.summary}</p>
                  <ul className="space-y-2 border-t border-white/10 pt-3">
                    {proj.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2 text-xs text-slate-200">
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#e6c86b]" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="flex-1 rounded-xl border border-white/10 bg-white/5 p-3 text-[11px] leading-relaxed text-slate-300">
                    {proj.proofNote}
                  </p>
                  <Link
                    href={proj.href}
                    className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#e6c86b] hover:underline"
                  >
                    Inspect Project Record
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-8 rounded-2xl border border-white/15 bg-white/5 p-5 text-xs leading-relaxed text-slate-200 sm:text-sm">
            <strong className="text-[#e6c86b]">Cross-Sector Engineering Depth: </strong>
            Alongside our Bihar hospitals, Aamira Infraventure executes large-span RCC hospitality
            superstructures (The Grand Dreams, GD Hotel, Kapashera, Delhi for AroraCrest Holdings),
            TR34 FM2 industrial flooring (LM Steel, Ghaziabad), 100mm DI water supply pipelines
            under JJM (Sarvo Technologies Limited, Faridabad), institutional civil and plumbing
            works (Seth MR Jaipuriya School, Lucknow), and high-security banking vaults (HSBC Bank,
            Lajpat Nagar, New Delhi).
          </div>
        </div>
      </section>

      {/* 8. MODULAR OT CLEANROOM & HVAC INTEGRATION BLUEPRINT */}
      <section className="border-y border-[#e2dfd7] bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <GsapReveal className="max-w-3xl space-y-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#0b2249]/15 bg-[#f8f7f3] px-3.5 py-1 text-[11px] font-semibold uppercase tracking-widest text-[#0b2249]">
              Sterile Core Integration
            </span>
            <h2 className="font-display text-3xl font-semibold text-[#0b2249] sm:text-4xl">
              Modular OT Cleanroom and Medical Gas Civil Work India Blueprint
            </h2>
            <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
              Surgical outcomes depend directly on spotless air quality, stable humidity, static
              dissipation, and zero pressure leaks. Our specialist modular OT cleanroom and medical
              gas civil work India workflow prepares exact structural and envelope geometry before
              sterile wall panels and surgical luminaires bolt in.
            </p>
          </GsapReveal>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {CLEANROOM_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-[#e2dfd7] bg-[#f8f7f3] p-6"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#0b2249] text-[#e6c86b]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="font-display text-lg font-semibold text-[#0b2249]">
                      {item.title}
                    </h3>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-slate-700">{item.text}</p>
                </div>
              );
            })}
          </div>

          <div className="mt-8 rounded-2xl border border-[#d4af37]/35 bg-[#f8f7f3] p-6">
            <h3 className="font-display text-lg font-semibold text-[#0b2249]">
              Why Civil-MEP Unity Protects Hospital Commissioning Dates
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-700">
              Separating raw RCC work from specialized cleanroom contractors frequently breeds finger
              pointing over uneven slabs, misplaced pendant plates, or cramped riser ducts. When
              promoters hire NABH compliant multi-specialty hospital construction contractors who
              manage structural alignment, flush openings, and modular OT cleanroom and medical gas
              civil work India interfaces seamlessly, every OEM vendor rigs faster inside verified
              tolerances—keeping a hospital construction company India mandate firmly on schedule.
            </p>
          </div>

          {/* Equipment Pre-Installation Matrix */}
          <div className="mt-12">
            <h3 className="font-display text-2xl font-semibold text-[#0b2249]">
              Medical Equipment Civil Pre-Installation Readiness Matrix
            </h3>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-600">
              Major diagnostic and surgical systems impose exact structural loading, cable trenching,
              and shielding geometry before delivery trucks reach site. Aligning these civil boxes
              early keeps our hospital builders India and healthcare construction contractor crews
              ahead of OEM installation teams.
            </p>
            <div className="mt-6 overflow-hidden rounded-2xl border border-[#e2dfd7] bg-white shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[860px] text-left text-xs sm:text-sm">
                  <thead className="bg-[#0b2249] text-[11px] uppercase tracking-wider text-[#e6c86b]">
                    <tr>
                      <th className="px-4 py-3.5 font-bold">OEM System</th>
                      <th className="px-4 py-3.5 font-bold">Required Civil &amp; Structural Base</th>
                      <th className="px-4 py-3.5 font-bold">Access &amp; Clearance</th>
                      <th className="px-4 py-3.5 font-bold">Coordination Ownership</th>
                      <th className="px-4 py-3.5 font-bold">Pre-Rigging Gate</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#e2dfd7]">
                    {EQUIPMENT_PREINSTALL_MATRIX.map((row) => (
                      <tr key={row.system} className="align-top hover:bg-[#f8f7f3]/70">
                        <td className="px-4 py-4 font-semibold text-[#0b2249]">{row.system}</td>
                        <td className="px-4 py-4 text-slate-700">{row.civilBase}</td>
                        <td className="px-4 py-4 text-slate-600">{row.clearance}</td>
                        <td className="px-4 py-4 text-slate-700">{row.coord}</td>
                        <td className="px-4 py-4 text-slate-700">{row.gate}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Acoustics & Power Backup Notes */}
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {ACOUSTICS_POWER_NOTES.map((note) => (
              <div
                key={note.title}
                className="rounded-2xl border border-[#e2dfd7] bg-[#f8f7f3] p-6"
              >
                <span className="rounded-full bg-[#0b2249] px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#e6c86b]">
                  {note.tag}
                </span>
                <h3 className="mt-3 font-display text-lg font-semibold text-[#0b2249]">
                  {note.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-700">{note.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. STP, ETP & BIOMEDICAL DRAINAGE ENGINEERING NOTES */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <GsapReveal className="max-w-3xl space-y-3">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#d4af37]/40 bg-[#d4af37]/10 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-widest text-[#9a6e04]">
            Environmental Compliance
          </span>
          <h2 className="font-display text-3xl font-semibold text-[#0b2249] sm:text-4xl">
            STP, ETP &amp; Biomedical Waste Drainage Engineering Notes
          </h2>
          <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
            Environmental clearance and PCB renewals hinge on segregated hospital drainage built
            correctly below grade. Here is how our healthcare construction contractor engineers and
            hospital builders India separate chemical, infectious, and domestic waste streams.
          </p>
        </GsapReveal>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {DRAINAGE_UTILITIES.map((du) => (
            <div
              key={du.title}
              className="rounded-2xl border border-[#e2dfd7] bg-white p-6 shadow-sm"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-full bg-[#0b2249] px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#e6c86b]">
                  {du.tag}
                </span>
                <Droplets className="h-5 w-5 text-[#9a6e04]" />
              </div>
              <h3 className="mt-4 font-display text-lg font-semibold text-[#0b2249]">{du.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-700">{du.text}</p>
            </div>
          ))}
        </div>

        <p className="mt-6 text-xs leading-relaxed text-slate-600 sm:text-sm">
          For running hospital campuses adding new clinical floors or retrofitting basement STP/ETP
          tanks, our engineers collaborate closely with our{" "}
          <Link
            href="/our-services/renovation-and-expansion"
            className="font-semibold text-[#0b2249] underline decoration-[#d4af37] underline-offset-4 hover:text-[#9a6e04]"
          >
            building renovation and structural retrofitting team
          </Link>{" "}
          so waterproofing, negative-side grouting, and acoustic hoardings keep clinical wards
          protected throughout execution.
        </p>
      </section>

      {/* 10. COMMISSIONING & MOCK-AUDIT READINESS TIMELINE */}
      <section className="bg-[#061124] py-16 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <GsapReveal className="max-w-3xl space-y-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#d4af37]/40 bg-[#d4af37]/10 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-widest text-[#e6c86b]">
              <Calendar className="h-3.5 w-3.5" />
              Handover Governance
            </span>
            <h2 className="font-display text-3xl font-semibold text-white sm:text-4xl">
              Commissioning &amp; NABH Mock-Audit Readiness Timeline
            </h2>
            <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
              Handing over keys to a raw shell never makes a hospital operational. Our six-phase
              readiness track guides promoters smoothly from pre-pour sleeve verification through
              mock-audit documentation—a delivery discipline led by our hospital construction company
              India and NABH compliant multi-specialty hospital construction contractors.
            </p>
          </GsapReveal>

          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {COMMISSIONING_PHASES.map((p) => (
              <div
                key={p.phase}
                className="rounded-2xl border border-[#d4af37]/25 bg-[#0b2249]/50 p-6"
              >
                <div className="flex items-center justify-between">
                  <span className="rounded-lg bg-[#d4af37] px-2.5 py-1 font-mono text-xs font-bold text-[#061124]">
                    {p.phase}
                  </span>
                  <FileCheck2 className="h-4 w-4 text-[#e6c86b]" />
                </div>
                <h3 className="mt-4 font-display text-lg font-semibold text-white">{p.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-300">{p.desc}</p>
              </div>
            ))}
          </div>

          {/* QA/QC Hold-Point Inspection Schedule */}
          <div className="mt-12 overflow-hidden rounded-2xl border border-[#d4af37]/30 bg-[#0b2249]/40">
            <div className="flex items-center justify-between bg-[#0b2249] px-5 py-3.5">
              <h3 className="font-display text-base font-semibold text-white">
                QA/QC Structural &amp; Clinical Hold-Point Inspection Schedule
              </h3>
              <span className="hidden font-mono text-[10px] uppercase tracking-wider text-[#e6c86b] sm:inline">
                10 Mandatory Gates
              </span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[780px] text-left text-xs sm:text-sm">
                <thead className="bg-[#061124] text-[11px] uppercase tracking-wider text-[#e6c86b]">
                  <tr>
                    <th className="border-b border-white/10 px-4 py-3 font-bold">Gate</th>
                    <th className="border-b border-white/10 px-4 py-3 font-bold">Inspection Item</th>
                    <th className="border-b border-white/10 px-4 py-3 font-bold">
                      Accountable Discipline
                    </th>
                    <th className="border-b border-white/10 px-4 py-3 font-bold">Audit Evidence</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10">
                  {QAQC_HOLD_POINTS.map((hp) => (
                    <tr key={hp.stage} className="align-top hover:bg-white/5">
                      <td className="px-4 py-3.5 font-mono text-xs font-bold text-[#e6c86b]">
                        {hp.stage}
                      </td>
                      <td className="px-4 py-3.5 font-semibold text-white">{hp.check}</td>
                      <td className="px-4 py-3.5 text-slate-300">{hp.owner}</td>
                      <td className="px-4 py-3.5 text-slate-200">{hp.evidence}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Regional Corridors */}
          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {REGIONAL_CORRIDORS.map((rc) => (
              <div
                key={rc.region}
                className="rounded-2xl border border-white/15 bg-white/5 p-6"
              >
                <div className="text-[11px] font-bold uppercase tracking-wider text-[#e6c86b]">
                  {rc.cities}
                </div>
                <h3 className="mt-1.5 font-display text-lg font-semibold text-white">
                  {rc.region}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-300">{rc.copy}</p>
              </div>
            ))}
          </div>

          {/* Handover Dossier Matrix */}
          <div className="mt-12 overflow-hidden rounded-2xl border border-[#d4af37]/30 bg-[#0b2249]/40">
            <div className="bg-[#0b2249] px-5 py-3.5">
              <h3 className="font-display text-base font-semibold text-white">
                Audit-Ready Handover Dossier Matrix
              </h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[780px] text-left text-xs">
                <thead className="bg-[#061124] text-[10px] uppercase tracking-wider text-[#e6c86b]">
                  <tr>
                    <th className="px-4 py-3 font-bold">Ref</th>
                    <th className="px-4 py-3 font-bold">Dossier Package</th>
                    <th className="px-4 py-3 font-bold">Lead Discipline</th>
                    <th className="px-4 py-3 font-bold">Code</th>
                    <th className="px-4 py-3 font-bold">Verification Scope</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10">
                  {HANDOVER_DOSSIER_MATRIX.map((d) => (
                    <tr key={d.code} className="align-top hover:bg-white/5">
                      <td className="px-4 py-3 font-mono font-bold text-[#e6c86b]">{d.code}</td>
                      <td className="px-4 py-3 font-semibold text-white">{d.doc}</td>
                      <td className="px-4 py-3 text-slate-300">{d.owner}</td>
                      <td className="px-4 py-3 font-mono text-[11px] text-[#e6c86b]">{d.ref}</td>
                      <td className="px-4 py-3 text-slate-200">{d.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Clinical Sign-Off Ledger */}
          <div className="mt-10 overflow-hidden rounded-2xl border border-white/15 bg-[#061124]">
            <div className="bg-[#0b2249] px-5 py-3">
              <h3 className="font-display text-base font-semibold text-white">
                70-Point Clinical Commissioning Sign-Off Ledger
              </h3>
            </div>
            <div className="grid gap-px bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
              {CLINICAL_SIGN_OFF_LEDGER.map((item) => (
                <div key={item.gate} className="bg-[#061124] p-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] font-bold text-[#e6c86b]">
                      {item.gate}
                    </span>
                    <span className="rounded bg-white/10 px-1.5 py-0.5 text-[10px] font-semibold text-slate-200">
                      {item.std}
                    </span>
                  </div>
                  <div className="mt-1.5 text-xs font-semibold text-white">{item.scope}</div>
                  <div className="mt-1 text-[10px] leading-relaxed text-slate-400">{item.sign}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-10 grid gap-4 rounded-2xl border border-white/15 bg-white/5 p-6 sm:grid-cols-3">
            <div className="flex items-start gap-3">
              <Users className="mt-0.5 h-5 w-5 shrink-0 text-[#e6c86b]" />
              <div>
                <div className="text-sm font-semibold text-white">50+ Permanent Team</div>
                <p className="mt-1 text-xs text-slate-300">
                  Dedicated civil engineers, foremen, safety marshals, and MEP supervisors deployed
                  on site by our healthcare construction contractor desk.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#e6c86b]" />
              <div>
                <div className="text-sm font-semibold text-white">Founder-Led Oversight</div>
                <p className="mt-1 text-xs text-slate-300">
                  Mr. Manish Kumar Rai (14+ years civil &amp; PEB experience) guides structural
                  quality and EHS compliance for every hospital builders India mandate.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Award className="mt-0.5 h-5 w-5 shrink-0 text-[#e6c86b]" />
              <div>
                <div className="text-sm font-semibold text-white">Pan-India Reach</div>
                <p className="mt-1 text-xs text-slate-300">
                  HQ SF-328, Tower A, Ansal's Corporate Plaza, Palam Vihar, Gurugram (CIN U42909HR2026PTC140790) mobilizing
                  across Delhi NCR, Bihar, UP, Haryana, Rajasthan, and pan-India corridors.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 11. CATEGORIZED HEALTHCARE FAQS */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <GsapReveal className="max-w-3xl space-y-3">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#d4af37]/40 bg-[#d4af37]/10 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-widest text-[#9a6e04]">
            Categorized Technical FAQs
          </span>
          <h2 className="font-display text-3xl font-semibold text-[#0b2249] sm:text-4xl">
            Hospital Planning, Cleanroom, MGPS &amp; Accreditation Questions
          </h2>
          <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
            Direct engineering answers organized across planning, surgical suites, radiology/fire
            compliance, and contracting models used by hospital builders India nationwide.
          </p>
        </GsapReveal>

        <div className="mt-10 grid gap-8 lg:grid-cols-2">
          {FAQ_CATEGORIES.map((group) => (
            <div key={group.category} className="space-y-3">
              <h3 className="flex items-center gap-2 font-display text-lg font-semibold text-[#0b2249]">
                <span className="h-2 w-2 rounded-full bg-[#d4af37]" />
                {group.category}
              </h3>
              {group.faqs.map((faq, idx) => (
                <details
                  key={faq.question}
                  open={idx === 0 && group.category === "Planning & NABH Compliance"}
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
          ))}
        </div>
      </section>

      {/* 12. INLINE HEALTHCARE FEASIBILITY CONSULTATION */}
      <section id="healthcare-consultation" className="border-t border-[#e2dfd7] bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-start gap-10 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-5">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#0b2249]/15 bg-[#f8f7f3] px-3.5 py-1 text-[11px] font-semibold uppercase tracking-widest text-[#0b2249]">
                Start Blueprint Review
              </span>
              <h2 className="font-display text-3xl font-semibold text-[#0b2249]">
                Consult Our Hospital Engineering Desk
              </h2>
              <p className="text-sm leading-relaxed text-slate-700">
                Share your plot location, proposed floor configuration, or clinical expansion goal.
                Our Gurugram engineering desk supports promoters seeking a hospital construction
                company India, healthcare construction contractor, trusted hospital builders India,
                NABH compliant multi-specialty hospital construction contractors, or precision
                modular OT cleanroom and medical gas civil work India.
              </p>
              <div className="rounded-2xl border border-[#e2dfd7] bg-[#f8f7f3] p-5 text-xs text-slate-700">
                <div className="font-semibold text-[#0b2249]">
                  Aamira Infraventure Private Limited
                </div>
                <p className="mt-1">
                  Aamira (Est. 2018) &bull; CIN U42909HR2026PTC140790
                </p>
                <p className="mt-1">
                  SF-328, Tower A, Ansal's Corporate Plaza, Palam Vihar, Gurugram, Haryana – 122017
                </p>
                <p className="mt-2 font-semibold text-[#0b2249]">
                  {COMPANY.phoneDisplay} • {COMPANY.emailPrimary}
                </p>
              </div>
            </div>

            <div className="rounded-3xl border border-[#e2dfd7] bg-[#f8f7f3] p-6 shadow-md sm:p-8 lg:col-span-7">
              <QuoteForm compact formType="Hospitals & Healthcare Page Form" />
            </div>
          </div>
        </div>
      </section>

      <SharedCTA
        eyebrow="CLINICAL-GRADE HEALTHCARE INFRASTRUCTURE"
        heading="Build NABH-Ready Hospitals Engineered for Patient Safety."
        description="Partner with Aamira Infraventure — a hospital construction company India, healthcare construction contractor, and NABH compliant multi-specialty hospital construction contractors delivering modular OT cleanroom and medical gas civil work India."
        primaryLabel="Discuss Your Hospital Project"
        primaryHref="/contact-us"
        secondaryLabel="Explore Healthcare Projects"
        secondaryHref="/projects"
      />
    </main>
  );
}
