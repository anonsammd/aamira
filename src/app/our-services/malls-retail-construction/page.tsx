import Link from "next/link";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  ChevronDown,
  Compass,
  Fan,
  Flame,
  Layers,
  MapPin,
  Phone,
  ShieldCheck,
  Store,
  Sun,
  TrendingUp,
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

const PAGE_PATH = "/our-services/malls-retail-construction";
const HERO_IMAGE = "/images/services/malls.jpg";

const TARGET_KEYWORDS = [
  "mall construction company India",
  "shopping mall builders",
  "retail construction contractor",
  "shopping mall and atrium glazing construction contractors India",
  "multi-level basement parking and NBC fire-compliant retail builders",
];

const SEO_TITLE = "Mall Construction Company India | Aamira Infraventure";
const SEO_DESCRIPTION =
  "Mall construction company India, shopping mall builders & retail construction contractor for multi-level basements, atrium glazing & NBC fire-safe hubs.";

export const metadata = buildMetadata({
  title: SEO_TITLE,
  description: SEO_DESCRIPTION,
  path: PAGE_PATH,
  ogImage: HERO_IMAGE,
  imageAlt:
    "Modern shopping mall and retail atrium glazing construction by Aamira Infraventure in India",
  keywords: TARGET_KEYWORDS,
});

const FLOOR_PLATE_TIERS = [
  {
    id: "tier-basement",
    level: "B3 – B1",
    badge: "Sub-Grade Level",
    dark: true,
    title: "Multi-Level Basements: Parking, Retaining Walls & Plant Rooms",
    elevation: "Below Grade · Dewatered Raft & Retaining Core",
    grid: "8.4 m × 8.4 m to 9.0 m × 9.0 m Parking-First Grid",
    description:
      "Every high-footfall destination starts deep below street grade. As a disciplined mall construction company India, we construct watertight multi-level basements for ramps, EV bays, domestic/fire tanks, STP chambers, DG vaults, and pump rooms. Experienced multi-level basement parking and NBC fire-compliant retail builders coordinate retaining piles, piezometers, crystalline rafts, and CO-jet-fan smoke extraction so cars circulate safely. Strong collaboration between shopping mall builders, our retail construction contractor leads, and shopping mall and atrium glazing construction contractors India locks continuous structural waterproofing across all cores.",
    highlights: [
      "Well-point and deep-well dewatering maintained until flotation safety is verified by shopping mall builders and a mall construction company India.",
      "Hydrophilic water-bars and PVC joint bands placed along every pour by multi-level basement parking and NBC fire-compliant retail builders.",
      "Color-coded epoxy coatings, crash guards, ramp joints, and trench drains mapped by our retail construction contractor engineers.",
      "Fire-rated pump rooms, transformer yards, and sprinklers aligned early with shopping mall and atrium glazing construction contractors India.",
    ],
  },
  {
    id: "tier-ground",
    level: "GF / L0",
    badge: "Anchor & Arrival Level",
    dark: false,
    title: "Ground Anchor Floor: Hypermarket Plinth, Drop-Off & Truck Docks",
    elevation: "Street Grade · Heavy Live-Load Retail Slab",
    grid: "9.0 m × 9.0 m to 12.0 m × 9.0 m Wide Shopfront Bay",
    description:
      "The ground floor converts curb appeal into anchor leasing revenue. Shopping mall builders design generous entrance lobbies, porte-cochères, double-height glazing, and open sightlines beside street-facing plazas. Behind the facade, our retail construction contractor crews cast heavy truck docks, hydraulic levellers, freight corridors, and high-flatness hypermarket slabs. When a mall construction company India aligns shopping mall and atrium glazing construction contractors India with multi-level basement parking and NBC fire-compliant retail builders, street arrival and logistics operate smoothly.",
    highlights: [
      "Strict separation between pedestrian arrival courts, cab bays, and truck aprons built by shopping mall builders.",
      "Reinforced slabs checked for hypermarket racking, cold rooms, and grease traps by a retail construction contractor.",
      "Durable granite or vitrified concourse flooring decoupled over joints coordinated by a mall construction company India.",
      "Perimeter fire-tender driveways engineered by multi-level basement parking and NBC fire-compliant retail builders alongside shopping mall and atrium glazing construction contractors India.",
    ],
  },
  {
    id: "tier-atrium",
    level: "L1 – L2",
    badge: "Central Daylight Heart",
    dark: true,
    title: "High-Traffic Atrium: Skybridges, Balustrades & Skylight Glazing",
    elevation: "Mid Concourse · Multi-Storey Open Void",
    grid: "Cantilevered Slab Edges · 10.5 m–12.0 m Clear Span",
    description:
      "The sunlit atrium serves as a mall's orientation anchor and weekend gathering stage. Shopping mall and atrium glazing construction contractors India engineer steel skylight arches, low-E DGU panels, spider-point curtain walls, and laminated balcony guards tuned to solar heat and wind loads. As a mall construction company India, Aamira pairs daylight volume with smoke curtains supervised by multi-level basement parking and NBC fire-compliant retail builders. Close planning between shopping mall builders and our retail construction contractor keeps every walkway open and comfortable.",
    highlights: [
      "Shop-fabricated skylight trusses fire-protected and rigged cleanly by shopping mall and atrium glazing construction contractors India.",
      "SHGC-tuned low-E glass balancing daylight and cooling loads specified by a mall construction company India.",
      "Escalator trusses aligned to slab pockets, trim beams, and smoke baffles by shopping mall builders and our retail construction contractor.",
      "Built-in BMU cradle tracks and catwalk gutters coordinating multi-level basement parking and NBC fire-compliant retail builders safety access.",
    ],
  },
  {
    id: "tier-foodcourt",
    level: "L3 – L4",
    badge: "Dining & Entertainment",
    dark: false,
    title: "Food Court, F&B Clusters & Acoustic Multiplex Shells",
    elevation: "Upper Retail · High-Occupancy Assembly & Wet Zones",
    grid: "10.5 m × 10.5 m to 12.0 m × 12.0 m Column-Free Bays",
    description:
      "Upper mall plates build dwelling time via food courts, entertainment zones, and raked multiplexes. A capable retail construction contractor separates greasy F&B wet cores, ecology risers, and grease traps from fashion shops below. Meanwhile, shopping mall builders frame double-wall cinema boxes and floating slabs preventing bass bleed. Integrated oversight from a mall construction company India, shopping mall and atrium glazing construction contractors India, and multi-level basement parking and NBC fire-compliant retail builders protects acoustics and safe evacuation.",
    highlights: [
      "Centralized food-court exhaust risers in fire-rated shafts built by multi-level basement parking and NBC fire-compliant retail builders.",
      "Sunken wet-core slabs flood-tested before fit-out handovers by our retail construction contractor crews.",
      "Double-height cinema volumes framed with steel-deck rakers and stairs by shopping mall builders and a mall construction company India.",
      "High-load entertainment bays aligned beside daylight overlooks engineered by shopping mall and atrium glazing construction contractors India.",
    ],
  },
  {
    id: "tier-rooftop",
    level: "RF",
    badge: "Utility & Energy Deck",
    dark: true,
    title: "Rooftop Chillers, Cooling Towers, Exhaust & Solar PV Deck",
    elevation: "Top Slab · Structural Plant & Renewable Array",
    grid: "Spring-Isolated Inertia Plinths & Acoustic Screens",
    description:
      "The rooftop silently sustains comfort for thousands of weekend shoppers. As a full-scope mall construction company India, we coordinate cooling towers, chiller skids, pressurization blowers, ecology scrubbers, lightning rods, and solar PV frames. Every plinth built by multi-level basement parking and NBC fire-compliant retail builders features spring isolation and waterproofed curbs. Coordinated access shared with shopping mall builders, our retail construction contractor, and shopping mall and atrium glazing construction contractors India streamlines long-term skylight and plant maintenance.",
    highlights: [
      "Waterproofed equipment curbs poured before bolts pierce roof insulation by a mall construction company India.",
      "Raised cable trays, chilled-water racks, and IS 875 solar frames detailed by shopping mall builders.",
      "Acoustic louvered screens limiting chiller noise coordinated by our retail construction contractor and multi-level basement parking and NBC fire-compliant retail builders.",
      "Freight-lift extensions and davit beams aiding maintenance overseen by shopping mall and atrium glazing construction contractors India.",
    ],
  },
];

const COLUMN_GRID_ROWS = [
  {
    grid: "8.4 m × 8.4 m",
    parking: "Fits 3 standard cars cleanly between columns with minimal dead aisle corners",
    retail: "Compact inline boutiques, pharmacies, bank ATMs, and value-fashion formats",
    slabSystem: "RCC flat slab with shear drop panels or conventional beam-and-slab",
    notes:
      "Often selected by a mall construction company India where basement bay count matters most. Smart shopping mall builders and a retail construction contractor pair it with multi-level basement parking and NBC fire-compliant retail builders egress rules and shopping mall and atrium glazing construction contractors India facade edges.",
  },
  {
    grid: "9.0 m × 9.0 m",
    parking: "High flexibility for SUV bays, accessible stalls, and two-way turning aisles",
    retail: "Balanced frontage for mid-size lifestyle anchors and inline apparel corridors",
    slabSystem: "Post-tensioned flat slab or reinforced two-way slab with concealed bands",
    notes:
      "The workhorse module favored by experienced shopping mall builders seeking clean column continuity. A disciplined mall construction company India matches this grid with a retail construction contractor schedule, multi-level basement parking and NBC fire-compliant retail builders safety paths, and shopping mall and atrium glazing construction contractors India daylight openings.",
  },
  {
    grid: "10.5 m × 10.5 m",
    parking: "Wider drive-aisle comfort and rapid diagonal bay maneuvering on busy weekends",
    retail: "Large department stores, electronics superstores, and airy concourse corners",
    slabSystem: "Post-tensioned band-beam slab reducing overall floor-to-floor height",
    notes:
      "A practical sweet spot where a retail construction contractor minimizes clutter without rebar congestion. Both shopping mall builders and a mall construction company India recommend it alongside shopping mall and atrium glazing construction contractors India skylights and multi-level basement parking and NBC fire-compliant retail builders smoke zones.",
  },
  {
    grid: "12.0 m × 9.0 m",
    parking: "Asymmetric framing optimizing linear ramp runs alongside structural shear cores",
    retail: "Wide glazed shopfronts facing central atrium galleries and hypermarket aisles",
    slabSystem: "PT slab with deep primary transfer beams or composite steel-deck framing",
    notes:
      "Frequently adopted by shopping mall and atrium glazing construction contractors India to widen storefront views. Coordinated tightly by a mall construction company India, shopping mall builders, a retail construction contractor, and multi-level basement parking and NBC fire-compliant retail builders ramp teams.",
  },
  {
    grid: "12.0 m × 12.0 m",
    parking: "Generous column-free zones suited to EV hubs, valet drop-offs, and truck docks",
    retail: "Multiplex auditoriums, food-court seating domes, and flagship atrium plazas",
    slabSystem: "Long-span structural steel trusses or deep PT/composite transfer girders",
    notes:
      "Engineered with punching-shear studs by multi-level basement parking and NBC fire-compliant retail builders for brittle stone floors. Partnering shopping mall and atrium glazing construction contractors India with shopping mall builders, a mall construction company India, and a retail construction contractor guarantees deflection control.",
  },
];

const BASEMENT_PLAYBOOK = [
  {
    step: "01",
    title: "Geotechnical Profiling & Piezometer Baseline",
    body: "Deep excavations across Delhi NCR, Gangetic plains, and coastal cities confront variable silt layers and fluctuating water tables. Before cutting ground, a prudent mall construction company India installs monitoring piezometers, reviews SPT bearing profiles, and maps adjoining foundations. That rigor helps multi-level basement parking and NBC fire-compliant retail builders, shopping mall builders, and a retail construction contractor prevent cracks in nearby roads while clearing edges for shopping mall and atrium glazing construction contractors India.",
  },
  {
    step: "02",
    title: "Retaining Systems: Diaphragm Walls & Contiguous Piles",
    body: "Tight urban commercial plots leave zero room for sloped cuts. Depending on soil cohesion and water head, shopping mall builders deploy diaphragm walls, secant or contiguous pile walls, or braced H-beam lagging frames. Continuous inclinometer tracking verifies safe lateral deflection while our retail construction contractor and mall construction company India excavate down to raft level. Early datum checks align perimeter beams for shopping mall and atrium glazing construction contractors India and multi-level basement parking and NBC fire-compliant retail builders.",
  },
  {
    step: "03",
    title: "Deep-Well Dewatering & Flotation Safety Control",
    body: "High hydrostatic uplift threatens empty basements until superstructure load balances upward water pressure. Our mall construction company India runs deep-well pumps with discharge filters and standby DG power so excavation stays dry during rebar tying. Multi-level basement parking and NBC fire-compliant retail builders never shut pumps off early until stability confirms positive uplift margin—safeguarding ramps built by shopping mall builders, our retail construction contractor, and overhead shopping mall and atrium glazing construction contractors India.",
  },
  {
    step: "04",
    title: "Integral Raft Waterproofing & Water-Bar Detailing",
    body: "Leaking basements corrode steel, stain vehicles, and spike dehumidification bills. A disciplined mall construction company India blends crystalline admixtures into concrete with external HDPE/SBS membranes, reinforced fillets, and PVC water-bars across every joint. Dedicated sump pits and submersible pumps installed by our retail construction contractor protect lift shafts so shopping mall builders, multi-level basement parking and NBC fire-compliant retail builders, and shopping mall and atrium glazing construction contractors India preserve dry interiors.",
  },
  {
    step: "05",
    title: "Ramp Geometry, Deck Finishes & Joint Protection",
    body: "Frustrating hairpin ramps send weekend families to rival hubs. Shopping mall builders check clear headroom beneath MEP trays, gentle transition slopes, SUV turning radii, and grooved traction concrete on curves. Heavy-duty elastomeric expansion-joint seals placed by our retail construction contractor survive decades of turning tires and thermal drift. This basement engineering unites a mall construction company India, multi-level basement parking and NBC fire-compliant retail builders, and shopping mall and atrium glazing construction contractors India.",
  },
  {
    step: "06",
    title: "CO-Jet-Fan Ventilation & Smoke Extraction Mode",
    body: "Modern basements replace bulky ducts with impulse CO-jet fans hugging structural soffits. During normal hours, CO sensors modulate fresh-air intake to cut power while keeping sightlines clear; in fire mode, BMS logic forces rapid smoke extraction. This life-safety control defines multi-level basement parking and NBC fire-compliant retail builders across India, backed by our mall construction company India, shopping mall builders, retail construction contractor, and atrium-linked shopping mall and atrium glazing construction contractors India.",
  },
];

const TENANT_TAPOFF_MATRIX = [
  {
    category: "Anchor & Department Stores",
    power: "Dedicated HT/LT feeder & smart kWh check-meter placed by a mall construction company India",
    hvac: "Valved chilled-water F&R stub-off with BTU meter set by shopping mall builders",
    plumbing: "Potable riser tap-off & capped pantry stub audited by our retail construction contractor",
    fire: "Sprinkler valve, flow switch & FA loop tested by multi-level basement parking and NBC fire-compliant retail builders alongside shopping mall and atrium glazing construction contractors India",
  },
  {
    category: "Inline Vanilla Retail Shops",
    power: "Three-phase armoured tap-off box prepared by a retail construction contractor",
    hvac: "Paired chilled-water tie-in above soffit framed near shopping mall and atrium glazing construction contractors India facades",
    plumbing: "Condensate drain tee-off coordinated by shopping mall builders and a mall construction company India",
    fire: "Pressurized ceiling sprinkler stub aligned by multi-level basement parking and NBC fire-compliant retail builders",
  },
  {
    category: "Food Court & Quick-Service F&B",
    power: "Heavy cooking feeder plus emergency circuit delivered by a mall construction company India",
    hvac: "Chilled water, make-up air & welded exhaust tied in by shopping mall builders",
    plumbing: "Water meter, grease-trap branch & waste stub installed by our retail construction contractor",
    fire: "Wet-chemical hood interlock checked by multi-level basement parking and NBC fire-compliant retail builders and shopping mall and atrium glazing construction contractors India",
  },
  {
    category: "Fine Dining, Café & Open Bakery",
    power: "Oven/espresso three-phase feeder & gas solenoid routed by our retail construction contractor",
    hvac: "Independent ecology exhaust shaft linked past shopping mall and atrium glazing construction contractors India parapets",
    plumbing: "Oversized drainage invert & grease access set by shopping mall builders and a mall construction company India",
    fire: "Smoke/heat detectors & exit signage verified by multi-level basement parking and NBC fire-compliant retail builders",
  },
  {
    category: "Multiplex Auditorium Shells",
    power: "Projector/sound feeder & clean-earth UPS busbar commissioned by a mall construction company India",
    hvac: "Low-velocity AHU manifold with lined ducts built by shopping mall builders",
    plumbing: "Peak-intermission restroom wet-core stubs readied by our retail construction contractor",
    fire: "Evacuation strobes, PA & smoke extract synced by multi-level basement parking and NBC fire-compliant retail builders and shopping mall and atrium glazing construction contractors India",
  },
  {
    category: "Family Entertainment Centres (FEC)",
    power: "Gaming/ride feeder capacity with surge control delivered by a retail construction contractor",
    hvac: "Sensible-cooling chilled-water tap sized by shopping mall builders for crowd heat",
    plumbing: "Wash point, sink stub & café grease branch checked by a mall construction company India",
    fire: "Protected high-bay sprinkler grid tied to shopping mall and atrium glazing construction contractors India roof vents and multi-level basement parking and NBC fire-compliant retail builders controls",
  },
];

const NBC_METRICS = [
  {
    title: "NBC Group-F Travel Distance & Dual Egress",
    body: "Mercantile retail floors carry dense weekend occupancy under NBC 2016 Part 4. Multi-level basement parking and NBC fire-compliant retail builders verify dual independent exits, balanced spacing, and street-level discharge clear of ramps. Close oversight from a mall construction company India, shopping mall builders, a retail construction contractor, and shopping mall and atrium glazing construction contractors India keeps corridors unobstructed.",
  },
  {
    title: "Pressurized Fire-Escape Staircases & Doors",
    body: "Enclosed escape staircases serving upper floors and parking levels use positive-pressure fans during alarms. Shopping mall builders install two-hour fire-rated doors with panic bars while our retail construction contractor seals wall breaches. Partnering a mall construction company India with multi-level basement parking and NBC fire-compliant retail builders and shopping mall and atrium glazing construction contractors India ensures smoke-free vertical egress.",
  },
  {
    title: "Atrium Smoke Curtains & Automated Vents",
    body: "Open voids let smoke climb quickly unless engineered carefully. Shopping mall and atrium glazing construction contractors India coordinate drop-down smoke curtains, edge sprinklers, and motorized roof louvers linked to central fire panels. That synergy unites multi-level basement parking and NBC fire-compliant retail builders, shopping mall builders, a mall construction company India, and our retail construction contractor on every concourse.",
  },
  {
    title: "Sprinkler Density, Wet Risers & Fire Tenders",
    body: "Active suppression spans car decks, docks, hypermarkets, ceiling voids, and electrical rooms. As a compliant mall construction company India, Aamira constructs perimeter fire-tender loops, dual fire tanks, jockey/diesel pumps, and courtyard hydrants. Verification across shopping mall builders, multi-level basement parking and NBC fire-compliant retail builders, a retail construction contractor, and shopping mall and atrium glazing construction contractors India streamlines Fire NOC clearance.",
  },
  {
    title: "Occupant Load Calculations & Public Signage",
    body: "Door widths and staircase capacities reflect separate occupant-load factors for food courts, cinemas, and inline retail aisles. Experienced retail construction contractor crews install photoluminescent escape strips, exit blades, and refuge maps synced to voice evacuation. Both shopping mall builders and a mall construction company India coordinate multi-level basement parking and NBC fire-compliant retail builders signage beside shopping mall and atrium glazing construction contractors India exits.",
  },
  {
    title: "Compartmentation & Fire-Stopping Penetration Seals",
    body: "Every cable tray, chilled-water riser, drain stack, and exhaust duct crossing slabs must keep fire integrity. Prior to audits, multi-level basement parking and NBC fire-compliant retail builders pack shafts with mineral wool and intumescent mortar, logged photographically by our mall construction company India, shopping mall builders, retail construction contractor, and shopping mall and atrium glazing construction contractors India.",
  },
];

const FAQS = [
  {
    question:
      "Why choose Aamira Infraventure as your mall construction company India?",
    answer:
      "Aamira Infraventure Private Limited (CIN U42909HR2026PTC140790, evolved from MR Infratech Projects, Est. 2018) operates from Gurugram with a 50+ member permanent workforce led by Founder Mr. Manish Kumar Rai (14+ years civil and PEB experience). As a mall construction company India, shopping mall builders, and retail construction contractor, we integrate RCC frames, FM2 laser-screed flatness, and MEP control for shopping mall and atrium glazing construction contractors India and multi-level basement parking and NBC fire-compliant retail builders.",
  },
  {
    question:
      "What column grid spacing do experienced shopping mall builders recommend?",
    answer:
      "Most destinations balance parking efficiency and shopfront width using 8.4 m × 8.4 m, 9.0 m × 9.0 m, or 10.5 m × 10.5 m grids, expanding to 12.0 m × 9.0 m or 12.0 m × 12.0 m inside atriums and multiplexes. Our shopping mall builders work with a mall construction company India, retail construction contractor, shopping mall and atrium glazing construction contractors India, and multi-level basement parking and NBC fire-compliant retail builders to preserve clear height.",
  },
  {
    question:
      "How do multi-level basement parking and NBC fire-compliant retail builders manage groundwater and uplift?",
    answer:
      "Deep commercial basements demand piezometer logs, diaphragm or contiguous pile walls, deep-well dewatering with standby DG backup, and crystalline waterproofed rafts with PVC water-bars. Multi-level basement parking and NBC fire-compliant retail builders coordinate pumps with a mall construction company India, shopping mall builders, and our retail construction contractor until dead load beats hydrostatic uplift safely.",
  },
  {
    question:
      "What engineering checks define shopping mall and atrium glazing construction contractors India?",
    answer:
      "Skylight arches and glass facades face solar heat, IS 875 Part 3 wind suction, and thermal drift. Specialist shopping mall and atrium glazing construction contractors India deliver galvanized or fire-coated steel trusses, spider-point laminated safety glass, low-E DGU panels, gutters, smoke vents, and BMU tracks—partnering with shopping mall builders, a mall construction company India, and multi-level basement parking and NBC fire-compliant retail builders.",
  },
  {
    question:
      "How does a warm-shell retail construction contractor prepare tenant fit-out handovers?",
    answer:
      "Warm-shell delivery terminates utilities cleanly at every shop demarcation line: metered feeders, chilled-water BTU tap-offs, exhaust duct stubs, grease-trap branches, sprinkler valves, and fire-alarm interfaces. Our retail construction contractor verifies each point alongside shopping mall builders, a mall construction company India, and shopping mall and atrium glazing construction contractors India before brands start interior work.",
  },
  {
    question:
      "How do CO-jet fans improve basement parking ventilation and fire smoke control?",
    answer:
      "Impulse CO-jet fans hug ceiling soffits to sweep vehicle exhaust toward riser shafts without stealing headroom. Tied to CO sensors and BMS logic, fans save electricity normally and switch to smoke extraction in emergencies—executed jointly by multi-level basement parking and NBC fire-compliant retail builders, our mall construction company India, shopping mall builders, and retail construction contractor.",
  },
  {
    question:
      "What NBC 2016 Group-F mercantile safety standards must a mall construction company India fulfill?",
    answer:
      "Group-F malls require dual exits, safe travel distances, pressurized staircases, two-hour fire doors, atrium smoke curtains, fire-tender loops, wet risers, sprinklers, and fire-stopped shafts. Our mall construction company India embeds every rule alongside multi-level basement parking and NBC fire-compliant retail builders, shopping mall and atrium glazing construction contractors India, and our retail construction contractor for smooth Fire NOC approvals.",
  },
  {
    question:
      "How do you coordinate escalators, travellators, and service-lift cores during construction?",
    answer:
      "Escalator trusses need exact slab pockets, bearing seats, rigging routes, and glazed smoke baffles before concourses close. Shopping mall builders sequence freight lifts early for anchor racking while shopping mall and atrium glazing construction contractors India keep atrium hoist paths clear. Acoustic isolation checked by our retail construction contractor and multi-level basement parking and NBC fire-compliant retail builders protects cinemas.",
  },
  {
    question:
      "What makes food-court and multiplex floor plates different from fashion inline retail?",
    answer:
      "Food courts bring grease, washdowns, and cooking heat requiring sunken wet slabs, welded fire-rated risers, scrubbers, and grease traps. Multiplexes need double-height spans and acoustic isolation boxes. A seasoned retail construction contractor, mall construction company India, shopping mall builders, and multi-level basement parking and NBC fire-compliant retail builders isolate those loads cleanly from fashion floors below.",
  },
  {
    question:
      "Which real Aamira Infraventure projects prove readiness for complex retail builds?",
    answer:
      "Our real portfolio spans The Grand Dreams (GD Hotel, Kapashera — AroraCrest Holdings, Ongoing), RS Healthcare (G+5 Dehri-on-Son Ongoing, UG+6 Aurangabad Completed), Shalyam Hospital (G+3 Gopalganj Completed), Warehouse FM2 Flooring (LM Steel, Ghaziabad), 100mm DI Pipeline JJM (Sarvo Technologies, Faridabad), Seth MR Jaipuriya School (Lucknow), and HSBC Bank Vault Room (New Delhi). That pedigree backs our mall construction company India, shopping mall builders, retail construction contractor, shopping mall and atrium glazing construction contractors India, and multi-level basement parking and NBC fire-compliant retail builders team.",
  },
  {
    question:
      "Can Aamira build high-street retail plazas, SCO markets, and neighbourhood malls as well as regional hubs?",
    answer:
      "Yes. Operating Pan-India from Gurugram, we tailor civil, steel, and glazing scopes for open-air high streets, mixed-use hubs, hypermarkets, and anchored regional malls. As shopping mall and atrium glazing construction contractors India, shopping mall builders, and a mall construction company India, we structure EPC, item-rate, or PMC contracts aligned with phased tenant leasing.",
  },
  {
    question:
      "How are common-area stone finishes protected during concurrent tenant interior fit-outs?",
    answer:
      "Phased openings overlap concourse stone with dusty tenant work. Our retail construction contractor maintains protection sheets, dust hoardings, freight-lift slots, hot-work permits, and snag audits with multi-level basement parking and NBC fire-compliant retail builders and shopping mall and atrium glazing construction contractors India—keeping landlord assets pristine ahead of launch.",
  },
];

const REAL_CREDENTIALS = [
  {
    title: "The Grand Dreams (GD Hotel)",
    meta: "Kapashera, Delhi · AroraCrest Holdings · Ongoing",
    detail:
      "Complex urban multi-storey hospitality civil, acoustic, and MEP work proving our capability as a mall construction company India and shopping mall builders partner.",
  },
  {
    title: "FM2 Superflat Industrial Flooring",
    meta: "Ghaziabad, UP · LM Steel · Completed",
    detail:
      "High-tolerance laser-screed flatness craft applied by our retail construction contractor to hypermarket slabs and large-format concourse stone.",
  },
  {
    title: "RS Healthcare (UG+6 & G+5)",
    meta: "Aurangabad & Dehri-on-Son, Bihar · Completed / Ongoing",
    detail:
      "Deep-plinth RCC structures, heavy risers, and life safety aligned with multi-level basement parking and NBC fire-compliant retail builders.",
  },
  {
    title: "Shalyam Hospital (G+3)",
    meta: "Gopalganj, Bihar · Completed",
    detail:
      "Disciplined MEP shafts and quality audits transferable to shopping mall builders and shopping mall and atrium glazing construction contractors India.",
  },
  {
    title: "100mm DI Water Pipeline (JJM)",
    meta: "Faridabad, Haryana · Sarvo Technologies · Completed",
    detail:
      "Heavy utility trunk-line laying essential for external fire mains feeding a mall construction company India and retail construction contractor site.",
  },
  {
    title: "Jaipuriya School & HSBC Vault",
    meta: "Lucknow & Lajpat Nagar, New Delhi · Raj Wood Interior · Completed",
    detail:
      "Institutional civil/plumbing plus reinforced vault precision backing multi-level basement parking and NBC fire-compliant retail builders and shopping mall and atrium glazing construction contractors India.",
  },
];

export default function MallsRetailConstructionPage() {
  const jsonLdData = [
    breadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "Our Services", path: "/our-services" },
      {
        name: "Malls & Retail Construction",
        path: PAGE_PATH,
      },
    ]),
    serviceJsonLd({
      name: "Shopping Mall, Atrium Glazing & Retail Construction",
      description: SEO_DESCRIPTION,
      path: PAGE_PATH,
      image: HERO_IMAGE,
      category: "Commercial Retail & Mall EPC Construction",
      keywords: TARGET_KEYWORDS,
    }),
    faqJsonLd(FAQS),
  ];

  return (
    <>
      <JsonLd data={jsonLdData} />

      {/* 1. ARCHITECTURAL HERO + FLOOR-PLATE STACK MINI-MAP */}
      <section className="relative overflow-hidden bg-[#061124] text-white">
        <div className="absolute inset-0">
          <ArchitecturalFrame
            src={HERO_IMAGE}
            alt="Shopping mall construction and sunlit glass atrium engineered by Aamira Infraventure in India"
            className="h-full w-full"
            sizes="100vw"
            priority
          />
          <div className="card-scrim absolute inset-0" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#061124]/95 via-[#061124]/82 to-[#061124]/55" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 pb-16 pt-24 sm:px-6 sm:pb-24 sm:pt-32 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex flex-wrap items-center gap-2 text-xs text-slate-300"
          >
            <Link href="/" className="transition-colors hover:text-[#e6c86b]">
              Home
            </Link>
            <span className="text-[#d4af37]/70">/</span>
            <Link
              href="/our-services"
              className="transition-colors hover:text-[#e6c86b]"
            >
              Our Services
            </Link>
            <span className="text-[#d4af37]/70">/</span>
            <span className="font-medium text-[#e6c86b]">
              Malls &amp; Retail Construction
            </span>
          </nav>

          <div className="grid items-end gap-10 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#d4af37]/40 bg-[#d4af37]/10 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#e6c86b]">
                <Store className="h-3.5 w-3.5 text-[#d4af37]" />
                Vertical Floor-Plate &amp; Retail Engineering
              </div>

              <h1 className="font-display text-3xl font-semibold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-[3.35rem]">
                Mall Construction Company India &amp;{" "}
                <span className="text-[#e6c86b]">Atrium Retail</span> EPC
                Engineering
              </h1>

              <p className="max-w-2xl text-sm leading-relaxed text-slate-200 sm:text-base lg:text-lg">
                Aamira Infraventure stands as a technically grounded{" "}
                
                  mall construction company India
                
                , partnering with commercial developers as dependable{" "}
                shopping mall builders{" "}
                and a disciplined{" "}
                
                  retail construction contractor
                
                . Every vertical plate—from dewatered basements to sunlit glass
                skylights—is engineered for footfall durability and smooth
                tenant leasing.
              </p>

              <p className="max-w-2xl text-sm leading-relaxed text-slate-300">
                Headquartered at Ansal's Corporate Plaza, Palam Vihar, Gurugram under Founder &amp;
                Director {COMPANY.leadership.name} (
                {COMPANY.leadership.experience} experience), our 50+ member
                workforce delivers as{" "}
                
                  shopping mall and atrium glazing construction contractors
                  India
                {" "}
                and{" "}
                
                  multi-level basement parking and NBC fire-compliant retail
                  builders
                
                .
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link
                  href="#retail-quote"
                  className="inline-flex items-center gap-2 rounded-full bg-[#d4af37] px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-[#061124] shadow-lg shadow-[#d4af37]/20 transition-transform hover:scale-[1.02]"
                >
                  Request Retail Proposal
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="#floor-plate-stack"
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/5 px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:border-[#d4af37] hover:text-[#e6c86b]"
                >
                  Explore 5-Tier Stack
                </Link>
                <a
                  href={COMPANY.phoneHref}
                  className="inline-flex items-center gap-2 px-3 py-2 text-xs font-semibold text-[#e6c86b] hover:underline"
                >
                  <Phone className="h-3.5 w-3.5" />
                  {COMPANY.phoneDisplay}
                </a>
              </div>
            </div>

            {/* Vertical Floor-Plate Elevation Navigator */}
            <aside className="rounded-3xl border border-[#d4af37]/35 bg-[#0b2249]/85 p-6 shadow-2xl backdrop-blur-md lg:col-span-5">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#e6c86b]">
                  Cross-Section Index
                </span>
                <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-300">
                  5 Structural Tiers
                </span>
              </div>
              <div className="mt-4 space-y-2.5">
                {[...FLOOR_PLATE_TIERS].reverse().map((tier) => (
                  <a
                    key={tier.id}
                    href={`#${tier.id}`}
                    className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-[#061124]/65 px-4 py-2.5 text-xs transition-colors hover:border-[#d4af37]/60 hover:bg-[#061124]"
                  >
                    <span className="flex items-center gap-3">
                      <span className="inline-block w-14 rounded-md bg-[#d4af37]/15 px-2 py-0.5 text-center font-mono text-[10px] font-bold text-[#e6c86b]">
                        {tier.level}
                      </span>
                      <span className="font-semibold text-white">
                        {tier.badge}
                      </span>
                    </span>
                    <ArrowRight className="h-3.5 w-3.5 text-[#d4af37]" />
                  </a>
                ))}
              </div>
              <p className="mt-4 border-t border-white/10 pt-3 text-[11px] leading-relaxed text-slate-300">
                {COMPANY.legalName} &middot; CIN {COMPANY.cin} &middot;{" "}
                {COMPANY.heritageNote}
              </p>
            </aside>
          </div>
        </div>
      </section>

      {/* 2. SIGNATURE SECTIONED VERTICAL FLOOR-PLATE STACK (ALTERNATING DARK & CREAM) */}
      <section id="floor-plate-stack" className="bg-[#f8f7f3]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <GsapReveal className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-3xl space-y-3">
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#9a6e04]">
                <Layers className="h-4 w-4" />
                Architectural Cross-Section Stack
              </span>
              <h2 className="font-display text-3xl font-semibold text-[#0b2249] sm:text-4xl">
                Five-Tier Vertical Floor-Plate Anatomy of a Modern Mall
              </h2>
              <p className="text-sm leading-relaxed text-slate-700 sm:text-base">
                Unlike flat warehouses or repetitive residential towers, a
                regional shopping destination compresses five radically
                different engineering environments onto one vertical footprint.
                Every{" "}
                mall construction company India coordinates
                basement buoyancy, ground truck loads, triple-height glass
                voids, acoustic cinemas, and rooftop chillers inside a single
                continuous frame executed by skilled{" "}
                shopping mall builders and an accountable{" "}
                retail construction contractor.
              </p>
            </div>
            <div className="rounded-2xl border border-[#e2dfd7] bg-white px-5 py-4 text-xs leading-relaxed text-slate-700 shadow-sm lg:max-w-sm">
              Built to serve developers seeking{" "}
              
                shopping mall and atrium glazing construction contractors India
              {" "}
              and{" "}
              
                multi-level basement parking and NBC fire-compliant retail
                builders
              {" "}
              under one Pan-India EPC roof.
            </div>
          </GsapReveal>
        </div>

        {/* Stacked Architectural Tiers */}
        <div className="border-t border-[#d4af37]/30">
          {FLOOR_PLATE_TIERS.map((tier, idx) => (
            <div
              key={tier.id}
              id={tier.id}
              className={
                tier.dark
                  ? "border-b border-[#d4af37]/25 bg-[#0b2249] text-white"
                  : "border-b border-[#e2dfd7] bg-[#f8f7f3] text-[#0f172a]"
              }
            >
              <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
                <div className="grid gap-8 lg:grid-cols-12">
                  {/* Left Elevation Slab Indicator */}
                  <div className="flex flex-col justify-between lg:col-span-3">
                    <div>
                      <span
                        className={
                          tier.dark
                            ? "inline-block rounded-full border border-[#d4af37]/45 bg-[#d4af37]/15 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-[#e6c86b]"
                            : "inline-block rounded-full border border-[#9a6e04]/30 bg-[#9a6e04]/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-[#9a6e04]"
                        }
                      >
                        Tier 0{idx + 1} &middot; {tier.badge}
                      </span>
                      <div
                        className={
                          tier.dark
                            ? "mt-3 font-display text-4xl font-bold text-[#e6c86b] sm:text-5xl"
                            : "mt-3 font-display text-4xl font-bold text-[#0b2249] sm:text-5xl"
                        }
                      >
                        {tier.level}
                      </div>
                      <p
                        className={
                          tier.dark
                            ? "mt-2 text-xs font-medium text-slate-300"
                            : "mt-2 text-xs font-medium text-slate-600"
                        }
                      >
                        {tier.elevation}
                      </p>
                    </div>
                    <div
                      className={
                        tier.dark
                          ? "mt-6 rounded-2xl border border-white/15 bg-[#061124]/70 p-4 text-xs"
                          : "mt-6 rounded-2xl border border-[#e2dfd7] bg-white p-4 text-xs shadow-sm"
                      }
                    >
                      <span
                        className={
                          tier.dark
                            ? "block text-[10px] font-bold uppercase tracking-wider text-[#e6c86b]"
                            : "block text-[10px] font-bold uppercase tracking-wider text-[#9a6e04]"
                        }
                      >
                        Structural Module
                      </span>
                      <span
                        className={
                          tier.dark
                            ? "mt-1 block font-semibold text-white"
                            : "mt-1 block font-semibold text-[#0b2249]"
                        }
                      >
                        {tier.grid}
                      </span>
                    </div>
                  </div>

                  {/* Right Engineering Breakdown */}
                  <div className="space-y-5 lg:col-span-9">
                    <h3
                      className={
                        tier.dark
                          ? "font-display text-2xl font-semibold text-white sm:text-3xl"
                          : "font-display text-2xl font-semibold text-[#0b2249] sm:text-3xl"
                      }
                    >
                      {tier.title}
                    </h3>
                    <p
                      className={
                        tier.dark
                          ? "text-xs leading-relaxed text-slate-200 sm:text-sm lg:text-base"
                          : "text-xs leading-relaxed text-slate-700 sm:text-sm lg:text-base"
                      }
                    >
                      {tier.description}
                    </p>
                    <ul className="grid gap-3 pt-1 sm:grid-cols-2">
                      {tier.highlights.map((pt) => (
                        <li
                          key={pt}
                          className={
                            tier.dark
                              ? "flex items-start gap-2.5 rounded-2xl border border-white/10 bg-[#061124]/55 p-4 text-xs leading-relaxed text-slate-200"
                              : "flex items-start gap-2.5 rounded-2xl border border-[#e2dfd7] bg-white p-4 text-xs leading-relaxed text-slate-700 shadow-sm"
                          }
                        >
                          <CheckCircle2
                            className={
                              tier.dark
                                ? "mt-0.5 h-4 w-4 shrink-0 text-[#d4af37]"
                                : "mt-0.5 h-4 w-4 shrink-0 text-[#9a6e04]"
                            }
                          />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. WIDE-BAY 8.4m–12m COLUMN GRID TABLE (CREAM) */}
      <section className="bg-[#f8f7f3] py-16 text-[#0f172a] sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <GsapReveal className="max-w-3xl space-y-4">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#9a6e04]">
              <Compass className="h-4 w-4" />
              Structural Bay Optimization
            </span>
            <h2 className="font-display text-3xl font-semibold text-[#0b2249] sm:text-4xl">
              Wide-Bay 8.4m–12m Column Grid Matrix for Retail &amp; Parking
            </h2>
            <p className="text-sm leading-relaxed text-slate-700 sm:text-base">
              Column spacing governs both how many vehicles park profitably
              underground and how freely fashion brands shape glass shopfronts
              upstairs. Evaluating grid options before pouring the first raft
              allows a{" "}
              mall construction company India and experienced{" "}
              shopping mall builders to cut structural
              transfer-beam cost sharply. Compare typical framing bays our{" "}
              retail construction contractor engineers apply
              across Indian commercial hubs below.
            </p>
          </GsapReveal>

          <div className="mt-10 overflow-x-auto rounded-3xl border border-[#e2dfd7] bg-white shadow-sm">
            <table className="w-full min-w-[820px] text-left text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-[#e2dfd7] bg-[#0b2249] text-[11px] uppercase tracking-[0.14em] text-[#e6c86b]">
                  <th className="px-6 py-4 font-semibold">Column Grid Bay</th>
                  <th className="px-5 py-4 font-semibold">
                    Basement Parking Efficiency
                  </th>
                  <th className="px-5 py-4 font-semibold">
                    Optimal Retail &amp; Anchor Fit
                  </th>
                  <th className="px-5 py-4 font-semibold">
                    Typical Slab Framing System
                  </th>
                  <th className="px-6 py-4 font-semibold">
                    Engineering Perspective
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e2dfd7]">
                {COLUMN_GRID_ROWS.map((row) => (
                  <tr
                    key={row.grid}
                    className="align-top transition-colors hover:bg-[#f8f7f3]"
                  >
                    <td className="px-6 py-5">
                      <span className="inline-block whitespace-nowrap rounded-full bg-[#0b2249] px-3 py-1 font-mono text-xs font-bold text-[#e6c86b]">
                        {row.grid}
                      </span>
                    </td>
                    <td className="px-5 py-5 leading-relaxed text-slate-700">
                      {row.parking}
                    </td>
                    <td className="px-5 py-5 leading-relaxed text-slate-700">
                      {row.retail}
                    </td>
                    <td className="px-5 py-5 font-medium text-[#0b2249]">
                      {row.slabSystem}
                    </td>
                    <td className="px-6 py-5 leading-relaxed text-slate-600">
                      {row.notes}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            <div className="rounded-2xl border border-[#e2dfd7] bg-white p-6">
              <h3 className="font-display text-base font-semibold text-[#0b2249]">
                Seismic Zone-IV Ductility &amp; Expansion Joints
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-600 sm:text-sm">
                Large retail footprints frequently exceed 60 metres in plan,
                requiring cleanly detailed seismic and thermal expansion joints
                across basements, concourse stone, and glass roofs. As{" "}
                
                  multi-level basement parking and NBC fire-compliant retail
                  builders
                
                , our mall construction company India balances
                shear-wall cores symmetrically around lift banks so IS 1893 and
                IS 13920 drift never shatters glazing installed by{" "}
                
                  shopping mall and atrium glazing construction contractors
                  India
                {" "}
                or interrupts tenant walls built by{" "}
                shopping mall builders and our{" "}
                retail construction contractor.
              </p>
            </div>
            <div className="rounded-2xl border border-[#e2dfd7] bg-white p-6">
              <h3 className="font-display text-base font-semibold text-[#0b2249]">
                Deflection, Camber &amp; Brittle Stone Floors
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-600 sm:text-sm">
                Long post-tensioned bays naturally creep slightly over years of
                heavy merchandise and weekend crowds. Competent{" "}
                
                  shopping mall and atrium glazing construction contractors
                  India
                {" "}
                build upward formwork camber and flexible movement joints into
                granite walkways and aluminium storefronts alongside{" "}
                shopping mall builders, a{" "}
                mall construction company India, and a{" "}
                retail construction contractor so hairline
                cracks do not mar flagship entries.
              </p>
            </div>
            <div className="rounded-2xl border border-[#e2dfd7] bg-white p-6">
              <h3 className="font-display text-base font-semibold text-[#0b2249]">
                Imposed Live Loads &amp; Anchor Flexibility
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-600 sm:text-sm">
                Retail tenants evolve rapidly from apparel showrooms into
                supermarkets, gyms, or indoor play zones during subsequent lease
                cycles. Designing spare live-load margins with a far-sighted{" "}
                mall construction company India,{" "}
                retail construction contractor,{" "}
                shopping mall builders, and{" "}
                
                  multi-level basement parking and NBC fire-compliant retail
                  builders
                {" "}
                protects leasing resilience beside{" "}
                
                  shopping mall and atrium glazing construction contractors
                  India
                {" "}
                skylights.
              </p>
            </div>
          </div>
        </div>
      </section>

      <GoldSwooshDivider />

      {/* 4. BASEMENT DEWATERING, RETAINING-WALL & CO-JET-FAN PLAYBOOK (DEEP NAVY BLUEPRINT) */}
      <section className="bg-blueprint-dark py-16 text-white sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <GsapReveal className="grid items-end gap-8 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-7">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#d4af37]/40 bg-[#d4af37]/10 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#e6c86b]">
                <Fan className="h-3.5 w-3.5 text-[#d4af37]" />
                Subterranean Engineering Playbook
              </span>
              <h2 className="font-display text-3xl font-semibold text-white sm:text-4xl">
                Basement Dewatering, Retaining-Wall &amp; CO-Jet-Fan Smoke
                Extraction Playbook
              </h2>
              <p className="text-sm leading-relaxed text-slate-200 sm:text-base">
                Sub-grade construction absorbs the highest technical and schedule
                risk of any commercial hub. One retaining-wall seepage incident
                or under-designed exhaust riser can stall an entire opening
                calendar. Follow the six-phase subterranean sequence deployed by
                our{" "}
                
                  multi-level basement parking and NBC fire-compliant retail
                  builders
                {" "}
                and senior{" "}
                
                  shopping mall builders
                {" "}
                across India.
              </p>
            </div>
            <div className="rounded-2xl border border-[#d4af37]/30 bg-[#0b2249]/75 p-5 text-xs leading-relaxed text-slate-200 sm:text-sm lg:col-span-5">
              Every underground pour overseen by our{" "}
              
                mall construction company India
              {" "}
              team undergoes cube-strength testing, slump checks, water-bar
              witness logs, and ultrasonic pile-integrity audits before our{" "}
              
                retail construction contractor
              {" "}
              desk approves slab closure.
            </div>
          </GsapReveal>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {BASEMENT_PLAYBOOK.map((item) => (
              <article
                key={item.step}
                className="rounded-3xl border border-[#d4af37]/25 bg-[#0b2249]/65 p-7"
              >
                <span className="font-display text-3xl font-bold text-[#d4af37]">
                  {item.step}
                </span>
                <h3 className="mt-3 font-display text-lg font-semibold text-white">
                  {item.title}
                </h3>
                <p className="mt-3 text-xs leading-relaxed text-slate-200 sm:text-sm">
                  {item.body}
                </p>
              </article>
            ))}
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-white/15 bg-[#061124]/80 p-6">
              <h3 className="font-display text-lg font-semibold text-[#e6c86b]">
                Traffic Flow, Parking Guidance &amp; EV Charging Readiness
              </h3>
              <p className="mt-2.5 text-xs leading-relaxed text-slate-200 sm:text-sm">
                Smooth weekend arrival shapes customer mood before shoppers step
                off the escalator. Our{" "}
                shopping mall builders cast dedicated feeder
                sleeves for future EV fast-chargers, overhead ultrasonic bay
                guidance sensors, license-plate boom barriers, and illuminated
                color-coded lift cores matching upper mall zones. Coordinating
                those conduits inside slab formwork saves{" "}
                
                  multi-level basement parking and NBC fire-compliant retail
                  builders
                {" "}
                from cutting soffit beams after opening.
              </p>
            </div>
            <div className="rounded-2xl border border-white/15 bg-[#061124]/80 p-6">
              <h3 className="font-display text-lg font-semibold text-[#e6c86b]">
                Cold-Smoke Testing &amp; Fresh-Air Shaft Pressurization
              </h3>
              <p className="mt-2.5 text-xs leading-relaxed text-slate-200 sm:text-sm">
                Before inviting municipal fire inspectors, our{" "}
                retail construction contractor conducts live
                smoke-clearance demonstrations proving CO-jet fans establish
                clear directional airflow straight toward vertical exhaust
                risers. Fresh-air intake louvers placed well away from loading
                docks prevent diesel truck fumes from recirculating underground.
                Such field testing underpins Aamira&rsquo;s credibility as a{" "}
                mall construction company India and trusted{" "}
                
                  shopping mall and atrium glazing construction contractors
                  India
                {" "}
                partner.
              </p>
            </div>
          </div>
        </div>
      </section>

      <GoldSwooshDivider dark />

      {/* 5. ATRIUM STRUCTURAL STEEL SKYLIGHT & WIND-LOAD SPIDER/DGU GLAZING GUIDE (CREAM) */}
      <section className="bg-[#f8f7f3] py-16 text-[#0f172a] sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <GsapReveal className="max-w-3xl space-y-4">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#9a6e04]">
              <Sun className="h-4 w-4" />
              Facade &amp; Daylight Envelope
            </span>
            <h2 className="font-display text-3xl font-semibold text-[#0b2249] sm:text-4xl">
              Atrium Structural Steel Skylight &amp; Wind-Load Spider / DGU
              Glazing Guide
            </h2>
            <p className="text-sm leading-relaxed text-slate-700 sm:text-base">
              Iconic retail centres draw families indoors through soaring
              daylight roofs and transparent street facades that glow softly at
              dusk. Delivering leak-free spans across scorching Indian summers
              and cyclonic monsoon gusts requires specialized{" "}
              
                shopping mall and atrium glazing construction contractors India
              {" "}
              who unite steel truss fabrication, thermal glass specification,
              and wind-load anchor detailing seamlessly.
            </p>
          </GsapReveal>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            <article className="rounded-3xl border border-[#e2dfd7] bg-white p-7 shadow-sm">
              <h3 className="font-display text-xl font-semibold text-[#0b2249]">
                Tubular Steel Skylight Arches &amp; Space Frames
              </h3>
              <p className="mt-3 text-xs leading-relaxed text-slate-700 sm:text-sm">
                Curved hollow-section trusses span wide central atriums while
                reducing shadow lines. As a{" "}
                mall construction company India, we run NDT
                weld checks, apply fire protection, and set thermal pin
                bearings. Off-peak rigging helps{" "}
                shopping mall builders, our{" "}
                retail construction contractor,{" "}
                
                  shopping mall and atrium glazing construction contractors
                  India
                
                , and{" "}
                
                  multi-level basement parking and NBC fire-compliant retail
                  builders
                {" "}
                clear atrium floors rapidly.
              </p>
            </article>
            <article className="rounded-3xl border border-[#e2dfd7] bg-white p-7 shadow-sm">
              <h3 className="font-display text-xl font-semibold text-[#0b2249]">
                Spider-Point-Fixed &amp; Laminated DGU Glass Specs
              </h3>
              <p className="mt-3 text-xs leading-relaxed text-slate-700 sm:text-sm">
                Overhead skylights prioritize occupant safety.{" "}
                
                  Shopping mall and atrium glazing construction contractors
                  India
                {" "}
                pair heat-strengthened outer panes with laminated PVB/SGP inner
                glass. Low-E DGU units cut chiller tonnage for every{" "}
                retail construction contractor,{" "}
                shopping mall builders,{" "}
                mall construction company India, and{" "}
                
                  multi-level basement parking and NBC fire-compliant retail
                  builders
                {" "}
                stakeholder.
              </p>
            </article>
            <article className="rounded-3xl border border-[#e2dfd7] bg-white p-7 shadow-sm">
              <h3 className="font-display text-xl font-semibold text-[#0b2249]">
                IS 875 Wind-Load Anchors, Gutters &amp; Smoke Vents
              </h3>
              <p className="mt-3 text-xs leading-relaxed text-slate-700 sm:text-sm">
                Negative suction gusts across tall facades demand IS 875 Part 3
                wind checks. Skilled{" "}
                
                  shopping mall and atrium glazing construction contractors
                  India
                {" "}
                size spider fittings, silicone depth, storm gutters, and smoke
                vents so{" "}
                
                  multi-level basement parking and NBC fire-compliant retail
                  builders
                
                , shopping mall builders, and our{" "}
                retail construction contractor stay compliant.
              </p>
            </article>
          </div>

          {/* Atrium Glazing Thermal & Structural Spec Strip */}
          <div className="mt-10 rounded-3xl border border-[#e2dfd7] bg-white p-6 shadow-sm sm:p-8">
            <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#9a6e04]">
              Facade Envelope Engineering
            </span>
            <h3 className="mt-1.5 font-display text-2xl font-semibold text-[#0b2249]">
              Atrium Glazing, Solar-Control DGU &amp; Structural Wind Benchmarks
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-slate-700 sm:text-sm">
              Every skylight and double-height shopfront installed by{" "}
              
                shopping mall and atrium glazing construction contractors India
              {" "}
              must balance glare-free natural light, solar heat rejection, wind
              suction resilience, and life-safety glass retention. Coordinated
              closely with our mall construction company India,{" "}
              shopping mall builders,{" "}
              retail construction contractor, and{" "}
              
                multi-level basement parking and NBC fire-compliant retail
                builders
              
              , these specifications keep atriums bright and energy-efficient.
            </p>
            <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              <div className="rounded-2xl border border-[#e2dfd7] bg-[#f8f7f3] p-5">
                <span className="font-mono text-xs font-bold text-[#9a6e04]">
                  SPEC 01 · SOLAR DGU
                </span>
                <h4 className="mt-1 font-display text-sm font-semibold text-[#0b2249]">
                  Low-E SHGC &amp; U-Value Tuning
                </h4>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">
                  Argon-filled low-E double glazing lowers chiller tons across
                  wide concourses engineered by{" "}
                  
                    shopping mall and atrium glazing construction contractors
                    India
                  {" "}
                  and shopping mall builders.
                </p>
              </div>
              <div className="rounded-2xl border border-[#e2dfd7] bg-[#f8f7f3] p-5">
                <span className="font-mono text-xs font-bold text-[#9a6e04]">
                  SPEC 02 · SAFETY GLASS
                </span>
                <h4 className="mt-1 font-display text-sm font-semibold text-[#0b2249]">
                  Laminated Overhead Retention
                </h4>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">
                  Heat-strengthened outer panes paired with PVB/SGP laminated
                  inner glass protect shoppers below voids framed by our{" "}
                  retail construction contractor and{" "}
                  mall construction company India.
                </p>
              </div>
              <div className="rounded-2xl border border-[#e2dfd7] bg-[#f8f7f3] p-5">
                <span className="font-mono text-xs font-bold text-[#9a6e04]">
                  SPEC 03 · WIND ANCHORS
                </span>
                <h4 className="mt-1 font-display text-sm font-semibold text-[#0b2249]">
                  IS 875 Part 3 Spider Fittings
                </h4>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">
                  Stainless articulated routels and tested silicone bite depths
                  resist monsoon gusts for{" "}
                  
                    shopping mall and atrium glazing construction contractors
                    India
                  {" "}
                  and{" "}
                  
                    multi-level basement parking and NBC fire-compliant retail
                    builders
                  
                  .
                </p>
              </div>
              <div className="rounded-2xl border border-[#e2dfd7] bg-[#f8f7f3] p-5">
                <span className="font-mono text-xs font-bold text-[#9a6e04]">
                  SPEC 04 · SMOKE VENTS
                </span>
                <h4 className="mt-1 font-display text-sm font-semibold text-[#0b2249]">
                  Motorized Atrium Smoke Louvers
                </h4>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">
                  BMS-linked roof exhaust louvers and concealed gutters align{" "}
                  
                    multi-level basement parking and NBC fire-compliant retail
                    builders
                  
                  , shopping mall builders, and our{" "}
                  retail construction contractor safely.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-10 rounded-3xl border border-[#0b2249]/15 bg-white p-6 shadow-sm sm:p-8">
            <div className="grid gap-8 md:grid-cols-2">
              <div className="space-y-2.5">
                <h3 className="font-display text-lg font-semibold text-[#0b2249]">
                  Water-Hose &amp; Silicone Cure Testing Before Scaffolding Removal
                </h3>
                <p className="text-xs leading-relaxed text-slate-700 sm:text-sm">
                  Tracking a single monsoon drip thirty metres above a bustling
                  food court wastes weeks of scaffolding expense. Every{" "}
                  mall construction company India skylight
                  package executed with{" "}
                  
                    shopping mall and atrium glazing construction contractors
                    India
                  {" "}
                  undergoes phased pressurized spray-bar leakage tests,
                  structural silicone peel-adhesion checks, and sealant-joint
                  logs before striking overhead platforms. That diligence unites{" "}
                  shopping mall builders, our{" "}
                  retail construction contractor, and{" "}
                  
                    multi-level basement parking and NBC fire-compliant retail
                    builders
                  {" "}
                  across India.
                </p>
              </div>
              <div className="space-y-2.5">
                <h3 className="font-display text-lg font-semibold text-[#0b2249]">
                  BMU Maintenance Tracks &amp; Acoustic Rain Dampening
                </h3>
                <p className="text-xs leading-relaxed text-slate-700 sm:text-sm">
                  Dust storms across North and West India cloud skylights rapidly
                  unless building operators clean glass economically. Embedding
                  discreet BMU monorail tracks, fall-arrest lifelines, and
                  reinforced walkway purlins during erection lets{" "}
                  
                    shopping mall and atrium glazing construction contractors
                    India
                  {" "}
                  and shopping mall builders simplify routine
                  washes safely. Acoustic laminated interlayers quiet heavy rain
                  drumming so atrium cafés built by our{" "}
                  retail construction contractor and{" "}
                  mall construction company India stay inviting
                  even during peak monsoons.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. WARM-SHELL TENANT FIT-OUT TAP-OFF SPECIFICATION MATRIX (NAVY) */}
      <section className="bg-[#0b2249] py-16 text-white sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <GsapReveal className="max-w-3xl space-y-4">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#d4af37]/40 bg-[#d4af37]/10 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#e6c86b]">
              <Store className="h-3.5 w-3.5 text-[#d4af37]" />
              Landlord-to-Tenant Interface
            </span>
            <h2 className="font-display text-3xl font-semibold text-white sm:text-4xl">
              Warm-Shell Tenant Fit-Out Tap-Off Specification Matrix
            </h2>
            <p className="text-sm leading-relaxed text-slate-200 sm:text-base">
              Fast rent commencement depends on handing every retailer clean,
              predictable utility stub-offs right at their lease line. When a{" "}
              
                retail construction contractor
              {" "}
              delivers disorganized conduits or undersized chilled-water taps,
              anchor openings slip by months. Here is the structured demarcation
              matrix applied by our{" "}
              
                shopping mall builders
              {" "}
              and{" "}
              
                mall construction company India
              {" "}
              coordination desk.
            </p>
          </GsapReveal>

          <div className="mt-10 overflow-x-auto rounded-3xl border border-[#d4af37]/30 bg-[#061124]/90 shadow-2xl">
            <table className="w-full min-w-[860px] text-left text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-[#d4af37]/30 bg-[#0b2249]/80 text-[11px] uppercase tracking-[0.14em] text-[#e6c86b]">
                  <th className="px-6 py-4 font-semibold">Tenant Category</th>
                  <th className="px-5 py-4 font-semibold">
                    Electrical &amp; Metering
                  </th>
                  <th className="px-5 py-4 font-semibold">
                    Chilled Water &amp; Air
                  </th>
                  <th className="px-5 py-4 font-semibold">
                    Water, Drainage &amp; Grease
                  </th>
                  <th className="px-6 py-4 font-semibold">
                    Fire &amp; Alarm Interface
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {TENANT_TAPOFF_MATRIX.map((row) => (
                  <tr
                    key={row.category}
                    className="align-top transition-colors hover:bg-white/[0.03]"
                  >
                    <td className="px-6 py-5 font-display text-sm font-semibold text-white">
                      {row.category}
                    </td>
                    <td className="px-5 py-5 leading-relaxed text-slate-200">
                      {row.power}
                    </td>
                    <td className="px-5 py-5 leading-relaxed text-slate-200">
                      {row.hvac}
                    </td>
                    <td className="px-5 py-5 leading-relaxed text-slate-300">
                      {row.plumbing}
                    </td>
                    <td className="px-6 py-5 leading-relaxed text-[#e6c86b]">
                      {row.fire}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <p className="rounded-2xl border border-white/15 bg-[#061124]/70 p-6 text-xs leading-relaxed text-slate-200 sm:text-sm">
              Standardized warm-shell tenancy books lock screed allowances,
              shopfront deflection tracks, signage power, and fibre ducts early.
              Our mall construction company India walks brands
              through lease lines so interior crews never cut tendons or rated
              walls built by{" "}
              
                multi-level basement parking and NBC fire-compliant retail
                builders
              
              , shopping mall builders,{" "}
              
                shopping mall and atrium glazing construction contractors India
              
              , or our retail construction contractor.
            </p>
            <p className="rounded-2xl border border-white/15 bg-[#061124]/70 p-6 text-xs leading-relaxed text-slate-200 sm:text-sm">
              During peak fit-outs, lift booking, dust hoarding, and hot-work
              permits protect terrazzo floors and skylight glass. Unified weekly
              schedules align{" "}
              
                shopping mall and atrium glazing construction contractors India
              
              , shopping mall builders, a{" "}
              mall construction company India,{" "}
              
                multi-level basement parking and NBC fire-compliant retail
                builders
              
              , and our retail construction contractor toward
              rapid launch.
            </p>
          </div>
        </div>
      </section>

      {/* 7. NBC GROUP-F MERCANTILE EVACUATION & CROWD-SAFETY METRICS (CREAM) */}
      <section className="bg-[#f8f7f3] py-16 text-[#0f172a] sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <GsapReveal className="max-w-3xl space-y-4">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#9a6e04]">
              <Flame className="h-4 w-4" />
              Life Safety &amp; Statutory Governance
            </span>
            <h2 className="font-display text-3xl font-semibold text-[#0b2249] sm:text-4xl">
              NBC Group-F Mercantile Evacuation &amp; Crowd-Safety Metrics
            </h2>
            <p className="text-sm leading-relaxed text-slate-700 sm:text-base">
              Public retail buildings welcome thousands of families, children,
              and elderly visitors under a single roof. Statutory safety under
              NBC 2016 Part 4 (Group F Mercantile) cannot be bolted onto a
              completed structure—it demands proactive coordination by{" "}
              
                multi-level basement parking and NBC fire-compliant retail
                builders
              {" "}
              and conscientious shopping mall builders from the
              very first architectural schematic.
            </p>
          </GsapReveal>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {NBC_METRICS.map((item) => (
              <article
                key={item.title}
                className="rounded-3xl border border-[#e2dfd7] bg-white p-7 shadow-sm"
              >
                <ShieldCheck className="h-6 w-6 text-[#9a6e04]" />
                <h3 className="mt-4 font-display text-lg font-semibold text-[#0b2249]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-xs leading-relaxed text-slate-700 sm:text-sm">
                  {item.body}
                </p>
              </article>
            ))}
          </div>

          <div className="mt-10 rounded-3xl border border-[#0b2249]/15 bg-white p-6 text-xs leading-relaxed text-slate-700 shadow-sm sm:p-8 sm:text-sm">
            From underground CO-sensor smoke interlocks to rooftop skylight
            exhaust vents, life safety links every slab tier. Our{" "}
            mall construction company India marshals verify
            fire-cause-and-effect tests—dropping smoke curtains, pressurizing
            stairwells, recalling lifts, and sounding PA alerts. That discipline
            protects lives and underwriting across every{" "}
            retail construction contractor,{" "}
            shopping mall builders,{" "}
            
              multi-level basement parking and NBC fire-compliant retail
              builders
            
            , and{" "}
            
              shopping mall and atrium glazing construction contractors India
            {" "}
            handover.
          </div>
        </div>
      </section>

      {/* 8. VERTICAL ESCALATOR, TRAVELLATOR & SERVICE-LIFT CORE COORDINATION (DARK) */}
      <section className="bg-[#061124] py-16 text-white sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <GsapReveal className="grid gap-10 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-6">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#d4af37]/40 bg-[#d4af37]/10 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#e6c86b]">
                <TrendingUp className="h-3.5 w-3.5 text-[#d4af37]" />
                Vertical People &amp; Freight Flow
              </span>
              <h2 className="font-display text-3xl font-semibold text-white sm:text-4xl">
                Escalator, Travellator &amp; Service-Lift Core Coordination
              </h2>
              <p className="text-sm leading-relaxed text-slate-200 sm:text-base">
                Upper retail levels only command healthy footfall when vertical
                circulation feels effortless. Criss-cross atrium escalators,
                trolley-friendly basement travellators, panoramic glass lifts,
                and heavy-duty freight shafts require tight structural
                coordination led by seasoned{" "}
                
                  shopping mall builders
                {" "}
                and a proactive{" "}
                
                  retail construction contractor
                {" "}
                well before superstructure slabs cure.
              </p>
              <p className="text-xs leading-relaxed text-slate-300 sm:text-sm">
                Because heavy escalator steel trusses must often be rigged
                indoors before roof slabs or skylight glass seal the building,
                our{" "}
                
                  mall construction company India
                {" "}
                site planners sequence crane delivery dates alongside{" "}
                
                  shopping mall and atrium glazing construction contractors
                  India
                {" "}
                so glazing frames never block massive truss hoists.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-6">
              <div className="rounded-2xl border border-[#d4af37]/25 bg-[#0b2249]/65 p-5">
                <h3 className="font-display text-base font-semibold text-[#e6c86b]">
                  Structural Pockets &amp; Bearing Seats
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-200">
                  Recessed escalator pit depths, elastomer isolation pads, steel
                  support beams, and side-edge guards cast accurately by a{" "}
                  mall construction company India and{" "}
                  shopping mall builders prevent noisy
                  jackhammering during fit-out.
                </p>
              </div>
              <div className="rounded-2xl border border-[#d4af37]/25 bg-[#0b2249]/65 p-5">
                <h3 className="font-display text-base font-semibold text-[#e6c86b]">
                  Freight &amp; Goods-Lift Separation
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-200">
                  Dedicated heavy freight lifts coordinated by our{" "}
                  retail construction contractor link truck
                  docks straight to hypermarkets, food courts, and rooftop plant
                  decks with zero guest corridor intrusion.
                </p>
              </div>
              <div className="rounded-2xl border border-[#d4af37]/25 bg-[#0b2249]/65 p-5">
                <h3 className="font-display text-base font-semibold text-[#e6c86b]">
                  Smoke Baffles &amp; Anti-Climb Guards
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-200">
                  Tempered laminated deflectors and smoke baffles installed by{" "}
                  
                    shopping mall and atrium glazing construction contractors
                    India
                  {" "}
                  around escalator voids safeguard child protection and fire
                  compartmentation.
                </p>
              </div>
              <div className="rounded-2xl border border-[#d4af37]/25 bg-[#0b2249]/65 p-5">
                <h3 className="font-display text-base font-semibold text-[#e6c86b]">
                  Acoustic Isolation Near Multiplex Cores
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-200">
                  Spring-isolated traction sheaves and separated lift-shaft
                  joints stop motor hum entering cinema auditoriums delivered by{" "}
                  
                    multi-level basement parking and NBC fire-compliant retail
                    builders
                  
                  .
                </p>
              </div>
            </div>
          </GsapReveal>

          <div className="mt-10 rounded-3xl border border-white/15 bg-[#0b2249]/45 p-6 text-xs leading-relaxed text-slate-200 sm:p-8 sm:text-sm">
            Smart vertical zoning also simplifies early-anchor handover: when
            supermarkets on the ground floor or cinemas on the top terrace open
            ahead of inline galleries, isolated escalator barricades and
            dedicated lift banks let customers move smoothly while construction
            continues safely behind dust-sealed partitions. That phased opening
            discipline helps{" "}
            mall construction company India owners start
            collecting lease revenue weeks sooner without compromising shopper
            comfort or safety overseen by experienced{" "}
            shopping mall builders.
          </div>
        </div>
      </section>

      {/* 9. REAL AAMIRA DELIVERY PEDIGREE & PAN-INDIA CREDENTIALS (CREAM) */}
      <section className="bg-[#f8f7f3] py-16 text-[#0f172a] sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <GsapReveal className="max-w-3xl space-y-4">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#9a6e04]">
              <Building2 className="h-4 w-4" />
              Verified Track Record
            </span>
            <h2 className="font-display text-3xl font-semibold text-[#0b2249] sm:text-4xl">
              Real Aamira Infraventure Projects Backing Retail Execution
            </h2>
            <p className="text-sm leading-relaxed text-slate-700 sm:text-base">
              Developers evaluating a{" "}
              mall construction company India or{" "}
              retail construction contractor need verifiable
              engineering discipline rather than theoretical promises. Evolved
              from MR Infratech Projects (Est. 2018) with a permanent 50+ member
              workforce led by {COMPANY.leadership.name}, Aamira executes complex
              commercial, hospitality, healthcare, industrial flooring, and
              utility infrastructure across India.
            </p>
          </GsapReveal>

          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {REAL_CREDENTIALS.map((item) => (
              <article
                key={item.title}
                className="rounded-3xl border border-[#e2dfd7] bg-white p-6 shadow-sm"
              >
                <div className="flex items-start gap-2 text-[11px] font-semibold text-[#9a6e04]">
                  <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                  <span>{item.meta}</span>
                </div>
                <h3 className="mt-2 font-display text-lg font-semibold text-[#0b2249]">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-600 sm:text-sm">
                  {item.detail}
                </p>
              </article>
            ))}
          </div>

          {/* Commissioning & Pre-Launch Readiness Matrix */}
          <div className="mt-10 rounded-3xl border border-[#e2dfd7] bg-white p-6 shadow-sm sm:p-8">
            <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#9a6e04]">
              Phased Handover Discipline
            </span>
            <h3 className="mt-1.5 font-display text-2xl font-semibold text-[#0b2249]">
              Pre-Launch Retail Commissioning &amp; Anchor Opening Checklist
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-slate-700 sm:text-sm">
              Smooth mall openings synchronize basement dewatering handoffs,
              atrium glass leak tests, tenant warm-shell metering, and fire-drill
              certifications inside one master tracker. Below is the four-gate
              sequence run by our mall construction company India
              , shopping mall builders, and{" "}
              retail construction contractor desk alongside{" "}
              
                shopping mall and atrium glazing construction contractors India
              {" "}
              and{" "}
              
                multi-level basement parking and NBC fire-compliant retail
                builders
              
              .
            </p>
            <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              <div className="rounded-2xl border border-[#e2dfd7] bg-[#f8f7f3] p-5">
                <span className="font-mono text-xs font-bold text-[#9a6e04]">
                  GATE 01 · SUB-GRADE
                </span>
                <h4 className="mt-1 font-display text-sm font-semibold text-[#0b2249]">
                  Watertight Basement Sign-Off
                </h4>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">
                  Zero seepage along joints, sump automation, EV sleeves, and
                  CO-jet airflow checked by{" "}
                  
                    multi-level basement parking and NBC fire-compliant retail
                    builders
                  
                  , shopping mall builders, and{" "}
                  
                    shopping mall and atrium glazing construction contractors
                    India
                  
                  .
                </p>
              </div>
              <div className="rounded-2xl border border-[#e2dfd7] bg-[#f8f7f3] p-5">
                <span className="font-mono text-xs font-bold text-[#9a6e04]">
                  GATE 02 · ENVELOPE
                </span>
                <h4 className="mt-1 font-display text-sm font-semibold text-[#0b2249]">
                  Atrium Skylight &amp; Facade Test
                </h4>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">
                  Hose testing, BMU certification, silicone logs, and louver
                  checks signed by{" "}
                  
                    shopping mall and atrium glazing construction contractors
                    India
                  
                  , our mall construction company India, and{" "}
                  
                    multi-level basement parking and NBC fire-compliant retail
                    builders
                  
                  .
                </p>
              </div>
              <div className="rounded-2xl border border-[#e2dfd7] bg-[#f8f7f3] p-5">
                <span className="font-mono text-xs font-bold text-[#9a6e04]">
                  GATE 03 · WARM-SHELL
                </span>
                <h4 className="mt-1 font-display text-sm font-semibold text-[#0b2249]">
                  Tenant Utility Demarcation
                </h4>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">
                  Tagged BTU valves, sub-meters, exhaust stubs, grease branches,
                  and sprinklers released by our{" "}
                  retail construction contractor,{" "}
                  shopping mall builders, and{" "}
                  
                    multi-level basement parking and NBC fire-compliant retail
                    builders
                  
                  .
                </p>
              </div>
              <div className="rounded-2xl border border-[#e2dfd7] bg-[#f8f7f3] p-5">
                <span className="font-mono text-xs font-bold text-[#9a6e04]">
                  GATE 04 · LAUNCH
                </span>
                <h4 className="mt-1 font-display text-sm font-semibold text-[#0b2249]">
                  NBC Fire Drill &amp; O&amp;M Pack
                </h4>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">
                  Fire-panel test, stairwell logs, as-built CAD, and warranties
                  delivered by shopping mall builders,{" "}
                  retail construction contractor leads, and{" "}
                  
                    multi-level basement parking and NBC fire-compliant retail
                    builders
                  
                  .
                </p>
              </div>
            </div>
          </div>

          {/* High-Street, Neighbourhood & Regional Retail Positioning */}
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            <div className="rounded-2xl border border-[#e2dfd7] bg-white p-6">
              <h4 className="font-display text-base font-semibold text-[#0b2249]">
                Regional Destination Malls
              </h4>
              <p className="mt-2 text-xs leading-relaxed text-slate-600 sm:text-sm">
                Multi-anchor developments blend deep parking decks, wide glass
                atriums, multiplex towers, and heavy chiller plants. Developers
                select a proven{" "}
                mall construction company India uniting{" "}
                shopping mall builders,{" "}
                
                  shopping mall and atrium glazing construction contractors
                  India
                
                , and{" "}
                
                  multi-level basement parking and NBC fire-compliant retail
                  builders
                
                .
              </p>
            </div>
            <div className="rounded-2xl border border-[#e2dfd7] bg-white p-6">
              <h4 className="font-display text-base font-semibold text-[#0b2249]">
                High-Street Plazas &amp; SCO Markets
              </h4>
              <p className="mt-2 text-xs leading-relaxed text-slate-600 sm:text-sm">
                Open-air commercial avenues prize crisp street facades, flexible
                mezzanine framing, basement parking efficiency, and rapid tenant
                turnover. As an agile{" "}
                retail construction contractor and{" "}
                mall construction company India, Aamira builds
                weather-hardened plazas optimized for lower common-area upkeep
                by seasoned shopping mall builders.
              </p>
            </div>
            <div className="rounded-2xl border border-[#e2dfd7] bg-white p-6">
              <h4 className="font-display text-base font-semibold text-[#0b2249]">
                Mixed-Use Podium &amp; Transit Retail
              </h4>
              <p className="mt-2 text-xs leading-relaxed text-slate-600 sm:text-sm">
                Stacking offices, residences, or hotels over bustling retail
                requires transfer beams, acoustic isolation, and segregated
                cores. Combining{" "}
                
                  multi-level basement parking and NBC fire-compliant retail
                  builders
                {" "}
                with{" "}
                
                  shopping mall and atrium glazing construction contractors
                  India
                {" "}
                and our retail construction contractor desk
                protects every occupant layer.
              </p>
            </div>
          </div>

          <div className="mt-10 rounded-3xl border border-[#0b2249]/15 bg-white p-6 shadow-sm sm:p-8">
            <div className="grid gap-8 lg:grid-cols-12">
              <div className="space-y-3 lg:col-span-8">
                <h3 className="font-display text-2xl font-semibold text-[#0b2249]">
                  High-Street Plazas, Regional Malls &amp; Mixed-Use Retail
                  Across India
                </h3>
                <p className="text-xs leading-relaxed text-slate-700 sm:text-sm">
                  Whether developing an open-air neighbourhood high street, a
                  hypermarket anchor box, or a multi-level glass-atrium hub,
                  Aamira mobilizes seamlessly across Delhi NCR, Haryana,
                  Rajasthan, Uttar Pradesh, Bihar, Madhya Pradesh, Gujarat, and
                  Pan-India corridors. Our dual strength as{" "}
                  
                    shopping mall and atrium glazing construction contractors
                    India
                  {" "}
                  and{" "}
                  
                    multi-level basement parking and NBC fire-compliant retail
                    builders
                  {" "}
                  gives landlords one transparent point of accountability from
                  soil cut through warm-shell launch.
                </p>
              </div>
              <div className="flex flex-col justify-center gap-3 border-t border-[#e2dfd7] pt-5 lg:col-span-4 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
                <span className="text-xs font-bold uppercase tracking-wider text-[#9a6e04]">
                  Related Sector Link
                </span>
                <p className="text-xs text-slate-600">
                  Developing a mixed-use retail podium topped with a business
                  hotel or banquet venue?
                </p>
                <Link
                  href="/our-services/hotels-hospitality-construction"
                  className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#0b2249] hover:text-[#9a6e04]"
                >
                  Hotels &amp; Hospitality EPC
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 10. RETAIL HANDOVER <details> FAQs + INLINE QUOTE DESK (DEEP NAVY BLUEPRINT) */}
      <section
        id="retail-quote"
        className="bg-blueprint-dark py-16 text-white sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12">
            {/* FAQs Column */}
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#d4af37]/40 bg-[#d4af37]/10 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#e6c86b]">
                Retail &amp; Handover FAQs
              </span>
              <h2 className="mt-4 font-display text-3xl font-semibold text-white sm:text-4xl">
                Frequently Asked Questions on Mall &amp; Retail Construction
              </h2>
              <p className="mt-3 text-xs leading-relaxed text-slate-300 sm:text-sm">
                Engineering and commercial handover answers from our Gurugram
                office for developers shortlisting a{" "}
                
                  mall construction company India
                
                ,{" "}
                shopping mall builders,{" "}
                
                  retail construction contractor
                
                ,{" "}
                
                  shopping mall and atrium glazing construction contractors
                  India
                
                , or{" "}
                
                  multi-level basement parking and NBC fire-compliant retail
                  builders
                
                .
              </p>

              <div className="mt-8 space-y-3">
                {FAQS.map((faq, idx) => (
                  <details
                    key={faq.question}
                    open={idx === 0}
                    className="group rounded-2xl border border-[#d4af37]/25 bg-[#0b2249]/65 transition-colors open:border-[#d4af37]/60 open:bg-[#0b2249]/90"
                  >
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-left text-sm font-semibold text-white sm:px-6 sm:py-5">
                      <span>{faq.question}</span>
                      <ChevronDown className="h-4 w-4 shrink-0 text-[#d4af37] transition-transform duration-200 group-open:rotate-180" />
                    </summary>
                    <div className="border-t border-white/10 px-5 pb-5 pt-4 text-xs leading-relaxed text-slate-200 sm:px-6 sm:text-sm">
                      {faq.answer}
                    </div>
                  </details>
                ))}
              </div>
            </div>

            {/* Inline Consultation Form */}
            <div className="lg:col-span-5">
              <div className="sticky top-24 rounded-3xl border border-[#d4af37]/35 bg-[#0b2249]/85 p-6 shadow-2xl backdrop-blur-md sm:p-8">
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#e6c86b]">
                  Commercial Retail EPC Desk
                </span>
                <h3 className="mt-2 font-display text-2xl font-semibold text-white">
                  Scope Your Mall, High-Street or Retail Hub
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-300 sm:text-sm">
                  Share plot location, basement levels, atrium glazing goals,
                  and anchor phasing. Our{" "}
                  
                    shopping mall and atrium glazing construction contractors
                    India
                  
                  ,{" "}
                  
                    multi-level basement parking and NBC fire-compliant retail
                    builders
                  
                  ,{" "}
                  
                    mall construction company India
                  
                  ,{" "}
                  shopping mall builders
                  , and{" "}
                  
                    retail construction contractor
                  {" "}
                  desk replies within one business day.
                </p>

                <div className="mt-6">
                  <QuoteForm
                    dark
                    compact
                    formType="Malls & Retail Construction Inquiry"
                  />
                </div>

                <div className="mt-6 border-t border-white/10 pt-5 text-xs text-slate-300">
                  <p className="font-semibold text-[#e6c86b]">
                    {COMPANY.legalName}
                  </p>
                  <p className="mt-1">{COMPANY.corporateOffice.full}</p>
                  <p className="mt-1">
                    Direct: {COMPANY.phoneDisplay} &middot;{" "}
                    {COMPANY.emailPrimary}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <SharedCTA
        eyebrow="MALLS & RETAIL EPC DESK"
        heading="Engineer High-Footfall Malls, Sunlit Atriums & Fire-Safe Retail Hubs."
        description="Connect with Aamira Infraventure—your mall construction company India, shopping mall builders, retail construction contractor, shopping mall and atrium glazing construction contractors India, and multi-level basement parking and NBC fire-compliant retail builders partner across India."
        primaryLabel="Discuss Your Retail Project"
        primaryHref="#retail-quote"
        secondaryLabel="View Our Projects"
        secondaryHref="/our-projects"
      />
    </>
  );
}
