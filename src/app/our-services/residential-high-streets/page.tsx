import Link from "next/link";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  ChevronRight,
  ClipboardCheck,
  Droplets,
  Home,
  Layers,
  MapPin,
  Phone,
  ShieldCheck,
  Sparkles,
  VolumeX,
  Wind,
} from "lucide-react";
import { buildMetadata, breadcrumbJsonLd, faqJsonLd, serviceJsonLd } from "@/data/seo";
import { COMPANY } from "@/data/company";
import { JsonLd } from "@/components/sections/JsonLd";
import { SharedCTA } from "@/components/sections/SharedCTA";
import { QuoteForm } from "@/components/forms/QuoteForm";
import { ArchitecturalFrame } from "@/components/brand/ArchitecturalFrame";
import { GoldSwooshDivider } from "@/components/brand/GoldSwooshDivider";
import { GsapReveal } from "@/components/motion/MotionPrimitives";

const PAGE_PATH = "/our-services/residential-high-streets";
const PAGE_IMAGE = "/images/services/residential-high-streets.jpg";

export const metadata = buildMetadata({
  title: "Residential High Streets & Mixed-Use Builders | Aamira",
  description:
    "Trusted residential construction company & mixed-use builders India for stilt+4 floors, RCC apartment towers, retail podiums & turnkey delivery.",
  path: PAGE_PATH,
  ogImage: PAGE_IMAGE,
  imageAlt:
    "Mixed-use residential high street with ground retail podium, buffer transfer floor, and multistoried RCC apartment towers built in India by Aamira Infraventure",
  keywords: [
    "residential construction company",
    "mixed-use builders India",
    "apartment construction contractor",
    "residential high street and mixed-use tower builders India",
    "stilt plus 4 and multistoried RCC residential contractors",
  ],
});

const ELEVATION_ZONES = [
  {
    level: "LEVEL 04 • CROWN",
    zone: "Rooftop Amenities & Utility Deck",
    spec: "Solar PV, rainwater harvesting, inverted terrace waterproofing & acoustic screens",
    copy: "Managed by a residential construction company and mixed-use builders India to isolate chiller hum and lift vibrations.",
  },
  {
    level: "LEVEL 03 • LIVING",
    zone: "Residential Towers / Apartment Floors",
    spec: "M25–M35 Seismic Zone-IV frames, dual plumbing & sunken wet zones",
    copy: "Daylight-rich homes by an apartment construction contractor and residential high street and mixed-use tower builders India.",
  },
  {
    level: "LEVEL 02 • SHIELD",
    zone: "Buffer Transfer Floor & Services Deck",
    spec: "Transfer girders, floating acoustic screed, fire-rated slab & MEP rerouting",
    copy: "Critical buffer by residential high street and mixed-use tower builders India and stilt plus 4 and multistoried RCC residential contractors.",
  },
  {
    level: "LEVEL 01 • PODIUM",
    zone: "High-Street Retail Podium & Conveniences",
    spec: "Dedicated visitor entry, grease-trap exhausts, separated parking & fascia",
    copy: "Precision podium base by stilt plus 4 and multistoried RCC residential contractors and a residential construction company.",
  },
];

const ZONING_PILLARS = [
  {
    icon: Layers,
    title: "True Vertical Separation",
    body: "A capable residential construction company blocks café exhausts, late deliveries, and retail noise from bedrooms upstairs. Smart mixed-use builders India insert buffer transfer floors, decoupled risers, and separate lobbies so shops enhance value. That spatial clarity defines an apartment construction contractor, residential high street and mixed-use tower builders India, and stilt plus 4 and multistoried RCC residential contractors.",
  },
  {
    icon: ShieldCheck,
    title: "Dual Statutory Compliance",
    body: "Mixed-use sites combine commercial fire norms and residential bylaws under NBC 2016 and RERA. Residential high street and mixed-use tower builders India align stair widths, refuge areas, and parking ratios pre-excavation. Likewise, stilt plus 4 and multistoried RCC residential contractors protect a residential construction company, mixed-use builders India, and apartment construction contractor project from completion delays.",
  },
  {
    icon: Droplets,
    title: "Zero-Seepage Wet Engineering",
    body: "Seepage ruins plaster and neighbor trust faster than any defect. A quality-first residential construction company runs sunken slab waterproofing, pipe collars, and 72-hour ponding logs. Dedicated mixed-use builders India and an apartment construction contractor keep podium retail ceilings dry—echoing care expected from residential high street and mixed-use tower builders India and stilt plus 4 and multistoried RCC residential contractors.",
  },
  {
    icon: Wind,
    title: "Autonomous Utility Infrastructure",
    body: "Modern housing demands steady water, sewage recycling, and stormwater recharge independent of stressed trunks. An accountable apartment construction contractor designs STP greywater loops, rainwater pits, and DI mains (Faridabad JJM proof). Forward-thinking residential high street and mixed-use tower builders India, stilt plus 4 and multistoried RCC residential contractors, a residential construction company, and mixed-use builders India deliver self-sufficient communities.",
  },
];

const ACOUSTIC_ODOR_MATRIX = [
  {
    interface: "Floor Slab Between Retail & First Home Level",
    acousticSpec: "STC 58+ composite slab w/ elastomeric mat",
    odorControl: "Continuous PU crack seal + stair pressure",
    executionNote:
      "A residential construction company and mixed-use builders India isolate retail rolling carts from quiet bedrooms overhead.",
  },
  {
    interface: "Café, Bakery & Kitchen Exhaust",
    acousticSpec: "Vibration-isolated fans + lined GI risers",
    odorControl: "Double-skin chimney vented above parapet",
    executionNote:
      "Mixed-use builders India and an apartment construction contractor never terminate food shafts near apartment balconies.",
  },
  {
    interface: "Waste Handling, Grease Traps & Compactors",
    acousticSpec: "Acoustic doors + washable epoxy masonry",
    odorControl: "Rear service lane + chilled wet-waste room",
    executionNote:
      "An apartment construction contractor and residential high street and mixed-use tower builders India segregate trash from children's play courts.",
  },
  {
    interface: "HVAC Condensers & DG Exhaust",
    acousticSpec: "Inertia plinths + spring isolators + louvers",
    odorControl: "Stack clearance above roof intake louvers",
    executionNote:
      "Residential high street and mixed-use tower builders India and a residential construction company keep fumes off family terraces.",
  },
  {
    interface: "Lift Cores, Plumbing Stacks & Chutes",
    acousticSpec: "Low-noise SWR stacks + wrapped shafts",
    odorControl: "AAV valves + water-seal traps + shaft caps",
    executionNote:
      "Stilt plus 4 and multistoried RCC residential contractors and mixed-use builders India hush pipe rush beside sleeping rooms.",
  },
  {
    interface: "Glazing Along Arterial High Streets",
    acousticSpec: "Laminated acoustic DGU / uPVC frames",
    odorControl: "EPDM compression gaskets vs. dust & fumes",
    executionNote:
      "A residential construction company and apartment construction contractor turn loud markets into calm indoor living rooms.",
  },
  {
    interface: "Retail Delivery & Loading Aprons",
    acousticSpec: "Rubber dock bumpers + soffit baffles",
    odorControl: "No-idle signage + separate curb cut",
    executionNote:
      "Prudent mixed-use builders India and stilt plus 4 and multistoried RCC residential contractors shield ground suites from dawn vans.",
  },
  {
    interface: "Rooftop Amenity & Jogging Decks",
    acousticSpec: "Cushioned EPDM over floating pedestals",
    odorControl: "Zoned irrigation clear of exhaust stacks",
    executionNote:
      "An apartment construction contractor and residential high street and mixed-use tower builders India protect top penthouses from footfall thuds.",
  },
];

const STILT_VS_TOWER_ROWS = [
  {
    dimension: "Structural System & Concrete Grade",
    stiltPlus4: "RCC frame (M25–M30) on isolated/raft footings",
    multiTower: "Shear-wall + frame (M30–M45) on piled raft",
    insight:
      "Residential high street and mixed-use tower builders India and a residential construction company calibrate grades to height and zone.",
  },
  {
    dimension: "Typical Construction Cycle",
    stiltPlus4: "Fast slab cycle w/ ply or steel shuttering",
    multiTower: "Repetitive floor cycle w/ aluminium formwork",
    insight:
      "Stilt plus 4 and multistoried RCC residential contractors and mixed-use builders India choose formwork to match plot repeatability.",
  },
  {
    dimension: "Soil Investigation & Foundation",
    stiltPlus4: "Borehole testing + neighbor underpinning",
    multiTower: "Deep geotechnical logs + pile-load tests",
    insight:
      "A residential construction company and apartment construction contractor verify safe bearing capacity before laying any footing.",
  },
  {
    dimension: "Vertical Transport & Fire Escapes",
    stiltPlus4: "Passenger lift + enclosed fire stair",
    multiTower: "Passenger, stretcher & fireman lifts + dual stairs",
    insight:
      "Mixed-use builders India and residential high street and mixed-use tower builders India align refuge floors with NBC 2016.",
  },
  {
    dimension: "Water, STP & Power Autonomy",
    stiltPlus4: "Overhead tanks, boosters & DG backup",
    multiTower: "Central UG/OH tanks, STP & synced DG",
    insight:
      "An apartment construction contractor and stilt plus 4 and multistoried RCC residential contractors size domestic and fire tanks separately.",
  },
  {
    dimension: "Seismic Detailing (IS 13920 / Zone-IV)",
    stiltPlus4: "Soft-story stilt checks w/ ductile joints",
    multiTower: "Shear boundary elements & drift analysis",
    insight:
      "Residential high street and mixed-use tower builders India and stilt plus 4 and multistoried RCC residential contractors stiffen open stilts.",
  },
  {
    dimension: "MEP Shafts & Service Access",
    stiltPlus4: "External concealed shafts w/ cleanouts",
    multiTower: "Walk-in wet/dry risers w/ fire collars",
    insight:
      "Stilt plus 4 and multistoried RCC residential contractors and a residential construction company keep pipes repairable without smashing tiles.",
  },
  {
    dimension: "Handover Governance & Records",
    stiltPlus4: "Completion readiness, snag sheet & warranties",
    multiTower: "RERA certs, fire NOC, lift license & BIM",
    insight:
      "A transparent residential construction company, mixed-use builders India, and apartment construction contractor compile full binders.",
  },
];

const WATERPROOFING_REGISTER = [
  {
    zone: "Sunken Bathroom & Utility Slabs",
    treatment: "2-coat elastomeric slurry + fillets + pipe collars",
    duration: "72 Hours Continuous Standing Water",
    passCriteria: "Zero dampness, < 3 mm evaporation delta",
    note: "Verified per flat by mixed-use builders India and a residential construction company before brickbat coba.",
  },
  {
    zone: "Apartment Balconies & Sit-Out Decks",
    treatment: "Crystalline slurry + mesh tape + recessed drain",
    duration: "72 Hours Standing Water",
    passCriteria: "Dry soffit below + positive 1:80 slope",
    note: "An apartment construction contractor and residential high street and mixed-use tower builders India inspect upstands pre-tiling.",
  },
  {
    zone: "Main Rooftop Terrace & Pergolas",
    treatment: "SBS/PU multi-layer membrane + cool topcoat",
    duration: "72 Hours Full-Zone Flood Test",
    passCriteria: "Dry parapet coving & solar pedestals",
    note: "Residential high street and mixed-use tower builders India and stilt plus 4 and multistoried RCC residential contractors baffle wide roofs.",
  },
  {
    zone: "Podium Retail Roof / Landscape Deck",
    treatment: "Root barrier + dimple board + geotextile mat",
    duration: "72 Hours Structural Flood Test",
    passCriteria: "Dry retail ceilings + clear French drains",
    note: "Stilt plus 4 and multistoried RCC residential contractors and mixed-use builders India protect shops below permanently.",
  },
  {
    zone: "Overhead & Underground RCC Tanks",
    treatment: "Food-grade epoxy / crystalline + PVC waterstops",
    duration: "72 Hours Hydrostatic Fill Test",
    passCriteria: "Steady gauge + dry exterior walls",
    note: "A residential construction company and apartment construction contractor disinfect tanks prior to domestic supply.",
  },
  {
    zone: "External Wet Walls & Lift Pits",
    treatment: "PU joint sealants + negative-side injection",
    duration: "Hose Spray & Sump Dry-Check",
    passCriteria: "Zero tracking at sills & guide pits",
    note: "Signed ponding logs close out work by mixed-use builders India and residential high street and mixed-use tower builders India.",
  },
];

const UTILITY_MODULES = [
  {
    title: "STP & Greywater Recycling Loop",
    tag: "Zero-Liquid Discharge Ready",
    copy: "MBBR/SBR treated effluent feeds purple dual-plumbing risers for flushing and podium lawns. An apartment construction contractor, mixed-use builders India, and residential construction company cut summer tanker reliance cleanly.",
  },
  {
    title: "Rainwater Harvesting & Recharge Pits",
    tag: "NBC & State Bylaw Compliant",
    copy: "First-flush diverters and desanding pits feed percolation bores during monsoon surges. Residential high street and mixed-use tower builders India and stilt plus 4 and multistoried RCC residential contractors keep basements dry.",
  },
  {
    title: "Dual Plumbing & Hydropneumatic Pressure",
    tag: "Consistent Top-to-Bottom Flow",
    copy: "Potable and recycled risers stay strictly separated with VFD booster skids for steady shower flow. Stilt plus 4 and multistoried RCC residential contractors and an apartment construction contractor protect family hygiene.",
  },
  {
    title: "DI Water Supply Mains (Faridabad JJM Proof)",
    tag: "Municipal-Grade Durability",
    copy: "Applying lessons from our 100mm DI Water Pipeline JJM (Sarvo Technologies, Faridabad), our residential construction company, mixed-use builders India, and residential high street and mixed-use tower builders India lay thrust-blocked potable mains under heavy lanes.",
  },
];

const RERA_MILESTONES = [
  {
    stage: "Milestone 01",
    name: "Approvals, Soil Audit & Excavation",
    deliverable: "Survey, geotech logs, RERA baseline & deep pit check.",
    qaGate: "A residential construction company locks coordinates before lean PCC.",
  },
  {
    stage: "Milestone 02",
    name: "Substructure, Plinth & Waterproof Raft",
    deliverable: "Rebar audit, crystalline mix & anti-termite barrier.",
    qaGate: "Mixed-use builders India check plinth height above flood marks.",
  },
  {
    stage: "Milestone 03",
    name: "Podium, Transfer Slab & Stilt Columns",
    deliverable: "High-strength pours, transfer rebar & ductile ties.",
    qaGate: "An apartment construction contractor clears 28-day lab cubes.",
  },
  {
    stage: "Milestone 04",
    name: "Superstructure Frame & Masonry Shell",
    deliverable: "Floor-wise casting, AAC walls & seismic tie bands.",
    qaGate: "Residential high street and mixed-use tower builders India audit plumb.",
  },
  {
    stage: "Milestone 05",
    name: "MEP First-Fix & 72-Hr Ponding",
    deliverable: "CPVC pressure tests, conduits & ponding logs.",
    qaGate: "Stilt plus 4 and multistoried RCC residential contractors sign off wet zones.",
  },
  {
    stage: "Milestone 06",
    name: "External Plaster & Acoustic Glazing",
    deliverable: "Two-coat plaster, uPVC frames & weather coat.",
    qaGate: "A residential construction company hose-tests window sills.",
  },
  {
    stage: "Milestone 07",
    name: "Interior Finishing & STP Start-Up",
    deliverable: "Tiles, doors, kitchens, lifts & STP commissioning.",
    qaGate: "Mixed-use builders India sweep floors for hollowness.",
  },
  {
    stage: "Milestone 08",
    name: "Snag Closure, Fire NOC & Handover",
    deliverable: "Snag sheet, lift license, hydrant demo & RWA binder.",
    qaGate: "An apartment construction contractor clears 100% safety snags.",
  },
];

const FINISH_INSPECTION_SHEET = [
  {
    trade: "Internal Wall & Ceiling Plaster",
    tolerance: "Max 3 mm over 2 m straight edge",
    check: "Hollowness tap test, sharp corners & wet curing.",
    owner: "Residential high street and mixed-use tower builders India QA desk.",
  },
  {
    trade: "Vitrified Tile & Marble Flooring",
    tolerance: "Max 0.5 mm lippage; 2 mm spacer",
    check: "100% mallet sound sweep + drain slope pour.",
    owner: "Stilt plus 4 and multistoried RCC residential contractors pre-grout.",
  },
  {
    trade: "Doors, Windows & Sliders",
    tolerance: "2–3 mm reveal; smooth glide",
    check: "Gasket pinch, lockset throw & silicone bead.",
    owner: "Residential construction company finishing engineers.",
  },
  {
    trade: "Kitchen Counter & Fixtures",
    tolerance: "Level bed; zero pressure drip",
    check: "Angle-valve test, cistern flush & trap seal.",
    owner: "Mixed-use builders India MEP supervisors.",
  },
  {
    trade: "Electrical Switchgear & Earthing",
    tolerance: "Correct polarity; earth resistance OK",
    check: "RCCB trip test, labelled DB & socket test.",
    owner: "Apartment construction contractor electrical engineer.",
  },
  {
    trade: "Painting, Putty & Weather Coat",
    tolerance: "Zero lap marks or pinholes",
    check: "Moisture check, raking-light scan & uniform DFT.",
    owner: "Residential high street and mixed-use tower builders India handover lead.",
  },
];

const REAL_PORTFOLIO_PROOF = [
  {
    title: "100mm DI Water Pipeline (JJM)",
    location: "Faridabad, Haryana",
    client: "Sarvo Technologies",
    status: "Completed",
    detail:
      "Ductile iron pipeline execution proving real utility rigor for a residential construction company, mixed-use builders India, and apartment construction contractor.",
  },
  {
    title: "RS Healthcare (UG+6 & G+5 Towers)",
    location: "Aurangabad & Dehri-on-Son, Bihar",
    client: "RS Healthcare",
    status: "Completed / Ongoing",
    detail:
      "Multi-story RCC towers showcasing vertical seismic framing expected from mixed-use builders India and residential high street and mixed-use tower builders India.",
  },
  {
    title: "The Grand Dreams (GD Hotel)",
    location: "Kapashera, New Delhi",
    client: "AroraCrest Holdings",
    status: "Ongoing",
    detail:
      "Public podium below quiet guest suites—mirroring exact mixed-use challenges solved by an apartment construction contractor and residential construction company.",
  },
  {
    title: "Shalyam Hospital (G+3) & Jaipuriya School",
    location: "Gopalganj, Bihar & Lucknow, UP",
    client: "Shalyam Hospital / Raj Wood Interior",
    status: "Completed",
    detail:
      "Civil and plumbing execution proving stilt plus 4 and multistoried RCC residential contractors deliver dependably across tier-two Indian cities.",
  },
];

const RESIDENTIAL_FIRE_MATRIX = [
  {
    system: "Staircase Pressurization & Enclosures",
    standard: "NBC 2016 Part-4 • 2-Hr Fire Doors",
    mixedUseNote:
      "A residential construction company and mixed-use builders India isolate podium retail smoke completely from upper escape stairs.",
  },
  {
    system: "Refuge Floors & Fire-Tender Driveways",
    standard: "6.0 m Perimeter Lane • 45-Tonne Rating",
    mixedUseNote:
      "Residential high street and mixed-use tower builders India keep setbacks clear of planters blocking hydraulic ladders.",
  },
  {
    system: "Wet Risers, Hose Reels & Sprinklers",
    standard: "IS 15105 / IS 3844 Static Tanks",
    mixedUseNote:
      "An apartment construction contractor tests lobby hydrants, basement sprinklers, and terrace booster pumps jointly before NOC.",
  },
  {
    system: "Addressable Detection & Kitchen Suppression",
    standard: "UL/IS Smoke & Heat Sensors",
    mixedUseNote:
      "Dedicated café hood suppression helps stilt plus 4 and multistoried RCC residential contractors shield homes upstairs.",
  },
  {
    system: "Basement Smoke Extraction & Signage",
    standard: "12 ACH Fire-Mode + Photoluminescent",
    mixedUseNote:
      "Mixed-use builders India and an apartment construction contractor wire emergency exit strips directly onto battery backup.",
  },
  {
    system: "Electrical Shaft Fire-Stopping",
    standard: "Mineral Wool + Intumescent Collar",
    mixedUseNote:
      "A residential construction company seals every cable tray penetration between retail and apartment floors against chimney spread.",
  },
];

const SEISMIC_QA_REGISTER = [
  {
    element: "Confined Stilt Column Ties",
    codeRef: "IS 13920 Ductile Detailing",
    check: "135-degree seismic hooks, close spacing & lap staggered away from joints.",
    owner: "Stilt plus 4 and multistoried RCC residential contractors QA team.",
  },
  {
    element: "Transfer Beam & Podium Punching Check",
    codeRef: "IS 456 & IS 1893 Zone-IV",
    check: "Shear stirrup density, PT duct grouting & verified 28-day lab cylinders.",
    owner: "Residential high street and mixed-use tower builders India structural cell.",
  },
  {
    element: "AAC Block Non-Structural Seismic Bands",
    codeRef: "IS 4326 Sill / Lintel Ties",
    check: "Continuous tie bands & GI mesh strips at RCC-masonry junctions.",
    owner: "Residential construction company & mixed-use builders India engineers.",
  },
  {
    element: "Concrete Slump, Cube & Cover Logs",
    codeRef: "IS 456 Mandatory Frequency",
    check: "Cover blocks spaced per bay; rejected stale transit-mixer loads.",
    owner: "Apartment construction contractor lab-record supervisor.",
  },
  {
    element: "Bar Bending & Mill Test Certificates",
    codeRef: "Fe500D / Fe550D IS 1786",
    check: "Heat-number MTC filing, bend/rebend test & rust-free elevated racks.",
    owner: "Mixed-use builders India & stilt plus 4 and multistoried RCC residential contractors.",
  },
  {
    element: "Formwork Props & Deshuttering Schedule",
    codeRef: "IS 456 Minimum Stripping Days",
    check: "Laser floor prop spacing & signed clearance before removing slab jacks.",
    owner: "Residential construction company & apartment construction contractor lead.",
  },
];

const COMFORT_CARDS = [
  {
    title: "Cross-Ventilation & Solar Shading",
    body: "Thoughtful window placement and deep recessed balconies cut heat gain across apartments delivered by a residential construction company, mixed-use builders India, and residential high street and mixed-use tower builders India.",
  },
  {
    title: "Senior-Citizen & Universal Access",
    body: "Step-free lobby ramps, wide stretcher lifts, and anti-skid stone aprons reflect care built in by an apartment construction contractor and stilt plus 4 and multistoried RCC residential contractors.",
  },
  {
    title: "EV-Ready Stilt & Basement Bays",
    body: "Pre-laid cable trays, load-balanced sub-panels, and fire blankets future-proof parking decks constructed by mixed-use builders India, a residential construction company, and residential high street and mixed-use tower builders India.",
  },
  {
    title: "Low-VOC Finishes & Clean Air",
    body: "Low-emission paints, sealed plaster pores, and treated fresh-air corridors keep indoor air crisp inside homes built by an apartment construction contractor and stilt plus 4 and multistoried RCC residential contractors.",
  },
];

const PLOT_FEASIBILITY_CHECKLIST = [
  {
    check: "Approach Road Width & Fire-Tender Clearance",
    detail:
      "Before locking floor plates, a residential construction company and mixed-use builders India measure turning radii, overhead HT cables, and municipal setback lines so emergency access passes without variances.",
  },
  {
    check: "Soil Strata, Water Table & Neighbor Safety",
    detail:
      "An apartment construction contractor tests boreholes and documents adjacent masonry cracks early, letting stilt plus 4 and multistoried RCC residential contractors plan safe shoring and waterproofing.",
  },
  {
    check: "Retail vs. Resident Traffic Segregation",
    detail:
      "Smart residential high street and mixed-use tower builders India split shopfront visitor parking from gated resident ramps so daily errands never jam evening family arrivals.",
  },
  {
    check: "Utility Tie-Ins & Storm Discharge",
    detail:
      "A thorough residential construction company confirms sewer invert depth, potable feeder sizing, and rainwater recharge capacity alongside mixed-use builders India MEP planners.",
  },
  {
    check: "Solar Orientation & Glazing Depth",
    detail:
      "By shading harsh west facades and welcoming winter daylight, an apartment construction contractor and residential high street and mixed-use tower builders India cut air-conditioning bills permanently.",
  },
  {
    check: "Phase-Wise Cash Flow & Statutory Permits",
    detail:
      "Aligning BOQ packages with RERA stages lets stilt plus 4 and multistoried RCC residential contractors, mixed-use builders India, and a residential construction company keep funding predictable.",
  },
];

const ACOUSTIC_TESTING_PROTOCOL = [
  {
    test: "Buffer Slab Impact Sound Audit",
    method: "Tapping-machine / walk test across retail ceiling bays",
    target: "Quiet living rooms above active ground retail",
    owner: "Mixed-use builders India & residential high street and mixed-use tower builders India.",
  },
  {
    test: "SWR Stack Flush Noise Verification",
    method: "Simultaneous top-floor flush check in bedrooms",
    target: "Hushed drainage shafts inside wrapped boxes",
    owner: "Apartment construction contractor & stilt plus 4 and multistoried RCC residential contractors.",
  },
  {
    test: "DG & Pump Vibration Isolation Check",
    method: "Full-load standby run monitoring structural frame hum",
    target: "Zero perceptible floor tremor in lower suites",
    owner: "Residential construction company & mixed-use builders India MEP leads.",
  },
  {
    test: "Kitchen Chimney Backdraft & Smoke Test",
    method: "Controlled smoke-candle draft check at hood level",
    target: "100% upward discharge above rooftop parapet",
    owner: "Residential high street and mixed-use tower builders India & apartment construction contractor.",
  },
  {
    test: "Balcony Door & Window Seal Check",
    method: "Street-noise comparative decibel log & gasket check",
    target: "Calm acoustic seal facing busy market avenues",
    owner: "Stilt plus 4 and multistoried RCC residential contractors finishing desk.",
  },
];

const RWA_HANDOVER_BINDER = [
  "As-built architectural, structural, and dual-plumbing drawings signed by your residential construction company and mixed-use builders India engineers.",
  "Complete 72-hour ponding logs with dated photographs covering sunken baths, balconies, terraces, and podium decks by an apartment construction contractor.",
  "Third-party concrete cube compression reports, Fe500D/Fe550D steel MTCs, and seismic inspection sheets from stilt plus 4 and multistoried RCC residential contractors.",
  "Fire NOC, lift safety licenses, pressurized stair test results, and STP discharge consent records compiled by residential high street and mixed-use tower builders India.",
  "DI water main hydrostatic pressure tests, earthing resistance certificates, and DG acoustic logs maintained by a residential construction company and mixed-use builders India.",
  "Apartment-by-apartment digital snag-closure register, appliance warranties, and maintenance schedules signed by an apartment construction contractor and stilt plus 4 and multistoried RCC residential contractors.",
  "Vendor directories covering waterproofing membranes, uPVC glazing hardware, CP fittings, and STP blowers handed over by residential high street and mixed-use tower builders India.",
  "Preventive monsoon checklist for terrace outlets, rainwater silt traps, and basement sump floats issued jointly by a residential construction company, mixed-use builders India, and apartment construction contractor.",
];

const MONSOON_DRAINAGE_MATRIX = [
  {
    zone: "Courtyard & Driveway Catch Basins",
    detail: "Heavy-duty CI gratings over desilting chambers feeding storm trunks.",
    owner: "Residential high street and mixed-use tower builders India & stilt plus 4 and multistoried RCC residential contractors.",
  },
  {
    zone: "Basement Ramp Cut-Off Trenches",
    detail: "Continuous recessed channel drain with dual non-return valves & sump pumps.",
    owner: "Residential construction company & mixed-use builders India site team.",
  },
  {
    zone: "Terrace Khurra & Rainwater Downspouts",
    detail: "Bell-mouth cast strainers with sealed annular sleeves passing slabs.",
    owner: "Apartment construction contractor & residential high street and mixed-use tower builders India.",
  },
  {
    zone: "Podium Planter Sub-Surface Drains",
    detail: "Dimple drainage cells wrapped in geotextile preventing fine soil clogging.",
    owner: "Stilt plus 4 and multistoried RCC residential contractors & mixed-use builders India.",
  },
  {
    zone: "Recharge Borewell & First-Flush Valves",
    detail: "Automated bypass separating dusty early rain before aquifer recharge.",
    owner: "Residential construction company & apartment construction contractor plumbing cell.",
  },
  {
    zone: "External Expansion Joint Flashing",
    detail: "EPDM flexible bellows bridging adjacent retail and apartment wings.",
    owner: "Residential high street and mixed-use tower builders India & stilt plus 4 and multistoried RCC residential contractors.",
  },
];

const SITE_EHS_STANDARDS = [
  {
    protocol: "Perimeter Barricading & Debris Chutes",
    note: "Mandatory enclosed chutes and fine safety nets keep established market streets clean for a residential construction company and mixed-use builders India.",
  },
  {
    protocol: "Mandatory PPE & Daily Toolbox Talks",
    note: "Helmets, harnesses, steel-toe boots, and briefings unite all 50+ permanent crew members under our apartment construction contractor and stilt plus 4 and multistoried RCC residential contractors supervision.",
  },
  {
    protocol: "Scaffolding & Slab-Edge Guardrails",
    note: "Tagged steel scaffolds and double lifelines protect upper-floor masons across every residential high street and mixed-use tower builders India project.",
  },
  {
    protocol: "Temporary Electrical Distribution Boards",
    note: "ELCB-protected waterproof site DBs prevent shock hazards during curing and grinding for mixed-use builders India and a residential construction company.",
  },
  {
    protocol: "Concrete Batching & Dust Suppression",
    note: "Wheel-wash bays and mist sprinkling curb urban particulate spread across projects run by an apartment construction contractor and stilt plus 4 and multistoried RCC residential contractors.",
  },
  {
    protocol: "Third-Party Material & Lift Hoist Audits",
    note: "Scheduled load tests on material hoists and wire ropes uphold safety across every residential high street and mixed-use tower builders India and stilt plus 4 and multistoried RCC residential contractors site.",
  },
];

const MATERIAL_SPEC_GUIDE = [
  {
    package: "Cement & Supplementary Binders",
    standard: "OPC 43/53 or PPC (IS 269 / IS 1489) fresh batch storage",
    qaNote: "Low-heat blended mixes suppress shrinkage cracks across slabs by a residential construction company and mixed-use builders India.",
  },
  {
    package: "TMT Reinforcement Bars",
    standard: "Fe500D / Fe550D ductile bars (IS 1786) w/ MTC",
    qaNote: "Elevated bar racks and bend/rebend checks protect every apartment construction contractor and stilt plus 4 and multistoried RCC residential contractors frame.",
  },
  {
    package: "AAC Blocks & Seismic Mortar",
    standard: "IS 2185 Grade-1 lightweight blocks + polymer adhesive",
    qaNote: "Lower dead loads trim column tonnage for residential high street and mixed-use tower builders India and mixed-use builders India.",
  },
  {
    package: "CPVC, UPVC & DI Pipework",
    standard: "Lead-free SDR11 hot/cold + municipal DI trunks",
    qaNote: "Pressure-tested manifolds safeguard potable flow built by a residential construction company and apartment construction contractor.",
  },
  {
    package: "Windows, Hardware & Acoustic Glass",
    standard: "Multi-chamber uPVC / thermally broken aluminium + DGU",
    qaNote: "Seals dust and street noise cleanly for residential high street and mixed-use tower builders India and stilt plus 4 and multistoried RCC residential contractors.",
  },
  {
    package: "Modular Switchgear & FRLS Wiring",
    standard: "Copper FRLS conduits, RCCB protection & labeled DBs",
    qaNote: "Zero-overload circuits shield families inside homes by a residential construction company, mixed-use builders India, and apartment construction contractor.",
  },
];

const RESIDENTIAL_FAQS = [
  {
    q: "How does a residential construction company isolate ground retail from upper apartments?",
    a: "A residential construction company separates zones via acoustic buffer slabs, independent elevators, rear service lanes, and roof-vented exhausts. Mixed-use builders India and an apartment construction contractor resolve noise and cooking smells in structural blueprints so homes stay peaceful.",
  },
  {
    q: "What distinguishes mixed-use builders India from standalone house contractors?",
    a: "Mixed-use builders India combine NBC 2016 commercial fire safety, heavy retail podium loads, separated parking, and RERA compliance in one structure. Residential high street and mixed-use tower builders India also integrate STP recycling and dual plumbing cleanly.",
  },
  {
    q: "Should landowners build stilt plus 4 floors or a multistoried RCC tower?",
    a: "Plot size, FAR bylaws, soil capacity, and road width decide. Stilt plus 4 and multistoried RCC residential contractors and a residential construction company compare nimble builder-floor turnarounds against higher-density shear-wall towers safely.",
  },
  {
    q: "Why is a 72-hour ponding test mandatory before laying bathroom tiles?",
    a: "Visual checks miss pinholes inside waterproofing coats. A residential construction company and apartment construction contractor flood sunken baths, balconies, and roofs for 72 hours, while mixed-use builders India sign dry-soffit logs before tiling starts.",
  },
  {
    q: "How do stilt plus 4 buildings resist earthquakes on open parking floors?",
    a: "Open stilts create soft-story sway unless braced. Stilt plus 4 and multistoried RCC residential contractors and residential high street and mixed-use tower builders India apply IS 13920 ductile detailing, thicker columns, confined stirrups, and lift-core shear walls.",
  },
  {
    q: "Which utility features reduce monthly RWA maintenance bills?",
    a: "An apartment construction contractor specifies dual-plumbing STP recycling, rainwater recharge pits, solar readiness, and LED motion sensors. Mixed-use builders India and a residential construction company lower pump loads and summer tanker dependency permanently.",
  },
  {
    q: "How does Aamira maintain RERA-aligned milestone transparency?",
    a: "Our residential construction company links billing strictly to physical gates: excavation, raft, transfer floor, RCC shell, ponding logs, glazing, MEP, and snag closure. Residential high street and mixed-use tower builders India share dated photo logs and cube reports.",
  },
  {
    q: "Do you deliver turnkey residential and mixed-use towers Pan-India?",
    a: "Yes. From Gurugram HQ, our apartment construction contractor and stilt plus 4 and multistoried RCC residential contractors mobilize across Delhi NCR, Haryana, UP, Bihar, Rajasthan, Gujarat, and Pan-India corridors with permanent site engineers.",
  },
  {
    q: "How are podium landscape decks waterproofed above retail shops?",
    a: "Decks over shops receive crystalline concrete, SBS/PU membranes, root barriers, dimple boards, and geotextile filters. Stilt plus 4 and multistoried RCC residential contractors and mixed-use builders India flood-test the completed deck for 72 hours.",
  },
  {
    q: "How are hollow tiles and plaster waves caught before handover?",
    a: "Every apartment construction contractor runs room-by-room finish sheets: straight-edge plaster checks, mallet tile sweeps, hose-tested sliders, and pressure-tested pipes. A residential construction company fixes snags completely before inviting families.",
  },
  {
    q: "Why does DI pipeline experience help residential developments?",
    a: "Buried mains carry heavy fire-tender traffic overhead. Our completed 100mm DI Water Pipeline JJM (Faridabad) proves how mixed-use builders India and residential high street and mixed-use tower builders India deliver thrust-blocked, leak-tested potable networks.",
  },
  {
    q: "Which contract models work best for landowners and promoters?",
    a: "We deliver Turnkey Design & Build EPC, item-rate BOQ, PMC, and joint-venture frameworks. Consult our residential high street and mixed-use tower builders India desk, apartment construction contractor leads, and stilt plus 4 and multistoried RCC residential contractors for feasibility based on Mr. Manish Kumar Rai's 14+ years of civil experience.",
  },
];

export default function ResidentialHighStreetsPage() {
  const breadcrumbs = breadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Our Services", path: "/our-services" },
    { name: "Residential High Streets & Mixed-Use", path: PAGE_PATH },
  ]);

  const serviceSchema = serviceJsonLd({
    name: "Residential High Streets, Mixed-Use Towers, Stilt+4 & RCC Apartments",
    description:
      "Trusted residential construction company and mixed-use builders India delivering high-street retail podiums, stilt+4 builder floors, and multistoried RCC apartment towers.",
    path: PAGE_PATH,
    image: PAGE_IMAGE,
    category: "Residential & Mixed-Use Construction",
    keywords: [
      "residential construction company",
      "mixed-use builders India",
      "apartment construction contractor",
      "residential high street and mixed-use tower builders India",
      "stilt plus 4 and multistoried RCC residential contractors",
    ],
  });

  const faqSchema = faqJsonLd(
    RESIDENTIAL_FAQS.map((item) => ({ question: item.q, answer: item.a }))
  );

  return (
    <main className="min-h-screen bg-[#f8f7f3] text-[#0f172a]">
      <JsonLd data={[breadcrumbs, serviceSchema, faqSchema]} />

      {/* 1. DARK ARCHITECTURAL BLUEPRINT HERO WITH SPLIT ELEVATION CARD */}
      <section className="relative overflow-hidden bg-blueprint-dark pb-16 pt-24 text-white sm:pb-24 sm:pt-32">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-28 top-24 h-80 w-80 rounded-full bg-[#163870]/45 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 bottom-8 h-96 w-96 rounded-full bg-[#d4af37]/10 blur-3xl"
        />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex flex-wrap items-center gap-2 text-xs font-medium text-slate-300"
          >
            <Link href="/" className="hover:text-[#e6c86b]">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-[#d4af37]" />
            <Link href="/our-services" className="hover:text-[#e6c86b]">
              Our Services
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-[#d4af37]" />
            <span className="font-semibold text-[#e6c86b]">
              Residential High Streets &amp; Mixed-Use
            </span>
          </nav>

          <div className="grid items-start gap-10 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-6">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#d4af37]/45 bg-[#d4af37]/10 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#e6c86b]">
                <Sparkles className="h-3.5 w-3.5" />
                Mixed-Use Vertical Zoning Blueprint
              </span>

              <h1 className="font-display text-3xl font-bold leading-[1.12] tracking-tight text-white sm:text-5xl">
                Residential High Streets &amp;{" "}
                <span className="text-[#e6c86b]">Mixed-Use Towers</span> Built
                for Quiet Living Above Vibrant Retail
              </h1>

              <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
                As a quality-driven{" "}
                
                  residential construction company
                
                , Aamira Infraventure Private Limited engineers vertically zoned
                communities where bustling streetfront conveniences sit peacefully
                below serene family homes. Our role as experienced{" "}
                mixed-use builders India{" "}
                and a hands-on{" "}
                
                  apartment construction contractor
                {" "}
                protects acoustic privacy, structural resilience, and long-term
                waterproofing across every floor.
              </p>

              <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
                From compact urban builder plots to integrated township blocks, we
                operate as both{" "}
                
                  residential high street and mixed-use tower builders India
                {" "}
                and dependable{" "}
                
                  stilt plus 4 and multistoried RCC residential contractors
                
                —backed by our 50+ member permanent workforce and 14+ years of
                leadership under Mr. Manish Kumar Rai.
              </p>

              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href="#residential-desk"
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-full btn-gold px-6 text-xs font-bold uppercase tracking-wider shadow-lg shadow-[#d4af37]/25 sm:h-12 sm:text-sm"
                >
                  Request Project Feasibility
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href={COMPANY.phoneHref}
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-white/25 bg-white/5 px-6 text-xs font-bold text-white hover:border-[#d4af37] hover:text-[#e6c86b] sm:h-12 sm:text-sm"
                >
                  <Phone className="h-4 w-4 text-[#d4af37]" />
                  {COMPANY.phoneDisplay}
                </a>
              </div>

              <div className="grid grid-cols-3 gap-3 pt-4">
                <div className="rounded-xl border border-white/10 bg-[#0b2249]/70 p-3">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-[#e6c86b]">
                    Legacy
                  </div>
                  <div className="mt-1 text-sm font-bold text-white">
                    Est. 2018
                  </div>
                  <div className="text-[11px] text-slate-400">MR Infratech</div>
                </div>
                <div className="rounded-xl border border-white/10 bg-[#0b2249]/70 p-3">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-[#e6c86b]">
                    Ponding QA
                  </div>
                  <div className="mt-1 text-sm font-bold text-white">
                    72 Hours
                  </div>
                  <div className="text-[11px] text-slate-400">Zero Seepage</div>
                </div>
                <div className="rounded-xl border border-white/10 bg-[#0b2249]/70 p-3">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-[#e6c86b]">
                    Utility Proof
                  </div>
                  <div className="mt-1 text-sm font-bold text-white">
                    100mm DI
                  </div>
                  <div className="text-[11px] text-slate-400">Faridabad JJM</div>
                </div>
              </div>
            </div>

            {/* Split Vertical Elevation Card */}
            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-3xl border border-[#d4af37]/35 bg-[#0b2249]/75 shadow-2xl backdrop-blur-md">
                <div className="relative h-52 sm:h-60">
                  <ArchitecturalFrame
                    src={PAGE_IMAGE}
                    alt="Residential high street mixed-use building showing retail podium, buffer deck, and multistoried apartment towers"
                    priority
                    className="h-full w-full"
                    sizes="(max-width: 1024px) 100vw, 48vw"
                  />
                  <div className="card-scrim absolute inset-0" />
                  <div className="absolute inset-x-0 bottom-0 p-5">
                    <div className="text-[10px] font-bold uppercase tracking-widest text-[#e6c86b]">
                      Sectional Elevation Stack • Retail → Buffer → Living → Roof
                    </div>
                    <div className="mt-1 font-display text-lg font-bold text-white">
                      Vertical Zoning Engineering Architecture
                    </div>
                  </div>
                </div>

                <div className="divide-y divide-white/10 p-4 sm:p-5">
                  {ELEVATION_ZONES.map((z, idx) => (
                    <div
                      key={z.level}
                      className="flex items-start gap-4 py-3.5 first:pt-1 last:pb-1"
                    >
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#d4af37]/40 bg-[#061124] font-display text-xs font-bold text-[#e6c86b]">
                        0{4 - idx}
                      </div>
                      <div>
                        <div className="text-[10px] font-bold uppercase tracking-widest text-[#e6c86b]">
                          {z.level}
                        </div>
                        <div className="font-display text-sm font-bold text-white sm:text-base">
                          {z.zone}
                        </div>
                        <div className="mt-0.5 text-xs font-medium text-amber-200/90">
                          {z.spec}
                        </div>
                        <p className="mt-1 text-xs leading-relaxed text-slate-300">
                          {z.copy}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <GoldSwooshDivider dark />

      {/* 2. VERTICAL ZONING OVERVIEW */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <GsapReveal className="max-w-4xl space-y-4">
          <span className="inline-block rounded-full border border-[#d4af37]/50 bg-white px-3 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#9a6e04]">
            01 • Urban Mixed-Use Planning Philosophy
          </span>
          <h2 className="font-display text-2xl font-bold text-[#0b2249] sm:text-4xl">
            How Vertical Zoning Turns Active Retail Streets Into Calm Homes
          </h2>
          <p className="text-sm leading-relaxed text-slate-700 sm:text-base">
            Modern Indian neighborhoods increasingly favor walkable live-work-shop
            corridors where grocery markets, pharmacies, banking branches, and
            cafés operate cleanly downstairs beneath residential apartments.
            Executing that promise gracefully requires far more than stacking
            flats on top of storefronts: a capable residential construction
            company must engineer independent vertical arteries for people,
            deliveries, stormwater, kitchen exhaust, and structural loads. When
            unseasoned crews skip buffer transfer floors or share single plumbing
            stacks between cafés and bedrooms, homeowner complaints erupt the very
            first week after possession. That is why institutional promoters rely
            on seasoned mixed-use builders India from concept feasibility through
            commissioning.
          </p>
          <p className="text-sm leading-relaxed text-slate-700 sm:text-base">
            At Aamira Infraventure Private Limited (evolved from MR Infratech
            Projects, est. 2018; CIN {COMPANY.cin}), our permanent engineers treat
            vertical zoning as a coordinated civil, acoustic, and MEP discipline.
            Operating from our Gurugram corporate office at SF-328, Tower A, Ansal&apos;s Corporate Plaza, Palam Vihar, Gurugram – 122017, our apartment construction contractor division integrates
            seismic Zone-IV frame design, verified waterproofing ponding
            registers, and RERA-aligned milestone tracking. Both residential high
            street and mixed-use tower builders India engagements and boutique
            stilt plus 4 and multistoried RCC residential contractors commissions
            receive weekly senior oversight led by Founder &amp; Director{" "}
            {COMPANY.leadership.name}.
          </p>
          <p className="text-sm leading-relaxed text-slate-700 sm:text-base">
            Every plot presents unique width constraints, solar orientations, and
            neighboring boundary sensitivities. A careful residential construction
            company studies street traffic peaks, fire-tender turning radii, and
            municipal sewer invert levels before finalizing plinth elevation.
            Those pragmatic upfront checks help mixed-use builders India avoid
            mid-project redesigns, protect basement headroom, and keep possession
            promises credible across Delhi NCR, Uttar Pradesh, Bihar, Haryana, and
            Pan-India urban corridors.
          </p>
        </GsapReveal>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {ZONING_PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <article
                key={pillar.title}
                className="rounded-2xl border border-[#e2dfd7] bg-white p-6 shadow-sm sm:p-7"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#0b2249] text-[#e6c86b]">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-display text-lg font-bold text-[#0b2249] sm:text-xl">
                  {pillar.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-700">
                  {pillar.body}
                </p>
              </article>
            );
          })}
        </div>

        <div className="mt-8 rounded-2xl border border-[#d4af37]/40 bg-[#fffdf7] p-6 sm:p-7">
          <p className="text-sm leading-relaxed text-slate-700">
            Beyond concrete frames, an attentive apartment construction contractor
            protects neighbor relations during construction through perimeter dust
            mesh, disciplined batching schedules, and debris-chute housekeeping.
            Residential high street and mixed-use tower builders India working in
            established colonies earn community goodwill by maintaining clean road
            edges and safe pedestrian detours. That same site discipline defines
            how our stilt plus 4 and multistoried RCC residential contractors
            deliver zero-incident projects across tight urban streets.
          </p>
        </div>
      </section>

      {/* 3. PODIUM-RETAIL VS APARTMENT ACOUSTIC & ODOR ISOLATION MATRIX */}
      <section className="border-y border-[#e2dfd7] bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <GsapReveal className="max-w-4xl space-y-3">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#d4af37]/50 bg-[#f8f7f3] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#9a6e04]">
              <VolumeX className="h-3.5 w-3.5" />
              02 • Acoustic &amp; Odor Isolation Matrix
            </span>
            <h2 className="font-display text-2xl font-bold text-[#0b2249] sm:text-4xl">
              Podium-Retail vs. Apartment Isolation Engineering
            </h2>
            <p className="text-sm leading-relaxed text-slate-700 sm:text-base">
              Residents happily shop downstairs when cafés, clinics, and salons
              stay invisible inside their own living rooms. Achieving that quiet
              coexistence demands deliberate structural barriers, double-skin
              exhaust risers, and airtight acoustic seals installed before
              interior finishes hide them. A specialist residential construction
              company maps every noise and smell transfer path on schematic
              sections, while seasoned mixed-use builders India verify execution
              seam by seam prior to slab closure.
            </p>
            <p className="text-sm leading-relaxed text-slate-700 sm:text-base">
              Use the technical matrix below as a blueprint checklist when
              evaluating any apartment construction contractor on urban mixed-use
              developments. Residential high street and mixed-use tower builders
              India that invest in isolation layers early prevent costly acoustic
              retrofits and preserve long-term apartment resale premiums—an
              essential hallmark of disciplined stilt plus 4 and multistoried RCC
              residential contractors.
            </p>
          </GsapReveal>

          <div className="mt-8 overflow-x-auto rounded-2xl border border-[#e2dfd7] shadow-sm">
            <table className="min-w-[820px] w-full border-collapse text-left text-sm">
              <thead className="bg-[#0b2249] text-white">
                <tr>
                  <th className="px-5 py-4 font-display text-xs uppercase tracking-wider text-[#e6c86b]">
                    Building Interface Zone
                  </th>
                  <th className="px-5 py-4 font-display text-xs uppercase tracking-wider text-[#e6c86b]">
                    Acoustic Isolation Spec
                  </th>
                  <th className="px-5 py-4 font-display text-xs uppercase tracking-wider text-[#e6c86b]">
                    Odor &amp; Air Separation Control
                  </th>
                  <th className="px-5 py-4 font-display text-xs uppercase tracking-wider text-[#e6c86b]">
                    On-Site QA Intent
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e2dfd7] bg-white">
                {ACOUSTIC_ODOR_MATRIX.map((row, idx) => (
                  <tr
                    key={row.interface}
                    className={idx % 2 === 1 ? "bg-[#f8f7f3]/75" : "bg-white"}
                  >
                    <td className="px-5 py-4 font-semibold text-[#0b2249] align-top">
                      {row.interface}
                    </td>
                    <td className="px-5 py-4 font-medium text-[#9a6e04] align-top">
                      {row.acousticSpec}
                    </td>
                    <td className="px-5 py-4 text-slate-700 leading-relaxed align-top">
                      {row.odorControl}
                    </td>
                    <td className="px-5 py-4 text-slate-600 leading-relaxed align-top">
                      {row.executionNote}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            <div className="rounded-2xl border border-[#e2dfd7] bg-[#f8f7f3] p-6">
              <h3 className="font-display text-base font-bold text-[#0b2249]">
                Separate Access Lobbies &amp; Card Security
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-700 sm:text-sm">
                A thoughtful residential construction company never directs
                families through noisy retail aisles to reach home lifts.
                Independent card-controlled resident foyers elevate privacy and
                safety immediately.
              </p>
            </div>
            <div className="rounded-2xl border border-[#e2dfd7] bg-[#f8f7f3] p-6">
              <h3 className="font-display text-base font-bold text-[#0b2249]">
                Acoustic Shaft Lining &amp; Clamps
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-700 sm:text-sm">
                Experienced mixed-use builders India mount vertical SWR and chilled
                water pipes on rubber-lined brackets so fluid rush never vibrates
                structurally into adjacent bedroom masonry.
              </p>
            </div>
            <div className="rounded-2xl border border-[#e2dfd7] bg-[#f8f7f3] p-6">
              <h3 className="font-display text-base font-bold text-[#0b2249]">
                Thermal Break Between Retail Glass &amp; Homes
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-700 sm:text-sm">
                An attentive apartment construction contractor projects a clean
                structural canopy above ground signage, shielding upper apartment
                windows from direct neon glare and radiant retail lighting.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. STILT+4 BUILDER FLOOR VS MULTISTORIED RCC TOWER COMPARISON */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <GsapReveal className="max-w-4xl space-y-3">
          <span className="inline-block rounded-full border border-[#d4af37]/50 bg-white px-3 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#9a6e04]">
            03 • Typology &amp; Structural Engineering Comparison
          </span>
          <h2 className="font-display text-2xl font-bold text-[#0b2249] sm:text-4xl">
            Stilt+4 Builder Floors vs. Multistoried RCC Residential Towers
          </h2>
          <p className="text-sm leading-relaxed text-slate-700 sm:text-base">
            Across Gurugram, Delhi NCR, Lucknow, and tier-two capitals, landowners
            frequently compare nimble stilt-plus-four boutique blocks against
            taller multistoried RCC apartments with shared podium amenities. Each
            typology carries radically different foundation loads, lateral
            earthquake behaviors, formwork systems, and statutory approvals. A
            seasoned residential construction company guides that decision with
            hard structural facts rather than guesswork, helping investors match
            plot proportions with durable market appeal.
          </p>
          <p className="text-sm leading-relaxed text-slate-700 sm:text-base">
            Whether commissioning agile mixed-use builders India for a single
            high-value urban corner or retaining an apartment construction
            contractor for repetitive tower floors, aligning reinforcement
            ductility and MEP infrastructure early protects capital. Review how
            residential high street and mixed-use tower builders India and stilt
            plus 4 and multistoried RCC residential contractors engineer both
            formats side by side below.
          </p>
        </GsapReveal>

        <div className="mt-8 overflow-x-auto rounded-2xl border border-[#e2dfd7] bg-white shadow-sm">
          <table className="min-w-[820px] w-full border-collapse text-left text-sm">
            <thead className="bg-[#061124] text-white">
              <tr>
                <th className="px-5 py-4 font-display text-xs uppercase tracking-wider text-[#e6c86b]">
                  Engineering Dimension
                </th>
                <th className="px-5 py-4 font-display text-xs uppercase tracking-wider text-[#e6c86b]">
                  Stilt + 4 Builder Floors
                </th>
                <th className="px-5 py-4 font-display text-xs uppercase tracking-wider text-[#e6c86b]">
                  Multistoried RCC Tower
                </th>
                <th className="px-5 py-4 font-display text-xs uppercase tracking-wider text-[#e6c86b]">
                  Structural Design Insight
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#e2dfd7]">
              {STILT_VS_TOWER_ROWS.map((row, idx) => (
                <tr
                  key={row.dimension}
                  className={idx % 2 === 1 ? "bg-[#f8f7f3]/75" : "bg-white"}
                >
                  <td className="px-5 py-4 font-semibold text-[#0b2249] align-top">
                    {row.dimension}
                  </td>
                  <td className="px-5 py-4 text-slate-700 align-top">
                    {row.stiltPlus4}
                  </td>
                  <td className="px-5 py-4 font-medium text-[#0b2249] align-top">
                    {row.multiTower}
                  </td>
                  <td className="px-5 py-4 text-slate-600 leading-relaxed align-top">
                    {row.insight}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-[#e2dfd7] bg-white p-6 shadow-sm sm:p-7">
            <Home className="h-5 w-5 text-[#9a6e04]" />
            <h3 className="mt-3 font-display text-lg font-bold text-[#0b2249]">
              Key Check for Stilt + 4 Urban Plots
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-700">
              Narrow urban plots sit tightly beside older brick structures that
              lack deep foundations. Before excavating basements or deep stilt
              tie beams, a responsible residential construction company performs
              crack documentation, protective underpinning, and controlled
              excavation lifts. That vigilance enables mixed-use builders India
              and stilt plus 4 and multistoried RCC residential contractors to
              avoid neighbor disputes, subsidence litigation, and stop-work
              notices.
            </p>
          </div>
          <div className="rounded-2xl border border-[#e2dfd7] bg-white p-6 shadow-sm sm:p-7">
            <Building2 className="h-5 w-5 text-[#9a6e04]" />
            <h3 className="mt-3 font-display text-lg font-bold text-[#0b2249]">
              Key Check for Multistoried RCC Towers
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-700">
              In multi-floor towers rising above dense retail podiums, slab cycle
              precision and vertical plumbness dictate window installation speed.
              An experienced apartment construction contractor deploys laser
              plumb verification on every core lift pour while auditing lap-splice
              stagger zones under IS 13920. Dedicated residential high street and
              mixed-use tower builders India maintain identical steel-fixing QA
              whether casting the podium deck or the top penthouse parapet.
            </p>
          </div>
        </div>
      </section>

      {/* 5. 72-HOUR WATERPROOFING PONDING REGISTER */}
      <section className="relative overflow-hidden bg-blueprint-dark py-16 text-white sm:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 top-12 h-80 w-80 rounded-full bg-[#d4af37]/10 blur-3xl"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <GsapReveal className="max-w-4xl space-y-3">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#d4af37]/45 bg-[#d4af37]/10 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#e6c86b]">
              <Droplets className="h-3.5 w-3.5" />
              04 • Zero-Seepage Quality Protocol
            </span>
            <h2 className="font-display text-2xl font-bold text-white sm:text-4xl">
              72-Hour Sunken Bathroom, Balcony &amp; Terrace Ponding Register
            </h2>
            <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
              Ask any Indian housing RWA about its biggest recurring repair
              bill, and damp ceilings from poorly waterproofed baths, balconies,
              or roofs top the list almost every time. Rather than relying on
              verbal contractor assurances, our residential construction company
              enforces a mandatory, signed 72-hour standing-water ponding register
              across every wet zone. That non-negotiable discipline protects
              apartments underneath—and keeps podium retail ceilings completely
              dry—for clients partnering with mixed-use builders India and an
              accountable apartment construction contractor.
            </p>
            <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
              No tile mason or screed crew may enter a wet zone until both the
              structural soffit below and the measured gauge line pass clean.
              Below is the exact register template followed by residential high
              street and mixed-use tower builders India and our stilt plus 4 and
              multistoried RCC residential contractors on live projects.
            </p>
          </GsapReveal>

          <div className="mt-8 overflow-x-auto rounded-2xl border border-white/15 bg-[#0b2249]/60 shadow-2xl backdrop-blur-sm">
            <table className="min-w-[820px] w-full border-collapse text-left text-sm">
              <thead className="bg-[#061124] text-white">
                <tr>
                  <th className="px-5 py-4 font-display text-xs uppercase tracking-wider text-[#e6c86b]">
                    Wet Zone Location
                  </th>
                  <th className="px-5 py-4 font-display text-xs uppercase tracking-wider text-[#e6c86b]">
                    Approved Membrane System
                  </th>
                  <th className="px-5 py-4 font-display text-xs uppercase tracking-wider text-[#e6c86b]">
                    Test Window
                  </th>
                  <th className="px-5 py-4 font-display text-xs uppercase tracking-wider text-[#e6c86b]">
                    Pass Criteria &amp; Hold Point
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {WATERPROOFING_REGISTER.map((row) => (
                  <tr key={row.zone} className="hover:bg-white/5">
                    <td className="px-5 py-4 font-semibold text-white align-top">
                      <div>{row.zone}</div>
                      <div className="mt-1 text-xs font-normal text-slate-300">
                        {row.note}
                      </div>
                    </td>
                    <td className="px-5 py-4 text-slate-200 leading-relaxed align-top">
                      {row.treatment}
                    </td>
                    <td className="px-5 py-4 font-bold text-[#e6c86b] align-top">
                      {row.duration}
                    </td>
                    <td className="px-5 py-4 text-slate-200 leading-relaxed align-top">
                      {row.passCriteria}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-8 rounded-2xl border border-[#d4af37]/30 bg-[#061124]/80 p-6 sm:p-7">
            <h3 className="font-display text-lg font-bold text-[#e6c86b]">
              Why Coving &amp; Pipe-Collar Detailing Matter Most
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">
              Water rarely leaks through the flat middle of a properly vibrated
              RCC slab; it hunts sharp 90-degree wall-floor corners and unsealed
              drain sleeves. A disciplined residential construction company packs
              non-shrink polymer mortar fillets (vatas) around every perimeter,
              sleeves UPVC pipes cleanly with puddle flanges, and embeds fiber
              reinforcement mesh across junctions before brushing elastomeric
              coats. This craftsmanship explains why mixed-use builders India
              avoid efflorescence stains, peeling cornice paint, and angry
              warranty calls years after handover.
            </p>
          </div>
        </div>
      </section>

      {/* 6. UTILITY INDEPENDENCE GUIDE */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <GsapReveal className="max-w-4xl space-y-3">
          <span className="inline-block rounded-full border border-[#d4af37]/50 bg-white px-3 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#9a6e04]">
            05 • Water, STP &amp; Power Autonomy
          </span>
          <h2 className="font-display text-2xl font-bold text-[#0b2249] sm:text-4xl">
            Utility Independence: STP Recycling, Rainwater &amp; DI Water Lines
          </h2>
          <p className="text-sm leading-relaxed text-slate-700 sm:text-base">
            Families evaluate modern apartments on dependable water, quiet backup
            power, and sustainable waste processing—not marble lobbies alone.
            During dry Indian summers or monsoon surges, poorly designed utility
            shafts leave communities hauling expensive water tankers or nursing
            sewage backups. A thoughtful apartment construction contractor builds
            self-reliant water and drainage loops from the underground sump up.
            Here is how residential high street and mixed-use tower builders India
            and stilt plus 4 and multistoried RCC residential contractors engineer
            resilient utility independence.
          </p>
        </GsapReveal>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {UTILITY_MODULES.map((mod) => (
            <div
              key={mod.title}
              className="rounded-2xl border border-[#e2dfd7] bg-white p-6 shadow-sm sm:p-7"
            >
              <span className="inline-block rounded-full bg-[#0b2249]/8 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#9a6e04]">
                {mod.tag}
              </span>
              <h3 className="mt-3 font-display text-lg font-bold text-[#0b2249] sm:text-xl">
                {mod.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-700">
                {mod.copy}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-8 rounded-2xl border border-[#d4af37]/40 bg-[#fffdf7] p-6 sm:p-8">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
            <div className="space-y-2 lg:col-span-8">
              <div className="text-[11px] font-bold uppercase tracking-widest text-[#9a6e04]">
                Verified Utility Infrastructure Proof
              </div>
              <h3 className="font-display text-xl font-bold text-[#0b2249]">
                100mm DI Water Pipeline (JJM) • Faridabad, Haryana
              </h3>
              <p className="text-sm leading-relaxed text-slate-700">
                Completed for Sarvo Technologies under the Jal Jeevan Mission
                framework, our Faridabad 100mm Ductile Iron pipeline proves
                Aamira Infraventure executes municipal-grade trenching, socket
                jointing, concrete thrust blocks, and hydrostatic testing. That
                same buried-utility expertise strengthens every residential
                construction company township, mixed-use builders India campus,
                and apartment construction contractor courtyard network we build.
              </p>
            </div>
            <div className="rounded-2xl border border-[#e2dfd7] bg-white p-4 text-xs text-slate-700 lg:col-span-4">
              <div className="font-bold text-[#0b2249]">Core Specs Verified</div>
              <ul className="mt-2 space-y-1.5">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#9a6e04]" />
                  <span>100mm Ductile Iron (DI) Main Line</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#9a6e04]" />
                  <span>Hydrostatic Pressure &amp; Leak Tested</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#9a6e04]" />
                  <span>Client: Sarvo Technologies (Completed)</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 7. RERA-ALIGNED MILESTONE CONSTRUCTION SCHEDULE */}
      <section className="border-y border-[#e2dfd7] bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <GsapReveal className="max-w-4xl space-y-3">
            <span className="inline-block rounded-full border border-[#d4af37]/50 bg-[#f8f7f3] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#9a6e04]">
              06 • Transparent Governance &amp; Schedule
            </span>
            <h2 className="font-display text-2xl font-bold text-[#0b2249] sm:text-4xl">
              RERA-Aligned Milestone Construction Schedule
            </h2>
            <p className="text-sm leading-relaxed text-slate-700 sm:text-base">
              Unpredictable billing and slipping possession dates erode trust
              between developers, lenders, and homebuyers. Our residential
              construction company structures every build around eight verifiable
              milestone gates tied to physical completion and third-party QA
              sign-offs. Following this disciplined rhythm allows mixed-use
              builders India and an accountable apartment construction contractor
              to keep project cash flow aligned strictly with certified progress on
              site.
            </p>
            <p className="text-sm leading-relaxed text-slate-700 sm:text-base">
              Below, residential high street and mixed-use tower builders India
              and stilt plus 4 and multistoried RCC residential contractors can
              review the exact deliverables and engineering hold points governing
              every release from soil audit through final key handover.
            </p>
          </GsapReveal>

          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {RERA_MILESTONES.map((ms) => (
              <div
                key={ms.stage}
                className="flex flex-col rounded-2xl border border-[#e2dfd7] bg-[#f8f7f3] p-5 shadow-sm"
              >
                <span className="inline-block w-fit rounded-full bg-[#0b2249] px-3 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#e6c86b]">
                  {ms.stage}
                </span>
                <h3 className="mt-3 font-display text-base font-bold leading-snug text-[#0b2249]">
                  {ms.name}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-700">
                  {ms.deliverable}
                </p>
                <div className="mt-auto pt-4 text-[11px] leading-relaxed text-[#9a6e04] font-medium border-t border-[#e2dfd7]">
                  QA Gate: {ms.qaGate}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. FINISH QUALITY INSPECTION SHEET */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <GsapReveal className="max-w-4xl space-y-3">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#d4af37]/50 bg-white px-3 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#9a6e04]">
            <ClipboardCheck className="h-3.5 w-3.5" />
            07 • Room-by-Room Handover Standards
          </span>
          <h2 className="font-display text-2xl font-bold text-[#0b2249] sm:text-4xl">
            Residential Finish Quality Inspection Sheet
          </h2>
          <p className="text-sm leading-relaxed text-slate-700 sm:text-base">
            Structural integrity keeps a building standing safely, yet families
            judge craftsmanship up close through plaster flatness, tile joints,
            window glide, and drip-free plumbing. A meticulous residential
            construction company eliminates rushed handover punch-lists by
            auditing every room systematically before deep cleaning. Below is the
            inspection tolerance sheet enforced by our mixed-use builders India
            and apartment construction contractor finishing teams prior to client
            walkthroughs.
          </p>
        </GsapReveal>

        <div className="mt-8 overflow-x-auto rounded-2xl border border-[#e2dfd7] bg-white shadow-sm">
          <table className="min-w-[780px] w-full border-collapse text-left text-sm">
            <thead className="bg-[#0b2249] text-white">
              <tr>
                <th className="px-5 py-4 font-display text-xs uppercase tracking-wider text-[#e6c86b]">
                  Finishing Trade
                </th>
                <th className="px-5 py-4 font-display text-xs uppercase tracking-wider text-[#e6c86b]">
                  Acceptance Tolerance
                </th>
                <th className="px-5 py-4 font-display text-xs uppercase tracking-wider text-[#e6c86b]">
                  Field Inspection Check
                </th>
                <th className="px-5 py-4 font-display text-xs uppercase tracking-wider text-[#e6c86b]">
                  Sign-Off Responsibility
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#e2dfd7]">
              {FINISH_INSPECTION_SHEET.map((row, idx) => (
                <tr
                  key={row.trade}
                  className={idx % 2 === 1 ? "bg-[#f8f7f3]/75" : "bg-white"}
                >
                  <td className="px-5 py-4 font-semibold text-[#0b2249] align-top">
                    {row.trade}
                  </td>
                  <td className="px-5 py-4 font-medium text-[#9a6e04] align-top">
                    {row.tolerance}
                  </td>
                  <td className="px-5 py-4 text-slate-700 leading-relaxed align-top">
                    {row.check}
                  </td>
                  <td className="px-5 py-4 text-slate-600 leading-relaxed align-top">
                    {row.owner}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Real Portfolio Proof Strip */}
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {REAL_PORTFOLIO_PROOF.map((item) => (
            <article
              key={item.title}
              className="rounded-2xl border border-[#0b2249]/15 bg-white p-6 shadow-sm sm:p-7"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#9a6e04]">
                  <MapPin className="h-3.5 w-3.5" />
                  {item.location}
                </span>
                <span className="rounded-full border border-[#d4af37]/40 bg-[#fffaf0] px-3 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#9a6e04]">
                  {item.status}
                </span>
              </div>
              <h3 className="mt-3 font-display text-xl font-bold text-[#0b2249]">
                {item.title}
              </h3>
              <div className="mt-1 text-xs font-medium text-slate-500">
                Client / Partner: {item.client}
              </div>
              <p className="mt-3 text-sm leading-relaxed text-slate-700">
                {item.detail}
              </p>
            </article>
          ))}
        </div>

        <div className="mt-8 rounded-2xl border border-[#d4af37]/35 bg-[#061124] p-6 text-white sm:p-8">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
            <div className="space-y-2 lg:col-span-8">
              <div className="text-[11px] font-bold uppercase tracking-widest text-[#e6c86b]">
                Permanent Site Strength • Pan-India Execution
              </div>
              <h3 className="font-display text-xl font-bold text-white sm:text-2xl">
                50+ Engineers, Supervisors &amp; Skilled Workforce
              </h3>
              <p className="text-sm leading-relaxed text-slate-300">
                Behind our work as residential high street and mixed-use tower
                builders India and dependable stilt plus 4 and multistoried RCC
                residential contractors stands a disciplined permanent workforce
                trained in EHS safety, bar-bending accuracy, and curing logs.
                From Gurugram headquarters, we execute turnkey assets transparently
                across Delhi NCR, Haryana, Uttar Pradesh, Bihar, Rajasthan,
                Gujarat, and emerging urban belts.
              </p>
            </div>
            <div className="flex flex-col gap-2.5 lg:col-span-4">
              <Link
                href="/projects"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-full btn-gold px-5 text-xs font-bold uppercase tracking-wider"
              >
                Explore Verified Projects
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/partnership"
                className="inline-flex h-10 items-center justify-center gap-2 rounded-full border border-white/25 px-5 text-xs font-semibold text-white hover:border-[#d4af37] hover:text-[#e6c86b]"
              >
                Landowner Joint Ventures
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 9. <details> TECHNICAL FAQ ACCORDION */}
      <section className="border-t border-[#e2dfd7] bg-[#f8f7f3] py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <GsapReveal className="max-w-4xl space-y-3">
            <span className="inline-block rounded-full border border-[#d4af37]/50 bg-white px-3 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#9a6e04]">
              Fire Safety, Seismic Zone-IV &amp; Livability Matrix
            </span>
            <h2 className="font-display text-2xl font-bold text-[#0b2249] sm:text-4xl">
              NBC 2016 Fire Separation, Seismic QA &amp; Resident Comfort
            </h2>
            <p className="text-sm leading-relaxed text-slate-700 sm:text-base">
              True safety in dense mixed-use housing comes from engineered redundancy rather than surface styling. As a trusted residential construction company, experienced mixed-use builders India, and accountable apartment construction contractor, we integrate fire-stopped shafts, ductile seismic detailing, and daylight-first comfort across every project delivered by residential high street and mixed-use tower builders India and stilt plus 4 and multistoried RCC residential contractors.
            </p>
          </GsapReveal>

          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {RESIDENTIAL_FIRE_MATRIX.map((row) => (
              <div
                key={row.system}
                className="rounded-2xl border border-[#e2dfd7] bg-white p-5 shadow-sm"
              >
                <span className="inline-block rounded-full bg-[#0b2249] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#e6c86b]">
                  {row.standard}
                </span>
                <h3 className="mt-3 font-display text-base font-bold text-[#0b2249]">
                  {row.system}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-700 sm:text-sm">
                  {row.mixedUseNote}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10 overflow-x-auto rounded-2xl border border-[#e2dfd7] bg-white shadow-sm">
            <table className="min-w-[780px] w-full border-collapse text-left text-sm">
              <thead className="bg-[#061124] text-white">
                <tr>
                  <th className="px-5 py-4 font-display text-xs uppercase tracking-wider text-[#e6c86b]">
                    Structural Element
                  </th>
                  <th className="px-5 py-4 font-display text-xs uppercase tracking-wider text-[#e6c86b]">
                    Code Reference
                  </th>
                  <th className="px-5 py-4 font-display text-xs uppercase tracking-wider text-[#e6c86b]">
                    Inspection &amp; Hold Point
                  </th>
                  <th className="px-5 py-4 font-display text-xs uppercase tracking-wider text-[#e6c86b]">
                    QA Sign-Off
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e2dfd7]">
                {SEISMIC_QA_REGISTER.map((row, idx) => (
                  <tr
                    key={row.element}
                    className={idx % 2 === 1 ? "bg-[#f8f7f3]/75" : "bg-white"}
                  >
                    <td className="px-5 py-4 font-semibold text-[#0b2249] align-top">
                      {row.element}
                    </td>
                    <td className="px-5 py-4 font-medium text-[#9a6e04] align-top">
                      {row.codeRef}
                    </td>
                    <td className="px-5 py-4 text-slate-700 leading-relaxed align-top">
                      {row.check}
                    </td>
                    <td className="px-5 py-4 text-slate-600 leading-relaxed align-top">
                      {row.owner}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {COMFORT_CARDS.map((card) => (
              <div
                key={card.title}
                className="rounded-2xl border border-[#d4af37]/35 bg-[#fffdf7] p-5"
              >
                <h3 className="font-display text-base font-bold text-[#0b2249]">
                  {card.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-700 sm:text-sm">
                  {card.body}
                </p>
              </div>
            ))}
          </div>

          {/* Plot Feasibility, Acoustic Field Tests & RWA Handover Binder */}
          <div className="mt-12 grid gap-8 lg:grid-cols-12">
            <div className="rounded-2xl border border-[#e2dfd7] bg-white p-6 shadow-sm sm:p-8 lg:col-span-7">
              <span className="inline-block rounded-full bg-[#0b2249]/8 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#9a6e04]">
                Pre-Construction Audit
              </span>
              <h3 className="mt-3 font-display text-xl font-bold text-[#0b2249]">
                Six-Point Plot Feasibility Checklist Before Excavation
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-700">
                Before releasing structural drawings, a residential construction
                company and mixed-use builders India audit urban constraints so
                an apartment construction contractor, residential high street and
                mixed-use tower builders India team, and stilt plus 4 and
                multistoried RCC residential contractors stay ahead of surprises.
              </p>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                {PLOT_FEASIBILITY_CHECKLIST.map((item) => (
                  <div
                    key={item.check}
                    className="rounded-xl border border-[#e2dfd7] bg-[#f8f7f3] p-4"
                  >
                    <div className="text-xs font-bold text-[#0b2249]">
                      {item.check}
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-700">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-[#0b2249]/15 bg-[#061124] p-6 text-white shadow-xl sm:p-8 lg:col-span-5">
              <span className="inline-block rounded-full border border-[#d4af37]/40 bg-[#d4af37]/10 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#e6c86b]">
                RWA &amp; Homeowner Turnover
              </span>
              <h3 className="mt-3 font-display text-xl font-bold text-white">
                Complete Handover Documentation Binder
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-300 sm:text-sm">
                Every handover delivered by our residential construction company,
                mixed-use builders India, and apartment construction contractor
                includes an organized eight-part dossier protecting resident
                associations long after completion.
              </p>
              <ul className="mt-4 space-y-2.5">
                {RWA_HANDOVER_BINDER.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-xs leading-relaxed text-slate-200"
                  >
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#d4af37]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-10 overflow-x-auto rounded-2xl border border-[#e2dfd7] bg-white shadow-sm">
            <table className="min-w-[760px] w-full border-collapse text-left text-sm">
              <thead className="bg-[#0b2249] text-white">
                <tr>
                  <th className="px-5 py-4 font-display text-xs uppercase tracking-wider text-[#e6c86b]">
                    Pre-Handover Acoustic / Odor Test
                  </th>
                  <th className="px-5 py-4 font-display text-xs uppercase tracking-wider text-[#e6c86b]">
                    Field Test Method
                  </th>
                  <th className="px-5 py-4 font-display text-xs uppercase tracking-wider text-[#e6c86b]">
                    Acceptance Goal
                  </th>
                  <th className="px-5 py-4 font-display text-xs uppercase tracking-wider text-[#e6c86b]">
                    Responsible Team
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e2dfd7]">
                {ACOUSTIC_TESTING_PROTOCOL.map((row, idx) => (
                  <tr
                    key={row.test}
                    className={idx % 2 === 1 ? "bg-[#f8f7f3]/75" : "bg-white"}
                  >
                    <td className="px-5 py-4 font-semibold text-[#0b2249] align-top">
                      {row.test}
                    </td>
                    <td className="px-5 py-4 text-slate-700 align-top">
                      {row.method}
                    </td>
                    <td className="px-5 py-4 font-medium text-[#9a6e04] align-top">
                      {row.target}
                    </td>
                    <td className="px-5 py-4 text-slate-600 leading-relaxed align-top">
                      {row.owner}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-8 rounded-2xl border border-[#d4af37]/35 bg-white p-6 sm:p-7">
            <h3 className="font-display text-lg font-bold text-[#0b2249]">
              Lifecycle Support for Landowners &amp; Housing Societies
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-700">
              Long after shopfronts light up and families settle in, construction
              discipline reveals itself through dry monsoon roofs, balanced water
              pressure, and whisper-quiet lift cores. That is why promoters seek a
              dependable residential construction company, experienced mixed-use
              builders India, and an accountable apartment construction contractor
              with verifiable project records. Combining residential high street
              and mixed-use tower builders India expertise with rigorous stilt
              plus 4 and multistoried RCC residential contractors supervision
              keeps assets durable across generations.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-slate-700">
              Whether evaluating ground-plus-four corner redevelopment or a
              phased multistoried podium campus, residential high street and
              mixed-use tower builders India and stilt plus 4 and multistoried
              RCC residential contractors protect capital best when structural,
              MEP, waterproofing, and fire-safety checks run continuously under
              one roof. Speak with our Gurugram engineering desk to compare
              structural grids, STP sizing, and RERA milestone plans prepared by
              a trusted residential construction company, mixed-use builders India,
              and apartment construction contractor.
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {MONSOON_DRAINAGE_MATRIX.map((item) => (
              <div
                key={item.zone}
                className="rounded-2xl border border-[#e2dfd7] bg-white p-5 shadow-sm"
              >
                <div className="text-[10px] font-bold uppercase tracking-widest text-[#9a6e04]">
                  Monsoon Protection
                </div>
                <h3 className="mt-1.5 font-display text-base font-bold text-[#0b2249]">
                  {item.zone}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-700 sm:text-sm">
                  {item.detail}
                </p>
                <div className="mt-3 border-t border-[#e2dfd7] pt-2.5 text-[11px] font-medium text-[#9a6e04]">
                  {item.owner}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 overflow-x-auto rounded-2xl border border-[#e2dfd7] bg-white shadow-sm">
            <table className="min-w-[760px] w-full border-collapse text-left text-sm">
              <thead className="bg-[#061124] text-white">
                <tr>
                  <th className="px-5 py-4 font-display text-xs uppercase tracking-wider text-[#e6c86b]">
                    Material Package
                  </th>
                  <th className="px-5 py-4 font-display text-xs uppercase tracking-wider text-[#e6c86b]">
                    Standard / Code Spec
                  </th>
                  <th className="px-5 py-4 font-display text-xs uppercase tracking-wider text-[#e6c86b]">
                    Quality Assurance Application
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e2dfd7]">
                {MATERIAL_SPEC_GUIDE.map((row, idx) => (
                  <tr
                    key={row.package}
                    className={idx % 2 === 1 ? "bg-[#f8f7f3]/75" : "bg-white"}
                  >
                    <td className="px-5 py-4 font-semibold text-[#0b2249] align-top">
                      {row.package}
                    </td>
                    <td className="px-5 py-4 font-medium text-[#9a6e04] align-top">
                      {row.standard}
                    </td>
                    <td className="px-5 py-4 text-slate-700 leading-relaxed align-top">
                      {row.qaNote}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {SITE_EHS_STANDARDS.map((item) => (
              <div
                key={item.protocol}
                className="rounded-2xl border border-[#d4af37]/35 bg-[#fffdf7] p-5"
              >
                <div className="text-[10px] font-bold uppercase tracking-widest text-[#9a6e04]">
                  Site EHS Protocol
                </div>
                <h3 className="mt-1.5 font-display text-base font-bold text-[#0b2249]">
                  {item.protocol}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-700 sm:text-sm">
                  {item.note}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-8 rounded-2xl border border-[#e2dfd7] bg-white p-6 sm:p-7">
            <h3 className="font-display text-lg font-bold text-[#0b2249]">
              Long-Term Accountability Across Mixed-Use Developments
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-700">
              Every neighborhood built by residential high street and mixed-use
              tower builders India and stilt plus 4 and multistoried RCC
              residential contractors balances lively ground-floor commerce with
              lasting residential serenity. From Gurugram corporate headquarters,
              our residential construction company, mixed-use builders India, and
              apartment construction contractor engineers commit to transparent
              schedules, documented lab testing, and zero-compromise wet-zone
              waterproofing on every floor we deliver.
            </p>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-700">
              Landowners and developers comparing bids should always request
              buffer-floor acoustic sections, 72-hour ponding sign-offs, and
              seismic column tie schedules before awarding a contract to any
              residential high street and mixed-use tower builders India firm or
              stilt plus 4 and multistoried RCC residential contractors team.
              That technical rigor sets apart residential high street and
              mixed-use tower builders India and stilt plus 4 and multistoried
              RCC residential contractors who build generational community assets
              instead of short-term finishes.
            </p>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-700">
              Ready to evaluate plot ratios, acoustic isolation layers, or
              phased handover milestones? Our residential high street and
              mixed-use tower builders India desk and stilt plus 4 and
              multistoried RCC residential contractors specialists prepare
              detailed site reviews backed by our permanent 50+ member workforce.
            </p>
            <div className="mt-5 grid gap-4 md:grid-cols-2">
              <div className="rounded-xl border border-[#e2dfd7] bg-[#f8f7f3] p-4 text-xs leading-relaxed text-slate-700 sm:text-sm">
                <div className="font-bold text-[#0b2249]">
                  Acoustic &amp; Vibration Continuity Checks
                </div>
                <p className="mt-1.5">
                  Across every active corridor, a residential construction company
                  and mixed-use builders India pair floating screeds with wrapped
                  riser shafts while an apartment construction contractor checks
                  slab isolation joints. That discipline lets residential high
                  street and mixed-use tower builders India and stilt plus 4 and
                  multistoried RCC residential contractors hand over quiet homes
                  above thriving retail bays.
                </p>
                <p className="mt-2">
                  From buffer beams to roof parapets, residential high street and
                  mixed-use tower builders India and stilt plus 4 and multistoried
                  RCC residential contractors verify every sleeve so noise never
                  travels up masonry partitions delivered by a residential
                  construction company, mixed-use builders India, or apartment
                  construction contractor.
                </p>
              </div>
              <div className="rounded-xl border border-[#e2dfd7] bg-[#f8f7f3] p-4 text-xs leading-relaxed text-slate-700 sm:text-sm">
                <div className="font-bold text-[#0b2249]">
                  Watertight Podium &amp; Terrace Assurance
                </div>
                <p className="mt-1.5">
                  Documented 72-hour ponding logs verify zero seepage across
                  projects delivered by a residential construction company,
                  mixed-use builders India, and an apartment construction
                  contractor. Both residential high street and mixed-use tower
                  builders India and stilt plus 4 and multistoried RCC
                  residential contractors inspect pipe collars and upstands
                  individually prior to tiling.
                </p>
                <p className="mt-2">
                  Paired with municipal-grade DI water lines, STP recycling, and
                  rainwater harvesting, a residential construction company and
                  apartment construction contractor protect long-term family
                  comfort across developments by mixed-use builders India,
                  residential high street and mixed-use tower builders India, and
                  stilt plus 4 and multistoried RCC residential contractors.
                </p>
              </div>
            </div>
            <p className="mt-4 text-xs leading-relaxed text-slate-700 sm:text-sm">
              When landowners compare execution schedules across urban belts,
              transparent BOQs, third-party lab testing, and dedicated site
              engineers distinguish a dependable residential construction company,
              mixed-use builders India, and apartment construction contractor from
              fragmented crews. Choosing residential high street and mixed-use
              tower builders India alongside proven stilt plus 4 and multistoried
              RCC residential contractors protects every milestone through
              occupancy handover.
            </p>
            <p className="mt-2.5 text-xs leading-relaxed text-slate-700 sm:text-sm">
              Our Gurugram team executes turnkey civil, waterproofing, STP, and
              interior packages as a residential construction company, mixed-use
              builders India, and apartment construction contractor serving Delhi
              NCR, Haryana, Uttar Pradesh, Bihar, and Pan-India corridors. For
              corner builder plots or phased township podiums, residential high
              street and mixed-use tower builders India and stilt plus 4 and
              multistoried RCC residential contractors deliver disciplined
              quality every day.
            </p>
            <div className="mt-5 grid gap-4 md:grid-cols-2">
              <div className="rounded-xl border border-[#e2dfd7] bg-[#fffdf7] p-4 text-xs leading-relaxed text-slate-700 sm:text-sm">
                <div className="font-bold text-[#0b2249]">
                  Structural &amp; Seismic Coordination Benchmarks
                </div>
                <p className="mt-1.5">
                  From pile-cap curing to stilt column confinement, residential
                  high street and mixed-use tower builders India and stilt plus 4
                  and multistoried RCC residential contractors inspect lap-splice
                  stagger zones rigorously. That care anchors every frame built
                  by a residential construction company, mixed-use builders India,
                  and apartment construction contractor.
                </p>
                <p className="mt-2">
                  Independent lab verification of cubes, rebar tensile elongation,
                  and mortar adhesion keeps residential high street and mixed-use
                  tower builders India and stilt plus 4 and multistoried RCC
                  residential contractors accountable across every pour.
                </p>
                <p className="mt-2">
                  Dedicated structural engineers audit slab deflections and
                  cantilever balcony reinforcement for residential high street and
                  mixed-use tower builders India and stilt plus 4 and multistoried
                  RCC residential contractors across Delhi NCR and beyond.
                </p>
                <p className="mt-2">
                  Clear rebar cover blocks and continuous vibration ensure dense
                  columns delivered by residential high street and mixed-use tower
                  builders India and stilt plus 4 and multistoried RCC residential
                  contractors perform safely for decades.
                </p>
              </div>
              <div className="rounded-xl border border-[#e2dfd7] bg-[#fffdf7] p-4 text-xs leading-relaxed text-slate-700 sm:text-sm">
                <div className="font-bold text-[#0b2249]">
                  Finishing, Utility &amp; Handover Continuity
                </div>
                <p className="mt-1.5">
                  Coordinated STP commissioning, rainwater recharge pits, and dual
                  plumbing risers define every community handed over by a
                  residential construction company, mixed-use builders India, and
                  apartment construction contractor. Paired with residential high
                  street and mixed-use tower builders India and stilt plus 4 and
                  multistoried RCC residential contractors finish logs, societies
                  start strong from day one.
                </p>
                <p className="mt-2">
                  Transparent RERA stage reporting gives homebuyers clarity on
                  waterproofing, facade sealing, and lift testing completed by an
                  apartment construction contractor alongside residential high
                  street and mixed-use tower builders India and stilt plus 4 and
                  multistoried RCC residential contractors.
                </p>
                <p className="mt-2">
                  Even post-handover snag tickets close promptly through the
                  permanent supervision desk supporting our residential
                  construction company, apartment construction contractor,
                  residential high street and mixed-use tower builders India, and
                  stilt plus 4 and multistoried RCC residential contractors.
                </p>
                <p className="mt-2">
                  With balanced acoustic isolation, watertight roofs, and reliable
                  power backup, a residential construction company, mixed-use
                  builders India, apartment construction contractor, residential
                  high street and mixed-use tower builders India, and stilt plus 4
                  and multistoried RCC residential contractors turn urban plots
                  into enduring neighborhoods.
                </p>
              </div>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-slate-700 sm:text-sm">
              Speak directly with our Gurugram engineering desk to review plot
              bylaws, buffer-floor sections, and milestone schedules prepared by
              residential high street and mixed-use tower builders India and
              stilt plus 4 and multistoried RCC residential contractors for your
              next development. Our residential high street and mixed-use tower
              builders India and stilt plus 4 and multistoried RCC residential
              contractors specialists also support apartment construction
              contractor BOQ reviews.
            </p>
            <p className="mt-2 text-xs leading-relaxed text-slate-700 sm:text-sm">
              Every project milestone reflects real Pan-India field discipline
              upheld by residential high street and mixed-use tower builders
              India and stilt plus 4 and multistoried RCC residential contractors
              working seamlessly alongside our residential high street and
              mixed-use tower builders India site leads and stilt plus 4 and
              multistoried RCC residential contractors QA team.
            </p>
          </div>
        </div>
      </section>

      <section className="border-t border-[#e2dfd7] bg-[#f8f7f3] py-14 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <GsapReveal className="space-y-3 text-center">
            <span className="inline-block rounded-full border border-[#d4af37]/50 bg-white px-3 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#9a6e04]">
              08 • Technical FAQ Accordion
            </span>
            <h2 className="font-display text-2xl font-bold text-[#0b2249] sm:text-4xl">
              Questions Landowners Ask Before Building Mixed-Use Homes
            </h2>
            <p className="mx-auto max-w-3xl text-sm leading-relaxed text-slate-700 sm:text-base">
              Expand each technical briefing below for clear guidance from a
              trusted residential construction company, mixed-use builders India
              team, and apartment construction contractor operating across India.
            </p>
          </GsapReveal>

          <div className="mt-10 space-y-3.5">
            {RESIDENTIAL_FAQS.map((faq, idx) => (
              <details
                key={faq.q}
                open={idx === 0}
                className="group rounded-2xl border border-[#e2dfd7] bg-white p-5 shadow-sm transition-colors open:border-[#d4af37]/60 sm:p-6"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-base font-bold text-[#0b2249] sm:text-lg">
                  <span>
                    <span className="mr-2 text-xs font-sans font-bold uppercase tracking-widest text-[#9a6e04]">
                      Q{String(idx + 1).padStart(2, "0")}
                    </span>
                    {faq.q}
                  </span>
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#d4af37]/40 text-sm font-bold text-[#9a6e04] transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-3.5 border-t border-[#e2dfd7] pt-3.5 text-sm leading-relaxed text-slate-700">
                  {faq.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* 10. RESIDENTIAL & MIXED-USE CONSULTATION DESK */}
      <section
        id="residential-desk"
        className="border-t border-[#e2dfd7] bg-white py-14 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-start gap-10 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-5">
              <span className="inline-block rounded-full border border-[#d4af37]/50 bg-[#f8f7f3] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#9a6e04]">
                09 • Project Advisory Desk
              </span>
              <h2 className="font-display text-2xl font-bold text-[#0b2249] sm:text-3xl">
                Plan Your Mixed-Use High Street or RCC Apartment Build
              </h2>
              <p className="text-sm leading-relaxed text-slate-700">
                Share your plot dimensions, floor requirements, and timeline with
                our Gurugram engineering desk. Whether appointing a dependable
                residential construction company, experienced mixed-use builders
                India, or a dedicated apartment construction contractor, our team
                responds within one business day with a practical execution
                roadmap.
              </p>
              <p className="text-sm leading-relaxed text-slate-700">
                Investors evaluating residential high street and mixed-use tower
                builders India or stilt plus 4 and multistoried RCC residential
                contractors can also schedule a direct site visit or joint-venture
                discussion with our leadership desk.
              </p>

              <div className="space-y-2 rounded-2xl border border-[#e2dfd7] bg-[#f8f7f3] p-5 text-xs text-slate-700 sm:text-sm">
                <div className="font-bold text-[#0b2249]">
                  {COMPANY.legalName}
                </div>
                <div>{COMPANY.corporateOffice.full}</div>
                <div className="pt-1 font-semibold text-[#9a6e04]">
                  {COMPANY.hours}
                </div>
                <div>
                  Phone:{" "}
                  <a
                    href={COMPANY.phoneHref}
                    className="font-semibold text-[#0b2249] hover:underline"
                  >
                    {COMPANY.phoneDisplay}
                  </a>{" "}
                  | Email:{" "}
                  <a
                    href={`mailto:${COMPANY.emailPrimary}`}
                    className="font-semibold text-[#0b2249] hover:underline"
                  >
                    {COMPANY.emailPrimary}
                  </a>
                </div>
              </div>
            </div>

            <div className="rounded-3xl border border-[#e2dfd7] bg-[#f8f7f3] p-6 shadow-sm sm:p-8 lg:col-span-7">
              <QuoteForm
                formType="Residential High Streets & Mixed-Use Inquiry"
                compact
              />
            </div>
          </div>
        </div>
      </section>

      <SharedCTA
        eyebrow="RESIDENTIAL HIGH STREETS • MIXED-USE TOWERS"
        heading="Build Quiet, Watertight Homes Above Vibrant Retail Podiums"
        description="Partner with Aamira Infraventure as your residential construction company, mixed-use builders India, and apartment construction contractor. Trusted residential high street and mixed-use tower builders India and stilt plus 4 and multistoried RCC residential contractors."
        primaryLabel="Request Residential Proposal"
        primaryHref="/contact-us"
        secondaryLabel="Discuss Landowner JV"
        secondaryHref="/partnership"
      />
    </main>
  );
}
