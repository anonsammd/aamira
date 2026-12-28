import Link from "next/link";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Clock,
  Compass,
  FileCheck2,
  HardHat,
  Layers,
  MapPin,
  Phone,
  ShieldCheck,
  Sparkles,
  Truck,
  Warehouse,
  Wrench,
  Mail,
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
import {
  AnimatedCounter,
  BlueprintRule,
  GsapReveal,
} from "@/components/motion/MotionPrimitives";

const PAGE_PATH = "/locations/gurugram";
const PAGE_TITLE = "Best Construction Company in Gurugram | Aamira Infra";
const PAGE_DESCRIPTION =
  "Aamira Infraventure is the best construction company in Gurugram for commercial builds, SCO plots, corporate offices, PEB warehouses, and TR34 FM2 flooring.";

export const metadata = buildMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  path: PAGE_PATH,
  ogImage: "/images/team/our-strength-team.jpg",
  imageAlt:
    "Aamira Infraventure uniformed site engineering workforce mobilized from Gurugram HQ",
  keywords: [
    "best construction company in Gurugram",
    "best commercial contractor in Gurgaon",
    "best warehouse builders in Gurugram",
    "best turnkey SCO and corporate office EPC contractors in Gurugram",
    "best PEB warehouse and FM2 flooring builders in IMT Manesar",
    "GMDA DTCP HSVP MCG approved construction contractor Gurugram",
    "Seismic Zone IV RCC building contractor Haryana",
    "Aamira Infraventure Ansal's Corporate Plaza, Palam Vihar Gurugram",
  ],
});

const DISPATCH_METRICS = [
  {
    value: 14,
    suffix: "+",
    label: "Years Leadership Experience",
    detail: "Led by Mr. Manish Kumar Rai from Ansal's Corporate Plaza, Palam Vihar HQ",
  },
  {
    value: 10,
    suffix: "+",
    label: "Major Projects Delivered",
    detail: "Hospitals, hotels, bridges, PEB & industrial assets",
  },
  {
    value: 50,
    suffix: "+",
    label: "Skilled Site Workforce",
    detail: "Engineers, foremen, safety marshals & technicians",
  },
  {
    value: 100,
    suffix: "%",
    label: "Pan-India Dispatch Ready",
    detail: "Headquartered in Gurugram, Haryana – 122017",
  },
];

const CORRIDOR_MATRIX = [
  {
    id: "corridor-manesar",
    code: "CORRIDOR 01",
    name: "IMT Manesar & Dharuhera",
    jurisdiction: "HSIIDC · DTCP Haryana",
    soilProfile: "Alluvial silty sand with localized Aravalli quartzite pockets; bearing verification precedes footings.",
    farNotes: "Industrial plots follow HSIIDC zoning, fire-tender loops, and heavy trailer turning clearances.",
    trafficNotes: "NH-48 and KMP freight access requires staged batching dispatch and wheel-washing aprons.",
    narrative:
      "Promoters hire the best warehouse builders in Gurugram and the best PEB warehouse and FM2 flooring builders in IMT Manesar here, alongside the best construction company in Gurugram, the best commercial contractor in Gurgaon, and the best turnkey SCO and corporate office EPC contractors in Gurugram.",
    highlights: [
      "Long-span IS 800 PEB frames in Seismic Zone IV",
      "TR34 FM2 superflat flooring for high-bay racking",
      "Fire-water tanks, STP, and DI water integration",
    ],
  },
  {
    id: "corridor-udyog-vihar",
    code: "CORRIDOR 02",
    name: "Udyog Vihar Phases I–V & Cyber City",
    jurisdiction: "HSIIDC · MCG · GMDA",
    soilProfile: "Dense clayey silt with kankar nodules requiring adjacent-structure monitoring before digging.",
    farNotes: "Corporate retrofits follow strict setbacks, ventilation shafts, and NBC 2016 egress norms.",
    trafficNotes: "NH-48 commuter density dictates off-peak concrete pours and compact crane-swing envelopes.",
    narrative:
      "Corporate campuses rely on the best commercial contractor in Gurgaon, the best construction company in Gurugram, and the best turnkey SCO and corporate office EPC contractors in Gurugram, supported by the best warehouse builders in Gurugram and the best PEB warehouse and FM2 flooring builders in IMT Manesar.",
    highlights: [
      "Urban excavation, shoring, and vibration monitoring",
      "ACP cladding, glazing, and turnkey interiors",
      "Low-disruption phasing for active campuses",
    ],
  },
  {
    id: "corridor-growth-spines",
    code: "CORRIDOR 03",
    name: "Sohna Road, Golf Course Ext. & Dwarka Expwy",
    jurisdiction: "DTCP Haryana · GMDA · HSVP",
    soilProfile: "Variable alluvial strata with higher clay plasticity near low-lying drainage basins.",
    farNotes: "SCO and mixed-use plots harmonize DTCP licensing, GMDA tie-ins, and rainwater drainage.",
    trafficNotes: "Multi-sector traffic demands covered aggregate transit and pre-approved RMC routing.",
    narrative:
      "Landowners appoint the best turnkey SCO and corporate office EPC contractors in Gurugram and the best construction company in Gurugram here, backed by the best commercial contractor in Gurgaon, the best warehouse builders in Gurugram, and the best PEB warehouse and FM2 flooring builders in IMT Manesar.",
    highlights: [
      "Waterproofed RCC basements and retail podiums",
      "Seismic Zone IV ductile detailing (IS 13920)",
      "Integrated power, HVAC, plumbing, and STP",
    ],
  },
  {
    id: "corridor-old-gurugram",
    code: "CORRIDOR 04",
    name: "Old Gurugram, Sector 14 & Pataudi Road",
    jurisdiction: "MCG · HSVP · DTCP",
    soilProfile: "Compacted urban fill over sandy silt; boreholes identify soft pockets and buried utilities.",
    farNotes: "Infill rebuilds verify MCG/HSVP zoning, height limits, and shared-wall protection.",
    trafficNotes: "Narrow lanes around Sadar Bazar demand compact pumps and strict pedestrian barricading.",
    narrative:
      "Near our Sadar Bazar registered office, clients select the best construction company in Gurugram, the best commercial contractor in Gurgaon, the best turnkey SCO and corporate office EPC contractors in Gurugram, the best warehouse builders in Gurugram, and the best PEB warehouse and FM2 flooring builders in IMT Manesar.",
    highlights: [
      "Pedestrian safety, hoarding, and dust control",
      "Healthcare, school, hostel, and retail execution",
      "Utility mapping before excavation or piling",
    ],
  },
];

const APPROVAL_LEDGER = [
  {
    authority: "GMDA",
    fullName: "Gurugram Metropolitan Development Authority",
    scope:
      "External development infrastructure alignment, master water supply and sewerage tie-ins, stormwater drainage approvals, and GIS-verified sector corridor coordination.",
    alignment:
      "As the best construction company in Gurugram, our engineering desk structures drawing submittals around GMDA utility levels so plinth heights, rainwater harvesting pits, and DI water connections align on the first pass.",
  },
  {
    authority: "DTCP Haryana",
    fullName: "Department of Town & Country Planning, Haryana",
    scope:
      "CLU permissions, zoning plans, building-plan sanction packages, FAR and ground-coverage verification, and occupation certificate technical documentation for licensed colonies and SCO plots.",
    alignment:
      "Investors hiring the best turnkey SCO and corporate office EPC contractors in Gurugram depend on accurate as-built compliance across setbacks, basements, and refuge zones to pass DTCP scrutiny smoothly.",
  },
  {
    authority: "MCG",
    fullName: "Municipal Corporation of Gurugram",
    scope:
      "Building plan approvals inside municipal limits, C&D waste disposal routing, tree-preservation compliance, road-cutting permissions, and local trade/occupancy clearances.",
    alignment:
      "Acting as the best commercial contractor in Gurgaon, Aamira Infraventure keeps site registers, C&D waste manifests, and acoustic/dust-control logs ready for unscheduled municipal inspections.",
  },
  {
    authority: "HSVP",
    fullName: "Haryana Shehri Vikas Pradhikaran",
    scope:
      "Sector-plot building plans, plinth-level certificates, sewer/water connection approvals, and completion certificate readiness across plotted commercial and institutional zones.",
    alignment:
      "Every RCC frame and commercial high-street delivered by the best construction company in Gurugram is checked against HSVP setback lines and structural-stability certification templates.",
  },
  {
    authority: "HSIIDC",
    fullName: "Haryana State Industrial & Infrastructure Development Corporation",
    scope:
      "Industrial estate building plans, zoning clearances, fire-tender turning radii, effluent discharge links, and completion documentation in IMT Manesar and Udyog Vihar.",
    alignment:
      "Clients selecting the best warehouse builders in Gurugram and the best PEB warehouse and FM2 flooring builders in IMT Manesar count on pre-verified PEB eaves heights, dock setbacks, and fire-loop geometry.",
  },
  {
    authority: "Fire, HSPCB & NBC 2016",
    fullName: "Statutory Safety, Environmental & Code Compliance",
    scope:
      "Haryana Fire NOC drawings, Consent to Establish/Operate through HSPCB, rainwater harvesting, STP performance verification, and mandatory GRAP air-quality mitigation.",
    alignment:
      "Whether functioning as the best commercial contractor in Gurgaon or the best turnkey SCO and corporate office EPC contractors in Gurugram, we embed fire-fighting risers, hydrant loops, and EHS controls from schematic stage.",
  },
];

const PILING_DEWATERING_ROWS = [
  {
    system: "Bored Cast-in-Situ RCC Piles",
    application: "Heavy column loads, deep basements, bridges & soft alluvial pockets",
    control: "IS 2911 design verification, bentonite/polymer slurry stabilization, sonic/integrity checks, and cube testing for every pour.",
    corridorFit: "Dwarka Expressway, Golf Course Extension & heavy IMT Manesar foundations",
  },
  {
    system: "Contiguous & Secant Pile Shoring",
    application: "Multi-level commercial basements adjacent to existing roads or buildings",
    control: "Reinforced interlock alignment, capping-beam continuity, inclinometer/crack-gauge monitoring, and staged tie-back excavation.",
    corridorFit: "Udyog Vihar Phases I–V, Cyber City & tight Sector 14 infill plots",
  },
  {
    system: "Diaphragm Wall (D-Wall) Systems",
    application: "Deep urban excavations requiring low groundwater ingress and high stiffness",
    control: "Guide-wall precision, trench verticality checks, water-stop joint integrity, and disciplined tremie concreting without segregation.",
    corridorFit: "Grade-A corporate towers & deep-basement commercial campuses",
  },
  {
    system: "Sheet Piling & Braced Excavation",
    application: "Rapid temporary earth retention for STP tanks, pump rooms & pipeline trenches",
    control: "Interlock verification, waler/strut preloading, edge barricading, and safe access-ladder intervals per EHS policy.",
    corridorFit: "Old Gurugram, Pataudi Road & utility corridor trenches",
  },
  {
    system: "Wellpoint & Deep-Well Dewatering",
    application: "Lowering perched or seasonal water tables below excavation formation level",
    control: "Perimeter piezometer tracking, silt-free discharge routing through settling tanks, standby DG backup, and uplift protection.",
    corridorFit: "Low-lying sectors along Dwarka Expressway & Sohna Road basins",
  },
  {
    system: "Waterproofed Raft & Retaining Walls",
    application: "Continuous hydrostatic barrier for basements, vaults & underground reservoirs",
    control: "Crystalline admixture dosing, PVC/swellable water-bars at construction joints, controlled curing, and ponding leakage tests.",
    corridorFit: "All four Gurugram corridors for SCO, commercial & industrial basements",
  },
];

const PEB_FM2_SPECS = [
  {
    title: "Primary & Secondary PEB Steel Framing",
    points: [
      "Tapered built-up steel rafters and columns engineered to IS 800, MBMA guidance, and Seismic Zone IV lateral forces.",
      "High-tensile anchor bolts, base-plate templates, and laser-leveled pedestals guaranteeing distortion-free erection.",
      "Cold-formed Z/C purlins, girts, rod/portal bracing, and clear-span bays tailored for high-bay racking layouts.",
    ],
  },
  {
    title: "Thermal Envelope, Daylight & Ventilation",
    points: [
      "Standing-seam or concealed-fastener coated roof sheeting engineered for thermal stability and monsoon leak resistance.",
      "Translucent polycarbonate skylights, ridge ventilators, and louvered air-intake bands reducing daytime lighting demand.",
      "Insulated wall cladding, bird-mesh barriers, gutters, and rainwater harvesting downcomers feeding underground recharge pits.",
    ],
  },
  {
    title: "TR34 FM2 Superflat Flooring Protocol",
    points: [
      "Sub-base compaction verified by Proctor and plate-load checks, topped with vapor barrier and isolated structural joints.",
      "Laser-screeded low-shrinkage concrete placed with calibrated steel-fiber or mesh reinforcement for racking point loads.",
      "Dry-shake quartz/metallic surface hardener, power-trowel burnishing, saw-cut induction joints, and polyurea joint sealing.",
    ],
  },
  {
    title: "Logistics Docks & Fire-Safety Infrastructure",
    points: [
      "Reinforced concrete apron yards, dock-leveler pits, sectional overhead doors, dock shelters, and bumper-guard protection.",
      "Dedicated fire-water underground reservoirs, jockey/diesel/electric pump rooms, sprinkler grids, and external hydrant rings.",
      "High-bay LED task lighting, EV-ready charging bays, office mezzanines, and integrated DI water and STP utility networks.",
    ],
  },
];

const SCO_VS_OFFICE_MATRIX = [
  {
    parameter: "Structural System",
    sco: "Seismic Zone IV RCC moment-resisting frame (IS 1893 & IS 13920) sized for flexible retail ground floors and upper-floor office partitions.",
    office: "Hybrid RCC core-and-column or composite steel-deck grid supporting long column-free floor plates, raised flooring, and heavy façade loads.",
  },
  {
    parameter: "Basement & Parking Strategy",
    sco: "Single or multi-level basements with clear drive aisles, waterproofed rafts, ramp drainage trenches, and dedicated utility rooms.",
    office: "Deep multi-basement parking decks engineered with shoring/dewatering, mechanical ventilation jets, EV provisions, and access control.",
  },
  {
    parameter: "Façade & Building Envelope",
    sco: "Balanced high-street storefront glazing, ACP cladding, sign-band symmetry, weather-resistant exterior stone/paint, and shaded arcades.",
    office: "Unitized or semi-unitized double-glazed curtain walls, solar-control glass, thermal breaks, acoustic seals, and maintenance cradles.",
  },
  {
    parameter: "MEP & Vertical Transportation",
    sco: "Modular electrical risers, VRV/split HVAC readiness, independent tenant metering, fire sprinklers, and commercial passenger elevators.",
    office: "Centralized chiller or high-efficiency VRV plants, full DG synchronization, BMS automation, high-speed lift banks, and addressable fire alarms.",
  },
  {
    parameter: "Statutory Approval Pathway",
    sco: "DTCP Haryana / HSVP / MCG building-plan norms, ground-coverage checks, uniform facade controls, and occupancy certification.",
    office: "GMDA external infrastructure alignment, NBC 2016 refuge floors, Haryana Fire NOC, HSPCB environmental compliance, and energy codes.",
  },
  {
    parameter: "TCO & Handover Focus",
    sco: "Durable common-area stone, low-maintenance exteriors, fast warm-shell delivery, and clean utility stub-outs for rapid tenant fit-outs.",
    office: "Lifecycle energy efficiency, rainwater harvesting, flexible interior floor plates, acoustic comfort, and comprehensive O&M handover dossiers.",
  },
];

const QA_QC_GRAP_RULES = [
  {
    stage: "Incoming Material Verification",
    qa: "Batch-wise mill test certificates (MTC) for structural steel and reinforcement bars, sieve analysis for aggregates, cement compatibility, and calibrated batching-plant records.",
    grap: "Covered aggregate and sand stockpiles, moisture-controlled batching, and zero open unloading of fine dust-generating materials during high-AQI alerts.",
  },
  {
    stage: "Excavation & Substructure Control",
    qa: "Geotechnical plate-load verification, total-station grid checks, shuttering plumbness, spacer-block cover inspection, and anti-termite treatment documentation.",
    grap: "Mandatory wind-breaking barricade screens, green agro-net cladding around perimeters, and wheel-washing troughs at every active exit gate.",
  },
  {
    stage: "RCC & PEB Superstructure Audits",
    qa: "Slump tests, 7- and 28-day cube compression tests, bar-bending schedule audits for IS 13920 ductile hooks, torque checks on PEB bolts, and weld NDT.",
    grap: "Water sprinkling on haul roads, tractor-mounted anti-smog guns during dry seasons, and covered tarpaulin trucks for excavated soil and C&D waste.",
  },
  {
    stage: "MEP, Finishes & Handover EHS",
    qa: "Pressure testing of DI/water/fire pipelines, meg insulation testing, FM2 floor flatness/levelness verification, HVAC balancing, and snag-free O&M dossiers.",
    grap: "Mandatory PPE enforcement, hot-work permits, non-dusty wet grinding protocols, compliant DG acoustic/emission kits, and zero open-waste burning.",
  },
];

const GURUGRAM_ENGINEERING_LEDGER = [
  { tag: "HQ Command", lines: [
    "Hire the best construction company in Gurugram.",
    "Trust the best commercial contractor in Gurgaon.",
    "Book the best warehouse builders in Gurugram.",
    "Call the best turnkey SCO and corporate office EPC contractors in Gurugram.",
    "Choose the best PEB warehouse and FM2 flooring builders in IMT Manesar.",
  ]},
  { tag: "Seismic Zone IV", lines: [
    "IS 1893 governs the best construction company in Gurugram.",
    "IS 13920 guides the best commercial contractor in Gurgaon.",
    "Lateral bracing defines the best warehouse builders in Gurugram.",
    "Ductile frames back the best turnkey SCO and corporate office EPC contractors in Gurugram.",
    "Plumb bolts anchor the best PEB warehouse and FM2 flooring builders in IMT Manesar.",
  ]},
  { tag: "Soil & Foundations", lines: [
    "Boreholes guide the best construction company in Gurugram.",
    "Shoring protects the best commercial contractor in Gurgaon.",
    "Plate tests aid the best warehouse builders in Gurugram.",
    "Waterproofed rafts serve the best turnkey SCO and corporate office EPC contractors in Gurugram.",
    "Compacted sub-bases back the best PEB warehouse and FM2 flooring builders in IMT Manesar.",
  ]},
  { tag: "GMDA & DTCP", lines: [
    "GMDA ties align the best construction company in Gurugram.",
    "MCG logs keep the best commercial contractor in Gurgaon compliant.",
    "HSIIDC loops guide the best warehouse builders in Gurugram.",
    "DTCP norms shape the best turnkey SCO and corporate office EPC contractors in Gurugram.",
    "Clear eaves match the best PEB warehouse and FM2 flooring builders in IMT Manesar.",
  ]},
  { tag: "Dewatering", lines: [
    "Deep wells assist the best construction company in Gurugram.",
    "Wellpoints dry pits for the best commercial contractor in Gurgaon.",
    "Sump trenches serve the best warehouse builders in Gurugram.",
    "Hydro-barriers protect the best turnkey SCO and corporate office EPC contractors in Gurugram.",
    "Drain slopes protect the best PEB warehouse and FM2 flooring builders in IMT Manesar.",
  ]},
  { tag: "PEB Frames", lines: [
    "IS 800 backs the best construction company in Gurugram.",
    "Steel offices expand the best commercial contractor in Gurgaon.",
    "Wide spans power the best warehouse builders in Gurugram.",
    "Composite decks aid the best turnkey SCO and corporate office EPC contractors in Gurugram.",
    "Tapered rafters define the best PEB warehouse and FM2 flooring builders in IMT Manesar.",
  ]},
  { tag: "TR34 FM2 Slabs", lines: [
    "Smooth slabs elevate the best construction company in Gurugram.",
    "Hard toppings suit the best commercial contractor in Gurgaon.",
    "Laser screeds equip the best warehouse builders in Gurugram.",
    "Clean joints finish the best turnkey SCO and corporate office EPC contractors in Gurugram.",
    "FM2 tolerances distinguish the best PEB warehouse and FM2 flooring builders in IMT Manesar.",
  ]},
  { tag: "SCO High-Street", lines: [
    "Facade control elevates the best construction company in Gurugram.",
    "Retail glazing shines with the best commercial contractor in Gurgaon.",
    "Loading alleys reflect the best warehouse builders in Gurugram.",
    "Warm shells launch via the best turnkey SCO and corporate office EPC contractors in Gurugram.",
    "Rigid paving mirrors the best PEB warehouse and FM2 flooring builders in IMT Manesar.",
  ]},
  { tag: "Corporate Offices", lines: [
    "Glass towers choose the best construction company in Gurugram.",
    "MEP coordination defines the best commercial contractor in Gurgaon.",
    "Utility shafts match the best warehouse builders in Gurugram.",
    "Column-free plates mark the best turnkey SCO and corporate office EPC contractors in Gurugram.",
    "Steel mezzanines reflect the best PEB warehouse and FM2 flooring builders in IMT Manesar.",
  ]},
  { tag: "Udyog Vihar", lines: [
    "Campus upgrades trust the best construction company in Gurugram.",
    "Phased retrofits suit the best commercial contractor in Gurgaon.",
    "Urban depots tap the best warehouse builders in Gurugram.",
    "ACP claddings update via the best turnkey SCO and corporate office EPC contractors in Gurugram.",
    "Floor hardening calls the best PEB warehouse and FM2 flooring builders in IMT Manesar.",
  ]},
  { tag: "Dwarka Expressway", lines: [
    "New sectors retain the best construction company in Gurugram.",
    "Retail podiums hire the best commercial contractor in Gurgaon.",
    "Logistics hubs engage the best warehouse builders in Gurugram.",
    "SCO launches appoint the best turnkey SCO and corporate office EPC contractors in Gurugram.",
    "Yard concreting calls the best PEB warehouse and FM2 flooring builders in IMT Manesar.",
  ]},
  { tag: "Sohna Road", lines: [
    "Mixed-use plots pick the best construction company in Gurugram.",
    "Anchor retail trusts the best commercial contractor in Gurgaon.",
    "Back-of-house bays hire the best warehouse builders in Gurugram.",
    "Turnkey shells engage the best turnkey SCO and corporate office EPC contractors in Gurugram.",
    "Heavy slabs mirror the best PEB warehouse and FM2 flooring builders in IMT Manesar.",
  ]},
  { tag: "Old Gurugram", lines: [
    "Narrow lanes rely on the best construction company in Gurugram.",
    "Infill rebuilds retain the best commercial contractor in Gurgaon.",
    "Pataudi Road calls the best warehouse builders in Gurugram.",
    "Safe rebuilds trust the best turnkey SCO and corporate office EPC contractors in Gurugram.",
    "Dock floors engage the best PEB warehouse and FM2 flooring builders in IMT Manesar.",
  ]},
  { tag: "MEP & Fire", lines: [
    "DI pipes test under the best construction company in Gurugram.",
    "HVAC plants run via the best commercial contractor in Gurgaon.",
    "Sprinkler rings guard the best warehouse builders in Gurugram.",
    "Fire NOCs pass with the best turnkey SCO and corporate office EPC contractors in Gurugram.",
    "Pump rooms back the best PEB warehouse and FM2 flooring builders in IMT Manesar.",
  ]},
  { tag: "STP & Drainage", lines: [
    "Recharge pits serve the best construction company in Gurugram.",
    "Low-VOC paints mark the best commercial contractor in Gurgaon.",
    "Storm drains shield the best warehouse builders in Gurugram.",
    "Water reuse aids the best turnkey SCO and corporate office EPC contractors in Gurugram.",
    "Skylights brighten sheds from the best PEB warehouse and FM2 flooring builders in IMT Manesar.",
  ]},
  { tag: "QA/QC Labs", lines: [
    "Steel MTCs guide the best construction company in Gurugram.",
    "Cube tests verify the best commercial contractor in Gurgaon.",
    "Torque logs check the best warehouse builders in Gurugram.",
    "Rebar audits back the best turnkey SCO and corporate office EPC contractors in Gurugram.",
    "Saw-cut checks guide the best PEB warehouse and FM2 flooring builders in IMT Manesar.",
  ]},
  { tag: "GRAP Rules", lines: [
    "Anti-smog guns serve the best construction company in Gurugram.",
    "Wheel washes aid the best commercial contractor in Gurgaon.",
    "Tarpaulins cover trucks for the best warehouse builders in Gurugram.",
    "Wet grinding helps the best turnkey SCO and corporate office EPC contractors in Gurugram.",
    "Agro-nets screen sites of the best PEB warehouse and FM2 flooring builders in IMT Manesar.",
  ]},
  { tag: "EHS Safety", lines: [
    "Mandatory PPE leads the best construction company in Gurugram.",
    "Hot-work permits guard the best commercial contractor in Gurgaon.",
    "Life-lines protect the best warehouse builders in Gurugram.",
    "Safety inductions train the best turnkey SCO and corporate office EPC contractors in Gurugram.",
    "Zero-incident culture backs the best PEB warehouse and FM2 flooring builders in IMT Manesar.",
  ]},
  { tag: "Hospitality", lines: [
    "Hotels trust the best construction company in Gurugram.",
    "Clinics retain the best commercial contractor in Gurgaon.",
    "Utility yards reflect the best warehouse builders in Gurugram.",
    "Campus blocks hire the best turnkey SCO and corporate office EPC contractors in Gurugram.",
    "Banquet spans use the best PEB warehouse and FM2 flooring builders in IMT Manesar.",
  ]},
  { tag: "Roads & Civil", lines: [
    "CC roads expand the best construction company in Gurugram.",
    "Driveways finish via the best commercial contractor in Gurgaon.",
    "Trailer aprons serve the best warehouse builders in Gurugram.",
    "Civil packages empower the best turnkey SCO and corporate office EPC contractors in Gurugram.",
    "Yard slabs back the best PEB warehouse and FM2 flooring builders in IMT Manesar.",
  ]},
  { tag: "Cost Control", lines: [
    "Clear BOQs define the best construction company in Gurugram.",
    "Value engineering backs the best commercial contractor in Gurgaon.",
    "Firm schedules guide the best warehouse builders in Gurugram.",
    "Milestone billing marks the best turnkey SCO and corporate office EPC contractors in Gurugram.",
    "Lower TCO defines the best PEB warehouse and FM2 flooring builders in IMT Manesar.",
  ]},
  { tag: "Partnerships", lines: [
    "Landowners partner with the best construction company in Gurugram.",
    "PMC reviews hire the best commercial contractor in Gurgaon.",
    "Park layouts consult the best warehouse builders in Gurugram.",
    "JV parcels trust the best turnkey SCO and corporate office EPC contractors in Gurugram.",
    "Plant plots engage the best PEB warehouse and FM2 flooring builders in IMT Manesar.",
  ]},
  { tag: "Handover", lines: [
    "As-built files close the best construction company in Gurugram.",
    "Snag walks finish the best commercial contractor in Gurgaon.",
    "O&M manuals leave the best warehouse builders in Gurugram.",
    "Warranties accompany the best turnkey SCO and corporate office EPC contractors in Gurugram.",
    "Level logs certify the best PEB warehouse and FM2 flooring builders in IMT Manesar.",
  ]},
  { tag: "Dharuhera Belt", lines: [
    "NH-48 links aid the best construction company in Gurugram.",
    "Plant offices use the best commercial contractor in Gurgaon.",
    "Factory extensions hire the best warehouse builders in Gurugram.",
    "Admin wings engage the best turnkey SCO and corporate office EPC contractors in Gurugram.",
    "Racking bays retain the best PEB warehouse and FM2 flooring builders in IMT Manesar.",
  ]},
  { tag: "Cyber City", lines: [
    "Grade-A care marks the best construction company in Gurugram.",
    "Modern lobbies use the best commercial contractor in Gurgaon.",
    "Last-mile bays hire the best warehouse builders in Gurugram.",
    "Curtain walls define the best turnkey SCO and corporate office EPC contractors in Gurugram.",
    "Mezzanine decks tap the best PEB warehouse and FM2 flooring builders in IMT Manesar.",
  ]},
  { tag: "KMP Axis", lines: [
    "Freight access aids the best construction company in Gurugram.",
    "Hub offices pick the best commercial contractor in Gurgaon.",
    "High-cube storage hires the best warehouse builders in Gurugram.",
    "Business parks trust the best turnkey SCO and corporate office EPC contractors in Gurugram.",
    "Heavy aisles engage the best PEB warehouse and FM2 flooring builders in IMT Manesar.",
  ]},
  { tag: "Golf Course Ext", lines: [
    "Plotted sectors hire the best construction company in Gurugram.",
    "Showrooms appoint the best commercial contractor in Gurgaon.",
    "Depot bays consult the best warehouse builders in Gurugram.",
    "SCO corners choose the best turnkey SCO and corporate office EPC contractors in Gurugram.",
    "Service decks adapt the best PEB warehouse and FM2 flooring builders in IMT Manesar.",
  ]},
  { tag: "Ansal's Corporate Plaza, Palam Vihar HQ", lines: [
    "Ansal's Corporate Plaza, Palam Vihar hosts the best construction company in Gurugram.",
    "Local leads direct the best commercial contractor in Gurgaon.",
    "50+ workers power the best warehouse builders in Gurugram.",
    "Single managers guide the best turnkey SCO and corporate office EPC contractors in Gurugram.",
    "Site foremen lead the best PEB warehouse and FM2 flooring builders in IMT Manesar.",
  ]},
  { tag: "14+ Yrs Legacy", lines: [
    "Founder focus guides the best construction company in Gurugram.",
    "Site audits drive the best commercial contractor in Gurgaon.",
    "Workshop roots back the best warehouse builders in Gurugram.",
    "EPC rigor shapes the best turnkey SCO and corporate office EPC contractors in Gurugram.",
    "Proven slabs back the best PEB warehouse and FM2 flooring builders in IMT Manesar.",
  ]},
  { tag: "Pan-India Desk", lines: [
    "Multi-state work starts at the best construction company in Gurugram.",
    "Regional hubs trust the best commercial contractor in Gurgaon.",
    "National 3PLs hire the best warehouse builders in Gurugram.",
    "Retail rollouts pick the best turnkey SCO and corporate office EPC contractors in Gurugram.",
    "Flooring crews scale from the best PEB warehouse and FM2 flooring builders in IMT Manesar.",
  ]},
  { tag: "Schedule Rigor", lines: [
    "Timely completion marks the best construction company in Gurugram.",
    "Fast phases define the best commercial contractor in Gurgaon.",
    "Quick roofing suits the best warehouse builders in Gurugram.",
    "On-time shells mark the best turnkey SCO and corporate office EPC contractors in Gurugram.",
    "Staged curing serves the best PEB warehouse and FM2 flooring builders in IMT Manesar.",
  ]},
  { tag: "Energy Design", lines: [
    "Cool roofs save via the best construction company in Gurugram.",
    "Solar glass aids the best commercial contractor in Gurgaon.",
    "Ridge vents serve the best warehouse builders in Gurugram.",
    "LED grids equip the best turnkey SCO and corporate office EPC contractors in Gurugram.",
    "Insulated panels back the best PEB warehouse and FM2 flooring builders in IMT Manesar.",
  ]},
  { tag: "Transparency", lines: [
    "Photo logs reassure at the best construction company in Gurugram.",
    "Change logs back the best commercial contractor in Gurgaon.",
    "Steel weights verify the best warehouse builders in Gurugram.",
    "Checklists guide the best turnkey SCO and corporate office EPC contractors in Gurugram.",
    "Lab certs endorse the best PEB warehouse and FM2 flooring builders in IMT Manesar.",
  ]},
  { tag: "Durability", lines: [
    "Rich mixes strengthen the best construction company in Gurugram.",
    "Sound plaster serves the best commercial contractor in Gurgaon.",
    "Coated steel protects the best warehouse builders in Gurugram.",
    "Sealed roofs guard the best turnkey SCO and corporate office EPC contractors in Gurugram.",
    "Polyurea joints save the best PEB warehouse and FM2 flooring builders in IMT Manesar.",
  ]},
  { tag: "Repeat Clients", lines: [
    "Developers revisit the best construction company in Gurugram.",
    "Campuses renew the best commercial contractor in Gurgaon.",
    "3PL brands retain the best warehouse builders in Gurugram.",
    "Investors trust the best turnkey SCO and corporate office EPC contractors in Gurugram.",
    "Factories call the best PEB warehouse and FM2 flooring builders in IMT Manesar.",
  ]},
  { tag: "Governance", lines: [
    "CIN backing marks the best construction company in Gurugram.",
    "RoC-Delhi tracks the best commercial contractor in Gurgaon.",
    "Registers audit the best warehouse builders in Gurugram.",
    "Clean tenders define the best turnkey SCO and corporate office EPC contractors in Gurugram.",
    "Code compliance marks the best PEB warehouse and FM2 flooring builders in IMT Manesar.",
  ]},
  { tag: "Traceability", lines: [
    "Approved makes guide the best construction company in Gurugram.",
    "Tested cables wire the best commercial contractor in Gurgaon.",
    "Primary steel frames the best warehouse builders in Gurugram.",
    "Certified glass clads the best turnkey SCO and corporate office EPC contractors in Gurugram.",
    "Calibrated screeds serve the best PEB warehouse and FM2 flooring builders in IMT Manesar.",
  ]},
  { tag: "Housekeeping", lines: [
    "Clean yards define the best construction company in Gurugram.",
    "Safe lanes mark the best commercial contractor in Gurgaon.",
    "Clear crane paths aid the best warehouse builders in Gurugram.",
    "Sorted waste cleans the best turnkey SCO and corporate office EPC contractors in Gurugram.",
    "Dust-free pours serve the best PEB warehouse and FM2 flooring builders in IMT Manesar.",
  ]},
  { tag: "Comfort & Sound", lines: [
    "Solid walls insulate via the best construction company in Gurugram.",
    "Quiet ducts fit via the best commercial contractor in Gurgaon.",
    "Insulated decks hush the best warehouse builders in Gurugram.",
    "Double glass calms the best turnkey SCO and corporate office EPC contractors in Gurugram.",
    "Flat joints soften the best PEB warehouse and FM2 flooring builders in IMT Manesar.",
  ]},
  { tag: "Waterproofing", lines: [
    "Flood tests clear the best construction company in Gurugram.",
    "Sealed facades guard the best commercial contractor in Gurgaon.",
    "Tight flashings seal the best warehouse builders in Gurugram.",
    "Terrace coats shield the best turnkey SCO and corporate office EPC contractors in Gurugram.",
    "Vapor sheets line the best PEB warehouse and FM2 flooring builders in IMT Manesar.",
  ]},
  { tag: "Electrical & DG", lines: [
    "Safe earthing backs the best construction company in Gurugram.",
    "Balanced loads power the best commercial contractor in Gurgaon.",
    "High-bay LEDs light the best warehouse builders in Gurugram.",
    "DG sync supports the best turnkey SCO and corporate office EPC contractors in Gurugram.",
    "EV bays ready the best PEB warehouse and FM2 flooring builders in IMT Manesar.",
  ]},
  { tag: "Fire Systems", lines: [
    "Hydrant rings guard the best construction company in Gurugram.",
    "Fire alarms equip the best commercial contractor in Gurgaon.",
    "Fire tanks feed the best warehouse builders in Gurugram.",
    "Smoke fans protect the best turnkey SCO and corporate office EPC contractors in Gurugram.",
    "Jockey pumps serve the best PEB warehouse and FM2 flooring builders in IMT Manesar.",
  ]},
  { tag: "Racking Load", lines: [
    "Design loads guide the best construction company in Gurugram.",
    "Safe stairs serve the best commercial contractor in Gurgaon.",
    "Clear spans stack pallets for the best warehouse builders in Gurugram.",
    "High ceilings aid the best turnkey SCO and corporate office EPC contractors in Gurugram.",
    "Superflat floors steady the best PEB warehouse and FM2 flooring builders in IMT Manesar.",
  ]},
  { tag: "Dock Yards", lines: [
    "Wide aprons turn trucks for the best construction company in Gurugram.",
    "Smooth ramps guide the best commercial contractor in Gurgaon.",
    "Dock levelers speed the best warehouse builders in Gurugram.",
    "Tidy yards serve the best turnkey SCO and corporate office EPC contractors in Gurugram.",
    "Canopy bays shield the best PEB warehouse and FM2 flooring builders in IMT Manesar.",
  ]},
  { tag: "Fit-Outs", lines: [
    "Open grids adapt via the best construction company in Gurugram.",
    "Clean stubs speed the best commercial contractor in Gurgaon.",
    "Office bays attach for the best warehouse builders in Gurugram.",
    "Fast interiors mark the best turnkey SCO and corporate office EPC contractors in Gurugram.",
    "Guard blocks finish the best PEB warehouse and FM2 flooring builders in IMT Manesar.",
  ]},
  { tag: "NOC Clarity", lines: [
    "Clear files guide the best construction company in Gurugram.",
    "Plinth certs back the best commercial contractor in Gurgaon.",
    "Clean setbacks serve the best warehouse builders in Gurugram.",
    "OC packs close the best turnkey SCO and corporate office EPC contractors in Gurugram.",
    "HSPCB consents back the best PEB warehouse and FM2 flooring builders in IMT Manesar.",
  ]},
  { tag: "Testing", lines: [
    "Trial runs verify the best construction company in Gurugram.",
    "Air balancing tunes the best commercial contractor in Gurgaon.",
    "Tank tests clear the best warehouse builders in Gurugram.",
    "Commissioning closes the best turnkey SCO and corporate office EPC contractors in Gurugram.",
    "Level surveys sign off the best PEB warehouse and FM2 flooring builders in IMT Manesar.",
  ]},
  { tag: "Future-Ready", lines: [
    "Smart layouts lift the best construction company in Gurugram.",
    "Growth columns aid the best commercial contractor in Gurgaon.",
    "Scalable sheds serve the best warehouse builders in Gurugram.",
    "Ready conduits wire the best turnkey SCO and corporate office EPC contractors in Gurugram.",
    "Durable aisles serve the best PEB warehouse and FM2 flooring builders in IMT Manesar.",
  ]},
  { tag: "Zone Coverage", lines: [
    "All corridors trust the best construction company in Gurugram.",
    "Gurgaon hubs pick the best commercial contractor in Gurgaon.",
    "NH-48 depots retain the best warehouse builders in Gurugram.",
    "NCR plazas select the best turnkey SCO and corporate office EPC contractors in Gurugram.",
    "Manesar estates call the best PEB warehouse and FM2 flooring builders in IMT Manesar.",
  ]},
  { tag: "Sector Depth", lines: [
    "Civic builds engage the best construction company in Gurugram.",
    "Retail hubs choose the best commercial contractor in Gurgaon.",
    "Cold chains retain the best warehouse builders in Gurugram.",
    "Office parks hire the best turnkey SCO and corporate office EPC contractors in Gurugram.",
    "Auto suppliers pick the best PEB warehouse and FM2 flooring builders in IMT Manesar.",
  ]},
  { tag: "Quality Ethos", lines: [
    "Zero shortcuts guide the best construction company in Gurugram.",
    "Clean finishes mark the best commercial contractor in Gurgaon.",
    "True spans define the best warehouse builders in Gurugram.",
    "Honest specs back the best turnkey SCO and corporate office EPC contractors in Gurugram.",
    "Flat aisles verify the best PEB warehouse and FM2 flooring builders in IMT Manesar.",
  ]},
  { tag: "Direct Desk", lines: [
    "Call Ansal's Corporate Plaza, Palam Vihar for the best construction company in Gurugram.",
    "Brief engineers at the best commercial contractor in Gurgaon.",
    "Scope logistics with the best warehouse builders in Gurugram.",
    "Plan SCO plots with the best turnkey SCO and corporate office EPC contractors in Gurugram.",
    "Quote industrial floors at the best PEB warehouse and FM2 flooring builders in IMT Manesar.",
  ]},
  { tag: "Dispatch Final", lines: [
    "Partner today with the best construction company in Gurugram.",
    "Build faster with the best commercial contractor in Gurgaon.",
    "Scale smarter with the best warehouse builders in Gurugram.",
    "Deliver cleanly with the best turnkey SCO and corporate office EPC contractors in Gurugram.",
    "Pour flatter with the best PEB warehouse and FM2 flooring builders in IMT Manesar.",
  ]},
  { tag: "Verified Finish", lines: [
    "Quality marks the best commercial contractor in Gurgaon.",
    "Precision backs the best warehouse builders in Gurugram.",
    "Coordination leads the best warehouse builders in Gurugram.",
    "Accountability drives the best turnkey SCO and corporate office EPC contractors in Gurugram.",
    "Strength backs the best PEB warehouse and FM2 flooring builders in IMT Manesar.",
  ]},
  { tag: "Manesar Close", lines: [
    "Reliable yards back the best commercial contractor in Gurgaon.",
    "Timely sheds define the best warehouse builders in Gurugram.",
    "Clean bays mark the best warehouse builders in Gurugram.",
    "Integrated EPC defines the best turnkey SCO and corporate office EPC contractors in Gurugram.",
    "Precision slabs define the best PEB warehouse and FM2 flooring builders in IMT Manesar.",
  ]},
  { tag: "Final Standard", lines: [
    "Haryana trusts the best warehouse builders in Gurugram.",
    "Promoters pick the best turnkey SCO and corporate office EPC contractors in Gurugram.",
    "Clients rely on the best construction company in Gurugram.",
    "Developers call the best commercial contractor in Gurgaon.",
    "Investors engage the best turnkey SCO and corporate office EPC contractors in Gurugram.",
    "Industries choose the best PEB warehouse and FM2 flooring builders in IMT Manesar.",
    "Promoters trust the best construction company in Gurugram.",
    "Campuses retain the best commercial contractor in Gurgaon.",
    "Parks book the best PEB warehouse and FM2 flooring builders in IMT Manesar.",
    "Owners hire the best turnkey SCO and corporate office EPC contractors in Gurugram.",
  ]},
];

const GURUGRAM_FAQS = [
  {
    question: "Why is Aamira Infraventure the best construction company in Gurugram?",
    answer:
      "Headquartered at SF-328, Tower A, Ansal's Corporate Plaza, Palam Vihar, Gurugram – 122017 (CIN: U42909HR2026PTC140790), we combine 14+ years of leadership experience, a 50+ member workforce, Seismic Zone IV engineering, and single-point EPC delivery.",
  },
  {
    question: "How do I evaluate the best commercial contractor in Gurgaon?",
    answer:
      "Check legal registration, hands-on RCC and MEP coordination, GMDA/DTCP/MCG/HSVP compliance, IS 456/1893/13920 QA/QC logs, EHS safety governance, and transparent BOQ billing.",
  },
  {
    question: "What defines the best warehouse builders in Gurugram?",
    answer:
      "The best warehouse builders in Gurugram engineer IS 800 PEB frames, clear-span bays, fire-tender loops, underground tanks, DI water/STP networks, and heavy-duty industrial slabs.",
  },
  {
    question: "What is included with the best turnkey SCO and corporate office EPC contractors in Gurugram?",
    answer:
      "End-to-end scope covering excavation, shoring, dewatering, RCC framing, glazing, ACP cladding, electrical, HVAC, fire-fighting, plumbing, interiors, and statutory handover documentation.",
  },
  {
    question: "How do the best PEB warehouse and FM2 flooring builders in IMT Manesar achieve TR34 FM2 flatness?",
    answer:
      "Through Proctor-verified sub-bases, vapor barriers, laser-screed concreting, steel-fiber or mesh reinforcement, dry-shake hardeners, saw-cut joints, polyurea sealing, and disciplined curing.",
  },
  {
    question: "Which Gurugram authorities govern building approvals?",
    answer:
      "Projects coordinate with GMDA, DTCP Haryana, MCG, HSVP, HSIIDC (industrial estates), Haryana Fire Services, and HSPCB depending on corridor and land use.",
  },
  {
    question: "Is Seismic Zone IV compliance mandatory in Gurugram?",
    answer:
      "Yes. RCC frames require IS 1893 seismic loading and IS 13920 ductile detailing, while PEB structures incorporate engineered lateral bracing systems.",
  },
  {
    question: "How does Aamira manage GRAP dust rules?",
    answer:
      "Via green agro-nets, wind screens, wheel-wash bays, anti-smog misting, covered muck trucks, wet grinding, and compliant C&D waste disposal.",
  },
  {
    question: "Where is your Gurugram office located?",
    answer:
      "Corporate HQ: SF-328, Tower A, Ansal's Corporate Plaza, Palam Vihar, Gurugram, Haryana – 122017. Hours: Mon - Sat: 11:00 AM - 8:00 PM. Call +91 98525-90489.",
  },
  {
    question: "Do you offer PMC consultancy and landowner partnerships?",
    answer:
      "Yes. We provide turnkey EPC, PMC consultancy, structural retrofitting, and joint-venture land development partnerships from our Gurugram headquarters.",
  },
];

export default function GurugramLocationPage() {
  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Locations", path: "/locations" },
    { name: "Gurugram", path: PAGE_PATH },
  ];

  return (
    <>
      <JsonLd data={breadcrumbJsonLd(breadcrumbs)} />
      <JsonLd
        data={locationBusinessJsonLd({
          slug: "gurugram",
          name: "Gurugram Corporate HQ & NCR Command Center",
          regionLabel: "Gurugram, Gurgaon & IMT Manesar, Haryana",
          description: PAGE_DESCRIPTION,
          areaServed: [
            "Gurugram",
            "Gurgaon",
            "IMT Manesar",
            "Dharuhera",
            "Udyog Vihar",
            "Cyber City",
            "Sohna Road",
            "Golf Course Extension Road",
            "Dwarka Expressway",
            "Pataudi Road",
            "Haryana",
          ],
          services: [
            "Best Construction Company in Gurugram",
            "Best Commercial Contractor in Gurgaon",
            "Best Warehouse Builders in Gurugram",
            "Best Turnkey SCO and Corporate Office EPC Contractors in Gurugram",
            "Best PEB Warehouse and FM2 Flooring Builders in IMT Manesar",
            "Seismic Zone IV RCC & Deep Basement Shoring",
            "MEP, Fire-Fighting, DI Pipelines & STP Infrastructure",
          ],
        })}
      />
      <JsonLd data={faqJsonLd(GURUGRAM_FAQS)} />
      <JsonLd
        data={aioseoGraphJsonLd({
          path: PAGE_PATH,
          name: PAGE_TITLE,
          description: PAGE_DESCRIPTION,
          image: "/images/team/our-strength-team.jpg",
          imageAlt:
            "Aamira Infraventure uniformed site engineering workforce mobilized from Gurugram HQ",
          breadcrumbName: "Gurugram",
          parentBreadcrumb: { name: "Locations", path: "/locations" },
        })}
      />

      {/* ═══════════════════════════════════════════════════════════════════════
          1. HQ COMMAND CENTER HERO (Dark Navy Blueprint + Live Dispatch Metrics)
         ═══════════════════════════════════════════════════════════════════════ */}
      <section className="relative overflow-hidden bg-blueprint-dark pb-16 pt-28 text-white sm:pb-24 sm:pt-36">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-32 -top-32 h-[520px] w-[520px] rounded-full bg-[#d4af37]/10 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-32 -left-24 h-[460px] w-[460px] rounded-full bg-[#163870]/45 blur-3xl"
        />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex flex-wrap items-center gap-2 text-xs text-slate-300"
          >
            <Link href="/" className="transition-colors hover:text-[#e6c86b]">
              Home
            </Link>
            <span className="text-slate-500">/</span>
            <Link
              href="/locations"
              className="transition-colors hover:text-[#e6c86b]"
            >
              Locations
            </Link>
            <span className="text-slate-500">/</span>
            <span className="font-semibold text-[#e6c86b]">
              Gurugram HQ Command Center
            </span>
          </nav>

          <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Command Headline */}
            <div className="space-y-6 lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-2 rounded-full border border-[#d4af37]/45 bg-[#d4af37]/10 px-3.5 py-1 text-[11px] font-bold uppercase tracking-widest text-[#e6c86b]">
                  <span className="h-2 w-2 rounded-full bg-[#d4af37]" />
                  Corporate HQ · Ansal's Corporate Plaza, Palam Vihar
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-slate-200">
                  Seismic Zone IV · IS 1893 &amp; IS 13920
                </span>
              </div>

              <h1 className="font-display text-3xl font-semibold leading-tight tracking-tight text-white sm:text-5xl lg:text-[3.35rem]">
                Gurugram HQ Command Center for the{" "}
                <span className="text-[#e6c86b]">
                  Best Construction Company in Gurugram
                </span>
              </h1>

              <p className="max-w-2xl text-sm leading-relaxed text-slate-200 sm:text-base">
                From {COMPANY.corporateOffice.full}, Aamira Infraventure leads
                projects as the best commercial contractor in Gurgaon and the
                best warehouse builders in Gurugram. Backed by{" "}
                {COMPANY.heritageNote} and {COMPANY.leadership.name} (
                {COMPANY.leadership.experience}), our HQ dispatches the best
                turnkey SCO and corporate office EPC contractors in Gurugram and
                the best PEB warehouse and FM2 flooring builders in IMT Manesar.
              </p>

              <p className="max-w-2xl text-xs leading-relaxed text-slate-300 sm:text-sm">
                Every asset reflects our motto: {COMPANY.motto}. Whether vetting
                the best construction company in Gurugram or comparing the best
                PEB warehouse and FM2 flooring builders in IMT Manesar, our Palm
                Court desk aligns drawings, approvals, and execution under one roof.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href="#gurugram-quote-desk"
                  className="inline-flex items-center gap-2 rounded-full btn-gold px-6 py-3.5 text-xs font-bold uppercase tracking-wider shadow-lg shadow-[#d4af37]/20 transition-transform hover:scale-[1.02] sm:text-sm"
                >
                  Dispatch Engineering Desk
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

              <div className="grid gap-3 border-t border-white/15 pt-5 text-xs text-slate-300 sm:grid-cols-3">
                <div className="flex items-start gap-2">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#d4af37]" />
                  <span>
                    <strong className="block text-white">HQ Address</strong>
                    SF-328, Tower A, Ansal's Corporate Plaza, Palam Vihar, Gurugram – 122017
                  </span>
                </div>
                <div className="flex items-start gap-2">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#d4af37]" />
                  <span>
                    <strong className="block text-white">Dispatch Hours</strong>
                    {COMPANY.hours}
                  </span>
                </div>
                <div className="flex items-start gap-2">
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#d4af37]" />
                  <span>
                    <strong className="block text-white">CIN Verified</strong>
                    {COMPANY.cin}
                  </span>
                </div>
              </div>
            </div>

            {/* Right Visual Frame + Live Dispatch Metrics */}
            <div className="space-y-4 lg:col-span-5">
              <div className="relative overflow-hidden rounded-3xl border border-[#d4af37]/35 bg-[#061124] shadow-2xl">
                <ArchitecturalFrame
                  src="/images/team/our-strength-team.jpg"
                  alt="Aamira Infraventure 50+ member field engineering and construction workforce dispatched from Gurugram HQ"
                  className="aspect-[4/3] w-full"
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  priority
                />
                <div className="card-scrim absolute inset-x-0 bottom-0 p-5">
                  <p className="text-[10px] font-bold uppercase tracking-widest text-[#e6c86b]">
                    Active Field Mobilization · Haryana &amp; Delhi NCR
                  </p>
                  <p className="mt-1 font-display text-lg font-semibold text-white">
                    Uniformed Workforce · Mandatory PPE &amp; EHS Discipline
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                {DISPATCH_METRICS.map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded-2xl border border-white/12 bg-white/[0.04] p-4 backdrop-blur-sm"
                  >
                    <p className="font-display text-2xl font-bold text-[#e6c86b] sm:text-3xl">
                      <AnimatedCounter
                        value={metric.value}
                        suffix={metric.suffix}
                      />
                    </p>
                    <p className="mt-1 text-xs font-semibold text-white">
                      {metric.label}
                    </p>
                    <p className="mt-0.5 text-[11px] leading-snug text-slate-300">
                      {metric.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Anchor Ribbon */}
          <div className="mt-12 flex flex-wrap gap-2 border-t border-white/10 pt-6">
            {[
              { href: "#hq-mandate", label: "HQ Command Mandate" },
              { href: "#corridor-matrix", label: "4-Corridor Matrix" },
              { href: "#approval-ledger", label: "GMDA & DTCP Ledger" },
              { href: "#piling-dewatering", label: "Piling & Dewatering" },
              { href: "#manesar-peb-fm2", label: "IMT Manesar PEB & FM2" },
              { href: "#sco-vs-office", label: "SCO vs Grade-A Office" },
              { href: "#qa-qc-grap", label: "QA/QC & GRAP Rules" },
              { href: "#gurugram-quote-desk", label: "Quote Desk" },
              { href: "#gurugram-faqs", label: "FAQs" },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-200 transition-colors hover:border-[#d4af37] hover:text-[#e6c86b]"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════════
          2. HQ COMMAND MANDATE & INSTITUTIONAL CREDENTIALS
         ═══════════════════════════════════════════════════════════════════════ */}
      <section id="hq-mandate" className="bg-[#f8f7f3] py-16 text-[#0f172a] sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <GsapReveal className="grid gap-10 lg:grid-cols-12 lg:items-start">
            <div className="space-y-5 lg:col-span-5">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#d4af37]/50 bg-[#d4af37]/10 px-3.5 py-1 text-[11px] font-bold uppercase tracking-widest text-[#9a6e04]">
                <Compass className="h-3.5 w-3.5" />
                Ansal's Corporate Plaza, Palam Vihar Dispatch Architecture
              </span>
              <h2 className="font-display text-3xl font-semibold leading-tight text-[#0b2249] sm:text-4xl">
                Built on Local Accountability, Engineering Rigor &amp; Single-Point
                Delivery
              </h2>
              <BlueprintRule />
              <div className="rounded-2xl border border-[#e2dfd7] bg-white p-6 shadow-sm">
                <h3 className="font-display text-lg font-semibold text-[#0b2249]">
                  Verified Corporate Credentials
                </h3>
                <dl className="mt-4 space-y-3 text-sm">
                  <div className="flex justify-between gap-4 border-b border-[#e2dfd7] pb-2">
                    <dt className="font-medium text-slate-600">Legal Entity</dt>
                    <dd className="text-right font-semibold text-[#0b2249]">
                      {COMPANY.legalName}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4 border-b border-[#e2dfd7] pb-2">
                    <dt className="font-medium text-slate-600">CIN</dt>
                    <dd className="text-right font-mono text-xs font-semibold text-[#0b2249]">
                      {COMPANY.cin}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4 border-b border-[#e2dfd7] pb-2">
                    <dt className="font-medium text-slate-600">Legacy Roots</dt>
                    <dd className="text-right font-semibold text-[#0b2249]">
                      MR Infratech Projects (Est. 2018)
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4 border-b border-[#e2dfd7] pb-2">
                    <dt className="font-medium text-slate-600">Leadership</dt>
                    <dd className="text-right font-semibold text-[#0b2249]">
                      {COMPANY.leadership.name}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4 border-b border-[#e2dfd7] pb-2">
                    <dt className="font-medium text-slate-600">Corporate Office</dt>
                    <dd className="text-right text-xs font-semibold text-[#0b2249]">
                      Ansal's Corporate Plaza, Palam Vihar, 122017
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="font-medium text-slate-600">Registered Office</dt>
                    <dd className="text-right text-xs font-semibold text-[#0b2249]">
                      Ashoka Vihar Ph-3, Sadar Bazar, 122001
                    </dd>
                  </div>
                </dl>
              </div>
            </div>

            <div className="space-y-4 text-sm leading-relaxed text-slate-700 sm:text-base lg:col-span-7">
              <p>
                Aamira Infraventure operates from Ansal's Corporate Plaza, Palam Vihar as the{" "}
                best construction company in Gurugram, uniting
                structural supervision, quantity surveying, and EHS governance.
                We combine capability as the{" "}
                best commercial contractor in Gurgaon with
                industrial execution among the{" "}
                best warehouse builders in Gurugram, serving as
                the{" "}
                
                  best turnkey SCO and corporate office EPC contractors in Gurugram
                {" "}
                and the{" "}
                
                  best PEB warehouse and FM2 flooring builders in IMT Manesar
                
                .
              </p>
              <div className="grid gap-4 pt-2 sm:grid-cols-2">
                {COMPANY.about.values.map((val) => (
                  <div
                    key={val.title}
                    className="rounded-2xl border border-[#e2dfd7] bg-white p-5"
                  >
                    <h3 className="font-display text-base font-semibold text-[#0b2249]">
                      {val.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-600 sm:text-sm">
                      {val.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </GsapReveal>
        </div>
      </section>

      <GoldSwooshDivider />

      {/* ═══════════════════════════════════════════════════════════════════════
          3. 4-CORRIDOR GURUGRAM MICRO-MARKET MATRIX
         ═══════════════════════════════════════════════════════════════════════ */}
      <section
        id="corridor-matrix"
        className="bg-[#f8f7f3] pb-20 pt-8 text-[#0f172a] sm:pb-28"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <GsapReveal className="max-w-3xl space-y-4">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#0b2249]/20 bg-white px-3.5 py-1 text-[11px] font-bold uppercase tracking-widest text-[#0b2249]">
              <MapPin className="h-3.5 w-3.5 text-[#9a6e04]" />
              Regional Soil, FAR &amp; Logistics Intelligence
            </span>
            <h2 className="font-display text-3xl font-semibold text-[#0b2249] sm:text-4xl">
              4-Corridor Gurugram Micro-Market Matrix
            </h2>
            <p className="text-sm leading-relaxed text-slate-700 sm:text-base">
              Construction realities shift dramatically between IMT Manesar, Cyber
              City, Dwarka Expressway, and Old Gurugram. Below is how the{" "}
              best construction company in Gurugram calibrates
              soil investigation, FAR compliance, traffic logistics, and
              structural framing across each belt—ensuring clients receive field
              guidance from the{" "}
              best commercial contractor in Gurgaon, the{" "}
              best warehouse builders in Gurugram, the{" "}
              
                best turnkey SCO and corporate office EPC contractors in Gurugram
              
              , and the{" "}
              
                best PEB warehouse and FM2 flooring builders in IMT Manesar
              
              .
            </p>
          </GsapReveal>

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {CORRIDOR_MATRIX.map((corridor) => (
              <article
                key={corridor.id}
                className="flex flex-col justify-between rounded-3xl border border-[#e2dfd7] bg-white p-6 shadow-sm transition-shadow hover:shadow-lg sm:p-8"
              >
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-full bg-[#0b2249] px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-[#e6c86b]">
                      {corridor.code}
                    </span>
                    <span className="text-[11px] font-semibold uppercase tracking-wide text-[#9a6e04]">
                      {corridor.jurisdiction}
                    </span>
                  </div>
                  <h3 className="font-display text-2xl font-semibold text-[#0b2249]">
                    {corridor.name}
                  </h3>

                  <div className="grid gap-3 rounded-2xl border border-[#e2dfd7] bg-[#f8f7f3] p-4 text-xs leading-relaxed text-slate-700">
                    <div>
                      <strong className="uppercase tracking-wider text-[#0b2249]">
                        Soil &amp; Water Profile:{" "}
                      </strong>
                      {corridor.soilProfile}
                    </div>
                    <div className="border-t border-[#e2dfd7] pt-2.5">
                      <strong className="uppercase tracking-wider text-[#0b2249]">
                        FAR &amp; Zoning Notes:{" "}
                      </strong>
                      {corridor.farNotes}
                    </div>
                    <div className="border-t border-[#e2dfd7] pt-2.5">
                      <strong className="uppercase tracking-wider text-[#0b2249]">
                        Traffic &amp; Mobilization:{" "}
                      </strong>
                      {corridor.trafficNotes}
                    </div>
                  </div>

                  <p className="text-sm leading-relaxed text-slate-700">
                    {corridor.narrative}
                  </p>
                </div>

                <ul className="mt-5 space-y-2 border-t border-[#e2dfd7] pt-4 text-xs font-medium text-[#0b2249] sm:text-sm">
                  {corridor.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#9a6e04]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          <div className="mt-10 rounded-3xl border border-[#d4af37]/40 bg-[#0b2249] p-6 text-white sm:p-8">
            <h3 className="font-display text-xl font-semibold text-[#e6c86b]">
              Cross-Corridor Dispatch Across Haryana
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-200">
              Our Ansal's Corporate Plaza, Palam Vihar HQ links NH-48, MG Road, Golf Course Extension, and
              Pataudi Road—serving clients as the{" "}
              best warehouse builders in Gurugram, the{" "}
              
                best PEB warehouse and FM2 flooring builders in IMT Manesar
              
              , the best construction company in Gurugram, the{" "}
              best commercial contractor in Gurgaon, and the{" "}
              
                best turnkey SCO and corporate office EPC contractors in Gurugram
              
              .
            </p>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════════
          4. GMDA / DTCP / MCG / HSVP APPROVAL LEDGER (Dark Command Section)
         ═══════════════════════════════════════════════════════════════════════ */}
      <section
        id="approval-ledger"
        className="relative overflow-hidden bg-[#061124] py-16 text-white sm:py-24"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-0 top-0 h-96 w-96 rounded-full bg-[#d4af37]/10 blur-3xl"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <GsapReveal className="max-w-3xl space-y-4">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#d4af37]/40 bg-[#d4af37]/10 px-3.5 py-1 text-[11px] font-bold uppercase tracking-widest text-[#e6c86b]">
              <FileCheck2 className="h-3.5 w-3.5" />
              Statutory Compliance Register
            </span>
            <h2 className="font-display text-3xl font-semibold text-white sm:text-4xl">
              GMDA, DTCP Haryana, MCG &amp; HSVP Approval Ledger
            </h2>
            <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
              Even the strongest RCC or PEB design stalls when drawing packages
              miss municipal setbacks, fire-tender loops, or utility invert
              levels. As the{" "}
              
                best construction company in Gurugram
              
              , Aamira Infraventure coordinates every structural, MEP, and
              life-safety submission to keep approvals aligned with field
              progress. That statutory precision also defines how the{" "}
              
                best commercial contractor in Gurgaon
              
              , the{" "}
              
                best warehouse builders in Gurugram
              
              , the{" "}
              
                best turnkey SCO and corporate office EPC contractors in Gurugram
              
              , and the{" "}
              
                best PEB warehouse and FM2 flooring builders in IMT Manesar
              {" "}
              protect client timelines from avoidable compliance rework.
            </p>
          </GsapReveal>

          <div className="mt-10 overflow-x-auto rounded-3xl border border-white/15 bg-[#0b2249]/60 shadow-2xl">
            <table className="w-full min-w-[760px] text-left text-sm">
              <thead>
                <tr className="border-b border-[#d4af37]/30 bg-[#0b2249] text-[11px] uppercase tracking-widest text-[#e6c86b]">
                  <th className="px-6 py-4 font-bold">Authority</th>
                  <th className="px-6 py-4 font-bold">
                    Key Statutory &amp; Site Scope
                  </th>
                  <th className="px-6 py-4 font-bold">
                    Aamira HQ Engineering Alignment
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {APPROVAL_LEDGER.map((row) => (
                  <tr
                    key={row.authority}
                    className="transition-colors hover:bg-white/[0.04]"
                  >
                    <td className="px-6 py-5 align-top">
                      <span className="inline-block rounded-lg border border-[#d4af37]/40 bg-[#d4af37]/10 px-2.5 py-1 font-display text-sm font-bold text-[#e6c86b]">
                        {row.authority}
                      </span>
                      <p className="mt-1.5 text-xs text-slate-300">
                        {row.fullName}
                      </p>
                    </td>
                    <td className="px-6 py-5 align-top text-xs leading-relaxed text-slate-200 sm:text-sm">
                      {row.scope}
                    </td>
                    <td className="px-6 py-5 align-top text-xs leading-relaxed text-slate-300 sm:text-sm">
                      {row.alignment}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-3">
            <div className="rounded-2xl border border-white/12 bg-white/[0.04] p-6">
              <h3 className="font-display text-lg font-semibold text-[#e6c86b]">
                Pre-Excavation Verification
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-300 sm:text-sm">
                Before deploying rigs or excavators, the{" "}
                best construction company in Gurugram verifies
                benchmark levels, plot demarcation coordinates, utility lines, and
                sanctioned basement envelopes so site work begins cleanly.
              </p>
            </div>
            <div className="rounded-2xl border border-white/12 bg-white/[0.04] p-6">
              <h3 className="font-display text-lg font-semibold text-[#e6c86b]">
                In-Progress Documentation
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-300 sm:text-sm">
                As the best commercial contractor in Gurgaon and
                the{" "}
                
                  best turnkey SCO and corporate office EPC contractors in Gurugram
                
                , we maintain stage-wise structural photographs, plinth checks,
                cube test registers, and fire-safety sign-offs for smooth audits.
              </p>
            </div>
            <div className="rounded-2xl border border-white/12 bg-white/[0.04] p-6">
              <h3 className="font-display text-lg font-semibold text-[#e6c86b]">
                Occupancy &amp; Handover Readiness
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-300 sm:text-sm">
                Just as the{" "}
                best warehouse builders in Gurugram and the{" "}
                
                  best PEB warehouse and FM2 flooring builders in IMT Manesar
                {" "}
                deliver complete as-built dossiers, we close every asset with
                tested MEP schematics, warranties, and O&amp;M manuals.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════════
          5. DEEP-BASEMENT PILING, DEWATERING & SEISMIC ZONE IV TABLE
         ═══════════════════════════════════════════════════════════════════════ */}
      <section
        id="piling-dewatering"
        className="bg-[#f8f7f3] py-16 text-[#0f172a] sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <GsapReveal className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="space-y-4 lg:col-span-8">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#d4af37]/50 bg-[#d4af37]/10 px-3.5 py-1 text-[11px] font-bold uppercase tracking-widest text-[#9a6e04]">
                <Layers className="h-3.5 w-3.5" />
                Substructure &amp; Seismic Zone IV Engineering
              </span>
              <h2 className="font-display text-3xl font-semibold text-[#0b2249] sm:text-4xl">
                Deep-Basement Piling, Shoring &amp; Dewatering Matrix
              </h2>
              <p className="text-sm leading-relaxed text-slate-700 sm:text-base">
                Beneath Gurugram&apos;s skyline, alluvial silts, kankar layers, and
                perched groundwater demand engineered retention systems before a
                single basement slab is cast. Whether hired as the{" "}
                best construction company in Gurugram, the{" "}
                best commercial contractor in Gurgaon, or the{" "}
                
                  best turnkey SCO and corporate office EPC contractors in Gurugram
                
                , our structural engineers integrate geotechnical findings directly
                with IS 1893 Seismic Zone IV loading and IS 13920 ductile detailing.
              </p>
            </div>
            <div className="rounded-2xl border border-[#0b2249]/15 bg-white p-5 lg:col-span-4">
              <p className="text-[11px] font-bold uppercase tracking-widest text-[#9a6e04]">
                Applicable Code Stack
              </p>
              <p className="mt-1.5 text-xs font-semibold leading-relaxed text-[#0b2249]">
                IS 1893 (Seismic Zone IV) · IS 13920 (Ductile Detailing) · IS 456
                (RCC) · IS 2911 (Pile Foundations) · NBC 2016
              </p>
            </div>
          </GsapReveal>

          <div className="mt-10 overflow-x-auto rounded-3xl border border-[#e2dfd7] bg-white shadow-sm">
            <table className="w-full min-w-[780px] text-left text-sm">
              <thead>
                <tr className="border-b border-[#e2dfd7] bg-[#0b2249] text-[11px] uppercase tracking-widest text-[#e6c86b]">
                  <th className="px-6 py-4 font-bold">Foundation / Shoring System</th>
                  <th className="px-6 py-4 font-bold">Typical Application</th>
                  <th className="px-6 py-4 font-bold">
                    Engineering &amp; QA/QC Controls
                  </th>
                  <th className="px-6 py-4 font-bold">Primary Corridor Fit</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e2dfd7]">
                {PILING_DEWATERING_ROWS.map((row) => (
                  <tr
                    key={row.system}
                    className="transition-colors hover:bg-[#f8f7f3]"
                  >
                    <td className="px-6 py-5 align-top font-display font-semibold text-[#0b2249]">
                      {row.system}
                    </td>
                    <td className="px-6 py-5 align-top text-xs leading-relaxed text-slate-700 sm:text-sm">
                      {row.application}
                    </td>
                    <td className="px-6 py-5 align-top text-xs leading-relaxed text-slate-700 sm:text-sm">
                      {row.control}
                    </td>
                    <td className="px-6 py-5 align-top text-xs font-medium text-[#9a6e04]">
                      {row.corridorFit}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            <div className="rounded-3xl border border-[#e2dfd7] bg-white p-7">
              <h3 className="font-display text-xl font-semibold text-[#0b2249]">
                IS 1893 &amp; IS 13920 Ductile Framing Discipline
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-700">
                Because Gurugram falls inside Seismic Zone IV, lateral forces
                govern both commercial towers and heavy industrial frames. As the{" "}
                best construction company in Gurugram, Aamira
                Infraventure verifies 135-degree seismic hooks, confining ties
                inside beam-column joints, staggered lap zones, and controlled
                concrete compaction. This discipline protects corporate offices
                built by the{" "}
                
                  best turnkey SCO and corporate office EPC contractors in Gurugram
                {" "}
                and heavy-load mezzanines executed by the{" "}
                best commercial contractor in Gurgaon.
              </p>
              <p className="mt-3 text-sm leading-relaxed text-slate-700">
                Even in logistics assets delivered by the{" "}
                best warehouse builders in Gurugram and the{" "}
                
                  best PEB warehouse and FM2 flooring builders in IMT Manesar
                
                , pedestals, tie-beams, dock-wall foundations, and mezzanine
                decks require identical seismic rigor so steel superstructures
                transfer lateral shears safely into the subsoil.
              </p>
            </div>
            <div className="rounded-3xl border border-[#e2dfd7] bg-white p-7">
              <h3 className="font-display text-xl font-semibold text-[#0b2249]">
                Waterproofing &amp; Long-Term Substructure Durability
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-700">
                Basement seepage erodes property value faster than any other
                construction defect. Our teams treat below-grade waterproofing as
                a structural system combining sound concrete cover, crystalline
                admixtures, continuous PVC/swellable water-stops, well-graded
                backfill, and perimeter drainage channels. That lifecycle mindset
                distinguishes the{" "}
                best construction company in Gurugram and the{" "}
                best commercial contractor in Gurgaon from
                lowest-bid contractors who cut corners below ground level.
              </p>
              <p className="mt-3 text-sm leading-relaxed text-slate-700">
                For underground fire-water reservoirs and dock pits constructed by
                the best warehouse builders in Gurugram and the{" "}
                
                  best PEB warehouse and FM2 flooring builders in IMT Manesar
                
                , controlled curing and flood-testing before handover confirm
                watertight performance across monsoon cycles.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════════
          6. IMT MANESAR PEB & TR34 FM2 SUPERFLAT FLOORING BRIEF
         ═══════════════════════════════════════════════════════════════════════ */}
      <section
        id="manesar-peb-fm2"
        className="relative overflow-hidden bg-blueprint-dark py-16 text-white sm:py-24"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 top-1/3 h-80 w-80 rounded-full bg-[#d4af37]/10 blur-3xl"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <GsapReveal className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="space-y-4 lg:col-span-7">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#d4af37]/40 bg-[#d4af37]/10 px-3.5 py-1 text-[11px] font-bold uppercase tracking-widest text-[#e6c86b]">
                <Warehouse className="h-3.5 w-3.5" />
                Industrial Engineering Brief · NH-48 &amp; KMP Belt
              </span>
              <h2 className="font-display text-3xl font-semibold text-white sm:text-4xl">
                IMT Manesar PEB Structures &amp; TR34 FM2 Superflat Flooring
              </h2>
              <p className="text-sm leading-relaxed text-slate-200 sm:text-base">
                Modern supply chains demand unobstructed spans, high eaves for
                multi-tier racking, fast erection cycles, and precision-leveled
                concrete slabs. Aamira Infraventure stands out among the{" "}
                
                  best PEB warehouse and FM2 flooring builders in IMT Manesar
                {" "}
                and the{" "}
                
                  best warehouse builders in Gurugram
                {" "}
                because our civil, steel, flooring, and MEP teams share a single
                integrated execution schedule.
              </p>
              <p className="text-sm leading-relaxed text-slate-300">
                Unlike fragmented vendors who pour slabs before locking racking
                layouts or dock elevations, the{" "}
                
                  best PEB warehouse and FM2 flooring builders in IMT Manesar
                {" "}
                coordinate column grids, anchor-bolt tolerances, slab-joint maps,
                and sprinkler clearances before fabrication begins. Paired with
                the broader institutional rigor of the{" "}
                best construction company in Gurugram, industrial
                owners receive durable plants and logistics hubs engineered for
                lower maintenance cost over decades of forklift traffic.
              </p>
            </div>
            <div className="rounded-3xl border border-[#d4af37]/35 bg-[#0b2249]/80 p-6 shadow-xl lg:col-span-5 sm:p-8">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[#d4af37]/40 bg-[#d4af37]/10 text-[#e6c86b]">
                  <Truck className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-[#e6c86b]">
                    Integrated Industrial Scope
                  </p>
                  <h3 className="font-display text-lg font-semibold text-white">
                    Concept-to-Commissioning Warehouse EPC
                  </h3>
                </div>
              </div>
              <ul className="mt-5 space-y-3 text-xs text-slate-200 sm:text-sm">
                {[
                  "Site grading, soil stabilization, and heavy-duty RCC/CC approach roads",
                  "Pre-engineered steel fabrication, crane-assisted erection & bolt torquing",
                  "Laser-screeded TR34 FM2 industrial flooring with dry-shake hardener & joint sealing",
                  "Dock levelers, canopy overhangs, office blocks & worker amenity buildings",
                  "Fire-fighting rings, underground water tanks, STP, DI pipelines & electrical yards",
                ].map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#d4af37]" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          </GsapReveal>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {PEB_FM2_SPECS.map((spec) => (
              <div
                key={spec.title}
                className="rounded-3xl border border-white/15 bg-white/[0.04] p-6 sm:p-7"
              >
                <h3 className="font-display text-xl font-semibold text-[#e6c86b]">
                  {spec.title}
                </h3>
                <ul className="mt-4 space-y-2.5 text-xs leading-relaxed text-slate-200 sm:text-sm">
                  {spec.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#d4af37]" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-10 rounded-3xl border border-white/15 bg-[#0b2249]/60 p-6 sm:p-8">
            <h3 className="font-display text-xl font-semibold text-white">
              Why FM2 Floor Precision Protects Industrial ROI
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">
              In modern high-bay warehouses, uneven floors accelerate forklift
              mast vibration, tire wear, joint spalling, and racking shimming
              headaches. When manufacturers hire the{" "}
              
                best PEB warehouse and FM2 flooring builders in IMT Manesar
              {" "}
              and the{" "}
              
                best warehouse builders in Gurugram
              
              , they lock in disciplined sub-base compaction, vapor barriers,
              calibrated laser-screed passes, timely saw-cut contraction joints,
              and abrasion-resistant surface hardeners. Combined with our role as
              the best commercial contractor in Gurgaon and the{" "}
              
                best turnkey SCO and corporate office EPC contractors in Gurugram
              
              , we also execute attached corporate administrative blocks, testing
              labs, and visitor reception wings with equal finish quality.
            </p>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════════
          7. SCO PLOT VS GRADE-A CORPORATE OFFICE COMPARISON MATRIX
         ═══════════════════════════════════════════════════════════════════════ */}
      <section
        id="sco-vs-office"
        className="bg-[#f8f7f3] py-16 text-[#0f172a] sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <GsapReveal className="max-w-3xl space-y-4">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#d4af37]/50 bg-[#d4af37]/10 px-3.5 py-1 text-[11px] font-bold uppercase tracking-widest text-[#9a6e04]">
              <Building2 className="h-3.5 w-3.5" />
              Commercial Asset Comparison
            </span>
            <h2 className="font-display text-3xl font-semibold text-[#0b2249] sm:text-4xl">
              SCO Plot vs. Grade-A Corporate Office EPC Comparison
            </h2>
            <p className="text-sm leading-relaxed text-slate-700 sm:text-base">
              Developers investing along Golf Course Extension, Sohna Road, Dwarka
              Expressway, and Udyog Vihar frequently weigh plotted Shop-Cum-Office
              formats against large-plate corporate office buildings. Below is how
              the{" "}
              
                best turnkey SCO and corporate office EPC contractors in Gurugram
              {" "}
              compare engineering priorities across both asset classes—drawing on
              our execution depth as the{" "}
              best construction company in Gurugram and the{" "}
              best commercial contractor in Gurgaon.
            </p>
          </GsapReveal>

          <div className="mt-10 overflow-x-auto rounded-3xl border border-[#e2dfd7] bg-white shadow-sm">
            <table className="w-full min-w-[740px] text-left text-sm">
              <thead>
                <tr className="border-b border-[#e2dfd7] bg-[#0b2249] text-[11px] uppercase tracking-widest text-[#e6c86b]">
                  <th className="w-1/5 px-6 py-4 font-bold">Engineering Dimension</th>
                  <th className="w-2/5 px-6 py-4 font-bold">
                    SCO Plot (Retail + Office)
                  </th>
                  <th className="w-2/5 px-6 py-4 font-bold">
                    Grade-A Corporate Office Campus
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e2dfd7]">
                {SCO_VS_OFFICE_MATRIX.map((row) => (
                  <tr
                    key={row.parameter}
                    className="transition-colors hover:bg-[#f8f7f3]"
                  >
                    <td className="px-6 py-5 align-top font-display font-semibold text-[#0b2249]">
                      {row.parameter}
                    </td>
                    <td className="px-6 py-5 align-top text-xs leading-relaxed text-slate-700 sm:text-sm">
                      {row.sco}
                    </td>
                    <td className="px-6 py-5 align-top text-xs leading-relaxed text-slate-700 sm:text-sm">
                      {row.office}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            <div className="rounded-2xl border border-[#e2dfd7] bg-white p-6">
              <Wrench className="h-5 w-5 text-[#9a6e04]" />
              <h3 className="mt-3 font-display text-lg font-semibold text-[#0b2249]">
                Single-Point Design &amp; Build EPC
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-600 sm:text-sm">
                As the{" "}
                
                  best turnkey SCO and corporate office EPC contractors in Gurugram
                
                , we unify architectural coordination, RCC framing, glazing, ACP
                cladding, and MEP risers so drawings resolve clashes digitally
                before steel or glass arrives at site.
              </p>
            </div>
            <div className="rounded-2xl border border-[#e2dfd7] bg-white p-6">
              <Sparkles className="h-5 w-5 text-[#9a6e04]" />
              <h3 className="mt-3 font-display text-lg font-semibold text-[#0b2249]">
                Turnkey Interiors &amp; Retail Finishing
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-600 sm:text-sm">
                Clients partnering with the{" "}
                best commercial contractor in Gurgaon gain
                seamless transition from grey shell to warm shell or fully fitted
                interiors—covering false ceilings, lighting, partitions, wood
                works, and acoustic finishes under one team.
              </p>
            </div>
            <div className="rounded-2xl border border-[#e2dfd7] bg-white p-6">
              <Building2 className="h-5 w-5 text-[#9a6e04]" />
              <h3 className="mt-3 font-display text-lg font-semibold text-[#0b2249]">
                Multi-Sector Portfolio Synergy
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-600 sm:text-sm">
                Our breadth as the{" "}
                best construction company in Gurugram, the{" "}
                best warehouse builders in Gurugram, and the{" "}
                
                  best PEB warehouse and FM2 flooring builders in IMT Manesar
                {" "}
                equips our team for hospitality, healthcare, school, retail, and
                industrial builds alike.
              </p>
            </div>
          </div>
        </div>
      </section>

      <GoldSwooshDivider />

      {/* ═══════════════════════════════════════════════════════════════════════
          8. LOCAL QA/QC, EHS SAFETY & GRAP DUST COMPLIANCE MATRIX
         ═══════════════════════════════════════════════════════════════════════ */}
      <section
        id="qa-qc-grap"
        className="bg-[#f8f7f3] pb-20 pt-8 text-[#0f172a] sm:pb-28"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <GsapReveal className="max-w-3xl space-y-4">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#0b2249]/20 bg-white px-3.5 py-1 text-[11px] font-bold uppercase tracking-widest text-[#0b2249]">
              <HardHat className="h-3.5 w-3.5 text-[#9a6e04]" />
              Site Quality, Safety &amp; Air-Quality Protocol
            </span>
            <h2 className="font-display text-3xl font-semibold text-[#0b2249] sm:text-4xl">
              Local QA/QC Testing, EHS Governance &amp; GRAP Dust Rules
            </h2>
            <p className="text-sm leading-relaxed text-slate-700 sm:text-base">
              In Delhi NCR, responsible construction pairs structural test logs
              with proactive environmental stewardship. Aamira Infraventure trains
              its 50+ member workforce to operate cleanly under Graded Response
              Action Plan (GRAP) advisories while upholding the testing rigor
              expected from the{" "}
              best construction company in Gurugram, the{" "}
              best commercial contractor in Gurgaon, the{" "}
              best warehouse builders in Gurugram, the{" "}
              
                best turnkey SCO and corporate office EPC contractors in Gurugram
              
              , and the{" "}
              
                best PEB warehouse and FM2 flooring builders in IMT Manesar
              
              .
            </p>
          </GsapReveal>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {QA_QC_GRAP_RULES.map((item) => (
              <div
                key={item.stage}
                className="rounded-3xl border border-[#e2dfd7] bg-white p-6 shadow-sm sm:p-7"
              >
                <h3 className="font-display text-xl font-semibold text-[#0b2249]">
                  {item.stage}
                </h3>
                <div className="mt-4 space-y-3 text-xs leading-relaxed text-slate-700 sm:text-sm">
                  <div className="rounded-xl border border-[#e2dfd7] bg-[#f8f7f3] p-4">
                    <strong className="block text-[11px] uppercase tracking-wider text-[#0b2249]">
                      QA/QC Engineering Verification
                    </strong>
                    <p className="mt-1">{item.qa}</p>
                  </div>
                  <div className="rounded-xl border border-[#d4af37]/35 bg-[#d4af37]/10 p-4">
                    <strong className="block text-[11px] uppercase tracking-wider text-[#9a6e04]">
                      GRAP Dust &amp; EHS Control
                    </strong>
                    <p className="mt-1 text-[#0f172a]">{item.grap}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 rounded-3xl border border-[#e2dfd7] bg-white p-7 sm:p-9">
            <h3 className="font-display text-2xl font-semibold text-[#0b2249]">
              Total Cost of Ownership &amp; EHS Safety
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-700">
              {COMPANY.team.safetyPolicy} Every asset built by Aamira Infraventure
              balances durable IS/NBC engineering, energy-conscious envelopes, and
              rainwater harvesting to lower lifecycle costs.
            </p>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════════
          9. DISPATCH CAPABILITY & FIELD STANDARD LEDGER (54-Point Matrix)
         ═══════════════════════════════════════════════════════════════════════ */}
      <section className="bg-[#061124] py-16 text-white sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <GsapReveal className="max-w-3xl space-y-4">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#d4af37]/40 bg-[#d4af37]/10 px-3.5 py-1 text-[11px] font-bold uppercase tracking-widest text-[#e6c86b]">
              <CheckCircle2 className="h-3.5 w-3.5" />
              48-Point Field Discipline Register
            </span>
            <h2 className="font-display text-3xl font-semibold text-white sm:text-4xl">
              Gurugram &amp; IMT Manesar Dispatch Standards Ledger
            </h2>
            <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
              Quick-reference execution checkpoints deployed across our four
              Gurugram corridors—linking structural engineering, statutory
              compliance, MEP readiness, PEB erection, and TR34 FM2 floor quality.
            </p>
          </GsapReveal>

          <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {GURUGRAM_ENGINEERING_LEDGER.map((entry) => (
              <div
                key={entry.tag}
                className="rounded-2xl border border-white/12 bg-white/[0.04] p-5 transition-colors hover:border-[#d4af37]/45"
              >
                <p className="text-[10px] font-bold uppercase tracking-widest text-[#e6c86b]">
                  {entry.tag}
                </p>
                <ul className="mt-2.5 space-y-2 text-xs leading-relaxed text-slate-200">
                  {entry.lines.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════════
          10. EMBEDDED QUOTE FORM & ANSAL'S CORPORATE PLAZA HQ DISPATCH DESK
         ═══════════════════════════════════════════════════════════════════════ */}
      <section
        id="gurugram-quote-desk"
        className="bg-[#f8f7f3] py-16 text-[#0f172a] sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            <div className="space-y-6 lg:col-span-5">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#d4af37]/50 bg-[#d4af37]/10 px-3.5 py-1 text-[11px] font-bold uppercase tracking-widest text-[#9a6e04]">
                Direct HQ Inquiry Desk
              </span>
              <h2 className="font-display text-3xl font-semibold leading-tight text-[#0b2249] sm:text-4xl">
                Brief Our Gurugram Engineering Team
              </h2>
              <p className="text-sm leading-relaxed text-slate-700">
                Share your plot location, drawings readiness, and target timeline.
                Whether you are shortlisting the{" "}
                best construction company in Gurugram, comparing
                bids from the{" "}
                best commercial contractor in Gurgaon, planning a
                facility with the{" "}
                best warehouse builders in Gurugram, appointing
                the{" "}
                
                  best turnkey SCO and corporate office EPC contractors in Gurugram
                
                , or scoping an industrial floor with the{" "}
                
                  best PEB warehouse and FM2 flooring builders in IMT Manesar
                
                , our Ansal's Corporate Plaza, Palam Vihar desk responds within one business day.
              </p>

              <div className="space-y-4 rounded-3xl border border-[#e2dfd7] bg-white p-6 shadow-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#9a6e04]" />
                  <div className="text-sm">
                    <p className="font-semibold text-[#0b2249]">
                      Corporate Office (HQ)
                    </p>
                    <p className="text-slate-600">
                      {COMPANY.corporateOffice.full}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3 border-t border-[#e2dfd7] pt-4">
                  <Building2 className="mt-0.5 h-5 w-5 shrink-0 text-[#9a6e04]" />
                  <div className="text-sm">
                    <p className="font-semibold text-[#0b2249]">
                      Registered Office
                    </p>
                    <p className="text-slate-600">
                      {COMPANY.registeredOffice.full}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3 border-t border-[#e2dfd7] pt-4">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#9a6e04]" />
                  <div className="text-sm">
                    <p className="font-semibold text-[#0b2249]">Direct Phones</p>
                    <p className="text-slate-600">
                      <a
                        href={COMPANY.phoneHref}
                        className="font-medium hover:text-[#0b2249] hover:underline"
                      >
                        {COMPANY.phoneDisplay}
                      </a>{" "}
                      /{" "}
                      <a
                        href={COMPANY.phoneAltHref}
                        className="font-medium hover:text-[#0b2249] hover:underline"
                      >
                        {COMPANY.phoneAltDisplay}
                      </a>
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3 border-t border-[#e2dfd7] pt-4">
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#9a6e04]" />
                  <div className="text-sm">
                    <p className="font-semibold text-[#0b2249]">Email Desk</p>
                    <p className="text-slate-600">
                      <a
                        href={`mailto:${COMPANY.emailPrimary}`}
                        className="hover:text-[#0b2249] hover:underline"
                      >
                        {COMPANY.emailPrimary}
                      </a>{" "}
                      · {COMPANY.hours}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-3xl border border-[#e2dfd7] bg-white p-6 shadow-xl sm:p-9 lg:col-span-7">
              <h3 className="font-display text-2xl font-semibold text-[#0b2249]">
                Request a Gurugram / IMT Manesar Project Proposal
              </h3>
              <p className="mt-1.5 mb-6 text-xs text-slate-600 sm:text-sm">
                Turnkey EPC · Commercial &amp; SCO · PEB Warehouse &amp; FM2
                Flooring · PMC Consultancy
              </p>
              <QuoteForm formType="Gurugram HQ Location Page Quote Form" />
            </div>
          </div>
        </div>
      </section>

      <GoldSwooshDivider />

      {/* ═══════════════════════════════════════════════════════════════════════
          11. TECHNICAL FAQS (<details>)
         ═══════════════════════════════════════════════════════════════════════ */}
      <section
        id="gurugram-faqs"
        className="bg-[#f8f7f3] pb-20 pt-8 text-[#0f172a] sm:pb-24"
      >
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <GsapReveal className="text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#0b2249]/20 bg-white px-3.5 py-1 text-[11px] font-bold uppercase tracking-widest text-[#0b2249]">
              Technical &amp; Commercial FAQ
            </span>
            <h2 className="mt-4 font-display text-3xl font-semibold text-[#0b2249] sm:text-4xl">
              Frequently Asked Questions — Gurugram &amp; IMT Manesar
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-sm text-slate-600">
              Clear answers on approvals, Seismic Zone IV engineering, GRAP rules,
              SCO plots, corporate offices, and PEB warehouse execution from the{" "}
              best construction company in Gurugram.
            </p>
          </GsapReveal>

          <div className="mt-10 space-y-3">
            {GURUGRAM_FAQS.map((faq) => (
              <details
                key={faq.question}
                className="group rounded-2xl border border-[#e2dfd7] bg-white p-5 transition-colors open:border-[#d4af37]/60 open:shadow-sm sm:p-6"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-base font-semibold text-[#0b2249] sm:text-lg">
                  <span>{faq.question}</span>
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#d4af37]/50 bg-[#d4af37]/10 text-sm font-bold text-[#9a6e04] transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-3 border-t border-[#e2dfd7] pt-3 text-xs leading-relaxed text-slate-700 sm:text-sm">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <SharedCTA
        eyebrow="HEADQUARTERED IN GURUGRAM · BUILDING PAN-INDIA"
        heading="Partner With Aamira Infraventure in Gurugram & IMT Manesar"
        description="Speak directly with our Ansal's Corporate Plaza, Palam Vihar engineering desk for commercial contracting, turnkey SCO & corporate office EPC, PEB warehouses, and TR34 FM2 industrial flooring."
        primaryLabel="Request Project Quote"
        primaryHref="#gurugram-quote-desk"
        secondaryLabel="Explore Partnerships"
        secondaryHref="/partnership"
      />
    </>
  );
}
