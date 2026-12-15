export interface ProjectItem {
  slug: string;
  oldSlug?: string;
  title: string;
  shortTitle: string;
  category:
    | "Industrial & Infrastructure"
    | "Water & Utility Infrastructure"
    | "Industrial Flooring & Warehousing"
    | "Healthcare Infrastructure"
    | "Hospitality Infrastructure";
  location: string;
  client?: string;
  status: "Completed" | "Delivered Concept & Design" | "Executed Works";
  seoTitle: string; // Strictly < 60 chars
  seoDescription: string; // Strictly < 160 chars
  primaryKeyword: string;
  image: string;
  isIllustrative?: boolean;
  legacyThumb: string;
  summary: string;
  challenge: string;
  solution: string;
  highlights: string[];
  specs: { label: string; value: string }[];
  areaOrScale?: string;
  duration?: string;
  updatedAt: string;
  relatedServiceSlugs: string[];
  relatedInsightSlugs: string[];
}

export const PROJECTS: ProjectItem[] = [
  {
    slug: "prefabricated-building-nuppl",
    oldSlug: "/project/prefabricated-building-nuppl",
    title: "Construction of Prefabricated Buildings at NUPPL, Ghatampur Site",
    shortTitle: "NUPPL Ghatampur Prefab Buildings",
    category: "Industrial & Infrastructure",
    location: "Ghatampur, Uttar Pradesh",
    client: "NUPPL Thermal Power Project Site",
    status: "Executed Works",
    seoTitle: "Prefabricated Buildings at NUPPL Ghatampur | Aamira",
    seoDescription:
      "Execution of industrial prefabricated buildings at NUPPL Ghatampur site, UP. Fast-track steel & PEB civil infrastructure delivered by Aamira Infraventure.",
    primaryKeyword: "prefabricated industrial building construction contractor India",
    image: "/images/projects/nuppl-ghatampur.png",
    legacyThumb: "/images/projects/nuppl-ghatampur.png",
    summary:
      "Fast-track design, foundation engineering, and erection of multi-utility prefabricated industrial buildings supporting power-plant operations at the NUPPL Ghatampur site in Uttar Pradesh.",
    challenge:
      "Industrial power-project sites require rapid, weather-tight administrative, storage, and operational buildings under tight mobilization schedules without compromising structural wind-load and thermal durability.",
    solution:
      "Executed precision RCC plinths and anchor-bolted prefabricated superstructures with insulated wall/roof panels, integrated electrical/HVAC provisions, and industrial-grade site drainage.",
    highlights: [
      "Rapid off-site structural fabrication paired with synchronized RCC foundation readiness",
      "Thermal-insulated sandwich wall and roof cladding suited for peak North Indian summers",
      "Full compliance with industrial plant safety (EHS) and heavy-site access protocols",
      "Turnkey electrical, lighting, and utility readiness for immediate site team occupancy",
    ],
    specs: [
      { label: "Location", value: "Ghatampur, Uttar Pradesh" },
      { label: "Sector", value: "Industrial & Infrastructure Development" },
      { label: "Construction System", value: "RCC Plinth + Prefabricated Steel/Panel Structure" },
      { label: "Execution Scope", value: "Civil Foundations, Erection, Insulation & Utilities" },
    ],
    updatedAt: "2026-12-15",
    relatedServiceSlugs: ["design-and-build", "schools-universities-construction"],
    relatedInsightSlugs: ["turnkey-construction-guide-gurgaon-delhi-ncr"],
  },
  {
    slug: "laying-di-pipe-line",
    oldSlug: "/project/laying-di-pipe-line",
    title: "Laying of Ductile Iron (DI) Water & Utility Pipe Line",
    shortTitle: "Laying of DI Pipe Line",
    category: "Water & Utility Infrastructure",
    location: "North India Infrastructure Corridor",
    status: "Executed Works",
    seoTitle: "Ductile Iron (DI) Pipeline Laying Project | Aamira",
    seoDescription:
      "Heavy civil utility execution for Ductile Iron (DI) water pipeline laying, trenching, hydro-testing & thrust blocks by Aamira Infraventure.",
    primaryKeyword: "ductile iron DI water pipeline laying contractor Delhi NCR",
    image: "/images/stock/pipeline-infra.jpg",
    isIllustrative: true,
    legacyThumb: "/images/projects/di-pipeline.png",
    summary:
      "End-to-end civil trenching, bedding, alignment, jointing, thrust-block concreting, and hydrostatic pressure testing of high-durability Ductile Iron (DI) water supply pipelines.",
    challenge:
      "Long-distance DI pipeline corridors demand exact invert-level gradients, soil stabilization during deep trenching, leak-proof push-on/flanged jointing, and zero disruption to adjacent utility lines.",
    solution:
      "Deployed laser-guided trench excavation, granular sand bedding, precision pipe lowering, RCC thrust blocks at bends/tees, and stage-wise hydrostatic pressure validation before backfilling.",
    highlights: [
      "Precision laser-level alignment and compacted sand-cushion pipe bedding",
      "Engineered RCC thrust blocks at horizontal and vertical bends to resist surge loads",
      "Strict hydrostatic leak-testing and chlorination/flushing protocols prior to commissioning",
      "Safe shoring, traffic barricading, and full trench reinstatement",
    ],
    specs: [
      { label: "Sector", value: "Water & Utility Infrastructure" },
      { label: "Pipe Material", value: "Ductile Iron (DI) Pressure & Utility Mains" },
      { label: "QA Standard", value: "IS 8329 / Hydrostatic Pressure Testing" },
      { label: "Execution Scope", value: "Excavation, Bedding, Jointing, Thrust Blocks & Testing" },
    ],
    updatedAt: "2026-12-15",
    relatedServiceSlugs: ["design-and-build", "residential-high-streets"],
    relatedInsightSlugs: ["turnkey-construction-guide-gurgaon-delhi-ncr"],
  },
  {
    slug: "warehouse-fm2-flooring-polish-work",
    oldSlug: "/project/smart-apartment",
    title: "Warehouse FM2 Superflat Flooring & Concrete Polish Work",
    shortTitle: "Warehouse FM2 Flooring & Polish",
    category: "Industrial Flooring & Warehousing",
    location: "Industrial Logistics Hub",
    status: "Executed Works",
    seoTitle: "Warehouse FM2 Flooring & Polish Work | Aamira Infra",
    seoDescription:
      "Precision industrial warehouse FM2 superflat flooring, laser-screed concrete & densified polish execution for high-bay logistics hubs by Aamira Infraventure.",
    primaryKeyword: "industrial warehouse FM2 flooring and polish contractor Gurgaon",
    image: "/images/stock/warehouse-fm2.jpg",
    isIllustrative: true,
    legacyThumb: "/images/projects/warehouse-fm2.png",
    summary:
      "Precision construction and diamond-densified polishing of FM2-tolerance industrial warehouse flooring engineered for high-bay racking and very-narrow-aisle (VNA) MHE forklift traffic.",
    challenge:
      "Modern high-bay logistics warehouses cannot tolerate slab curling, surface dusting, or micro-undulations that destabilize tall forklifts and heavy pallet racking.",
    solution:
      "Executed controlled-shrinkage slab pours with steel/armored construction joints, laser-guided flatness verification to FM2 limits, lithium/silicate chemical densification, and multi-grit mechanical polishing.",
    highlights: [
      "TR34 FM2 flatness & levelness tolerances suitable for high-rack warehouse operations",
      "Armored construction joints & dowel-bar load transfer eliminating edge spalling",
      "Dust-proof, abrasion-resistant silicate-densified mirror-polish surface",
      "High point-load bearing capacity designed for heavy racking legs and MHE fleets",
    ],
    specs: [
      { label: "Sector", value: "Industrial Flooring & Warehouse Infrastructure" },
      { label: "Tolerance Standard", value: "TR34 FM2 Industrial Floor Flatness" },
      { label: "Surface Treatment", value: "Chemical Densification & Multi-Stage Diamond Polish" },
      { label: "Application", value: "High-Bay Logistics, 3PL & Manufacturing Hubs" },
    ],
    updatedAt: "2026-12-15",
    relatedServiceSlugs: ["renovation-and-expansion", "malls-retail-construction"],
    relatedInsightSlugs: ["fm2-superflat-warehouse-flooring-standards-manesar"],
  },
  {
    slug: "milion-hope-hospital",
    oldSlug: "/project/milion-hope-hospital",
    title: "Milion Hope Hospital at Aurangabad, Bihar",
    shortTitle: "Milion Hope Hospital, Aurangabad",
    category: "Healthcare Infrastructure",
    location: "Aurangabad, Bihar",
    client: "Milion Hope Healthcare",
    status: "Executed Works",
    seoTitle: "Milion Hope Hospital Construction Bihar | Aamira Infra",
    seoDescription:
      "Healthcare infrastructure construction for Milion Hope Hospital at Aurangabad, Bihar. Clinical civil engineering & MEP-ready hospital execution by Aamira.",
    primaryKeyword: "hospital and healthcare facility construction company in Delhi NCR",
    image: "/images/services/hospitals.jpg",
    isIllustrative: true,
    legacyThumb: "/images/projects/milion-hope-hospital.png",
    summary:
      "Multi-specialty healthcare facility civil construction and infrastructure delivery at Aurangabad, Bihar—engineered for clinical hygiene, patient accessibility, and dependable hospital operations.",
    challenge:
      "Regional healthcare infrastructure requires modern clinical layouts, wide bed-circulation shafts, infection-resistant surfaces, and robust utility readiness within disciplined regional supply chains.",
    solution:
      "Delivered a structured RCC hospital frame with dedicated MEP service shafts, wide fire-compliant staircases, ramped emergency access, and durable clinical-grade civil finishes.",
    highlights: [
      "Patient-centric vertical and horizontal circulation for OPD, IPD, and emergency wings",
      "Pre-planned MEP sleeves for medical gases, HVAC, and backup generator synchronization",
      "Fire and life-safety compliant stairways and wide stretcher-compatible corridors",
      "Moisture-protected wet cores and hygienic wall/floor substrate preparation",
    ],
    specs: [
      { label: "Location", value: "Aurangabad, Bihar" },
      { label: "Sector", value: "Healthcare Infrastructure" },
      { label: "Facility Type", value: "Multi-Specialty Hospital Building" },
      { label: "Execution Scope", value: "Civil Structure, Clinical Zoning & Infrastructure Works" },
    ],
    updatedAt: "2026-12-15",
    relatedServiceSlugs: ["hospitals-healthcare-construction", "construction-consultancy"],
    relatedInsightSlugs: ["nabh-ready-hospital-construction-checklist-india"],
  },
  {
    slug: "shalyam-hospital",
    oldSlug: "/project/shalyam-hospital",
    title: "Shalyam Hospital, Gopalganj",
    shortTitle: "Shalyam Hospital, Gopalganj",
    category: "Healthcare Infrastructure",
    location: "Gopalganj, Bihar",
    client: "Shalyam Healthcare",
    status: "Executed Works",
    seoTitle: "Shalyam Hospital Gopalganj Construction | Aamira Infra",
    seoDescription:
      "Civil construction & healthcare infra delivery for Shalyam Hospital in Gopalganj, Bihar—engineered for clinical safety & surgical readiness by Aamira.",
    primaryKeyword: "hospital and healthcare facility construction company in Delhi NCR",
    image: "/images/projects/shalyam-hospital.png",
    legacyThumb: "/images/projects/shalyam-hospital.png",
    summary:
      "Dedicated healthcare infrastructure build for Shalyam Hospital in Gopalganj, Bihar, delivering resilient structural works, clinical zoning, and MEP-ready surgical and inpatient spaces.",
    challenge:
      "Surgical and acute-care hospital facilities demand vibration-free slabs, stringent sanitary drainage gradients, and clean separation of outpatient traffic from sterile operating zones.",
    solution:
      "Executed high-precision RCC structural work, compartmentalized masonry and service shafts, dedicated diagnostic equipment prep, and durable clinical finishing.",
    highlights: [
      "Purpose-built surgical and diagnostic floor geometry with clear MEP clearances",
      "Seismic-resistant reinforced concrete framing with strict material QA checks",
      "Clean utility shaft separation for electrical, medical gas, and plumbing risers",
      "Smooth ambulance approach, parking apron, and barrier-free patient entry",
    ],
    specs: [
      { label: "Location", value: "Gopalganj, Bihar" },
      { label: "Sector", value: "Healthcare Infrastructure" },
      { label: "Facility Type", value: "Surgical & Acute-Care Hospital" },
      { label: "Execution Scope", value: "Civil Superstructure, Clinical Zoning & Finishing" },
    ],
    updatedAt: "2026-12-15",
    relatedServiceSlugs: ["hospitals-healthcare-construction", "design-and-build"],
    relatedInsightSlugs: ["nabh-ready-hospital-construction-checklist-india"],
  },
  {
    slug: "construction-of-staff-accommodation-building",
    oldSlug: "/project/construction-of-staff-accommodation-building",
    title: "Staff Accommodation Building at Rajgarh Fort for Oberoi Group",
    shortTitle: "Rajgarh Fort Staff Housing (Oberoi)",
    category: "Hospitality Infrastructure",
    location: "Rajgarh Fort, Madhya Pradesh",
    client: "Oberoi Group (OBERIO Group)",
    status: "Executed Works",
    seoTitle: "Oberoi Group Rajgarh Fort Staff Building | Aamira Infra",
    seoDescription:
      "Staff accommodation construction at Rajgarh Fort for Oberoi Group. Precision hospitality back-of-house civil works delivered by Aamira Infraventure.",
    primaryKeyword: "luxury hotel and hospitality construction contractors in Gurgaon",
    image: "/images/projects/oberoi-rajgarh-fort.png",
    legacyThumb: "/images/projects/oberoi-rajgarh-fort.png",
    summary:
      "Civil construction and finishing of dedicated hospitality staff accommodation infrastructure at Rajgarh Fort for the Oberoi Group, upholding five-star safety, durability, and heritage-site discipline.",
    challenge:
      "Executing institutional-grade residential quarters near a luxury heritage fort resort required strict site-cleanliness protocols, zero disruption to surrounding heritage fabric, and five-star operator QA compliance.",
    solution:
      "Mobilized disciplined site teams to deliver robust RCC residential blocks, multi-layer wet-area waterproofing, durable ventilation-friendly finishes, and reliable plumbing/electrical networks.",
    highlights: [
      "Executed to stringent luxury hospitality group EHS and quality benchmarks",
      "Heritage-sensitive site logistics, dust suppression, and material staging",
      "Durable residential utility cores engineered for round-the-clock staff occupancy",
      "Comprehensive waterproofing and weather-resistant exterior envelope",
    ],
    specs: [
      { label: "Location", value: "Rajgarh Fort" },
      { label: "Client", value: "Oberoi Group" },
      { label: "Sector", value: "Hospitality Infrastructure" },
      { label: "Execution Scope", value: "Civil Construction, Waterproofing & Utility Finishes" },
    ],
    updatedAt: "2026-12-15",
    relatedServiceSlugs: ["hotels-hospitality-construction", "design-and-build"],
    relatedInsightSlugs: ["turnkey-construction-guide-gurgaon-delhi-ncr"],
  },
  {
    slug: "hayaat-hotel-structure-concept-design",
    oldSlug: "/project/hayaat-hotel-structure-concept-design",
    title: "Hayaat / Hyatt Hotel Structure Concept Design",
    shortTitle: "Hayaat Hotel Structure Concept",
    category: "Hospitality Infrastructure",
    location: "North India Hospitality Corridor",
    client: "Hospitality Development Group",
    status: "Delivered Concept & Design",
    seoTitle: "Hayaat Hotel Structure Concept Design | Aamira Infra",
    seoDescription:
      "Structural concept design and engineering planning for Hayaat Hotel—optimizing guestroom grids, long-span banquets & basement parking by Aamira Infraventure.",
    primaryKeyword: "luxury hotel and hospitality construction contractors in Gurgaon",
    image: "/images/services/hotels.jpg",
    isIllustrative: true,
    legacyThumb: "/images/projects/hyatt-concept.png",
    summary:
      "Comprehensive structural concept engineering and architectural grid planning for a modern hospitality development—balancing column-free banquet halls with efficient multi-story guestroom towers.",
    challenge:
      "Hospitality towers require transitioning wide column-free lobby and banquet spans at podium levels into tight, repetitive modular room grids above without excessive transfer-beam depth or steel waste.",
    solution:
      "Engineered an optimized structural concept incorporating transfer girders, efficient vertical core placement for guest/service lifts, and pre-coordinated MEP riser zones.",
    highlights: [
      "Optimized podium-to-tower structural load transfer minimizing capex per key",
      "Column-free banquet, pre-function, and grand lobby spatial geometry",
      "Dedicated back-of-house service cores and basement plant-room clear heights",
      "Seismic compliance and value-engineered concrete/rebar consumption ratios",
    ],
    specs: [
      { label: "Sector", value: "Hospitality Design & Structural Planning" },
      { label: "Deliverable", value: "Structural Concept & Load-Transfer Planning" },
      { label: "Focus", value: "Long-Span Banquets + Efficient Room Tower Grid" },
      { label: "Status", value: "Concept Design Delivered" },
    ],
    updatedAt: "2026-12-15",
    relatedServiceSlugs: ["hotels-hospitality-construction", "construction-consultancy"],
    relatedInsightSlugs: ["turnkey-construction-guide-gurgaon-delhi-ncr"],
  },
];

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}
