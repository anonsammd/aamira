import Link from "next/link";
import {
  ArrowRight,
  Award,
  CheckCircle2,
  ClipboardCheck,
  Cog,
  Compass,
  Droplets,
  Factory,
  Flame,
  Gauge,
  Hammer,
  HardHat,
  Layers,
  MapPin,
  Phone,
  Ruler,
  ShieldCheck,
  Truck,
  Warehouse,
  Wind,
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

const PAGE_PATH = "/our-services/industrial-warehousing";
const PAGE_IMAGE = "/images/projects/warehouse-fm2.jpg";

const TARGET_KEYWORDS = [
  "warehouse construction company India",
  "PEB company in India",
  "factory construction contractor",
  "turnkey PEB warehouse and logistics park EPC contractors India",
  "TR34 FM2 laser screed superflat industrial flooring contractor",
];

export const metadata = buildMetadata({
  title: "Warehouse, PEB & Factory Construction | Aamira Infra",
  description:
    "Industrial warehouse construction company India, PEB company in India & TR34 FM2 laser screed flooring contractor for factories and logistics parks.",
  path: PAGE_PATH,
  ogImage: PAGE_IMAGE,
  imageAlt:
    "FM2 superflat warehouse flooring and PEB structure delivered by Aamira Infraventure",
  keywords: TARGET_KEYWORDS,
});

const TELEMETRY_SPECS = [
  {
    code: "IS 800:2007",
    label: "Limit-State Structural Steel",
    note: "Verified by a PEB company in India, factory construction contractor, and turnkey PEB warehouse and logistics park EPC contractors India.",
  },
  {
    code: "TR34 FM2",
    label: "Superflat Narrow-Aisle Slab",
    note: "Delivered by a TR34 FM2 laser screed superflat industrial flooring contractor and warehouse construction company India.",
  },
  {
    code: "IS 875 Wind",
    label: "Regional Wind & Seismic Loads",
    note: "Modeled by turnkey PEB warehouse and logistics park EPC contractors India and a PEB company in India.",
  },
  {
    code: "EOT Ready",
    label: "Crane Gantry Bracket Design",
    note: "Engineered by a warehouse construction company India, factory construction contractor, and TR34 FM2 laser screed superflat industrial flooring contractor.",
  },
];

const PEB_VS_RCC_MATRIX = [
  {
    parameter: "Clear Column-Free Span",
    peb: "Tapered portal frames span wide logistics & racking bays seamlessly.",
    rcc: "Shorter economical bays; deeper beams restrict clear stacking height.",
    verdict: "PEB company in India wins for racking & 3PL; RCC suits multi-storey plants.",
  },
  {
    parameter: "Foundation Load & Substructure",
    peb: "Lighter steel dead load reduces footing volume and anchor-pedestal mass.",
    rcc: "Heavier superstructure demands larger footings and deeper excavation.",
    verdict: "Warehouse construction company India optimizes soil load via PEB framing.",
  },
  {
    parameter: "Fabrication & Erection Speed",
    peb: "Factory-welded members bolt erect in parallel with slab sub-base prep.",
    rcc: "Sequential curing, shuttering, and staging extend total schedule.",
    verdict: "Turnkey PEB warehouse and logistics park EPC contractors India cut go-live time.",
  },
  {
    parameter: "EOT Crane & Mezzanine Readiness",
    peb: "Integrated crane brackets and bolted mezzanine decks fit cleanly.",
    rcc: "Strong vibration damping suits heavy presses and stacked upper floors.",
    verdict: "Factory construction contractor selects hybrid RCC core + PEB bay.",
  },
  {
    parameter: "Thermal Envelope & Daylight",
    peb: "Standing-seam galvalume roofs with rockwool insulation & skylights.",
    rcc: "High thermal mass deck; lower natural roof-skylight penetration.",
    verdict: "PEB company in India lowers cooling load across wide warehouse roofs.",
  },
  {
    parameter: "Expansion & Relocation Flexibility",
    peb: "End-wall bolted frames unbolt to add future bays rapidly.",
    rcc: "Horizontal expansion requires dowel drilling or major demolition.",
    verdict: "Turnkey PEB warehouse and logistics park EPC contractors India plan Phase 2 bays.",
  },
  {
    parameter: "Fire & Chemical Resistance",
    peb: "Requires intumescent or board fire coating & corrosion primer spec.",
    rcc: "Inherent fire resistance suited for pharma, vault & process zones.",
    verdict: "Factory construction contractor balances coating specs with occupancy class.",
  },
  {
    parameter: "Floor Slab Interface",
    peb: "Ideal for uninterrupted laser-screeded FM2 pour lanes & armored joints.",
    rcc: "Frequent internal columns interrupt screeding passes and racking aisles.",
    verdict: "TR34 FM2 laser screed superflat industrial flooring contractor favors clear PEB grids.",
  },
];

const PORTAL_ENVELOPE_SPECS = [
  {
    component: "Primary Tapered I-Section Frames",
    code: "IS 800 / IS 2062 (E350)",
    detail: "Built-up plate girders tapered to bending moment profile by a PEB company in India and warehouse construction company India.",
  },
  {
    component: "Secondary Z/C Cold-Formed Purlins",
    code: "Galvanized 275 GSM",
    detail: "Continuous lapped purlins and girts installed by turnkey PEB warehouse and logistics park EPC contractors India for wind stability.",
  },
  {
    component: "Standing Seam Galvalume Roof",
    code: "Bare / Color Coated 0.50mm",
    detail: "Concealed-clip watertight roof sheets minimizing penetrations, audited by a factory construction contractor.",
  },
  {
    component: "Thermal Roof & Wall Insulation",
    code: "Bubble Foil / Glasswool / Rockwool",
    detail: "Vapor-backed insulation cutting radiant roof heat inside high-bay sheds built by a PEB company in India.",
  },
  {
    component: "UV-Stabilized Polycarbonate Skylights",
    code: "Anti-Yellowing Daylighting",
    detail: "Balanced roof daylight strips reducing daytime LED usage across warehouse construction company India projects.",
  },
  {
    component: "Ridge Monitors & Louvered Fascia",
    code: "Natural Stack Exhaust",
    detail: "Continuous ventilation openings paired with bird screens designed by turnkey PEB warehouse and logistics park EPC contractors India.",
  },
  {
    component: "Canopy Projections & Dock Shelters",
    code: "Weatherproof Loading Aprons",
    detail: "Deep cantilevered canopies protecting outbound loading bays, integrated by a factory construction contractor.",
  },
  {
    component: "High-Strength Bolts & Anchor Assemblies",
    code: "HSFG 8.8 / 10.9 & Template Rings",
    detail: "Torque-checked bolted splices holding pedestal alignment for a TR34 FM2 laser screed superflat industrial flooring contractor.",
  },
];

const FM2_PROCEDURE_STEPS = [
  {
    step: "01",
    title: "Geotechnical Sub-Base & CBR Verification",
    detail:
      "Excavate soft strata, lay compacted GSB/WMM layers, and verify uniform bearing via plate-load testing. Prepared by our TR34 FM2 laser screed superflat industrial flooring contractor and warehouse construction company India crew.",
  },
  {
    step: "02",
    title: "DLC Layer & Polyethylene Vapor Barrier",
    detail:
      "Cast lean concrete sub-base to tight elevation tolerances, then roll overlapped polythene moisture sheeting so groundwater never curls slab edges. Executed by turnkey PEB warehouse and logistics park EPC contractors India.",
  },
  {
    step: "03",
    title: "Steel-Armored Dowel Joints & Isolation",
    detail:
      "Anchor heavy-duty armored free-movement joints along pour lanes and compressible isolation strips around PEB columns and machine pads. Supervised by a factory construction contractor and PEB company in India.",
  },
  {
    step: "04",
    title: "Fiber-Reinforced / Rebar Mesh Placement",
    detail:
      "Design M30+ low-shrinkage concrete mixed with steel or macro-synthetic fibers and calibrated superplasticizers for crisp pumping. Managed by a TR34 FM2 laser screed superflat industrial flooring contractor.",
  },
  {
    step: "05",
    title: "Laser-Guided Screed Pour & Consolidation",
    detail:
      "Laser-screed boom heads strike concrete continuously to millimeter grade accuracy across wide clear-span lanes. Core method of a TR34 FM2 laser screed superflat industrial flooring contractor and warehouse construction company India.",
  },
  {
    step: "06",
    title: "Ride-On Power Trowel & Dry-Shake Hardener",
    detail:
      "Apply quartz or metallic wear-resistant dry-shake hardeners in staged passes, finishing with ride-on trowel pans and burnishing blades for dense abrasion resistance favored by a factory construction contractor.",
  },
  {
    step: "07",
    title: "Controlled Saw-Cut & Polyurea Joint Sealing",
    detail:
      "Cut early-entry contraction joints to one-third slab depth before thermal cracking begins, cure fully, then fill with semi-rigid polyurea sealant suited for hard-wheeled reach trucks in turnkey PEB warehouse and logistics park EPC contractors India facilities.",
  },
  {
    step: "08",
    title: "Lithium-Silicate Densifier & Diamond Polish",
    detail:
      "Grind with progressive diamond tooling and infuse lithium-silicate densifier to lock out dust, resist tire marks, and deliver durable sheen—proven on our completed LM Steel Ghaziabad floor by a TR34 FM2 laser screed superflat industrial flooring contractor.",
  },
];

const UTILITY_SPEC_GRID = [
  {
    icon: Truck,
    title: "Hydraulic Dock Levellers & Sectional Doors",
    spec: "Edge-of-dock & pit-mounted levellers, bumper blocks, insulated overhead doors, LED dock lights.",
    note: "Embedded pit curbs cast cleanly by a warehouse construction company India and turnkey PEB warehouse and logistics park EPC contractors India.",
  },
  {
    icon: Layers,
    title: "M30+ Heavy-Duty Aprons & Turning Radii",
    spec: "High-grade concrete trailer aprons, expansion dowel grids, wide multi-axle turning geometry.",
    note: "Prevents rutting under container traffic outside sheds built by a PEB company in India and factory construction contractor.",
  },
  {
    icon: Flame,
    title: "Fire Hydrant Ring & Sprinkler Pumphouse",
    spec: "Buried looped hydrant mains, static fire reservoirs, diesel/jockey pumps, ESFR roof risers.",
    note: "Commissioned to industrial insurance norms by turnkey PEB warehouse and logistics park EPC contractors India and our factory construction contractor team.",
  },
  {
    icon: Wind,
    title: "Turbo-Ventilators, Louvers & HVLS Fans",
    spec: "Wind-driven roof ventilators, bird-screened side intake louvers, high-volume low-speed fan mounts.",
    note: "Lowers trapped indoor heat for workers inside bays engineered by a PEB company in India and warehouse construction company India.",
  },
  {
    icon: Gauge,
    title: "High-Bay LED, Bus-Duct & Earthing Grid",
    spec: "Uniform racking-aisle lux design, overhead bus-duct supports, lightning protection & chemical earthing.",
    note: "Power-ready routing coordinated with a TR34 FM2 laser screed superflat industrial flooring contractor before floor sealing.",
  },
  {
    icon: Droplets,
    title: "Stormwater Retention & Rainwater Harvesting",
    spec: "Heavy-grated perimeter channels, silt traps, oil interceptors & deep recharge shafts.",
    note: "Informed by our 100mm DI pipeline experience and executed by a warehouse construction company India and factory construction contractor.",
  },
];

const FACTORY_CHECKLIST = [
  {
    title: "Isolated Vibration-Damped Machine Pads",
    detail: "Separate press, CNC, and compressor foundations from the main slab with compressible expansion fillers so harmonic vibration never cracks TR34 FM2 laser screed superflat industrial flooring contractor lanes.",
  },
  {
    title: "Precision Anchor-Bolt Template Surveys",
    detail: "Total-station survey templates hold machinery and PEB column anchor bolts exact before grouting—essential for a PEB company in India and factory construction contractor.",
  },
  {
    title: "Chemical-Resistant Floor Trenches & Sumps",
    detail: "Line process washdown channels with epoxy or polymer mortar sloped smoothly toward effluent holding tanks designed by a factory construction contractor.",
  },
  {
    title: "Oil-Water Separators & Industrial Traps",
    detail: "Route workshop floor runoff and truck-wash bays through baffled oil-water interceptors before municipal discharge in turnkey PEB warehouse and logistics park EPC contractors India parks.",
  },
  {
    title: "Heavy-Duty Ductile Iron Channel Gratings",
    detail: "Load-rated ductile grating crosses forklift and tractor lanes safely without rocking or bending beside a warehouse construction company India dock apron.",
  },
  {
    title: "Overhead Utility Pipe & Cable Racks",
    detail: "Suspended compressed-air headers, chilled-water pipes, and cable trays keep process floors clear for a TR34 FM2 laser screed superflat industrial flooring contractor.",
  },
  {
    title: "EOT Crane Runway Alignment & Stops",
    detail: "Check rail span, level, surge-girder bracing, and end buffers to tolerance under IS 800 for a PEB company in India delivering heavy manufacturing sheds.",
  },
  {
    title: "Dust-Free Cleanroom & Packaging Zones",
    detail: "Lithium-silicate polished floors, flush panel partitions, and positive-pressure airlocks built by a factory construction contractor and warehouse construction company India.",
  },
];

const INDUSTRIAL_QA_LEDGER = [
  {
    check: "Plate-Load & CBR Sub-Base Test",
    code: "IS 1888 / IS 2720",
    owner: "TR34 FM2 laser screed superflat industrial flooring contractor",
    gate: "Compaction certified before warehouse construction company India DLC pour.",
  },
  {
    check: "Weld Ultrasonic & Dye-Penetrant NDT",
    code: "IS 800 / AWS D1.1",
    owner: "PEB company in India",
    gate: "Built-up girder welds verified for turnkey PEB warehouse and logistics park EPC contractors India.",
  },
  {
    check: "HSFG Bolt Torque & Plumb Audit",
    code: "IS 3757 / IS 4000",
    owner: "PEB company in India & factory construction contractor",
    gate: "Frame verticality cleared before roofing and gantry installation.",
  },
  {
    check: "Concrete Cube & Fiber Dosage Log",
    code: "IS 456 / IS 516",
    owner: "TR34 FM2 laser screed superflat industrial flooring contractor",
    gate: "Uniform M30+ strength validated for factory construction contractor racking loads.",
  },
  {
    check: "TR34 FM2 Profileograph Survey",
    code: "Concrete Society TR34",
    owner: "TR34 FM2 laser screed superflat industrial flooring contractor",
    gate: "Property E & F flatness verified for narrow-aisle forklift travel.",
  },
  {
    check: "Roof Watertightness & Fastener Audit",
    code: "Standing-Seam Envelope Spec",
    owner: "PEB company in India & warehouse construction company India",
    gate: "Zero daylight pinholes or loose clips across skylights and flashings.",
  },
  {
    check: "Fire Hydrant Ring Hydro-Test",
    code: "NBC Part 4 / Industrial Spec",
    owner: "Turnkey PEB warehouse and logistics park EPC contractors India",
    gate: "Sustained static pressure logged prior to insurer and Fire NOC review.",
  },
  {
    check: "Gloss, Dustproof & Joint Seal Check",
    code: "Lithium-Silicate Polish Spec",
    owner: "TR34 FM2 laser screed superflat industrial flooring contractor",
    gate: "Polyurea joints flush for smooth reach-truck wheel crossover.",
  },
];

const INDUSTRIAL_SECTOR_PROFILES = [
  {
    sector: "3PL & E-Commerce Fulfillment Parks",
    structure: "Wide clear-span PEB frames with high racking eaves",
    floorSpec: "TR34 FM2 superflat narrow-aisle floor with armored joints",
    envelope: "Standing-seam galvalume roof, rockwool & skylight strips",
    utilities: "High-density hydraulic docks, ESFR fire ring & LED aisles",
    role: "Delivered by turnkey PEB warehouse and logistics park EPC contractors India, a warehouse construction company India, and our TR34 FM2 laser screed superflat industrial flooring contractor.",
  },
  {
    sector: "Cold-Chain & Reefer Storage Hubs",
    structure: "Thermal-break PEB portal frame with insulated PUF box",
    floorSpec: "Under-slab frost heave heaters & vapor-sealed FM2 deck",
    envelope: "High-R PUF wall/roof panels with vapor-tight cam locks",
    utilities: "Docked ante-rooms, rapid-roll insulated doors & ammonia vents",
    role: "Executed by a PEB company in India, warehouse construction company India, and TR34 FM2 laser screed superflat industrial flooring contractor.",
  },
  {
    sector: "Automotive & Heavy Press Shops",
    structure: "Heavy-duty PEB with EOT crane gantry & surge bracing",
    floorSpec: "Isolated vibration-damped machine pads beside M30+ slab",
    envelope: "Continuous ridge monitors, turbo-ventilators & side louvers",
    utilities: "Compressed-air racks, oil-water separators & bus-duct runs",
    role: "Built by a factory construction contractor and PEB company in India with precision anchor-bolt tolerances.",
  },
  {
    sector: "Steel Service Centers & Coil Bays",
    structure: "High-tonnage crane-runway PEB bay with deep footings",
    floorSpec: "Heavy point-load FM2 wear-hardened lithium-silicate slab",
    envelope: "Corrosion-primed frames, deep loading canopies & wind girts",
    utilities: "Trailer turning aprons, coil-pit curbs & weighbridge plinths",
    role: "Proven by LM Steel Ghaziabad for a warehouse construction company India, factory construction contractor, and TR34 FM2 laser screed superflat industrial flooring contractor.",
  },
  {
    sector: "Pharma, Food & Clean Packaging Plants",
    structure: "Hybrid RCC process core + clear-span PEB warehouse wing",
    floorSpec: "Dust-free diamond-polished slab with coved chemical drains",
    envelope: "Bird-proof eaves, sealed soffits & positive-pressure airlocks",
    utilities: "SS process drainage, RO/STP trunk lines & clean HVAC risers",
    role: "Engineered by a factory construction contractor, PEB company in India, and turnkey PEB warehouse and logistics park EPC contractors India.",
  },
  {
    sector: "FMCG Regional Distribution Depots",
    structure: "Modular multi-bay PEB with expandable bolted end-walls",
    floorSpec: "High-abrasion FM2 floor for rapid pallet-jack turnover",
    envelope: "Cool-coat galvalume roof, bubble foil & daylight strips",
    utilities: "Cross-dock aprons, rain recharge wells & fire hydrant loop",
    role: "Delivered nationwide by turnkey PEB warehouse and logistics park EPC contractors India and a warehouse construction company India.",
  },
];

const CORROSION_WIND_TABLE = [
  {
    assembly: "Regional Wind Load Modeling",
    standard: "IS 875 Part 3",
    spec: "Basic wind speed, terrain category, internal pressure coefficients & gust factors applied to portal frames and girts.",
    owner: "PEB company in India & turnkey PEB warehouse and logistics park EPC contractors India.",
  },
  {
    assembly: "Surface Prep & Protective Coatings",
    standard: "IS 1477 / Blast Clean",
    spec: "Shot-blasted steel, zinc-phosphate or epoxy primer, and polyurethane topcoat suited to humid or coastal belts.",
    owner: "Factory construction contractor & PEB company in India.",
  },
  {
    assembly: "Cross-Bracing & Flange Braces",
    standard: "IS 800:2007",
    spec: "Rod/angle X-bracing, portal wind bents, and fly bracing controlling lateral drift and racking-column clearance.",
    owner: "Warehouse construction company India & PEB company in India.",
  },
  {
    assembly: "Gutter, Downspout & Overflow Design",
    standard: "Monsoon Rainfall Spec",
    spec: "Deep galvanized box gutters, leaf guards, and wide downspouts preventing standing-seam backflow in cloudbursts.",
    owner: "Turnkey PEB warehouse and logistics park EPC contractors India.",
  },
  {
    assembly: "Rooftop Solar Structural Allowance",
    standard: "Dead + Wind Uplift Load",
    spec: "Additional collateral load modeled directly into tapered rafters and standing-seam clamps to stop future leaks.",
    owner: "PEB company in India & warehouse construction company India.",
  },
  {
    assembly: "Anchor Pedestal & Base-Plate Grouting",
    standard: "IS 456 / Non-Shrink Grout",
    spec: "High-strength non-shrink cementitious grout beneath leveled base plates transferring shear cleanly into RCC footings.",
    owner: "Factory construction contractor & TR34 FM2 laser screed superflat industrial flooring contractor.",
  },
];

const JOINT_TOLERANCE_TABLE = [
  {
    element: "Compacted GSB / WMM Sub-Base",
    method: "Plate-load & Proctor density verification per lift",
    riskIfMissed: "Differential slab settlement & mid-panel cracking under racking",
    owner: "TR34 FM2 laser screed superflat industrial flooring contractor & warehouse construction company India.",
  },
  {
    element: "Lean Concrete (DLC) Working Course",
    method: "Laser-checked elevation tolerance across bay grids",
    riskIfMissed: "Variable main-slab thickness creating weak thin spots",
    owner: "Turnkey PEB warehouse and logistics park EPC contractors India.",
  },
  {
    element: "Steel-Armored Free-Movement Joint",
    method: "Full-length cold-drawn steel rails with plate dowels",
    riskIfMissed: "Spalled edges, forklift wheel shock & vertical slab stepping",
    owner: "TR34 FM2 laser screed superflat industrial flooring contractor & factory construction contractor.",
  },
  {
    element: "Early-Entry Saw-Cut Contraction Joint",
    method: "One-third depth cut timed right after troweling set",
    riskIfMissed: "Uncontrolled random diagonal shrinkage cracks across bays",
    owner: "TR34 FM2 laser screed superflat industrial flooring contractor.",
  },
  {
    element: "Column Diamond Isolation Joint",
    method: "Compressible filler isolating PEB pedestals from floor",
    riskIfMissed: "Radial corner cracking around rigid steel base plates",
    owner: "PEB company in India & warehouse construction company India.",
  },
  {
    element: "Semi-Rigid Polyurea Joint Sealant",
    method: "Flush-trimmed flexible-yet-hard joint shoulder fill",
    riskIfMissed: "Debris packing and joint ravelling under narrow-aisle wheels",
    owner: "TR34 FM2 laser screed superflat industrial flooring contractor.",
  },
];

const INDUSTRIAL_RISK_MATRIX = [
  {
    risk: "Anchor-Bolt Misalignment",
    impact: "PEB column base plates fail to seat",
    mitigation: "Total-station template rings audited jointly by our PEB company in India and factory construction contractor prior to pedestal casting.",
  },
  {
    risk: "Soft Soil & Poor Sub-Base CBR",
    impact: "Floor settlement under high racking",
    mitigation: "Plate-load compaction testing enforced by our TR34 FM2 laser screed superflat industrial flooring contractor and warehouse construction company India.",
  },
  {
    risk: "Standing-Seam Roof Leakage",
    impact: "Water damage to inventory & cartons",
    mitigation: "Concealed-clip seam seaming, butyl tape laps, and hose-test checks by turnkey PEB warehouse and logistics park EPC contractors India.",
  },
  {
    risk: "FM2 Slab Edge Curling",
    impact: "Forklift rock & aisle bounce",
    mitigation: "Overlapped vapor barrier, balanced steel/fiber mix, and wet curing led by a TR34 FM2 laser screed superflat industrial flooring contractor.",
  },
  {
    risk: "Monsoon Erection Shutdown",
    impact: "Delayed crane lifting & roof closure",
    mitigation: "Perimeter drainage ditches, M30+ hardstanding pads, and off-site fabrication sequenced by a PEB company in India.",
  },
  {
    risk: "Fire Insurer Rejection",
    impact: "Blocks tenant move-in & policy",
    mitigation: "Looped hydrant mains, static tanks, and pump auto-start audited by turnkey PEB warehouse and logistics park EPC contractors India.",
  },
  {
    risk: "Live-Plant Crane Safety Risk",
    impact: "Incident inside active factory bay",
    mitigation: "Rigorous lift plans, barricaded lanes, and off-shift bolting managed by our factory construction contractor safety marshals.",
  },
  {
    risk: "Dock Pit Level Mismatch",
    impact: "Trailer ramp slope exceeds safe angle",
    mitigation: "Unified benchmark datum shared between dock apron crew, warehouse construction company India, and PEB company in India.",
  },
];

const RFQ_HANDOVER_KIT = [
  {
    title: "IS 800 Structural Calculations",
    detail: "Stamped portal frame, wind, seismic & EOT crane files from our PEB company in India and factory construction contractor.",
  },
  {
    title: "Weld NDT & Steel Mill Certificates",
    detail: "Plate heat numbers, ultrasonic weld tests & HSFG torque logs for turnkey PEB warehouse and logistics park EPC contractors India.",
  },
  {
    title: "Plate-Load & CBR Soil Register",
    detail: "Sub-base compaction curves verified by a warehouse construction company India and TR34 FM2 laser screed superflat industrial flooring contractor.",
  },
  {
    title: "TR34 FM2 Profileograph Report",
    detail: "Electronic flatness trace proving narrow-aisle compliance from our TR34 FM2 laser screed superflat industrial flooring contractor.",
  },
  {
    title: "Lithium-Silicate Gloss & Cure Log",
    detail: "Hardener application rates, cure timeline & polish readings signed by a TR34 FM2 laser screed superflat industrial flooring contractor.",
  },
  {
    title: "Fire Hydrant & Sprinkler Test File",
    detail: "Hydro-test pressure charts & pump logs delivered by turnkey PEB warehouse and logistics park EPC contractors India.",
  },
  {
    title: "Roof Watertightness & Fastener Sign-Off",
    detail: "Zero-leak envelope audit across skylights and ridge vents from our PEB company in India.",
  },
  {
    title: "As-Built Civil, Drain & Dock Drawings",
    detail: "Complete machine-pad, utility & apron drawings issued by our factory construction contractor and warehouse construction company India.",
  },
];

const SLAB_PHASE_SCHEDULE = [
  {
    phase: "W-01 to W-03",
    activity: "Survey, Soil Testing & Pedestal Layout",
    parallel: "Off-site portal drawing sign-off by PEB company in India",
    owner: "Warehouse construction company India & factory construction contractor",
  },
  {
    phase: "W-04 to W-07",
    activity: "Footings, Anchor Bolts & Plinth Beams",
    parallel: "Plate fabrication & NDT welding for turnkey PEB warehouse and logistics park EPC contractors India",
    owner: "Factory construction contractor & PEB company in India",
  },
  {
    phase: "W-08 to W-11",
    activity: "PEB Frame Erection, Bracing & Roof Sheeting",
    parallel: "GSB/WMM sub-base compaction by TR34 FM2 laser screed superflat industrial flooring contractor",
    owner: "PEB company in India & warehouse construction company India",
  },
  {
    phase: "W-12 to W-14",
    activity: "DLC, Vapor Barrier & Armored Joint Setup",
    parallel: "Dock pit curbs & fire tank civil work by turnkey PEB warehouse and logistics park EPC contractors India",
    owner: "TR34 FM2 laser screed superflat industrial flooring contractor",
  },
  {
    phase: "W-15 to W-17",
    activity: "Laser-Screed Pour, Hardener & Saw-Cuts",
    parallel: "M30+ truck aprons & hydrant trenching by factory construction contractor",
    owner: "TR34 FM2 laser screed superflat industrial flooring contractor & warehouse construction company India",
  },
  {
    phase: "W-18 to W-20",
    activity: "Lithium-Silicate Polish, Profileograph & Handover",
    parallel: "Fire pump hydro-test & turbo-ventilators by turnkey PEB warehouse and logistics park EPC contractors India",
    owner: "Warehouse construction company India, PEB company in India & factory construction contractor",
  },
];

const INDUSTRIAL_MATERIAL_LEDGER = [
  {
    material: "Primary Built-Up Steel",
    spec: "IS 2062 E350 / E250 plates, shot-blasted & primed",
    note: "Verified by a PEB company in India and turnkey PEB warehouse and logistics park EPC contractors India.",
  },
  {
    material: "Cold-Formed Purlins & Girts",
    spec: "High-tensile galvanized Z/C sections (275 GSM zinc)",
    note: "Installed by a PEB company in India and factory construction contractor for wind rigidity.",
  },
  {
    material: "Standing-Seam Roof & Skylights",
    spec: "Concealed-clip galvalume sheets + UV polycarbonate strips",
    note: "Audited by a warehouse construction company India and turnkey PEB warehouse and logistics park EPC contractors India.",
  },
  {
    material: "Flooring Concrete & Fibers",
    spec: "Low-shrinkage M30+ mix with steel or macro-synthetic fibers",
    note: "Placed by our TR34 FM2 laser screed superflat industrial flooring contractor and warehouse construction company India.",
  },
  {
    material: "Armored Free-Movement Joints",
    spec: "Cold-drawn steel edge rails with diamond/plate dowels",
    note: "Aligned by a TR34 FM2 laser screed superflat industrial flooring contractor and factory construction contractor.",
  },
  {
    material: "Densifier & Joint Sealant",
    spec: "Lithium-silicate penetrant + semi-rigid polyurea fill",
    note: "Finished to dust-free sheen by our TR34 FM2 laser screed superflat industrial flooring contractor.",
  },
  {
    material: "Dock Equipment & Apron Concrete",
    spec: "Hydraulic dock levellers, bumpers & M30+ doweled truck yard",
    note: "Executed by turnkey PEB warehouse and logistics park EPC contractors India and factory construction contractor.",
  },
  {
    material: "Hydrant Mains & External Pipes",
    spec: "Looped DI / MS fire-ring mains, valves & sprinkler risers",
    note: "Built by a warehouse construction company India, factory construction contractor, and turnkey PEB warehouse and logistics park EPC contractors India.",
  },
];

const BUYER_PROCUREMENT_CHECKS = [
  "Inspect completed slab proofs such as LM Steel, Ghaziabad before selecting a TR34 FM2 laser screed superflat industrial flooring contractor.",
  "Confirm IS 800 frame deflection limits, crane surge bracing, and solar dead-load provisions with every bidding PEB company in India.",
  "Require unified anchor-bolt, dock-pit, and finished-floor datum drawings from turnkey PEB warehouse and logistics park EPC contractors India.",
  "Verify plate-load testing frequency, armored dowel spacing, and polyurea seal specs submitted by your warehouse construction company India.",
  "Audit machine-foundation vibration isolation, oil-water separators, and crane rail tolerances with your factory construction contractor.",
  "Confirm fire hydrant ring hydro-tests, NDT weld reports, and TR34 profileograph traces are bundled inside the handover binder.",
];

const INDUSTRIAL_PROOFS = [
  {
    project: "Warehouse FM2 Flooring & Polish",
    location: "Ghaziabad (Uttar Pradesh)",
    client: "LM Steel • Completed",
    relevance: "Flagship proof of our TR34 FM2 laser screed superflat industrial flooring contractor, warehouse construction company India, and turnkey PEB warehouse and logistics park EPC contractors India discipline.",
  },
  {
    project: "100mm DI Water Pipeline (JJM)",
    location: "Faridabad (Haryana)",
    client: "Sarvo Technologies • Completed",
    relevance: "Proves buried fire-ring and water-line laying for turnkey PEB warehouse and logistics park EPC contractors India and every factory construction contractor.",
  },
  {
    project: "HSBC Bank Vault Room",
    location: "Lajpat Nagar, New Delhi",
    client: "Raj Wood Interior • Completed",
    relevance: "High-density RCC precision trusted by a factory construction contractor and PEB company in India.",
  },
  {
    project: "RS Healthcare Hospital",
    location: "Aurangabad & Dehri-on-Son (Bihar)",
    client: "UG+6 Completed • G+5 Ongoing",
    relevance: "Heavy multi-storey RCC execution complementing our warehouse construction company India and PEB company in India bench.",
  },
  {
    project: "Shalyam Hospital",
    location: "Gopalganj (Bihar)",
    client: "G+3 Turnkey Civil • Completed",
    relevance: "Disciplined EHS governance valued by turnkey PEB warehouse and logistics park EPC contractors India and a TR34 FM2 laser screed superflat industrial flooring contractor.",
  },
  {
    project: "Seth MR Jaipuriya School",
    location: "Gomati Nagar, Lucknow (UP)",
    client: "Raj Wood Interior Ltd. • Completed",
    relevance: "Tight-deadline civil and plumbing precision carried into our factory construction contractor and warehouse construction company India builds.",
  },
];

const CORRIDOR_ENGINEERING_TABLE = [
  {
    corridor: "Delhi NCR, Ghaziabad & Faridabad",
    focus: "High-bay 3PL sheds, steel service centers & urban light manufacturing",
    notes: "Anchored by LM Steel Ghaziabad FM2 floor & 100mm DI pipeline JJM Faridabad. Served by our warehouse construction company India, PEB company in India, factory construction contractor, turnkey PEB warehouse and logistics park EPC contractors India, and TR34 FM2 laser screed superflat industrial flooring contractor.",
  },
  {
    corridor: "Gurugram, Manesar & Kundli Belt",
    focus: "Auto-component plants, fulfillment hubs & cold-chain estates",
    notes: "HQ-dispatched engineers handling Zone-IV seismic bracing and dock-level coordination across turnkey PEB warehouse and logistics park EPC contractors India, PEB company in India, warehouse construction company India, factory construction contractor, and TR34 FM2 laser screed superflat industrial flooring contractor scopes.",
  },
  {
    corridor: "Neemrana, Bhiwadi & Jaipur (RJ)",
    focus: "Export manufacturing parks, EOT crane bays & logistics yards",
    notes: "High-summer thermal roof insulation, turbo-ventilators & armored slab joints by our factory construction contractor, PEB company in India, turnkey PEB warehouse and logistics park EPC contractors India, and TR34 FM2 laser screed superflat industrial flooring contractor.",
  },
  {
    corridor: "Ahmedabad, Surat & Vadodara (GJ)",
    focus: "Chemical-resistant factory units, pharma cores & multi-bay PEB",
    notes: "Coastal corrosion primers, epoxy trenching & IS 875 wind uplift frames from our PEB company in India, factory construction contractor, warehouse construction company India, and turnkey PEB warehouse and logistics park EPC contractors India.",
  },
  {
    corridor: "Lucknow, Noida & Greater Noida (UP)",
    focus: "FMCG regional depots, e-commerce hubs & light industrial units",
    notes: "Reinforced by our completed Lucknow civil work and Ghaziabad slab proof—deployed as a warehouse construction company India, TR34 FM2 laser screed superflat industrial flooring contractor, and turnkey PEB warehouse and logistics park EPC contractors India.",
  },
  {
    corridor: "East, Central & South India Parks",
    focus: "Regional distribution centers, agro-warehouses & process factories",
    notes: "Interstate mobilization led by permanent foremen acting as turnkey PEB warehouse and logistics park EPC contractors India, factory construction contractor, PEB company in India, warehouse construction company India, and TR34 FM2 laser screed superflat industrial flooring contractor.",
  },
];

const FAQS = [
  {
    question:
      "What does a TR34 FM2 laser screed superflat industrial flooring contractor deliver compared to a regular warehouse floor?",
    answer:
      "A TR34 FM2 laser screed superflat industrial flooring contractor builds floors to strict narrow-aisle tolerances checked by electronic profileographs. Unlike rough hand-screeded slabs that trigger mast sway, Aamira Infraventure executes plate-load sub-base checks, armored joints, M30+ fiber laser pours, and lithium-silicate polishing—backing every warehouse construction company India, PEB company in India, factory construction contractor, and turnkey PEB warehouse and logistics park EPC contractors India project.",
  },
  {
    question:
      "When should an investor choose a PEB company in India instead of a conventional RCC warehouse?",
    answer:
      "A PEB company in India delivers wider clear spans, lighter footings, rapid bolted erection, and effortless Phase 2 expansion—ideal for a TR34 FM2 laser screed superflat industrial flooring contractor. Conventional RCC excels in multi-storey plants or vault rooms. As a warehouse construction company India, factory construction contractor, and turnkey PEB warehouse and logistics park EPC contractors India, we also build hybrid RCC-plus-PEB campuses.",
  },
  {
    question:
      "How do turnkey PEB warehouse and logistics park EPC contractors India coordinate civil, steel, flooring, and fire utilities?",
    answer:
      "Turnkey PEB warehouse and logistics park EPC contractors India manage soil testing, anchor-bolt plinths, portal fabrication, roofing insulation, FM2 pours, dock pits, aprons, and hydrant rings under one critical path. While off-site frames weld at the plant, our PEB company in India, warehouse construction company India, factory construction contractor, and TR34 FM2 laser screed superflat industrial flooring contractor crews finish substructures in parallel.",
  },
  {
    question:
      "Has Aamira Infraventure completed industrial warehouse flooring work in India?",
    answer:
      "Yes. Aamira Infraventure Private Limited (evolved from MR Infratech Projects, Est. 2018) completed the Warehouse FM2 Flooring and Polish project for LM Steel in Ghaziabad, UP. That real proof backs our role as a TR34 FM2 laser screed superflat industrial flooring contractor, warehouse construction company India, PEB company in India, factory construction contractor, and turnkey PEB warehouse and logistics park EPC contractors India.",
  },
  {
    question:
      "What structural codes govern a factory construction contractor and PEB company in India?",
    answer:
      "Industrial buildings follow IS 800:2007 steel design, IS 875 wind and live loads, IS 1893 seismic detailing, IS 456 concrete, and Concrete Society TR34 flatness. Our PEB company in India, factory construction contractor, warehouse construction company India, turnkey PEB warehouse and logistics park EPC contractors India, and TR34 FM2 laser screed superflat industrial flooring contractor team submits stamped calculations, NDT logs, and torque checks.",
  },
  {
    question:
      "Why are steel-armored dowel joints and plate-load tests critical for Grade-A logistics hubs?",
    answer:
      "Joints fail first under hard-wheeled reach trucks. A TR34 FM2 laser screed superflat industrial flooring contractor and warehouse construction company India verify bearing via plate-load tests before installing steel-armored dowel rails that stop edge spalling—protecting floors for turnkey PEB warehouse and logistics park EPC contractors India, a PEB company in India, and every factory construction contractor.",
  },
  {
    question:
      "Can turnkey PEB warehouse and logistics park EPC contractors India execute live-factory expansions without halting production?",
    answer:
      "Yes. By staging laydown outside dispatch bays, erecting dust partitions, and bolting end-wall frames during maintenance windows, our turnkey PEB warehouse and logistics park EPC contractors India, factory construction contractor, PEB company in India, warehouse construction company India, and TR34 FM2 laser screed superflat industrial flooring contractor teams expand operating facilities safely.",
  },
  {
    question:
      "How do you handle dock levellers, M30+ truck aprons, and stormwater drainage on large logistics plots?",
    answer:
      "Turnkey PEB warehouse and logistics park EPC contractors India match dock pit curbs to slab datum, pour M30+ aprons for multi-axle radii, and grade stormwater into silt traps and recharge wells—combining our 100mm DI pipeline work with warehouse construction company India, factory construction contractor, PEB company in India, and TR34 FM2 laser screed superflat industrial flooring contractor execution.",
  },
  {
    question:
      "What roofing, insulation, and ventilation features reduce interior warehouse temperatures in Indian summers?",
    answer:
      "A PEB company in India pairs standing-seam galvalume roofs with bubble foil or rockwool insulation, UV skylights, ridge monitors, turbo-ventilators, and intake louvers—built jointly by our warehouse construction company India, factory construction contractor, turnkey PEB warehouse and logistics park EPC contractors India, and TR34 FM2 laser screed superflat industrial flooring contractor engineers.",
  },
  {
    question:
      "How can industrial promoters request an engineering proposal from Aamira Infraventure?",
    answer:
      "Share plot city, clear-span height, crane tonnage, racking load, dock count, and slab schedule via the RFQ desk below or call SF-328, Tower A, Ansal's Corporate Plaza, Palam Vihar, Gurugram. Mr. Manish Kumar Rai and our team respond as your warehouse construction company India, PEB company in India, factory construction contractor, turnkey PEB warehouse and logistics park EPC contractors India, and TR34 FM2 laser screed superflat industrial flooring contractor.",
  },
];

export default function IndustrialWarehousingPage() {
  const jsonLdPayload = [
    breadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "Our Services", path: "/our-services" },
      {
        name: "Industrial, PEB & Warehousing Construction",
        path: PAGE_PATH,
      },
    ]),
    serviceJsonLd({
      name: "Industrial, PEB & Warehousing Construction",
      category: "Industrial EPC, PEB Structures & TR34 FM2 Flooring",
      description:
        "Warehouse construction company India, PEB company in India, factory construction contractor, turnkey PEB warehouse and logistics park EPC contractors India, and TR34 FM2 laser screed superflat industrial flooring contractor.",
      path: PAGE_PATH,
      image: PAGE_IMAGE,
      keywords: TARGET_KEYWORDS,
    }),
    faqJsonLd(FAQS),
  ];

  return (
    <>
      <JsonLd data={jsonLdPayload} />

      {/* ─── INDUSTRIAL PEB & SLAB ENGINEERING SHEET HERO (Dark Blueprint) ─── */}
      <section className="relative overflow-hidden border-b border-[#d4af37]/30 bg-blueprint-dark pt-10 pb-12 text-white sm:pt-16 sm:pb-16 lg:pt-20 lg:pb-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 top-10 h-96 w-96 rounded-full bg-[#163870]/40 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-[#d4af37]/10 blur-3xl"
        />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-slate-400"
          >
            <Link href="/" className="hover:text-[#e6c86b]">
              Home
            </Link>
            <span className="text-[#d4af37]">/</span>
            <Link href="/our-services" className="hover:text-[#e6c86b]">
              Our Services
            </Link>
            <span className="text-[#d4af37]">/</span>
            <span className="text-[#e6c86b]">
              Industrial &amp; Warehousing EPC
            </span>
          </nav>

          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-7">
              <div className="inline-flex flex-wrap items-center gap-2 rounded border border-[#d4af37]/50 bg-[#d4af37]/10 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#e6c86b]">
                <Warehouse className="h-3.5 w-3.5" />
                Engineering Sheet S-00 • PEB &amp; FM2 Slab EPC
              </div>

              <h1 className="font-display text-3xl font-semibold leading-[1.1] tracking-tight sm:text-5xl lg:text-[3.3rem]">
                Warehouse Construction Company India &amp;{" "}
                <span className="text-gold-gradient">PEB Company in India</span>
              </h1>

              <p className="max-w-2xl text-sm leading-7 text-slate-300 sm:text-base">
                Aamira Infraventure Private Limited is a Pan-India{" "}
                
                  warehouse construction company India
                
                , structural{" "}
                PEB company in India,
                and heavy-duty{" "}
                
                  factory construction contractor
                {" "}
                built for manufacturing plants, 3PL hubs, and Grade-A logistics
                estates. Headquartered in Gurugram with a 50+ member permanent
                engineering and site workforce, we mobilize as{" "}
                
                  turnkey PEB warehouse and logistics park EPC contractors India
                {" "}
                and a precision{" "}
                
                  TR34 FM2 laser screed superflat industrial flooring contractor
                
                —engineered from soil plate-load verification through
                lithium-silicate diamond polish.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href="#industrial-rfq"
                  className="inline-flex h-11 items-center gap-2 rounded btn-gold px-6 text-xs font-bold uppercase tracking-wider shadow-lg shadow-[#d4af37]/20 transition-transform hover:scale-[1.02] sm:text-sm"
                >
                  Submit Engineering RFQ
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href={COMPANY.phoneHref}
                  className="inline-flex h-11 items-center gap-2 rounded border border-white/25 bg-white/5 px-5 text-xs font-bold text-white transition-colors hover:border-[#d4af37] hover:text-[#e6c86b] sm:text-sm"
                >
                  <Phone className="h-4 w-4 text-[#d4af37]" />
                  {COMPANY.phoneDisplay}
                </a>
              </div>
            </div>

            {/* Hero Image Frame with Card Scrim Overlay */}
            <div className="lg:col-span-5">
              <div className="relative overflow-hidden rounded-xl border border-[#d4af37]/45 bg-[#061124] p-2 shadow-2xl">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg">
                  <ArchitecturalFrame
                    src={PAGE_IMAGE}
                    alt="Completed Warehouse FM2 flooring and lithium-silicate polish by Aamira Infraventure at LM Steel Ghaziabad"
                    priority
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="h-full w-full"
                  />
                  <div className="card-scrim pointer-events-none absolute inset-0" />
                  <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                    <p className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#e6c86b]">
                      Verified Industrial Proof • Completed
                    </p>
                    <p className="mt-0.5 font-display text-lg font-semibold text-white">
                      Warehouse FM2 Flooring &amp; Polish
                    </p>
                    <p className="text-xs text-slate-200">
                      Client: LM Steel • Ghaziabad, Uttar Pradesh
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ─── TECHNICAL SPEC TELEMETRY STRIP ─── */}
          <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {TELEMETRY_SPECS.map((t) => (
              <div
                key={t.code}
                className="rounded-lg border border-[#d4af37]/30 bg-[#0b2249]/80 p-4 backdrop-blur-sm"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-base font-bold text-[#e6c86b]">
                    {t.code}
                  </span>
                  <span className="h-2 w-2 rounded-full bg-[#d4af37]" />
                </div>
                <div className="mt-1 text-xs font-semibold text-white">
                  {t.label}
                </div>
                <p className="mt-1 text-[11px] leading-snug text-slate-300">
                  {t.note}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── BLUEPRINT SHEET INDEX BAR ─── */}
      <div className="border-b border-[#d4af37]/20 bg-[#061124]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="no-scrollbar flex gap-2 overflow-x-auto py-3 font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-300">
            {[
              { href: "#s-01", label: "S-01 EPC Brief" },
              { href: "#s-02", label: "S-02 PEB vs RCC" },
              { href: "#s-03", label: "S-03 Portal & Roof" },
              { href: "#s-04", label: "S-04 TR34 FM2 Slab" },
              { href: "#s-05", label: "S-05 Joints & Sub-Base" },
              { href: "#s-06", label: "S-06 Docks & Utilities" },
              { href: "#s-07", label: "S-07 Machine Pads" },
              { href: "#s-08", label: "S-08 QA/QC & Proofs" },
              { href: "#s-09", label: "S-09 FAQs" },
            ].map((s) => (
              <a
                key={s.href}
                href={s.href}
                className="shrink-0 rounded border border-white/15 bg-white/5 px-3 py-1.5 transition-colors hover:border-[#d4af37] hover:text-[#e6c86b]"
              >
                {s.label}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* ─── SHEET S-01: INDUSTRIAL EPC BRIEF ─── */}
      <section id="s-01" className="bg-[#f8f7f3] py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            <GsapReveal className="space-y-5 lg:col-span-8">
              <span className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#9a6e04]">
                Sheet S-01 // Industrial EPC Overview
              </span>
              <h2 className="font-display text-2xl font-semibold text-[#0b2249] sm:text-4xl">
                Integrated Structural Steel, Civil Infrastructure &amp;
                Superflat Slab Accountability
              </h2>
              <BlueprintRule />
              <div className="space-y-4 text-sm leading-7 text-slate-700 sm:text-[15px]">
                <p>
                  Modern supply-chain parks and manufacturing units fail when
                  steel fabrication, civil foundations, floor screeding, and
                  fire utilities run under disconnected subcontractors. An
                  accountable warehouse construction company India{" "}
                  unifies geotechnical sub-base prep, anchor-bolt tolerances,
                  clear-span framing, and laser-guided flooring under one
                  engineering command. Aamira Infraventure Private Limited
                  (evolved from MR Infratech Projects, Est. 2018; CIN
                  U42909HR2026PTC140790) approaches every industrial plot as a
                  precision production asset rather than a generic tin shed.
                </p>
                <p>
                  Founded by Mr. Manish Kumar Rai—who started from a dedicated
                  fabrication workshop and brings over 14 years of hands-on
                  civil and PEB execution experience—our company operates as an
                  agile PEB company in India and dependable{" "}
                  factory construction contractor across Delhi
                  NCR, Haryana, Uttar Pradesh, Rajasthan, Gujarat, Bihar, and
                  Pan-India corridors. Our 50+ permanent workforce bridges
                  heavy civil RCC foundations, EOT crane girders, dock aprons,
                  utility piping, and superflat flooring inside one coordinated
                  schedule.
                </p>
                <p>
                  For 3PL operators, e-commerce fulfillment centers, cold-chain
                  investors, and industrial estate developers, selecting{" "}
                  
                    turnkey PEB warehouse and logistics park EPC contractors
                    India
                  {" "}
                  cuts interface disputes before the first anchor bolt drops.
                  When pedestal elevation errors or misaligned crane brackets
                  appear on multi-vendor jobs, costs cascade into rack delays
                  and lost tenant rent. By pairing single-window EPC leadership
                  with a verified{" "}
                  
                    TR34 FM2 laser screed superflat industrial flooring
                    contractor
                  
                  , our sites lock flatness, load transfer, drainage slopes, and
                  fire-ring readiness cleanly from day one.
                </p>
              </div>
            </GsapReveal>

            <aside className="space-y-4 lg:col-span-4">
              <div className="rounded-xl border border-[#0b2249]/20 bg-[#0b2249] p-6 text-white shadow-xl">
                <div className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#e6c86b]">
                  Contractor Profile // HQ Gurugram
                </div>
                <h3 className="mt-2 font-display text-xl font-semibold">
                  Industrial Delivery Credentials
                </h3>
                <ul className="mt-4 space-y-2.5 text-xs leading-relaxed text-slate-200">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#d4af37]" />
                    <span>
                      Heritage: MR Infratech Projects (Est. 2018) → Aamira
                      Infraventure Pvt. Ltd.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#d4af37]" />
                    <span>
                      CIN: U42909HR2026PTC140790 • SF-328, Tower A, Ansal's Corporate Plaza, Palam Vihar, Gurugram.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#d4af37]" />
                    <span>
                      Leadership: Mr. Manish Kumar Rai (14+ years civil &amp;
                      PEB expertise).
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#d4af37]" />
                    <span>
                      Completed FM2 Floor Proof: LM Steel, Ghaziabad (UP).
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#d4af37]" />
                    <span>
                      50+ permanent engineers, foremen, riggers, and skilled site
                      crews.
                    </span>
                  </li>
                </ul>
              </div>
              <div className="rounded-xl border border-[#e2dfd7] bg-white p-5 text-xs leading-6 text-slate-700">
                <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#9a6e04]">
                  Single-Point Scope
                </span>
                <p className="mt-1.5">
                  Operating simultaneously as a{" "}
                  warehouse construction company India,{" "}
                  PEB company in India,{" "}
                  factory construction contractor,{" "}
                  
                    turnkey PEB warehouse and logistics park EPC contractors
                    India
                  
                  , and{" "}
                  
                    TR34 FM2 laser screed superflat industrial flooring
                    contractor
                  
                  .
                </p>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <GoldSwooshDivider />

      {/* ─── SHEET S-02: PEB VS RCC MATRIX ─── */}
      <section id="s-02" className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <GsapReveal className="max-w-3xl space-y-2.5">
            <span className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#9a6e04]">
              Sheet S-02 // Structural Selection Matrix
            </span>
            <h2 className="font-display text-2xl font-semibold text-[#0b2249] sm:text-4xl">
              PEB vs. RCC Industrial Building Engineering Matrix
            </h2>
            <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
              Choosing between pre-engineered steel and cast-in-situ concrete
              shapes foundation tonnage, clear stacking height, erection speed,
              and floor flatness. Compare how a{" "}
              PEB company in India,{" "}
              warehouse construction company India, and{" "}
              factory construction contractor evaluate every
              parameter.
            </p>
          </GsapReveal>

          <div className="mt-8 overflow-x-auto rounded-xl border border-[#e2dfd7] shadow-sm">
            <table className="w-full min-w-[800px] border-collapse text-left text-xs sm:text-sm">
              <thead>
                <tr className="bg-[#061124] text-white">
                  <th className="px-4 py-3.5 font-mono text-[11px] uppercase tracking-wider text-[#e6c86b]">
                    Engineering Parameter
                  </th>
                  <th className="px-4 py-3.5 font-display font-semibold">
                    PEB Steel Structure (IS 800)
                  </th>
                  <th className="px-4 py-3.5 font-display font-semibold">
                    RCC Industrial Frame (IS 456)
                  </th>
                  <th className="px-4 py-3.5 font-display font-semibold">
                    EPC Recommendation
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e2dfd7]">
                {PEB_VS_RCC_MATRIX.map((row, idx) => (
                  <tr
                    key={row.parameter}
                    className={idx % 2 === 1 ? "bg-[#f8f7f3]" : "bg-white"}
                  >
                    <td className="px-4 py-3.5 font-display font-semibold text-[#0b2249]">
                      {row.parameter}
                    </td>
                    <td className="px-4 py-3.5 text-slate-700">{row.peb}</td>
                    <td className="px-4 py-3.5 text-slate-700">{row.rcc}</td>
                    <td className="px-4 py-3.5 text-xs font-medium text-[#0b2249]">
                      {row.verdict}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-2">
            <div className="rounded-xl border border-[#e2dfd7] bg-[#f8f7f3] p-6">
              <h3 className="font-display text-lg font-semibold text-[#0b2249]">
                When Hybrid RCC + PEB Wins
              </h3>
              <p className="mt-2 text-sm leading-7 text-slate-700">
                Many manufacturing campuses combine multi-level RCC office and
                utility blocks with clear-span PEB production bays. Acting as
                both a factory construction contractor and a{" "}
                PEB company in India, Aamira Infraventure
                engineers clean expansion joints between rigid concrete offices
                and flexible steel portals so thermal movement never cracks
                drywall partitions. Meanwhile, our{" "}
                
                  turnkey PEB warehouse and logistics park EPC contractors India
                {" "}
                team aligns dock floors smoothly across both structural systems.
              </p>
            </div>
            <div className="rounded-xl border border-[#e2dfd7] bg-[#f8f7f3] p-6">
              <h3 className="font-display text-lg font-semibold text-[#0b2249]">
                Designing For Future Expansion Bays
              </h3>
              <p className="mt-2 text-sm leading-7 text-slate-700">
                Fast-growing manufacturers rarely freeze capacity at Phase 1. A
                thoughtful warehouse construction company India{" "}
                sizes end-wall columns as expandable rigid frames, stubs utility
                tees onto fire-ring mains, and provisions tie-in armor bars for
                a{" "}
                
                  TR34 FM2 laser screed superflat industrial flooring contractor
                {" "}
                and{" "}
                
                  turnkey PEB warehouse and logistics park EPC contractors India
                {" "}
                so future floor lanes continue at identical datum elevation
                without ramps or forklift bumps.
              </p>
            </div>
          </div>

          {/* Industrial Sector Profiles Matrix */}
          <div className="mt-12">
            <h3 className="font-display text-xl font-semibold text-[#0b2249] sm:text-2xl">
              Industrial Asset &amp; Sector Configuration Matrix
            </h3>
            <p className="mt-2 text-sm text-slate-600">
              How our warehouse construction company India,{" "}
              PEB company in India,{" "}
              factory construction contractor,{" "}
              
                turnkey PEB warehouse and logistics park EPC contractors India
              
              , and{" "}
              
                TR34 FM2 laser screed superflat industrial flooring contractor
              {" "}
              adapt frame, roof, slab, and dock specifications per industry.
            </p>
            <div className="mt-5 overflow-x-auto rounded-xl border border-[#e2dfd7] shadow-sm">
              <table className="w-full min-w-[820px] border-collapse text-left text-xs">
                <thead>
                  <tr className="bg-[#061124] text-white">
                    <th className="px-4 py-3 font-display font-semibold">Industrial Sector</th>
                    <th className="px-4 py-3 font-display font-semibold">Frame &amp; Structural System</th>
                    <th className="px-4 py-3 font-display font-semibold">Floor Slab Specification</th>
                    <th className="px-4 py-3 font-display font-semibold">Envelope &amp; Utilities</th>
                    <th className="px-4 py-3 font-display font-semibold">EPC Scope Ownership</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#e2dfd7]">
                  {INDUSTRIAL_SECTOR_PROFILES.map((row, idx) => (
                    <tr key={row.sector} className={idx % 2 === 1 ? "bg-[#f8f7f3]" : "bg-white"}>
                      <td className="px-4 py-3.5 align-top font-display font-semibold text-[#0b2249]">{row.sector}</td>
                      <td className="px-4 py-3.5 align-top text-slate-700">{row.structure}</td>
                      <td className="px-4 py-3.5 align-top text-slate-700">{row.floorSpec}</td>
                      <td className="px-4 py-3.5 align-top text-slate-700">
                        <div>{row.envelope}</div>
                        <div className="mt-1 text-[11px] font-medium text-[#9a6e04]">{row.utilities}</div>
                      </td>
                      <td className="px-4 py-3.5 align-top text-slate-700">{row.role}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* ─── SHEET S-03: PORTAL FRAME & ROOFING SCHEDULE ─── */}
      <section
        id="s-03"
        className="border-y border-[#d4af37]/20 bg-blueprint-dark py-14 text-white sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <GsapReveal className="max-w-3xl space-y-2.5">
            <span className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#e6c86b]">
              Sheet S-03 // Primary Steel &amp; Envelope Schedule
            </span>
            <h2 className="font-display text-2xl font-semibold sm:text-4xl">
              Clear-Span Portal Frame, Roofing, Insulation &amp; Skylight Table
            </h2>
            <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
              Steel tonnage alone never defines quality—connection detailing,
              wind uplift bracing, corrosion priming, and standing-seam leak
              prevention determine decades of dry operation inside sheds built
              by a PEB company in India,{" "}
              
                turnkey PEB warehouse and logistics park EPC contractors India
              
              , and warehouse construction company India.
            </p>
          </GsapReveal>

          <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {PORTAL_ENVELOPE_SPECS.map((item) => (
              <div
                key={item.component}
                className="flex flex-col rounded-xl border border-[#d4af37]/25 bg-[#0b2249]/75 p-5"
              >
                <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#e6c86b]">
                  {item.code}
                </span>
                <h3 className="mt-2 font-display text-base font-semibold text-white">
                  {item.component}
                </h3>
                <p className="mt-2 text-xs leading-6 text-slate-300">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-8 rounded-xl border border-white/15 bg-[#061124]/70 p-6 text-sm leading-7 text-slate-300">
            <p>
              Before erection cranes enter the plot,{" "}
              
                turnkey PEB warehouse and logistics park EPC contractors India
              {" "}
              run IS 875 regional wind-gust simulations, solar-panel roof dead
              load allowances, and sprinkler piping hanger loads straight into
              primary frame models. That disciplined upfront check by our{" "}
              PEB company in India and{" "}
              
                factory construction contractor
              {" "}
              engineers stops costly post-handover roof retrofits when clients
              add rooftop solar arrays or heavy HVAC units later.
            </p>
          </div>

          <div className="mt-8 overflow-x-auto rounded-xl border border-[#d4af37]/30">
            <table className="w-full min-w-[760px] border-collapse text-left text-xs">
              <thead>
                <tr className="bg-[#061124] text-[#e6c86b]">
                  <th className="px-4 py-3 font-mono text-[11px] uppercase tracking-wider">Structural &amp; Coating Assembly</th>
                  <th className="px-4 py-3 font-mono text-[11px] uppercase tracking-wider">Code / Basis</th>
                  <th className="px-4 py-3 font-display font-semibold text-white">Design Specification</th>
                  <th className="px-4 py-3 font-display font-semibold text-white">Accountable Team</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10 bg-[#0b2249]/75 text-slate-200">
                {CORROSION_WIND_TABLE.map((row) => (
                  <tr key={row.assembly}>
                    <td className="px-4 py-3 font-semibold text-white">{row.assembly}</td>
                    <td className="px-4 py-3 font-mono text-[11px] text-[#e6c86b]">{row.standard}</td>
                    <td className="px-4 py-3">{row.spec}</td>
                    <td className="px-4 py-3 text-slate-300">{row.owner}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ─── SHEET S-04: DEEP-DIVE TR34 FM2 PROCEDURE + LM STEEL PROOF ─── */}
      <section id="s-04" className="bg-[#f8f7f3] py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-start gap-10 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-5">
              <span className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#9a6e04]">
                Sheet S-04 // Superflat Flooring Protocol
              </span>
              <h2 className="font-display text-2xl font-semibold text-[#0b2249] sm:text-4xl">
                TR34 FM2 Laser-Screed Slab &amp; Lithium-Silicate Diamond Polish
              </h2>
              <p className="text-sm leading-7 text-slate-700">
                High-bay racking and very-narrow-aisle (VNA) forklifts amplify
                tiny floor waves into severe mast sway at full reach height.
                That is why institutional investors retain a specialist{" "}
                
                  TR34 FM2 laser screed superflat industrial flooring contractor
                {" "}
                rather than accepting hand-leveled concrete.
              </p>

              {/* LM Steel Proof Card */}
              <div className="overflow-hidden rounded-2xl border border-[#d4af37]/50 bg-[#0b2249] text-white shadow-xl">
                <div className="p-6">
                  <div className="inline-flex items-center gap-1.5 rounded bg-[#d4af37]/20 px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-[#e6c86b]">
                    <Award className="h-3.5 w-3.5" />
                    Completed Field Proof
                  </div>
                  <h3 className="mt-3 font-display text-xl font-semibold">
                    LM Steel — Ghaziabad, Uttar Pradesh
                  </h3>
                  <p className="mt-1 text-xs font-medium text-[#e6c86b]">
                    Scope: Warehouse FM2 Industrial Flooring &amp; Diamond
                    Polish • Status: Completed
                  </p>
                  <p className="mt-3 text-xs leading-6 text-slate-200">
                    Executed for LM Steel in Ghaziabad&apos;s demanding
                    industrial belt, this completed slab proves our field
                    capability as a{" "}
                    
                      TR34 FM2 laser screed superflat industrial flooring
                      contractor
                    
                    ,{" "}
                    warehouse construction company India, and{" "}
                    factory construction contractor. Dense
                    surface consolidation, crisp joint sealing, and
                    lithium-silicate diamond polishing delivered dust-free,
                    high-abrasion steel-storage readiness on schedule.
                  </p>
                </div>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
              {FM2_PROCEDURE_STEPS.map((s) => (
                <div
                  key={s.step}
                  className="rounded-xl border border-[#e2dfd7] bg-white p-5 shadow-sm"
                >
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded bg-[#0b2249] font-mono text-xs font-bold text-[#e6c86b]">
                      {s.step}
                    </span>
                    <Ruler className="h-4 w-4 text-[#9a6e04]" />
                  </div>
                  <h3 className="mt-3 font-display text-base font-semibold text-[#0b2249]">
                    {s.title}
                  </h3>
                  <p className="mt-2 text-xs leading-6 text-slate-600">
                    {s.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Parallel PEB + FM2 Slab Critical Path Table */}
          <div className="mt-12">
            <h3 className="font-display text-xl font-semibold text-[#0b2249] sm:text-2xl">
              Parallel PEB Erection &amp; Superflat Slab Critical Path
            </h3>
            <p className="mt-1.5 text-sm text-slate-600">
              Illustrative overlapping sequence (actual duration depends on
              plot size and bay count) executed by{" "}
              
                turnkey PEB warehouse and logistics park EPC contractors India
              
              , a PEB company in India,{" "}
              warehouse construction company India,{" "}
              factory construction contractor, and{" "}
              
                TR34 FM2 laser screed superflat industrial flooring contractor
              
              .
            </p>
            <div className="mt-4 overflow-x-auto rounded-xl border border-[#e2dfd7] shadow-sm">
              <table className="w-full min-w-[760px] border-collapse text-left text-xs">
                <thead>
                  <tr className="bg-[#061124] text-white">
                    <th className="px-4 py-3 font-mono text-[11px] uppercase tracking-wider text-[#e6c86b]">Window</th>
                    <th className="px-4 py-3 font-display font-semibold">Primary Site Activity</th>
                    <th className="px-4 py-3 font-display font-semibold">Parallel Workstream</th>
                    <th className="px-4 py-3 font-display font-semibold">Accountable Team</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#e2dfd7] bg-white">
                  {SLAB_PHASE_SCHEDULE.map((row, idx) => (
                    <tr key={row.phase} className={idx % 2 === 1 ? "bg-[#f8f7f3]" : "bg-white"}>
                      <td className="px-4 py-3 font-mono text-[11px] font-bold text-[#9a6e04]">{row.phase}</td>
                      <td className="px-4 py-3 font-semibold text-[#0b2249]">{row.activity}</td>
                      <td className="px-4 py-3 text-slate-700">{row.parallel}</td>
                      <td className="px-4 py-3 text-slate-700">{row.owner}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-xs leading-6 text-slate-600">
              Overlapping steel fabrication with plinth casting lets{" "}
              
                turnkey PEB warehouse and logistics park EPC contractors India
              {" "}
              shorten idle days before our{" "}
              
                TR34 FM2 laser screed superflat industrial flooring contractor
              
              , warehouse construction company India,{" "}
              PEB company in India, and{" "}
              factory construction contractor hand over
              tenant-ready racking aisles.
            </p>
          </div>
        </div>
      </section>

      {/* ─── SHEET S-05: ARMORED DOWEL JOINT & SUB-BASE GUIDE ─── */}
      <section id="s-05" className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <GsapReveal className="max-w-3xl space-y-2.5">
            <span className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#9a6e04]">
              Sheet S-05 // Joint &amp; Sub-Base Mechanics
            </span>
            <h2 className="font-display text-2xl font-semibold text-[#0b2249] sm:text-4xl">
              Steel-Armored Dowel Joint &amp; Plate-Load Sub-Base Compaction
              Guide
            </h2>
            <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
              Even premium M30+ concrete cracks prematurely when placed over
              uneven sub-bases or unarmored construction joints. Every{" "}
              
                TR34 FM2 laser screed superflat industrial flooring contractor
              {" "}
              and warehouse construction company India treats
              ground beneath the slab with structural precision.
            </p>
          </GsapReveal>

          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {[
              {
                tag: "Sub-Base Compaction",
                title: "CBR, GSB & Plate-Load Verification",
                body: "Before lean concrete rolls out, soft pockets are excavated and replaced with moisture-conditioned granular layers compacted in lifts. Plate-load testing verifies uniform modulus of subgrade reaction for a TR34 FM2 laser screed superflat industrial flooring contractor and turnkey PEB warehouse and logistics park EPC contractors India.",
              },
              {
                tag: "Load Transfer Joints",
                title: "Steel-Armored Dowel & Plate Systems",
                body: "Free-movement pour lanes separate panels using heavy steel edge rails and diamond/plate dowels that pass wheel loads across joints without differential stepping. Specified by a warehouse construction company India and factory construction contractor so hard polyurethane reach-truck wheels glide without impact chipping.",
              },
              {
                tag: "Moisture & Shrinkage",
                title: "Vapor Barrier, Early Saw-Cut & Polyurea",
                body: "Overlapped heavy-gauge polyethylene sheeting blocks rising moisture vapor that causes curling. Early-entry saw cuts relieve drying shrinkage stress cleanly, then semi-rigid polyurea fills support joint shoulders—standard practice for a PEB company in India paired with a TR34 FM2 laser screed superflat industrial flooring contractor.",
              },
            ].map((card) => (
              <div
                key={card.title}
                className="rounded-xl border border-[#e2dfd7] bg-[#f8f7f3] p-6"
              >
                <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#9a6e04]">
                  {card.tag}
                </span>
                <h3 className="mt-2 font-display text-lg font-semibold text-[#0b2249]">
                  {card.title}
                </h3>
                <p className="mt-2.5 text-xs leading-6 text-slate-700 sm:text-sm">
                  {card.body}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-8 rounded-xl border border-[#0b2249]/15 bg-[#0b2249] p-6 text-white sm:p-8">
            <h3 className="font-display text-lg font-semibold text-[#e6c86b]">
              Why Column Isolation Diamonds &amp; Lithium-Silicate Densifiers
              Matter
            </h3>
            <p className="mt-2 text-sm leading-7 text-slate-200">
              PEB columns transfer wind and crane moments into footings that
              behave differently from floating ground slabs. Rotating diamond
              isolation joints around every steel pedestal stops radial corner
              cracks. Combined with chemical lithium-silicate densification—which
              penetrates free lime to harden top wear matrices—a{" "}
              
                TR34 FM2 laser screed superflat industrial flooring contractor
              
              , PEB company in India,{" "}
              factory construction contractor, and{" "}
              
                turnkey PEB warehouse and logistics park EPC contractors India
              {" "}
              deliver dust-free, easy-clean floors engineered for continuous
              industrial shifts.
            </p>
          </div>

          <div className="mt-10 overflow-x-auto rounded-xl border border-[#e2dfd7] shadow-sm">
            <table className="w-full min-w-[780px] border-collapse text-left text-xs">
              <thead>
                <tr className="bg-[#061124] text-white">
                  <th className="px-4 py-3 font-display font-semibold">Slab / Joint Element</th>
                  <th className="px-4 py-3 font-display font-semibold">Execution Method</th>
                  <th className="px-4 py-3 font-display font-semibold">Failure Prevented</th>
                  <th className="px-4 py-3 font-display font-semibold">Responsible Specialist</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e2dfd7]">
                {JOINT_TOLERANCE_TABLE.map((row, idx) => (
                  <tr key={row.element} className={idx % 2 === 1 ? "bg-[#f8f7f3]" : "bg-white"}>
                    <td className="px-4 py-3 font-semibold text-[#0b2249]">{row.element}</td>
                    <td className="px-4 py-3 text-slate-700">{row.method}</td>
                    <td className="px-4 py-3 text-slate-700">{row.riskIfMissed}</td>
                    <td className="px-4 py-3 text-slate-700">{row.owner}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ─── SHEET S-06: DOCKS, APRONS, FIRE & VENTILATION GRID ─── */}
      <section
        id="s-06"
        className="border-y border-[#d4af37]/20 bg-blueprint-dark py-14 text-white sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <GsapReveal className="max-w-3xl space-y-2.5">
            <span className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#e6c86b]">
              Sheet S-06 // External Yard &amp; Life-Safety Utilities
            </span>
            <h2 className="font-display text-2xl font-semibold sm:text-4xl">
              Dock Leveller, M30+ Apron, Fire Hydrant Ring &amp; Turbo-Ventilator
              Utility Spec Grid
            </h2>
            <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
              Throughput hinges on yard flow, truck turnaround speed, indoor air
              movement, and insurer-approved fire hydraulics engineered by{" "}
              
                turnkey PEB warehouse and logistics park EPC contractors India
              {" "}
              and a seasoned{" "}
              warehouse construction company India.
            </p>
          </GsapReveal>

          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {UTILITY_SPEC_GRID.map((u) => {
              const Icon = u.icon;
              return (
                <div
                  key={u.title}
                  className="rounded-xl border border-[#d4af37]/25 bg-[#0b2249]/75 p-6"
                >
                  <Icon className="h-6 w-6 text-[#e6c86b]" />
                  <h3 className="mt-3 font-display text-lg font-semibold text-white">
                    {u.title}
                  </h3>
                  <p className="mt-2 text-xs leading-6 text-slate-200">
                    {u.spec}
                  </p>
                  <p className="mt-3 border-t border-white/10 pt-2.5 text-[11px] leading-5 text-[#e6c86b]">
                    {u.note}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="mt-8 rounded-xl border border-white/15 bg-[#061124]/80 p-6">
            <h3 className="flex items-center gap-2 font-display text-lg font-semibold text-[#e6c86b]">
              <Wrench className="h-5 w-5" />
              External Yard, Fire-Tender &amp; Utility Trench Compliance Notes
            </h3>
            <p className="mt-2.5 text-sm leading-7 text-slate-300">
              Multi-tenant logistics parks fail operational audits when fire
              tenders cannot turn cleanly around dock aprons or rainwater backs
              up into electrical rooms. Our{" "}
              
                turnkey PEB warehouse and logistics park EPC contractors India
              {" "}
              teams elevate finished floor levels above peak stormwater flood
              marks, construct reinforced concrete weighbridge pits and DG
              plinths, isolate transformer oil containment bunds, and run looped
              ductile-iron hydrant mains modeled on our completed 100mm DI water
              pipeline work. Every apron joint, turbo-ventilator curb, and cable
              duct bank is signed off jointly with our{" "}
              
                warehouse construction company India
              
              , PEB company in India,{" "}
              
                factory construction contractor
              
              , and{" "}
              
                TR34 FM2 laser screed superflat industrial flooring contractor
              {" "}
              leads prior to handover.
            </p>
          </div>
        </div>
      </section>

      {/* ─── SHEET S-07: MACHINE FOUNDATION & DRAINAGE CHECKLIST ─── */}
      <section id="s-07" className="bg-[#f8f7f3] py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <GsapReveal className="max-w-3xl space-y-2.5">
            <span className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#9a6e04]">
              Sheet S-07 // Manufacturing Plant Checklist
            </span>
            <h2 className="font-display text-2xl font-semibold text-[#0b2249] sm:text-4xl">
              Factory Machine-Foundation &amp; Heavy-Duty Drainage Checklist
            </h2>
            <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
              Heavy manufacturing plants demand dynamic load control,
              chemical-safe drainage, and crane alignment beyond standard
              storage sheds. Here is the engineering checklist enforced by our{" "}
              factory construction contractor,{" "}
              PEB company in India,{" "}
              
                turnkey PEB warehouse and logistics park EPC contractors India
              
              , and warehouse construction company India{" "}
              supervisors.
            </p>
          </GsapReveal>

          <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {FACTORY_CHECKLIST.map((item, idx) => (
              <div
                key={item.title}
                className="rounded-xl border border-[#e2dfd7] bg-white p-5 shadow-sm"
              >
                <div className="flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-wider text-[#9a6e04]">
                  <Cog className="h-3.5 w-3.5 text-[#0b2249]" />
                  CHK-{String(idx + 1).padStart(2, "0")}
                </div>
                <h3 className="mt-2.5 font-display text-base font-semibold text-[#0b2249]">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs leading-6 text-slate-600">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10">
            <h3 className="font-display text-xl font-semibold text-[#0b2249] sm:text-2xl">
              Industrial Material &amp; Specification Baseline Ledger
            </h3>
            <p className="mt-1.5 text-sm text-slate-600">
              Minimum material grades specified by our{" "}
              PEB company in India,{" "}
              warehouse construction company India,{" "}
              factory construction contractor,{" "}
              
                turnkey PEB warehouse and logistics park EPC contractors India
              
              , and{" "}
              
                TR34 FM2 laser screed superflat industrial flooring contractor
              
              .
            </p>
            <div className="mt-4 overflow-x-auto rounded-xl border border-[#e2dfd7] shadow-sm">
              <table className="w-full min-w-[740px] border-collapse text-left text-xs">
                <thead>
                  <tr className="bg-[#061124] text-white">
                    <th className="px-4 py-3 font-display font-semibold">Material / Assembly</th>
                    <th className="px-4 py-3 font-display font-semibold">Engineering Specification</th>
                    <th className="px-4 py-3 font-display font-semibold">Discipline Accountability</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#e2dfd7] bg-white">
                  {INDUSTRIAL_MATERIAL_LEDGER.map((row, idx) => (
                    <tr key={row.material} className={idx % 2 === 1 ? "bg-[#f8f7f3]" : "bg-white"}>
                      <td className="px-4 py-3 font-semibold text-[#0b2249]">{row.material}</td>
                      <td className="px-4 py-3 text-slate-700">{row.spec}</td>
                      <td className="px-4 py-3 text-slate-700">{row.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-xs leading-6 text-slate-600">
              Batch-level steel heat numbers, cube breaks, and hardener coverage
              logs are verified by{" "}
              
                turnkey PEB warehouse and logistics park EPC contractors India
              
              , our PEB company in India,{" "}
              factory construction contractor,{" "}
              warehouse construction company India, and{" "}
              
                TR34 FM2 laser screed superflat industrial flooring contractor
              {" "}
              before structural erection and slab curing proceed.
            </p>
          </div>
        </div>
      </section>

      <GoldSwooshDivider />

      {/* ─── SHEET S-08: QA/QC LEDGER, PAN-INDIA CORRIDORS & PROOFS ─── */}
      <section id="s-08" className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <GsapReveal className="max-w-3xl space-y-2.5">
            <span className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#9a6e04]">
              Sheet S-08 // Inspection Ledger &amp; Execution Proofs
            </span>
            <h2 className="font-display text-2xl font-semibold text-[#0b2249] sm:text-4xl">
              Industrial QA/QC Inspection Ledger &amp; Real Project Proofs
            </h2>
            <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
              Documented accountability across every structural bolt, NDT weld
              check, plate-load curve, and TR34 flatness trace delivered by
              Aamira Infraventure—your reliable{" "}
              warehouse construction company India,{" "}
              PEB company in India,{" "}
              factory construction contractor,{" "}
              
                turnkey PEB warehouse and logistics park EPC contractors India
              
              , and{" "}
              
                TR34 FM2 laser screed superflat industrial flooring contractor
              
              .
            </p>
          </GsapReveal>

          <div className="mt-8 overflow-x-auto rounded-xl border border-[#e2dfd7] shadow-sm">
            <table className="w-full min-w-[780px] border-collapse text-left text-xs">
              <thead>
                <tr className="bg-[#061124] text-white">
                  <th className="px-4 py-3 font-display font-semibold">Inspection Item</th>
                  <th className="px-4 py-3 font-mono text-[11px] uppercase tracking-wider text-[#e6c86b]">Standard / Code</th>
                  <th className="px-4 py-3 font-display font-semibold">Responsible Discipline</th>
                  <th className="px-4 py-3 font-display font-semibold">Release Gate</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e2dfd7]">
                {INDUSTRIAL_QA_LEDGER.map((row, idx) => (
                  <tr key={row.check} className={idx % 2 === 1 ? "bg-[#f8f7f3]" : "bg-white"}>
                    <td className="px-4 py-3 font-semibold text-[#0b2249]">{row.check}</td>
                    <td className="px-4 py-3 font-mono text-[11px] text-[#9a6e04]">{row.code}</td>
                    <td className="px-4 py-3 text-slate-700">{row.owner}</td>
                    <td className="px-4 py-3 text-slate-700">{row.gate}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Proof Cards */}
          <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {INDUSTRIAL_PROOFS.map((p) => (
              <div
                key={p.project}
                className="rounded-xl border border-[#e2dfd7] bg-[#f8f7f3] p-5"
              >
                <div className="font-display text-base font-semibold text-[#0b2249]">
                  {p.project}
                </div>
                <div className="mt-1 flex items-center gap-1 text-[11px] text-slate-600">
                  <MapPin className="h-3 w-3 text-[#9a6e04]" />
                  {p.location}
                </div>
                <div className="mt-1 font-mono text-[10px] font-bold uppercase tracking-wider text-[#9a6e04]">
                  {p.client}
                </div>
                <p className="mt-2 text-xs leading-5 text-slate-700">
                  {p.relevance}
                </p>
              </div>
            ))}
          </div>

          {/* Industrial Risk Mitigation Matrix */}
          <div className="mt-10">
            <h3 className="flex items-center gap-2 font-display text-xl font-semibold text-[#0b2249] sm:text-2xl">
              <ShieldCheck className="h-5 w-5 text-[#9a6e04]" />
              Industrial EPC Risk &amp; Mitigation Matrix
            </h3>
            <p className="mt-2 text-sm text-slate-600">
              How our warehouse construction company India,{" "}
              PEB company in India,{" "}
              factory construction contractor,{" "}
              
                turnkey PEB warehouse and logistics park EPC contractors India
              
              , and{" "}
              
                TR34 FM2 laser screed superflat industrial flooring contractor
              {" "}
              prevent schedule slips and structural rework on demanding
              industrial plots.
            </p>
            <div className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              {INDUSTRIAL_RISK_MATRIX.map((r) => (
                <div key={r.risk} className="rounded-xl border border-[#e2dfd7] bg-[#f8f7f3] p-4">
                  <div className="font-display text-sm font-semibold text-[#0b2249]">{r.risk}</div>
                  <div className="mt-1 font-mono text-[10px] font-semibold uppercase text-[#9a6e04]">{r.impact}</div>
                  <p className="mt-2 text-xs leading-5 text-slate-700">{r.mitigation}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Industrial Handover Dossier */}
          <div className="mt-10 rounded-2xl border border-[#0b2249]/20 bg-[#0b2249] p-6 text-white sm:p-8">
            <h3 className="flex items-center gap-2 font-display text-xl font-semibold text-[#e6c86b]">
              <ClipboardCheck className="h-5 w-5" />
              Industrial Handover &amp; Insurer Compliance Dossier
            </h3>
            <p className="mt-1.5 text-xs leading-6 text-slate-300 sm:text-sm">
              Every asset delivered by our{" "}
              
                turnkey PEB warehouse and logistics park EPC contractors India
              
              , PEB company in India,{" "}
              
                warehouse construction company India
              
              ,{" "}
              
                factory construction contractor
              
              , and{" "}
              
                TR34 FM2 laser screed superflat industrial flooring contractor
              {" "}
              closes with an indexed technical binder covering these eight
              records.
            </p>
                <div className="mt-5 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
              {RFQ_HANDOVER_KIT.map((doc) => (
                <div key={doc.title} className="rounded-lg border border-white/15 bg-white/5 p-4">
                  <div className="font-display text-sm font-semibold text-white">{doc.title}</div>
                  <p className="mt-1.5 text-xs leading-5 text-slate-300">{doc.detail}</p>
                </div>
              ))}
            </div>
            <p className="mt-4 text-xs leading-6 text-slate-300">
              Both greenfield developers and multi-site operators rely on our{" "}
              
                turnkey PEB warehouse and logistics park EPC contractors India
              
              ,{" "}
              
                TR34 FM2 laser screed superflat industrial flooring contractor
              
              ,{" "}
              
                warehouse construction company India
              
              , PEB company in India,
              and{" "}
              
                factory construction contractor
              {" "}
              records for insurer approval and tenant onboarding.
            </p>
          </div>

          {/* 6-Point Buyer Procurement Checklist */}
          <div className="mt-10 rounded-xl border border-[#e2dfd7] bg-[#f8f7f3] p-6 sm:p-8">
            <h3 className="font-display text-xl font-semibold text-[#0b2249]">
              Pre-Award Buyer Checklist: 6 Engineering Gates Before Signing
            </h3>
            <div className="mt-4 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
              {BUYER_PROCUREMENT_CHECKS.map((chk, idx) => (
                <div
                  key={chk}
                  className="flex items-start gap-2.5 rounded-lg border border-[#e2dfd7] bg-white p-3.5 text-xs leading-5 text-slate-700"
                >
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded bg-[#0b2249] font-mono text-[10px] font-bold text-[#e6c86b]">
                    {idx + 1}
                  </span>
                  <span>{chk}</span>
                </div>
              ))}
            </div>
            <p className="mt-4 text-xs leading-6 text-slate-600">
              Industrial investors shortlisting{" "}
              
                turnkey PEB warehouse and logistics park EPC contractors India
              {" "}
              verify that every structural drawing, flatness trace from a{" "}
              
                TR34 FM2 laser screed superflat industrial flooring contractor
              
              , and hydrant log stays auditable prior to contract award.
            </p>
          </div>

          {/* Pan-India Industrial Corridor Engineering Table */}
          <div className="mt-10 overflow-x-auto rounded-xl border border-[#e2dfd7] shadow-sm">
            <table className="w-full min-w-[760px] border-collapse text-left text-xs">
              <thead>
                <tr className="bg-[#061124] text-white">
                  <th className="px-4 py-3 font-display font-semibold">Industrial Corridor</th>
                  <th className="px-4 py-3 font-display font-semibold">Primary Asset Mix</th>
                  <th className="px-4 py-3 font-display font-semibold">Regional Engineering &amp; Execution Focus</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e2dfd7] bg-white">
                {CORRIDOR_ENGINEERING_TABLE.map((row, idx) => (
                  <tr key={row.corridor} className={idx % 2 === 1 ? "bg-[#f8f7f3]" : "bg-white"}>
                    <td className="px-4 py-3.5 align-top font-semibold text-[#0b2249]">{row.corridor}</td>
                    <td className="px-4 py-3.5 align-top text-slate-700">{row.focus}</td>
                    <td className="px-4 py-3.5 align-top text-slate-700">{row.notes}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* EHS & Pan-India Corridors */}
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {[
              {
                icon: HardHat,
                title: "EHS & Safe Lifting Governance",
                desc: "Mandatory PPE, crane lift plans, harness lifelines during roofing, hot-work permits, and zero-incident supervision across every PEB company in India and factory construction contractor site.",
              },
              {
                icon: Compass,
                title: "North & West Industrial Corridors",
                desc: "Deploying from Gurugram HQ across Delhi NCR, Ghaziabad, Faridabad, Manesar, Neemrana, Bhiwadi, Ahmedabad, and Surat as an agile warehouse construction company India and turnkey PEB warehouse and logistics park EPC contractors India.",
              },
              {
                icon: Hammer,
                title: "East, Central & South Growth Hubs",
                desc: "Proven interstate mobilization across UP, Bihar, Rajasthan, Madhya Pradesh, Gujarat, and Pan-India corridors with our TR34 FM2 laser screed superflat industrial flooring contractor specialists.",
              },
            ].map((c) => {
              const Icon = c.icon;
              return (
                <div
                  key={c.title}
                  className="rounded-xl border border-[#e2dfd7] bg-white p-5 shadow-sm"
                >
                  <Icon className="h-5 w-5 text-[#9a6e04]" />
                  <h3 className="mt-2.5 font-display text-base font-semibold text-[#0b2249]">
                    {c.title}
                  </h3>
                  <p className="mt-2 text-xs leading-6 text-slate-600">
                    {c.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─── SHEET S-09: INDUSTRIAL BUYER FAQs ─── */}
      <section id="s-09" className="border-t border-[#e2dfd7] bg-[#f8f7f3] py-14 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <GsapReveal className="text-center">
            <span className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#9a6e04]">
              Sheet S-09 // Buyer Engineering FAQs
            </span>
            <h2 className="mt-2 font-display text-2xl font-semibold text-[#0b2249] sm:text-4xl">
              Frequently Asked Questions on PEB, Factory &amp; FM2 Warehouse
              Construction
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-sm text-slate-600">
              Practical technical answers from Aamira Infraventure—your{" "}
              warehouse construction company India,{" "}
              PEB company in India, and{" "}
              factory construction contractor.
            </p>
          </GsapReveal>

          <div className="mt-8 space-y-3">
            {FAQS.map((faq, idx) => (
              <details
                key={faq.question}
                open={idx === 0}
                className="group rounded-xl border border-[#e2dfd7] bg-white open:border-[#d4af37] open:shadow-sm"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-left font-display text-sm font-semibold text-[#0b2249] sm:text-base">
                  <span>{faq.question}</span>
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded border border-[#d4af37]/50 bg-[#f8f7f3] font-mono text-sm text-[#9a6e04] transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <div className="border-t border-[#e2dfd7]/70 px-5 py-4 text-xs leading-6 text-slate-700 sm:text-sm sm:leading-7">
                  {faq.answer}
                </div>
              </details>
            ))}
          </div>

          <p className="mt-6 text-center text-xs leading-6 text-slate-600">
            Have custom crane-bay loads, cold-chain insulation, or narrow-aisle
            flatness targets? Speak directly with our{" "}
            warehouse construction company India,{" "}
            PEB company in India,{" "}
            factory construction contractor,{" "}
            
              turnkey PEB warehouse and logistics park EPC contractors India
            
            , and{" "}
            
              TR34 FM2 laser screed superflat industrial flooring contractor
            {" "}
            engineering desk—trusted as{" "}
            
              turnkey PEB warehouse and logistics park EPC contractors India
            {" "}
            and a{" "}
            
              TR34 FM2 laser screed superflat industrial flooring contractor
            {" "}
            across industrial parks nationwide.
          </p>
        </div>
      </section>

      {/* ─── INLINE ENGINEERING RFQ DESK ─── */}
      <section
        id="industrial-rfq"
        className="border-t border-[#d4af37]/30 bg-blueprint-dark py-14 text-white sm:py-20"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-start gap-10 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-5">
              <span className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.18em] text-[#e6c86b]">
                <Factory className="h-3.5 w-3.5" />
                Industrial Estimation &amp; RFQ Desk
              </span>
              <h2 className="font-display text-2xl font-semibold sm:text-3xl">
                Request Your PEB, Factory or TR34 FM2 Flooring Proposal
              </h2>
              <p className="text-sm leading-7 text-slate-300">
                Share your plot location, eave height, crane capacity, racking
                load, and slab schedule. Whether hiring a{" "}
                
                  warehouse construction company India
                
                , PEB company in India,{" "}
                
                  factory construction contractor
                
                ,{" "}
                
                  turnkey PEB warehouse and logistics park EPC contractors India
                
                , or{" "}
                
                  TR34 FM2 laser screed superflat industrial flooring contractor
                
                , our Gurugram engineering desk replies within one business day.
              </p>
              <div className="rounded-xl border border-[#d4af37]/30 bg-[#0b2249]/75 p-5 text-xs leading-6 text-slate-200">
                <div className="font-display text-sm font-semibold text-[#e6c86b]">
                  Corporate Engineering Office
                </div>
                <p className="mt-1">{COMPANY.corporateOffice.full}</p>
                <p className="mt-2 font-semibold text-white">
                  Phone:{" "}
                  <a
                    href={COMPANY.phoneHref}
                    className="text-[#e6c86b] hover:underline"
                  >
                    {COMPANY.phoneDisplay}
                  </a>
                </p>
                <p className="font-semibold text-white">
                  Email:{" "}
                  <a
                    href={`mailto:${COMPANY.emailPrimary}`}
                    className="text-[#e6c86b] hover:underline"
                  >
                    {COMPANY.emailPrimary}
                  </a>
                </p>
              </div>
              <div className="flex flex-wrap gap-2 text-xs">
                <Link
                  href="/our-services"
                  className="rounded border border-white/25 bg-white/5 px-3 py-1.5 font-semibold text-white hover:border-[#d4af37] hover:text-[#e6c86b]"
                >
                  All Construction Services
                </Link>
                <Link
                  href="/our-services/schools-universities-construction"
                  className="rounded border border-white/25 bg-white/5 px-3 py-1.5 font-semibold text-white hover:border-[#d4af37] hover:text-[#e6c86b]"
                >
                  Schools &amp; Universities EPC
                </Link>
              </div>
            </div>

            <div className="rounded-2xl border border-[#d4af37]/35 bg-[#0b2249]/85 p-6 shadow-2xl sm:p-8 lg:col-span-7">
              <QuoteForm dark formType="Industrial & PEB Warehouse RFQ" />
            </div>
          </div>
        </div>
      </section>

      <SharedCTA
        eyebrow="IS 800 PEB & TR34 FM2 EPC"
        heading="Engineer Warehouses, Factories & Logistics Parks Built for Heavy Loads"
        description="Partner with Aamira Infraventure—warehouse construction company India, PEB company in India, factory construction contractor, turnkey PEB warehouse and logistics park EPC contractors India, and TR34 FM2 laser screed superflat industrial flooring contractor."
        primaryLabel="Request Industrial Quote"
        primaryHref="#industrial-rfq"
        secondaryLabel="Explore All Services"
        secondaryHref="/our-services"
      />
    </>
  );
}
