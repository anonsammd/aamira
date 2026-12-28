import Link from "next/link";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  ChevronDown,
  ClipboardCheck,
  Droplets,
  Flame,
  Layers,
  MapPin,
  Phone,
  ShieldCheck,
  Sparkles,
  Volume2,
  Wind,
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

const PAGE_PATH = "/our-services/hotels-hospitality-construction";
const HERO_IMAGE = "/images/services/hotels.jpg";

const TARGET_KEYWORDS = [
  "hotel construction company India",
  "hospitality EPC contractor",
  "banquet hall construction company",
  "turnkey luxury hotel and resort construction contractors India",
  "column-free banquet hall and acoustic guestroom builders",
];

const SEO_TITLE = "Hotel Construction Company India | Aamira Infraventure";
const SEO_DESCRIPTION =
  "Turnkey hotel construction company India & hospitality EPC contractor for acoustic guestrooms, column-free banquets & resorts across NCR and Pan-India.";

export const metadata = buildMetadata({
  title: SEO_TITLE,
  description: SEO_DESCRIPTION,
  path: PAGE_PATH,
  ogImage: HERO_IMAGE,
  imageAlt:
    "Luxury hotel and banquet hall construction by Aamira Infraventure in India",
  keywords: TARGET_KEYWORDS,
});

const ACOUSTIC_ROWS = [
  {
    assembly: "Guestroom-to-Guestroom Demising Wall",
    target: "STC 52–56",
    construction:
      "Double-stud staggered framing or solid AAC/masonry core with 50 kg/m³ mineral wool cavity fill, resilient channels, and double-layer acoustic gypsum board specified by a hotel construction company India for staggered joints.",
    note: "As a dedicated hotel construction company India, we seal slab-soffit deflection tracks and flanking chases with flexible intumescent acoustic mastic so column-free banquet hall and acoustic guestroom builders maintain full privacy during peak occupancy. Leading turnkey luxury hotel and resort construction contractors India pair this with banquet hall construction company oversight and hospitality EPC contractor sign-off.",
  },
  {
    assembly: "Corridor Entry Door & Threshold Seal",
    target: "STC 38–42",
    construction:
      "Solid-core hardwood or acoustic composite door leaf (44–50 mm), perimeter neoprene compression gasket, automatic drop-bottom acoustic seal, and grouted frame inspected by a hospitality EPC contractor.",
    note: "Every hospitality EPC contractor knows luggage carts degrade reviews; our banquet hall construction company supervision aligns door thresholds before turnkey luxury hotel and resort construction contractors India install carpet. A hotel construction company India relying on column-free banquet hall and acoustic guestroom builders tests seals prior to handover.",
  },
  {
    assembly: "Operable Banquet Partition Wall",
    target: "STC 50–55",
    construction:
      "Top-hung modular acoustic panels with dual retractable seals, steel header bulkhead extended to slab soffit, and flanking drywall baffles installed by a banquet hall construction company.",
    note: "A specialist banquet hall construction company extends bulkheads above ceiling grids so turnkey luxury hotel and resort construction contractors India block bass leakage. When column-free banquet hall and acoustic guestroom builders partner with a hospitality EPC contractor and hotel construction company India, adjacent weddings run quietly.",
  },
  {
    assembly: "Guestroom Floor-to-Floor Impact Assembly",
    target: "IIC 55–60",
    construction:
      "High-mass RCC or PT slab topped with 8–12 mm acoustic underlayment and floating screed decoupled by a hotel construction company India along perimeter walls with isolation strips.",
    note: "Our hotel construction company India engineers eliminate rigid mortar bridging before tiling so turnkey luxury hotel and resort construction contractors India meet quietness targets. Coordination between column-free banquet hall and acoustic guestroom builders, a banquet hall construction company, and a hospitality EPC contractor stops footsteps overhead.",
  },
  {
    assembly: "Mechanical Plant & Chiller Room Shell",
    target: "STC 60+",
    construction:
      "Reinforced concrete enclosure, spring-isolated inertia plinths, flexible duct collars, braided bellows, and acoustic louvers coordinated by a hospitality EPC contractor.",
    note: "An experienced hospitality EPC contractor isolates chiller vibration from guest slabs early, showing why banquet hall construction company teams coordinate plinth springs pre-pour. Trusted turnkey luxury hotel and resort construction contractors India rely on column-free banquet hall and acoustic guestroom builders plus a hotel construction company India for calm floors.",
  },
  {
    assembly: "Soil, Waste & Rainwater Stack Lagging",
    target: "ΔL 18–22 dB",
    construction:
      "Cast-iron or low-noise polypropylene risers wrapped in mass-loaded vinyl plus foam, isolated with rubber-lined clamps by column-free banquet hall and acoustic guestroom builders.",
    note: "Flushing noise disappears when column-free banquet hall and acoustic guestroom builders inspect stack clamps before shaft closure—vital for any hotel construction company India. Smart turnkey luxury hotel and resort construction contractors India align a banquet hall construction company and hospitality EPC contractor across vertical risers.",
  },
  {
    assembly: "Kitchen Hood Exhaust & Roof Fan Plinths",
    target: "STC 48–52",
    construction:
      "Double-skinned exhaust risers, spring-mounted rooftop axial fans, rubber-pad hangers, and splitter attenuators tested by a banquet hall construction company.",
    note: "Without attenuators, rooftop hum reaches suites; our hospitality EPC contractor balances fans alongside turnkey luxury hotel and resort construction contractors India to guard top-floor revenue. Partnering a hotel construction company India with column-free banquet hall and acoustic guestroom builders keeps penthouses silent.",
  },
  {
    assembly: "Exterior Envelope & Glazing Units",
    target: "STC 38–44",
    construction:
      "Asymmetric laminated DGU units in thermally broken aluminium frames with dual EPDM gaskets detailed by turnkey luxury hotel and resort construction contractors India.",
    note: "Highway plots demand laminated glazing delivered by a banquet hall construction company and facade consultant so column-free banquet hall and acoustic guestroom builders mute traffic rumble. Each hotel construction company India site audited by our hospitality EPC contractor confirms airtight perimeter sealing.",
  },
];

const BANQUET_SYSTEMS = [
  {
    title: "Long-Span RCC Transfer Girders",
    spec: "Deep Post-Tensioned / RCC Beams",
    useCase: "Guestroom tower rising directly above a column-free ballroom podium",
    body: "When a hotel construction company India stacks guestroom walls over a column-free ballroom, heavy transfer girders guide seismic Zone-IV forces cleanly into mega-columns. As a hospitality EPC contractor, we stage dense cages, self-compacting concrete, and curing so turnkey luxury hotel and resort construction contractors India achieve crack-free soffits. Planned reshoring helps a banquet hall construction company protect podium dates while column-free banquet hall and acoustic guestroom builders preserve chandelier clearances. Every hotel construction company India benefits when a hospitality EPC contractor verifies deflection alongside banquet hall construction company checks and turnkey luxury hotel and resort construction contractors India audits.",
  },
  {
    title: "Composite Structural Steel Trusses",
    spec: "Fabricated Built-Up Roof / Floor Trusses",
    useCase: "Standalone wedding palaces, convention halls & pre-function decks",
    body: "Fabricated steel trusses let a banquet hall construction company span wide ballrooms with lower dead load and fast erection. Bolted splices, metal-deck slabs, and intumescent coating help a hospitality EPC contractor meet fire ratings across India. For destination venues, turnkey luxury hotel and resort construction contractors India use hollow truss zones as concealed rigging catwalks so column-free banquet hall and acoustic guestroom builders keep soffits clean. A skilled hotel construction company India pairs shop NDT checks with banquet hall construction company erection crews and hospitality EPC contractor supervision.",
  },
  {
    title: "Post-Tensioned (PT) Ballroom Slabs",
    spec: "Bonded / Unbonded Tendon Systems",
    useCase: "Thin-depth podium slabs maximizing clear ceiling height & MEP space",
    body: "PT slabs cut structural depth, limit deflection, and ease rebar congestion inside wide hospitality plates. As a hotel construction company India handling tight-height plots, we map tendon profiles, stressing pockets, and no-cut zones pre-pour. A disciplined hospitality EPC contractor records elongation logs so turnkey luxury hotel and resort construction contractors India clear stability audits easily. Under heavy staging and movable partitions, a banquet hall construction company using PT engineering empowers column-free banquet hall and acoustic guestroom builders to eliminate slab sag while upholding hotel construction company India quality.",
  },
];

const MOCKUP_STEPS = [
  {
    step: "01",
    phase: "Bare-Shell Set-Out",
    title: "Dimension Freeze & MEP Rough-In",
    summary:
      "Chalk-line floor layout verifies bed clearances, wardrobe depth, luggage bench swing, door frames, and shaft boundaries. Conduits, chilled-water drops, drain slopes, and sprinkler stubs are set out jointly by our hotel construction company India engineers and operator consultants.",
    gate: "Hold-Point: Zero masonry chase conflicts before framing. Signed by hospitality EPC contractor lead, banquet hall construction company manager, and column-free banquet hall and acoustic guestroom builders.",
  },
  {
    step: "02",
    phase: "Wet-Core & Acoustics",
    title: "Waterproofing & Acoustic Enclosure",
    summary:
      "Acoustic wall cavities receive mineral wool, resilient tracks, and perimeter sealants, while sunken bathrooms undergo angle-fillet coving and 72-hour flood tests. This stage defines how column-free banquet hall and acoustic guestroom builders lock sound isolation permanently behind finishes.",
    gate: "Hold-Point: Signed 72-hour ponding log and acoustic gap sign-off before turnkey luxury hotel and resort construction contractors India, hotel construction company India leads, and banquet hall construction company crews allow boarding.",
  },
  {
    step: "03",
    phase: "Envelope & Millwork",
    title: "Stone, Vanity & Joinery Mock-Up",
    summary:
      "Book-matched marble, slip-resistant shower flooring, concealed cistern frames, timber panelling, headboard upholstery recesses, and cove ceilings are installed to live project specifications. The banquet hall construction company finishes corridor sample thresholds to evaluate transition strips.",
    gate: "Hold-Point: Grout, mitre, stone-seal, and reveal checks cleared by hospitality EPC contractor directors, column-free banquet hall and acoustic guestroom builders, and hotel construction company India QA teams.",
  },
  {
    step: "04",
    phase: "Systems & Ambience",
    title: "Lighting Scenes & HVAC Acoustics",
    summary:
      "Warm dimming curves, bedside master switches, USB/data plates, curtain tracks, linear diffusers, and low-noise FCU fans are energized and measured with calibrated sound meters. A hospitality EPC contractor proves night-time room sound levels stay restful before scaling production.",
    gate: "Hold-Point: NC-25 to NC-30 noise, lux, hot-water, and drain checks witnessed by turnkey luxury hotel and resort construction contractors India and banquet hall construction company MEP leads.",
  },
  {
    step: "05",
    phase: "Golden Sample Freeze",
    title: "Brand Audit & Repeat-Floor Release",
    summary:
      "Owner representatives, operations chiefs, and our hotel construction company India team complete a formal snag walk, freeze approved material boards, and seal the golden sample room for contractor reference during bulk floor execution.",
    gate: "Hold-Point: Zero critical defects; bulk batches locked for turnkey luxury hotel and resort construction contractors India, hospitality EPC contractor procurement, and column-free banquet hall and acoustic guestroom builders.",
  },
];

const BOH_ZONES = [
  {
    icon: Flame,
    title: "Hot & Cold Commercial Kitchens",
    tag: "Food-Safety Civil Zone",
    points: [
      "Heavy-duty quarry tile or PU screed floors with 100 mm coving specified by a hotel construction company India prevent grease buildup.",
      "Stainless floor gullies, baskets, and trench drains installed by turnkey luxury hotel and resort construction contractors India handle peak washdowns.",
      "Impervious wall finishes and insulated cold-room recesses detailed by column-free banquet hall and acoustic guestroom builders keep kitchens hygienic.",
      "As a hospitality EPC contractor, we align gas-bank sleeves, shut-off solenoids, and hood suppression before a banquet hall construction company finishes dining spaces above. Experienced turnkey luxury hotel and resort construction contractors India work alongside a hotel construction company India and column-free banquet hall and acoustic guestroom builders to eliminate vibration near suites.",
    ],
  },
  {
    icon: Wind,
    title: "Kitchen Exhaust, Make-Up Air & Ecology Units",
    tag: "Airflow & Fire-Shaft Zone",
    points: [
      "Fully welded heavy-gauge GI/MS exhaust risers enclosed inside fire-rated shaft walls with leak-tested access doors every alternate floor for periodic degreasing.",
      "Balanced make-up air fans prevent negative pressure across dining rooms and foyers managed by a banquet hall construction company.",
      "Wet-scrubber or electrostatic ecology units receive vibration pads, drain traps, and clean-out decks detailed by our hotel construction company India desk.",
      "Clean shaft separation keeps turnkey luxury hotel and resort construction contractors India compliant with pollution norms while column-free banquet hall and acoustic guestroom builders and a hospitality EPC contractor protect suite air quality.",
    ],
  },
  {
    icon: Droplets,
    title: "Three-Chamber Grease Traps & Trade-Waste STP",
    tag: "Drainage & Compliance Zone",
    points: [
      "Baffled RCC or FRP oil-and-grease interceptor chambers sited outside kitchen exits for fast manual skimming and vacuum-tanker access without entering guest drives.",
      "Separate soil, greywater, laundry lint, and kitchen effluent lines routed toward an STP/MBBR plant so treated water safely feeds landscape irrigation and cooling-tower make-up.",
      "Ventilation stacks rise past parapets with carbon filters wherever turnkey luxury hotel and resort construction contractors India and a hotel construction company India build tight urban footprints.",
      "Our banquet hall construction company record proves oversized grease traps prevent peak-season blockages when column-free banquet hall and acoustic guestroom builders coordinate with a hospitality EPC contractor early.",
    ],
  },
  {
    icon: Wrench,
    title: "Commercial Laundry & Housekeeping Cores",
    tag: "Heavy-Load Service Zone",
    points: [
      "Reinforced slab zones rated for washer loads, inertia pads, and epoxy coats audited by a banquet hall construction company.",
      "Pressurized water headers, dryer exhaust cowls, and lint traps placed by our hospitality EPC contractor and hotel construction company India.",
      "Fire-rated linen chutes, floor pantries, and hidden service lifts coordinated by turnkey luxury hotel and resort construction contractors India and column-free banquet hall and acoustic guestroom builders.",
      "When a hotel construction company India plans laundry acoustics and drainage early, hospitality EPC contractor teams, a banquet hall construction company, turnkey luxury hotel and resort construction contractors India, and column-free banquet hall and acoustic guestroom builders hand over serene guest floors.",
    ],
  },
];

const WETCORE_MEP_CARDS = [
  {
    category: "72-Hour Wet-Core Ponding Protocol",
    subtitle: "Zero-Leakage Guestroom Bathroom Assurance",
    description:
      "Hidden water seepage is the single fastest destroyer of hospitality finishes and guest satisfaction. Every sunken bathroom slab built by our hotel construction company India team follows a documented 72-hour flood-test protocol before concealed tiling begins.",
    items: [
      "Concrete substrate grinding, honeycombing repair, and 1:4 cement-mortar haunch coving at wall-floor junctions.",
      "Two-component flexible elastomeric waterproofing membrane applied in cross-coats, upturned cleanly above shower splash lines.",
      "Pre-formed puddle collars seal trap and WC interfaces reviewed by column-free banquet hall and acoustic guestroom builders and a hotel construction company India.",
      "Continuous 72-hour standing flood test witnessed by the hospitality EPC contractor QA lead, banquet hall construction company engineer, and client PMC checking soffit dryness.",
      "Protective screed laid strictly to 1:60–1:80 falls so turnkey luxury hotel and resort construction contractors India and column-free banquet hall and acoustic guestroom builders prevent standing puddles.",
    ],
  },
  {
    category: "Chiller vs. VRV/VRF HVAC Architecture",
    subtitle: "Energy-Balanced Thermal Comfort Across India",
    description:
      "Selecting the optimal HVAC plant defines lifecycle electricity bills for decades. Our hospitality EPC contractor engineering team compares central water-cooled chillers against modular VRV/VRF systems based on key count, banquet diversity, and regional water availability.",
    items: [
      "Central chilled-water plants suit large ballrooms built by a banquet hall construction company needing stable dehumidification and BMS load shedding.",
      "VRV/VRF systems excel in boutique keys and villas led by turnkey luxury hotel and resort construction contractors India needing individual metering.",
      "Dedicated Outdoor Air Systems (DOAS) supply dehumidified fresh air as specified by a hotel construction company India to prevent mould behind headboards.",
      "Acoustic flexible ducts and low-velocity slot diffusers help column-free banquet hall and acoustic guestroom builders and a banquet hall construction company hit NC-25 to NC-30 stillness for turnkey luxury hotel and resort construction contractors India.",
    ],
  },
  {
    category: "Pressurized Water, Hot-Water Loops & Power",
    subtitle: "Peak-Demand Morning & Event Reliability",
    description:
      "Hospitality demand spikes sharply during morning checkouts and evening wedding dinners. As a banquet hall construction company and MEP integrator, we engineer redundancy so guests never experience low shower pressure or voltage flicker.",
    items: [
      "Variable-speed booster pumps maintain fixture pressure across low and high zones specified by a hospitality EPC contractor.",
      "Insulated hot-water ring mains deliver instant temperature via heat pumps backed by column-free banquet hall and acoustic guestroom builders.",
      "Underground dual-compartment fire and domestic RCC tanks waterproofed with crystalline admixtures and epoxy food-grade interior liners.",
      "Synchronized DG sets, AMF panels, HVAC sub-meters, and surge guards integrated by our hotel construction company India, hospitality EPC contractor, and column-free banquet hall and acoustic guestroom builders for turnkey luxury hotel and resort construction contractors India.",
    ],
  },
  {
    category: "Fire Detection, Sprinklers & Life Safety",
    subtitle: "NBC 2016 Group-A Hospitality Compliance",
    description:
      "Residential hotels and assembly banquets carry rigorous fire-life-safety mandates under NBC 2016. Turnkey luxury hotel and resort construction contractors India must execute civil compartmentation and active suppression together from day one.",
    items: [
      "Addressable smoke/heat detectors zoned per suite, hood, riser, and void by our hotel construction company India and hospitality EPC contractor.",
      "Concealed quick-response sprinklers, wet-risers, and bay loops checked by turnkey luxury hotel and resort construction contractors India.",
      "Pressurized escape stairs, fire doors, and signage installed by a banquet hall construction company and column-free banquet hall and acoustic guestroom builders.",
      "Seamless mock-drill commissioning and fire-NOC documentation compiled by our banquet hall construction company, hotel construction company India marshals, hospitality EPC contractor leads, and column-free banquet hall and acoustic guestroom builders.",
    ],
  },
];

const FFE_SNAG_MATRIX = [
  {
    stage: "OS&E / FF&E Lift & Corridor Logistics",
    civilCheck:
      "Temporary ply/correx floor protection, corner bumpers, door-jamb guards, and dedicated service-lift booking schedule.",
    snagCriteria:
      "Zero chipped stone thresholds, undamaged lift-cab panels, and intact wall vinyl during bed, wardrobe, and chandelier movement.",
    owner: "Hospitality EPC Contractor & Hotel Construction Company India",
  },
  {
    stage: "Casegoods, Headboards & Wardrobe Alignment",
    civilCheck:
      "Laser-plumb plaster walls, level floating screed, pre-installed plywood backing plates, and aligned power/data back-boxes.",
    snagCriteria:
      "Flush shadow gaps, crisp silicone perimeter lines, smooth soft-close hinges, and unobstructed bedside switch plates.",
    owner: "Turnkey Luxury Hotel and Resort Construction Contractors India",
  },
  {
    stage: "Banquet Chandeliers, Rigging & Acoustic Panels",
    civilCheck:
      "Load-tested structural anchor points, ceiling access traps, hoist motors, and flush operable-wall overhead track alignment.",
    snagCriteria:
      "Zero sway noise, uniform dimming scenes, plumb panel seals verified by banquet hall construction company supervisors.",
    owner: "Column-Free Banquet Hall and Acoustic Guestroom Builders",
  },
  {
    stage: "Bathroom Fixtures, Frameless Glass & Drains",
    civilCheck:
      "Concealed diverter calibration, shower-curb gradient check, toughened-glass gasket sealing, and mirror demister wiring.",
    snagCriteria:
      "No water spray outside shower zone, rapid drain evacuation, hot-water delivery within seconds, and colour-matched anti-fungal silicone.",
    owner: "Hotel Construction Company India QA Team",
  },
  {
    stage: "Corridor Carpeting, Signage & Hardware",
    civilCheck:
      "Moisture-meter substrate test (<4% residual), door undercut verification against drop seals, and RFID lock strike alignment.",
    snagCriteria:
      "Tight seam joins, positive door latch engagement without slamming, crisp DND/MUR indicator response, and clean room numbers.",
    owner: "Hospitality EPC Contractor & Banquet Hall Construction Company",
  },
  {
    stage: "MEP Commissioning, BMS & Handover Dossier",
    civilCheck:
      "Chiller/VRV balancing reports, insulation resistance tests, earthing logs, kitchen hood airflow capture, and STP effluent tests.",
    snagCriteria:
      "As-built CAD drawings, O&M manuals, warranty certificates, spare-tile attic stock, and signed fire-NOC compliance binder.",
    owner: "Turnkey Luxury Hotel and Resort Construction Contractors India & Column-Free Banquet Hall and Acoustic Guestroom Builders",
  },
];

const RESORT_POINTS = [
  {
    title: "Site Grading, Stormwater & Monsoon Lawn Drainage",
    body: "Destination wedding lawns demand sub-surface French drains and sloped hardscapes so monsoons clear before ceremonies. As a hotel construction company India, we pair grading with recharge pits lowering water dependency. Experienced turnkey luxury hotel and resort construction contractors India protect trees, lay buggy paths, and coordinate with a banquet hall construction company, hospitality EPC contractor, and column-free banquet hall and acoustic guestroom builders before pouring pavilion slabs.",
  },
  {
    title: "Poolside Safety, Amphitheatres & Bridal Lawn Utilities",
    body: "Outdoor weddings depend on buried utility corridors supplying power pedestals, water points, catch-pits, and fibre conduits to stage zones. Our banquet hall construction company builds non-slip pool decks, fire-pit lounges, and catering ramps. Because a hospitality EPC contractor and hotel construction company India plan ahead, turnkey luxury hotel and resort construction contractors India and column-free banquet hall and acoustic guestroom builders swap marquee layouts without trenching turf.",
  },
  {
    title: "Acoustic Buffering Between Events & Villa Clusters",
    body: "Separating sangeet sound from serene villa suites requires building orientation, earth berms, masonry boundaries, and offset glazing. Column-free banquet hall and acoustic guestroom builders work with landscape planners and a banquet hall construction company so water features mask ambient hum. This thoughtful layout lets turnkey luxury hotel and resort construction contractors India, a hospitality EPC contractor, and a hotel construction company India protect family sleep.",
  },
  {
    title: "Self-Reliant Water, Power & Effluent Resilience",
    body: "Remote heritage and highway resorts sit far from municipal utilities, demanding robust onsite infrastructure. Backed by DI pipeline delivery, our hotel construction company India sizes dual water tanks, STP irrigation plants, DG banks, and solar readiness. Every hospitality EPC contractor corridor served by turnkey luxury hotel and resort construction contractors India, a banquet hall construction company, and column-free banquet hall and acoustic guestroom builders allows truck servicing outside guest sightlines.",
  },
];

const FAQS = [
  {
    question:
      "What sets Aamira Infraventure apart as a hotel construction company India?",
    answer:
      "Aamira Infraventure Private Limited (CIN U42909HR2026PTC140790, from MR Infratech Projects, Est. 2018) operates from Gurugram with 50+ permanent staff led by Mr. Manish Kumar Rai (14+ years civil/PEB experience). As a hotel construction company India building The Grand Dreams (GD Hotel, Kapashera) for AroraCrest Holdings, we integrate RCC/PEB work, acoustics, and MEP under one hospitality EPC contractor and banquet hall construction company.",
  },
  {
    question:
      "What scope does a turnkey hospitality EPC contractor cover from bare plot to pre-opening?",
    answer:
      "A true hospitality EPC contractor handles soil tests, shoring, foundations, seismic Zone-IV superstructures, transfer girders, PT slabs, acoustic framing, stone/millwork, HVAC, plumbing, fire, DG, STP, grease traps, glazing, and hardscaping. Appointing turnkey luxury hotel and resort construction contractors India alongside column-free banquet hall and acoustic guestroom builders eliminates vendor disputes under single accountability.",
  },
  {
    question:
      "How does a banquet hall construction company achieve completely column-free ballroom spans?",
    answer:
      "A specialist banquet hall construction company spans wide halls using RCC transfer girders, composite steel trusses, or PT slabs calibrated for rigging and chandelier loads. When towers rise over ballrooms, column-free banquet hall and acoustic guestroom builders trace gravity and seismic loads into mega-columns while turnkey luxury hotel and resort construction contractors India protect clear ceiling height.",
  },
  {
    question:
      "Which acoustic STC insulation standards do acoustic guestroom builders target?",
    answer:
      "Upper-upscale hotels specify STC 52–56 for demising walls, STC 38–42 for doors with drop seals, STC 50–55 for operable banquet dividers, IIC 55–60 for floors, and STC 60+ for plant rooms. As column-free banquet hall and acoustic guestroom builders, our hotel construction company India and hospitality EPC contractor teams seal tracks, offset boxes, decouple screeds, and wrap drainage stacks.",
  },
  {
    question:
      "Why do you enforce a 72-hour wet-core ponding test before bathroom tiling?",
    answer:
      "Moisture seepage ruins marble showers and triggers costly closures. Every hotel construction company India project clears sunken slabs, applies two-component waterproofing across coves and puddle flanges, and logs a witnessed 72-hour flood test checking soffits below. That discipline separates turnkey luxury hotel and resort construction contractors India and a dependable banquet hall construction company.",
  },
  {
    question:
      "How is the 5-step mock-up guestroom approval sequence structured?",
    answer:
      "Before scaling floor finishes, our hospitality EPC contractor builds one model key across five gates: (1) set-out/MEP freeze, (2) acoustic framing and 72-hour waterproofing, (3) stone/joinery fit-out, (4) lighting, water, and NC noise readings, and (5) golden sample freeze. This prevents rework for turnkey luxury hotel and resort construction contractors India and column-free banquet hall and acoustic guestroom builders.",
  },
  {
    question:
      "What back-of-house civil provisions are essential for commercial hotel kitchens and banquet catering?",
    answer:
      "Kitchens demand quarry or PU floors with coving, trench drains, insulated cold rooms, fire-rated welded exhaust risers, make-up air, ecology scrubbers, and three-chamber grease traps. Experienced banquet hall construction company planners keep service lanes away from arrival courts so turnkey luxury hotel and resort construction contractors India and our hotel construction company India deliver smooth wedding catering.",
  },
  {
    question:
      "Chiller plant versus VRV/VRF — how do you guide MEP system selection?",
    answer:
      "Our hospitality EPC contractor evaluates key count, banquet diversity, roof area, climate, and tariffs. Large properties with wide halls suit water-cooled chillers with DOAS humidity control, whereas resorts and boutique keys built by turnkey luxury hotel and resort construction contractors India and column-free banquet hall and acoustic guestroom builders often favor modular VRV/VRF zoning.",
  },
  {
    question:
      "Can Aamira deliver destination wedding resorts outside major metro cities?",
    answer:
      "Yes. From Ansal's Corporate Plaza, Palam Vihar, Gurugram, our 50+ team mobilizes across NCR, Haryana, Rajasthan, UP, Bihar, MP, Gujarat, and Pan-India. As turnkey luxury hotel and resort construction contractors India and a trusted banquet hall construction company, we design grading, monsoon drains, marquee pedestals, STP reuse, DG backup, and acoustic buffers separating lawns from guest villas.",
  },
  {
    question:
      "Which real projects demonstrate Aamira Infraventure's civil and MEP execution discipline?",
    answer:
      "Alongside The Grand Dreams (GD Hotel, Kapashera — AroraCrest Holdings, Ongoing), Aamira delivers RS Healthcare (G+5 Dehri-on-Son Ongoing, UG+6 Aurangabad Completed), Shalyam Hospital (G+3 Gopalganj Completed), Warehouse FM2 Flooring (LM Steel, Ghaziabad), 100mm DI Pipeline JJM (Sarvo Technologies, Faridabad), Seth MR Jaipuriya School (Lucknow), and HSBC Bank Vault Room (New Delhi). That record backs our hotel construction company India, hospitality EPC contractor, and column-free banquet hall and acoustic guestroom builders team.",
  },
  {
    question:
      "How do you handle NBC 2016 fire safety and pre-opening statutory compliance?",
    answer:
      "Hotels and banquets follow NBC 2016 mandates for pressurized staircases, travel distances, fire doors, hood suppression, addressable alarms, wet risers, sprinklers, and fire-tender loops. Our banquet hall construction company and hospitality EPC contractor embed fire-stopping and mock drills early so turnkey luxury hotel and resort construction contractors India clear Fire NOC and occupancy checks smoothly.",
  },
  {
    question:
      "What contract models and pre-opening coordination support do you offer hospitality owners?",
    answer:
      "Aamira executes design-build turnkey EPC, civil packages, core-and-shell plus fit-out, and PMC models. During pre-opening, our hotel construction company India desk manages FF&E lift protection, snag closure, testing logs, as-built drawings, and O&M binders—proving why column-free banquet hall and acoustic guestroom builders and a banquet hall construction company speed up guest launch.",
  },
];

const REAL_PROOF = [
  {
    project: "The Grand Dreams (GD Hotel)",
    location: "Kapashera, New Delhi",
    client: "AroraCrest Holdings",
    status: "Ongoing",
    relevance:
      "Flagship luxury hotel execution proving live delivery as a hotel construction company India, banquet hall construction company, and hospitality EPC contractor.",
  },
  {
    project: "RS Healthcare (UG+6 & G+5)",
    location: "Aurangabad & Dehri-on-Son, Bihar",
    client: "RS Healthcare",
    status: "Completed / Ongoing",
    relevance:
      "Multi-storey RCC and heavy MEP coordination directly supporting turnkey luxury hotel and resort construction contractors India.",
  },
  {
    project: "Shalyam Hospital (G+3)",
    location: "Gopalganj, Bihar",
    client: "Shalyam Hospital",
    status: "Completed",
    relevance:
      "Hygiene, air-handling, and finish rigor mirroring column-free banquet hall and acoustic guestroom builders.",
  },
  {
    project: "FM2 Industrial Flooring & Polish",
    location: "Ghaziabad, Uttar Pradesh",
    client: "LM Steel",
    status: "Completed",
    relevance:
      "Laser-screed flatness discipline applied by our banquet hall construction company and hospitality EPC contractor to ballroom floors.",
  },
  {
    project: "100mm DI Water Pipeline (JJM)",
    location: "Faridabad, Haryana",
    client: "Sarvo Technologies",
    status: "Completed",
    relevance:
      "External utility trunk-lines trusted by turnkey luxury hotel and resort construction contractors India and a hotel construction company India.",
  },
  {
    project: "Seth MR Jaipuriya School & HSBC Vault",
    location: "Lucknow & New Delhi",
    client: "Raj Wood Interior",
    status: "Completed",
    relevance:
      "Institutional plumbing plus fortified vault precision backing column-free banquet hall and acoustic guestroom builders across India.",
  },
];

export default function HotelsHospitalityConstructionPage() {
  const jsonLdData = [
    breadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "Our Services", path: "/our-services" },
      {
        name: "Hotels & Hospitality Construction",
        path: PAGE_PATH,
      },
    ]),
    serviceJsonLd({
      name: "Hotels, Resorts & Banquet Hall Construction",
      description: SEO_DESCRIPTION,
      path: PAGE_PATH,
      image: HERO_IMAGE,
      category: "Hospitality & Banquet EPC Construction",
      keywords: TARGET_KEYWORDS,
    }),
    faqJsonLd(FAQS),
  ];

  return (
    <>
      <JsonLd data={jsonLdData} />

      {/* 1. FULL-BLEED DARK EDITORIAL HERO WITH GD HOTEL KAPASHERA SPOTLIGHT */}
      <section className="relative overflow-hidden bg-[#061124] text-white">
        <div className="absolute inset-0">
          <ArchitecturalFrame
            src={HERO_IMAGE}
            alt="Luxury hotel construction and grand banquet hall interior crafted by Aamira Infraventure in India"
            className="h-full w-full"
            sizes="100vw"
            priority
          />
          <div className="card-scrim absolute inset-0" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#061124]/95 via-[#061124]/80 to-[#061124]/50" />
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
              Hotels &amp; Hospitality Construction
            </span>
          </nav>

          <div className="grid items-end gap-10 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#d4af37]/40 bg-[#d4af37]/10 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#e6c86b]">
                <Sparkles className="h-3.5 w-3.5 text-[#d4af37]" />
                Luxury Hospitality &amp; Guest-Experience Engineering
              </div>

              <h1 className="font-display text-3xl font-semibold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-[3.4rem]">
                Hotel Construction Company India &amp;{" "}
                <span className="text-[#e6c86b]">Hospitality EPC</span>{" "}
                Specialists
              </h1>

              <p className="max-w-2xl text-sm leading-relaxed text-slate-200 sm:text-base lg:text-lg">
                From urban business hotels to sprawling wedding venues, Aamira
                Infraventure serves as a dedicated{" "}
                
                  hotel construction company India
                {" "}
                and full-scope{" "}
                
                  hospitality EPC contractor
                
                . Our 50+ member engineering and skilled site workforce builds
                quiet suites, dramatic pre-function lobbies, and resilient
                back-of-house engines with the precision expected from a trusted{" "}
                
                  banquet hall construction company
                
                .
              </p>

              <p className="max-w-2xl text-sm leading-relaxed text-slate-300">
                Led by Founder &amp; Director {COMPANY.leadership.name} (
                {COMPANY.leadership.experience} civil and PEB experience), we
                operate as{" "}
                
                  turnkey luxury hotel and resort construction contractors India
                {" "}
                and proven{" "}
                
                  column-free banquet hall and acoustic guestroom builders
                {" "}
                across Delhi NCR and Pan-India.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link
                  href="#hospitality-quote"
                  className="inline-flex items-center gap-2 rounded-full bg-[#d4af37] px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-[#061124] shadow-lg shadow-[#d4af37]/20 transition-transform hover:scale-[1.02]"
                >
                  Request Hospitality Proposal
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/our-projects"
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/5 px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:border-[#d4af37] hover:text-[#e6c86b]"
                >
                  View Portfolio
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

            {/* GD Hotel Kapashera Editorial Spotlight Card */}
            <aside className="rounded-3xl border border-[#d4af37]/35 bg-[#0b2249]/85 p-6 shadow-2xl backdrop-blur-md sm:p-8 lg:col-span-5">
              <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-4">
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#e6c86b]">
                  Active Flagship Spotlight
                </span>
                <span className="rounded-full border border-[#d4af37]/40 bg-[#d4af37]/15 px-3 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#e6c86b]">
                  Ongoing
                </span>
              </div>
              <h2 className="mt-4 font-display text-2xl font-semibold text-white">
                The Grand Dreams — GD Hotel
              </h2>
              <p className="mt-1 flex items-center gap-1.5 text-xs text-slate-300">
                <MapPin className="h-3.5 w-3.5 text-[#d4af37]" />
                Kapashera, New Delhi &middot; Client: AroraCrest Holdings
              </p>
              <p className="mt-4 text-xs leading-relaxed text-slate-200 sm:text-sm">
                As the appointed{" "}
                
                  hotel construction company India
                {" "}
                team and{" "}
                
                  banquet hall construction company
                {" "}
                partner on this landmark Delhi NCR hospitality asset, Aamira
                Infraventure unites structural precision, acoustic zoning, and
                turnkey finishing governance. Every slab pour, shaft detail, and
                waterproofing membrane reflects our standards as a{" "}
                
                  hospitality EPC contractor
                
                .
              </p>
              <div className="mt-5 grid grid-cols-2 gap-3 border-t border-white/10 pt-4 text-xs">
                <div>
                  <span className="block text-[10px] uppercase tracking-wider text-slate-400">
                    Corporate HQ
                  </span>
                  <span className="font-semibold text-white">
                    Ansal's Corporate Plaza, Palam Vihar, Gurugram
                  </span>
                </div>
                <div>
                  <span className="block text-[10px] uppercase tracking-wider text-slate-400">
                    Legacy &amp; CIN
                  </span>
                  <span className="font-semibold text-white">
                    Est. 2018 &middot; 50+ Team
                  </span>
                </div>
              </div>
              <p className="mt-3 text-[11px] text-slate-400">
                CIN: {COMPANY.cin} &middot; {COMPANY.heritageNote}
              </p>
            </aside>
          </div>
        </div>
      </section>

      {/* 2. EXECUTIVE POSITIONING & REAL CROSS-SECTOR PROOF (CREAM) */}
      <section className="bg-[#f8f7f3] py-16 text-[#0f172a] sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <GsapReveal className="grid gap-10 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-5">
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#9a6e04]">
                Guest-Experience Engineering
              </span>
              <h2 className="font-display text-3xl font-semibold leading-tight text-[#0b2249] sm:text-4xl">
                Built for Silence, Grand Volume &amp; Decades of Occupancy
              </h2>
              <BlueprintRule />
              <p className="text-sm leading-relaxed text-slate-700 sm:text-base">
                Hotels and banquet destinations suffer whenever structural
                vibration, bathroom seepage, kitchen odours, or noisy corridors
                disrupt a guest&rsquo;s stay. Partnering with a specialized{" "}
                hotel construction company India and{" "}
                hospitality EPC contractor protects room rates
                from opening day onward.
              </p>
              <p className="text-sm leading-relaxed text-slate-700 sm:text-base">
                Evolved from MR Infratech Projects (Est. 2018) into Aamira
                Infraventure Private Limited, we deliver civil, steel, acoustic,
                and MEP precision. Whether you need a{" "}
                banquet hall construction company for a wedding
                complex or{" "}
                
                  turnkey luxury hotel and resort construction contractors India
                {" "}
                for a destination asset,{" "}
                
                  column-free banquet hall and acoustic guestroom builders
                {" "}
                keep structural spans and calm suites in harmony.
              </p>
              <p className="text-sm leading-relaxed text-slate-700 sm:text-base">
                Across India, investors rely on{" "}
                
                  turnkey luxury hotel and resort construction contractors India
                {" "}
                who unify mock-ups, commercial kitchens, and fire compliance.
                Every{" "}
                
                  column-free banquet hall and acoustic guestroom builders
                {" "}
                detail executed by our{" "}
                banquet hall construction company,{" "}
                hospitality EPC contractor, and{" "}
                hotel construction company India desk is
                audited pre-pour.
              </p>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
              <div className="rounded-2xl border border-[#e2dfd7] bg-white p-6 shadow-sm">
                <Volume2 className="h-6 w-6 text-[#9a6e04]" />
                <h3 className="mt-4 font-display text-lg font-semibold text-[#0b2249]">
                  Acoustic Calmness First
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-600 sm:text-sm">
                  Peaceful sleep drives repeat bookings and online ratings. Our{" "}
                  
                    column-free banquet hall and acoustic guestroom builders
                  {" "}
                  eliminate flanking paths around conduits, doors, operable
                  walls, and drainage stacks so every suite performs as calmly
                  as an acoustic studio.
                </p>
              </div>
              <div className="rounded-2xl border border-[#e2dfd7] bg-white p-6 shadow-sm">
                <Layers className="h-6 w-6 text-[#9a6e04]" />
                <h3 className="mt-4 font-display text-lg font-semibold text-[#0b2249]">
                  Unobstructed Event Volume
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-600 sm:text-sm">
                  Wedding planners prize clear sightlines without intrusive
                  columns. As a{" "}
                  banquet hall construction company and{" "}
                  
                    column-free banquet hall and acoustic guestroom builders
                  
                  , we deliver transfer girders, PT slabs, and steel trusses
                  tailored by{" "}
                  
                    turnkey luxury hotel and resort construction contractors
                    India
                  {" "}
                  and our hospitality EPC contractor.
                </p>
              </div>
              <div className="rounded-2xl border border-[#e2dfd7] bg-white p-6 shadow-sm">
                <Droplets className="h-6 w-6 text-[#9a6e04]" />
                <h3 className="mt-4 font-display text-lg font-semibold text-[#0b2249]">
                  Zero-Leak Wet Cores
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-600 sm:text-sm">
                  High turnover bathrooms punish weak waterproofing rapidly. Every{" "}
                  hotel construction company India project we
                  deliver enforces coving, puddle-flange sealing, and a 72-hour
                  flood test witnessed by our{" "}
                  hospitality EPC contractor,{" "}
                  
                    column-free banquet hall and acoustic guestroom builders
                  
                  , and banquet hall construction company{" "}
                  supervisors.
                </p>
              </div>
              <div className="rounded-2xl border border-[#e2dfd7] bg-white p-6 shadow-sm">
                <ShieldCheck className="h-6 w-6 text-[#9a6e04]" />
                <h3 className="mt-4 font-display text-lg font-semibold text-[#0b2249]">
                  Single-Point Turnkey Control
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-600 sm:text-sm">
                  Owners save months when{" "}
                  
                    turnkey luxury hotel and resort construction contractors
                    India
                  {" "}
                  integrate civil framing, VRV/chiller MEP, grease traps, and
                  FF&amp;E readiness inside one schedule overseen by{" "}
                  
                    column-free banquet hall and acoustic guestroom builders
                  {" "}
                  and a banquet hall construction company.
                </p>
              </div>
            </div>
          </GsapReveal>

          {/* Editorial Narrative Strip + Real Portfolio Credentials */}
          <div className="mt-14 rounded-3xl border border-[#e2dfd7] bg-white p-6 shadow-sm sm:p-10">
            <div className="grid gap-8 lg:grid-cols-12">
              <div className="space-y-4 lg:col-span-5">
                <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#9a6e04]">
                  Verified Execution Record
                </span>
                <h3 className="font-display text-2xl font-semibold text-[#0b2249]">
                  Real Aamira Projects Backing Every Hospitality Commitment
                </h3>
                <p className="text-xs leading-relaxed text-slate-600 sm:text-sm">
                  Unlike speculative brokers, Aamira Infraventure demonstrates
                  live field leadership across hotels, multi-specialty
                  hospitals, precision industrial floors, utility pipelines, and
                  fortified bank vaults. That multi-sector engineering bench
                  strengthens our work as a{" "}
                  hotel construction company India and
                  disciplined hospitality EPC contractor.
                </p>
                <p className="text-xs leading-relaxed text-slate-600 sm:text-sm">
                  Hospital wet-core standards, institutional plumbing discipline,
                  and laser-screed flatness translate cleanly when{" "}
                  
                    turnkey luxury hotel and resort construction contractors
                    India
                  {" "}
                  build demanding five-star assets. It is also why owners engage
                  Aamira as their{" "}
                  banquet hall construction company and
                  reliable{" "}
                  
                    column-free banquet hall and acoustic guestroom builders
                  {" "}
                  across India.
                </p>
              </div>
              <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
                {REAL_PROOF.map((item) => (
                  <div
                    key={item.project}
                    className="rounded-2xl border border-[#e2dfd7] bg-[#f8f7f3] p-4"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <h4 className="font-display text-sm font-semibold text-[#0b2249]">
                        {item.project}
                      </h4>
                      <span className="shrink-0 rounded-full bg-[#0b2249] px-2.5 py-0.5 text-[10px] font-semibold text-[#e6c86b]">
                        {item.status}
                      </span>
                    </div>
                    <p className="mt-1 text-[11px] font-medium text-[#9a6e04]">
                      {item.location} &middot; {item.client}
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-slate-600">
                      {item.relevance}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            <div className="rounded-2xl border border-[#e2dfd7] bg-white p-6">
              <h4 className="font-display text-base font-semibold text-[#0b2249]">
                Urban Business Hotels &amp; Boutique Keys
              </h4>
              <p className="mt-2 text-xs leading-relaxed text-slate-600 sm:text-sm">
                Tight city plots require silent piling, compact shafts, and
                acoustic glazing. As a{" "}
                hotel construction company India, we coordinate
                setbacks and basement ramps while acting as a{" "}
                hospitality EPC contractor,{" "}
                banquet hall construction company, and{" "}
                
                  turnkey luxury hotel and resort construction contractors India
                {" "}
                team aligned with{" "}
                
                  column-free banquet hall and acoustic guestroom builders
                
                .
              </p>
            </div>
            <div className="rounded-2xl border border-[#e2dfd7] bg-white p-6">
              <h4 className="font-display text-base font-semibold text-[#0b2249]">
                Signature Wedding &amp; Convention Banquets
              </h4>
              <p className="mt-2 text-xs leading-relaxed text-slate-600 sm:text-sm">
                Wedding revenue relies on soaring foyers, bridal suites, heavy
                catering bays, and quiet ballrooms. Our{" "}
                banquet hall construction company equips{" "}
                
                  column-free banquet hall and acoustic guestroom builders
                {" "}
                plus hospitality EPC contractor crews to run
                concurrent events for a{" "}
                hotel construction company India and{" "}
                
                  turnkey luxury hotel and resort construction contractors India
                
                .
              </p>
            </div>
            <div className="rounded-2xl border border-[#e2dfd7] bg-white p-6">
              <h4 className="font-display text-base font-semibold text-[#0b2249]">
                Destination Resorts &amp; Wellness Retreats
              </h4>
              <p className="mt-2 text-xs leading-relaxed text-slate-600 sm:text-sm">
                Resort estates demand site grading, rainwater recharge, STP
                reuse, and climate-tuned villas. Experienced{" "}
                
                  turnkey luxury hotel and resort construction contractors India
                {" "}
                partner with a{" "}
                banquet hall construction company,{" "}
                hotel construction company India, and{" "}
                
                  column-free banquet hall and acoustic guestroom builders
                {" "}
                under one hospitality EPC contractor.
              </p>
            </div>
          </div>
        </div>
      </section>

      <GoldSwooshDivider />

      {/* 3. ACOUSTIC STC INSULATION RATING TABLE (DARK NAVY) */}
      <section
        id="acoustic-stc-matrix"
        className="bg-[#0b2249] py-16 text-white sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <GsapReveal className="max-w-3xl space-y-4">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#d4af37]/40 bg-[#d4af37]/10 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#e6c86b]">
              <Volume2 className="h-3.5 w-3.5 text-[#d4af37]" />
              Acoustic Design Benchmark
            </span>
            <h2 className="font-display text-3xl font-semibold text-white sm:text-4xl">
              Acoustic STC Insulation Rating Table for Hospitality Assets
            </h2>
            <p className="text-sm leading-relaxed text-slate-200 sm:text-base">
              Sound isolation is won in detailing, not brochures. Every{" "}
              
                hotel construction company India
              {" "}
              knows that a single unsealed junction box or undercut door lowers
              room privacy dramatically. Below is the engineering reference
              matrix our{" "}
              
                hospitality EPC contractor
              {" "}
              supervisors apply alongside specialist acoustic consultants so{" "}
              
                column-free banquet hall and acoustic guestroom builders
              {" "}
              hit demanding operator sleep criteria across India.
            </p>
          </GsapReveal>

          <div className="mt-10 overflow-x-auto rounded-3xl border border-[#d4af37]/30 bg-[#061124]/90 shadow-2xl">
            <table className="w-full min-w-[820px] text-left text-sm">
              <thead>
                <tr className="border-b border-[#d4af37]/30 bg-[#0b2249]/80 text-[11px] uppercase tracking-[0.16em] text-[#e6c86b]">
                  <th className="px-6 py-4 font-semibold">Building Assembly</th>
                  <th className="px-5 py-4 font-semibold">Target Rating</th>
                  <th className="px-6 py-4 font-semibold">
                    Recommended Structural &amp; Acoustic Build-Up
                  </th>
                  <th className="px-6 py-4 font-semibold">
                    Field QA &amp; Site Supervision Note
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {ACOUSTIC_ROWS.map((row) => (
                  <tr
                    key={row.assembly}
                    className="align-top transition-colors hover:bg-white/[0.03]"
                  >
                    <td className="px-6 py-5 font-display text-sm font-semibold text-white">
                      {row.assembly}
                    </td>
                    <td className="px-5 py-5">
                      <span className="inline-block whitespace-nowrap rounded-full border border-[#d4af37]/45 bg-[#d4af37]/15 px-3 py-1 text-xs font-bold text-[#e6c86b]">
                        {row.target}
                      </span>
                    </td>
                    <td className="px-6 py-5 text-xs leading-relaxed text-slate-200 sm:text-sm">
                      {row.construction}
                    </td>
                    <td className="px-6 py-5 text-xs leading-relaxed text-slate-300">
                      {row.note}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-white/15 bg-[#061124]/70 p-6">
              <h3 className="font-display text-lg font-semibold text-[#e6c86b]">
                Eliminating Flanking Paths &amp; Junction Leaks
              </h3>
              <p className="mt-3 text-xs leading-relaxed text-slate-200 sm:text-sm">
                Heavy walls fail when flanking noise slips through ceilings,
                back-to-back outlets, or mullions. Our{" "}
                banquet hall construction company and{" "}
                hotel construction company India seal tracks,
                offset boxes, and add putty pads so{" "}
                
                  turnkey luxury hotel and resort construction contractors India
                {" "}
                and{" "}
                
                  column-free banquet hall and acoustic guestroom builders
                {" "}
                protect calm suites under{" "}
                hospitality EPC contractor oversight.
              </p>
            </div>
            <div className="rounded-2xl border border-white/15 bg-[#061124]/70 p-6">
              <h3 className="font-display text-lg font-semibold text-[#e6c86b]">
                Third-Party Field Testing Before Soft Opening
              </h3>
              <p className="mt-3 text-xs leading-relaxed text-slate-200 sm:text-sm">
                Lab ratings never replace site tests. Before bulk handover, our{" "}
                hospitality EPC contractor checks airborne
                isolation, impact tapping, divider seals, and HVAC curves with
                independent engineers. Because{" "}
                
                  column-free banquet hall and acoustic guestroom builders
                
                , a banquet hall construction company, and{" "}
                
                  turnkey luxury hotel and resort construction contractors India
                {" "}
                test early, our hotel construction company India{" "}
                closes leaks before opening.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. COLUMN-FREE BANQUET TRANSFER-GIRDER & PT-SLAB ENGINEERING BAND (DEEP NAVY BLUEPRINT) */}
      <section className="bg-blueprint-dark py-16 text-white sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <GsapReveal className="grid items-end gap-8 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-7">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#d4af37]/40 bg-[#d4af37]/10 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#e6c86b]">
                <Building2 className="h-3.5 w-3.5 text-[#d4af37]" />
                Structural Engineering Showcase
              </span>
              <h2 className="font-display text-3xl font-semibold leading-tight text-white sm:text-4xl">
                Column-Free Banquet Transfer-Girder &amp; PT-Slab Engineering
              </h2>
              <p className="text-sm leading-relaxed text-slate-200 sm:text-base">
                Grand ballrooms are the high-margin heart of Indian hospitality.
                Removing interior columns demands advanced structural framing
                that balances upper guestroom towers, hanging chandelier
                trusses, operable wall tracks, and seismic Zone-IV ductility
                under IS 1893 and IS 13920. As a specialist{" "}
                
                  banquet hall construction company
                {" "}
                and disciplined{" "}
                
                  hospitality EPC contractor
                
                , our{" "}
                
                  hotel construction company India
                {" "}
                desk coordinates structural consultants, PT vendors, and{" "}
                
                  column-free banquet hall and acoustic guestroom builders
                {" "}
                from schematic design.
              </p>
            </div>
            <div className="rounded-2xl border border-[#d4af37]/30 bg-[#0b2249]/75 p-5 lg:col-span-5">
              <p className="text-xs leading-relaxed text-slate-200 sm:text-sm">
                Whether framing a city tower or destination venue,{" "}
                
                  turnkey luxury hotel and resort construction contractors India
                {" "}
                check vibration frequencies so dance floors never shake beds.
                Our standing as{" "}
                
                  column-free banquet hall and acoustic guestroom builders
                {" "}
                and a{" "}
                
                  banquet hall construction company
                {" "}
                pairs stiffness, mass, and elastomeric isolation cleanly for{" "}
                
                  turnkey luxury hotel and resort construction contractors India
                
                .
              </p>
            </div>
          </GsapReveal>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {BANQUET_SYSTEMS.map((sys) => (
              <article
                key={sys.title}
                className="flex flex-col rounded-3xl border border-[#d4af37]/25 bg-[#0b2249]/65 p-7 shadow-xl"
              >
                <span className="inline-block w-fit rounded-full border border-[#d4af37]/40 bg-[#d4af37]/10 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#e6c86b]">
                  {sys.spec}
                </span>
                <h3 className="mt-4 font-display text-xl font-semibold text-white">
                  {sys.title}
                </h3>
                <p className="mt-2 text-xs font-semibold text-[#e6c86b]">
                  Ideal for: {sys.useCase}
                </p>
                <p className="mt-4 text-xs leading-relaxed text-slate-200 sm:text-sm">
                  {sys.body}
                </p>
              </article>
            ))}
          </div>

          <div className="mt-10 overflow-x-auto rounded-3xl border border-white/15 bg-[#061124]/90">
            <table className="w-full min-w-[760px] text-left text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-[#d4af37]/30 text-[11px] uppercase tracking-wider text-[#e6c86b]">
                  <th className="px-6 py-4">Engineering Parameter</th>
                  <th className="px-5 py-4">RCC Transfer Girder</th>
                  <th className="px-5 py-4">Composite Steel Truss</th>
                  <th className="px-5 py-4">Post-Tensioned (PT) Slab</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10 text-slate-200">
                <tr>
                  <td className="px-6 py-4 font-semibold text-white">
                    Primary Hospitality Strength
                  </td>
                  <td className="px-5 py-4">
                    High acoustic mass carrying upper guestroom walls cleanly
                  </td>
                  <td className="px-5 py-4">
                    Rapid shop-fabricated erection &amp; deep catwalk void space
                  </td>
                  <td className="px-5 py-4">
                    Minimal structural depth maximizing banquet clear height
                  </td>
                </tr>
                <tr>
                  <td className="px-6 py-4 font-semibold text-white">
                    Rigging &amp; Chandelier Loads
                  </td>
                  <td className="px-5 py-4">
                    Cast-in anchor plates &amp; threaded drop sleeves set pre-pour
                  </td>
                  <td className="px-5 py-4">
                    Direct bottom-chord clamp points for flexible event lighting
                  </td>
                  <td className="px-5 py-4">
                    Pre-mapped tendon exclusion zones preventing accidental core-drills
                  </td>
                </tr>
                <tr>
                  <td className="px-6 py-4 font-semibold text-white">
                    Fire-Protection Strategy
                  </td>
                  <td className="px-5 py-4">
                    Inherently high concrete cover fire-resistance under IS 456
                  </td>
                  <td className="px-5 py-4">
                    Intumescent coating or vermiculite board encasement
                  </td>
                  <td className="px-5 py-4">
                    Code-compliant concrete cover to prestressing ducts/tendons
                  </td>
                </tr>
                <tr>
                  <td className="px-6 py-4 font-semibold text-white">
                    Execution Oversight Focus
                  </td>
                  <td className="px-5 py-4">
                    Multi-level shoring props, curing blankets &amp; congestion control by our hotel construction company India site leads
                  </td>
                  <td className="px-5 py-4">
                    Weld NDT checks, camber alignment &amp; crane-access staging by our banquet hall construction company team
                  </td>
                  <td className="px-5 py-4">
                    Jack calibration, elongation logs &amp; grouting QA supervised by our hospitality EPC contractor engineers
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <p className="rounded-2xl border border-white/10 bg-[#0b2249]/50 p-6 text-xs leading-relaxed text-slate-200 sm:text-sm">
              Pre-function foyers, bridal stairs, and mezzanines demand tight
              deflection control where glass meets slab edges. As{" "}
              
                column-free banquet hall and acoustic guestroom builders
              
              , we calculate camber so operable tracks glide cleanly. Every{" "}
              hotel construction company India brief also
              verifies crane reach with a{" "}
              banquet hall construction company and{" "}
              
                turnkey luxury hotel and resort construction contractors India
              
              .
            </p>
            <p className="rounded-2xl border border-white/10 bg-[#0b2249]/50 p-6 text-xs leading-relaxed text-slate-200 sm:text-sm">
              Seismic safety balances shear walls symmetrically around ballroom
              voids. Early alignment among{" "}
              
                turnkey luxury hotel and resort construction contractors India
              
              , our banquet hall construction company,{" "}
              
                column-free banquet hall and acoustic guestroom builders
              
              , and our hospitality EPC contractor delivers
              open halls for every{" "}
              hotel construction company India client.
            </p>
          </div>
        </div>
      </section>

      <GoldSwooshDivider dark />

      {/* 5. MOCK-UP GUESTROOM APPROVAL SEQUENCE — 5-STEP HORIZONTAL STRIP (CREAM) */}
      <section className="bg-[#f8f7f3] py-16 text-[#0f172a] sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <GsapReveal className="max-w-3xl space-y-4">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#9a6e04]">
              <ClipboardCheck className="h-4 w-4" />
              Zero-Rework Quality Gate
            </span>
            <h2 className="font-display text-3xl font-semibold text-[#0b2249] sm:text-4xl">
              5-Step Mock-Up Guestroom Approval Sequence
            </h2>
            <p className="text-sm leading-relaxed text-slate-700 sm:text-base">
              In multi-floor hospitality builds, multiplying a tiny bathroom or
              headboard error across dozens of rooms destroys schedules and
              margins. Every disciplined{" "}
              hotel construction company India completes one
              full-scale model suite before authorizing repetitive floor
              fit-outs. Below is the horizontal approval strip our{" "}
              hospitality EPC contractor managers run with
              brand designers and owners so{" "}
              
                turnkey luxury hotel and resort construction contractors India
              {" "}
              scale finishes cleanly the very first time.
            </p>
          </GsapReveal>

          {/* Horizontal 5-step strip */}
          <div className="mt-10 grid gap-4 md:grid-cols-5">
            {MOCKUP_STEPS.map((item, idx) => (
              <div
                key={item.step}
                className="relative flex flex-col justify-between rounded-2xl border border-[#e2dfd7] bg-white p-5 shadow-sm transition-transform hover:-translate-y-0.5"
              >
                <div>
                  <div className="flex items-center justify-between border-b border-[#e2dfd7] pb-3">
                    <span className="font-display text-2xl font-bold text-[#9a6e04]">
                      {item.step}
                    </span>
                    <span className="rounded-full bg-[#0b2249]/5 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#0b2249]">
                      {idx < 4 ? "Gate →" : "Freeze ✓"}
                    </span>
                  </div>
                  <p className="mt-3 text-[11px] font-bold uppercase tracking-wider text-[#9a6e04]">
                    {item.phase}
                  </p>
                  <h3 className="mt-1 font-display text-base font-semibold leading-snug text-[#0b2249]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-xs leading-relaxed text-slate-600">
                    {item.summary}
                  </p>
                </div>
                <div className="mt-4 rounded-xl border border-[#d4af37]/35 bg-[#f8f7f3] p-3 text-[11px] leading-snug text-[#0b2249]">
                  {item.gate}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            <div className="rounded-2xl border border-[#e2dfd7] bg-white p-6">
              <h3 className="font-display text-base font-semibold text-[#0b2249]">
                Why Mock-Ups Protect Procurement Budgets
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-600 sm:text-sm">
                Marble, grout, brass, and LEDs look different on site than in
                trays. Freezing finishes inside one room protects{" "}
                
                  turnkey luxury hotel and resort construction contractors India
                {" "}
                procurement before bulk orders. Our{" "}
                banquet hall construction company and{" "}
                
                  column-free banquet hall and acoustic guestroom builders
                {" "}
                apply the same gate across public bays for a{" "}
                hotel construction company India.
              </p>
            </div>
            <div className="rounded-2xl border border-[#e2dfd7] bg-white p-6">
              <h3 className="font-display text-base font-semibold text-[#0b2249]">
                Ergonomics, Accessibility &amp; Housekeeping Tests
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-600 sm:text-sm">
                Operators test linen carts, shower swings, turning radii, and
                hot-water response inside Step 04. Our{" "}
                hospitality EPC contractor works with{" "}
                
                  column-free banquet hall and acoustic guestroom builders
                
                , banquet hall construction company leads, and{" "}
                
                  turnkey luxury hotel and resort construction contractors India
                {" "}
                so every key meets accessibility norms cleanly.
              </p>
            </div>
            <div className="rounded-2xl border border-[#e2dfd7] bg-white p-6">
              <h3 className="font-display text-base font-semibold text-[#0b2249]">
                Accelerating Typical-Floor Repeat Speed
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-600 sm:text-sm">
                Once Step 05 seals the golden room, staggered trade trains move
                smoothly floor by floor. This rhythm lets a{" "}
                hotel construction company India,{" "}
                hospitality EPC contractor,{" "}
                banquet hall construction company, and{" "}
                
                  turnkey luxury hotel and resort construction contractors India
                {" "}
                hit firm pre-opening targets.
              </p>
            </div>
          </div>

          <div className="mt-8 rounded-2xl border border-[#0b2249]/10 bg-white p-6 text-xs leading-relaxed text-slate-700 sm:p-8 sm:text-sm">
            Beyond standard guestrooms, we apply the same mock-up rigor to one
            corner suite, one accessible bathroom, and one lift-lobby bay. For
            properties pairing a tower with event podiums,{" "}
            
              column-free banquet hall and acoustic guestroom builders
            {" "}
            and our banquet hall construction company test
            stone-to-carpet dividers, ceiling coves, and operable wall pockets
            early. Doing so lets a hospitality EPC contractor,{" "}
            hotel construction company India, and{" "}
            
              turnkey luxury hotel and resort construction contractors India
            {" "}
            spot glare, drafts, or FCU hum before bulk scaling.
          </div>

          {/* Hospitality Construction Governance Strip */}
          <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-2xl border border-[#e2dfd7] bg-white p-5">
              <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#9a6e04]">
                Discipline 01 · Structure
              </span>
              <h4 className="mt-1 font-display text-sm font-semibold text-[#0b2249]">
                IS 1893 Seismic Ballroom Framing
              </h4>
              <p className="mt-2 text-xs leading-relaxed text-slate-600">
                Ductile Zone-IV frames checked by a{" "}
                banquet hall construction company and{" "}
                
                  column-free banquet hall and acoustic guestroom builders
                {" "}
                for vibration-free suites above grand event halls.
              </p>
            </div>
            <div className="rounded-2xl border border-[#e2dfd7] bg-white p-5">
              <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#9a6e04]">
                Discipline 02 · Acoustics
              </span>
              <h4 className="mt-1 font-display text-sm font-semibold text-[#0b2249]">
                Field-Verified STC Sleep Zones
              </h4>
              <p className="mt-2 text-xs leading-relaxed text-slate-600">
                Partition seals and door gaskets audited by{" "}
                
                  column-free banquet hall and acoustic guestroom builders
                {" "}
                and{" "}
                
                  turnkey luxury hotel and resort construction contractors India
                {" "}
                across every floor plate.
              </p>
            </div>
            <div className="rounded-2xl border border-[#e2dfd7] bg-white p-5">
              <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#9a6e04]">
                Discipline 03 · Waterproofing
              </span>
              <h4 className="mt-1 font-display text-sm font-semibold text-[#0b2249]">
                72-Hour Flood-Test Sign-Off
              </h4>
              <p className="mt-2 text-xs leading-relaxed text-slate-600">
                Every wet core executed by our{" "}
                hotel construction company India and{" "}
                hospitality EPC contractor clears standing
                ponding tests before marble finishes start.
              </p>
            </div>
            <div className="rounded-2xl border border-[#e2dfd7] bg-white p-5">
              <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#9a6e04]">
                Discipline 04 · Pre-Opening
              </span>
              <h4 className="mt-1 font-display text-sm font-semibold text-[#0b2249]">
                Snag-Free Brand Launch Pack
              </h4>
              <p className="mt-2 text-xs leading-relaxed text-slate-600">
                Digital O&amp;M binders and attic stock handed over by{" "}
                
                  turnkey luxury hotel and resort construction contractors India
                {" "}
                and a banquet hall construction company.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. BACK-OF-HOUSE KITCHEN, LAUNDRY, EXHAUST & GREASE-TRAP ZONING GUIDE (DARK) */}
      <section className="bg-[#061124] py-16 text-white sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <GsapReveal className="max-w-3xl space-y-4">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#d4af37]/40 bg-[#d4af37]/10 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#e6c86b]">
              Heart-of-House Civil &amp; Utility Zoning
            </span>
            <h2 className="font-display text-3xl font-semibold text-white sm:text-4xl">
              Back-of-House Kitchen, Laundry, Exhaust &amp; Grease-Trap Guide
            </h2>
            <p className="text-sm leading-relaxed text-slate-200 sm:text-base">
              Guests admire crystal lobbies, yet smooth five-star service lives
              entirely behind swinging steel doors. Every veteran{" "}
              
                banquet hall construction company
              {" "}
              knows that undersized hot kitchens, leaking dishwash drains, or
              poorly routed exhaust hoods cripple wedding turnover. Our{" "}
              
                hospitality EPC contractor
              {" "}
              teams design heart-of-house civil zones strictly separated from
              guest corridors so{" "}
              
                hotel construction company India
              {" "}
              properties stay spotless, safe, and odour-free.
            </p>
          </GsapReveal>

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {BOH_ZONES.map((zone) => {
              const Icon = zone.icon;
              return (
                <article
                  key={zone.title}
                  className="rounded-3xl border border-[#d4af37]/25 bg-[#0b2249]/65 p-7"
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#d4af37]/40 bg-[#d4af37]/10 text-[#e6c86b]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#e6c86b]">
                      {zone.tag}
                    </span>
                  </div>
                  <h3 className="mt-5 font-display text-xl font-semibold text-white">
                    {zone.title}
                  </h3>
                  <ul className="mt-4 space-y-3">
                    {zone.points.map((pt) => (
                      <li
                        key={pt}
                        className="flex items-start gap-2.5 text-xs leading-relaxed text-slate-200 sm:text-sm"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#d4af37]" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>

          <div className="mt-10 rounded-3xl border border-[#d4af37]/30 bg-[#0b2249]/40 p-6 sm:p-8">
            <h3 className="font-display text-xl font-semibold text-[#e6c86b]">
              Service Corridors, Cold-Garbage Rooms &amp; Loading-Dock Separation
            </h3>
            <div className="mt-4 grid gap-6 md:grid-cols-2">
              <div className="space-y-2">
                <p className="text-xs leading-relaxed text-slate-200 sm:text-sm">
                  Service flow protects luxury ambiance during check-ins and
                  baraat arrivals. Our{" "}
                  hotel construction company India places
                  receiving docks, bulk stores, chilled garbage rooms, and staff
                  lockers along perimeter lanes linked straight to freight lifts
                  for{" "}
                  
                    turnkey luxury hotel and resort construction contractors
                    India
                  
                  .
                </p>
                <p className="text-xs leading-relaxed text-slate-200 sm:text-sm">
                  Early alignment lets our{" "}
                  
                    column-free banquet hall and acoustic guestroom builders
                  {" "}
                  and{" "}
                  
                    turnkey luxury hotel and resort construction contractors
                    India
                  {" "}
                  avoid post-pour coring around kitchens.
                </p>
              </div>
              <p className="text-xs leading-relaxed text-slate-200 sm:text-sm">
                Equally critical, exhaust chimneys, ecology-unit maintenance
                catwalks, and grease-trap de-sludging access must be engineered
                around long-term operator crews rather than squeezed into spare
                corners. Coordinating stainless kitchen equipment drawings early
                allows our banquet hall construction company{" "}
                and{" "}
                
                  column-free banquet hall and acoustic guestroom builders
                {" "}
                to cast floor-drain slopes, gas trenches, and ceiling hook
                points accurately once—eliminating noisy jackhammering after a
                 hospitality EPC contractor completes adjacent
                finished dining halls.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 7. 72-HOUR WET-CORE PONDING & VRV/CHILLER MEP SPEC CARDS (CREAM) */}
      <section className="bg-[#f8f7f3] py-16 text-[#0f172a] sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <GsapReveal className="max-w-3xl space-y-4">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#9a6e04]">
              MEP Resilience &amp; Waterproofing Specs
            </span>
            <h2 className="font-display text-3xl font-semibold text-[#0b2249] sm:text-4xl">
              72-Hour Wet-Core Ponding &amp; VRV/Chiller MEP Specification Cards
            </h2>
            <p className="text-sm leading-relaxed text-slate-700 sm:text-base">
              Mechanical, electrical, plumbing, and waterproofing systems govern
              nearly half the lifecycle operating cost of a hotel. By uniting
              civil trades and utility engineering inside one{" "}
              hospitality EPC contractor model, Aamira ensures
              pipe slopes, shaft sizes, riser accessibility, and chiller plant
              acoustics never conflict on site. Every{" "}
              hotel construction company India owner gains
              documented hold-point proof designed for long-term asset value.
            </p>
          </GsapReveal>

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {WETCORE_MEP_CARDS.map((card) => (
              <article
                key={card.category}
                className="rounded-3xl border border-[#e2dfd7] bg-white p-7 shadow-sm"
              >
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#9a6e04]">
                  {card.subtitle}
                </p>
                <h3 className="mt-1.5 font-display text-xl font-semibold text-[#0b2249]">
                  {card.category}
                </h3>
                <p className="mt-3 text-xs leading-relaxed text-slate-600 sm:text-sm">
                  {card.description}
                </p>
                <ul className="mt-5 space-y-2.5 border-t border-[#e2dfd7] pt-4">
                  {card.items.map((item) => (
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

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-[#e2dfd7] bg-white p-6">
              <h3 className="font-display text-lg font-semibold text-[#0b2249]">
                Low-Voltage Automation, BMS &amp; Guestroom Energy Control
              </h3>
              <p className="mt-2.5 text-xs leading-relaxed text-slate-600 sm:text-sm">
                Modern hotels rely on BMS setbacks, CCTV, voice evacuation, and
                corridor Wi-Fi conduits. Our{" "}
                
                  turnkey luxury hotel and resort construction contractors India
                {" "}
                isolate ELV trays from power feeders while a{" "}
                banquet hall construction company,{" "}
                hotel construction company India, and{" "}
                hospitality EPC contractor keep dome panels
                serviceable alongside{" "}
                
                  column-free banquet hall and acoustic guestroom builders
                
                .
              </p>
            </div>
            <div className="rounded-2xl border border-[#e2dfd7] bg-white p-6">
              <h3 className="font-display text-lg font-semibold text-[#0b2249]">
                Pressure Testing, Flushing &amp; Commissioning Records
              </h3>
              <p className="mt-2.5 text-xs leading-relaxed text-slate-600 sm:text-sm">
                Concealing untested risers invites costly leaks. As a{" "}
                hotel construction company India, we log hydro
                holds, flushing checks, and air balancing before closing shafts.{" "}
                
                  Column-free banquet hall and acoustic guestroom builders
                
                , our banquet hall construction company, and{" "}
                
                  turnkey luxury hotel and resort construction contractors India
                {" "}
                confirm silent insulation under one{" "}
                hospitality EPC contractor.
              </p>
            </div>
          </div>
        </div>
      </section>

      <GoldSwooshDivider />

      {/* 8. PRE-OPENING FF&E COORDINATION & SNAG MATRIX (NAVY) */}
      <section className="bg-[#0b2249] py-16 text-white sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <GsapReveal className="max-w-3xl space-y-4">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#d4af37]/40 bg-[#d4af37]/10 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#e6c86b]">
              Soft-Opening Readiness
            </span>
            <h2 className="font-display text-3xl font-semibold text-white sm:text-4xl">
              Pre-Opening FF&amp;E Coordination &amp; Snag Closure Matrix
            </h2>
            <p className="text-sm leading-relaxed text-slate-200 sm:text-base">
              The final ninety days decide whether a hotel opens smoothly to
              five-star reviews or stumbles through rushed defects. Our{" "}
              
                hospitality EPC contractor
              {" "}
              desk runs a snag-closure matrix linking civil finishes directly to
              beds, drapes, and lighting delivered by{" "}
              
                turnkey luxury hotel and resort construction contractors India
              
              ,{" "}
              
                column-free banquet hall and acoustic guestroom builders
              
              , and our{" "}
              
                banquet hall construction company
              
              .
            </p>
          </GsapReveal>

          <div className="mt-10 overflow-x-auto rounded-3xl border border-[#d4af37]/30 bg-[#061124]/90 shadow-2xl">
            <table className="w-full min-w-[780px] text-left text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-[#d4af37]/30 bg-[#0b2249]/80 text-[11px] uppercase tracking-[0.16em] text-[#e6c86b]">
                  <th className="px-6 py-4 font-semibold">
                    Pre-Opening Workstream
                  </th>
                  <th className="px-6 py-4 font-semibold">
                    Civil &amp; MEP Readiness Prerequisite
                  </th>
                  <th className="px-6 py-4 font-semibold">
                    Snag-Free Acceptance Standard
                  </th>
                  <th className="px-6 py-4 font-semibold">Responsible Desk</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {FFE_SNAG_MATRIX.map((row) => (
                  <tr
                    key={row.stage}
                    className="align-top transition-colors hover:bg-white/[0.03]"
                  >
                    <td className="px-6 py-5 font-display text-sm font-semibold text-white">
                      {row.stage}
                    </td>
                    <td className="px-6 py-5 leading-relaxed text-slate-200">
                      {row.civilCheck}
                    </td>
                    <td className="px-6 py-5 leading-relaxed text-slate-300">
                      {row.snagCriteria}
                    </td>
                    <td className="px-6 py-5 text-xs font-semibold text-[#e6c86b]">
                      {row.owner}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-white/15 bg-[#061124]/70 p-6">
              <h3 className="font-display text-lg font-semibold text-[#e6c86b]">
                Protecting Completed Finishes During OS&amp;E Move-In
              </h3>
              <p className="mt-2.5 text-xs leading-relaxed text-slate-200 sm:text-sm">
                Moving beds, chairs, and ovens can scar finished marble rapidly.
                Our hotel construction company India keeps floor
                boards, lift pads, and gate logs active until final cleaning.
                Evening unloads let our{" "}
                banquet hall construction company,{" "}
                
                  column-free banquet hall and acoustic guestroom builders
                
                , and{" "}
                
                  turnkey luxury hotel and resort construction contractors India
                {" "}
                finish snag items cleanly.
              </p>
            </div>
            <div className="rounded-2xl border border-white/15 bg-[#061124]/70 p-6">
              <h3 className="font-display text-lg font-semibold text-[#e6c86b]">
                Room-by-Room Digital Handover &amp; Attic-Stock Binder
              </h3>
              <p className="mt-2.5 text-xs leading-relaxed text-slate-200 sm:text-sm">
                Chief engineers need valve tags, circuit maps, door-seal spares,
                and matched stone stored onsite.{" "}
                
                  Column-free banquet hall and acoustic guestroom builders
                {" "}
                deliver structured O&amp;M binders alongside our{" "}
                hospitality EPC contractor,{" "}
                banquet hall construction company, and{" "}
                
                  turnkey luxury hotel and resort construction contractors India
                {" "}
                desk.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 9. RESORT & DESTINATION WEDDING SITE PLANNING CONSIDERATIONS (CREAM) */}
      <section className="bg-[#f8f7f3] py-16 text-[#0f172a] sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <GsapReveal className="max-w-3xl space-y-4">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#9a6e04]">
              Masterplanning Beyond Four Walls
            </span>
            <h2 className="font-display text-3xl font-semibold text-[#0b2249] sm:text-4xl">
              Resort &amp; Destination Wedding Site Planning Considerations
            </h2>
            <p className="text-sm leading-relaxed text-slate-700 sm:text-base">
              Indian destination weddings and weekend resorts place seasonal
              surges on lawns, plazas, villas, and remote utility plants.
              Experienced{" "}
              
                turnkey luxury hotel and resort construction contractors India
              {" "}
              engineer drainage, acoustic buffers, marquee sleeves, and water
              resilience early. As a Pan-India{" "}
              hotel construction company India,{" "}
              hospitality EPC contractor,{" "}
              banquet hall construction company, and{" "}
              
                column-free banquet hall and acoustic guestroom builders
              {" "}
              partner, Aamira tailors every masterplan to local climate.
            </p>
          </GsapReveal>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {RESORT_POINTS.map((item) => (
              <article
                key={item.title}
                className="rounded-3xl border border-[#e2dfd7] bg-white p-7 shadow-sm"
              >
                <h3 className="font-display text-xl font-semibold text-[#0b2249]">
                  {item.title}
                </h3>
                <p className="mt-3 text-xs leading-relaxed text-slate-700 sm:text-sm">
                  {item.body}
                </p>
              </article>
            ))}
          </div>

          <div className="mt-10 rounded-3xl border border-[#0b2249]/15 bg-white p-6 shadow-sm sm:p-8">
            <div className="grid gap-8 lg:grid-cols-12">
              <div className="space-y-3 lg:col-span-8">
                <h3 className="font-display text-2xl font-semibold text-[#0b2249]">
                  Sustainable Lifecycle Engineering &amp; Total Cost of Ownership
                </h3>
                <p className="text-xs leading-relaxed text-slate-700 sm:text-sm">
                  High-efficiency envelopes, shaded colonnades, solar hot-water
                  arrays, low-VOC guestroom finishes, and rainwater recharge
                  systems lower utility outlays while aligning hospitality assets
                  with green-building expectations. As a thoughtful{" "}
                  hospitality EPC contractor and{" "}
                  hotel construction company India, Aamira
                  measures every facade and MEP option against Total Cost of
                  Ownership rather than lowest initial price. Paired with our{" "}
                  banquet hall construction company,{" "}
                  
                    turnkey luxury hotel and resort construction contractors
                    India
                  
                  , and{" "}
                  
                    column-free banquet hall and acoustic guestroom builders
                  {" "}
                  discipline, owners secure iconic architecture built to last.
                </p>
              </div>
              <div className="flex flex-col justify-center gap-3 border-t border-[#e2dfd7] pt-5 lg:col-span-4 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
                <div className="text-xs font-semibold uppercase tracking-wider text-[#9a6e04]">
                  Pan-India Delivery Corridors
                </div>
                <p className="text-xs leading-relaxed text-slate-600">
                  Delhi NCR &middot; Haryana &middot; Rajasthan &middot; Uttar
                  Pradesh &middot; Bihar &middot; Madhya Pradesh &middot;
                  Gujarat &middot; Pan-India Mobilization
                </p>
                <Link
                  href="/our-services"
                  className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#0b2249] hover:text-[#9a6e04]"
                >
                  Explore All EPC Services
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 10. HOSPITALITY <details> FAQs + INLINE QUOTE DESK (DEEP NAVY BLUEPRINT) */}
      <section
        id="hospitality-quote"
        className="bg-blueprint-dark py-16 text-white sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12">
            {/* FAQs Column */}
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#d4af37]/40 bg-[#d4af37]/10 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#e6c86b]">
                Technical &amp; Commercial FAQs
              </span>
              <h2 className="mt-4 font-display text-3xl font-semibold text-white sm:text-4xl">
                Frequently Asked Questions on Hotel &amp; Banquet Construction
              </h2>
              <p className="mt-3 text-xs leading-relaxed text-slate-300 sm:text-sm">
                Straightforward engineering answers from our Gurugram leadership
                desk for owners, architects, and operators evaluating a{" "}
                
                  hotel construction company India
                
                ,{" "}
                
                  hospitality EPC contractor
                
                ,{" "}
                
                  banquet hall construction company
                
                ,{" "}
                
                  turnkey luxury hotel and resort construction contractors India
                
                , or{" "}
                
                  column-free banquet hall and acoustic guestroom builders
                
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
                  Hospitality Estimation Desk
                </span>
                <h3 className="mt-2 font-display text-2xl font-semibold text-white">
                  Plan Your Hotel, Resort or Banquet Project
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-300 sm:text-sm">
                  Share your plot location, key count, banquet span goals, and
                  drawing readiness. Our{" "}
                  
                    turnkey luxury hotel and resort construction contractors
                    India
                  
                  ,{" "}
                  
                    banquet hall construction company
                  
                  ,{" "}
                  
                    column-free banquet hall and acoustic guestroom builders
                  
                  , and{" "}
                  
                    hotel construction company India
                  {" "}
                  desk responds within one business day as your{" "}
                  
                    hospitality EPC contractor
                  
                  .
                </p>

                <div className="mt-6">
                  <QuoteForm
                    dark
                    compact
                    formType="Hotels & Hospitality Construction Inquiry"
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
        eyebrow="HOSPITALITY & BANQUET EPC DESK"
        heading="Build Iconic Hotels, Grand Banquets & Timeless Resorts Across India."
        description="Speak with Mr. Manish Kumar Rai's Gurugram desk—your hotel construction company India, hospitality EPC contractor, banquet hall construction company, and turnkey luxury hotel and resort construction contractors India team serving as column-free banquet hall and acoustic guestroom builders."
        primaryLabel="Discuss Your Hospitality Project"
        primaryHref="#hospitality-quote"
        secondaryLabel="Explore All Services"
        secondaryHref="/our-services"
      />
    </>
  );
}
