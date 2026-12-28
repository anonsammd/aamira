import Link from "next/link";
import {
  ArrowRight,
  Award,
  BookOpen,
  Building2,
  CalendarClock,
  CheckCircle2,
  ClipboardCheck,
  Compass,
  Droplets,
  Flame,
  GraduationCap,
  HeartPulse,
  Layers,
  MapPin,
  Phone,
  ShieldCheck,
  Sparkles,
  Sun,
  Users,
  Volume2,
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
import {
  BlueprintRule,
  GsapReveal,
} from "@/components/motion/MotionPrimitives";

const PAGE_PATH = "/our-services/schools-universities-construction";
const PAGE_IMAGE = "/images/services/schools-universities.jpg";

const TARGET_KEYWORDS = [
  "school construction company India",
  "university campus builders",
  "hostel construction contractor",
  "turnkey K-12 school and institutional building contractors India",
  "academic calendar locked school civil and plumbing contractors",
];

export const metadata = buildMetadata({
  title: "School & University Construction India | Aamira Infra",
  description:
    "Turnkey K-12 school construction company India, university campus builders & hostel construction contractor delivering academic-locked EPC builds.",
  path: PAGE_PATH,
  ogImage: PAGE_IMAGE,
  imageAlt:
    "Academic campus building constructed by Aamira Infraventure, school construction company India",
  keywords: TARGET_KEYWORDS,
});

const ACADEMIC_MILESTONES = [
  {
    phase: "Q1",
    window: "Months 1–3",
    title: "Excavation & Foundation",
    summary:
      "Geotechnical soil testing, site leveling, anti-termite treatment, and isolated or raft RCC foundations scheduled by academic calendar locked school civil and plumbing contractors so earthwork clears before monsoons. Supervised by a school construction company India and university campus builders for turnkey K-12 school and institutional building contractors India and hostel construction contractor plinth readiness.",
    gate: "Soil Bearing & Plinth Level Sign-Off",
  },
  {
    phase: "Q2",
    window: "Months 4–6",
    title: "RCC Structure & Cores",
    summary:
      "Column shuttering, Zone-IV shear walls, ribbed decks, staircases, and ramps supervised by university campus builders and a school construction company India. Core masonry aligns with academic calendar locked school civil and plumbing contractors, turnkey K-12 school and institutional building contractors India, and hostel construction contractor shaft layouts.",
    gate: "Cube Strength & Structural Plumb Audit",
  },
  {
    phase: "Q3",
    window: "Months 7–9",
    title: "MEP, Labs & Acoustics",
    summary:
      "Concealed conduits, fume-hood ducts, DI and PPR risers, waterproofing, acoustic ceilings, and wet-area tiling led by academic calendar locked school civil and plumbing contractors. Co-ordinated across a school construction company India, university campus builders, turnkey K-12 school and institutional building contractors India, and our hostel construction contractor team.",
    gate: "Hydro-Test, Lux & Acoustic Verification",
  },
  {
    phase: "Q4",
    window: "Months 10–12",
    title: "Snag & Affiliation Handover",
    summary:
      "Fire hydrant commissioning, NBC Group-B signage, lift testing, low-VOC painting, sports surfacing, and CBSE, ICSE, or UGC files compiled by turnkey K-12 school and institutional building contractors India. Final sign-off unites a school construction company India, university campus builders, hostel construction contractor, and academic calendar locked school civil and plumbing contractors.",
    gate: "Zero-Snag Occupancy & Board File",
  },
];

const QA_QC_LEDGER = [
  {
    test: "Geotechnical SBC & Soil Bearing",
    stage: "Q1 Pre-Excavation",
    standard: "IS 1892 / IS 6403",
    owner: "School construction company India & university campus builders",
    criteria: "Foundation sizing validated by academic calendar locked school civil and plumbing contractors.",
  },
  {
    test: "TMT Rebar Mill & Tensile Verification",
    stage: "Q1–Q2 Sub/Superstructure",
    standard: "IS 1786 (Fe500D/Fe550D)",
    owner: "Turnkey K-12 school and institutional building contractors India",
    criteria: "Ductile lap lengths audited for school construction company India and hostel construction contractor bays.",
  },
  {
    test: "Concrete Slump & 7/28-Day Cube Tests",
    stage: "Q2 Structural Casting",
    standard: "IS 456 / IS 516",
    owner: "University campus builders & school construction company India",
    criteria: "Logged per pour by academic calendar locked school civil and plumbing contractors.",
  },
  {
    test: "Hydrostatic Plumbing Pressure Audit",
    stage: "Q3 Rough-In",
    standard: "IS 1172 / CPVC-PPR Code",
    owner: "Academic calendar locked school civil and plumbing contractors",
    criteria: "Zero drop across hostel construction contractor stacks and lab risers.",
  },
  {
    test: "72-Hour Wet-Slab Ponding Test",
    stage: "Q3 Pre-Tiling",
    standard: "IS 3067 / Manufacturer Spec",
    owner: "Hostel construction contractor & school construction company India",
    criteria: "Dry soffits verified by turnkey K-12 school and institutional building contractors India.",
  },
  {
    test: "Acid-Lab Dilution & Grease Trap Flow",
    stage: "Q3 Lab & Mess Fit-Out",
    standard: "NBC 2016 Plumbing Part 9",
    owner: "University campus builders & hostel construction contractor",
    criteria: "Independent drainage cleared by academic calendar locked school civil and plumbing contractors.",
  },
  {
    test: "Fire Hydrant Ring & Hose-Reel Pressure",
    stage: "Q4 Pre-Commissioning",
    standard: "NBC 2016 Group-B / Part 4",
    owner: "Turnkey K-12 school and institutional building contractors India",
    criteria: "Static tank & pump auto-start audited by a school construction company India.",
  },
  {
    test: "Classroom Daylight & Acoustic STC Check",
    stage: "Q4 Handover Audit",
    standard: "IS 3646 / NBC Part 8",
    owner: "University campus builders & school construction company India",
    criteria: "Echo and glare balanced before hostel construction contractor & board handover.",
  },
  {
    test: "Solar Hot-Water Recirculation Check",
    stage: "Q4 Boarding Readiness",
    standard: "IS 12976 / MEP Spec",
    owner: "Hostel construction contractor",
    criteria: "Peak morning thermal flow balanced by academic calendar locked school civil and plumbing contractors.",
  },
  {
    test: "Board Affiliation Dossier Sign-Off",
    stage: "Q4 Opening Gate",
    standard: "CBSE / ICSE / UGC Checklist",
    owner: "Turnkey K-12 school and institutional building contractors India",
    criteria: "Complete stability & safety file delivered by university campus builders.",
  },
];

const RISK_MATRIX = [
  {
    risk: "Monsoon Plinth Delay",
    impact: "Slips admission opening date",
    mitigation: "Academic calendar locked school civil and plumbing contractors finish excavation early; a school construction company India uses waterproofed plinth drainage.",
  },
  {
    risk: "Hidden Pipe & Beam Clashes",
    impact: "Core-cutting weakens RCC beams",
    mitigation: "Turnkey K-12 school and institutional building contractors India and university campus builders fix sleeve positions inside Q2 shuttering.",
  },
  {
    risk: "Hostel Wet-Core Seepage",
    impact: "Peeling paint & mold in dorms",
    mitigation: "Our hostel construction contractor runs multi-coat membranes and 72-hour ponding before tiling; verified by academic calendar locked school civil and plumbing contractors.",
  },
  {
    risk: "Fire NOC Rejection",
    impact: "Blocks occupancy certificate",
    mitigation: "University campus builders and a school construction company India build dual NBC Group-B stairs, ramps, and hydrant tanks in early phases.",
  },
  {
    risk: "Classroom Echo & Glare",
    impact: "Poor speech clarity & heat load",
    mitigation: "Turnkey K-12 school and institutional building contractors India specify north daylight fins and acoustic ceiling baffles.",
  },
  {
    risk: "Live-Campus Safety Hazard",
    impact: "Risk to enrolled students",
    mitigation: "A hostel construction contractor and school construction company India enforce rigid hoardings, separate gates, and off-hour concrete pours.",
  },
  {
    risk: "Unplanned Expansion Limits",
    impact: "Costly demolition for new wings",
    mitigation: "University campus builders provision starter bars, expandable STP, and looped trunk mains by academic calendar locked school civil and plumbing contractors.",
  },
  {
    risk: "Incomplete Audit Documentation",
    impact: "Delays CBSE/ICSE/UGC panel",
    mitigation: "Turnkey K-12 school and institutional building contractors India maintain live cube, steel, and hydro-test logs for hostel construction contractor & academic wings.",
  },
];

const CAMPUS_ZONES = [
  {
    zone: "Primary & Senior Academic Blocks",
    structure: "RCC Frame (IS 456 / IS 1893)",
    finishes: "Anti-skid vitrified tiles, rounded corner guards, low-VOC emulsion",
    mep: "Cross-ventilated clerestory windows, daylight louvers, balanced LED lux",
    safety: "Dual escape staircases, 1.8m–2.4m wide corridors, tempered glass panels",
    role: "Delivered by a school construction company India and academic calendar locked school civil and plumbing contractors with turnkey K-12 school and institutional building contractors India rigor.",
  },
  {
    zone: "Science & Computer Laboratories",
    structure: "Vibration-controlled RCC deck with chemical floor hardener",
    finishes: "Epoxy acid-resistant tops, anti-static flooring in server & coding rooms",
    mep: "Dedicated fume exhaust, eye-wash stations, UPS earthing pits, gas manifold chases",
    safety: "Fire-rated lab doors, emergency shutoff valves, non-combustible ceiling tiles",
    role: "Engineered by university campus builders, a school construction company India, and turnkey K-12 school and institutional building contractors India.",
  },
  {
    zone: "Library & Auditorium Wing",
    structure: "Long-span PT slab or composite steel truss roof",
    finishes: "Perforated acoustic timber panels, heavy-duty carpet tiles, stepped seating risers",
    mep: "Low-noise VRF/AHU ducting, DMX stage conduits, indirect reading illumination",
    safety: "Multiple crash-bar exits, smoke curtains, illuminated aisle path markers",
    role: "Calibrated for high live loads by university campus builders and academic calendar locked school civil and plumbing contractors.",
  },
  {
    zone: "Hostels & Dining Mess",
    structure: "Modular RCC shear-wall bays with sunken wet-area slabs",
    finishes: "Abrasion-resistant ceramic floors, stainless steel kitchen dado, moisture barriers",
    mep: "Centralized solar hot water loops, grease traps, RO distribution, STP greywater reuse",
    safety: "Restricted wing access, anti-climb balcony rails, kitchen hood suppression",
    role: "Built by a hostel construction contractor with academic calendar locked school civil and plumbing contractors reliability.",
  },
  {
    zone: "Sports Courts & Outdoor Grounds",
    structure: "Sub-base compacted GSB, PCC/asphalt cushion deck, perimeter drains",
    finishes: "Synthetic acrylic basketball/badminton coats, EPDM toddler play zones",
    mep: "Glare-free LED mast lighting, subsoil French drains, irrigation hydrants",
    safety: "Cushioned boundary fencing, rounded goal footings, shaded pavilion seating",
    role: "Integrated by turnkey K-12 school and institutional building contractors India, university campus builders, and our hostel construction contractor site team.",
  },
];

const NBC_CHECKLIST = [
  {
    code: "NBC Group-B • Exit Travel",
    title: "Dual Staircase Separation & Travel Distance",
    detail:
      "Educational occupancies require unobstructed travel paths to two remote staircases. A school construction company India and turnkey K-12 school and institutional building contractors India size stair widths and fire doors for rapid evacuation.",
  },
  {
    code: "NBC Group-B • Corridor Width",
    title: "Wide Single- & Double-Loaded Corridors",
    detail:
      "Corridors handle peak class-change traffic and egress simultaneously. Turnkey K-12 school and institutional building contractors India and university campus builders eliminate projecting columns inside primary circulation arteries.",
  },
  {
    code: "NBC Group-B • Accessible Ramps",
    title: "Barrier-Free Ramps & Tactile Navigation",
    detail:
      "Universal access requires gentle ramp slopes, tactile warning strips, dual handrails, and accessible washrooms delivered by university campus builders and academic calendar locked school civil and plumbing contractors.",
  },
  {
    code: "NBC Group-B • Staircase Geometry",
    title: "Child-Safe Risers, Treads & Balustrades",
    detail:
      "Primary staircases use low risers, anti-skid nosing, and vertical balusters. Every hostel construction contractor and school construction company India enforces identical fall protection on upper dormitory landings.",
  },
  {
    code: "NBC Group-B • Fire Protection",
    title: "Wet Risers, Hose Reels & Alarm Zoning",
    detail:
      "Static fire tanks, jockey pumps, hose reels, smoke detectors, and manual call points are sequenced early by academic calendar locked school civil and plumbing contractors and our hostel construction contractor crew.",
  },
  {
    code: "NBC Group-B • Refuge & Assembly",
    title: "Safe Muster Courts & Emergency Lighting",
    detail:
      "Assembly lawns double as muster zones with fire-tender driveways engineered by turnkey K-12 school and institutional building contractors India and university campus builders.",
  },
  {
    code: "NBC Group-B • Electrical Safety",
    title: "Tamper-Proof Outlets & Dedicated Earthing",
    detail:
      "Shuttered sockets, RCCB wet-circuit protection, and lightning arresters safeguard campuses built by a school construction company India and a dependable hostel construction contractor.",
  },
  {
    code: "NBC Group-B • Structural Certification",
    title: "Seismic Zone-IV Ductile Detailing",
    detail:
      "Critical assembly blocks require Zone-IV importance factors under IS 1893. University campus builders and academic calendar locked school civil and plumbing contractors verify ductile stirrup confinement.",
  },
];

const AFFILIATION_GUIDES = [
  {
    board: "CBSE Structural Readiness",
    icon: BookOpen,
    focus: "Classroom Volume, Sanitary Ratios & Safety Certificates",
    points: [
      "Well-proportioned classrooms sized for clear sightlines and desk circulation by turnkey K-12 school and institutional building contractors India and a school construction company India.",
      "Dedicated physics, chemistry, biology, math, and computer labs with utility shafts provisioned by university campus builders and academic calendar locked school civil and plumbing contractors.",
      "Separate boys, girls, staff, and accessible washroom cores waterproofed by academic calendar locked school civil and plumbing contractors and our hostel construction contractor crew.",
      "Structural stability declarations, fire safety clearance, and rainwater harvesting delivered by turnkey K-12 school and institutional building contractors India, a school construction company India, and university campus builders.",
    ],
  },
  {
    board: "ICSE & ISC Engineering Readiness",
    icon: Compass,
    focus: "Specialist Subject Labs, Daylight & Indoor Air Quality",
    points: [
      "Deep window reveals, north-light orientations, and shading fins engineered by a school construction company India and turnkey K-12 school and institutional building contractors India.",
      "Acoustic isolation separating music rooms, auditoriums, and teaching wings delivered by university campus builders and academic calendar locked school civil and plumbing contractors.",
      "Senior science prep rooms with acid dilution chambers and roof exhaust risers executed by academic calendar locked school civil and plumbing contractors and a hostel construction contractor.",
      "All-weather covered walkways linking academic blocks to dining halls and dorms built by a hostel construction contractor, university campus builders, and turnkey K-12 school and institutional building contractors India.",
    ],
  },
  {
    board: "UGC & Higher-Ed Campus Readiness",
    icon: GraduationCap,
    focus: "Research Floors, Lecture Theatres & Residential Capacity",
    points: [
      "Modular column grids enabling future research studios engineered by university campus builders and turnkey K-12 school and institutional building contractors India.",
      "Tiered lecture theatres with unobstructed sightlines, projector mounts, and data raceways built by a school construction company India and university campus builders.",
      "Separate men and women residence towers, warden suites, and dining commons managed by a hostel construction contractor and academic calendar locked school civil and plumbing contractors.",
      "Campus-wide utility corridors housing water loops, STP lines, and solar ducts coordinated by academic calendar locked school civil and plumbing contractors, a hostel construction contractor, and turnkey K-12 school and institutional building contractors India.",
    ],
  },
];

const HANDOVER_DOSSIER = [
  {
    title: "As-Built Structural & Rebar Drawings",
    detail: "Verified by university campus builders and a school construction company India for turnkey K-12 school and institutional building contractors India.",
  },
  {
    title: "Concrete Cube & Steel Mill Register",
    detail: "Logged per pour by academic calendar locked school civil and plumbing contractors and our hostel construction contractor.",
  },
  {
    title: "Hydro-Test & Ponding Certificates",
    detail: "Wet-core sign-off from academic calendar locked school civil and plumbing contractors and turnkey K-12 school and institutional building contractors India.",
  },
  {
    title: "Fire NOC & NBC Group-B Exit Map",
    detail: "Prepared by a school construction company India, university campus builders, and hostel construction contractor leads.",
  },
  {
    title: "Potable Water & STP Discharge Reports",
    detail: "Compiled by academic calendar locked school civil and plumbing contractors and university campus builders.",
  },
  {
    title: "Hostel Solar Thermal & Safety Log",
    detail: "Commissioned by our hostel construction contractor and turnkey K-12 school and institutional building contractors India.",
  },
  {
    title: "Classroom Acoustic & Lux Audit",
    detail: "Signed by a school construction company India and university campus builders for turnkey K-12 school and institutional building contractors India.",
  },
  {
    title: "Operations & Maintenance Manual",
    detail: "Delivered by a hostel construction contractor, school construction company India, and academic calendar locked school civil and plumbing contractors.",
  },
];

const PLUMBING_ACOUSTIC_MODULES = [
  {
    title: "Multi-Tier Water Supply & Pressure Zoning",
    tag: "Plumbing Core",
    body: "Peak recess periods test simultaneous washroom demand. Academic calendar locked school civil and plumbing contractors and our school construction company India pair overhead tanks, PRVs, and PPR loops for steady flow, supporting every hostel construction contractor wing.",
  },
  {
    title: "Chemical Lab & Kitchen Effluent Separation",
    tag: "Drainage Engineering",
    body: "University campus builders and academic calendar locked school civil and plumbing contractors route lab acid waste to dilution traps and mess discharge through grease interceptors—vital for turnkey K-12 school and institutional building contractors India.",
  },
  {
    title: "Multi-Stage Waterproofing for Wet Slabs",
    tag: "Moisture Protection",
    body: "A reliable school construction company India and hostel construction contractor execute polymer coatings, protective screeds, fillets, and 72-hour ponding tests signed off by academic calendar locked school civil and plumbing contractors.",
  },
  {
    title: "Classroom Acoustic Comfort & STC Walls",
    tag: "Acoustic Design",
    body: "Turnkey K-12 school and institutional building contractors India and university campus builders pair dense AAC partitions with mineral-fiber ceiling baffles and solid-core doors so school construction company India classrooms stay echo-free.",
  },
  {
    title: "Hostel Hot-Water Loops & Low-Maintenance Stacks",
    tag: "Hostel MEP",
    body: "An experienced hostel construction contractor builds insulated recirculating hot-water lines and accessible shafts coordinated by academic calendar locked school civil and plumbing contractors and university campus builders.",
  },
  {
    title: "Low-VOC Finishes & Daylight Glare Control",
    tag: "Student Health",
    body: "Academic calendar locked school civil and plumbing contractors, turnkey K-12 school and institutional building contractors India, and a school construction company India specify low-VOC paints, shaded louvers, and cross-breeze vents.",
  },
];

const HOSTEL_DURABILITY_TABLE = [
  {
    space: "Junior Boarding Dormitories",
    occupancy: "Multi-bed bays managed by hostel construction contractor norms",
    flooring: "Matte anti-skid vitrified tile with coved skirting",
    wetCore: "Shared zoned showers checked by academic calendar locked school civil and plumbing contractors",
    ventilation: "Cross-breeze windows with safety limiters",
    durability: "Rounded guards & school construction company India satin emulsion",
  },
  {
    space: "Senior Boys & Girls Hostels",
    occupancy: "Twin/triple rooms built by university campus builders",
    flooring: "Heavy-duty porcelain tile for steel bed-frame loads",
    wetCore: "Clustered toilets built by a hostel construction contractor",
    ventilation: "Exhaust fans in wet cores, shaded balconies",
    durability: "Metal doors for turnkey K-12 school and institutional building contractors India",
  },
  {
    space: "PG & Research Scholar Suites",
    occupancy: "Single study suites from university campus builders",
    flooring: "Quiet matte vitrified stone-finish with underlay",
    wetCore: "En-suite pods by academic calendar locked school civil and plumbing contractors",
    ventilation: "Pre-wired split AC chases & operable sashes",
    durability: "Moisture-proof joinery per hostel construction contractor specs",
  },
  {
    space: "Dining Mess & Commercial Kitchen",
    occupancy: "High-turnover halls from a school construction company India",
    flooring: "Grease-proof anti-slip quarry tile with floor drains",
    wetCore: "Grease trap by academic calendar locked school civil and plumbing contractors",
    ventilation: "Fresh-air louvers & commercial hood exhaust ducts",
    durability: "Epoxy coving per turnkey K-12 school and institutional building contractors India",
  },
  {
    space: "Laundry & Drying Terraces",
    occupancy: "Centralized washer decks by our hostel construction contractor",
    flooring: "Slope-screeded deck with cast-iron grating",
    wetCore: "Lint-arresting drains from academic calendar locked school civil and plumbing contractors",
    ventilation: "Open-air louvered decks shielded from monsoon rain",
    durability: "Elastomeric membrane built by university campus builders",
  },
];

const REAL_PROOF_LINKS = [
  {
    name: "Seth MR Jaipuriya School",
    location: "Gomati Nagar, Lucknow (UP)",
    scope: "Civil & Plumbing Works • Client: Raj Wood Interior Ltd.",
    status: "Completed",
    note: "Direct institutional proof of disciplined finishing and concealed plumbing execution.",
  },
  {
    name: "RS Healthcare Hospital",
    location: "Aurangabad & Dehri-on-Son (Bihar)",
    scope: "UG+6 Completed • G+5 Ongoing Multi-Specialty RCC",
    status: "Completed & Ongoing",
    note: "Demonstrates complex wet-core MEP, hygienic finishes, and heavy RCC framing.",
  },
  {
    name: "Shalyam Hospital",
    location: "Gopalganj (Bihar)",
    scope: "G+3 Turnkey Civil & Healthcare Structure",
    status: "Completed",
    note: "Code-compliant multi-storey vertical circulation, fire readiness, and clean handover.",
  },
  {
    name: "HSBC Bank Vault Room",
    location: "Lajpat Nagar, New Delhi",
    scope: "High-Security RCC & Specialist Civil • Client: Raj Wood Interior",
    status: "Completed",
    note: "Precision structural reinforcement, strict tolerance checks, and zero-defect handover.",
  },
  {
    name: "100mm DI Water Pipeline (JJM)",
    location: "Faridabad (Haryana)",
    scope: "Jal Jeevan Mission Utility Network • Client: Sarvo Technologies",
    status: "Completed",
    note: "Proves buried municipal water-line laying, pressure testing, and campus trunk readiness.",
  },
  {
    name: "The Grand Dreams (GD Hotel)",
    location: "Kapashera, New Delhi",
    scope: "Luxury Hospitality & Banquet • Client: AroraCrest Holdings",
    status: "Ongoing",
    note: "Reflected expertise for campus auditoriums, guest houses, and executive dining halls.",
  },
];

const MATERIAL_SPECS = [
  {
    element: "Structural RCC & Rebar",
    spec: "M25–M30 concrete, Fe500D/Fe550D ductile TMT (IS 456 / IS 1893)",
    note: "Supervised by turnkey K-12 school and institutional building contractors India and a school construction company India for academic blocks.",
  },
  {
    element: "External Masonry & Partitions",
    spec: "AAC blocks or first-class fly-ash bricks with acoustic mortar joints",
    note: "Built by university campus builders and turnkey K-12 school and institutional building contractors India for thermal insulation.",
  },
  {
    element: "Wet-Area Waterproofing",
    spec: "Two-coat polymer cementitious membrane + fiber mesh + ponding test",
    note: "Executed by academic calendar locked school civil and plumbing contractors and our hostel construction contractor site team.",
  },
  {
    element: "Water Supply & Risers",
    spec: "PN16 PPR / CPVC distribution with DI campus trunk mains",
    note: "Commissioned by academic calendar locked school civil and plumbing contractors and a hostel construction contractor with pressure logs.",
  },
  {
    element: "Lab Waste & Kitchen Drainage",
    spec: "Acid-resistant PP lines with dilution tanks & baffled grease traps",
    note: "Integrated by university campus builders and academic calendar locked school civil and plumbing contractors inside turnkey K-12 school and institutional building contractors India builds.",
  },
  {
    element: "Flooring & Staircase Nosing",
    spec: "Anti-skid matte vitrified tiles, epoxy grout, grooved granite treads",
    note: "Specified by a school construction company India and hostel construction contractor under turnkey K-12 school and institutional building contractors India norms.",
  },
  {
    element: "Acoustic Ceilings & Doors",
    spec: "Mineral-fiber baffles, STC solid-core doors, perimeter drop seals",
    note: "Installed by turnkey K-12 school and institutional building contractors India and university campus builders for quiet exam halls.",
  },
  {
    element: "Fire Protection & Alarms",
    spec: "NBC Group-B wet risers, static tank, hose reels, addressable panel",
    note: "Coordinated by academic calendar locked school civil and plumbing contractors and a school construction company India for occupancy readiness.",
  },
  {
    element: "Hostel Hot-Water Loop",
    spec: "Insulated solar thermal headers & recirculating return risers",
    note: "Engineered by our hostel construction contractor with academic calendar locked school civil and plumbing contractors supervision.",
  },
  {
    element: "Electrical & Earthing Grid",
    spec: "Copper FRLS cabling, RCCB wet circuits, isolated lab earthing pits",
    note: "Delivered by turnkey K-12 school and institutional building contractors India, a school construction company India, and a hostel construction contractor.",
  },
  {
    element: "Exterior Envelope & Paints",
    spec: "Low-VOC interior emulsions, elastomeric weather coat, drip grooves",
    note: "Applied by university campus builders and a school construction company India for turnkey K-12 school and institutional building contractors India projects.",
  },
  {
    element: "Rainwater & STP Loops",
    spec: "Recharge shafts, silt chambers & greywater irrigation distribution",
    note: "Executed by academic calendar locked school civil and plumbing contractors and turnkey K-12 school and institutional building contractors India.",
  },
];

const FAQS = [
  {
    question:
      "How do academic calendar locked school civil and plumbing contractors guarantee handover before the new admission session?",
    answer:
      "Academic calendar locked school civil and plumbing contractors anchor every procurement order, bar-bending schedule, curing cycle, and MEP rough-in backward from the fixed opening date. Aamira Infraventure sequences risers, pressure tests, lab chases, and acoustic ceilings beside masonry so turnkey K-12 school and institutional building contractors India, a school construction company India, university campus builders, and our hostel construction contractor finish cleanly before admissions.",
  },
  {
    question:
      "What separates a specialized school construction company India from a general residential builder?",
    answer:
      "A specialized school construction company India engineers buildings for heavy assembly loads, rapid egress, acoustic clarity, and board scrutiny. Unlike residential builders, turnkey K-12 school and institutional building contractors India, university campus builders, academic calendar locked school civil and plumbing contractors, and a dedicated hostel construction contractor deliver NBC 2016 Group-B escape stairs, anti-skid wet cores, lab chases, and accessible ramps.",
  },
  {
    question:
      "Can turnkey K-12 school and institutional building contractors India build campuses in phased expansion wings?",
    answer:
      "Yes. Turnkey K-12 school and institutional building contractors India plan starter bars, oversized fire and water tanks, scalable STP capacities, and segregated hoardings right in Phase 1. That foresight lets university campus builders, a school construction company India, a hostel construction contractor, and academic calendar locked school civil and plumbing contractors add wings without halting live classes.",
  },
  {
    question:
      "How do university campus builders coordinate multi-building masterplans across academic, research, and residential zones?",
    answer:
      "University campus builders synchronize geotechnical surveys, road corridors, stormwater gradients, DI water loops, substations, and STP networks before foundations start. Assigning dedicated supervision teams alongside academic calendar locked school civil and plumbing contractors, a school construction company India, turnkey K-12 school and institutional building contractors India, and our hostel construction contractor keeps every zone unified.",
  },
  {
    question:
      "What engineering specifications should a hostel construction contractor prioritize for student safety and wet-area longevity?",
    answer:
      "An experienced hostel construction contractor prioritizes leak-free sunken slabs, ponding-tested membranes, solar hot-water loops, accessible vertical shafts, and anti-skid tiles with epoxy grout. Backed by academic calendar locked school civil and plumbing contractors, a school construction company India, university campus builders, and turnkey K-12 school and institutional building contractors India, every residence meets fire and welfare benchmarks.",
  },
  {
    question:
      "Does Aamira Infraventure have completed educational project experience in India?",
    answer:
      "Yes. Aamira Infraventure (evolved from MR Infratech Projects, Est. 2018) completed civil and plumbing works at Seth MR Jaipuriya School, Gomati Nagar, Lucknow, for Raj Wood Interior Ltd. That real proof backs our role as a school construction company India, university campus builders, hostel construction contractor, turnkey K-12 school and institutional building contractors India, and academic calendar locked school civil and plumbing contractors.",
  },
  {
    question:
      "How do you manage science laboratory drainage, gas piping, and acoustic classroom comfort during construction?",
    answer:
      "Academic calendar locked school civil and plumbing contractors isolate chemistry lab waste in acid-resistant lines routed to dilution traps, while fume exhaust and UPS earthing sit inside planned chases. For quiet teaching spaces, turnkey K-12 school and institutional building contractors India, university campus builders, and our school construction company India pair dense partitions with acoustic ceilings and insulated drainpipes—standards shared by our hostel construction contractor crew.",
  },
  {
    question:
      "Which structural codes and statutory checklists guide your school and university builds?",
    answer:
      "Our institutional builds follow IS 456, IS 1893 Zone-IV ductile detailing, IS 875 loads, IS 800 roof trusses, and NBC 2016 Group-B life-safety norms. University campus builders, turnkey K-12 school and institutional building contractors India, a school construction company India, a hostel construction contractor, and academic calendar locked school civil and plumbing contractors compile mill certificates and cube logs for CBSE, ICSE, or UGC reviews.",
  },
  {
    question:
      "Can you renovate, retrofit, or add floors to an existing operating school or hostel?",
    answer:
      "Yes. We execute wet-area upgrades, acoustic retrofits, lab conversions, and floor additions during school breaks. Operating as a hostel construction contractor, school construction company India, university campus builders, turnkey K-12 school and institutional building contractors India, and academic calendar locked school civil and plumbing contractors, we barricade work zones and restore utilities before students return.",
  },
  {
    question:
      "How do trusts and institutional promoters request a technical proposal or BOQ review from Aamira Infraventure?",
    answer:
      "Promoters can submit plot location, affiliation board, block count, and opening target through the quote desk below or call SF-328, Tower A, Ansal's Corporate Plaza, Palam Vihar, Gurugram. Mr. Manish Kumar Rai and our team respond as turnkey K-12 school and institutional building contractors India, school construction company India, university campus builders, hostel construction contractor, and academic calendar locked school civil and plumbing contractors.",
  },
];

export default function SchoolsUniversitiesConstructionPage() {
  const jsonLdPayload = [
    breadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "Our Services", path: "/our-services" },
      {
        name: "Schools, Hostels & Universities Construction",
        path: PAGE_PATH,
      },
    ]),
    serviceJsonLd({
      name: "Schools, Hostels & Universities Construction",
      category: "Educational & Institutional Construction EPC",
      description:
        "Turnkey K-12 school construction company India, university campus builders, hostel construction contractor, and academic calendar locked school civil and plumbing contractors delivering NBC Group-B compliant campuses across India.",
      path: PAGE_PATH,
      image: PAGE_IMAGE,
      keywords: TARGET_KEYWORDS,
    }),
    faqJsonLd(FAQS),
  ];

  return (
    <>
      <JsonLd data={jsonLdPayload} />

      {/* ─── ACADEMIC CAMPUS MASTERPLAN HERO (Bright White & Navy) ─── */}
      <section className="relative overflow-hidden border-b border-[#e2dfd7] bg-white pt-10 pb-12 sm:pt-16 sm:pb-16 lg:pt-20 lg:pb-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(212,175,55,0.12),transparent_48%),linear-gradient(to_right,rgba(11,34,73,0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgba(11,34,73,0.035)_1px,transparent_1px)] bg-[size:auto,44px_44px,44px_44px]"
        />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex flex-wrap items-center gap-2 text-xs font-medium text-slate-600"
          >
            <Link href="/" className="transition-colors hover:text-[#0b2249]">
              Home
            </Link>
            <span className="text-[#d4af37]">/</span>
            <Link
              href="/our-services"
              className="transition-colors hover:text-[#0b2249]"
            >
              Our Services
            </Link>
            <span className="text-[#d4af37]">/</span>
            <span className="font-semibold text-[#0b2249]">
              Schools, Hostels &amp; Universities Construction
            </span>
          </nav>

          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Hero Copy */}
            <div className="space-y-5 lg:col-span-7">
              <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-[#d4af37]/45 bg-[#f8f7f3] px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-[#0b2249]">
                <GraduationCap className="h-3.5 w-3.5 text-[#9a6e04]" />
                Academic Campus Masterplan • NBC 2016 Group-B
              </div>

              <h1 className="font-display text-3xl font-semibold leading-[1.12] tracking-tight text-[#0b2249] sm:text-5xl lg:text-[3.35rem]">
                School Construction Company India &amp;{" "}
                <span className="text-[#9a6e04]">
                  University Campus Builders
                </span>
              </h1>

              <p className="max-w-2xl text-sm leading-relaxed text-slate-700 sm:text-base sm:leading-7">
                Aamira Infraventure Private Limited is a Pan-India{" "}
                
                  school construction company India
                {" "}
                trusted by educational trusts, K-12 chains, and higher-education
                promoters looking for disciplined{" "}
                
                  university campus builders
                {" "}
                and a dependable{" "}
                
                  hostel construction contractor
                
                . Operating from our corporate headquarters in Gurugram with a
                50+ member permanent engineering and site workforce, we execute
                as{" "}
                
                  turnkey K-12 school and institutional building contractors
                  India
                {" "}
                and{" "}
                
                  academic calendar locked school civil and plumbing contractors
                
                —engineered so every classroom, science lab, dining hall, and
                student dormitory opens ready for affiliation inspection before
                the bell rings.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href="#academic-quote"
                  className="inline-flex h-11 items-center gap-2 rounded-full bg-[#0b2249] px-6 text-xs font-bold uppercase tracking-wider text-white shadow-lg shadow-[#0b2249]/20 transition-transform hover:scale-[1.02] hover:bg-[#163870] sm:text-sm"
                >
                  Plan Your Campus Schedule
                  <ArrowRight className="h-4 w-4 text-[#e6c86b]" />
                </a>
                <a
                  href={COMPANY.phoneHref}
                  className="inline-flex h-11 items-center gap-2 rounded-full border border-[#0b2249]/25 bg-[#f8f7f3] px-5 text-xs font-bold text-[#0b2249] transition-colors hover:border-[#d4af37] hover:bg-white sm:text-sm"
                >
                  <Phone className="h-4 w-4 text-[#9a6e04]" />
                  {COMPANY.phoneDisplay}
                </a>
              </div>

              {/* Compact Trust Strip */}
              <div className="grid grid-cols-2 gap-3 pt-3 sm:grid-cols-4">
                {[
                  { label: "Heritage", val: "Est. 2018" },
                  { label: "Leadership", val: "14+ Years" },
                  { label: "Team Strength", val: "50+ Permanent" },
                  { label: "School Proof", val: "Lucknow (UP)" },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-xl border border-[#e2dfd7] bg-[#f8f7f3] px-3.5 py-2.5"
                  >
                    <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                      {stat.label}
                    </div>
                    <div className="font-display text-sm font-semibold text-[#0b2249] sm:text-base">
                      {stat.val}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Hero Visual Card */}
            <div className="lg:col-span-5">
              <div className="relative rounded-3xl border border-[#e2dfd7] bg-white p-2.5 shadow-2xl shadow-[#0b2249]/10">
                <ArchitecturalFrame
                  src={PAGE_IMAGE}
                  alt="Modern school and university building exterior delivered by Aamira Infraventure"
                  priority
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="aspect-[4/3] w-full rounded-2xl"
                />
                <div className="mt-3 rounded-2xl bg-[#0b2249] p-4 text-white">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#e6c86b]">
                        Completed Institutional Proof
                      </p>
                      <p className="mt-0.5 font-display text-base font-semibold">
                        Seth MR Jaipuriya School
                      </p>
                      <p className="text-xs text-slate-300">
                        Civil &amp; Plumbing • Gomati Nagar, Lucknow • Raj Wood
                        Interior Ltd.
                      </p>
                    </div>
                    <span className="shrink-0 rounded-full border border-[#d4af37]/50 bg-[#d4af37]/15 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#e6c86b]">
                      Completed
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ─── ACADEMIC MILESTONE CALENDAR BAR ─── */}
          <div className="mt-12 rounded-3xl border border-[#0b2249]/15 bg-[#f8f7f3] p-5 sm:p-7">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <CalendarClock className="h-5 w-5 text-[#9a6e04]" />
                <h2 className="font-display text-lg font-semibold text-[#0b2249] sm:text-xl">
                  Academic Milestone Calendar Bar
                </h2>
              </div>
              <span className="rounded-full bg-[#0b2249] px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#e6c86b]">
                Zero-Slip Session Readiness
              </span>
            </div>

            <div className="grid gap-4 md:grid-cols-4">
              {ACADEMIC_MILESTONES.map((step, idx) => (
                <div
                  key={step.phase}
                  className="relative flex flex-col justify-between rounded-2xl border border-[#e2dfd7] bg-white p-4 shadow-sm"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#0b2249] font-display text-xs font-bold text-[#e6c86b]">
                        {step.phase}
                      </span>
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-[#9a6e04]">
                        {step.window}
                      </span>
                    </div>
                    <h3 className="mt-3 font-display text-base font-semibold text-[#0b2249]">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-slate-600">
                      {step.summary}
                    </p>
                  </div>
                  <div className="mt-4 border-t border-[#e2dfd7] pt-2.5 text-[11px] font-semibold text-[#0b2249]">
                    <span className="text-[#9a6e04]">Gate {idx + 1}:</span>{" "}
                    {step.gate}
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-4 text-xs leading-6 text-slate-600">
              Each milestone gate requires sign-off from{" "}
              
                turnkey K-12 school and institutional building contractors India
              
              ,{" "}
              
                academic calendar locked school civil and plumbing contractors
              
              , and our hostel construction contractor desk so
              trustees hold clear schedule certainty across Q1 through Q4.
            </p>
          </div>
        </div>
      </section>

      {/* ─── SECTION JUMP BAR ─── */}
      <div className="border-b border-[#e2dfd7] bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="no-scrollbar flex gap-2 overflow-x-auto py-3 text-xs font-semibold text-[#0b2249]">
            {[
              { href: "#overview", label: "Institutional Brief" },
              { href: "#zone-matrix", label: "Campus Zone Matrix" },
              { href: "#lucknow-proof", label: "Lucknow Proof" },
              { href: "#nbc-safety", label: "NBC Group-B Checklist" },
              { href: "#affiliation", label: "CBSE / ICSE / UGC" },
              { href: "#plumbing-acoustics", label: "Plumbing & Acoustics" },
              { href: "#hostel-durability", label: "Hostel Durability" },
              { href: "#execution-model", label: "Execution & EHS" },
              { href: "#faqs", label: "FAQs" },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="shrink-0 rounded-full border border-[#e2dfd7] bg-[#f8f7f3] px-3.5 py-1.5 transition-colors hover:border-[#d4af37] hover:bg-[#0b2249] hover:text-white"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* ─── SECTION 1: INSTITUTIONAL OVERVIEW ─── */}
      <section id="overview" className="bg-[#f8f7f3] py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            <GsapReveal className="space-y-5 lg:col-span-8">
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#9a6e04]">
                <Building2 className="h-3.5 w-3.5" />
                Pan-India Educational EPC
              </span>
              <h2 className="font-display text-2xl font-semibold text-[#0b2249] sm:text-4xl">
                Built Around Admissions, Affiliation Audits, and Multi-Decade
                Student Safety
              </h2>
              <BlueprintRule />
              <div className="space-y-4 text-sm leading-7 text-slate-700 sm:text-[15px]">
                <p>
                  Educational infrastructure follows a calendar that commercial
                  real estate rarely faces: students arrive on opening morning
                  whether the contractor is ready or not. That unforgiving
                  deadline is why progressive trusts retain an experienced{" "}
                  school construction company India rather than
                  splitting excavation, RCC framing, laboratory exhaust,
                  waterproofing, and interior finishes across disconnected local
                  vendors. At Aamira Infraventure Private Limited, every
                  campus schedule begins with statutory inspections, board
                  affiliation timelines, safe drop-off geometry, and utility
                  load balancing.
                </p>
                <p>
                  Evolved from MR Infratech Projects (established in 2018) and
                  headquartered at Ansal's Corporate Plaza in Palam Vihar in Gurugram,
                  Haryana, Aamira Infraventure operates under CIN{" "}
                  <span className="font-mono text-xs text-[#0b2249]">
                    U42909HR2026PTC140790
                  </span>{" "}
                  with leadership bringing over 14 years of hands-on civil,
                  structural steel, and turnkey infrastructure experience. As{" "}
                  
                    turnkey K-12 school and institutional building contractors
                    India
                  
                  , our teams understand that primary classrooms, robotics
                  studios, tiered libraries, and boarding wings demand distinct
                  structural spans, acoustic treatment, sanitary fixture
                  densities, and fire-exit geometry.
                </p>
                <p>
                  When a college foundation or private university scales beyond
                  a single academic block, coordination risk multiplies sharply.
                  Reliable university campus builders treat the
                  masterplan as an interconnected engineering organism: road
                  sub-bases carry fire tenders and school buses without rutting;
                  ductile iron water mains deliver stable pressure during peak
                  breaks; stormwater drains recharge groundwater wells; and
                  underground electrical ducts anticipate solar rooftops and
                  future research wings. Hiring unified{" "}
                  
                    academic calendar locked school civil and plumbing
                    contractors
                  {" "}
                  eliminates finger-pointing between the mason, structural
                  engineer, and MEP supervisor when hidden chases cross beams or
                  sunken slabs require ponding clearance.
                </p>
                <p>
                  Equally critical is residential quality on boarding campuses.
                  An accountable hostel construction contractor{" "}
                  builds dormitories that stay dry through repeated monsoons,
                  deliver consistent hot water during winter morning peaks,
                  resist scuffing across busy corridors, and safeguard student
                  welfare through controlled stairwells and fire-rated doors.
                  Whether an institution needs a single primary wing, a
                  residential boarding tower, or a full-scale collegiate
                  masterplan across Delhi NCR, Uttar Pradesh, Haryana,
                  Rajasthan, Gujarat, Bihar, or Pan-India corridors, our{" "}
                  school construction company India framework
                  aligns engineering integrity with on-time handover.
                </p>
              </div>
            </GsapReveal>

            {/* Right Sidebar Fact Sheet */}
            <aside className="space-y-5 lg:col-span-4">
              <div className="rounded-2xl border border-[#0b2249]/15 bg-[#0b2249] p-6 text-white shadow-xl">
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#e6c86b]">
                  Corporate Credentials
                </p>
                <h3 className="mt-2 font-display text-xl font-semibold">
                  Aamira Infraventure Pvt. Ltd.
                </h3>
                <ul className="mt-4 space-y-3 text-xs leading-relaxed text-slate-200">
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#d4af37]" />
                    <span>
                      Evolved from MR Infratech Projects (Est. 2018); CIN
                      U42909HR2026PTC140790.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#d4af37]" />
                    <span>
                      Led by Founder &amp; Director Mr. Manish Kumar Rai (14+
                      years civil &amp; PEB execution).
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#d4af37]" />
                    <span>
                      50+ member permanent workforce of engineers, supervisors,
                      foremen, and technicians.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#d4af37]" />
                    <span>
                      Corporate HQ: SF-328, Tower A, Ansal's Corporate Plaza, Palam Vihar, Gurugram, Haryana – 122017.
                    </span>
                  </li>
                </ul>
                <div className="mt-5 rounded-xl border border-[#d4af37]/30 bg-white/5 p-3.5 text-xs text-[#e6c86b]">
                  Serving as dependable{" "}
                  university campus builders,{" "}
                  hostel construction contractor,{" "}
                  school construction company India,{" "}
                  
                    turnkey K-12 school and institutional building contractors
                    India
                  
                  , and{" "}
                  
                    academic calendar locked school civil and plumbing
                    contractors
                  
                  .
                </div>
              </div>

              <div className="rounded-2xl border border-[#e2dfd7] bg-white p-6">
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#9a6e04]">
                  Why Trusts Choose Unified EPC
                </p>
                <div className="mt-3 space-y-3 text-xs leading-relaxed text-slate-700">
                  <p>
                    Splitting civil and plumbing tenders often creates delayed
                    slab sleeves, leaking toilet risers, and finger-pointing
                    before CBSE or ICSE visits. Retaining{" "}
                    
                      academic calendar locked school civil and plumbing
                      contractors
                    {" "}
                    keeps structural casting, waterproofing, and pipe testing
                    under one accountable site engineer.
                  </p>
                  <p>
                    Across every campus block, our{" "}
                    school construction company India protocol
                    tracks cube tests, bar-bending approvals, plumbing pressure
                    logs, and NBC Group-B egress checks inside one audit-ready
                    handover dossier.
                  </p>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <GoldSwooshDivider />

      {/* ─── SECTION 2: CAMPUS ZONE MATRIX ─── */}
      <section id="zone-matrix" className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <GsapReveal className="max-w-3xl space-y-3">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#9a6e04]">
              <Layers className="h-3.5 w-3.5" />
              Masterplan Engineering Matrix
            </span>
            <h2 className="font-display text-2xl font-semibold text-[#0b2249] sm:text-4xl">
              Campus Zone Matrix: From Primary Blocks to Hostels &amp; Sports
              Courts
            </h2>
            <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
              Every zone inside an educational campus experiences distinct live
              loads, footfall rhythms, moisture exposures, and acoustic rules.
              Below is the technical specification matrix applied by Aamira
              Infraventure as{" "}
              
                turnkey K-12 school and institutional building contractors India
              
              , experienced university campus builders, and a
              full-scope hostel construction contractor.
            </p>
          </GsapReveal>

          <div className="mt-8 overflow-x-auto rounded-2xl border border-[#e2dfd7] shadow-sm">
            <table className="w-full min-w-[820px] border-collapse text-left text-xs sm:text-sm">
              <thead>
                <tr className="bg-[#0b2249] text-white">
                  <th className="px-4 py-3.5 font-display font-semibold">
                    Campus Zone
                  </th>
                  <th className="px-4 py-3.5 font-display font-semibold">
                    Structural System
                  </th>
                  <th className="px-4 py-3.5 font-display font-semibold">
                    Interior Finishes
                  </th>
                  <th className="px-4 py-3.5 font-display font-semibold">
                    MEP &amp; Environment
                  </th>
                  <th className="px-4 py-3.5 font-display font-semibold">
                    Life Safety
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e2dfd7] bg-white">
                {CAMPUS_ZONES.map((row, idx) => (
                  <tr
                    key={row.zone}
                    className={idx % 2 === 1 ? "bg-[#f8f7f3]/70" : "bg-white"}
                  >
                    <td className="px-4 py-4 align-top">
                      <div className="font-display font-semibold text-[#0b2249]">
                        {row.zone}
                      </div>
                      <div className="mt-1 text-[11px] leading-snug text-slate-600">
                        {row.role}
                      </div>
                    </td>
                    <td className="px-4 py-4 align-top text-slate-700">
                      {row.structure}
                    </td>
                    <td className="px-4 py-4 align-top text-slate-700">
                      {row.finishes}
                    </td>
                    <td className="px-4 py-4 align-top text-slate-700">
                      {row.mep}
                    </td>
                    <td className="px-4 py-4 align-top text-slate-700">
                      {row.safety}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Deep Zone Engineering Subsections */}
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <div className="rounded-2xl border border-[#e2dfd7] bg-[#f8f7f3] p-6">
              <h3 className="font-display text-lg font-semibold text-[#0b2249]">
                Primary &amp; Senior Academic Wings
              </h3>
              <p className="mt-2.5 text-xs leading-6 text-slate-700 sm:text-sm">
                Early-years wings demand wide ground-floor exits, soft outdoor
                courtyards, bright daylighting, and kid-height washbasins.
                Senior blocks require wider span beams, flexible smart-board
                power walls, and sturdy corridor dado protection. As a seasoned{" "}
                school construction company India, we place
                masonry chases and concealed conduits cleanly before plastering
                so future technology upgrades never scar fresh classrooms. Our{" "}
                
                  academic calendar locked school civil and plumbing contractors
                {" "}
                sequence window fabrication early so monsoon weather does not
                stall interior finishing.
              </p>
            </div>

            <div className="rounded-2xl border border-[#e2dfd7] bg-[#f8f7f3] p-6">
              <h3 className="font-display text-lg font-semibold text-[#0b2249]">
                Science, Robotics &amp; Computer Labs
              </h3>
              <p className="mt-2.5 text-xs leading-6 text-slate-700 sm:text-sm">
                Physics, chemistry, biology, and coding laboratories combine
                moisture, chemicals, high electrical loads, and heat dissipation.
                Specialized university campus builders cast
                corrosion-resistant floor slabs, isolate dedicated earthing pits
                for computer networks, and run separate fume-hood ducts directly
                above roof parapets. Delivering these technical rooms as{" "}
                
                  turnkey K-12 school and institutional building contractors
                  India
                {" "}
                means benches, eye-wash plumbing, LPG manifold lines, and
                emergency gas shutoffs align down to the millimeter during
                commissioning.
              </p>
            </div>

            <div className="rounded-2xl border border-[#e2dfd7] bg-[#f8f7f3] p-6">
              <h3 className="font-display text-lg font-semibold text-[#0b2249]">
                Libraries, Auditoriums &amp; Exam Halls
              </h3>
              <p className="mt-2.5 text-xs leading-6 text-slate-700 sm:text-sm">
                Multipurpose halls host annual functions, parent assemblies, and
                quiet board exams in the same week. Experienced{" "}
                university campus builders design column-free
                steel trusses or post-tensioned RCC decks, isolate heavy stack
                bookcase loads in library bays, and build acoustic vestibules
                that block exterior traffic noise. Paired with dependable{" "}
                school construction company India fire-exit
                planning, auditoriums achieve crisp sightlines, even HVAC
                distribution, and rapid crash-bar evacuation clearance.
              </p>
            </div>

            <div className="rounded-2xl border border-[#e2dfd7] bg-[#f8f7f3] p-6">
              <h3 className="font-display text-lg font-semibold text-[#0b2249]">
                Boarding Hostels &amp; Dining Mess
              </h3>
              <p className="mt-2.5 text-xs leading-6 text-slate-700 sm:text-sm">
                Student residences run twenty-four hours a day, subjecting
                showers, drains, doors, and kitchen exhausts to relentless wear.
                A specialized hostel construction contractor{" "}
                engineers separate clean-water supply loops, solar hot-water
                headers, heavy-duty mess grease interceptors, and quiet study
                lounges separated from recreation zones. When{" "}
                
                  academic calendar locked school civil and plumbing contractors
                {" "}
                execute hostel plumbing stacks alongside core masonry, leaks and
                damp ceiling stains are eliminated before the first boarding
                batch unpacks.
              </p>
            </div>

            <div className="rounded-2xl border border-[#e2dfd7] bg-[#f8f7f3] p-6">
              <h3 className="font-display text-lg font-semibold text-[#0b2249]">
                Sports Courts, Playgrounds &amp; Tracks
              </h3>
              <p className="mt-2.5 text-xs leading-6 text-slate-700 sm:text-sm">
                Outdoor courts fail prematurely when sub-bases lack compaction
                or edge drainage slopes pool monsoon water. Dedicated{" "}
                
                  turnkey K-12 school and institutional building contractors
                  India
                {" "}
                compact granular sub-bases to engineering density, crown surface
                gradients smoothly toward perimeter drains, and finish courts
                with UV-stable acrylic or cushioned surfacing. Our{" "}
                university campus builders integrate spectator
                steps, shaded dugouts, mast lighting conduits, and drinking
                water kiosks as part of a cohesive sports precinct.
              </p>
            </div>

            <div className="rounded-2xl border border-[#e2dfd7] bg-[#f8f7f3] p-6">
              <h3 className="font-display text-lg font-semibold text-[#0b2249]">
                Admin Suites, Sick Bay &amp; Drop-Off Loops
              </h3>
              <p className="mt-2.5 text-xs leading-6 text-slate-700 sm:text-sm">
                First impressions form at the security gate, parent reception,
                and bus bay. A thoughtful{" "}
                school construction company India separates
                student bus bays from parent car drop-offs, creates ambulance
                access beside the campus sick bay, and plans shaded waiting
                plazas. Meanwhile, our{" "}
                hostel construction contractor teams coordinate
                perimeter lighting, CCTV conduit loops, and staff residences so
                safety monitoring works seamlessly from gatehouse to dormitory.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ─── SECTION 3: REAL PROOF SPOTLIGHT — LUCKNOW ─── */}
      <section
        id="lucknow-proof"
        className="relative overflow-hidden bg-blueprint-dark py-14 text-white sm:py-20"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-28 top-10 h-96 w-96 rounded-full bg-[#d4af37]/10 blur-3xl"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-7">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#d4af37]/40 bg-[#d4af37]/10 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#e6c86b]">
                <Award className="h-3.5 w-3.5" />
                Verified Project Proof Spotlight
              </span>
              <h2 className="font-display text-2xl font-semibold leading-tight sm:text-4xl">
                Seth MR Jaipuriya School, Gomati Nagar, Lucknow
              </h2>
              <p className="text-sm font-medium text-[#e6c86b]">
                Client: Raj Wood Interior Ltd. • Scope: Institutional Civil
                &amp; Plumbing Works • Status: Completed
              </p>
              <div className="space-y-4 text-sm leading-7 text-slate-300">
                <p>
                  Real execution outranks generic brochures every time. In
                  Gomati Nagar, Lucknow, Aamira Infraventure delivered
                  institutional civil and plumbing works for{" "}
                  
                    Seth MR Jaipuriya School
                  {" "}
                  in partnership with{" "}
                  <strong className="text-white">Raj Wood Interior Ltd.</strong>
                  . That completed school engagement demonstrates precisely how{" "}
                  
                    academic calendar locked school civil and plumbing
                    contractors
                  {" "}
                  operate inside demanding institutional timelines: tight
                  line-and-level tolerances, concealed plumbing pressure checks,
                  moisture-protected wet cores, and clean finish interfaces
                  ready for interior joinery.
                </p>
                <p>
                  Working closely with specialist interior teams proved our
                  coordination strength as a reliable{" "}
                  
                    school construction company India
                  
                  . Masonry openings, dado alignments, floor-trap levels,
                  sanitary mounting frames, and concealed supply valves were
                  handed over without rework delays—protecting the school
                  opening calendar while setting a durable baseline for heavy
                  daily student traffic.
                </p>
                <p>
                  Beyond Lucknow, Raj Wood Interior also trusted our civil
                  precision for the{" "}
                  <strong className="text-white">
                    HSBC Bank Vault Room in Lajpat Nagar, New Delhi
                  </strong>
                  , underscoring our structural accountability. Together with
                  our completed hospitals, municipal DI water pipeline, and
                  superflat warehouse flooring, these verifiable assignments
                  give institutional promoters concrete proof when selecting{" "}
                  
                    turnkey K-12 school and institutional building contractors
                    India
                  
                  , dedicated{" "}
                  
                    university campus builders
                  
                  , or a dependable{" "}
                  
                    hostel construction contractor
                  
                  .
                </p>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-3xl border border-[#d4af37]/30 bg-white/5 p-6 backdrop-blur-sm">
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#e6c86b]">
                  Cross-Sector Execution Portfolio
                </p>
                <div className="mt-4 space-y-3">
                  {REAL_PROOF_LINKS.map((proj) => (
                    <div
                      key={proj.name}
                      className="rounded-xl border border-white/10 bg-[#061124]/70 p-3.5"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="font-display text-sm font-semibold text-white">
                          {proj.name}
                        </div>
                        <span className="shrink-0 rounded-full border border-[#d4af37]/35 bg-[#d4af37]/10 px-2 py-0.5 text-[10px] font-semibold text-[#e6c86b]">
                          {proj.status}
                        </span>
                      </div>
                      <div className="mt-0.5 flex items-center gap-1 text-[11px] text-slate-400">
                        <MapPin className="h-3 w-3 text-[#d4af37]" />
                        {proj.location}
                      </div>
                      <div className="mt-1 text-[11px] text-slate-300">
                        {proj.scope}
                      </div>
                      <p className="mt-1 text-[11px] leading-snug text-slate-400">
                        {proj.note}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── SECTION 4: NBC GROUP-B SAFETY CHECKLIST ─── */}
      <section id="nbc-safety" className="bg-[#f8f7f3] py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <GsapReveal className="max-w-3xl space-y-3">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#9a6e04]">
              <Flame className="h-3.5 w-3.5" />
              Life Safety &amp; Fire Readiness
            </span>
            <h2 className="font-display text-2xl font-semibold text-[#0b2249] sm:text-4xl">
              NBC 2016 Group-B Educational Fire, Staircase &amp; Ramp Safety
              Checklist
            </h2>
            <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
              Under India&apos;s National Building Code (NBC 2016), schools,
              colleges, and educational assembly blocks fall under Group-B
              occupancy with elevated life-safety mandates. Every{" "}
              school construction company India and{" "}
              university campus builders team must embed these
              eight engineering controls directly into structural drawings
              before foundation concrete begins.
            </p>
          </GsapReveal>

          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {NBC_CHECKLIST.map((item) => (
              <div
                key={item.title}
                className="flex flex-col rounded-2xl border border-[#e2dfd7] bg-white p-5 shadow-sm transition-colors hover:border-[#d4af37]"
              >
                <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-wider text-[#9a6e04]">
                  <ShieldCheck className="h-4 w-4 text-[#0b2249]" />
                  {item.code}
                </div>
                <h3 className="mt-3 font-display text-base font-semibold text-[#0b2249]">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs leading-6 text-slate-600">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-8 rounded-2xl border border-[#0b2249]/15 bg-white p-6 text-sm leading-7 text-slate-700 sm:p-8">
            <h3 className="font-display text-lg font-semibold text-[#0b2249]">
              Integrating Fire NOC Readiness Into Civil Sequencing
            </h3>
            <p className="mt-2">
              Far too many educational campuses delay their first admission
              cycle because fire-tank waterproofing, hydrant ring trenching, or
              staircase lobby pressurization shafts were treated as late
              afterthoughts. By deploying{" "}
              
                academic calendar locked school civil and plumbing contractors
              
              , Aamira Infraventure casts static fire water reservoirs during
              Q1 plinth work, positions sleeve openings inside shear walls
              before concrete pours, and coordinates wet-riser pressure testing
              simultaneously with domestic plumbing stacks.
            </p>
              <p className="mt-3 text-sm leading-7 text-slate-700">
                That disciplined integration keeps{" "}
                
                  turnkey K-12 school and institutional building contractors
                  India
                {" "}
                aligned with local fire directorates and municipal building
                bylaws. Whether constructing a compact city school block as a{" "}
                school construction company India, advising on
                multi-wing expansion as{" "}
                university campus builders, coordinating wet
                risers via{" "}
                
                  academic calendar locked school civil and plumbing contractors
                
                , or serving as the primary{" "}
                hostel construction contractor for multi-storey
                student residences, clear escape geometry, fire-stopping seals,
                and illuminated signage stay non-negotiable from day one.
              </p>
          </div>
        </div>
      </section>

      {/* ─── SECTION 5: CBSE / ICSE / UGC READINESS GUIDE ─── */}
      <section id="affiliation" className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <GsapReveal className="max-w-3xl space-y-3">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#9a6e04]">
              <Sun className="h-3.5 w-3.5" />
              Statutory &amp; Board Affiliation Guide
            </span>
            <h2 className="font-display text-2xl font-semibold text-[#0b2249] sm:text-4xl">
              CBSE, ICSE &amp; UGC Structural, Daylight &amp; Ventilation
              Readiness Guide
            </h2>
            <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
              Affiliation inspectors inspect far more than painted walls. They
              measure classroom volume, laboratory readiness, cross-ventilation,
              washroom ratios, fire clearances, and structural safety logs. Our{" "}
              school construction company India engineers and{" "}
              university campus builders build inspection
              readiness straight into the structural shell.
            </p>
          </GsapReveal>

          <div className="mt-8 grid gap-6 lg:grid-cols-3">
            {AFFILIATION_GUIDES.map((guide) => {
              const Icon = guide.icon;
              return (
                <article
                  key={guide.board}
                  className="flex flex-col rounded-2xl border border-[#e2dfd7] bg-[#f8f7f3] p-6"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#0b2249] text-[#e6c86b]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-display text-lg font-semibold text-[#0b2249]">
                        {guide.board}
                      </h3>
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-[#9a6e04]">
                        {guide.focus}
                      </p>
                    </div>
                  </div>
                  <ul className="mt-5 space-y-3 text-xs leading-6 text-slate-700 sm:text-sm">
                    {guide.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-2.5">
                        <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-[#9a6e04]" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-[#e2dfd7] bg-white p-6">
              <h3 className="font-display text-lg font-semibold text-[#0b2249]">
                Passive Daylight &amp; Cross-Ventilation Engineering
              </h3>
              <p className="mt-2.5 text-sm leading-7 text-slate-700">
                Indian classrooms face intense summer solar gain and humid
                monsoon spells. Competent{" "}
                
                  turnkey K-12 school and institutional building contractors
                  India
                {" "}
                orient long facades to capture soft north daylight while using
                deep overhangs, vertical fins, and ventilated corridors to curb
                heat buildup. Operable transom windows encourage natural stack
                ventilation that lowers indoor carbon dioxide concentration and
                reduces long-term air-conditioning electricity bills. For campus
                promoters comparing bids, energy-smart envelopes built by
                experienced university campus builders,{" "}
                school construction company India engineers,
                and a disciplined hostel construction contractor{" "}
                cut operating expenses across every single academic decade.
              </p>
            </div>

            <div className="rounded-2xl border border-[#e2dfd7] bg-white p-6">
              <h3 className="font-display text-lg font-semibold text-[#0b2249]">
                Structural Stability Files &amp; Third-Party Lab Logs
              </h3>
              <p className="mt-2.5 text-sm leading-7 text-slate-700">
                Board committees and state education departments frequently
                request stamped structural stability declarations, soil test
                reports, concrete strength logs, and potable water test results.
                As a methodical{" "}
                school construction company India, Aamira
                Infraventure compiles every rebar mill certificate, 7-day and
                28-day concrete cube result, slump test register, and plumbing
                pressure certificate as construction advances. Working with
                diligent{" "}
                
                  academic calendar locked school civil and plumbing contractors
                
                ,{" "}
                
                  turnkey K-12 school and institutional building contractors
                  India
                
                , and a transparent{" "}
                hostel construction contractor ensures zero
                last-minute document scrambling before inspection day.
              </p>
            </div>
          </div>
        </div>
      </section>

      <GoldSwooshDivider />

      {/* ─── SECTION 6: PLUMBING, WATERPROOFING & ACOUSTICS ─── */}
      <section id="plumbing-acoustics" className="bg-[#f8f7f3] py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <GsapReveal className="max-w-3xl space-y-3">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#9a6e04]">
              <Droplets className="h-3.5 w-3.5" />
              Hidden Systems That Define Lifespan
            </span>
            <h2 className="font-display text-2xl font-semibold text-[#0b2249] sm:text-4xl">
              Institutional Plumbing, Waterproofing &amp; Acoustic Classroom
              Guide
            </h2>
            <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
              School maintenance budgets are rarely broken by exterior paint;
              they are drained by leaking sunken slabs, choked washroom stacks,
              noisy echoing classrooms, and failing hot-water headers. This
              engineering guide details how{" "}
              
                academic calendar locked school civil and plumbing contractors
              {" "}
              protect your capital asset before finishes cover the walls.
            </p>
          </GsapReveal>

          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {PLUMBING_ACOUSTIC_MODULES.map((mod) => (
              <div
                key={mod.title}
                className="rounded-2xl border border-[#e2dfd7] bg-white p-6 shadow-sm"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full bg-[#0b2249]/5 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#0b2249]">
                    {mod.tag}
                  </span>
                  {mod.tag.includes("Acoustic") ? (
                    <Volume2 className="h-4 w-4 text-[#9a6e04]" />
                  ) : (
                    <Droplets className="h-4 w-4 text-[#9a6e04]" />
                  )}
                </div>
                <h3 className="mt-3 font-display text-lg font-semibold text-[#0b2249]">
                  {mod.title}
                </h3>
                <p className="mt-2.5 text-xs leading-6 text-slate-700 sm:text-sm">
                  {mod.body}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-8 rounded-2xl border border-[#e2dfd7] bg-white p-6 sm:p-8">
            <h3 className="font-display text-lg font-semibold text-[#0b2249]">
              Rainwater Harvesting, DI Trunk Lines &amp; Campus Sustainability
            </h3>
            <p className="mt-3 text-sm leading-7 text-slate-700">
              Large academic roofs and paved assembly plazas generate massive
              monsoon runoff that can either flood perimeter roads or replenish
              deep campus aquifers. Drawing directly from our completed 100mm
              ductile iron (DI) water pipeline experience under the Jal Jeevan
              Mission in Faridabad for Sarvo Technologies, Aamira Infraventure
              executes campus-wide trunk water loops, silt-trap chambers, and
              percolation recharge pits as part of our{" "}
              
                turnkey K-12 school and institutional building contractors India
              {" "}
              mandate. Dedicated university campus builders and{" "}
              school construction company India engineers tie
              treated STP greywater directly into landscape irrigation lines,
              reducing municipal freshwater dependency across expansive grounds
              and high-occupancy residential hostels built with our{" "}
              hostel construction contractor specialists.
            </p>
          </div>

          <div className="mt-10">
            <h3 className="font-display text-xl font-semibold text-[#0b2249] sm:text-2xl">
              Institutional Material &amp; MEP Specification Baseline
            </h3>
            <p className="mt-2 text-sm text-slate-600">
              Core building standards upheld by{" "}
              
                turnkey K-12 school and institutional building contractors India
              
              ,{" "}
              
                academic calendar locked school civil and plumbing contractors
              
              , a school construction company India,{" "}
              university campus builders, and our{" "}
              hostel construction contractor team.
            </p>
            <div className="mt-4 overflow-x-auto rounded-2xl border border-[#e2dfd7] shadow-sm">
              <table className="w-full min-w-[760px] border-collapse text-left text-xs">
                <thead>
                  <tr className="bg-[#0b2249] text-white">
                    <th className="px-4 py-3 font-display font-semibold">Element</th>
                    <th className="px-4 py-3 font-display font-semibold">Technical Specification</th>
                    <th className="px-4 py-3 font-display font-semibold">Accountability &amp; Scope</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#e2dfd7] bg-white">
                  {MATERIAL_SPECS.map((row, idx) => (
                    <tr key={row.element} className={idx % 2 === 1 ? "bg-[#f8f7f3]/70" : "bg-white"}>
                      <td className="px-4 py-3 font-semibold text-[#0b2249]">{row.element}</td>
                      <td className="px-4 py-3 text-slate-700">{row.spec}</td>
                      <td className="px-4 py-3 text-slate-700">{row.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-xs leading-6 text-slate-600">
              Every material batch is sampled prior to pour or installation by{" "}
              
                academic calendar locked school civil and plumbing contractors
              
              , inspected jointly with{" "}
              
                turnkey K-12 school and institutional building contractors India
              
              , and logged for trustee sign-off across{" "}
              school construction company India,{" "}
              university campus builders, and{" "}
              hostel construction contractor wings—confirming
              consistent specification integrity expected from{" "}
              
                turnkey K-12 school and institutional building contractors India
              {" "}
              and{" "}
              
                academic calendar locked school civil and plumbing contractors
              
              .
            </p>
          </div>
        </div>
      </section>

      {/* ─── SECTION 7: HOSTEL OCCUPANCY & WET-AREA DURABILITY TABLE ─── */}
      <section id="hostel-durability" className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <GsapReveal className="max-w-3xl space-y-3">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#9a6e04]">
              <HeartPulse className="h-3.5 w-3.5" />
              Residential Campus Standards
            </span>
            <h2 className="font-display text-2xl font-semibold text-[#0b2249] sm:text-4xl">
              Hostel Occupancy &amp; Wet-Area Durability Table
            </h2>
            <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
              Residential boarding infrastructure demands hotel-grade plumbing
              reliability paired with institutional-grade toughness. Selecting a
              specialized hostel construction contractor ensures
              dormitories, dining halls, and laundries resist moisture, impact,
              and round-the-clock occupancy without annual strip-out repairs.
            </p>
          </GsapReveal>

          <div className="mt-8 overflow-x-auto rounded-2xl border border-[#e2dfd7] shadow-sm">
            <table className="w-full min-w-[820px] border-collapse text-left text-xs sm:text-sm">
              <thead>
                <tr className="bg-[#0b2249] text-white">
                  <th className="px-4 py-3.5 font-display font-semibold">
                    Hostel Space
                  </th>
                  <th className="px-4 py-3.5 font-display font-semibold">
                    Occupancy Pattern
                  </th>
                  <th className="px-4 py-3.5 font-display font-semibold">
                    Flooring Spec
                  </th>
                  <th className="px-4 py-3.5 font-display font-semibold">
                    Wet-Core Engineering
                  </th>
                  <th className="px-4 py-3.5 font-display font-semibold">
                    Ventilation &amp; Durability
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e2dfd7]">
                {HOSTEL_DURABILITY_TABLE.map((row, idx) => (
                  <tr
                    key={row.space}
                    className={idx % 2 === 1 ? "bg-[#f8f7f3]/70" : "bg-white"}
                  >
                    <td className="px-4 py-4 align-top font-display font-semibold text-[#0b2249]">
                      {row.space}
                    </td>
                    <td className="px-4 py-4 align-top text-slate-700">
                      {row.occupancy}
                    </td>
                    <td className="px-4 py-4 align-top text-slate-700">
                      {row.flooring}
                    </td>
                    <td className="px-4 py-4 align-top text-slate-700">
                      {row.wetCore}
                    </td>
                    <td className="px-4 py-4 align-top text-slate-700">
                      <div>{row.ventilation}</div>
                      <div className="mt-1 text-[11px] font-medium text-[#9a6e04]">
                        {row.durability}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-[#e2dfd7] bg-[#f8f7f3] p-6">
              <h3 className="font-display text-lg font-semibold text-[#0b2249]">
                Welfare, Zoning &amp; Maintenance Access
              </h3>
              <p className="mt-2.5 text-sm leading-7 text-slate-700">
                Modern residential institutions balance privacy, supervision,
                and fast maintenance. An experienced{" "}
                hostel construction contractor places dedicated
                plumbing shafts outside student bedrooms so technicians can
                service valves, traps, or hot-water loops without disrupting
                exams. Senior wings built by{" "}
                university campus builders separate recreation
                rooms from reading lounges and isolate warden suites near stair
                landings—backed by a reliable{" "}
                school construction company India,{" "}
                
                  turnkey K-12 school and institutional building contractors
                  India
                
                , and{" "}
                
                  academic calendar locked school civil and plumbing contractors
                
                .
              </p>
            </div>
            <div className="rounded-2xl border border-[#e2dfd7] bg-[#f8f7f3] p-6">
              <h3 className="font-display text-lg font-semibold text-[#0b2249]">
                Anti-Damp Envelope &amp; Hygiene Assurance
              </h3>
              <p className="mt-2.5 text-sm leading-7 text-slate-700">
                Mold and peeling plaster erode student health and institutional
                reputation fast. Working as{" "}
                
                  academic calendar locked school civil and plumbing contractors
                {" "}
                and a trusted hostel construction contractor,
                our finishing crews pair recessed drip grooves on window chajjas
                with elastomeric exterior coats and epoxy-grouted wet walls.
                Across every wing from a premier{" "}
                school construction company India,{" "}
                university campus builders, and{" "}
                
                  turnkey K-12 school and institutional building contractors
                  India
                
                , waterproofing tests finish before a single tile closes the
                slab.
              </p>
            </div>
          </div>

          {/* ─── QA/QC TESTING LEDGER ─── */}
          <div className="mt-12">
            <h3 className="font-display text-xl font-semibold text-[#0b2249] sm:text-2xl">
              Institutional QA/QC Testing &amp; Sign-Off Ledger
            </h3>
            <p className="mt-2 text-sm text-slate-600">
              Audit checkpoints enforced across every campus delivered by a{" "}
              school construction company India,{" "}
              university campus builders, and{" "}
              hostel construction contractor.
            </p>
            <div className="mt-5 overflow-x-auto rounded-2xl border border-[#e2dfd7] shadow-sm">
              <table className="w-full min-w-[780px] border-collapse text-left text-xs">
                <thead>
                  <tr className="bg-[#0b2249] text-white">
                    <th className="px-4 py-3 font-display font-semibold">Test / Inspection</th>
                    <th className="px-4 py-3 font-display font-semibold">Stage</th>
                    <th className="px-4 py-3 font-display font-semibold">Code / Standard</th>
                    <th className="px-4 py-3 font-display font-semibold">Accountable Team</th>
                    <th className="px-4 py-3 font-display font-semibold">Acceptance Gate</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#e2dfd7]">
                  {QA_QC_LEDGER.map((row, idx) => (
                    <tr key={row.test} className={idx % 2 === 1 ? "bg-[#f8f7f3]/70" : "bg-white"}>
                      <td className="px-4 py-3 font-semibold text-[#0b2249]">{row.test}</td>
                      <td className="px-4 py-3 text-slate-600">{row.stage}</td>
                      <td className="px-4 py-3 font-mono text-[11px] text-[#9a6e04]">{row.standard}</td>
                      <td className="px-4 py-3 text-slate-700">{row.owner}</td>
                      <td className="px-4 py-3 text-slate-700">{row.criteria}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* ─── RISK MITIGATION MATRIX ─── */}
          <div className="mt-10">
            <h3 className="font-display text-xl font-semibold text-[#0b2249] sm:text-2xl">
              Campus Delivery Risk &amp; Mitigation Matrix
            </h3>
            <div className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              {RISK_MATRIX.map((r) => (
                <div key={r.risk} className="rounded-2xl border border-[#e2dfd7] bg-[#f8f7f3] p-4">
                  <div className="font-display text-sm font-semibold text-[#0b2249]">{r.risk}</div>
                  <div className="mt-1 text-[11px] font-semibold text-[#9a6e04]">{r.impact}</div>
                  <p className="mt-2 text-xs leading-5 text-slate-700">{r.mitigation}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── SECTION 8: EXECUTION GOVERNANCE & LIVE-CAMPUS PHASING ─── */}
      <section id="execution-model" className="bg-[#f8f7f3] py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-6">
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#9a6e04]">
                <ClipboardCheck className="h-3.5 w-3.5" />
                Site Safety &amp; Delivery Model
              </span>
              <h2 className="font-display text-2xl font-semibold text-[#0b2249] sm:text-4xl">
                Turnkey Delivery, EHS Governance &amp; Live-Campus Expansion
              </h2>
              <p className="text-sm leading-7 text-slate-700">
                Expanding a functioning school or university brings unique
                safety responsibilities because curious students share the site
                perimeter. A disciplined{" "}
                school construction company India erects rigid
                barricading, separate construction material gates, covered
                overhead safety canopies, mandatory PPE enforcement, and strict
                noise schedules around classroom and examination timings. Our{" "}
                university campus builders and safety marshals
                enforce zero-tolerance EHS rules across lifting, scaffolding,
                bar-bending, electrical distribution, and hot-work welding.
              </p>
              <p className="text-sm leading-7 text-slate-700">
                Supported by our 50+ permanent workforce of site engineers,
                supervisors, foremen, and skilled technicians, Aamira
                Infraventure offers transparent Design-Build EPC, item-rate
                civil execution, specialized MEP/plumbing packages, and PMC
                advisory. As{" "}
                
                  turnkey K-12 school and institutional building contractors
                  India
                {" "}
                and reliable{" "}
                
                  academic calendar locked school civil and plumbing contractors
                
                , we maintain weekly progress dashboards with photo logs, steel
                reconciliation, concrete cube strength charts, and milestone
                alerts directly for school trustees and campus directors.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-6">
              {[
                {
                  icon: Users,
                  title: "50+ Permanent Crew",
                  desc: "Consistent engineering supervision from excavation to handover—never unvetted ad-hoc labor—trusted by trustees hiring a school construction company India.",
                },
                {
                  icon: Wrench,
                  title: "Single-Window MEP",
                  desc: "Plumbing, firefighting, STP, rainwater harvesting, and electrical chases coordinated by academic calendar locked school civil and plumbing contractors.",
                },
                {
                  icon: Sparkles,
                  title: "Vacation-Window Retrofits",
                  desc: "Fast wet-core upgrades, classroom acoustic work, and lab conversions executed cleanly inside summer and winter breaks by a nimble hostel construction contractor.",
                },
                {
                  icon: ShieldCheck,
                  title: "Pan-India Reach",
                  desc: "Operating from Gurugram HQ across Delhi NCR, Haryana, UP, Rajasthan, Gujarat, Bihar, and national corridors as agile university campus builders.",
                },
              ].map((card) => {
                const Icon = card.icon;
                return (
                  <div
                    key={card.title}
                    className="rounded-2xl border border-[#e2dfd7] bg-white p-5 shadow-sm"
                  >
                    <Icon className="h-6 w-6 text-[#9a6e04]" />
                    <h3 className="mt-3 font-display text-base font-semibold text-[#0b2249]">
                      {card.title}
                    </h3>
                    <p className="mt-2 text-xs leading-6 text-slate-600">
                      {card.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Institutional Buyer Checklist Strip */}
          <div className="mt-10 rounded-3xl border border-[#0b2249]/15 bg-[#0b2249] p-6 text-white sm:p-8">
            <h3 className="font-display text-xl font-semibold text-[#e6c86b]">
              Institutional Procurement Readiness: 6 Checks Before Awarding Your
              Campus Tender
            </h3>
            <div className="mt-5 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {[
                "Verify completed institutional civil and plumbing work—such as Aamira’s Seth MR Jaipuriya School, Lucknow—before shortlisting a school construction company India.",
                "Demand a backward-linked academic milestone chart confirming Q1–Q4 handover gates from academic calendar locked school civil and plumbing contractors.",
                "Confirm NBC 2016 Group-B staircase widths, accessible ramp gradients, and static fire tank sequencing directly in BOQs prepared by turnkey K-12 school and institutional building contractors India.",
                "Review sample hostel waterproofing, ponding test, and solar hot-water recirculation protocols submitted by every bidding hostel construction contractor.",
                "Inspect masterplan stormwater slope coordination, DI water main specs, and expandable STP capacity designed by university campus builders.",
                "Ensure steel mill certificates, concrete cube registers, and structural stability files are contractually bundled inside the final handover dossier.",
              ].map((point, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-2.5 rounded-xl border border-white/10 bg-white/5 p-3.5 text-xs leading-relaxed text-slate-200"
                >
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#d4af37] text-[10px] font-bold text-[#061124]">
                    {idx + 1}
                  </span>
                  <span>{point}</span>
                </div>
              ))}
            </div>
            <p className="mt-4 text-xs leading-6 text-slate-300">
              Independent third-party auditors confirm that our{" "}
              
                turnkey K-12 school and institutional building contractors India
              {" "}
              crews never bypass reinforcement, waterproofing, or fire-exit
              checks under deadline pressure.
            </p>
          </div>

          {/* ─── HANDOVER DOSSIER GRID ─── */}
          <div className="mt-10 rounded-3xl border border-[#e2dfd7] bg-white p-6 sm:p-8">
            <h3 className="font-display text-xl font-semibold text-[#0b2249]">
              Statutory Handover Dossier &amp; Affiliation Inspection Kit
            </h3>
            <p className="mt-1.5 text-sm text-slate-600">
              Audit records compiled jointly by{" "}
              
                turnkey K-12 school and institutional building contractors India
              
              , a school construction company India,{" "}
              university campus builders, a{" "}
              hostel construction contractor, and{" "}
              
                academic calendar locked school civil and plumbing contractors
              
              .
            </p>
            <div className="mt-5 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
              {HANDOVER_DOSSIER.map((doc) => (
                <div
                  key={doc.title}
                  className="rounded-xl border border-[#e2dfd7] bg-[#f8f7f3] p-4"
                >
                  <div className="font-display text-sm font-semibold text-[#0b2249]">
                    {doc.title}
                  </div>
                  <p className="mt-1.5 text-xs leading-5 text-slate-700">
                    {doc.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Regional Corridor Notes */}
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            <div className="rounded-2xl border border-[#e2dfd7] bg-white p-5">
              <h3 className="font-display text-base font-semibold text-[#0b2249]">
                Delhi NCR &amp; Haryana Institutional Belt
              </h3>
              <p className="mt-2 text-xs leading-6 text-slate-600">
                Urban plots across Gurugram, New Delhi, Faridabad, Ghaziabad,
                and Noida require basement shoring, acoustic glazing, and
                Zone-IV frames built by a Gurugram{" "}
                school construction company India,{" "}
                
                  turnkey K-12 school and institutional building contractors
                  India
                
                , university campus builders, a{" "}
                hostel construction contractor, and{" "}
                
                  academic calendar locked school civil and plumbing contractors
                
                .
              </p>
            </div>
            <div className="rounded-2xl border border-[#e2dfd7] bg-white p-5">
              <h3 className="font-display text-base font-semibold text-[#0b2249]">
                Uttar Pradesh &amp; Rajasthan Campus Corridors
              </h3>
              <p className="mt-2 text-xs leading-6 text-slate-600">
                Building on our completed Lucknow school work, our{" "}
                university campus builders,{" "}
                
                  academic calendar locked school civil and plumbing contractors
                
                , school construction company India,{" "}
                hostel construction contractor, and{" "}
                
                  turnkey K-12 school and institutional building contractors
                  India
                {" "}
                teams deliver thermally resilient campuses across Lucknow, Kanpur,
                Jaipur, Bhiwadi, and Neemrana.
              </p>
            </div>
            <div className="rounded-2xl border border-[#e2dfd7] bg-white p-5">
              <h3 className="font-display text-base font-semibold text-[#0b2249]">
                Bihar, Gujarat &amp; Pan-India Growth Hubs
              </h3>
              <p className="mt-2 text-xs leading-6 text-slate-600">
                Proven across Aurangabad, Dehri-on-Son, and Gopalganj, we deploy{" "}
                hostel construction contractor teams,{" "}
                university campus builders,{" "}
                school construction company India engineers,{" "}
                
                  turnkey K-12 school and institutional building contractors
                  India
                
                , and{" "}
                
                  academic calendar locked school civil and plumbing contractors
                {" "}
                across East, West, Central, and South India.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ─── SECTION 9: <details> FAQ ACCORDION ─── */}
      <section id="faqs" className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <GsapReveal className="text-center">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#9a6e04]">
              <BookOpen className="h-3.5 w-3.5" />
              Trustee &amp; Promoter Desk
            </span>
            <h2 className="mt-2 font-display text-2xl font-semibold text-[#0b2249] sm:text-4xl">
              Frequently Asked Questions on School, University &amp; Hostel
              Construction
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-sm text-slate-600">
              Clear engineering guidance from Aamira Infraventure—your trusted{" "}
              school construction company India,{" "}
              university campus builders,{" "}
              hostel construction contractor,{" "}
              
                turnkey K-12 school and institutional building contractors India
              
              , and{" "}
              
                academic calendar locked school civil and plumbing contractors
              
              .
            </p>
          </GsapReveal>

          <div className="mt-8 space-y-3">
            {FAQS.map((faq, idx) => (
              <details
                key={faq.question}
                open={idx === 0}
                className="group rounded-2xl border border-[#e2dfd7] bg-[#f8f7f3] open:border-[#d4af37] open:bg-white open:shadow-sm"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-left font-display text-sm font-semibold text-[#0b2249] sm:text-base">
                  <span>{faq.question}</span>
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#d4af37]/50 bg-white text-[#9a6e04] transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <div className="border-t border-[#e2dfd7]/70 px-5 py-4 text-xs leading-6 text-slate-700 sm:text-sm sm:leading-7">
                  {faq.answer}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ─── SECTION 10: INLINE QUOTE DESK ─── */}
      <section
        id="academic-quote"
        className="border-t border-[#e2dfd7] bg-[#f8f7f3] py-14 sm:py-20"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-start gap-10 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-5">
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#9a6e04]">
                <GraduationCap className="h-3.5 w-3.5" />
                Institutional Estimation Desk
              </span>
              <h2 className="font-display text-2xl font-semibold text-[#0b2249] sm:text-3xl">
                Discuss Your Academic Campus With Our Engineering Team
              </h2>
              <p className="text-sm leading-7 text-slate-700">
                Share your plot location, board affiliation goal, block count,
                and target admission opening date. Whether you require a{" "}
                school construction company India, experienced{" "}
                university campus builders, a specialized{" "}
                hostel construction contractor,{" "}
                
                  turnkey K-12 school and institutional building contractors
                  India
                
                , or{" "}
                
                  academic calendar locked school civil and plumbing contractors
                
                , our Gurugram engineering desk responds within one business
                day.
              </p>
              <div className="rounded-2xl border border-[#e2dfd7] bg-white p-5 text-xs leading-6 text-slate-700">
                <div className="font-display text-sm font-semibold text-[#0b2249]">
                  Direct Corporate Office
                </div>
                <p className="mt-1">{COMPANY.corporateOffice.full}</p>
                <p className="mt-2 font-semibold text-[#0b2249]">
                  Phone:{" "}
                  <a
                    href={COMPANY.phoneHref}
                    className="text-[#9a6e04] hover:underline"
                  >
                    {COMPANY.phoneDisplay}
                  </a>
                </p>
                <p className="font-semibold text-[#0b2249]">
                  Email:{" "}
                  <a
                    href={`mailto:${COMPANY.emailPrimary}`}
                    className="text-[#9a6e04] hover:underline"
                  >
                    {COMPANY.emailPrimary}
                  </a>
                </p>
                <p className="mt-2 text-slate-500">
                  Hours: {COMPANY.hours}
                </p>
              </div>
              <div className="flex flex-wrap gap-2 text-xs">
                <Link
                  href="/our-services"
                  className="rounded-full border border-[#0b2249]/20 bg-white px-3.5 py-1.5 font-semibold text-[#0b2249] hover:border-[#d4af37]"
                >
                  All Construction Services
                </Link>
                <Link
                  href="/our-services/industrial-warehousing"
                  className="rounded-full border border-[#0b2249]/20 bg-white px-3.5 py-1.5 font-semibold text-[#0b2249] hover:border-[#d4af37]"
                >
                  Industrial &amp; PEB Warehousing
                </Link>
              </div>
            </div>

            <div className="rounded-3xl border border-[#e2dfd7] bg-white p-6 shadow-xl sm:p-8 lg:col-span-7">
              <QuoteForm formType="Schools & Universities Campus Inquiry" />
            </div>
          </div>
        </div>
      </section>

      <SharedCTA
        eyebrow="ACADEMIC CALENDAR LOCKED EPC"
        heading="Build Schools, Universities & Hostels Ready Before Admission Day"
        description="Partner with Aamira Infraventure—school construction company India, university campus builders, hostel construction contractor, turnkey K-12 school and institutional building contractors India, and academic calendar locked school civil and plumbing contractors trusted across India."
        primaryLabel="Request Campus Proposal"
        primaryHref="#academic-quote"
        secondaryLabel="Explore All Services"
        secondaryHref="/our-services"
      />
    </>
  );
}
