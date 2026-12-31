import { NEW_LOCATIONS } from "./locations-new";

export type LocationGroup = "ncr-core" | "project-cities" | "expansion-states";
export type LocationLayoutVariant =
  | "hq-flagship"
  | "project-spotlight"
  | "corridor-matrix"
  | "industrial-guide";

export interface LocationFaq {
  question: string;
  answer: string;
}

export interface LocationMetric {
  label: string;
  value: string;
  detail: string;
}

export interface LocationCorridor {
  name: string;
  focus: string;
  assetTypes: string;
}

export interface LocationSpecRow {
  topic: string;
  localStandard: string;
  engineeringImpact: string;
}

export interface LocationInternalLink {
  label: string;
  href: string;
  context: string;
}

export interface LocationDeepGuideSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface LocationData {
  slug: string;
  name: string;
  regionLabel: string;
  group: LocationGroup;
  layoutVariant: LocationLayoutVariant;
  badge: string;
  seoTitle: string; // Strictly < 60 chars
  seoDescription: string; // Strictly < 160 chars
  primaryKeyword: string;
  secondaryKeywords: string[];
  h1: string;
  heroSummary: string;
  heroImage: string;
  heroImageAlt: string;
  geoAnswerBlock: string; // 45-65 word self-contained AI-citable summary
  editorialTitle: string;
  editorialParagraphs: string[];
  highlights: LocationMetric[];
  corridors: LocationCorridor[];
  specsTable: LocationSpecRow[];
  authorities: string[];
  seismicZone: string;
  soilAndWaterNote: string;
  featuredProjectSlugs: string[];
  recommendedServiceSlugs: string[];
  contextualLinks: LocationInternalLink[];
  deepGuide?: LocationDeepGuideSection[];
  faqs: LocationFaq[];
  areaServed: string[];
  updatedAt: string;
}

const EXISTING_LOCATIONS: LocationData[] = [
  // ===========================
  // GROUP 1: NCR CORE (PHASE 1)
  // ===========================
  {
    slug: "gurugram",
    name: "Gurugram",
    regionLabel: "Gurugram (Gurgaon), Haryana",
    group: "ncr-core",
    layoutVariant: "hq-flagship",
    badge: "Corporate Headquarters • Seismic Zone IV",
    seoTitle: "Turnkey Construction Company in Gurugram | Aamira Infra",
    seoDescription:
      "Headquartered in Gurugram (SF-328, Tower A, Ansal's Corporate Plaza, Palam Vihar, 122017). Turnkey commercial, hospital, hotel, PEB warehouse & FM2 flooring contractors across Gurgaon.",
    primaryKeyword: "turnkey construction company in Gurugram",
    secondaryKeywords: [
      "civil construction contractors in Gurgaon",
      "commercial building construction company Gurugram",
      "best construction company in Gurgaon",
      "IMT Manesar PEB warehouse contractors",
      "FM2 flooring contractor Gurgaon",
      "construction PMC consultancy Gurugram",
    ],
    h1: "Turnkey Construction Company in Gurugram (Gurgaon)",
    heroSummary:
      "Headquartered at Ansal's Corporate Plaza in Palam Vihar, Aamira Infraventure executes commercial high streets, hospitals, luxury hotels, PEB warehouses, and Design & Build EPC projects across Gurugram, IMT Manesar, Udyog Vihar, and Sohna Road.",
    heroImage: "/images/team/our-strength-team.jpg",
    heroImageAlt:
      "Aamira Infraventure engineering and civil construction workforce serving Gurugram and Delhi NCR",
    geoAnswerBlock:
      "Aamira (Aamira Infraventure Private Limited) is a Gurugram-headquartered turnkey construction company (SF-328, Tower A, Ansal's Corporate Plaza, Palam Vihar, Gurugram – 122017) serving corporate, healthcare, hospitality, and industrial clients across Gurgaon, IMT Manesar, Udyog Vihar, and Delhi NCR. Delivering projects since 2018, Aamira's 50+ member team executes Design & Build EPC, RCC/PEB structures, TR34 FM2 flooring, and PMC consultancy under one roof.",
    editorialTitle: "Why Developers & Corporates Choose Our Gurugram Engineering Desk",
    editorialParagraphs: [
      "Building in Gurugram demands speed, zero-ambiguity BOQ pricing, and strict compliance with HSVP, GMDA, and DTCP norms. Whether a landowner is developing a high-street SCO plaza on Golf Course Extension Road or a logistics promoter is erecting a clear-span PEB warehouse in IMT Manesar, fragmented contracting leads to basement seepage, MEP clashes, and costly handover delays.",
      "From our headquarters at SF-328, Tower A, Ansal's Corporate Plaza, Palam Vihar, our director-led civil engineering team coordinates directly with structural consultants, soil labs, RMC batching plants, and fire-safety liaisons across Gurgaon. Every superstructure is detailed for Seismic Zone-IV ductile performance (IS 1893 & IS 13920) with third-party concrete cube verification and mill-certified Fe-550D reinforcement.",
      "Beyond Gurugram city limits, our permanent workforce actively mobilizes as a best-in-class construction company for Delhi NCR and Pan-India commercial, hospital, hotel, and industrial builds—giving promoters single-window accountability from feasibility audit through snag-free commissioning.",
    ],
    highlights: [
      { label: "HQ Office", value: "Ansal's Corporate Plaza, Palam Vihar", detail: "Ansal's Corporate Plaza, Palam Vihar, Gurugram – 122017" },
      { label: "Workforce", value: "50+", detail: "Permanent Engineers & Field Team" },
      { label: "Seismic Std", value: "Zone IV", detail: "IS 1893 / IS 13920 Ductile RCC" },
      { label: "Heritage", value: "2018+", detail: "Delivered by Aamira" },
    ],
    corridors: [
      {
        name: "IMT Manesar & Dharuhera Belt",
        focus: "Industrial & 3PL Logistics",
        assetTypes: "PEB steel sheds, Grade-A warehouses, TR34 FM2 superflat flooring, dock yards & STP works",
      },
      {
        name: "Udyog Vihar (Phases I–V) & Cyber City",
        focus: "Corporate & Commercial Retrofit",
        assetTypes: "Office building renovations, structural expansion, glass facades, ACP cladding & MEP upgrades",
      },
      {
        name: "Sohna Road, Golf Course Ext. & Dwarka Expy",
        focus: "High-Street Retail & Hospitality",
        assetTypes: "SCO plazas, commercial high streets, boutique hotels, banquet halls & multi-specialty clinics",
      },
      {
        name: "Old Gurugram, Sector 14 & Pataudi Rd",
        focus: "Healthcare & Institutional",
        assetTypes: "Multi-specialty hospitals, diagnostic hubs, K-12 schools & mixed-use residential buildings",
      },
    ],
    specsTable: [
      {
        topic: "Approvals & Bylaws",
        localStandard: "GMDA / MCG / HSVP / DTCP & Haryana Fire Service",
        engineeringImpact: "Smooth building-plan alignment, setbacks, FAR optimization & Fire NOC readiness",
      },
      {
        topic: "Deep Basement Design",
        localStandard: "Contiguous/Secant Piling + Crystalline Waterproofing",
        engineeringImpact: "Handles variable Gurugram sandy-silt strata & monsoon water-table uplift",
      },
      {
        topic: "Industrial Flooring",
        localStandard: "TR34 FM2 Laser Screed + Lithium-Silicate Polish",
        engineeringImpact: "Dust-free, high-bay VNA forklift precision for IMT Manesar & NH-48 warehouses",
      },
      {
        topic: "Seismic Compliance",
        localStandard: "Zone IV High-Seismic Ductile Detailing (IS 13920)",
        engineeringImpact: "Long-term structural resilience for multi-story RCC hospitals, hotels & offices",
      },
    ],
    authorities: ["GMDA", "MCG", "HSVP", "DTCP Haryana", "Haryana Fire Service"],
    seismicZone: "Seismic Zone IV (High Damage Risk Zone — IS 1893)",
    soilAndWaterNote:
      "Gurugram features alluvial sandy-silt soils in Sectors 1–57 and rocky-gravel sub-strata near the Aravalli / Sohna fringe; deep basements require geotechnical boreholes, dewatering planning, and integral crystalline waterproofing.",
    featuredProjectSlugs: [
      "the-grand-dreams-hotel-kapashera-delhi",
      "warehouse-fm2-flooring-polish-work",
      "laying-di-pipe-line",
    ],
    recommendedServiceSlugs: [
      "design-and-build",
      "commercial-high-streets",
      "industrial-warehousing",
      "construction-consultancy",
    ],
    contextualLinks: [
      {
        label: "design and build EPC contractors in India",
        href: "/our-services/design-and-build",
        context: "Explore our single-window turnkey execution model",
      },
      {
        label: "turnkey construction company in Delhi",
        href: "/locations/delhi",
        context: "See active hospitality & banking builds in New Delhi",
      },
      {
        label: "FM2 warehouse flooring in Ghaziabad",
        href: "/locations/ghaziabad",
        context: "Completed TR34 FM2 flooring case study for LM Steel",
      },
      {
        label: "construction project management consultancy in India",
        href: "/our-services/construction-consultancy",
        context: "Independent BOQ audits, tendering & site QA/QC",
      },
    ],
    deepGuide: [
      {
        heading: "Pre-Construction & Approval Checklist for Gurugram Plots",
        paragraphs: [
          "Before any commercial building, SCO plaza, multi-specialty hospital, luxury hotel, or industrial PEB warehouse breaks ground in Gurugram, promoters need disciplined pre-construction engineering. Our Gurugram turnkey construction desk begins with a geotechnical soil bearing investigation, topographic survey, water-table assessment, and FAR setback verification aligned with GMDA, MCG, HSVP, and DTCP Haryana bylaws.",
          "Many construction cost overruns in Gurgaon originate from incomplete Bills of Quantities (BOQs) or missing MEP service shafts prior to excavation. By coordinating structural engineers, architects, HVAC designers, fire-safety consultants, and site project managers under one Design & Build EPC workflow, owners protect capital and avoid mid-project variation claims.",
        ],
        bullets: [
          "Geotechnical borehole testing and dewatering plan for multi-level basement excavation in Sectors 1–57 and Sohna Road.",
          "Seismic Zone-IV ductile RCC detailing (IS 456, IS 1893, and IS 13920) verified for commercial towers, clinics, and hotels.",
          "NBC Part 4 Fire & Life Safety coordination including pressurized staircases, refuge areas, hydrant lines, and sprinkler risers.",
          "Itemized BOQ lock covering Fe-550D rebar, RMC mix grades, waterproofing systems, DGU glass facades, and ACP cladding.",
        ],
      },
      {
        heading: "Key Cost Drivers for Commercial, Hospital & PEB Warehouse Construction in Gurugram",
        paragraphs: [
          "Promoters comparing construction companies in Gurugram often ask why per-square-foot estimates vary widely between civil contractors. The primary cost drivers are basement depth and retaining system (contiguous piling vs. open cut), soil and groundwater conditions, structural span requirements (column-free banquet halls or wide-bay retail grids), MEP intensity (hospital medical gas pipelines, HEPA laminar HVAC, or hotel VRV/chiller plants), and exterior facade specification.",
          "For industrial warehouses and factory units in IMT Manesar, Dharuhera, and Udyog Vihar, major budget items include clear-span PEB steel tonnage, crane-beam provisions, insulated roof and wall cladding, heavy-duty M30+ container aprons, dock levelers, and TR34 FM2 superflat densified concrete flooring. Value engineering at the drawing stage typically eliminates 8%–15% of unnecessary spend without compromising structural safety or durability.",
        ],
        bullets: [
          "Shell-and-Core vs. Full Turnkey EPC: Turnkey contracts include finishing, MEP, lifts, fire-fighting, glazing, and external development under one roof.",
          "Basement Waterproofing: Integral crystalline admixtures plus hydrophilic waterstops prevent expensive monsoon seepage repairs.",
          "Lifecycle TCO Focus: Solar-control glass, insulated roof screeds, rainwater harvesting, and LED high-bay systems lower recurring electricity and maintenance costs.",
        ],
      },
      {
        heading: "Site Quality Control, EHS Safety & Milestone Governance",
        paragraphs: [
          "A reliable civil construction company in Gurgaon proves quality through documented tests rather than verbal promises. Every Aamira Infraventure site tracks reinforcement bar-bending schedules, cover-block placement, shuttering plumbness, 7-day and 28-day concrete cube compressive strength results, steel mill test certificates, and 72-hour wet-area waterproofing ponding tests before closing any slab.",
          "Our 50+ member permanent engineering workforce enforces strict EHS safety governance—mandatory PPE gear, scaffold tagging, edge barricading, lifting-plan checks, and electrical lockout protocols—across Gurugram, Delhi NCR, and Pan-India project sites. Clients receive weekly S-curve progress reports showing planned vs. actual milestones for full executive visibility.",
        ],
      },
    ],
    faqs: [
      {
        question: "Where is Aamira Infraventure's Gurugram corporate office located?",
        answer:
          "Our corporate headquarters is at SF-328, Tower A, Ansal's Corporate Plaza, Palam Vihar, Gurugram, Haryana – 122017, India. Office hours are Monday to Saturday, 11:00 AM – 8:00 PM.",
      },
      {
        question: "What types of buildings does Aamira construct in Gurugram and IMT Manesar?",
        answer:
          "We execute commercial high-street plazas, SCO developments, corporate office retrofits, multi-specialty hospitals, luxury hotels and banquets, schools, PEB factory sheds, and TR34 FM2 industrial warehouses across Gurugram and IMT Manesar.",
      },
      {
        question: "Can we hire Aamira only for BOQ estimation or Construction Consultancy (PMC) in Gurgaon?",
        answer:
          "Yes. Landowners and corporate promoters in Gurugram frequently engage our PMC desk for feasibility checks, itemized BOQ verification, value engineering, and independent site quality audits before committing to full turnkey construction.",
      },
      {
        question: "How quickly can your civil engineering team inspect a plot in Gurugram?",
        answer:
          "Because our engineering desk is headquartered in Palam Vihar, Gurugram, site visits across Gurgaon, Sohna Road, Dwarka Expressway, Udyog Vihar, and IMT Manesar can typically be scheduled within 24–48 business hours.",
      },
      {
        question: "Do you handle Haryana DTCP/MCG and Fire NOC technical drawing coordination?",
        answer:
          "We prepare structural stability documentation, IS 1893 Zone-IV ductile calculations, and NBC Part 4 fire-safety readiness in coordination with licensed liaison architects for MCG, GMDA, and DTCP submissions.",
      },
      {
        question: "Do you also accept Joint Venture (JV) commercial or residential projects in Gurugram?",
        answer:
          "Yes. Plot owners along prime Gurugram corridors can discuss structured Joint Development or turnkey Design & Build contracts directly with our founder and leadership team.",
      },
    ],
    areaServed: [
      "Gurugram",
      "Gurgaon",
      "IMT Manesar",
      "Udyog Vihar",
      "Sohna Road",
      "Dwarka Expressway",
      "Golf Course Extension Road",
      "Haryana",
    ],
    updatedAt: "2026-12-24",
  },

  {
    slug: "delhi",
    name: "Delhi",
    regionLabel: "New Delhi & South/West Delhi",
    group: "ncr-core",
    layoutVariant: "project-spotlight",
    badge: "2 Active & Completed Delhi Projects",
    seoTitle: "Turnkey Construction Company in Delhi | Aamira Infra",
    seoDescription:
      "Turnkey construction & civil EPC company in New Delhi. Active GD Hotel Kapashera build & completed HSBC Bank Vault Room Lajpat Nagar by Aamira.",
    primaryKeyword: "turnkey construction company in Delhi",
    secondaryKeywords: [
      "civil construction contractors in New Delhi",
      "hotel and banquet construction company Delhi",
      "commercial building contractors South Delhi",
      "high security bank vault construction Delhi",
      "building renovation contractors Delhi",
    ],
    h1: "Turnkey Construction Company & Civil EPC Contractors in New Delhi",
    heroSummary:
      "From our active tower-crane build at The Grand Dreams (GD Hotel, Kapashera) to the completed high-security HSBC Bank Vault Room in Lajpat Nagar, Aamira Infraventure executes high-precision civil, hospitality, banking, and commercial construction across New Delhi.",
    heroImage: "/images/projects/grand-dreams-hero.jpg",
    heroImageAlt:
      "The Grand Dreams hotel and banquet building under construction at GD Hotel, Kapashera, New Delhi",
    geoAnswerBlock:
      "Aamira Infraventure delivers turnkey construction and specialized civil engineering in New Delhi—actively building The Grand Dreams Hotel & Banquet Complex for AroraCrest Holdings at GD Hotel, Kapashera, and having completed the high-security reinforced concrete Vault Room for HSBC Bank in Lajpat Nagar, New Delhi. Our team serves hospitality, banking, healthcare, commercial, and renovation projects across Delhi.",
    editorialTitle: "Proven On-Ground Civil Delivery Across New Delhi",
    editorialParagraphs: [
      "Constructing inside New Delhi presents strict urban constraints: tight site staging, night-time heavy vehicle movement windows, GRAP dust-control regulations, active neighbor protection, and multi-agency coordination across MCD, DDA, and Delhi Fire Services. Experience operating inside live Delhi neighborhoods matters far more than brochure claims.",
      "At GD Hotel, Kapashera (near the Delhi–Gurugram border), Aamira Infraventure is executing large-span RCC superstructure framing, deep basement retaining works, and hospitality MEP coordination for AroraCrest Holdings' flagship property, The Grand Dreams. Earlier in South Delhi's bustling Lajpat Nagar commercial district, our team completed the heavy-reinforcement M40+ monolithic Vault Room for HSBC Bank with zero disruption to adjacent banking tenants.",
      "Whether your New Delhi site requires a turnkey hotel or banquet complex, commercial showroom expansion, diagnostic hospital retrofit, or structural strengthening, our Delhi–Gurugram engineering team brings disciplined site supervision, certified lab testing, and clean dust-controlled execution.",
    ],
    highlights: [
      { label: "Ongoing Delhi Build", value: "GD Hotel", detail: "The Grand Dreams, Kapashera" },
      { label: "Completed Delhi Build", value: "HSBC Vault", detail: "Lajpat Nagar, South Delhi" },
      { label: "Urban Compliance", value: "GRAP / EHS", detail: "Dust-sealed live-site safety" },
      { label: "Dispatch Time", value: "< 45 Min", detail: "From Gurugram HQ to Delhi" },
    ],
    corridors: [
      {
        name: "Kapashera, Aerocity & NH-48 Belt",
        focus: "Hospitality & Banquets",
        assetTypes: "Luxury hotels, large-span banquet halls, basements, acoustic guestrooms & landscaping",
      },
      {
        name: "Lajpat Nagar, Nehru Place & South Delhi",
        focus: "Banking, Commercial & Retrofits",
        assetTypes: "High-security RCC vaults, showroom renovations, structural glazing & ACP facades",
      },
      {
        name: "Okhla, Naraina & Mayapuri Industrial",
        focus: "Industrial & Factory Upgrades",
        assetTypes: "Structural expansions, mezzanine slabs, industrial flooring & fire-safety MEP upgrades",
      },
      {
        name: "Dwarka, Janakpuri & Rohini",
        focus: "Healthcare & Institutional",
        assetTypes: "Multi-specialty nursing homes, diagnostic centers, schools & mixed-use commercial blocks",
      },
    ],
    specsTable: [
      {
        topic: "Live-Site Execution",
        localStandard: "Zoned Barricading, Acoustic Controls & Off-Peak Logistics",
        engineeringImpact: "Zero operational shutdown in dense South & West Delhi markets",
      },
      {
        topic: "Air Quality & EHS",
        localStandard: "GRAP-Aligned Dust Suppression, Green Nets & Wheel Wash",
        engineeringImpact: "Keeps active Delhi sites compliant during winter restrictions",
      },
      {
        topic: "High-Security RCC",
        localStandard: "M40+ Monolithic Concrete & Double-Mat Rebar Detailing",
        engineeringImpact: "Verified on HSBC Bank Vault Room, Lajpat Nagar, New Delhi",
      },
      {
        topic: "Banquet Long Spans",
        localStandard: "Heavy Transfer Beams + Tower-Crane Vertical Logistics",
        engineeringImpact: "Column-free ballroom geometry at The Grand Dreams, Kapashera",
      },
    ],
    authorities: ["MCD", "DDA", "Delhi Fire Service", "DPCC / GRAP", "NDMC (where applicable)"],
    seismicZone: "Seismic Zone IV (IS 1893 & IS 13920 mandatory ductile detailing)",
    soilAndWaterNote:
      "Delhi's Yamuna floodplain pockets (East/Central Delhi) exhibit high groundwater and soft silt, whereas South Delhi and Kapashera transition toward quartzite-influenced soils requiring site-specific dewatering and basement waterproofing.",
    featuredProjectSlugs: [
      "the-grand-dreams-hotel-kapashera-delhi",
      "hsbc-bank-vault-room-lajpat-nagar-delhi",
    ],
    recommendedServiceSlugs: [
      "hotels-hospitality-construction",
      "commercial-high-streets",
      "renovation-and-expansion",
      "hospitals-healthcare-construction",
    ],
    contextualLinks: [
      {
        label: "The Grand Dreams Hotel construction in Kapashera, Delhi",
        href: "/projects/the-grand-dreams-hotel-kapashera-delhi",
        context: "Live video & 15+ construction progress photos",
      },
      {
        label: "HSBC Bank Vault Room construction in Lajpat Nagar",
        href: "/projects/hsbc-bank-vault-room-lajpat-nagar-delhi",
        context: "Completed high-security RCC case study",
      },
      {
        label: "luxury hotel and hospitality construction contractors in India",
        href: "/our-services/hotels-hospitality-construction",
        context: "Full hotel, banquet & resort EPC capabilities",
      },
      {
        label: "design and build EPC contractors Delhi NCR",
        href: "/locations/delhi-ncr",
        context: "Regional cross-border NCR execution coverage",
      },
    ],
    deepGuide: [
      {
        heading: "Managing Urban Construction Safely Under Delhi MCD, DDA & GRAP Rules",
        paragraphs: [
          "Executing a turnkey commercial building, luxury hotel, banquet hall, hospital, or structural renovation inside New Delhi requires far more than concrete and steel knowledge. Dense neighborhoods in South Delhi, West Delhi, Kapashera, Lajpat Nagar, Dwarka, and Okhla impose strict night-time heavy-vehicle entry windows, limited material-staging footprints, neighbor noise rules, and seasonal CAQM/GRAP dust-suppression mandates.",
          "Our engineering team plans logistics before mobilization: green shade-net enclosures, covered aggregate storage, water sprinkling, wheel-wash bays, debris chutes, and documented construction-and-demolition (C&D) waste disposal. Because our corporate office sits in Palam Vihar in Gurugram—minutes from the Delhi border—project directors inspect active Delhi sites rapidly and resolve municipal or sequencing bottlenecks immediately.",
        ],
        bullets: [
          "Pre-coordinated RMC transit scheduling aligned with Delhi traffic restrictions to maintain continuous, cold-joint-free slab pours.",
          "Tower-crane vertical material handling for constrained urban hospitality and commercial plots like GD Hotel, Kapashera.",
          "Acoustic and dust-sealed site partitions for live-building commercial renovations and banking vault construction inside active markets.",
          "NBC Part 4 Fire NOC technical drawing readiness, structural stability certification, and Seismic Zone-IV ductile detailing.",
        ],
      },
      {
        heading: "Hospitality, Banquet Hall & High-Security Banking Civil Engineering in Delhi",
        paragraphs: [
          "New Delhi's hospitality and corporate sectors demand specialized structural precision. At The Grand Dreams (GD Hotel, Kapashera) for AroraCrest Holdings, our team executes heavy-load transfer beams for large-span, column-free banquet halls alongside multi-tier guestroom slabs and centralized MEP shafts for VRV/chiller HVAC, kitchen exhausts, and fire suppression.",
          "In commercial banking infrastructure, our completed high-security Vault Room for HSBC Bank at Lajpat Nagar demonstrates mastery over ultra-dense double-mat reinforcement, monolithic M40+ concrete walls and slabs, precision anchor-plate grouting for armored doors, and strict confidentiality inside occupied commercial premises.",
        ],
        bullets: [
          "Flood-tested hotel wet cores and STC-rated acoustic guestroom partitions engineered for five-star operational longevity.",
          "High-security RCC vaults, UPS/server rooms, and reinforced cash-handling zones built to global banking standards.",
          "Architectural glass curtain walls, ACP cladding, and weather-tight exterior envelopes for high-street retail showrooms.",
        ],
      },
      {
        heading: "Turnkey Renovation, Structural Retrofitting & Healthcare Upgrades in Delhi",
        paragraphs: [
          "Many prime commercial buildings, nursing homes, and diagnostic centers in Delhi need structural expansion, vertical mezzanine additions, facade modernization, or MEP upgrades rather than demolition. Aamira Infraventure conducts non-destructive testing (rebound hammer and UPV audits) before executing column jacketing, steel framing extensions, waterproofing rehabilitation, and interior fit-outs—helping Delhi owners unlock fresh commercial yield safely.",
        ],
      },
    ],
    faqs: [
      {
        question: "Which projects has Aamira Infraventure executed in New Delhi?",
        answer:
          "We are currently executing The Grand Dreams hotel and banquet building for AroraCrest Holdings at GD Hotel, Kapashera, New Delhi, and completed the high-security reinforced concrete Vault Room for HSBC Bank at Lajpat Nagar, New Delhi.",
      },
      {
        question: "Do you handle commercial renovations inside active Delhi buildings?",
        answer:
          "Yes. Our Lajpat Nagar HSBC Bank project proves our ability to deliver heavy structural work cleanly inside occupied urban commercial buildings with dust-sealed partitions and night-shift coordination.",
      },
      {
        question: "Can you execute hotel and banquet hall structures in South and West Delhi?",
        answer:
          "Yes. We specialize in column-free banquet transfer beams, multi-level basements, guestroom acoustic partitions, and turnkey hospitality MEP coordination across Kapashera, NH-48, and South/West Delhi.",
      },
      {
        question: "How does Aamira manage GRAP and DPCC dust-control compliance in Delhi?",
        answer:
          "Active Delhi sites deploy green shade-net enclosures, covered material stockpiles, water sprinkling, debris chutes, and strict waste disposal logs to comply with DPCC and CAQM/GRAP norms.",
      },
      {
        question: "Do you construct private hospitals, clinics, and schools in New Delhi?",
        answer:
          "Yes. We deliver NABH-ready hospital buildings, diagnostic centers, and K-12 institutional blocks with NBC Part 4 fire-safety readiness across Delhi and NCR.",
      },
      {
        question: "How close is your engineering team to New Delhi sites?",
        answer:
          "Our corporate office in Palam Vihar, Gurugram sits just minutes from the Delhi–Gurugram border (Kapashera/NH-48), enabling rapid daily engineering supervision across New Delhi.",
      },
    ],
    areaServed: [
      "New Delhi",
      "Kapashera",
      "Lajpat Nagar",
      "South Delhi",
      "West Delhi",
      "Dwarka",
      "Okhla",
      "Aerocity",
      "Delhi NCR",
    ],
    updatedAt: "2026-12-24",
  },

  {
    slug: "delhi-ncr",
    name: "Delhi NCR",
    regionLabel: "Delhi, Gurugram, Faridabad, Ghaziabad & Noida",
    group: "ncr-core",
    layoutVariant: "corridor-matrix",
    badge: "Unified NCR Execution Hub • 4 Executed Cities",
    seoTitle: "Design & Build EPC Contractors Delhi NCR | Aamira Infra",
    seoDescription:
      "Turnkey construction & Design-Build EPC contractors across Delhi NCR (Gurugram, Delhi, Faridabad, Ghaziabad & Noida). Real NCR project track record.",
    primaryKeyword: "design and build EPC contractors in Delhi NCR",
    secondaryKeywords: [
      "turnkey construction company Delhi NCR",
      "industrial warehouse and PEB contractors Delhi NCR",
      "hospital and hotel construction company Delhi NCR",
      "TR34 FM2 flooring contractors Delhi NCR",
      "best construction company in Delhi NCR",
    ],
    h1: "Design & Build EPC Contractors Across Delhi NCR",
    heroSummary:
      "One unified engineering organization serving Gurugram, New Delhi, Faridabad, Ghaziabad, and Noida—backed by live and completed NCR builds across hospitality, banking, water infrastructure, and TR34 FM2 industrial flooring.",
    heroImage: "/images/projects/warehouse-fm2.jpg",
    heroImageAlt:
      "Completed TR34 FM2 superflat industrial warehouse flooring for LM Steel in Ghaziabad, Delhi NCR",
    geoAnswerBlock:
      "Aamira Infraventure is a unified Design & Build EPC and turnkey construction company in Delhi NCR, operating from its Gurugram headquarters with real delivered and ongoing projects across New Delhi (Kapashera, Lajpat Nagar), Haryana (Faridabad), and Uttar Pradesh (Ghaziabad). The firm executes commercial high streets, hospitals, luxury hotels, PEB warehouses, TR34 FM2 superflat flooring, and DI water pipelines under single-window accountability.",
    editorialTitle: "Cross-Border Construction Discipline Across the Entire NCR Belt",
    editorialParagraphs: [
      "Unlike small local contractors limited to a single municipal zone, Aamira Infraventure mobilizes seamlessly across Haryana (Gurugram, Faridabad, Manesar), Delhi (Kapashera, Lajpat Nagar), and Uttar Pradesh (Ghaziabad, Noida, Greater Noida). For corporate promoters and institutional chains expanding across Delhi NCR, that means one consistent engineering standard, one contract structure, and unified QA/QC reporting.",
      "Our real Delhi NCR portfolio spans four distinct engineering disciplines: tower-crane hospitality superstructure at GD Hotel, Kapashera (New Delhi); heavy-security RCC banking vault construction for HSBC Bank at Lajpat Nagar (New Delhi); dust-proof TR34 FM2 superflat warehouse flooring and diamond polishing for LM Steel in Ghaziabad (UP); and 100mm Ductile Iron (DI) water supply pipeline laying under Jal Jeevan Mission in Faridabad (Haryana).",
      "Every NCR engagement is built on locked BOQ transparency, Seismic Zone-IV structural detailing, and critical-path S-curve scheduling—minimizing Total Cost of Ownership (TCO) for developers, manufacturers, hospitals, and hospitality groups.",
    ],
    highlights: [
      { label: "NCR Footprint", value: "4 Cities", detail: "Delhi, Gurugram, Faridabad & Ghaziabad" },
      { label: "Delivery Model", value: "Turnkey EPC", detail: "Civil, PEB, MEP & Finishes" },
      { label: "Industrial Spec", value: "TR34 FM2", detail: "Laser-screed superflat slabs" },
      { label: "Water Infra", value: "JJM DI", detail: "100mm DI/CI mains & FHTC" },
    ],
    corridors: [
      {
        name: "Gurugram & IMT Manesar (Haryana)",
        focus: "HQ, Corporate & PEB Logistics",
        assetTypes: "Commercial high streets, SCO plazas, corporate offices, hospitals & warehouses",
      },
      {
        name: "New Delhi (Kapashera & South Delhi)",
        focus: "Hospitality & High-Security Banking",
        assetTypes: "Hotels, large-span banquets, bank vaults, retrofits & institutional buildings",
      },
      {
        name: "Faridabad & Ballabgarh (Haryana)",
        focus: "Water Utility & Manufacturing",
        assetTypes: "DI/CI water supply pipelines, industrial units, PEB sheds & CC/bituminous roads",
      },
      {
        name: "Ghaziabad, Noida & Greater Noida (UP)",
        focus: "3PL Warehousing & Commercial",
        assetTypes: "TR34 FM2 superflat floors, logistics parks, steel warehouses & schools",
      },
    ],
    specsTable: [
      {
        topic: "Multi-State Mobilization",
        localStandard: "Single Engineering Desk Serving HR / DL / UP NCR",
        engineeringImpact: "Zero handoff friction between Gurugram, Delhi, Noida & Ghaziabad",
      },
      {
        topic: "Steel & Concrete QA",
        localStandard: "Fe-550D Mill Certs + Accredited 7/28-Day Cube Testing",
        engineeringImpact: "Documented structural integrity for institutional & bank audits",
      },
      {
        topic: "Commercial & Retail",
        localStandard: "Wide-Span RCC Frames, DGU Glass & ACP Cladding",
        engineeringImpact: "Lower cooling loads & faster tenant fit-out handovers",
      },
      {
        topic: "Municipal Compliance",
        localStandard: "HSVP/GMDA, MCD/DDA, NOIDA & GDA Bylaw Alignment",
        engineeringImpact: "Prevents costly site rework during statutory inspections",
      },
    ],
    authorities: ["GMDA / DTCP", "MCD / DDA", "NOIDA / GNIDA", "GDA Ghaziabad", "MCF Faridabad"],
    seismicZone: "Seismic Zone IV across all of Delhi NCR (IS 1893 & IS 13920)",
    soilAndWaterNote:
      "Delhi NCR spans Indo-Gangetic alluvial plains (Noida, Ghaziabad, Faridabad) and Aravalli-edge strata (South Delhi, Gurugram). Geotechnical soil investigation precedes every foundation pour.",
    featuredProjectSlugs: [
      "the-grand-dreams-hotel-kapashera-delhi",
      "hsbc-bank-vault-room-lajpat-nagar-delhi",
      "warehouse-fm2-flooring-polish-work",
      "laying-di-pipe-line",
    ],
    recommendedServiceSlugs: [
      "design-and-build",
      "industrial-warehousing",
      "hospitals-healthcare-construction",
      "hotels-hospitality-construction",
    ],
    contextualLinks: [
      {
        label: "turnkey construction company in Gurugram",
        href: "/locations/gurugram",
        context: "Our corporate HQ serving Sohna Rd, Cyber City & Manesar",
      },
      {
        label: "turnkey construction company in Delhi",
        href: "/locations/delhi",
        context: "GD Hotel Kapashera & HSBC Bank Vault Room",
      },
      {
        label: "DI water pipeline contractors in Faridabad",
        href: "/locations/faridabad",
        context: "Completed Jal Jeevan Mission pipeline works",
      },
      {
        label: "FM2 warehouse flooring in Ghaziabad",
        href: "/locations/ghaziabad",
        context: "Completed LM Steel dust-proof industrial slab",
      },
    ],
    deepGuide: [
      {
        heading: "One Unified Turnkey Construction Partner Across Haryana, Delhi & Uttar Pradesh NCR",
        paragraphs: [
          "Promoters operating across Delhi NCR routinely juggle separate municipal rulebooks—GMDA, HSVP, and DTCP in Gurugram and Faridabad; MCD, DDA, and Delhi Fire Service in New Delhi; and NOIDA, GNIDA, and GDA across Noida, Greater Noida, and Ghaziabad. Hiring different local contractors for every city fragments engineering quality, pricing discipline, and handover timelines.",
          "Aamira Infraventure operates as one accountable Design & Build EPC and civil construction company across the entire Delhi NCR region. Whether building a flagship hospitality venue in Kapashera, a high-security bank vault in Lajpat Nagar, a TR34 FM2 industrial warehouse floor in Ghaziabad, or Jal Jeevan Mission DI water supply mains in Faridabad, our clients deal with one leadership desk, standardized BOQ specs, and unified QA/QC documentation.",
        ],
        bullets: [
          "Single-point responsibility spanning feasibility, architectural/structural coordination, procurement, civil RCC/PEB execution, MEP, and commissioning.",
          "Cross-border logistics leveraging vetted regional RMC batching plants, Fe-550D steel mills, and pre-qualified facade/MEP specialists.",
          "Consistent EHS safety protocols and weekly executive milestone reporting across every active NCR site.",
        ],
      },
      {
        heading: "Choosing Between RCC Superstructures, PEB Steel Sheds & TR34 FM2 Warehouse Floors",
        paragraphs: [
          "Selecting the right structural system in Delhi NCR depends on asset purpose, clear height, span geometry, and operating load. Multi-story hospitals, luxury hotels, schools, corporate offices, and residential high streets generally use Seismic Zone-IV ductile RCC frames for fire resistance, vibration control, and acoustic isolation. By contrast, logistics parks, manufacturing plants, and e-commerce fulfillment centers in IMT Manesar, Bawal, Faridabad, Greater Noida, and Ghaziabad achieve faster ROI through clear-span Pre-Engineered Building (PEB) steel structures.",
          "Inside modern high-bay warehouses (12m–15m racking height), standard concrete slabs fail quickly due to surface dusting, curling, and joint spalling. Specifying TR34 FM2 superflat laser-screed flooring with steel-armored dowel-bar joints and lithium-silicate diamond polishing—proven on our completed LM Steel warehouse in Ghaziabad—protects reach-truck masts, increases floor light reflectivity, and cuts lifecycle maintenance cost.",
        ],
        bullets: [
          "RCC Ductile Frames: Best for NABH hospitals, hotels, malls, schools, offices, and high-security banking vaults.",
          "PEB Steel Structures: Fast-track erection for factories, cold storage, agro units, and Grade-A 3PL warehouses.",
          "TR34 FM2 Superflat Slabs: Engineered flatness and dust-proof densification for heavy steel and high-bay pallet operations.",
        ],
      },
      {
        heading: "From Delhi NCR Headquarters to Pan-India Execution",
        paragraphs: [
          "While Delhi NCR is our operational core, Aamira Infraventure's permanent 50+ member engineering and field organization executes Pan-India projects—including three multi-specialty hospitals in Bihar (Aurangabad, Gopalganj, and Dehri-on-Son, Sasaram), institutional school construction in Lucknow (Uttar Pradesh), and turnkey industrial and hospitality mobilization into Haryana, Gujarat, and Rajasthan.",
        ],
      },
    ],
    faqs: [
      {
        question: "Which cities in Delhi NCR does Aamira Infraventure cover?",
        answer:
          "We serve all major Delhi NCR zones including Gurugram (Gurgaon), IMT Manesar, New Delhi, Faridabad, Ballabgarh, Ghaziabad, Noida, and Greater Noida from our Gurugram headquarters.",
      },
      {
        question: "What proof of completed and ongoing work does Aamira have in Delhi NCR?",
        answer:
          "We are building The Grand Dreams Hotel & Banquet (Kapashera, Delhi) and completed the HSBC Bank Vault Room (Lajpat Nagar, Delhi), LM Steel FM2 Warehouse Flooring (Ghaziabad, UP), and 100mm DI Water Pipeline (Faridabad, Haryana).",
      },
      {
        question: "Can one contractor manage multi-site expansion across Delhi, Noida, and Gurugram?",
        answer:
          "Yes. Our unified Design & Build EPC model uses standardized BOQ templates, weekly S-curve reporting, and centralized procurement so multi-city NCR rollouts maintain identical quality.",
      },
      {
        question: "Do you handle both civil RCC construction and PEB steel warehouses in NCR?",
        answer:
          "Yes. We execute multi-story RCC structures (hospitals, hotels, offices, schools) as well as clear-span PEB industrial sheds and TR34 FM2 superflat warehouse slabs.",
      },
      {
        question: "How do you compare Design & Build vs. hiring separate consultants in Delhi NCR?",
        answer:
          "Design & Build cuts coordination delays by overlapping engineering drawings with mobilization and assigns single-point responsibility for budget, quality, and handover schedule.",
      },
      {
        question: "Do you execute construction projects outside Delhi NCR as well?",
        answer:
          "Yes. We operate Pan-India with completed and ongoing projects in Bihar and Uttar Pradesh, and actively serve Haryana, Gujarat, Rajasthan, and industrial corridors nationwide.",
      },
    ],
    areaServed: [
      "Delhi NCR",
      "Gurugram",
      "New Delhi",
      "Faridabad",
      "Ghaziabad",
      "Noida",
      "Greater Noida",
      "IMT Manesar",
    ],
    updatedAt: "2026-12-24",
  },

  // ===========================
  // GROUP 2: PROJECT-BACKED CITIES & STATES
  // ===========================
  {
    slug: "faridabad",
    name: "Faridabad",
    regionLabel: "Faridabad & Ballabgarh, Haryana",
    group: "project-cities",
    layoutVariant: "project-spotlight",
    badge: "Completed JJM Pipeline Project • Haryana",
    seoTitle: "DI Pipeline & Civil Works Faridabad | Aamira Infra",
    seoDescription:
      "Completed 100mm DI water supply pipeline under JJM in Faridabad for Sarvo Technologies. Civil, PEB warehouse & industrial contractors in Faridabad.",
    primaryKeyword: "civil construction and DI pipeline contractors in Faridabad",
    secondaryKeywords: [
      "ductile iron pipeline laying contractor Faridabad",
      "industrial warehouse contractors in Faridabad",
      "turnkey construction company in Faridabad",
      "JJM water supply contractor Haryana",
    ],
    h1: "DI Water Pipeline & Civil Construction Contractors in Faridabad",
    heroSummary:
      "Proven on-ground delivery in Faridabad with completed 100mm I/D Ductile Iron (DI) water supply pipeline laying and Jal Jeevan Mission (JJM) household tap connections for Sarvo Technologies Limited.",
    heroImage: "/images/projects/di-pipeline.jpg",
    heroImageAlt:
      "Completed 100mm DI water supply pipeline laying under Jal Jeevan Mission in Faridabad, Haryana",
    geoAnswerBlock:
      "Aamira Infraventure executes civil construction, PEB industrial works, and municipal utility infrastructure in Faridabad, Haryana—highlighted by the completed laying of 100mm I/D Ductile Iron (DI)/CI water supply mains and Functional Household Tap Connections (FHTC) under Jal Jeevan Mission (JJM – PHD) Faridabad for Sarvo Technologies Limited.",
    editorialTitle: "Utility Infrastructure & Industrial Execution in Faridabad",
    editorialParagraphs: [
      "Faridabad is one of Haryana's oldest and busiest manufacturing belts—stretching across NIT Faridabad, Ballabgarh, Sector 24/25 industrial zones, and the Delhi–Mumbai Expressway (NE-4) logistics corridor. Upgrading water supply pipelines or expanding factories inside dense, active industrial streets demands laser-level trench precision and strict traffic safety.",
      "For Sarvo Technologies Limited under the Jal Jeevan Mission (JJM – PHD) program in Faridabad, Aamira Infraventure executed trench excavation, granular sand bedding, 100mm I/D DI/CI pipe jointing, RCC thrust blocks at bends, hydrostatic pressure testing, household tap connections, and clean road reinstatement.",
      "Alongside water utility networks, our nearby Gurugram engineering desk supports Faridabad promoters with PEB factory units, industrial shed expansions, TR34 FM2 warehouse flooring, commercial high-street buildings, and multi-specialty hospital construction.",
    ],
    highlights: [
      { label: "Delivered Scope", value: "100mm DI", detail: "Water supply mains under JJM" },
      { label: "Client", value: "Sarvo Tech", detail: "PHD Faridabad corridor" },
      { label: "QA Testing", value: "Hydro-Test", detail: "RCC thrust blocks & leak checks" },
      { label: "Location", value: "Faridabad", detail: "Haryana Industrial Belt" },
    ],
    corridors: [
      {
        name: "Sector 24, 25 & Ballabgarh Industrial",
        focus: "Manufacturing & PEB Sheds",
        assetTypes: "Factory civil works, PEB steel sheds, heavy-duty CC aprons & utility lines",
      },
      {
        name: "Greater Faridabad (Neharpar)",
        focus: "Commercial, Schools & Healthcare",
        assetTypes: "High-street plazas, K-12 schools, hospitals & residential mixed-use blocks",
      },
      {
        name: "Delhi–Mumbai Expressway (NE-4) Belt",
        focus: "Warehousing & Logistics",
        assetTypes: "Grade-A warehouses, TR34 FM2 flooring, storm drainage & STP networks",
      },
    ],
    specsTable: [
      {
        topic: "Pipeline Bedding & Jointing",
        localStandard: "100mm I/D DI/CI Mains with Granular Sand Bedding",
        engineeringImpact: "Prevents settlement stresses & joint leakage under road traffic",
      },
      {
        topic: "Pressure & Thrust Control",
        localStandard: "Hydrostatic Line Testing + RCC Thrust Blocks",
        engineeringImpact: "Reliable water pressure across JJM household tap connections",
      },
      {
        topic: "Surface Reinstatement",
        localStandard: "Shoring, Barricading & Clean Road Restoration",
        engineeringImpact: "Minimal disruption to active Faridabad residential & industrial roads",
      },
    ],
    authorities: ["MCF Faridabad", "PHED Haryana (JJM)", "HSVP", "FMDA"],
    seismicZone: "Seismic Zone IV (IS 1893)",
    soilAndWaterNote:
      "Flat Yamuna-basin alluvial soils across Faridabad require proper trench shoring in deeper sewer/DI runs and well-compacted sub-bases for heavy industrial slabs.",
    featuredProjectSlugs: ["laying-di-pipe-line"],
    recommendedServiceSlugs: [
      "design-and-build",
      "industrial-warehousing",
      "renovation-and-expansion",
      "hospitals-healthcare-construction",
    ],
    contextualLinks: [
      {
        label: "100mm DI water pipeline case study in Faridabad",
        href: "/projects/laying-di-pipe-line",
        context: "Full technical scope for Sarvo Technologies Limited",
      },
      {
        label: "civil and turnkey construction company in Haryana",
        href: "/locations/haryana",
        context: "State-wide Haryana engineering & industrial coverage",
      },
      {
        label: "design and build EPC contractors Delhi NCR",
        href: "/locations/delhi-ncr",
        context: "Cross-NCR industrial & infrastructure delivery",
      },
    ],
    faqs: [
      {
        question: "What project did Aamira Infraventure complete in Faridabad?",
        answer:
          "We completed the laying of 100mm I/D Ductile Iron (DI) / Cast Iron (CI) water supply pipelines and Functional Household Tap Connections (FHTC) under Jal Jeevan Mission (JJM – PHD) Faridabad for Sarvo Technologies Limited.",
      },
      {
        question: "Do you handle hydrostatic testing and RCC thrust blocks for DI pipelines?",
        answer:
          "Yes. Every DI/CI water supply stretch includes laser-level invert checks, RCC thrust blocks at bends, hydrostatic pressure testing, and surface reinstatement.",
      },
      {
        question: "Does Aamira build factories, PEB warehouses, and hospitals in Faridabad?",
        answer:
          "Yes. Beyond utility pipelines, we execute factory civil units, PEB steel sheds, TR34 FM2 warehouse flooring, hospitals, schools, and commercial buildings across Faridabad and Ballabgarh.",
      },
      {
        question: "Do you serve Greater Faridabad (Neharpar) commercial and institutional sites?",
        answer:
          "Yes. Greater Faridabad is well within rapid mobilization distance of our Gurugram headquarters for turnkey Design & Build EPC projects.",
      },
      {
        question: "Can Aamira handle STP, sewerage, and stormwater drainage in Faridabad?",
        answer:
          "Yes. Sewerage networks, RCC stormwater drains, rainwater harvesting, and CC/bituminous internal roads are core civil infrastructure scopes.",
      },
      {
        question: "How do I request a tender estimate for a Faridabad project?",
        answer:
          "Call +91 98525-90489 or submit your BOQ/site location via our Contact page to schedule an engineering site walk in Faridabad.",
      },
    ],
    areaServed: ["Faridabad", "Ballabgarh", "Greater Faridabad", "NIT Faridabad", "Haryana"],
    updatedAt: "2026-12-24",
  },

  {
    slug: "ghaziabad",
    name: "Ghaziabad",
    regionLabel: "Ghaziabad & Western UP Industrial Belt",
    group: "project-cities",
    layoutVariant: "industrial-guide",
    badge: "Completed LM Steel FM2 Project • UP",
    seoTitle: "FM2 Warehouse Flooring Ghaziabad | Aamira Infra",
    seoDescription:
      "Completed dust-proof TR34 FM2 superflat warehouse flooring & polish for LM Steel in Ghaziabad. Industrial warehouse & PEB builders in Ghaziabad, UP.",
    primaryKeyword: "FM2 warehouse flooring and industrial builders in Ghaziabad",
    secondaryKeywords: [
      "TR34 FM2 flooring contractor Ghaziabad",
      "industrial warehouse construction company Ghaziabad",
      "PEB shed contractors Ghaziabad UP",
      "concrete densification and polishing Ghaziabad",
    ],
    h1: "TR34 FM2 Warehouse Flooring & Industrial Construction in Ghaziabad",
    heroSummary:
      "Proven precision industrial flooring delivery for LM Steel in Ghaziabad, Uttar Pradesh—combining laser-screed TR34 FM2 tolerances, armored construction joints, and lithium-silicate diamond polishing.",
    heroImage: "/images/projects/warehouse-fm2.jpg",
    heroImageAlt:
      "Completed dust-proof TR34 FM2 superflat warehouse flooring and diamond polish for LM Steel in Ghaziabad",
    geoAnswerBlock:
      "Aamira Infraventure executes TR34 FM2 superflat warehouse flooring, chemical densification, concrete polishing, PEB steel sheds, and turnkey industrial civil works in Ghaziabad, Uttar Pradesh—proven by our completed dust-proof FM2 industrial flooring project for LM Steel at Ghaziabad.",
    editorialTitle: "Precision Industrial Floors Engineered for Steel & 3PL Warehouses",
    editorialParagraphs: [
      "Ghaziabad's industrial zones—Sahibabad, Loni, Dasna, Bulandshahr Road, and the Eastern Peripheral Expressway (EPE) corridor—handle immense daily tonnage of steel coils, FMCG pallets, and heavy commercial vehicles. Standard hand-troweled slabs curl, dust, and spall at construction joints within months of forklift traffic.",
      "For LM Steel in Ghaziabad, Aamira Infraventure delivered controlled-shrinkage concrete pours with armored dowel-bar construction joints, laser-guided flatness verification aligned with TR34 FM2 standards, lithium/sodium silicate chemical densification, and multi-grit mechanical diamond polishing—producing a dust-proof, abrasion-resistant, high-reflectivity floor built for heavy point loads.",
      "We also offer turnkey Design & Build industrial warehousing across Ghaziabad and Noida: site grading, RCC foundations, clear-span PEB erection, insulated roofing, loading dock aprons, and industrial fire-safety MEP readiness.",
    ],
    highlights: [
      { label: "Client Proof", value: "LM Steel", detail: "Ghaziabad, Uttar Pradesh" },
      { label: "Floor Tolerance", value: "TR34 FM2", detail: "Free-movement high-bay standard" },
      { label: "Finish System", value: "Silicate", detail: "Densified + diamond mirror polish" },
      { label: "Joint Design", value: "Armored", detail: "Zero edge spalling under MHE" },
    ],
    corridors: [
      {
        name: "Sahibabad & Loni Industrial Area",
        focus: "Steel, Manufacturing & Upgrades",
        assetTypes: "FM2 industrial slabs, floor rehabilitation, steel sheds & loading docks",
      },
      {
        name: "Dasna, NH-9 & Eastern Peripheral Expy",
        focus: "3PL Logistics Parks",
        assetTypes: "Large-span PEB warehouses, dock aprons, storm drains & boundary walls",
      },
      {
        name: "Indirapuram, Vaishali & Raj Nagar Ext.",
        focus: "Commercial & Institutional",
        assetTypes: "High-street plazas, schools, clinics, facade glazing & turnkey interiors",
      },
    ],
    specsTable: [
      {
        topic: "Flatness & Levelness",
        localStandard: "TR34 FM2 Laser-Screed Tolerance Verification",
        engineeringImpact: "Prevents forklift mast sway & lowers wheel/axle wear in tall racks",
      },
      {
        topic: "Joint Load Transfer",
        localStandard: "Steel-Armored Joints + Plate Dowels",
        engineeringImpact: "Stops curling & edge breakdown under heavy steel/coil forklifts",
      },
      {
        topic: "Dust-Proof Surface",
        localStandard: "Lithium/Sodium Silicate + Progressive Diamond Polish",
        engineeringImpact: "Zero concrete dusting, higher light reflectivity & easier cleaning",
      },
    ],
    authorities: ["GDA Ghaziabad", "UPSIDA", "UP Fire Service", "UPPCB"],
    seismicZone: "Seismic Zone IV (IS 1893)",
    soilAndWaterNote:
      "Western UP alluvial plains near the Hindon river require disciplined sub-base compaction (plate-load verified) prior to pouring heavy-duty industrial warehouse slabs.",
    featuredProjectSlugs: ["warehouse-fm2-flooring-polish-work"],
    recommendedServiceSlugs: [
      "industrial-warehousing",
      "renovation-and-expansion",
      "design-and-build",
    ],
    contextualLinks: [
      {
        label: "LM Steel FM2 warehouse flooring case study",
        href: "/projects/warehouse-fm2-flooring-polish-work",
        context: "Completed Ghaziabad industrial flooring project",
      },
      {
        label: "FM2 superflat warehouse flooring standards guide",
        href: "/insights/fm2-superflat-warehouse-flooring-standards-india",
        context: "Technical TR34 engineering deep-dive",
      },
      {
        label: "industrial warehousing construction company in India",
        href: "/our-services/industrial-warehousing",
        context: "Turnkey PEB + slab + dock yard delivery",
      },
    ],
    faqs: [
      {
        question: "What industrial project did Aamira complete in Ghaziabad?",
        answer:
          "We completed dust-proof TR34 FM2 superflat industrial warehouse flooring, chemical densification, and multi-stage diamond polishing for LM Steel in Ghaziabad, Uttar Pradesh.",
      },
      {
        question: "Why should warehouses in Ghaziabad specify TR34 FM2 instead of standard concrete?",
        answer:
          "FM2 controls micro-undulations and slab levelness so high-bay forklifts operate safely at speed, protecting racking stability and cutting maintenance costs.",
      },
      {
        question: "Can you densify and polish an existing dusty warehouse floor in Sahibabad or Dasna?",
        answer:
          "Yes. Existing sound slabs can be ground, repaired at joints, lithium-silicate densified, and diamond polished to eliminate dust and boost surface hardness.",
      },
      {
        question: "Do you construct full PEB warehouses and factory sheds in Ghaziabad?",
        answer:
          "Yes. We deliver complete turnkey packages covering RCC foundations, PEB erection, insulated cladding, FM2 slabs, dock bays, and external CC yards.",
      },
      {
        question: "What joint system prevents forklift damage at concrete slab edges?",
        answer:
          "We install steel-armored construction joints with plate dowels across heavy traffic lanes to transfer point loads cleanly without edge spalling.",
      },
      {
        question: "Do you also execute commercial and school projects in Ghaziabad and Noida?",
        answer:
          "Yes. Our Delhi NCR engineering team serves commercial plazas, schools, clinics, and building expansions across Ghaziabad, Noida, and Greater Noida.",
      },
    ],
    areaServed: ["Ghaziabad", "Sahibabad", "Dasna", "Loni", "Noida", "Uttar Pradesh"],
    updatedAt: "2026-12-24",
  },

  {
    slug: "lucknow",
    name: "Lucknow",
    regionLabel: "Lucknow & Central Uttar Pradesh",
    group: "project-cities",
    layoutVariant: "project-spotlight",
    badge: "Completed School Project • Gomati Nagar",
    seoTitle: "School & Civil Builders in Lucknow | Aamira Infra",
    seoDescription:
      "Completed civil & plumbing works for Seth MR Jaipuriya School, Gomati Nagar, Lucknow. Turnkey school, hospital & hotel builders in Lucknow, UP.",
    primaryKeyword: "school and turnkey construction company in Lucknow",
    secondaryKeywords: [
      "civil construction contractors in Lucknow",
      "institutional building contractors UP",
      "hospital construction company in Lucknow",
      "hotel and banquet builders Lucknow",
    ],
    h1: "Institutional, School & Turnkey Civil Contractors in Lucknow",
    heroSummary:
      "Trusted in Lucknow with completed precision civil and institutional plumbing works for Seth MR Jaipuriya School in Gomati Nagar—expanding into hospitals, hotels, schools, and commercial builds across Uttar Pradesh.",
    heroImage: "/images/services/schools-universities.jpg",
    heroImageAlt:
      "Educational campus and institutional building construction by Aamira Infraventure in Lucknow, Uttar Pradesh",
    geoAnswerBlock:
      "Aamira Infraventure executes educational, healthcare, hospitality, and turnkey commercial construction in Lucknow, Uttar Pradesh—backed by completed civil and institutional plumbing works for Seth MR Jaipuriya School in Gomati Nagar, Lucknow, executed for Raj Wood Interior Ltd. within strict academic-session milestones.",
    editorialTitle: "Academic-Calendar Discipline & Institutional Quality in Lucknow",
    editorialParagraphs: [
      "Gomati Nagar, Gomati Nagar Extension, Shaheed Path, and Sushant Golf City have transformed Lucknow into one of North India's fastest-growing institutional and commercial markets. Educational trusts and healthcare groups expanding in the capital require contractors who deliver leak-proof, child-safe buildings on immovable session-opening dates.",
      "For Seth MR Jaipuriya School in Gomati Nagar, Lucknow (client: Raj Wood Interior Ltd.), Aamira Infraventure executed high-grade masonry, plastering, multi-layer wet-area waterproofing, concealed and shafted plumbing networks, and sanitary fixtures—coordinated tightly with interior woodworking teams for zero rework.",
      "Today, our Pan-India engineering team mobilizes across Lucknow and Central UP for K-12 campuses, residential student hostels, multi-specialty hospitals, luxury hotels and banquets, and PEB warehouses along the Lucknow–Kanpur and Purvanchal Expressway belts.",
    ],
    highlights: [
      { label: "Completed Work", value: "Jaipuriya", detail: "Seth MR Jaipuriya School" },
      { label: "Locality", value: "Gomati Nagar", detail: "Lucknow, Uttar Pradesh" },
      { label: "Client Partner", value: "Raj Wood", detail: "Raj Wood Interior Ltd." },
      { label: "Core Scope", value: "Civil+MEP", detail: "Waterproofing & plumbing" },
    ],
    corridors: [
      {
        name: "Gomati Nagar & Shaheed Path",
        focus: "Schools, Hospitals & Commercial",
        assetTypes: "K-12 campuses, multi-specialty hospitals, offices & luxury banquets",
      },
      {
        name: "Sushant Golf City & Sultanpur Rd",
        focus: "Hospitality & Mixed-Use",
        assetTypes: "Hotels, resorts, retail plazas & residential high-street blocks",
      },
      {
        name: "Transport Nagar & Kanpur Rd Belt",
        focus: "Warehousing & Logistics",
        assetTypes: "PEB warehouses, TR34 FM2 flooring & industrial utility infrastructure",
      },
    ],
    specsTable: [
      {
        topic: "Institutional Plumbing",
        localStandard: "High-Capacity Shafted Risers & Hydro-Tested Wet Cores",
        engineeringImpact: "Zero seepage in high-footfall K-12 school & hostel restroom blocks",
      },
      {
        topic: "Child-Safe Finishes",
        localStandard: "NBC Group B Educational Norms & Durable Masonry",
        engineeringImpact: "Long lifecycle with low annual maintenance costs",
      },
      {
        topic: "Schedule Certainty",
        localStandard: "Academic-Term Critical-Path Coordination",
        engineeringImpact: "Smooth fit-out sync ahead of school admission openings",
      },
    ],
    authorities: ["LDA Lucknow", "UPSIDA", "UP Fire Service", "CBSE / ICSE spatial norms"],
    seismicZone: "Seismic Zone III (IS 1893)",
    soilAndWaterNote:
      "Gomati basin alluvial soils require controlled dewatering for basement hospitals/hotels and multi-layer waterproofing on wet slabs and terraces.",
    featuredProjectSlugs: ["seth-mr-jaipuriya-school-lucknow"],
    recommendedServiceSlugs: [
      "schools-universities-construction",
      "hospitals-healthcare-construction",
      "hotels-hospitality-construction",
    ],
    contextualLinks: [
      {
        label: "Seth MR Jaipuriya School civil works in Lucknow",
        href: "/projects/seth-mr-jaipuriya-school-lucknow",
        context: "Completed Gomati Nagar institutional project",
      },
      {
        label: "school and university campus construction contractors in India",
        href: "/our-services/schools-universities-construction",
        context: "Full K-12 & hostel building capabilities",
      },
      {
        label: "NABH hospital construction checklist for India",
        href: "/insights/nabh-ready-hospital-construction-checklist-india",
        context: "Essential civil & MEP specs before breaking ground",
      },
    ],
    faqs: [
      {
        question: "What project has Aamira Infraventure completed in Lucknow?",
        answer:
          "We completed civil and institutional plumbing works for Seth MR Jaipuriya School in Gomati Nagar, Lucknow for Raj Wood Interior Ltd.",
      },
      {
        question: "Can Aamira build full turnkey K-12 schools and student hostels in Lucknow?",
        answer:
          "Yes. We execute complete school campuses including RCC academic blocks, science labs, hostels, dining halls, plumbing, waterproofing, and campus roads.",
      },
      {
        question: "Do you execute hospital and hotel construction projects in Lucknow?",
        answer:
          "Yes. Our proven hospital portfolio (UG+6 & G+3 builds) and hospitality experience extend directly to Shaheed Path, Gomati Nagar Extension, and Central UP.",
      },
      {
        question: "Can you coordinate cleanly with client-appointed interior designers in Lucknow?",
        answer:
          "Yes. Our collaboration with Raj Wood Interior Ltd. demonstrates seamless civil-to-interior handover with zero rework.",
      },
      {
        question: "Do you cover industrial warehouse flooring along the Lucknow–Kanpur corridor?",
        answer:
          "Yes. We mobilize PEB warehouse and TR34 FM2 superflat flooring teams across Uttar Pradesh.",
      },
      {
        question: "What seismic zone standards apply to Lucknow buildings?",
        answer:
          "Lucknow falls under Seismic Zone III under IS 1893, and all RCC structures follow certified mix designs, rebar inspections, and NBC fire-safety guidelines.",
      },
    ],
    areaServed: ["Lucknow", "Gomati Nagar", "Shaheed Path", "Kanpur Road", "Uttar Pradesh"],
    updatedAt: "2026-12-24",
  },

  {
    slug: "bihar",
    name: "Bihar",
    regionLabel: "Aurangabad, Gopalganj, Sasaram & Patna",
    group: "project-cities",
    layoutVariant: "project-spotlight",
    badge: "3 Multi-Specialty Hospital Projects • Bihar",
    seoTitle: "Hospital Construction Company in Bihar | Aamira Infra",
    seoDescription:
      "Proven hospital construction company in Bihar: completed Million Hope Pvt. Ltd. UG+6 (Aurangabad), Shalyam G+3 (Gopalganj) & ongoing RS Healthcare G+5 Dehri-on-Son.",
    primaryKeyword: "hospital construction company in Bihar",
    secondaryKeywords: [
      "multi specialty hospital builders Bihar",
      "turnkey construction company in Bihar",
      "civil construction contractors Aurangabad Sasaram Gopalganj",
      "NABH hospital construction contractors Patna Bihar",
    ],
    h1: "Multi-Specialty Hospital & Turnkey Construction Company in Bihar",
    heroSummary:
      "Bihar's trusted healthcare construction partner—with two completed hospitals (Million Hope Pvt. Ltd. UG+6 at Aurangabad, Shalyam Hospital G+3 at Gopalganj) and an ongoing G+5 hospital for RS Healthcare at Dehri-on-Son, Sasaram.",
    heroImage: "/images/projects/rs-healthcare-aurangabad.jpg",
    heroImageAlt:
      "Completed UG+6 multi-specialty hospital for Million Hope Pvt. Ltd. (Million Hope Hospital) in Aurangabad, Bihar",
    geoAnswerBlock:
      "Aamira Infraventure is a leading hospital and turnkey construction company in Bihar with three multi-specialty healthcare projects: completed UG+6 Million Hope Pvt. Ltd. (Million Hope Hospital) in Aurangabad, completed G+3 Shalyam Hospital in Gopalganj, and ongoing G+5 RS Healthcare Hospital at Dehri-on-Son, Sasaram. The team builds NABH-ready structures with modular OT prep, medical gas risers, and seismic-compliant RCC framing.",
    editorialTitle: "Earned Repeat Trust: Three Multi-Specialty Hospitals Across Bihar",
    editorialParagraphs: [
      "In healthcare construction, a repeat order from the same hospital group is the strongest possible proof of quality. After delivering the 7-level (UG+6) multi-specialty hospital for Million Hope Pvt. Ltd. (Million Hope Hospital) at Aurangabad, Bihar—complete with modular OT readiness, ICU wards, exterior facade, and clinical interiors—RS Healthcare entrusted Aamira Infraventure with their next G+5 (Ground + 5 Floors) hospital building at Dehri-on-Son, Sasaram.",
      "In North Bihar, our engineering team also delivered the G+3 surgical and diagnostic Shalyam Hospital in Gopalganj—featuring vibration-free OT floor grids, modern glass and CNC facade elevation, ambulance bay gradients, and compartmentalized medical-gas and HVAC shafts.",
      "Whether developing a 50-bed regional nursing home or a 200-bed multi-specialty hospital in Patna, Gaya, Muzaffarpur, Aurangabad, Sasaram, or Gopalganj, Aamira brings metro-grade engineering, reliable material logistics, and transparent milestone billing to Bihar.",
    ],
    highlights: [
      { label: "Aurangabad", value: "UG + 6", detail: "Million Hope Pvt. Ltd. (Completed)" },
      { label: "Gopalganj", value: "G + 3", detail: "Shalyam Hospital (Completed)" },
      { label: "Dehri-on-Son", value: "G + 5", detail: "RS Healthcare (Ongoing)" },
      { label: "Repeat Orders", value: "2x Trust", detail: "Repeat healthcare mandate" },
    ],
    corridors: [
      {
        name: "Magadh & Shahabad (Aurangabad, Sasaram, Gaya)",
        focus: "Healthcare & Institutional",
        assetTypes: "Multi-specialty UG+6 & G+5 hospitals, diagnostic centers & schools",
      },
      {
        name: "Saran & North Bihar (Gopalganj, Siwan, Muzaffarpur)",
        focus: "Surgical Hospitals & Commercial",
        assetTypes: "G+3 hospitals, commercial plazas, hotels & banquet halls",
      },
      {
        name: "Patna, Bihta & Danapur Corridor",
        focus: "Turnkey EPC & Warehousing",
        assetTypes: "Hospitals, corporate offices, PEB warehouses & mixed-use high streets",
      },
    ],
    specsTable: [
      {
        topic: "Clinical Clear Heights",
        localStandard: "3.9m – 4.5m on OT, ICU & Diagnostic Levels",
        engineeringImpact: "Uncluttered ceiling plenums for laminar HEPA HVAC & MGPS lines",
      },
      {
        topic: "Seismic Readiness",
        localStandard: "Zone III (South Bihar) & Zone IV (North Bihar) IS 1893",
        engineeringImpact: "Critical ductile safety for acute-care hospital occupancy",
      },
      {
        topic: "Radiology & OT Prep",
        localStandard: "Heavy-Load Slab Pockets + Clean/Dirty Separation",
        engineeringImpact: "Fast-tracks NABH accreditation & AERB compliance",
      },
    ],
    authorities: ["Bihar Municipal Bylaws", "Bihar Fire Service", "NABH Readiness", "AERB Prep"],
    seismicZone: "Seismic Zone III (South/Central Bihar) to Zone IV (North Bihar / Gopalganj)",
    soilAndWaterNote:
      "North Bihar alluvial belts demand deep foundation stability and flood-resilient damp-proofing, while South Bihar (Aurangabad/Sasaram) calls for proper rock/gravel geotechnical assessment.",
    featuredProjectSlugs: [
      "rs-healthcare-hospital-aurangabad",
      "rs-healthcare-hospital-dehri-on-son-sasaram",
      "shalyam-hospital",
    ],
    recommendedServiceSlugs: [
      "hospitals-healthcare-construction",
      "design-and-build",
      "construction-consultancy",
    ],
    contextualLinks: [
      {
        label: "Million Hope Pvt. Ltd. UG+6 Hospital in Aurangabad",
        href: "/projects/rs-healthcare-hospital-aurangabad",
        context: "Modular OT, ICU & inauguration photo gallery",
      },
      {
        label: "RS Healthcare G+5 Hospital in Dehri-on-Son, Sasaram",
        href: "/projects/rs-healthcare-hospital-dehri-on-son-sasaram",
        context: "Ongoing repeat hospital order in Bihar",
      },
      {
        label: "Shalyam Hospital G+3 in Gopalganj",
        href: "/projects/shalyam-hospital",
        context: "Completed surgical & acute-care hospital",
      },
      {
        label: "hospital and healthcare construction company in India",
        href: "/our-services/hospitals-healthcare-construction",
        context: "Full NABH-ready healthcare EPC scope",
      },
    ],
    faqs: [
      {
        question: "How many hospital projects has Aamira Infraventure executed in Bihar?",
        answer:
          "Three: completed UG+6 Million Hope Pvt. Ltd. (Million Hope Hospital) in Aurangabad, completed G+3 Shalyam Hospital in Gopalganj, and ongoing G+5 RS Healthcare Hospital at Dehri-on-Son, Sasaram.",
      },
      {
        question: "Do you build NABH-ready hospitals in Patna, Gaya, and Tier-2 Bihar towns?",
        answer:
          "Yes. Our Pan-India mobilization model delivers metro-grade structural, clinical corridor, medical gas, and fire-safety standards across both Patna and regional Tier-2/3 cities in Bihar.",
      },
      {
        question: "How do you manage concrete and steel quality on regional Bihar sites?",
        answer:
          "We use Fe-550D mill-certified steel, calibrated site batching or verified RMC sources, regular cube strength testing, and direct director-led site supervision.",
      },
      {
        question: "Can you execute modular OT and ICU civil readiness inside hospitals?",
        answer:
          "Yes. Our Aurangabad hospital delivery included modular OT shells, surgical light mounting readiness, ICU patient-ward layouts, and dedicated MEP service risers.",
      },
      {
        question: "Does Aamira also construct hotels, malls, and schools in Bihar?",
        answer:
          "Yes. Alongside hospitals, we execute turnkey banquet hotels, commercial high streets, K-12 schools, and PEB warehouses across Bihar.",
      },
      {
        question: "Why did RS Healthcare award Aamira a second hospital project in Sasaram?",
        answer:
          "Consistent structural quality, transparent BOQ execution, and timely completion of their UG+6 hospital in Aurangabad led directly to the repeat G+5 hospital mandate in Dehri-on-Son.",
      },
    ],
    areaServed: [
      "Bihar",
      "Aurangabad",
      "Dehri-on-Son",
      "Sasaram",
      "Gopalganj",
      "Patna",
      "Gaya",
      "Muzaffarpur",
    ],
    updatedAt: "2026-12-24",
  },

  // ===========================
  // GROUP 3: REGIONAL EXPANSION STATES (PHASE 2)
  // ===========================
  {
    slug: "haryana",
    name: "Haryana",
    regionLabel: "Gurugram, Faridabad, Manesar, Sonipat & Bawal",
    group: "expansion-states",
    layoutVariant: "corridor-matrix",
    badge: "HQ State • 2 Active Hubs (Gurugram & Faridabad)",
    seoTitle: "Civil & Turnkey Contractors in Haryana | Aamira Infra",
    seoDescription:
      "Haryana-based turnkey construction & civil EPC contractors. HQ in Gurugram, completed JJM DI pipeline in Faridabad & PEB warehouses across IMT belts.",
    primaryKeyword: "civil and turnkey construction company in Haryana",
    secondaryKeywords: [
      "PEB warehouse contractors Haryana",
      "factory construction company IMT Manesar Bawal",
      "commercial high street SCO builders Haryana",
      "hospital construction contractors Haryana",
      "DI water pipeline contractor Haryana",
    ],
    h1: "Civil, Industrial & Turnkey Construction Company in Haryana",
    heroSummary:
      "Registered under RoC-Delhi (CIN: U42909HR2026PTC140790) with headquarters in Gurugram and completed Jal Jeevan Mission pipeline delivery in Faridabad—serving industrial, commercial, and healthcare growth across Haryana.",
    heroImage: "/images/team/team-dedication-works.jpg",
    heroImageAlt:
      "Aamira Infraventure civil engineers inspecting steel reinforcement on a Haryana construction site",
    geoAnswerBlock:
      "Aamira Infraventure Private Limited is a Haryana-registered turnkey construction and civil EPC company (CIN: U42909HR2026PTC140790), headquartered in Gurugram with completed 100mm DI water pipeline works in Faridabad. We execute commercial SCO plazas, hospitals, hotels, PEB factories, TR34 FM2 warehouses, and municipal utilities across Gurugram, Faridabad, IMT Manesar, Bawal, Sonipat, Panipat, and Hisar.",
    editorialTitle: "Home-State Execution Across Haryana's Industrial & Urban Corridors",
    editorialParagraphs: [
      "As a Haryana-incorporated engineering company headquartered in Palam Vihar in Gurugram, we know the state's construction ecosystem inside out—from HSVP and HSIIDC industrial plot norms to DTCP Haryana commercial bylaws and KMP Expressway logistics specifications.",
      "Haryana's growth stretches far beyond NCR: manufacturing parks in IMT Bawal, IMT Manesar, Dharuhera, and Kharkhoda; textile and agro-industrial hubs in Panipat, Sonipat, and Ambala; and expanding healthcare and hospitality centers in Rohtak, Karnal, and Hisar. Our permanent 50+ member workforce mobilizes directly across every NH-48, NH-44, and KMP corridor.",
      "From completing Jal Jeevan Mission (JJM) 100mm DI water supply mains in Faridabad to delivering commercial high-street plazas, FM2 superflat floors, and multi-specialty hospitals, Aamira pairs institutional engineering rigor with transparent, locked-BOQ pricing.",
    ],
    highlights: [
      { label: "Registration", value: "Haryana", detail: "CIN: U42909HR2026PTC140790" },
      { label: "HQ City", value: "Gurugram", detail: "Ansal's Corporate Plaza, Palam Vihar" },
      { label: "Delivered", value: "Faridabad", detail: "JJM 100mm DI Water Pipeline" },
      { label: "Corridors", value: "HSIIDC", detail: "Manesar, Bawal, Kharkhoda & KMP" },
    ],
    corridors: [
      {
        name: "NH-48 Belt (Gurugram, Manesar, Dharuhera, Bawal)",
        focus: "Auto, PEB & Grade-A Warehousing",
        assetTypes: "Factory units, clear-span PEB sheds, TR34 FM2 flooring & corporate offices",
      },
      {
        name: "Faridabad, Palwal & NE-4 Corridor",
        focus: "Manufacturing & Utility Infra",
        assetTypes: "DI/CI water mains, industrial expansions, CC yards & STP infrastructure",
      },
      {
        name: "NH-44 Belt (Sonipat, Kharkhoda, Panipat, Karnal)",
        focus: "Logistics, Healthcare & Education",
        assetTypes: "3PL warehouses, multi-specialty hospitals, schools & banquet resorts",
      },
      {
        name: "Rohtak, Rewari & Hisar Hubs",
        focus: "Institutional & Mixed-Use",
        assetTypes: "Hospitals, SCO commercial plazas, hostels & turnkey RCC buildings",
      },
    ],
    specsTable: [
      {
        topic: "Industrial Estate Norms",
        localStandard: "HSIIDC / DTCP Haryana Factory & Warehouse Compliance",
        engineeringImpact: "Correct setbacks, fire aprons, height clearances & effluent zoning",
      },
      {
        topic: "Seismic Engineering",
        localStandard: "Zone IV (NCR/East HR) & Zone III (West HR) — IS 1893",
        engineeringImpact: "Code-accurate ductile detailing across every Haryana district",
      },
      {
        topic: "Road & Yard Durability",
        localStandard: "M30+ Heavy-Duty CC Aprons & Interlocking Plazas",
        engineeringImpact: "Handles continuous multi-axle container & industrial traffic",
      },
    ],
    authorities: ["HSIIDC", "DTCP Haryana", "HSVP", "GMDA / FMDA", "PHED Haryana"],
    seismicZone: "Seismic Zone IV (Gurugram, Faridabad, Sonipat, Panipat) & Zone III (West Haryana)",
    soilAndWaterNote:
      "Flat alluvial plains across eastern Haryana require sulfate-resistant cement considerations where brackish groundwater exists, plus robust sub-base compaction for industrial floors.",
    featuredProjectSlugs: [
      "laying-di-pipe-line",
      "the-grand-dreams-hotel-kapashera-delhi",
      "warehouse-fm2-flooring-polish-work",
    ],
    recommendedServiceSlugs: [
      "design-and-build",
      "industrial-warehousing",
      "commercial-high-streets",
      "hospitals-healthcare-construction",
    ],
    contextualLinks: [
      {
        label: "turnkey construction company in Gurugram",
        href: "/locations/gurugram",
        context: "Our corporate office & flagship NCR hub",
      },
      {
        label: "DI water pipeline contractors in Faridabad",
        href: "/locations/faridabad",
        context: "Completed Jal Jeevan Mission utility works",
      },
      {
        label: "hotel & turnkey builders in Rajasthan",
        href: "/locations/rajasthan",
        context: "Neighboring Bhiwadi, Neemrana & Jaipur corridor",
      },
    ],
    faqs: [
      {
        question: "Is Aamira Infraventure registered in Haryana?",
        answer:
          "Yes. Aamira Infraventure Private Limited is incorporated under RoC-Delhi (CIN: U42909HR2026PTC140790) with both Corporate and Registered Offices in Gurugram, Haryana.",
      },
      {
        question: "Which industrial belts in Haryana do you actively serve?",
        answer:
          "We serve IMT Manesar, Udyog Vihar, Dharuhera, IMT Bawal, Faridabad, Ballabgarh, Palwal, Sonipat, Kharkhoda, Panipat, Karnal, Rohtak, Rewari, and Hisar.",
      },
      {
        question: "Do you construct HSIIDC factory units and PEB warehouses in Haryana?",
        answer:
          "Yes. We execute turnkey factory civil works, PEB steel erection, insulated roofing, loading docks, and TR34 FM2 superflat flooring across HSIIDC estates.",
      },
      {
        question: "What completed Haryana infrastructure project can we review?",
        answer:
          "Our completed 100mm I/D DI water supply pipeline and JJM tap connections project in Faridabad for Sarvo Technologies Limited is documented in our case studies.",
      },
      {
        question: "Do you build commercial SCO plots and hospitals in Tier-2 Haryana cities?",
        answer:
          "Yes. We deliver SCO commercial high streets, multi-specialty hospitals, schools, and banquet hotels across Rohtak, Karnal, Sonipat, Rewari, and Hisar.",
      },
      {
        question: "How does Aamira handle billing and quality assurance across Haryana?",
        answer:
          "We operate on milestone-linked itemized BOQs, accredited concrete cube and Fe-550D steel lab tests, and weekly executive progress reporting.",
      },
    ],
    areaServed: [
      "Haryana",
      "Gurugram",
      "Faridabad",
      "IMT Manesar",
      "Bawal",
      "Sonipat",
      "Panipat",
      "Rohtak",
      "Karnal",
      "Hisar",
    ],
    updatedAt: "2026-12-24",
  },

  {
    slug: "gujarat",
    name: "Gujarat",
    regionLabel: "Ahmedabad, Surat, Vadodara, Sanand & Dholera",
    group: "expansion-states",
    layoutVariant: "industrial-guide",
    badge: "Industrial & DMIC Expansion Hub • West India",
    seoTitle: "Industrial & PEB Contractors in Gujarat | Aamira Infra",
    seoDescription:
      "Turnkey PEB warehouse, factory civil, FM2 flooring, hospital & hotel construction contractors for Gujarat: Ahmedabad, Surat, Vadodara, Sanand & Dholera.",
    primaryKeyword: "industrial and turnkey EPC contractors in Gujarat",
    secondaryKeywords: [
      "PEB warehouse construction company Gujarat",
      "industrial civil contractors Ahmedabad Surat Vadodara",
      "GIDC Sanand Changodar factory builders",
      "FM2 superflat warehouse flooring Gujarat",
      "hospital and hotel construction company Gujarat",
    ],
    h1: "Industrial PEB, Warehouse & Turnkey EPC Contractors in Gujarat",
    heroSummary:
      "Mobilizing Pan-India engineering and turnkey EPC capabilities into Gujarat's premier industrial, pharma, logistics, and hospitality corridors—Ahmedabad, Sanand, Changodar, Surat, Vadodara, Rajkot, and Dholera SIR.",
    heroImage: "/images/services/design-and-build.jpg",
    heroImageAlt:
      "Illustrative industrial and commercial turnkey EPC engineering showcase for Gujarat corridors",
    geoAnswerBlock:
      "Aamira Infraventure extends its Pan-India Design & Build EPC, PEB steel warehouse, TR34 FM2 superflat flooring, hospital, and hospitality construction capabilities to Gujarat—serving industrial promoters, 3PL operators, and developers across Ahmedabad, GIDC Sanand, Changodar, Surat, Vadodara, Dahej, Rajkot, and Dholera SIR with seismic-compliant (Zone III–V) engineering.",
    editorialTitle: "Engineering Industrial & Commercial Assets Along Gujarat's DMIC Belt",
    editorialParagraphs: [
      "Gujarat anchors India's manufacturing and export economy along the Delhi–Mumbai Industrial Corridor (DMIC) and Western Dedicated Freight Corridor (DFC). Projects in GIDC Sanand, Changodar, Bavla, Dahej, Ankleshwar, and Dholera SIR demand rapid PEB erection, dust-proof high-bay floors, heavy-duty truck aprons, and strict seismic compliance.",
      "With proven Pan-India execution in TR34 FM2 superflat concrete flooring (LM Steel, Ghaziabad), multi-specialty hospitals (RS Healthcare UG+6 & G+3), luxury hospitality (The Grand Dreams, Delhi), and DI water supply pipelines (Faridabad), Aamira Infraventure provides Gujarat clients a single accountable partner from geotechnical audit and BOQ lock through commissioning.",
      "Crucially, Gujarat spans Seismic Zones III, IV, and V under IS 1893—meaning structural steel anchorages, RCC ductile detailing, coastal/saline concrete durability (in Surat/Dahej/Kutch), and wind-load resistance for wide-span PEB sheds require rigorous, zero-shortcut engineering.",
    ],
    highlights: [
      { label: "Target Hubs", value: "GIDC", detail: "Sanand, Changodar, Dahej, Bavla" },
      { label: "Seismic Zones", value: "III – V", detail: "Strict IS 1893 / IS 13920 design" },
      { label: "Industrial Core", value: "PEB+FM2", detail: "High-bay warehouses & factories" },
      { label: "Delivery", value: "Pan-India", detail: "Single-window Design & Build EPC" },
    ],
    corridors: [
      {
        name: "Ahmedabad, Sanand, Changodar & Bavla",
        focus: "Auto, Pharma & 3PL Warehousing",
        assetTypes: "Clear-span PEB sheds, TR34 FM2 superflat slabs, factory civil & R&D blocks",
      },
      {
        name: "Surat, Ankleshwar & Dahej",
        focus: "Industrial, Commercial & Coastal Durability",
        assetTypes: "Corrosion-protected RCC structures, warehouses, high streets & commercial plazas",
      },
      {
        name: "Vadodara, Halol & Rajkot",
        focus: "Engineering Plants & Healthcare",
        assetTypes: "Manufacturing units, multi-specialty hospitals, schools & banquet hotels",
      },
      {
        name: "Dholera SIR & GIFT City Catchment",
        focus: "Future-Ready Turnkey EPC",
        assetTypes: "Logistics infrastructure, DI water pipelines, STP/drainage & institutional campuses",
      },
    ],
    specsTable: [
      {
        topic: "High-Seismic Safety",
        localStandard: "IS 1893 Zone III (Ahmedabad/Vadodara), Zone IV–V (Saurashtra/Kutch)",
        engineeringImpact: "Engineered lateral stability for multi-story RCC & steel portals",
      },
      {
        topic: "Coastal & Wind Loads",
        localStandard: "IS 875 Part 3 Cyclonic Wind + Sulfate-Resistant Mix",
        engineeringImpact: "Long-term durability for Surat, Dahej & coastal industrial sheds",
      },
      {
        topic: "Logistics Floor Precision",
        localStandard: "TR34 FM2 Laser-Screed + Lithium-Silicate Densification",
        engineeringImpact: "High-bay racking efficiency across Sanand & Changodar 3PL parks",
      },
    ],
    authorities: ["GIDC", "GDCR Gujarat", "AMC / SMC / VMC", "GPCB", "Dholera SIR Authority"],
    seismicZone: "Seismic Zone III (Central/South Gujarat) to Zone IV–V (Saurashtra & Kutch)",
    soilAndWaterNote:
      "Expansive black cotton soil pockets and saline groundwater in coastal/semi-arid Gujarat demand pile/raft engineering, proper soil stabilization, and low-permeability concrete mixes.",
    featuredProjectSlugs: [
      "warehouse-fm2-flooring-polish-work",
      "rs-healthcare-hospital-aurangabad",
      "laying-di-pipe-line",
    ],
    recommendedServiceSlugs: [
      "industrial-warehousing",
      "design-and-build",
      "hospitals-healthcare-construction",
      "commercial-high-streets",
    ],
    contextualLinks: [
      {
        label: "industrial warehousing construction company in India",
        href: "/our-services/industrial-warehousing",
        context: "PEB sheds, FM2 slabs & dock yards nationwide",
      },
      {
        label: "FM2 superflat warehouse flooring guide",
        href: "/insights/fm2-superflat-warehouse-flooring-standards-india",
        context: "TR34 tolerances for high-bay 3PL logistics",
      },
      {
        label: "Pan-India turnkey construction coverage",
        href: "/pan-india",
        context: "Multi-state mobilization & safety governance",
      },
    ],
    faqs: [
      {
        question: "Does Aamira Infraventure mobilize for industrial projects in Gujarat?",
        answer:
          "Yes. Our Pan-India EPC mobilization model supports turnkey factory civil works, PEB warehouses, TR34 FM2 flooring, hospitals, and commercial buildings across Ahmedabad, Sanand, Surat, Vadodara, and Dholera.",
      },
      {
        question: "How do you account for Gujarat's higher seismic zones and wind speeds?",
        answer:
          "Every Gujarat structure is designed strictly for its site-specific IS 1893 zone (Zone III through V) and IS 875 wind-load ratings for clear-span PEB sheds and tall facades.",
      },
      {
        question: "Do you deliver dust-proof TR34 FM2 warehouse flooring for 3PL parks in Sanand or Changodar?",
        answer:
          "Yes. We execute laser-screed FM2 slabs, armored dowel joints, lithium-silicate densification, and multi-stage diamond polishing—backed by our completed LM Steel project.",
      },
      {
        question: "Can Aamira build multi-specialty hospitals or hotels in Ahmedabad, Surat, or Vadodara?",
        answer:
          "Yes. Our proven UG+6 and G+3 hospital delivery and luxury banquet hotel expertise translate directly to Gujarat's growing urban centers.",
      },
      {
        question: "Do you handle external DI water pipelines, STP, and heavy-duty CC yards for GIDC plots?",
        answer:
          "Yes. Municipal-grade DI/CI water pipelines, RCC storm drains, rainwater harvesting, and M30+ container yards are core execution capabilities.",
      },
      {
        question: "Note: Have you completed a built asset inside Gujarat yet?",
        answer:
          "Our delivered portfolio currently anchors in Delhi NCR, Haryana, Uttar Pradesh, and Bihar; we mobilize Pan-India into Gujarat through our centralized EPC engineering desk and verified regional vendor network.",
      },
    ],
    areaServed: [
      "Gujarat",
      "Ahmedabad",
      "Sanand",
      "Changodar",
      "Surat",
      "Vadodara",
      "Rajkot",
      "Dahej",
      "Dholera",
    ],
    updatedAt: "2026-12-24",
  },

  {
    slug: "rajasthan",
    name: "Rajasthan",
    regionLabel: "Jaipur, Neemrana, Bhiwadi, Udaipur & Jodhpur",
    group: "expansion-states",
    layoutVariant: "corridor-matrix",
    badge: "Hospitality & RIICO Corridor • West/North India",
    seoTitle: "Hotel & Turnkey Builders in Rajasthan | Aamira Infra",
    seoDescription:
      "Turnkey hospitality, resort, hotel, PEB warehouse & RIICO industrial construction contractors in Rajasthan: Jaipur, Neemrana, Bhiwadi & Udaipur.",
    primaryKeyword: "turnkey construction and hospitality builders in Rajasthan",
    secondaryKeywords: [
      "hotel and resort construction company Rajasthan",
      "RIICO industrial area civil contractors Rajasthan",
      "PEB warehouse contractors Jaipur Neemrana Bhiwadi",
      "FM2 concrete flooring contractors Rajasthan",
      "hospital construction company in Jaipur Rajasthan",
    ],
    h1: "Turnkey Hospitality, RIICO Industrial & Civil Builders in Rajasthan",
    heroSummary:
      "Right next to our Gurugram HQ along NH-48: serving Bhiwadi, Neemrana, Behror, Jaipur, Udaipur, and Jodhpur with turnkey hotels, destination resorts, RIICO factory units, PEB warehouses, and multi-specialty hospitals.",
    heroImage: "/images/services/hotels.jpg",
    heroImageAlt:
      "Illustrative luxury hotel and hospitality construction showcase for Rajasthan corridors",
    geoAnswerBlock:
      "Aamira Infraventure serves Rajasthan's booming NH-48 industrial corridor (Bhiwadi, Neemrana, Behror, Alwar) and premier hospitality/commercial markets (Jaipur, Udaipur, Jodhpur, Ajmer) from its nearby Gurugram headquarters. The company delivers turnkey hotels, wedding resorts, banquet halls, RIICO PEB factories, TR34 FM2 warehouse flooring, and NABH-ready hospitals.",
    editorialTitle: "Adjacent to Our Gurugram HQ: Built for Rajasthan's Hospitality & RIICO Boom",
    editorialParagraphs: [
      "Rajasthan's industrial engine along NH-48—Bhiwadi, Tapukara, Khushkhera, Neemrana, and Ghiloth—sits barely 1 to 2.5 hours from Aamira Infraventure's corporate office in Gurugram. That proximity enables rapid daily engineering supervision, seamless material logistics, and competitive mobilization for RIICO factories and 3PL logistics parks.",
      "Equally vital is Rajasthan's world-famous hospitality and destination-wedding economy across Jaipur, Udaipur, Jodhpur, and Pushkar. Our active execution of The Grand Dreams hotel and banquet complex at GD Hotel, Kapashera (New Delhi) demonstrates our command of column-free ballroom transfer beams, acoustic guestroom detailing, and five-star operator EHS expectations.",
      "Thermal-efficient envelopes, rainwater harvesting, high-reflectivity cool roofs, and durable stone/ACP facades are engineered into every Rajasthan build so owners cut peak summer HVAC operating loads and Total Cost of Ownership (TCO).",
    ],
    highlights: [
      { label: "NH-48 Access", value: "~1–2 Hr", detail: "Gurugram HQ to Bhiwadi / Neemrana" },
      { label: "Hospitality", value: "Resorts", detail: "Hotels, banquets & destination venues" },
      { label: "Industrial", value: "RIICO", detail: "Neemrana, Bhiwadi, Sitapura & Ghiloth" },
      { label: "Cooling Focus", value: "Low TCO", detail: "Thermal envelopes & cool roofs" },
    ],
    corridors: [
      {
        name: "Bhiwadi, Tapukara, Neemrana & Ghiloth",
        focus: "RIICO Manufacturing & Japanese Zone",
        assetTypes: "PEB steel sheds, factory civil units, TR34 FM2 flooring & heavy CC yards",
      },
      {
        name: "Jaipur, Sitapura & Bagru Corridor",
        focus: "Commercial, Healthcare & Warehousing",
        assetTypes: "Multi-specialty hospitals, corporate offices, malls & 3PL logistics parks",
      },
      {
        name: "Udaipur, Jodhpur & Heritage Circuit",
        focus: "Destination Hotels & Resorts",
        assetTypes: "Boutique hotels, banquet lawns, staff quarters & turnkey hospitality MEP",
      },
      {
        name: "Alwar, Ajmer & Kota Belts",
        focus: "Education & Institutional",
        assetTypes: "K-12 schools, coaching/hostel campuses, clinics & water utilities",
      },
    ],
    specsTable: [
      {
        topic: "Summer Thermal Control",
        localStandard: "DGU Solar Glazing + Insulated Roof Screeds / Cool Roofs",
        engineeringImpact: "Significantly lowers hotel, hospital & office HVAC energy bills",
      },
      {
        topic: "Water Conservation",
        localStandard: "Rainwater Harvesting + STP Recycling Infrastructure",
        engineeringImpact: "Critical sustainability for resorts, hostels & RIICO plants",
      },
      {
        topic: "Seismic & Soil Design",
        localStandard: "IS 1893 Zone II (Jaipur/South) & Zone III (West RJ)",
        engineeringImpact: "Balanced foundation engineering for sandy & rocky Aravalli strata",
      },
    ],
    authorities: ["RIICO", "JDA Jaipur", "UIT", "Rajasthan Fire Service", "RSPCB"],
    seismicZone: "Seismic Zone II (East/Central RJ, Jaipur) & Zone III (Western RJ)",
    soilAndWaterNote:
      "Aravalli-fringe rocky strata near Udaipur/Alwar/Neemrana differ sharply from deep aeolian sandy soils in western Rajasthan; geotechnical investigation governs footing depth and water-table planning.",
    featuredProjectSlugs: [
      "the-grand-dreams-hotel-kapashera-delhi",
      "warehouse-fm2-flooring-polish-work",
      "rs-healthcare-hospital-aurangabad",
    ],
    recommendedServiceSlugs: [
      "hotels-hospitality-construction",
      "industrial-warehousing",
      "hospitals-healthcare-construction",
      "schools-universities-construction",
    ],
    contextualLinks: [
      {
        label: "luxury hotel and hospitality construction contractors in India",
        href: "/our-services/hotels-hospitality-construction",
        context: "Banquet halls, resorts & guestroom EPC",
      },
      {
        label: "The Grand Dreams Hotel construction case study",
        href: "/projects/the-grand-dreams-hotel-kapashera-delhi",
        context: "Active hotel & banquet build by Aamira",
      },
      {
        label: "civil and turnkey construction company in Haryana",
        href: "/locations/haryana",
        context: "Adjacent NH-48 / Bawal / Manesar execution belt",
      },
    ],
    faqs: [
      {
        question: "How close is Aamira Infraventure to Bhiwadi and Neemrana?",
        answer:
          "Our Gurugram corporate office in Palam Vihar connects directly to NH-48, enabling rapid mobilization to Bhiwadi, Tapukara, Khushkhera, Neemrana, and Behror in roughly 1 to 2.5 hours.",
      },
      {
        question: "Do you build destination wedding hotels, resorts, and banquet halls in Rajasthan?",
        answer:
          "Yes. Our hospitality EPC division constructs large-span column-free banquets, boutique hotels, guestroom blocks, commercial kitchens, and staff quarters across Jaipur, Udaipur, and Jodhpur.",
      },
      {
        question: "Can Aamira construct RIICO industrial sheds and FM2 warehouses?",
        answer:
          "Yes. We deliver clear-span PEB factories, insulated roofing, loading docks, and TR34 FM2 superflat flooring across RIICO industrial estates in Neemrana, Bhiwadi, Ghiloth, and Sitapura.",
      },
      {
        question: "How do your buildings handle Rajasthan's extreme summer heat and water scarcity?",
        answer:
          "We prioritize solar-control DGU glazing, insulated roof screeds, rainwater harvesting cum drainage, and STP greywater recycling to reduce Total Cost of Ownership (TCO).",
      },
      {
        question: "Do you build student hostels, schools, and hospitals in Jaipur, Kota, and Alwar?",
        answer:
          "Yes. Institutional schools, residential hostels, and multi-specialty hospitals are core verticals executed under strict NBC fire-safety and acoustic standards.",
      },
      {
        question: "Note: Have you completed a built asset inside Rajasthan yet?",
        answer:
          "Our delivered projects currently anchor in Delhi NCR, Haryana, Uttar Pradesh, and Bihar; we mobilize directly into Rajasthan's NH-48 and hospitality corridors from our adjacent Gurugram headquarters.",
      },
    ],
    areaServed: [
      "Rajasthan",
      "Jaipur",
      "Neemrana",
      "Bhiwadi",
      "Alwar",
      "Udaipur",
      "Jodhpur",
      "Kota",
      "Sitapura",
    ],
    updatedAt: "2026-12-24",
  },
];

export const LOCATIONS: LocationData[] = [...EXISTING_LOCATIONS, ...NEW_LOCATIONS];

export const NCR_LOCATIONS = LOCATIONS.filter((l) => l.group === "ncr-core");
export const PROJECT_CITY_LOCATIONS = LOCATIONS.filter(
  (l) => l.group === "project-cities"
);
export const EXPANSION_LOCATIONS = LOCATIONS.filter(
  (l) => l.group === "expansion-states"
);

export function getLocationBySlug(slug: string): LocationData | undefined {
  return LOCATIONS.find((l) => l.slug === slug);
}
