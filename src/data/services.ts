export interface ServiceFaq {
  question: string;
  answer: string;
}

export interface ServiceItem {
  slug: string;
  index: string;
  title: string;
  shortTitle: string;
  category: "Core Execution" | "Commercial & Retail" | "Social & Institutional";
  seoTitle: string; // Strictly < 60 chars
  seoDescription: string; // Strictly < 160 chars
  primaryKeyword: string;
  secondaryKeywords: string[];
  image: string;
  heroSummary: string;
  geoAnswerBlock: string;
  longOverview: string[];
  deliverables: { label: string; detail: string }[];
  specsTable: { parameter: string; standard: string; benefit: string }[];
  processSteps: { step: string; title: string; detail: string }[];
  approvals: string;
  typicalTimeline: string;
  relatedProjectSlugs: string[];
  relatedInsightSlugs: string[];
  updatedAt: string;
  faqs: ServiceFaq[];
}

export const SERVICES: ServiceItem[] = [
  {
    slug: "design-and-build",
    index: "01",
    title: "Design & Build",
    shortTitle: "Design & Build",
    category: "Core Execution",
    seoTitle: "Design & Build Firm in Gurgaon & Delhi NCR | Aamira",
    seoDescription:
      "Turnkey design and build construction firm in Gurgaon & Delhi NCR. Single-window engineering, structural execution & timely handover by Aamira Infraventure.",
    primaryKeyword: "design and build construction firm in Gurugram",
    secondaryKeywords: [
      "turnkey construction company in Gurgaon and Delhi NCR",
      "single window construction contractor Delhi NCR",
    ],
    image: "/images/services/design-and-build.jpg",
    heroSummary:
      "Integrated single-point architectural coordination, structural engineering, and turnkey construction delivery across Gurgaon and Delhi NCR.",
    geoAnswerBlock:
      "Aamira Infraventure provides end-to-end Design & Build services in Gurugram and Delhi NCR, unifying concept planning, structural RCC/PEB engineering, MEP coordination, procurement, and turnkey civil execution under one accountable contract to eliminate cost overruns and schedule delays.",
    longOverview: [
      "Fragmented contracting creates friction between architects, structural consultants, and civil contractors—resulting in variation claims and handover delays across Delhi NCR developments. Our integrated Design & Build model places planning, engineering value-analysis, statutory coordination, and site execution under a single leadership team.",
      "Operating from Mehrauli Road in Gurugram, we serve institutional, commercial, hospitality, healthcare, and industrial clients seeking predictable budgets, IS-code seismic Zone-IV structural rigor, and transparent milestone governance from excavation to occupancy.",
    ],
    deliverables: [
      { label: "Concept & Structural Engineering", detail: "Feasibility, soil testing coordination, seismic Zone-IV RCC/steel design, and clash-free MEP integration." },
      { label: "Procurement & Cost Lock", detail: "BOQ optimization, direct mill steel/cement sourcing, and transparent milestone-linked billing." },
      { label: "Turnkey Site Execution", detail: "Full civil superstructure, facade glazing, waterproofing, utilities, and interior fit-out." },
      { label: "QA/QC & Commissioning", detail: "Cube testing, rebar inspection, fire/life-safety readiness, and as-built handover dossiers." },
    ],
    specsTable: [
      { parameter: "Delivery Model", standard: "Single-Window EPC / Lump-Sum Turnkey", benefit: "One accountable partner from blueprint to keys" },
      { parameter: "Structural Standard", standard: "IS 456 / IS 1893 Seismic Zone-IV", benefit: "Engineered safety for Delhi NCR soil & seismic conditions" },
      { parameter: "Quality Protocol", standard: "3-Tier Stage Gate & Material Lab Testing", benefit: "Zero structural rework & verified concrete/steel grades" },
      { parameter: "Schedule Control", standard: "Critical-Path Weekly S-Curve Tracking", benefit: "Predictable commercial opening and ROI timelines" },
    ],
    processSteps: [
      { step: "01", title: "Site & Feasibility Audit", detail: "Topographic, geotechnical, and DTCP/MCD/HSVP FAR compliance review." },
      { step: "02", title: "Integrated Value Design", detail: "Architectural + structural + MEP coordination to eliminate clashes early." },
      { step: "03", title: "Locked BOQ & Mobilization", detail: "Transparent material specifications, bar charts, and site safety setup." },
      { step: "04", title: "Superstructure & MEP Execution", detail: "Disciplined civil construction, facade works, and utility testing." },
      { step: "05", title: "Commissioning & Handover", detail: "Snag-free quality sign-off, as-built drawings, and defect-liability support." },
    ],
    relatedProjectSlugs: ["prefabricated-building-nuppl", "construction-of-staff-accommodation-building"],
    relatedInsightSlugs: ["turnkey-construction-guide-gurgaon-delhi-ncr"],
    updatedAt: "2026-12-15",
    approvals: "DTCP / HSVP / MCD building plan alignment, IS 1893 Seismic Zone-IV structural stability certification, Fire NOC (NBC Part 4) technical readiness, and NGT/GRAP dust-mitigation compliance.",
    typicalTimeline: "Depends on built-up area and basement levels; typically 10–18 months for commercial/institutional buildings once working drawings and statutory clearances are in place.",
    faqs: [
      {
        question: "What is included in Aamira Infraventure's Design & Build service in Gurgaon?",
        answer:
          "Our Design & Build package in Gurugram and Delhi NCR covers architectural coordination, structural engineering, MEP planning, material procurement, civil superstructure, facade finishing, and final commissioning under one contract.",
      },
      {
        question: "Why choose a Design & Build firm over hiring separate architects and contractors?",
        answer:
          "Design & Build eliminates finger-pointing between designers and builders, accelerates project timelines by overlapping design finalization with site mobilization, and locks budget predictability before construction begins.",
      },
      {
        question: "Which building types do you execute on a turnkey basis in Delhi NCR?",
        answer:
          "We execute commercial high streets, multi-specialty hospitals, boutique and business hotels, institutional schools/universities, retail malls, and industrial warehousing facilities across Gurugram, Delhi, Noida, and North India.",
      },
      {
        question: "How does Aamira ensure structural safety for Delhi NCR seismic Zone-IV?",
        answer:
          "Every superstructure adheres strictly to IS 456 and IS 1893 Zone-IV ductile detailing standards, backed by third-party concrete cube testing, Fe-550D steel mill certifications, and stage-wise rebar inspections.",
      },
      {
        question: "Can landowners partner with Aamira Infraventure for turnkey commercial development?",
        answer:
          "Yes. Landowners and institutional investors in Gurugram and Delhi NCR can engage us either on a fixed-scope Design & Build contract or through structured Development & Investment Partnerships.",
      },
      {
        question: "How are project progress and costs tracked during execution?",
        answer:
          "Clients receive structured weekly site progress reports, photographic milestone logs, material test certificates, and transparent BOQ-linked billing schedules.",
      },
      {
        question: "How do I request a turnkey construction estimate for my Gurgaon or Delhi plot?",
        answer:
          "Share your plot location, approximate built-up area, and asset type via our Request a Quote form or call +91 75038-15376 to schedule a technical consultation with our Gurugram engineering team.",
      },
    ],
  },
  {
    slug: "construction-consultancy",
    index: "02",
    title: "Construction Consultancy",
    shortTitle: "Consultancy & PMC",
    category: "Core Execution",
    seoTitle: "Construction Consultancy in Delhi NCR | Aamira Infra",
    seoDescription:
      "Construction project management consultancy in Delhi NCR & Gurgaon. Cost control, BOQ audits, vendor management & site QA/QC by experienced civil engineers.",
    primaryKeyword: "construction project management consultancy in Delhi NCR",
    secondaryKeywords: [
      "civil engineering consultant Gurgaon",
      "PMC construction advisory Delhi NCR",
    ],
    image: "/images/services/construction-consultancy.jpg",
    heroSummary:
      "Independent technical advisory, cost engineering, tender management, and on-site PMC governance for complex builds.",
    geoAnswerBlock:
      "Aamira Infraventure's Construction Consultancy & PMC team in Delhi NCR protects project budgets and timelines through rigorous BOQ auditing, contractor pre-qualification, structural value engineering, and daily site quality control.",
    longOverview: [
      "Large commercial, healthcare, and hospitality developments often lose 12–18% of capital through unoptimized structural quantities, ambiguous tender packages, and weak site supervision. Our Construction Consultancy practice acts as the owner's technical safeguard at every project gate.",
      "Led by Mr. Manish Rai's 14+ years of on-ground civil execution expertise, our consultancy bridges boardroom investment goals with practical site engineering across Gurugram, New Delhi, and pan-India sites.",
    ],
    deliverables: [
      { label: "Cost & BOQ Engineering", detail: "Detailed estimation, rate analysis, and contractor bill certification." },
      { label: "Tender & Vendor Packaging", detail: "Scope demarcation, bid evaluation, and contract SLA structuring." },
      { label: "On-Site PMC & QA/QC", detail: "Daily site supervision, RFI resolution, and non-destructive testing oversight." },
      { label: "Risk & Schedule Audits", detail: "Baseline vs. actual progress tracking and bottleneck recovery plans." },
    ],
    specsTable: [
      { parameter: "Cost Governance", standard: "Zero-Error BOQ & RA Bill Verification", benefit: "Prevents over-billing and scope creep" },
      { parameter: "Value Engineering", standard: "Steel, Concrete & MEP Optimization", benefit: "Reduces lifecycle and structural capex without safety loss" },
      { parameter: "Site Reporting", standard: "Daily Logs + Weekly Executive Dashboard", benefit: "Real-time visibility for investors and promoters" },
      { parameter: "Compliance Readiness", standard: "EHS Safety & Statutory Audit Support", benefit: "Smooth RERA, fire, and occupancy clearances" },
    ],
    processSteps: [
      { step: "01", title: "Project Diagnostic & Audit", detail: "Review existing drawings, soil reports, budget baselines, and timelines." },
      { step: "02", title: "Value Engineering", detail: "Optimize structural grids, MEP routing, and material specifications." },
      { step: "03", title: "Tendering & Award", detail: "Draft airtight technical BOQs and evaluate qualified contractors." },
      { step: "04", title: "Execution Monitoring", detail: "Deploy QA/QC checklists, progress S-curves, and RA bill audits." },
      { step: "05", title: "Closeout & Asset Handover", detail: "Snag list closure, warranty tracking, and final financial reconciliation." },
    ],
    relatedProjectSlugs: ["hayaat-hotel-structure-concept-design", "milion-hope-hospital"],
    relatedInsightSlugs: ["turnkey-construction-guide-gurgaon-delhi-ncr"],
    updatedAt: "2026-12-15",
    approvals: "Technical drawing coordination for DTCP/HSVP/MCD submissions, RERA schedule audit documentation, third-party NDT/lab material certification review, and Fire/Occupancy readiness checklists.",
    typicalTimeline: "Diagnostic BOQ & value-engineering audits typically take 2–4 weeks; full on-site PMC governance runs continuously through commissioning and final handover.",
    faqs: [
      {
        question: "What does a Construction Consultancy / PMC partner do for Delhi NCR projects?",
        answer:
          "A Construction Consultant or PMC manages cost estimation, contractor tendering, value engineering, schedule monitoring, material quality audits, and bill certification on behalf of the developer or landowner.",
      },
      {
        question: "At what stage should we appoint Aamira Infraventure as construction consultant?",
        answer:
          "Appointing us during concept or schematic design yields the highest savings—allowing value engineering on foundations, steel reinforcement, and MEP risers before tenders are floated.",
      },
      {
        question: "Can you take over supervision of an ongoing or stalled construction site in Gurgaon?",
        answer:
          "Yes. We perform structural and financial diagnostic audits on mid-stage projects across Delhi NCR, quantify balance works, rectify quality gaps, and establish a recovery execution schedule.",
      },
      {
        question: "Do you handle contractor billing verification and material testing?",
        answer:
          "Yes. Every Running Account (RA) bill is verified against physical site measurements, reconciliation of steel/cement, and accredited lab test results.",
      },
      {
        question: "How is consultancy helpful for hospital and hotel developments?",
        answer:
          "Hospitals and hotels carry complex MEP, HVAC, medical-gas, and acoustic dependencies. Early consultancy avoids costly slab core-cutting and rework during fit-out.",
      },
      {
        question: "Do you advise on construction cost per sq. ft. in Gurgaon and Delhi?",
        answer:
          "Yes, we prepare custom item-rate budgets benchmarked to current Delhi NCR steel, RMC concrete, labor, and facade market rates based on your exact building grade.",
      },
      {
        question: "Can consultancy transition into full turnkey execution with Aamira?",
        answer:
          "Yes, clients frequently begin with feasibility and structural consultancy before engaging our execution wing for Design & Build delivery.",
      },
    ],
  },
  {
    slug: "renovation-and-expansion",
    index: "03",
    title: "Renovation & Expansion",
    shortTitle: "Renovation & Expansion",
    category: "Core Execution",
    seoTitle: "Building Renovation & Expansion Gurgaon | Aamira Infra",
    seoDescription:
      "Commercial building renovation and structural expansion in Gurgaon & Delhi NCR. Retrofitting, facade upgrades, vertical extensions & live-facility execution.",
    primaryKeyword: "commercial building renovation and structural expansion Gurgaon",
    secondaryKeywords: [
      "structural retrofitting contractor Delhi NCR",
      "building refurbishment and extension Gurgaon",
    ],
    image: "/images/services/renovation-and-expansion.jpg",
    heroSummary:
      "Structural strengthening, vertical/horizontal extensions, facade modernization, and live-building refurbishment.",
    geoAnswerBlock:
      "Aamira Infraventure executes structural renovation, seismic retrofitting, facade upgrades, and horizontal/vertical building expansions across Gurgaon and Delhi NCR—unlocking additional usable FSI and modernizing aging commercial, hospital, and hospitality assets with minimal operational downtime.",
    longOverview: [
      "Across Prime Gurugram (MG Road, Cyber City, Udyog Vihar) and South/Central Delhi, high-value land parcels often hold older commercial buildings or institutional wings that underperform modern tenant and safety expectations. Demolition is costly and slow; precision renovation and structural expansion unlock rapid asset appreciation.",
      "Our engineering team begins with non-destructive structural audits (NDT), Rebound Hammer, and UPV testing before executing carbon-fiber or steel jacketing, composite structural additions, energy-efficient curtain walls, and complete MEP/HVAC overhauls.",
    ],
    deliverables: [
      { label: "Structural Audit & Retrofitting", detail: "NDT assessment, column jacketing, rebar anchoring, and load-path reinforcement." },
      { label: "Horizontal & Vertical Expansion", detail: "Additional floor plates, steel mezzanine decks, and annex blocks." },
      { label: "Facade & Envelope Upgrade", detail: "ACP, DGU glass curtain walls, thermal insulation, and waterproof membranes." },
      { label: "Live-Facility Execution", detail: "Phased night/zone working with dust barriers and zero disruption to active tenants." },
    ],
    specsTable: [
      { parameter: "Pre-Work Assessment", standard: "NDT (UPV, Rebound Hammer, Core Test)", benefit: "Verifies exact residual strength before adding loads" },
      { parameter: "Expansion Method", standard: "Composite Steel / Lightweight RCC", benefit: "Minimizes dead load on existing foundations" },
      { parameter: "Operational Continuity", standard: "Phased Containment & Acoustic Zoning", benefit: "Keeps hospitals, offices, and retail wings open" },
      { parameter: "Compliance", standard: "Updated Fire NOC & Structural Stability Cert", benefit: "Full regulatory compliance post-expansion" },
    ],
    processSteps: [
      { step: "01", title: "NDT Structural Assessment", detail: "Evaluate existing columns, slabs, footings, and MEP capacities." },
      { step: "02", title: "Retrofit & Extension Design", detail: "Engineer strengthening details and new structural connections." },
      { step: "03", title: "Phased Containment Plan", detail: "Isolate active zones with safety hoarding, dust & noise controls." },
      { step: "04", title: "Precision Execution & MEP", detail: "Execute strengthening, extensions, facade glazing, and HVAC/fire upgrades." },
      { step: "05", title: "Stability Certification & Handover", detail: "Deliver tested, modernized spaces ready for higher rental yields." },
    ],
    relatedProjectSlugs: ["warehouse-fm2-flooring-polish-work", "construction-of-staff-accommodation-building"],
    relatedInsightSlugs: ["fm2-superflat-warehouse-flooring-standards-manesar"],
    updatedAt: "2026-12-15",
    approvals: "Non-Destructive Testing (UPV, Rebound Hammer, Core) structural stability sign-off, revised FAR/extension plan coordination with local municipal authorities, and updated Fire & Life Safety NOC.",
    typicalTimeline: "Phased facade, MEP, or interior retrofits typically run 8–24 weeks depending on structural strengthening scope and live-facility containment.",
    faqs: [
      {
        question: "Can Aamira expand an existing commercial building or add floors in Gurgaon?",
        answer:
          "Yes, subject to permissible FAR and NDT structural verification, we design and execute vertical floor additions, steel mezzanines, and structural retrofitting in Gurugram and Delhi NCR.",
      },
      {
        question: "How do you renovate operational hospitals, hotels, or offices without shutting them down?",
        answer:
          "We execute phased zone-by-zone isolation using acoustic dust partitions, off-peak noisy-work scheduling, and temporary utility bypasses so active floors continue operating smoothly.",
      },
      {
        question: "What structural tests are conducted before building expansion?",
        answer:
          "We coordinate Ultrasonic Pulse Velocity (UPV), Rebound Hammer, concrete core extraction, and reinforcement scanning to certify foundation and column load capacity.",
      },
      {
        question: "Do you upgrade building facades and energy efficiency during refurbishment?",
        answer:
          "Yes. We replace outdated facades with double-glazed thermal curtain walls, architectural louvers, waterproofing systems, and modern MEP/fire-fighting risers.",
      },
      {
        question: "Does renovation include warehouse floor rehabilitation?",
        answer:
          "Yes—we execute industrial floor grinding, joint repairs, densification, and FM2 superflat concrete upgrades for logistics parks in Manesar and NCR.",
      },
      {
        question: "How long does a typical commercial refurbishment take?",
        answer:
          "Depending on structural retrofitting scope and floor area, facade and interior overhauls typically span 8 to 24 weeks under tightly phased milestone schedules.",
      },
      {
        question: "Is renovation more cost-effective than rebuilding from scratch?",
        answer:
          "When the primary RCC frame is sound, structural retrofitting and facade modernization typically save 30–45% in capital cost and cut delivery time in half compared to demolition.",
      },
    ],
  },
  {
    slug: "hospitals-healthcare-construction",
    index: "04",
    title: "Hospitals & Healthcare Infrastructure",
    shortTitle: "Hospitals",
    category: "Social & Institutional",
    seoTitle: "Hospital Construction Company Delhi NCR | Aamira Infra",
    seoDescription:
      "Turnkey hospital & healthcare construction company in Delhi NCR & India. NABH-ready clinical planning, cleanroom OTs, medical gas & MEP by Aamira Infraventure.",
    primaryKeyword: "hospital and healthcare facility construction company in Delhi NCR",
    secondaryKeywords: [
      "turnkey hospital builders Gurgaon India",
      "NABH compliant healthcare infrastructure construction",
    ],
    image: "/images/services/hospitals.jpg",
    heroSummary:
      "Clinical precision, NABH-ready zoning, specialized MEP/HVAC isolation, and durable healthcare civil execution.",
    geoAnswerBlock:
      "Aamira Infraventure builds multi-specialty hospitals and healthcare facilities across Delhi NCR, Bihar, and North India—integrating structural vibration control for MRI/CT imaging, modular OT cleanrooms, medical gas piping coordination, and infection-control zoning aligned with NABH norms.",
    longOverview: [
      "Healthcare facilities cannot be constructed like standard commercial buildings. From high floor-to-floor heights needed for complex HVAC ducting and medical gas manifolds to radiation-shielded radiology bunkers and sterile modular Operation Theatres, every millimeter impacts patient safety.",
      "Backed by real-world hospital delivery across Aurangabad and Gopalganj in Bihar (Milion Hope Hospital & Shalyam Hospital), Aamira brings proven clinical infrastructure execution to Delhi NCR healthcare promoters and medical trusts.",
    ],
    deliverables: [
      { label: "Clinical Zoning & Flow", detail: "Clean/dirty corridor separation, emergency triage bays, ICU & OT blocks." },
      { label: "Heavy Diagnostics Prep", detail: "Lead-lined CT/X-ray walls, vibration-damped MRI slabs, and sunken MEP zones." },
      { label: "Specialized MEP & Gas", detail: "MGPS (O2/vacuum/N2O) conduits, HEPA laminar HVAC, and redundant DG power." },
      { label: "Hygienic Finishes", detail: "Anti-bacterial epoxy wall/floor coatings, seamless coving, and fire-rated doors." },
    ],
    specsTable: [
      { parameter: "Compliance Alignment", standard: "NABH & NBC Part 4 Fire Life-Safety", benefit: "Smooth clinical licensing & patient evacuation safety" },
      { parameter: "OT & ICU Specs", standard: "Cleanroom-Ready Structural & HVAC Sleeves", benefit: "Supports positive-pressure laminar airflow" },
      { parameter: "Imaging & Diagnostics", standard: "Radiation Shielding & High-Load Slabs", benefit: "Ready for MRI, CT-Scan, and Cath-Lab equipment" },
      { parameter: "Flooring & Walls", standard: "Seamless Anti-Microbial Vinyl / Epoxy", benefit: "Zero-joint hygiene and easy infection control" },
    ],
    processSteps: [
      { step: "01", title: "Clinical Program Brief", detail: "Map bed count, OT suites, diagnostic loads, and NABH circulation." },
      { step: "02", title: "BIM & MEP Integration", detail: "Coordinate medical gas, HVAC, drainage slopes, and structural sleeves." },
      { step: "03", title: "Superstructure & Bunkers", detail: "Execute reinforced slabs, radiation bunkers, and service shafts." },
      { step: "04", title: "MEP, Cleanrooms & Finishes", detail: "Install chillers, MGPS lines, anti-bacterial finishes, and lifts." },
      { step: "05", title: "Testing & Clinical Handover", detail: "Validate pressure differentials, backup power, and fire compliance." },
    ],
    relatedProjectSlugs: ["milion-hope-hospital", "shalyam-hospital"],
    relatedInsightSlugs: ["nabh-ready-hospital-construction-checklist-india"],
    updatedAt: "2026-12-15",
    approvals: "NABH clinical infrastructure alignment, NBC Part 4 healthcare fire-escape compliance, AERB-ready radiology shielding preparation, biomedical waste & STP zoning, and local municipal/pollution clearances.",
    typicalTimeline: "Multi-specialty hospital civil superstructure through MEP-ready clinical handover typically spans 14–24 months depending on bed capacity and basement depth.",
    faqs: [
      {
        question: "What experience does Aamira Infraventure have in hospital construction?",
        answer:
          "Aamira Infraventure has executed healthcare infrastructure projects including Milion Hope Hospital (Aurangabad, Bihar) and Shalyam Hospital (Gopalganj, Bihar), alongside healthcare consultancy and civil engineering across North India.",
      },
      {
        question: "Do you construct NABH-compliant hospitals in Delhi and Gurgaon?",
        answer:
          "Yes. Our hospital builds incorporate NBC healthcare fire-escape norms, ramp gradients, wide bed-lift shafts, clean/dirty utility zoning, and sterile finishes aligned with NABH accreditation guidelines.",
      },
      {
        question: "How do you prepare hospital structures for MRI, CT, and Operation Theatres?",
        answer:
          "We engineer thickened concrete slabs for heavy imaging equipment, radiation-shielded masonry/lead-lined partitions, higher ceiling clearance for HVAC plenums, and pre-sleeved MEP shafts.",
      },
      {
        question: "Can Aamira renovate or add an ICU/OT wing to an existing running hospital?",
        answer:
          "Yes. Using negative-pressure dust containment, acoustic barriers, and phased MEP tie-ins, we expand active healthcare buildings without disrupting ongoing patient care.",
      },
      {
        question: "What floor-to-floor height is recommended for modern multi-specialty hospitals?",
        answer:
          "We typically recommend 4.0 to 4.5 meters (approx. 13–15 ft) floor-to-floor in clinical, OT, and diagnostic floors to comfortably route chilled-water HVAC ducts, medical gases, and electrical trays.",
      },
      {
        question: "Do you handle turnkey hospital MEP and interior finishes too?",
        answer:
          "Yes, under Design & Build we coordinate civil works, electrical HT/LT panels, HVAC, fire protection, hospital lifts, and anti-bacterial interior finishes.",
      },
      {
        question: "What is the typical timeline to construct a 50–150 bed hospital?",
        answer:
          "Depending on basement levels and site conditions, civil superstructure through turnkey handover typically takes 14 to 24 months with parallel MEP procurement.",
      },
    ],
  },
  {
    slug: "hotels-hospitality-construction",
    index: "05",
    title: "Hotels & Hospitality",
    shortTitle: "Hotels",
    category: "Commercial & Retail",
    seoTitle: "Hotel Construction Contractors Gurgaon | Aamira Infra",
    seoDescription:
      "Luxury hotel & hospitality construction contractors in Gurgaon & Delhi NCR. Brand-standard structural builds, acoustics, MEP & fit-outs by Aamira Infraventure.",
    primaryKeyword: "luxury hotel and hospitality construction contractors in Gurgaon",
    secondaryKeywords: [
      "hospitality infrastructure builders Delhi NCR",
      "turnkey boutique hotel construction India",
    ],
    image: "/images/services/hotels.jpg",
    heroSummary:
      "Experience-driven hospitality construction engineered for brand standards, acoustic privacy, back-of-house efficiency, and rapid opening.",
    geoAnswerBlock:
      "Aamira Infraventure delivers structural engineering and turnkey hotel construction across Gurugram, Delhi NCR, and heritage hospitality destinations—combining brand-compliant guestroom layouts, acoustic insulation, commercial kitchen MEP, and luxury finishing.",
    longOverview: [
      "Hospitality assets live or die by guest experience and opening-date certainty. Whether developing an upscale business hotel along NH-48 / Aerocity-Gurugram or heritage resort accommodation like our Rajgarh Fort staff housing for the Oberoi Group and concept structural planning for Hyatt, every detail—from acoustic wall assemblies to hot-water return loops—must perform effortlessly.",
      "We bridge complex back-of-house engineering (laundry, cold rooms, grease traps, chiller plants) with refined architectural facades, grand lobbies, and weather-proofed pool decks.",
    ],
    deliverables: [
      { label: "Structural & Concept Planning", detail: "Column-free banquet spans, podium parking, and efficient guestroom grids." },
      { label: "Hospitality MEP & Acoustics", detail: "STC-rated partition walls, silent HVAC risers, hot-water loops, and kitchen exhaust." },
      { label: "Back-of-House Engineering", detail: "Service corridors, receiving docks, STP, and heavy kitchen waterproofing." },
      { label: "Luxury Finishing & Landscape", detail: "Natural stone cladding, lobby double-height glazing, and terrace pools." },
    ],
    specsTable: [
      { parameter: "Acoustic Comfort", standard: "STC 50+ Wall Assemblies & Slab Isolation", benefit: "Quiet guestrooms even on busy Delhi NCR corridors" },
      { parameter: "Banquet / Lobby Spans", standard: "Post-Tensioned / Steel Long-Span Framing", benefit: "Column-free ballrooms and grand double-height lobbies" },
      { parameter: "Wet Area Protection", standard: "Multi-Coat Crystalline + PU Waterproofing", benefit: "Zero bathroom, kitchen, or terrace seepage" },
      { parameter: "Brand Standards", standard: "International FLS (Fire & Life Safety) Alignment", benefit: "Meets 4-star and 5-star operator technical audits" },
    ],
    processSteps: [
      { step: "01", title: "Operator & Brand Alignment", detail: "Review room mix, BOH ratios, banquet spans, and FLS specs." },
      { step: "02", title: "Structural & Mockup Planning", detail: "Finalize grids, MEP risers, and build a benchmark sample room." },
      { step: "03", title: "Substructure & Superstructure", detail: "Execute basements, podiums, long-span banquets, and room towers." },
      { step: "04", title: "MEP, Acoustics & Fit-Out", detail: "Complete wet waterproofing, HVAC, acoustic walls, and stonework." },
      { step: "05", title: "Pre-Opening Commissioning", detail: "Full system balancing, fire drills, and operator handover." },
    ],
    relatedProjectSlugs: ["construction-of-staff-accommodation-building", "hayaat-hotel-structure-concept-design"],
    relatedInsightSlugs: ["turnkey-construction-guide-gurgaon-delhi-ncr"],
    updatedAt: "2026-12-15",
    approvals: "Operator Fire & Life Safety (FLS) technical audits, NBC hospitality egress standards, AAI height/municipal FAR alignment, STP & kitchen grease-trap environmental norms, and Tourism/local licensing readiness.",
    typicalTimeline: "Boutique hotels and hospitality blocks typically require 14–22 months from excavation to pre-opening commissioning, with mock-up rooms validated early.",
    faqs: [
      {
        question: "What hospitality projects has Aamira Infraventure worked on?",
        answer:
          "Our hospitality portfolio includes constructing staff accommodation at Rajgarh Fort for the Oberoi Group and structural concept design for Hyatt hotel infrastructure, alongside ongoing hospitality consulting.",
      },
      {
        question: "Can you execute hotels meeting 4-star and 5-star brand technical standards?",
        answer:
          "Yes. We build strictly to international hotel brand FLS (Fire & Life Safety), acoustic STC ratings, chilled-water HVAC, and back-of-house service separation criteria.",
      },
      {
        question: "How do you achieve column-free banquet halls and grand hotel lobbies?",
        answer:
          "We utilize post-tensioned (PT) transfer girders and composite structural steel framing to create wide, unobstructed banquet halls beneath multi-story guestroom towers.",
      },
      {
        question: "How do you prevent bathroom and kitchen leakage in multi-story hotels?",
        answer:
          "We enforce sunken slab preparation, dual-layer crystalline and elastomeric waterproofing, mandatory 72-hour ponding tests, and pressure-tested plumbing manifolds.",
      },
      {
        question: "Do you build resorts and staff quarters outside Delhi NCR as well?",
        answer:
          "Yes. While headquartered in Gurugram, we mobilize dedicated project teams across Rajasthan, Uttar Pradesh, Bihar, and pan-India hospitality sites.",
      },
      {
        question: "Can Aamira handle structural design plus civil construction for a boutique hotel?",
        answer:
          "Yes, our Design & Build vertical handles everything from structural concept planning through turnkey civil and facade completion.",
      },
      {
        question: "How early should MEP consultants join a hotel construction project?",
        answer:
          "Ideally before excavation—hot-water loops, kitchen exhaust shafts, and chilled-water risers require exact slab cutouts and basement plant room heights.",
      },
    ],
  },
  {
    slug: "malls-retail-construction",
    index: "06",
    title: "Malls & Retail Destinations",
    shortTitle: "Malls",
    category: "Commercial & Retail",
    seoTitle: "Mall Construction Builders in Delhi NCR | Aamira Infra",
    seoDescription:
      "Shopping mall & retail destination construction in Gurgaon & Delhi NCR. Long-span atriums, multiplex slabs, parking basements & high-footfall MEP by Aamira.",
    primaryKeyword: "shopping mall and retail destination builders in Delhi NCR",
    secondaryKeywords: [
      "commercial mall construction contractor Gurgaon",
      "retail complex builders Delhi NCR",
    ],
    image: "/images/services/malls.jpg",
    heroSummary:
      "High-footfall retail engineering featuring grand sky-lit atriums, multi-level basements, multiplex acoustics, and heavy F&B utilities.",
    geoAnswerBlock:
      "Aamira Infraventure constructs modern shopping malls and destination retail hubs in Gurugram and Delhi NCR—engineering multi-level basement parking, wide column-free retail grids, sky-lit central atriums, multiplex acoustic shells, and high-capacity HVAC and F&B exhaust systems.",
    longOverview: [
      "Retail destinations in Gurugram and Delhi NCR thrive on visibility, effortless circulation, and tenant flexibility. Mall structures must seamlessly integrate deep multi-level basement parking, escalator pits, massive central atrium skylights, and heavy multiplex/food-court loads without compromising floor-plate leasability.",
      "Our engineering execution prioritizes wide 8.4m–10.8m structural bays, rapid slab cycle times, waterproof basement retention systems, and plug-and-play tenant utility tapping so retail brands can fit out and open faster.",
    ],
    deliverables: [
      { label: "Multi-Level Basements", detail: "Diaphragm/secant pile shoring, dewatering, and crystalline basement waterproofing." },
      { label: "Atrium & Skylight Framing", detail: "Long-span structural steel trusses, spider glazing, and escalator structural pits." },
      { label: "F&B & Multiplex Ready", detail: "Heavy live-load slabs, grease interceptors, acoustic multiplex boxes, and smoke extraction." },
      { label: "Common Area Finishing", detail: "Heavy-duty stone flooring, architectural railings, and plaza hardscaping." },
    ],
    specsTable: [
      { parameter: "Retail Structural Grid", standard: "8.4m × 8.4m to 10.8m PT/RCC Bays", benefit: "Maximizes unobstructed shopfront visibility & parking efficiency" },
      { parameter: "Basement Retention", standard: "Watertight Diaphragm / Soldier Pile Walls", benefit: "Dry multi-level parking in high water-table NCR zones" },
      { parameter: "Life Safety", standard: "NBC Part 4 Atrium Smoke Exhaust & Sprinklers", benefit: "Mandatory clearance for high-occupancy malls" },
      { parameter: "Tenant Fit-Out Prep", standard: "Dedicated BTU Meters, F&B Drain & Exhaust", benefit: "Accelerates brand onboarding and rent commencement" },
    ],
    processSteps: [
      { step: "01", title: "Retail Grid & Traffic Study", detail: "Align basement parking ramps, escalator cores, and anchor bays." },
      { step: "02", title: "Shoring & Deep Excavation", detail: "Execute safe NCR deep-basement retention and dewatering." },
      { step: "03", title: "Podium & Atrium Superstructure", detail: "Fast-track floor cycles with PT slabs and steel atrium roofs." },
      { step: "04", title: "MEP, Skylights & Facade", detail: "Install heavy HVAC plants, facade glazing, and atrium finishes." },
      { step: "05", title: "Fire NOC & Leasing Handover", detail: "Test smoke-extraction systems and deliver warm-shell retail units." },
    ],
    relatedProjectSlugs: ["warehouse-fm2-flooring-polish-work", "hayaat-hotel-structure-concept-design"],
    relatedInsightSlugs: ["turnkey-construction-guide-gurgaon-delhi-ncr", "fm2-superflat-warehouse-flooring-standards-manesar"],
    updatedAt: "2026-12-15",
    approvals: "DTCP / HSVP / MCD commercial zoning & parking ratio compliance, NBC Part 4 atrium smoke-extraction & Fire NOC readiness, Airport Authority height clearance, and GRAP-compliant deep-excavation shoring.",
    typicalTimeline: "Multi-level basement retail complexes typically run 18–26 months to warm-shell leasing handover using PT slabs and system formwork.",
    faqs: [
      {
        question: "What structural bay size works best for shopping malls in Gurgaon and Delhi NCR?",
        answer:
          "An 8.4m × 8.4m or 9m × 9m grid is optimal because it aligns cleanly with three basement car-parking bays below while giving retail stores wide, column-free shopfronts above.",
      },
      {
        question: "How does Aamira manage deep basement excavation in Gurugram's soil conditions?",
        answer:
          "We coordinate geotechnical soil profiling, contiguous/secant pile or diaphragm shoring, multi-stage dewatering, and integral crystalline waterproofing for dry multi-level basements.",
      },
      {
        question: "Can you construct food court and multiplex shells inside retail complexes?",
        answer:
          "Yes. We design and execute higher live-load slabs, acoustic isolation walls for cinema screens, dedicated kitchen exhaust shafts, and grease-trap drainage networks.",
      },
      {
        question: "What is 'warm-shell' vs. 'bare-shell' retail handover?",
        answer:
          "Bare-shell provides the RCC structure and utility risers; warm-shell adds finished common corridors, elevators/escalators, HVAC chilled-water tap-offs, sprinklers, and glazed shopfronts ready for brand fit-outs.",
      },
      {
        question: "How do you accelerate construction timelines for commercial retail developers?",
        answer:
          "By combining aluminum/system formwork, post-tensioned slabs, pre-engineered atrium steel trusses, and early MEP procurement.",
      },
      {
        question: "Do you undertake mall refurbishment and facade modernization?",
        answer:
          "Yes. Through our Renovation & Expansion vertical, we modernize aging retail plazas with new glass facades, upgraded food courts, and improved vertical circulation.",
      },
      {
        question: "How can developers or landowners initiate a retail mall project with Aamira?",
        answer:
          "Reach out via our Contact or Partnership page to review plot FAR, parking feasibility, and either turnkey EPC or Joint Venture development models.",
      },
    ],
  },
  {
    slug: "commercial-high-streets",
    index: "07",
    title: "Commercial High Streets",
    shortTitle: "Commercial High Streets",
    category: "Commercial & Retail",
    seoTitle: "Commercial High Street Builders Gurgaon | Aamira Infra",
    seoDescription:
      "Commercial high street retail & SCO development company in Gurgaon & Delhi NCR. Double-height shopfronts, plaza hardscaping & turnkey execution by Aamira.",
    primaryKeyword: "commercial high street retail development company in Gurgaon",
    secondaryKeywords: [
      "SCO plot construction contractor Gurgaon",
      "open-air retail plaza builder Delhi NCR",
    ],
    image: "/images/services/commercial-high-streets.jpg",
    heroSummary:
      "Vibrant open-air retail plazas, SCO (Shop-Cum-Office) blocks, and double-height boulevards built for high rental yield.",
    geoAnswerBlock:
      "Aamira Infraventure designs and builds commercial high-street retail plazas and SCO developments across Gurgaon and Delhi NCR—featuring double-height ground-floor showrooms, pedestrian-first stone promenades, ample surface/basement parking, and modern glass facades.",
    longOverview: [
      "Open-air high-street retail and SCO (Shop-Cum-Office) corridors across Golf Course Extension Road, Dwarka Expressway, and Sohna Road have outperformed enclosed malls in Gurugram due to lower CAM charges, 24/7 visibility, and direct pedestrian access.",
      "Aamira Infraventure constructs high-street retail destinations engineered for strong architectural street appeal, heavy electrical/DG backup for F&B cafés, durable granite/cobble plaza paving, and flexible office floors above.",
    ],
    deliverables: [
      { label: "Double-Height Retail Frontage", detail: "4.5m–5.5m ground-floor showroom clear heights with structural glazing." },
      { label: "Pedestrian Plaza & Landscape", detail: "Anti-skid granite/cobblestone promenades, water features, and facade lighting." },
      { label: "SCO & Office Upper Decks", detail: "Flexible floor plates with dedicated lift lobbies and terrace cafes." },
      { label: "Utility & Parking Infra", detail: "Sub-surface stormwater drainage, EV-ready parking, and modular DG yards." },
    ],
    specsTable: [
      { parameter: "Ground Retail Height", standard: "4.5m – 5.5m Clear Showroom Height", benefit: "Supports mezzanine showrooms and flagship brand visibility" },
      { parameter: "Plaza Hardscaping", standard: "Heavy-Duty Pavers & Permeable Drainage", benefit: "Zero waterlogging during Delhi NCR monsoons" },
      { parameter: "Facade System", standard: "Frameless Toughened Glass & Metal Louvers", benefit: "High street appeal with low maintenance" },
      { parameter: "Power & HVAC Prep", standard: "100% DG Load Provision & Outdoor VRF Decks", benefit: "Attracting premium F&B, salon, and banking tenants" },
    ],
    processSteps: [
      { step: "01", title: "Frontage & Zoning Plan", detail: "Maximize road-facing retail exposure and pedestrian flow." },
      { step: "02", title: "Substructure & Services", detail: "Execute basements, drainage, STP, and underground utility trenches." },
      { step: "03", title: "Superstructure Framing", detail: "Cast double-height retail podiums and upper commercial blocks." },
      { step: "04", title: "Glazing & Plaza Hardscape", detail: "Install shopfront glazing, signage zones, and stone walkways." },
      { step: "05", title: "Handover & Asset Launch", detail: "Deliver vibrant, lease-ready commercial high-street units." },
    ],
    relatedProjectSlugs: ["warehouse-fm2-flooring-polish-work", "hayaat-hotel-structure-concept-design"],
    relatedInsightSlugs: ["turnkey-construction-guide-gurgaon-delhi-ncr"],
    updatedAt: "2026-12-15",
    approvals: "DTCP / HSVP SCO standard-design and FAR compliance, stormwater/rainwater harvesting readiness, Fire NOC for commercial occupancy, and NGT/GRAP dust-control governance.",
    typicalTimeline: "A typical basement-plus-4-story commercial high-street or SCO block executes within 10–15 months following working-drawing release.",
    faqs: [
      {
        question: "Why are commercial high streets and SCO plots booming in Gurgaon?",
        answer:
          "High-street developments in Gurgaon offer direct road visibility, lower common-area maintenance than closed malls, flexible office/F&B usage, and strong capital appreciation along Dwarka Expressway and Golf Course Extension.",
      },
      {
        question: "Does Aamira construct SCO (Shop-Cum-Office) plots in Gurugram?",
        answer:
          "Yes. We provide complete Design & Build and civil execution for single or combined SCO commercial plots complying with DTCP/HSVP bylaws in Gurugram.",
      },
      {
        question: "How do you design high streets to attract anchor F&B and retail brands?",
        answer:
          "We build generous double-height ground floors, concealed outdoor VRF/chiller terraces, dedicated kitchen exhaust corridors, and shaded pedestrian boulevards.",
      },
      {
        question: "How do you prevent monsoon waterlogging in open-air retail plazas?",
        answer:
          "Our site grading integrates heavy-duty slot drains, catch basins, rainwater harvesting pits, and anti-skid granite/paver slopes engineered for peak NCR rainfall.",
      },
      {
        question: "Can landowners convert commercial land into a high street via Joint Venture?",
        answer:
          "Yes. Through our Partnership program, landowners in Delhi NCR can collaborate with Aamira Infraventure for planning, development, and value creation.",
      },
      {
        question: "What exterior facade materials last best in Delhi NCR's heat and dust?",
        answer:
          "We prioritize UV-stable architectural stone cladding, anodized aluminum louvers, high-performance DGU glazing, and elastomeric exterior coatings.",
      },
      {
        question: "What is the typical build duration for a low-rise commercial high-street block?",
        answer:
          "A typical basement-plus-4-story commercial high-street or SCO block executes within 10 to 15 months from statutory approvals.",
      },
    ],
  },
  {
    slug: "residential-high-streets",
    index: "08",
    title: "Residential High Streets",
    shortTitle: "Residential High Streets",
    category: "Commercial & Retail",
    seoTitle: "Residential High Street Builders NCR | Aamira Infra",
    seoDescription:
      "Mixed-use residential high street developers & builders in Delhi NCR & Gurgaon. Retail podiums, luxury apartments & integrated community infra by Aamira.",
    primaryKeyword: "residential high street and mixed-use builders in Delhi NCR",
    secondaryKeywords: [
      "mixed use residential development Gurgaon",
      "high street apartments construction Delhi NCR",
    ],
    image: "/images/services/residential-high-streets.jpg",
    heroSummary:
      "Integrated mixed-use living combining ground-level convenience retail with serene, private residential towers above.",
    geoAnswerBlock:
      "Aamira Infraventure builds residential high-street and mixed-use developments in Gurgaon and Delhi NCR—separating vibrant neighborhood retail podiums from secure, acoustically isolated residential towers, landscaped podium decks, and modern community amenities.",
    longOverview: [
      "Modern urban families in Gurugram and Delhi NCR want walkable convenience—groceries, cafés, clinics, and fitness studios steps from their lobby—without sacrificing residential privacy, security, or green open space.",
      "Our engineering blueprint solves mixed-use complexity cleanly: acoustic transfer slabs between retail and residences, segregated basement/elevator cores, landscaped podium gardens, and durable architectural finishes that sustain long-term residential desirability.",
    ],
    deliverables: [
      { label: "Segregated Core Engineering", detail: "Independent residential lift lobbies, access control, and visitor parking separation." },
      { label: "Acoustic Transfer Podiums", detail: "Vibration/sound-insulated structural decks isolating retail noise from homes above." },
      { label: "Podium Greens & Clubhouses", detail: "Waterproofed landscaped decks, walking loops, and community amenity blocks." },
      { label: "Modern Living Infrastructure", detail: "FTTH fiber conduits, EV charging bays, solar-ready roofs, and treated water supply." },
    ],
    specsTable: [
      { parameter: "Privacy & Security", standard: "100% Segregated Entry, Parking & Lift Cores", benefit: "Retail shoppers never mix with residential access" },
      { parameter: "Acoustic Separation", standard: "Heavy Transfer Slab + Resilient Underlays", benefit: "Peaceful living directly above vibrant retail" },
      { parameter: "Podium Waterproofing", standard: "Root-Resistant EPDM / Multi-Layer Membrane", benefit: "Leak-free landscaped gardens over basement/retail" },
      { parameter: "Future Readiness", standard: "EV Charging Conduits & Smart Metering", benefit: "Long-term asset competitiveness in NCR" },
    ],
    processSteps: [
      { step: "01", title: "Mixed-Use Master Planning", detail: "Balance retail podium yield with residential sunlight and privacy." },
      { step: "02", title: "Transfer Structure & Cores", detail: "Engineer deep basements, separate cores, and podium transfer girders." },
      { step: "03", title: "Residential Tower Execution", detail: "Maintain plumb accuracy, masonry quality, and window sealing." },
      { step: "04", title: "Podium Landscape & Amenities", detail: "Build root-proof podium parks, lobbies, and retail shopfronts." },
      { step: "05", title: "Quality Audit & Occupancy", detail: "Complete apartment snagging, fire NOC, and community handover." },
    ],
    relatedProjectSlugs: ["construction-of-staff-accommodation-building", "laying-di-pipe-line"],
    relatedInsightSlugs: ["turnkey-construction-guide-gurgaon-delhi-ncr"],
    updatedAt: "2026-12-15",
    approvals: "Mixed-use zoning and RERA milestone alignment, Seismic Zone-IV ductile structural certification, dual-plumbing STP recycling readiness, and Fire NOC for residential-above-retail podiums.",
    typicalTimeline: "Low-rise stilt+4 residential high-street blocks typically execute in 10–14 months; multi-story mixed-use podium developments span 18–28 months.",
    faqs: [
      {
        question: "What is a residential high-street development?",
        answer:
          "A residential high-street project pairs curated convenience retail and cafés at ground/podium levels with private residential apartments or builder floors above, creating a walkable live-work-shop ecosystem.",
      },
      {
        question: "How does Aamira keep retail shoppers separate from residents?",
        answer:
          "We design completely independent vehicular ramps, dedicated residential drop-offs, card-controlled elevator lobbies, and separate service loading bays.",
      },
      {
        question: "Does noise from ground-floor retail affect apartments above?",
        answer:
          "We mitigate structure-borne sound using thick podium transfer slabs, acoustic ceiling treatments in retail units, and resilient floor underlays in residential levels.",
      },
      {
        question: "How do you waterproof landscaped podium gardens over retail shops?",
        answer:
          "We apply multi-stage sloped screeds, root-resistant waterproofing membranes, drainage cells, and mandatory 72-hour flood testing before placing soil or pavers.",
      },
      {
        question: "Can you execute luxury low-rise residential floors or high-rise towers in NCR?",
        answer:
          "Yes, we construct both stilt+4 independent luxury residential blocks in Delhi/Gurgaon and multi-story mixed-use towers.",
      },
      {
        question: "What green and smart-home provisions are built into your residential projects?",
        answer:
          "Provisions include solar rooftop conduits, rainwater harvesting, dual-plumbing STP water recycling, EV-ready parking, and high-efficiency UPVC/aluminum glazing.",
      },
      {
        question: "Do you work with landowners on mixed-use residential redevelopment in Delhi NCR?",
        answer:
          "Yes, landowners with commercial-mixed or urban residential plots can engage us via turnkey contracting or structured JV partnerships.",
      },
    ],
  },
  {
    slug: "schools-universities-construction",
    index: "09",
    title: "Schools & Universities",
    shortTitle: "Schools & Campuses",
    category: "Social & Institutional",
    seoTitle: "School & University Builders Delhi NCR | Aamira Infra",
    seoDescription:
      "School, college & university campus construction contractors in Delhi NCR & India. Safe, daylight-filled, NBC-compliant educational buildings by Aamira.",
    primaryKeyword: "school and university campus construction contractors in Delhi NCR",
    secondaryKeywords: [
      "educational institutional builders Gurgaon",
      "college campus civil construction India",
    ],
    image: "/images/services/schools-universities.jpg",
    heroSummary:
      "Future-ready K-12 schools, university academic blocks, laboratories, hostels, and sports infrastructure built for generational durability.",
    geoAnswerBlock:
      "Aamira Infraventure constructs K-12 schools, colleges, and university campuses across Delhi NCR and North India—delivering daylight-optimized classrooms, science/engineering labs, auditoriums, student hostels, and strict seismic/fire-safety compliance on academic-calendar timelines.",
    longOverview: [
      "Educational institutions operate on rigid annual admission calendars—missing a handover by even 60 days can delay an entire academic session. At the same time, school and university buildings endure decades of intense daily student footfall and demand exemplary safety, acoustic clarity, and thermal comfort.",
      "We partner with educational trusts, foundations, and institutional boards to execute multi-phase master campuses: starting with academic blocks and administrative wings, then expanding seamlessly into auditoriums, hostels, and sports complexes without disrupting active classes.",
    ],
    deliverables: [
      { label: "Academic & Lab Blocks", detail: "Daylight-oriented classrooms, wet/dry laboratories, libraries, and smart-board conduits." },
      { label: "Auditoriums & Cafeterias", detail: "Long-span acoustic halls, tiered seating structures, and hygienic dining blocks." },
      { label: "Student Hostels & Housing", detail: "High-durability residential wings, warden blocks, and central hot-water/RO systems." },
      { label: "Child & Campus Safety", detail: "NBC educational fire-stair widths, anti-skid corridors, and seismic Zone-IV framing." },
    ],
    specsTable: [
      { parameter: "Safety & Egress", standard: "NBC Part 4 Educational Occupancy & Seismic Zone-IV", benefit: "Wide evacuation stairs, safe balustrades & structural resilience" },
      { parameter: "Acoustic & Thermal", standard: "Insulated Roofs, Cross-Ventilation & Acoustic Panels", benefit: "Quiet classrooms and lower summer HVAC bills" },
      { parameter: "Campus Phasing", standard: "Zero-Disruption Multi-Phase Expansion", benefit: "Allows admissions to open in Phase 1 while Phase 2 builds" },
      { parameter: "Material Durability", standard: "Abrasion-Resistant Terrazzo/Kota/Vitrified Specs", benefit: "Handles heavy student traffic with minimal maintenance" },
    ],
    processSteps: [
      { step: "01", title: "Campus Master Phasing", detail: "Sequence academic, sports, and hostel blocks around term dates." },
      { step: "02", title: "Daylight & NBC Safety Design", detail: "Optimize north light, corridor widths, and universal accessibility." },
      { step: "03", title: "Rapid Structural Framing", detail: "Deploy modular formwork for fast classroom bay repetition." },
      { step: "04", title: "Labs, Auditorium & Utilities", detail: "Install lab gas/fume lines, acoustics, RO plants, and solar roofs." },
      { step: "05", title: "Pre-Term Commissioning", detail: "Certify fire NOC, safe play surfaces, and deliver before term start." },
    ],
    relatedProjectSlugs: ["prefabricated-building-nuppl", "construction-of-staff-accommodation-building"],
    relatedInsightSlugs: ["turnkey-construction-guide-gurgaon-delhi-ncr"],
    updatedAt: "2026-12-15",
    approvals: "Institutional land-use & FAR alignment, NBC Part 4 educational fire-egress compliance, barrier-free accessibility ramps, Seismic Zone-IV structural certification, and rainwater harvesting.",
    typicalTimeline: "Phased academic blocks are scheduled around admission calendars, typically spanning 9–14 months per phase from mobilization to pre-term handover.",
    faqs: [
      {
        question: "How does Aamira ensure campus construction finishes before the academic session?",
        answer:
          "We structure backward schedules locked to your admission cut-off date, using repetitive classroom structural grids, modular formwork, and parallel MEP finishing.",
      },
      {
        question: "What safety standards are followed for K-12 school buildings in Delhi NCR?",
        answer:
          "Every school building adheres to NBC Part 4 educational fire-safety norms, wide dual staircases, anti-skid flooring, child-safe railing heights, CCTV conduits, and seismic Zone-IV detailing.",
      },
      {
        question: "Can you build a campus in phases while classes are already running?",
        answer:
          "Yes. We erect secure perimeter hoarding, dedicated contractor material gates, and noise-managed schedules so existing school blocks operate safely alongside new wing construction.",
      },
      {
        question: "Do you construct university hostels, auditoriums, and sports facilities?",
        answer:
          "Yes, our institutional scope covers academic buildings, laboratories, multi-tier auditoriums, student hostels, dining halls, and outdoor sports courts.",
      },
      {
        question: "How do you reduce long-term electricity and cooling costs for schools?",
        answer:
          "We combine passive orientation, insulated roofs, shaded corridors, solar-ready terraces, LED daylighting, and rainwater harvesting recharge pits.",
      },
      {
        question: "Can educational trusts hire Aamira for both consultancy and construction?",
        answer:
          "Yes, trusts and societies frequently engage us for turnkey Design & Build delivery—eliminating the burden of managing multiple sub-contractors.",
      },
      {
        question: "Do you execute institutional projects outside Gurgaon and Delhi?",
        answer:
          "Yes, we deliver institutional and social infrastructure projects across Delhi NCR, Uttar Pradesh, Bihar, Rajasthan, and neighboring North Indian states.",
      },
    ],
  },
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return SERVICES.find((s) => s.slug === slug);
}
