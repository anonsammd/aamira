export interface ProjectItem {
  slug: string;
  oldSlug?: string;
  title: string;
  shortTitle: string;
  category:
    | "Healthcare Infrastructure"
    | "Hospitality Infrastructure"
    | "Industrial Flooring & Warehousing"
    | "Water & Utility Infrastructure"
    | "Bridges & Public Infrastructure"
    | "Educational & Institutional"
    | "Commercial & Banking";
  location: string;
  client: string;
  ownerFirm?: string;
  status: "Completed" | "Ongoing";
  seoTitle: string; // Strictly < 60 chars
  seoDescription: string; // Strictly < 160 chars
  primaryKeyword: string;
  image: string; // Empty string "" when real site photography is pending (no AI images)
  gallery?: string[];
  galleryItems?: { src: string; alt: string; caption: string }[];
  video?: { src: string; poster: string; title: string; description: string };
  legacyThumb?: string;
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
  // ========================
  // ONGOING PROJECTS (PROJECTS RUNNING)
  // ========================
  {
    slug: "the-grand-dreams-hotel-kapashera-delhi",
    oldSlug: "/project/hayaat-hotel-structure-concept-design",
    title: "The Grand Dreams — Hotel & Banquet Building at GD Hotel, Kapashera, Delhi",
    shortTitle: "The Grand Dreams (GD Hotel, Kapashera)",
    category: "Hospitality Infrastructure",
    location: "GD Hotel, Kapashera, New Delhi",
    client: "AroraCrest Holdings",
    ownerFirm: "AroraCrest Holdings",
    status: "Ongoing",
    seoTitle: "The Grand Dreams Hotel Construction Delhi | Aamira",
    seoDescription:
      "Ongoing turnkey hotel and banquet construction for The Grand Dreams (AroraCrest Holdings) at GD Hotel, Kapashera, Delhi by Aamira Infraventure.",
    primaryKeyword: "luxury hotel and hospitality construction contractors in India",
    image: "/images/projects/grand-dreams-hero.jpg",
    gallery: [
      "/images/projects/grand-dreams-hero.jpg",
      "/images/projects/grand-dreams-concept.jpg",
      "/media/gd-hotel/gd-hotel-construction-01.jpg",
      "/media/gd-hotel/gd-hotel-construction-02.jpg",
      "/media/gd-hotel/gd-hotel-construction-03.jpg",
      "/media/gd-hotel/gd-hotel-construction-04.jpg",
      "/media/gd-hotel/gd-hotel-construction-05.jpg",
      "/media/gd-hotel/gd-hotel-construction-06.jpg",
      "/media/gd-hotel/gd-hotel-construction-07.jpg",
      "/media/gd-hotel/gd-hotel-construction-08.jpg",
      "/media/gd-hotel/gd-hotel-construction-09.jpg",
      "/media/gd-hotel/gd-hotel-construction-10.jpg",
      "/media/gd-hotel/gd-hotel-construction-11.jpg",
      "/media/gd-hotel/gd-hotel-construction-12.jpg",
      "/media/gd-hotel/gd-hotel-construction-13.jpg",
      "/media/gd-hotel/gd-hotel-construction-14.jpg",
      "/media/gd-hotel/gd-hotel-construction-15.jpg",
    ],
    galleryItems: [
      {
        src: "/media/gd-hotel/gd-hotel-construction-01.jpg",
        alt: "The Grand Dreams GD Hotel Kapashera Delhi RCC column and slab formwork construction by Aamira Infraventure turnkey hotel builders India",
        caption: "RCC Superstructure & Column Formwork Execution — GD Hotel, Kapashera, Delhi",
      },
      {
        src: "/media/gd-hotel/gd-hotel-construction-02.jpg",
        alt: "Luxury hotel construction contractors in India executing rebar reinforcement and slab staging at The Grand Dreams GD Hotel",
        caption: "Reinforcement Detailing & Structural Staging — The Grand Dreams",
      },
      {
        src: "/media/gd-hotel/gd-hotel-construction-03.jpg",
        alt: "Turnkey construction company in India delivering multi-level hotel and banquet building at GD Hotel Kapashera Delhi",
        caption: "Multi-Level Hotel & Banquet Structural Frame Progress",
      },
      {
        src: "/media/gd-hotel/gd-hotel-construction-04.jpg",
        alt: "Civil construction and infrastructure contractors in India pouring concrete slabs for AroraCrest Holdings GD Hotel",
        caption: "Precision Concrete Placement & Shuttering Alignment",
      },
      {
        src: "/media/gd-hotel/gd-hotel-construction-05.jpg",
        alt: "Design and build EPC contractors in India executing hospitality civil works at The Grand Dreams Kapashera",
        caption: "Banquet & Hospitality Floor Grid Construction",
      },
      {
        src: "/media/gd-hotel/gd-hotel-construction-06.jpg",
        alt: "Hotel and banquet building construction company India tower crane and scaffolding at GD Hotel site",
        caption: "Site Logistics, Safety Barricading & Vertical Erection",
      },
      {
        src: "/media/gd-hotel/gd-hotel-construction-07.jpg",
        alt: "Commercial hotel construction India seismic IS 1893 ductile reinforcement at GD Hotel Kapashera Delhi",
        caption: "Seismic Ductile Detailing & Beam-Column Junctions",
      },
      {
        src: "/media/gd-hotel/gd-hotel-construction-08.jpg",
        alt: "Pan-India hospitality construction contractors executing basement and podium retaining walls at The Grand Dreams",
        caption: "Basement & Podium Structural Retaining Works",
      },
      {
        src: "/media/gd-hotel/gd-hotel-construction-09.jpg",
        alt: "Turnkey hotel builders India shuttering and prop support system for large-span banquet hall at GD Hotel",
        caption: "Heavy-Duty Prop & Shuttering System for Banquet Spans",
      },
      {
        src: "/media/gd-hotel/gd-hotel-construction-10.jpg",
        alt: "Best construction company in India for hotels and resorts site progress at AroraCrest Holdings GD Hotel",
        caption: "Ongoing Superstructure Elevation & Slab Curing",
      },
      {
        src: "/media/gd-hotel/gd-hotel-construction-11.jpg",
        alt: "Civil EPC contractors in India managing steel reinforcement and MEP shaft sleeves at GD Hotel Kapashera",
        caption: "MEP Service Shaft Sleeves & Rebar Inspection",
      },
      {
        src: "/media/gd-hotel/gd-hotel-construction-12.jpg",
        alt: "Hotel infrastructure development company India active civil construction at The Grand Dreams Delhi",
        caption: "Active Civil & Structural Works — Kapashera Site",
      },
      {
        src: "/media/gd-hotel/gd-hotel-construction-13.jpg",
        alt: "Commercial building contractors in India executing high-load transfer beams at GD Hotel banquet complex",
        caption: "High-Load Transfer Beam & Column Grid Execution",
      },
      {
        src: "/media/gd-hotel/gd-hotel-construction-14.jpg",
        alt: "Hospitality general contractors in India site safety and quality control at The Grand Dreams GD Hotel",
        caption: "EHS Site Safety & Quality Control Supervision",
      },
      {
        src: "/media/gd-hotel/gd-hotel-construction-15.jpg",
        alt: "Turnkey hospitality and banquet construction India panoramic site view of GD Hotel Kapashera Delhi",
        caption: "Full Site Panorama — The Grand Dreams (GD Hotel, Kapashera)",
      },
      {
        src: "/images/projects/grand-dreams-site.png",
        alt: "GD Hotel Kapashera Delhi tower crane and RCC construction photograph by Aamira Infraventure",
        caption: "Tower Crane & Superstructure Overview — GD Hotel, Delhi",
      },
      {
        src: "/images/projects/grand-dreams-concept.jpg",
        alt: "The Grand Dreams GD Hotel structural 3D concept design model by Aamira Infraventure India",
        caption: "3D Structural Concept Design Model — The Grand Dreams",
      },
    ],
    video: {
      src: "/media/gd-hotel/gd-hotel-construction-progress.mp4",
      poster: "/images/projects/grand-dreams-hero.jpg",
      title: "Live Construction Progress Video — The Grand Dreams (GD Hotel, Kapashera, Delhi)",
      description:
        "On-site civil engineering, RCC superstructure framing, steel reinforcement, and tower-crane execution video for AroraCrest Holdings' The Grand Dreams hotel and banquet complex by Aamira Infraventure.",
    },
    legacyThumb: "/images/projects/grand-dreams-concept.jpg",
    summary:
      "Active RCC superstructure and hospitality infrastructure execution for The Grand Dreams—a flagship hotel and banquet destination owned by AroraCrest Holdings at GD Hotel, Kapashera, New Delhi.",
    challenge:
      "Hospitality and large-span banquet complexes require column-free ballroom geometry, multi-level basement waterproofing, high-load acoustic floor assemblies, and synchronized MEP risers for HVAC, fire-fighting, and kitchen exhausts.",
    solution:
      "Executing deep foundation and multi-tier RCC structural framing with tower-crane logistics, precision reinforcement detailing, structural 3D concept modeling, and integrated hospitality MEP coordination.",
    highlights: [
      "Large-span column-free banquet halls engineered with high-capacity RCC transfer beams",
      "Tower-crane assisted vertical construction with strict site EHS and safety barriers",
      "Dedicated service shafts for centralized VRV/chiller HVAC, kitchen exhaust & fire suppression",
      "3D structural concept modeling aligned with AroraCrest Holdings hospitality standards",
    ],
    specs: [
      { label: "Project Name", value: "The Grand Dreams" },
      { label: "Owner Firm", value: "AroraCrest Holdings" },
      { label: "Site Location", value: "GD Hotel, Kapashera, Delhi" },
      { label: "Status", value: "Ongoing (Projects Running)" },
      { label: "Execution Scope", value: "RCC Structure, Banquet Halls, Basement & MEP Infra" },
    ],
    updatedAt: "2026-12-18",
    relatedServiceSlugs: ["hotels-hospitality-construction", "design-and-build"],
    relatedInsightSlugs: ["turnkey-construction-guide-india"],
  },
  {
    slug: "rs-healthcare-hospital-dehri-on-son-sasaram",
    title: "Construction of Hospital Building (G+5) for RS Healthcare at Dehri-on-Son, Sasaram",
    shortTitle: "RS Healthcare (G+5), Dehri-on-Son",
    category: "Healthcare Infrastructure",
    location: "Dehri-on-Son, Sasaram, Bihar",
    client: "RS Healthcare",
    status: "Ongoing",
    seoTitle: "RS Healthcare G+5 Hospital Dehri-on-Son | Aamira",
    seoDescription:
      "Ongoing G+5 (Ground Floor + 5 Floors) multi-specialty hospital construction for RS Healthcare at Dehri-on-Son, Sasaram, Bihar by Aamira Infraventure.",
    primaryKeyword: "hospital and healthcare construction company in India",
    image: "/images/projects/rs-healthcare-dehri-on-son-g5.jpg",
    gallery: [
      "/images/projects/rs-healthcare-dehri-on-son-g5.jpg",
    ],
    galleryItems: [
      {
        src: "/images/projects/rs-healthcare-dehri-on-son-g5.jpg",
        alt: "Ongoing G+5 RCC superstructure construction for RS Healthcare Hospital at Dehri-on-Son, Sasaram, Bihar by Aamira Infraventure",
        caption: "Ongoing G+5 (Ground Floor + 5 Floors) RCC Superstructure — RS Healthcare, Dehri-on-Son",
      },
    ],
    summary:
      "Ongoing G+5 (Ground Floor + 5 Floors) multi-specialty hospital building construction for RS Healthcare at Dehri-on-Son, District Sasaram, Bihar—continuing our trusted healthcare partnership after successful delivery in Aurangabad.",
    challenge:
      "Delivering a 6-level (G+5) clinical-grade hospital structure in regional Bihar requires reliable material logistics, seismic-compliant RCC framing, and strict adherence to NABH-ready spatial and MEP clearances.",
    solution:
      "Deploying Aamira Infraventure's dedicated regional civil and engineering team for continuous G+5 RCC framing, wide stretcher corridors, lift-core precision, and pre-planned medical gas and HVAC sleeves.",
    highlights: [
      "G+5 (Ground Floor + 5 Floors) multi-specialty hospital building under active execution",
      "Repeat institutional order from RS Healthcare following timely Aurangabad hospital delivery",
      "NABH-aligned clinical circulation with wide OPD, IPD, ICU, and OT floor zoning",
      "Seismic-resistant RCC frame with dedicated vertical risers for medical gases and power",
    ],
    specs: [
      { label: "Client", value: "RS Healthcare" },
      { label: "Configuration", value: "G + 5 Floors (Ground Floor + 5 Floors)" },
      { label: "Location", value: "Dehri-on-Son, Sasaram, Bihar" },
      { label: "Status", value: "Ongoing (Projects Running)" },
      { label: "Sector", value: "Healthcare Infrastructure" },
      { label: "Execution Scope", value: "G+5 RCC Superstructure, Clinical Civil & MEP Readiness" },
    ],
    updatedAt: "2026-12-23",
    relatedServiceSlugs: ["hospitals-healthcare-construction", "construction-consultancy"],
    relatedInsightSlugs: ["nabh-ready-hospital-construction-checklist-india"],
  },

  // ========================
  // COMPLETED PROJECTS (PROJECTS DONE)
  // ========================
  {
    slug: "rs-healthcare-hospital-aurangabad",
    oldSlug: "/project/milion-hope-hospital",
    title: "Construction of Hospital (UG+6) for Million Hope Pvt. Ltd. at Aurangabad, Bihar",
    shortTitle: "Million Hope Pvt. Ltd. (UG+6), Aurangabad",
    category: "Healthcare Infrastructure",
    location: "Aurangabad, Bihar",
    client: "Million Hope Pvt. Ltd.",
    status: "Completed",
    seoTitle: "Million Hope Pvt. Ltd. UG+6 Hospital Aurangabad | Aamira Infra",
    seoDescription:
      "Completed UG+6 multi-specialty hospital building for Million Hope Pvt. Ltd. at Aurangabad, Bihar. End-to-end civil & MEP-ready delivery by Aamira Infraventure.",
    primaryKeyword: "hospital and healthcare construction company in India",
    image: "/images/projects/rs-healthcare-aurangabad.jpg",
    gallery: [
      "/images/projects/rs-healthcare-aurangabad.jpg",
      "/images/projects/million-hope-hospital/million-hope-hospital-modular-ot.jpg",
      "/images/projects/million-hope-hospital/million-hope-hospital-ward-icu.jpg",
      "/images/projects/million-hope-hospital/million-hope-hospital-interior-hall.jpg",
      "/images/projects/million-hope-hospital/million-hope-hospital-inauguration-exterior.jpg",
      "/images/projects/million-hope-hospital/million-hope-hospital-prayer-wall.jpg",
      "/images/projects/million-hope-hospital/million-hope-hospital-inauguration-team.jpg",
      "/images/projects/rs-healthcare-structure.jpg",
    ],
    galleryItems: [
      {
        src: "/images/projects/rs-healthcare-aurangabad.jpg",
        alt: "Million Hope Hospital (Million Hope Pvt. Ltd. UG+6) completed exterior facade at Aurangabad, Bihar by Aamira Infraventure",
        caption: "Completed UG+6 Exterior Facade — Million Hope Hospital (Million Hope Pvt. Ltd.), Aurangabad",
      },
      {
        src: "/images/projects/million-hope-hospital/million-hope-hospital-modular-ot.jpg",
        alt: "Modular Operation Theatre (OT) with dual LED surgical lights and OT table at Million Hope Hospital Aurangabad",
        caption: "Modular Operation Theatre (OT) with Surgical Lights & Clinical Finishes",
      },
      {
        src: "/images/projects/million-hope-hospital/million-hope-hospital-ward-icu.jpg",
        alt: "ICU and inpatient ward beds with monitors and infusion pumps at Million Hope Hospital Aurangabad",
        caption: "Inpatient Ward & ICU Setup with Patient Monitors and Medical Gas Readiness",
      },
      {
        src: "/images/projects/million-hope-hospital/million-hope-hospital-interior-hall.jpg",
        alt: "Finished interior hall with false ceiling, LED lighting and polished flooring at Million Hope Hospital",
        caption: "Finished Interior Hall with False Ceiling, Recessed Lighting & Polished Flooring",
      },
      {
        src: "/images/projects/million-hope-hospital/million-hope-hospital-inauguration-exterior.jpg",
        alt: "Inauguration ceremony at the entrance of Million Hope Hospital Aurangabad Bihar",
        caption: "Hospital Inauguration Ceremony — Million Hope Hospital Entrance",
      },
      {
        src: "/images/projects/million-hope-hospital/million-hope-hospital-prayer-wall.jpg",
        alt: "Decorative etched glass prayer wall interior finishing at Million Hope Hospital",
        caption: "Custom Interior Etched Glass & Woodwork Finishing",
      },
      {
        src: "/images/projects/million-hope-hospital/million-hope-hospital-inauguration-team.jpg",
        alt: "Project handover and inauguration team moment at Million Hope Hospital Aurangabad",
        caption: "Project Handover & Team Celebration — Million Hope Hospital",
      },
      {
        src: "/images/projects/rs-healthcare-structure.jpg",
        alt: "Million Hope Pvt. Ltd. hospital RCC superstructure execution in Bihar by Aamira Infraventure",
        caption: "RCC Superstructure Execution Phase — Million Hope Pvt. Ltd.",
      },
    ],
    legacyThumb: "/images/projects/rs-healthcare-aurangabad.jpg",
    summary:
      "Completed UG+6 multi-specialty hospital building for Million Hope Pvt. Ltd. at Aurangabad, Bihar—delivered from RCC structural frame through facade cladding, clinical interior readiness, and utility commissioning.",
    challenge:
      "Constructing a 7-level (Lower Ground + 6 floors) acute-care hospital in Aurangabad required deep foundation stability, wide stretcher-accessible lift cores, and seamless coordination of clinical MEP shafts.",
    solution:
      "Delivered a seismic-compliant UG+6 RCC superstructure, weather-resistant ACP & exterior facade, dedicated MEP risers for medical gases and HVAC, fire-compliant staircases, and hygienic clinical finishes.",
    highlights: [
      "Complete UG+6 multi-specialty hospital civil structure and exterior facade delivered on time",
      "Patient-centric circulation for emergency, OPD, diagnostics, surgical OT, and IPD wards",
      "Pre-planned MEP sleeves for medical gas pipelines, DG synchronization, and HVAC",
      "Earned repeat hospital construction mandate from RS Healthcare at Dehri-on-Son",
    ],
    specs: [
      { label: "Client", value: "Million Hope Pvt. Ltd." },
      { label: "Configuration", value: "UG + 6 Floors (7 Levels)" },
      { label: "Location", value: "Aurangabad, Bihar" },
      { label: "Status", value: "Completed (Projects Done)" },
      { label: "Execution Scope", value: "Civil Structure, Facade, Clinical Zoning & Utilities" },
    ],
    updatedAt: "2026-12-18",
    relatedServiceSlugs: ["hospitals-healthcare-construction", "construction-consultancy"],
    relatedInsightSlugs: ["nabh-ready-hospital-construction-checklist-india"],
  },
  {
    slug: "shalyam-hospital",
    oldSlug: "/project/shalyam-hospital",
    title: "Construction of Hospital Building (G+3) at Gopalganj, Bihar",
    shortTitle: "Shalyam Hospital (G+3), Gopalganj",
    category: "Healthcare Infrastructure",
    location: "Gopalganj, Bihar",
    client: "Shalyam Hospital",
    status: "Completed",
    seoTitle: "Shalyam Hospital G+3 Gopalganj | Aamira Infraventure",
    seoDescription:
      "Completed G+3 surgical & acute-care hospital construction for Shalyam Hospital in Gopalganj, Bihar by Aamira Infraventure.",
    primaryKeyword: "hospital and healthcare construction company in India",
    image: "/images/projects/shalyam-hospital.jpg",
    legacyThumb: "/images/projects/shalyam-hospital.jpg",
    summary:
      "Completed G+3 surgical and multi-specialty hospital building for Shalyam Hospital in Gopalganj, Bihar—delivering resilient RCC structural works, modern glass & ACP elevation, and clinical-grade interiors.",
    challenge:
      "Surgical and acute-care facilities demand vibration-free operating theatre slabs, strict sanitary drainage gradients, and clean separation of outpatient traffic from sterile zones.",
    solution:
      "Executed high-precision G+3 RCC structural framing, architectural glazing and facade detailing, compartmentalized MEP shafts, and barrier-free ambulance and patient entry aprons.",
    highlights: [
      "G+3 surgical and diagnostic hospital geometry with clear MEP service clearances",
      "Modern architectural facade combining structural glazing and perforated CNC panels",
      "Clean utility shaft separation for electrical, medical gas, and plumbing risers",
      "Barrier-free patient entry, ramp gradients, and dedicated ambulance bay",
    ],
    specs: [
      { label: "Client", value: "Shalyam Hospital" },
      { label: "Configuration", value: "G + 3 Floors" },
      { label: "Location", value: "Gopalganj, Bihar" },
      { label: "Status", value: "Completed (Projects Done)" },
      { label: "Execution Scope", value: "Civil Superstructure, Facade & Clinical Finishing" },
    ],
    updatedAt: "2026-12-18",
    relatedServiceSlugs: ["hospitals-healthcare-construction", "design-and-build"],
    relatedInsightSlugs: ["nabh-ready-hospital-construction-checklist-india"],
  },
  {
    slug: "warehouse-fm2-flooring-polish-work",
    oldSlug: "/project/smart-apartment",
    title: "Warehouse Dust-Proof FM2 Superflat Flooring & Polish Work at Ghaziabad",
    shortTitle: "Warehouse FM2 Flooring, Ghaziabad",
    category: "Industrial Flooring & Warehousing",
    location: "Ghaziabad, Uttar Pradesh",
    client: "LM Steel",
    status: "Completed",
    seoTitle: "Warehouse FM2 Flooring & Polish Ghaziabad | Aamira",
    seoDescription:
      "Completed warehouse dust-proof FM2 superflat flooring & concrete polish work for LM Steel at Ghaziabad, UP by Aamira Infraventure.",
    primaryKeyword: "PEB and industrial warehouse construction company India",
    image: "/images/projects/warehouse-fm2.jpg",
    legacyThumb: "/images/projects/warehouse-fm2.jpg",
    summary:
      "Completed precision construction and diamond-densified polishing of dust-proof FM2-tolerance industrial warehouse flooring for LM Steel at Ghaziabad, Uttar Pradesh—engineered for heavy steel storage and forklift traffic.",
    challenge:
      "Heavy industrial and steel warehouses cannot tolerate slab curling, surface dusting, or micro-undulations under high point loads and continuous material-handling equipment (MHE) movement.",
    solution:
      "Executed controlled-shrinkage slab pours with armored construction joints, laser-guided flatness verification to TR34 FM2 limits, lithium/silicate chemical densification, and multi-grit mechanical polishing.",
    highlights: [
      "TR34 FM2 flatness & levelness tolerances suitable for high-bay warehouse operations",
      "Armored construction joints & dowel-bar load transfer eliminating edge spalling",
      "Dust-proof, abrasion-resistant silicate-densified mirror-polish surface",
      "High point-load bearing capacity engineered for LM Steel industrial warehousing",
    ],
    specs: [
      { label: "Client", value: "LM Steel" },
      { label: "Location", value: "Ghaziabad, Uttar Pradesh" },
      { label: "Status", value: "Completed (Projects Done)" },
      { label: "Tolerance Standard", value: "TR34 FM2 Industrial Floor Flatness" },
      { label: "Surface Treatment", value: "Chemical Densification & Multi-Stage Diamond Polish" },
    ],
    updatedAt: "2026-12-18",
    relatedServiceSlugs: ["renovation-and-expansion", "malls-retail-construction"],
    relatedInsightSlugs: ["fm2-superflat-warehouse-flooring-standards-india"],
  },
  {
    slug: "laying-di-pipe-line",
    oldSlug: "/project/laying-di-pipe-line",
    title: "Laying of 100mm I/D DI Water Supply Pipeline & JJM Tap Connections, Faridabad",
    shortTitle: "DI Water Pipeline (JJM), Faridabad",
    category: "Water & Utility Infrastructure",
    location: "Faridabad, Haryana",
    client: "Sarvo Technologies Limited",
    status: "Completed",
    seoTitle: "100mm DI Water Pipeline Laying Faridabad | Aamira",
    seoDescription:
      "Completed laying of 100mm I/D DI/CI water supply pipeline & functional household tap connections under JJM (PHD) Faridabad for Sarvo Technologies.",
    primaryKeyword: "civil construction and infrastructure contractors in India",
    image: "/images/projects/di-pipeline.jpg",
    legacyThumb: "/images/projects/di-pipeline.jpg",
    summary:
      "Completed civil trenching, laying of 100 mm I/D Ductile Iron (DI) / Cast Iron (CI) water supply pipelines, and Functional Household Tap Connections (FHTC) under Jal Jeevan Mission (JJM - PHD) at Faridabad, Haryana for Sarvo Technologies Limited.",
    challenge:
      "Active urban and semi-urban pipeline corridors demand exact invert-level gradients, safe rock/concrete breaking, leak-proof jointing, zero disruption to existing utilities, and clean road reinstatement.",
    solution:
      "Deployed hydraulic breakers and laser-guided trench excavation, granular sand bedding, precision 100mm DI pipe jointing, RCC thrust blocks, hydrostatic pressure testing, and household tap commissioning.",
    highlights: [
      "100 mm I/D DI/CI water supply mains laid with precision laser-level alignment",
      "Functional Household Tap Connections (FHTC) delivered under Jal Jeevan Mission (JJM)",
      "Engineered RCC thrust blocks at bends and strict hydrostatic leak testing",
      "Safe shoring, traffic barricading, and full surface reinstatement",
    ],
    specs: [
      { label: "Client", value: "Sarvo Technologies Limited" },
      { label: "Location", value: "Faridabad, Haryana (JJM - PHD)" },
      { label: "Status", value: "Completed (Projects Done)" },
      { label: "Pipe Spec", value: "100 mm I/D Ductile Iron (DI) / CI Mains" },
      { label: "Execution Scope", value: "Excavation, Bedding, Jointing, Testing & Tap Connections" },
    ],
    updatedAt: "2026-12-18",
    relatedServiceSlugs: ["design-and-build", "residential-high-streets"],
    relatedInsightSlugs: ["turnkey-construction-guide-india"],
  },
  {
    slug: "seth-mr-jaipuriya-school-lucknow",
    title: "Civil & Plumbing Works for Seth MR Jaipuriya School, Gomati Nagar, Lucknow",
    shortTitle: "Seth MR Jaipuriya School, Lucknow",
    category: "Educational & Institutional",
    location: "Gomati Nagar, Lucknow, Uttar Pradesh",
    client: "Raj Wood Interior Ltd.",
    status: "Completed",
    seoTitle: "Seth MR Jaipuriya School Lucknow Civil Works | Aamira",
    seoDescription:
      "Completed civil construction & plumbing works for Seth MR Jaipuriya School in Gomati Nagar, Lucknow, UP by Aamira Infraventure.",
    primaryKeyword: "school and university campus construction contractors in India",
    image: "/images/services/schools-universities.jpg",
    summary:
      "Completed precision civil and institutional plumbing works for Seth MR Jaipuriya School at Gomati Nagar, Lucknow, Uttar Pradesh for Raj Wood Interior Ltd.",
    challenge:
      "K-12 school campuses require child-safe circulation, leak-proof high-capacity restroom blocks, acoustic classroom partitions, and strict adherence to academic-session handover deadlines.",
    solution:
      "Delivered high-grade masonry, plastering, waterproofing, concealed & shafted plumbing networks, and sanitary fixtures synchronized with interior fit-out schedules.",
    highlights: [
      "Executed within tight academic-calendar milestones in Gomati Nagar, Lucknow",
      "High-capacity institutional plumbing, drainage & multi-layer wet-area waterproofing",
      "Seamless coordination with interior and woodworking teams for zero rework",
      "Child-safe, durable civil finishes engineered for high daily student footfall",
    ],
    specs: [
      { label: "Client", value: "Raj Wood Interior Ltd." },
      { label: "Institution", value: "Seth MR Jaipuriya School" },
      { label: "Location", value: "Gomati Nagar, Lucknow, UP" },
      { label: "Status", value: "Completed (Projects Done)" },
      { label: "Execution Scope", value: "Civil Works, Waterproofing & Institutional Plumbing" },
    ],
    updatedAt: "2026-12-18",
    relatedServiceSlugs: ["schools-universities-construction", "renovation-and-expansion"],
    relatedInsightSlugs: ["turnkey-construction-guide-india"],
  },
  {
    slug: "hsbc-bank-vault-room-lajpat-nagar-delhi",
    title: "Construction of High-Security Vault Room for HSBC Bank, Lajpat Nagar, New Delhi",
    shortTitle: "HSBC Bank Vault Room, New Delhi",
    category: "Commercial & Banking",
    location: "Lajpat Nagar, New Delhi",
    client: "Raj Wood Interior Ltd.",
    status: "Completed",
    seoTitle: "HSBC Bank Vault Room Construction Delhi | Aamira",
    seoDescription:
      "Completed high-security reinforced concrete vault room construction for HSBC Bank at Lajpat Nagar, New Delhi by Aamira Infraventure.",
    primaryKeyword: "turnkey construction company in India",
    image: "/images/projects/bank-vault.jpg",
    summary:
      "Completed high-security, heavy-reinforcement concrete vault room construction for HSBC Bank at Lajpat Nagar, New Delhi—executed to stringent banking security and structural load specifications.",
    challenge:
      "Banking vault rooms require ultra-dense double-mat steel reinforcement, high-grade M40+ concrete pours, precision embedded anchor plates for vault doors, and strict security confidentiality in an active urban commercial zone.",
    solution:
      "Executed heavy-gauge rebar fabrication, vibration-compacted monolithic concrete walls and slabs, precision vault-door frame grouting, and acoustic/fire-rated commercial finishing.",
    highlights: [
      "High-security banking vault specification with dense double-layer reinforcement",
      "Monolithic high-strength concrete walls, floor, and roof slab execution",
      "Precision alignment for heavy-duty armored vault door installation",
      "Completed cleanly inside an active commercial building in Lajpat Nagar, New Delhi",
    ],
    specs: [
      { label: "Client", value: "Raj Wood Interior Ltd." },
      { label: "End User", value: "HSBC Bank" },
      { label: "Location", value: "Lajpat Nagar, New Delhi" },
      { label: "Status", value: "Completed (Projects Done)" },
      { label: "Execution Scope", value: "High-Security RCC Vault Structure & Finishing" },
    ],
    updatedAt: "2026-12-18",
    relatedServiceSlugs: ["commercial-high-streets", "renovation-and-expansion"],
    relatedInsightSlugs: ["turnkey-construction-guide-india"],
  },
];

export const COMPLETED_PROJECTS = PROJECTS.filter((p) => p.status === "Completed");
export const ONGOING_PROJECTS = PROJECTS.filter((p) => p.status === "Ongoing");

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}
