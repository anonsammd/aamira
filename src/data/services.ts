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
  image: string; // Empty string "" until real site photography is added (no AI images)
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
    seoTitle: "Design & Build EPC Contractors in India | Aamira Infra",
    seoDescription:
      "Turnkey design and build EPC contractors in India. Single-window civil, PEB, MEP engineering & timely handover across India by Aamira Infraventure.",
    primaryKeyword: "design and build EPC contractors in India",
    secondaryKeywords: [
      "turnkey construction company in India",
      "civil construction and infrastructure contractors in India",
      "single window EPC construction contractor India",
    ],
    image: "/images/services/design-and-build.jpg",
    heroSummary:
      "Integrated single-point architectural coordination, structural engineering, and turnkey Design & Build EPC construction delivery across India.",
    geoAnswerBlock:
      "Aamira Infraventure is a Pan-India Design & Build EPC contractor delivering turnkey construction across India, unifying concept planning, RCC and PEB structural engineering, MEP coordination, procurement, and civil execution under one accountable contract.",
    longOverview: [
      "Fragmented contracting creates friction between architects, structural consultants, MEP vendors, and labor-only civil contractors—resulting in variation claims and handover delays across India. As one of the trusted design and build EPC contractors in India, Aamira Infraventure places planning, value engineering, statutory coordination, and site execution under a single leadership team.",
      "Backed by Aamira's execution track record since 2018 and a 50+ member permanent engineering and field workforce, we serve industrial, healthcare, hospitality, commercial, and institutional clients across India seeking predictable budgets, IS-code structural rigor, and transparent milestone governance from excavation to handover.",
    ],
    deliverables: [
      { label: "Concept & Structural Engineering", detail: "Feasibility, geotechnical coordination, IS-code RCC/PEB design, and clash-free MEP integration." },
      { label: "Procurement & Cost Lock", detail: "BOQ optimization, direct mill steel/cement sourcing, and transparent milestone-linked billing." },
      { label: "Turnkey Site Execution", detail: "Full civil superstructure, PEB steel erection, facade glazing, waterproofing, utilities, and interior fit-out." },
      { label: "QA/QC & Commissioning", detail: "Cube testing, rebar inspection, fire/life-safety readiness, and as-built handover dossiers." },
    ],
    specsTable: [
      { parameter: "Delivery Model", standard: "Single-Window Design & Build EPC", benefit: "One accountable partner from blueprint to keys" },
      { parameter: "Execution Scope", standard: "End-to-End Civil, PEB & MEP", benefit: "Full resource & machinery mobilization across India" },
      { parameter: "Structural Standard", standard: "IS 456 / IS 1893 / IS 13920 Ductile", benefit: "Engineered safety across all Indian seismic zones" },
      { parameter: "Schedule Control", standard: "Critical-Path Weekly S-Curve Tracking", benefit: "Predictable commercial opening and lower TCO" },
    ],
    processSteps: [
      { step: "01", title: "Site & Feasibility Audit", detail: "Topographic, geotechnical, and state/municipal FAR & NBC compliance review." },
      { step: "02", title: "Integrated Value Design", detail: "Architectural + structural + MEP coordination to eliminate clashes early." },
      { step: "03", title: "Locked BOQ & Mobilization", detail: "Transparent material specifications, bar charts, and EHS site safety setup." },
      { step: "04", title: "Superstructure & MEP Execution", detail: "Disciplined civil construction, PEB/RCC works, facade glazing, and utility testing." },
      { step: "05", title: "Commissioning & Handover", detail: "Snag-free quality sign-off, as-built drawings, and defect-liability support." },
    ],
    relatedProjectSlugs: ["the-grand-dreams-hotel-kapashera-delhi", "rs-healthcare-hospital-aurangabad"],
    relatedInsightSlugs: ["turnkey-construction-guide-india"],
    updatedAt: "2026-12-18",
    approvals: "State & municipal building plan alignment, IS 1893 seismic zone structural stability certification, Fire NOC (NBC Part 4) technical readiness, and full site EHS compliance across India.",
    typicalTimeline: "Depends on built-up area and basement levels; typically 10–18 months for commercial, hospitality, or institutional buildings once working drawings and statutory clearances are in place.",
    faqs: [
      {
        question: "What is included in Aamira Infraventure's Design & Build EPC service in India?",
        answer:
          "Our Design & Build EPC package across India covers architectural coordination, structural RCC/PEB engineering, MEP planning, material procurement, civil superstructure, facade finishing, and final commissioning under one contract.",
      },
      {
        question: "Why choose design and build EPC contractors over hiring separate architects and contractors?",
        answer:
          "Design & Build eliminates finger-pointing between designers and builders, accelerates project timelines by overlapping design finalization with site mobilization, and locks budget predictability before construction begins.",
      },
      {
        question: "Which building types do you execute on a turnkey basis across India?",
        answer:
          "We execute commercial high streets, multi-specialty hospitals, luxury hotels and banquets, schools and hostels, retail malls, bridges, DI pipelines, and industrial warehousing facilities across India.",
      },
      {
        question: "How does Aamira ensure structural safety across different seismic zones in India?",
        answer:
          "Every superstructure adheres strictly to IS 456, IS 1893, and IS 13920 ductile detailing standards for the project's seismic zone, backed by third-party concrete cube testing and Fe-550D steel mill certifications.",
      },
      {
        question: "What resources and workforce does Aamira Infraventure deploy for EPC projects?",
        answer:
          "We are equipped with machinery, engineering leadership, and a 50+ member workforce to execute end-to-end civil, electrical, PEB, and mechanical turnkey contracts across India.",
      },
    ],
  },
  {
    slug: "construction-consultancy",
    index: "02",
    title: "Construction Consultancy",
    shortTitle: "Consultancy & PMC",
    category: "Core Execution",
    seoTitle: "Construction Project Management Consultancy India | Aamira",
    seoDescription:
      "Construction project management consultancy (PMC) in India. Feasibility, BOQ cost control, value engineering & site QA/QC audits by Aamira Infraventure.",
    primaryKeyword: "construction project management consultancy in India",
    secondaryKeywords: [
      "civil engineering PMC services India",
      "BOQ estimation and value engineering consultancy India",
    ],
    image: "/images/team/team-dedication-works.jpg",
    heroSummary:
      "Technical feasibility, BOQ cost governance, value engineering, and independent project management consultancy (PMC) across India.",
    geoAnswerBlock:
      "Aamira Infraventure delivers Construction Consultancy and Project Management Consultancy (PMC) across India, helping landowners, institutions, and promoters optimize structural costs, structure vendor tenders, audit site quality, and protect project schedules.",
    longOverview: [
      "Major capital losses in Indian real estate and infrastructure occur before excavation even begins—through unverified BOQs, over-designed structural steel, and weak contractor tender terms. Our Construction Consultancy division brings 14+ years of hands-on field intelligence into early-stage feasibility and project governance.",
      "Whether representing an institutional trust, hospitality promoter, or industrial developer anywhere in India, we provide objective technical audits, contractor pre-qualification, billing verification, and milestone quality gates that safeguard capital and reduce Total Cost of Ownership (TCO).",
    ],
    deliverables: [
      { label: "Feasibility & Capex Budgeting", detail: "Preliminary cost-per-sq.ft modeling, FAR utilization, and lifecycle TCO analysis." },
      { label: "BOQ & Tender Structuring", detail: "Detailed Bill of Quantities, material spec benchmarks, and contractor bid evaluation." },
      { label: "Value Engineering Audits", detail: "Structural concrete/steel optimization without compromising IS-code safety margins." },
      { label: "Site QA/QC & Billing PMC", detail: "Periodic site inspections, cube/rebar verification, and measurement-book certification." },
    ],
    specsTable: [
      { parameter: "Engagement Scope", standard: "Pre-Construction Advisory to Full PMC", benefit: "Protects promoter capital at every project gate" },
      { parameter: "Cost Governance", standard: "Zero-Ambiguity Itemized BOQ Audit", benefit: "Prevents mid-project contractor variation claims" },
      { parameter: "Technical Review", standard: "IS-Code & NBC Compliance Verification", benefit: "Identifies MEP & structural clashes before pouring" },
      { parameter: "Reporting Cadence", standard: "Weekly Progress & Cost Variance Dossiers", benefit: "Complete executive visibility for stakeholders" },
    ],
    processSteps: [
      { step: "01", title: "Project Brief & Drawing Audit", detail: "Review architectural, structural, and MEP drawings for buildability." },
      { step: "02", title: "Benchmark BOQ & Budget", detail: "Prepare itemized quantity estimates and realistic Pan-India execution schedules." },
      { step: "03", title: "Vendor & Tender Management", detail: "Qualify contractors, standardize specs, and lock milestone payment terms." },
      { step: "04", title: "Execution Monitoring & QA", detail: "Independent site audits, lab test sign-offs, and bill verification." },
    ],
    relatedProjectSlugs: ["rs-healthcare-hospital-aurangabad", "the-grand-dreams-hotel-kapashera-delhi"],
    relatedInsightSlugs: ["turnkey-construction-guide-india", "nabh-ready-hospital-construction-checklist-india"],
    updatedAt: "2026-12-18",
    approvals: "Technical alignment with National Building Code (NBC 2016), municipal/state building bylaws, Fire NOC parameters, and environmental site compliance.",
    typicalTimeline: "2–4 weeks for standalone Feasibility & BOQ Consultancy; full project duration for retained Project Management Consultancy (PMC).",
    faqs: [
      {
        question: "When should we engage a Construction Consultancy firm in India?",
        answer:
          "Ideally before finalizing contractor tenders or starting excavation—so BOQs, structural specifications, and material benchmarks are locked transparently.",
      },
      {
        question: "Can Aamira verify contractor bills and site quality for our ongoing build?",
        answer:
          "Yes. Our PMC desk performs independent site measurements, concrete and steel test verifications, and stage-gate quality audits before you release contractor payments.",
      },
      {
        question: "How much can value engineering save on a commercial or hospital project?",
        answer:
          "Thoughtful structural grid optimization, MEP routing discipline, and realistic finish specifications typically optimize 8%–15% of unnecessary construction spend without sacrificing durability.",
      },
      {
        question: "Do you provide structural concept planning before civil tendering?",
        answer:
          "Yes. As demonstrated in our structural concept design and execution for hospitality and healthcare projects, we build clear structural frameworks ahead of tendering.",
      },
      {
        question: "Is Construction Consultancy available outside North India?",
        answer:
          "Yes. We provide Construction Consultancy and PMC services Pan-India for commercial, industrial, hospital, and hospitality developments.",
      },
    ],
  },
  {
    slug: "renovation-and-expansion",
    index: "03",
    title: "Renovation & Expansion",
    shortTitle: "Renovation & Expansion",
    category: "Core Execution",
    seoTitle: "Commercial Renovation & FM2 Flooring India | Aamira Infra",
    seoDescription:
      "Commercial building renovation, structural expansion & warehouse TR34 FM2 superflat flooring & polish contractors in India by Aamira Infraventure.",
    primaryKeyword: "PEB and industrial warehouse construction company India",
    secondaryKeywords: [
      "industrial warehouse FM2 flooring and polish contractor India",
      "commercial building renovation and structural expansion India",
    ],
    image: "/images/services/renovation-and-expansion.jpg",
    heroSummary:
      "Structural retrofitting, vertical/horizontal building expansion, facade modernization, and TR34 FM2 industrial warehouse flooring across India.",
    geoAnswerBlock:
      "Aamira Infraventure executes commercial building renovations, structural expansions, ACP/glass facade upgrades, and TR34 FM2 superflat warehouse flooring and concrete polishing across India—delivering zero-downtime industrial and commercial asset revitalization.",
    longOverview: [
      "Existing commercial complexes, hospitals, schools, and logistics warehouses across India frequently require structural expansion, MEP modernization, or precision floor rehabilitation to stay competitive. Unlike greenfield builds, live-site renovations require phased sequencing, dust and noise isolation, and non-destructive structural diagnostics.",
      "Our engineering team also specializes in TR34 FM2 superflat industrial warehouse flooring, armored construction joints, and lithium-silicate diamond polishing—proven in our completed dust-proof warehouse flooring execution for LM Steel at Ghaziabad.",
    ],
    deliverables: [
      { label: "Structural Strengthening & Expansion", detail: "Column jacketing, steel mezzanine additions, and load-tested vertical extensions." },
      { label: "TR34 FM2 Warehouse Flooring", detail: "Laser-screed superflat slabs, armored joints, silicate densification, and mirror polishing." },
      { label: "Facade & ACP Cladding Upgrades", detail: "DGU structural glazing, ACP cladding, waterproofing, and energy-efficient envelopes." },
      { label: "MEP & Interior Revitalization", detail: "HVAC/fire-fighting retrofits, electrical panel upgrades, false ceilings, and turnkey interiors." },
    ],
    specsTable: [
      { parameter: "Warehouse Floor Spec", standard: "TR34 FM2 Superflat + Silicate Polish", benefit: "Dust-free, high-bay VNA forklift compatibility" },
      { parameter: "Live-Site Protocol", standard: "Zoned Barricading & Night/Phased Shifts", benefit: "Minimal disruption to active tenants or operations" },
      { parameter: "Structural Retrofit", standard: "NDT Rebound/UPV Testing + Rebar Anchoring", benefit: "Verified load safety before expansion" },
      { parameter: "Facade & Waterproofing", standard: "Crystalline & Multi-Coat Elastomeric", benefit: "Long-term leak prevention and modern curb appeal" },
    ],
    processSteps: [
      { step: "01", title: "NDT & Structural Audit", detail: "Assess existing slab/column strength, MEP capacity, and expansion feasibility." },
      { step: "02", title: "Phased Execution Plan", detail: "Sequence demolition, shoring, and utility cutovers with zero operational downtime." },
      { step: "03", title: "Civil, PEB & FM2 Flooring", detail: "Execute structural additions, laser-screed FM2 slabs, or facade retrofits." },
      { step: "04", title: "Testing & Re-Commissioning", detail: "Floor flatness verification, hydro-testing, and clean handover." },
    ],
    relatedProjectSlugs: ["warehouse-fm2-flooring-polish-work", "hsbc-bank-vault-room-lajpat-nagar-delhi"],
    relatedInsightSlugs: ["fm2-superflat-warehouse-flooring-standards-india"],
    updatedAt: "2026-12-18",
    approvals: "Structural stability certification for alterations/additions, Fire NOC re-validation where occupancy changes, and strict EHS safety barriers for live-site execution.",
    typicalTimeline: "4–12 weeks for warehouse FM2 flooring or interior/facade retrofits; 4–8 months for major structural building expansions.",
    faqs: [
      {
        question: "What is TR34 FM2 superflat flooring and why do warehouses in India need it?",
        answer:
          "TR34 FM2 is an international flatness and levelness tolerance standard required for high-bay logistics warehouses and very-narrow-aisle (VNA) forklifts, preventing mast sway and reducing MHE maintenance.",
      },
      {
        question: "Can Aamira renovate an operational commercial building or hospital without closing it?",
        answer:
          "Yes. We use phased floor zoning, dust-sealed partitions, acoustic scheduling, and pre-coordinated utility switchovers so active operations continue safely.",
      },
      {
        question: "Do you handle ACP cladding, glass facades, and industrial side cladding?",
        answer:
          "Yes. Aluminium/MS structural glazing, glass facades, ACP cladding, and insulated PEB side cladding are core in-house execution capabilities.",
      },
      {
        question: "What industrial warehouse flooring projects have you completed?",
        answer:
          "We completed dust-proof FM2 warehouse flooring and diamond polishing work for LM Steel at Ghaziabad, Uttar Pradesh, alongside PEB and industrial civil works.",
      },
      {
        question: "Do you perform concrete polishing and chemical densification on existing slabs?",
        answer:
          "Yes. We execute lithium/sodium silicate densification and multi-stage diamond grinding to convert dusty industrial slabs into durable, reflective surfaces.",
      },
    ],
  },
  {
    slug: "hospitals-healthcare-construction",
    index: "04",
    title: "Hospitals & Healthcare",
    shortTitle: "Hospitals",
    category: "Social & Institutional",
    seoTitle: "Hospital & Healthcare Construction Company India | Aamira",
    seoDescription:
      "Turnkey hospital and healthcare facility construction company in India. NABH-ready civil, OT cleanrooms & MEP execution by Aamira Infraventure.",
    primaryKeyword: "hospital and healthcare construction company in India",
    secondaryKeywords: [
      "NABH compliant hospital construction contractors India",
      "multi-specialty hospital building construction India",
    ],
    image: "/images/projects/rs-healthcare-aurangabad.jpg",
    heroSummary:
      "Clinical-grade civil engineering, NABH-ready zoning, and turnkey multi-specialty hospital construction across India.",
    geoAnswerBlock:
      "Aamira Infraventure is a specialized hospital and healthcare construction company in India, with delivered UG+6 and G+3 multi-specialty hospitals (Million Hope Pvt. Ltd. Aurangabad, Shalyam Hospital Gopalganj) and ongoing hospital construction for RS Healthcare at Dehri-on-Son, Sasaram.",
    longOverview: [
      "Hospital buildings are among the most technically demanding structures in civil engineering. Operating theatres, ICUs, radiology bunkers, and inpatient wards require vibration-free floor slabs, generous 4.0m–4.5m MEP plenum heights, clean-vs-dirty corridor separation, and uninterrupted utility shafts for medical gases and HVAC.",
      "With proven completed hospitals for Million Hope Pvt. Ltd. (UG+6 at Aurangabad) and Shalyam Hospital (G+3 at Gopalganj), plus our ongoing hospital project for RS Healthcare at Dehri-on-Son, Sasaram, Aamira Infraventure delivers healthcare infrastructure across India built for rapid NABH accreditation.",
    ],
    deliverables: [
      { label: "Clinical RCC Superstructure", detail: "High-clearance floor grids, stretcher-lift cores, and vibration-isolated diagnostic slabs." },
      { label: "Radiology & OT Readiness", detail: "High-density concrete/lead shielding prep for X-Ray/CT/MRI and modular OT shells." },
      { label: "Healthcare MEP Coordination", detail: "Dedicated vertical risers for MGPS (medical gas), laminar HVAC, and DG backup." },
      { label: "Infection-Control Finishes", detail: "Coved junctions, anti-bacterial flooring substrates, and moisture-proof wet cores." },
    ],
    specsTable: [
      { parameter: "Accreditation Alignment", standard: "NABH & NBC Part 4 Healthcare Fire Norms", benefit: "Smooth clinical licensing & patient safety" },
      { parameter: "Proven Portfolio", standard: "UG+6 & G+3 Multi-Specialty Hospitals", benefit: "Demonstrated hospital delivery across India" },
      { parameter: "Floor-to-Floor Height", standard: "3.9m – 4.5m on OT / ICU / Diagnostic Levels", benefit: "Ample clearance for HEPA HVAC & medical gas ducts" },
      { parameter: "Vertical Circulation", standard: "Dedicated Stretcher Lifts & Dual Ramps", benefit: "Zero bottleneck during emergency movement" },
    ],
    processSteps: [
      { step: "01", title: "Clinical Program & Zoning", detail: "Map OPD, IPD, Emergency, ICU, OT, and diagnostic adjacency with hospital planners." },
      { step: "02", title: "Structural & MEP Shaft Design", detail: "Lock slab loads, radiation shielding, and medical gas/HVAC sleeve locations." },
      { step: "03", title: "RCC Frame & Waterproofing", detail: "Execute seismic-compliant superstructure and strict wet-core hydro testing." },
      { step: "04", title: "Clinical Finishes & Handover", detail: "Install facade, cleanroom substrates, ambulance apron, and commission utilities." },
    ],
    relatedProjectSlugs: ["rs-healthcare-hospital-aurangabad", "shalyam-hospital", "rs-healthcare-hospital-dehri-on-son-sasaram"],
    relatedInsightSlugs: ["nabh-ready-hospital-construction-checklist-india"],
    updatedAt: "2026-12-18",
    approvals: "NABH spatial and MEP readiness, NBC 2016 Institutional (Group C) Fire & Life Safety compliance, AERB-aligned radiology room prep, and biomedical waste/STP zoning.",
    typicalTimeline: "12–20 months depending on bed capacity (50 to 250+ beds) and basement configuration.",
    faqs: [
      {
        question: "What hospital construction projects has Aamira Infraventure completed in India?",
        answer:
          "We have completed the UG+6 multi-specialty hospital for Million Hope Pvt. Ltd. at Aurangabad, Bihar and the G+3 Shalyam Hospital at Gopalganj, Bihar, and are currently constructing another hospital building for RS Healthcare at Dehri-on-Son, Sasaram.",
      },
      {
        question: "Do you build NABH-compliant multi-specialty hospitals and nursing homes?",
        answer:
          "Yes. Our hospital builds incorporate NABH-aligned corridor widths, stretcher elevator cores, clean/dirty utility separation, fire refuge zones, and modular OT/ICU readiness.",
      },
      {
        question: "Can you execute hospital projects in Tier-2 and Tier-3 cities across India?",
        answer:
          "Yes. Our completed hospitals in Aurangabad and Gopalganj and ongoing work in Dehri-on-Son demonstrate our strong Pan-India mobilization in regional growth centers as well as metro cities.",
      },
      {
        question: "How do you handle MRI, CT scan, and X-Ray room civil requirements?",
        answer:
          "We engineer heavy-load slab pockets, vibration isolation, and high-density concrete or lead-lined wall/door framing per equipment vendor specifications.",
      },
      {
        question: "Do you offer turnkey hospital Design & Build including MEP?",
        answer:
          "Yes. We execute civil superstructure, facade glazing, HVAC, electrical, fire-fighting, and plumbing works on a turnkey basis across India.",
      },
    ],
  },
  {
    slug: "hotels-hospitality-construction",
    index: "05",
    title: "Hotels & Hospitality",
    shortTitle: "Hotels",
    category: "Commercial & Retail",
    seoTitle: "Luxury Hotel & Hospitality Builders in India | Aamira",
    seoDescription:
      "Turnkey luxury hotel, banquet & resort construction contractors in India. Proven delivery for The Grand Dreams (AroraCrest Holdings) by Aamira Infraventure.",
    primaryKeyword: "luxury hotel and hospitality construction contractors in India",
    secondaryKeywords: [
      "hotel and banquet building construction company India",
      "hospitality resort civil contractors India",
    ],
    image: "/images/services/hotels.jpg",
    heroSummary:
      "Turnkey hotel, banquet hall, and luxury resort construction across India—combining acoustic guestroom precision with large-span structural engineering.",
    geoAnswerBlock:
      "Aamira Infraventure is a Pan-India hotel and hospitality construction contractor—currently executing The Grand Dreams hotel and banquet building for AroraCrest Holdings at GD Hotel, Kapashera, Delhi.",
    longOverview: [
      "Hospitality construction demands two contrasting structural skills under one roof: long-span, column-free transfer structures for grand banquet halls and lobbies, paired with repeatable, acoustically insulated, leak-proof wet-core precision across dozens of guestrooms.",
      "With active tower-crane execution on The Grand Dreams hotel and banquet complex for AroraCrest Holdings at Kapashera, Delhi, Aamira Infraventure delivers hospitality assets built for five-star operational longevity.",
    ],
    deliverables: [
      { label: "Large-Span Banquet Structures", detail: "Post-tensioned or heavy RCC transfer girders for column-free ballrooms and lobbies." },
      { label: "Guestroom & Wet-Core Precision", detail: "Acoustic party walls, multi-layer sunken-slab waterproofing, and concealed MEP." },
      { label: "Back-of-House & Staff Quarters", detail: "Commercial kitchens, laundry/STP zones, and operator-grade staff accommodation." },
      { label: "Facade, Landscaping & Interiors", detail: "Glass facades, ACP cladding, interlocking driveways, and turnkey room fit-outs." },
    ],
    specsTable: [
      { parameter: "Proven Credentials", standard: "AroraCrest Holdings (The Grand Dreams)", benefit: "Five-star operator EHS & quality benchmark adherence" },
      { parameter: "Acoustic & Moisture", standard: "STC-Rated Partitions + Flood-Tested Baths", benefit: "Zero guestroom noise or seepage complaints" },
      { parameter: "MEP Density", standard: "Centralized VRV/Chiller, Kitchen Exhaust & Fire", benefit: "Seamless BOH-to-FOH utility performance" },
      { parameter: "Banquet Spans", standard: "Clear-Span Transfer Beams & High Ceilings", benefit: "Maximum event and revenue flexibility" },
    ],
    processSteps: [
      { step: "01", title: "Hospitality Concept & Structural Plan", detail: "Align guestroom grids, banquet spans, and BOH service flow." },
      { step: "02", title: "Basement & Superstructure", detail: "Execute deep foundations, waterproofing, and tower-crane RCC framing." },
      { step: "03", title: "MEP & Mock-Up Room", detail: "Build and approve a sample guestroom to lock all finish & MEP tolerances." },
      { step: "04", title: "Facade & Pre-Opening Handover", detail: "Complete glazing, landscaping, commissioning, and Fire NOC readiness." },
    ],
    relatedProjectSlugs: ["the-grand-dreams-hotel-kapashera-delhi"],
    relatedInsightSlugs: ["turnkey-construction-guide-india"],
    updatedAt: "2026-12-18",
    approvals: "NBC Assembly & Residential (Hotel) Fire NOC readiness, basement ventilation & STP compliance, and brand-standard operator QA/QC sign-offs.",
    typicalTimeline: "12–22 months depending on key count, basement levels, and banquet complexity.",
    faqs: [
      {
        question: "What hotel and hospitality projects is Aamira Infraventure associated with?",
        answer:
          "We are currently constructing The Grand Dreams hotel and banquet building for AroraCrest Holdings at GD Hotel, Kapashera, Delhi.",
      },
      {
        question: "Do you construct large-span banquet halls and wedding resorts across India?",
        answer:
          "Yes. We engineer column-free banquet halls, double-height lobbies, commercial kitchens, and landscaped hospitality complexes across India.",
      },
      {
        question: "How do you prevent bathroom leakage and acoustic issues in hotel buildings?",
        answer:
          "Every wet core undergoes 72-hour ponding tests with crystalline/elastomeric waterproofing, while guestroom partitions are detailed for high STC acoustic isolation.",
      },
      {
        question: "Can you execute heritage-adjacent resort or boutique hotel builds outside metro cities?",
        answer:
          "Yes. Our Pan-India mobilization model supports boutique hotels, destination resorts, and banquet complexes outside metro cities across India.",
      },
      {
        question: "Do you handle both civil structure and turnkey hotel MEP/interiors?",
        answer:
          "Yes. We offer both structural shell-and-core contracts and full turnkey Design & Build execution including HVAC, fire-fighting, glazing, and interior finishes.",
      },
    ],
  },
  {
    slug: "malls-retail-construction",
    index: "06",
    title: "Malls & Retail Destinations",
    shortTitle: "Malls",
    category: "Commercial & Retail",
    seoTitle: "Shopping Mall & Retail Construction Company India | Aamira",
    seoDescription:
      "Shopping mall, retail destination & multiplex construction contractors in India. Large-span atriums, basement parking & facade works by Aamira.",
    primaryKeyword: "shopping mall and retail destination builders in India",
    secondaryKeywords: [
      "commercial retail complex construction company India",
      "multiplex and atrium civil contractors India",
    ],
    image: "/images/services/malls.jpg",
    heroSummary:
      "High-footfall shopping malls, retail atriums, food courts, and multi-level basement parking structures engineered across India.",
    geoAnswerBlock:
      "Aamira Infraventure builds shopping malls and retail destinations across India, executing multi-level basements, wide-span atrium frames, escalator/travelator pits, smoke-extraction MEP readiness, and signature glass-and-ACP facades.",
    longOverview: [
      "Modern shopping malls and retail destinations succeed on uninterrupted sightlines, smooth vertical circulation, and resilient floor finishes capable of handling tens of thousands of daily visitors. Engineering these spaces requires deep basement retaining systems, wide-grid RCC or composite steel framing, and complex anchor-tenant MEP provisions.",
      "Across India's expanding Tier-1 and Tier-2 retail corridors, Aamira Infraventure delivers structurally sound, Fire-NOC-compliant retail destinations built for high tenant-fit-out speed and low lifecycle maintenance.",
    ],
    deliverables: [
      { label: "Multi-Level Basement Parking", detail: "Contiguous/secant piling, raft foundations, ramp geometry, and crystalline waterproofing." },
      { label: "Atrium & Anchor Retail Grids", detail: "Wide-column spacing, escalator/elevator cores, and high-load cinema/food-court slabs." },
      { label: "Signature Facade & Glazing", detail: "Unitized/semi-unitized glass facades, ACP cladding, and weather-tight skylights." },
      { label: "Retail MEP & Fire Systems", detail: "Centralized HVAC risers, sprinkler grids, smoke exhaust shafts, and DG power sync." },
    ],
    specsTable: [
      { parameter: "Structural Grid", standard: "8.4m – 12m Wide Retail Column Bays", benefit: "Unobstructed shopfronts and tenant flexibility" },
      { parameter: "Life Safety", standard: "NBC Part 4 Mercantile Fire Compliance", benefit: "Clear refuge areas, pressurized stairs & smoke control" },
      { parameter: "Flooring & Finish", standard: "Heavy-Duty Screeds & Polished Concrete/Stone", benefit: "Zero cracking under high daily footfall" },
      { parameter: "Envelope", standard: "Solar-Control DGU Glass & ACP Cladding", benefit: "Lower HVAC cooling load and lower TCO" },
    ],
    processSteps: [
      { step: "01", title: "Geotechnical & Basement Shoring", detail: "Soil testing, dewatering, and perimeter piling for multi-level parking." },
      { step: "02", title: "Podium & Atrium Superstructure", detail: "Precision RCC/steel framing for retail floors, food courts, and cinemas." },
      { step: "03", title: "Facade & Vertical Mobility", detail: "Install glazing, skylights, escalator pits, and service lift cores." },
      { step: "04", title: "Warm-Shell & Tenant Handover", detail: "Complete common-area MEP, fire testing, and tenant fit-out readiness." },
    ],
    relatedProjectSlugs: ["warehouse-fm2-flooring-polish-work", "the-grand-dreams-hotel-kapashera-delhi"],
    relatedInsightSlugs: ["turnkey-construction-guide-india"],
    updatedAt: "2026-12-18",
    approvals: "NBC Mercantile Group F fire-safety compliance, basement ventilation norms, structural stability certification, and municipal occupancy readiness.",
    typicalTimeline: "16–26 months depending on gross leasable area (GLA) and basement depth.",
    faqs: [
      {
        question: "What retail mall construction scopes does Aamira Infraventure execute?",
        answer:
          "We execute basement excavation and shoring, RCC/steel superstructures, atrium skylights, escalator/lift cores, glass and ACP facades, common-area finishes, and MEP coordination.",
      },
      {
        question: "Can you deliver warm-shell retail spaces ready for anchor brand fit-outs?",
        answer:
          "Yes. We hand over clean warm-shell bays with capped chilled-water, electrical, drainage, and fire-sprinkler tap-offs for rapid brand opening.",
      },
      {
        question: "How do you waterproof multi-level mall basements against high water tables?",
        answer:
          "We combine integral crystalline concrete admixtures, PVC/hydrophilic waterstops at construction joints, and external membrane protection.",
      },
      {
        question: "Do you build regional shopping complexes in Tier-2 cities across India?",
        answer:
          "Yes. Our Pan-India mobilization model supports retail and commercial developments in both metro hubs and high-growth Tier-2/Tier-3 cities.",
      },
      {
        question: "Do you also execute high-load warehouse or hypermarket flooring inside malls?",
        answer:
          "Yes. Our TR34 FM2 superflat flooring and diamond-polishing expertise applies directly to hypermarket and back-of-house retail slabs.",
      },
    ],
  },
  {
    slug: "commercial-high-streets",
    index: "07",
    title: "Commercial High Streets",
    shortTitle: "Commercial High Streets",
    category: "Commercial & Retail",
    seoTitle: "Commercial High Street & Office Builders India | Aamira",
    seoDescription:
      "Commercial high street, SCO plaza & Grade-A office building construction company in India. Glass facades, banking vaults & turnkey delivery by Aamira.",
    primaryKeyword: "commercial high street retail development company in India",
    secondaryKeywords: [
      "Grade-A commercial office space construction company India",
      "SCO plaza and showroom builders India",
    ],
    image: "/images/services/commercial-high-streets.jpg",
    heroSummary:
      "High-visibility commercial high streets, SCO plazas, corporate offices, and banking infrastructure engineered across India.",
    geoAnswerBlock:
      "Aamira Infraventure builds commercial high streets, SCO retail plazas, corporate offices, and specialized banking facilities (such as our completed HSBC Bank Vault Room in New Delhi) across India—combining high-street curb appeal with fast commercial ROI.",
    longOverview: [
      "Commercial high streets and SCO (Shop-Cum-Office) plazas require maximum street-front glass visibility, efficient floor-plate ratios, basement/surface parking circulation, and specialized structural durability—including high-security banking and corporate zones.",
      "From constructing the heavy-reinforcement high-security Vault Room for HSBC Bank in New Delhi to delivering multi-tenant commercial blocks and facades across India, Aamira Infraventure ensures commercial promoters achieve rapid lease-ready handover.",
    ],
    deliverables: [
      { label: "High-Street Retail & Office Frames", detail: "Double-height ground showrooms, efficient column grids, and core-service shafts." },
      { label: "Architectural Glass & ACP Facades", detail: "Aluminium/MS structural glazing, spider/curtain glazing, and ACP cladding." },
      { label: "Specialized Commercial & Bank Infra", detail: "High-security RCC vault rooms, server/UPS rooms, and acoustic office fit-outs." },
      { label: "External Plaza & Utilities", detail: "CC/interlocking pedestrian plazas, storm drainage, rainwater harvesting, and STP." },
    ],
    specsTable: [
      { parameter: "Ground-Floor Clear Height", standard: "4.2m – 5.4m Showroom Geometry", benefit: "Supports mezzanine retail and flagship branding" },
      { parameter: "Security & Banking", standard: "M40+ Double-Mat Rebar Vault Capability", benefit: "Proven execution for global banks like HSBC" },
      { parameter: "Facade Engineering", standard: "Wind-Load Tested DGU & ACP Systems", benefit: "Thermal efficiency and premium street presence" },
      { parameter: "Utility Infrastructure", standard: "Dedicated DG, Transformer & Rain Harvesting", benefit: "Self-sufficient commercial plaza operations" },
    ],
    processSteps: [
      { step: "01", title: "Commercial Yield & Grid Review", detail: "Maximize usable carpet area and storefront visibility." },
      { step: "02", title: "Foundation & RCC/PEB Frame", detail: "Execute basements, columns, and show-floor slabs on fast-track cycles." },
      { step: "03", title: "Glazing, ACP & Core MEP", detail: "Install curtain-wall facades, lifts, fire-fighting, and electrical risers." },
      { step: "04", title: "Plaza Paving & Handover", detail: "Complete external landscaping, signage zones, and occupancy readiness." },
    ],
    relatedProjectSlugs: ["hsbc-bank-vault-room-lajpat-nagar-delhi", "warehouse-fm2-flooring-polish-work"],
    relatedInsightSlugs: ["turnkey-construction-guide-india"],
    updatedAt: "2026-12-18",
    approvals: "Commercial zoning FAR compliance, NBC Business/Mercantile Fire NOC readiness, and municipal occupancy certification.",
    typicalTimeline: "9–16 months for SCO/commercial high-street blocks depending on basement and floor count.",
    faqs: [
      {
        question: "Does Aamira build SCO plots and multi-story commercial high streets in India?",
        answer:
          "Yes. We execute turnkey SCO plazas, retail showrooms, and commercial office buildings from excavation through glass facade and common-area finishes.",
      },
      {
        question: "What specialized commercial banking work has Aamira completed?",
        answer:
          "We completed the high-security reinforced concrete Vault Room for HSBC Bank at Lajpat Nagar, New Delhi, meeting strict structural and banking security norms.",
      },
      {
        question: "Can landowners partner with Aamira on commercial high-street Joint Ventures?",
        answer:
          "Yes. Through our Development & Investment Partnership model, commercial landowners across India can co-develop high-street assets with our engineering and execution team.",
      },
      {
        question: "Do you handle external plaza development, roads, and drainage?",
        answer:
          "Yes. CC/interlocking roads, RCC storm drains, rainwater harvesting cum drainage systems, and landscaping are core in-house scopes.",
      },
      {
        question: "How do you reduce commercial building cooling and operating costs?",
        answer:
          "We integrate solar-control DGU glazing, insulated roof screeds, and energy-efficient MEP routing to minimize Total Cost of Ownership (TCO).",
      },
    ],
  },
  {
    slug: "residential-high-streets",
    index: "08",
    title: "Residential High Streets",
    shortTitle: "Residential High Streets",
    category: "Commercial & Retail",
    seoTitle: "Residential & Mixed-Use Builders in India | Aamira Infra",
    seoDescription:
      "Residential high street, multistoried apartments & mixed-use builders in India. Acoustic zoning, podium landscaping & turnkey delivery by Aamira.",
    primaryKeyword: "residential high street and mixed-use builders in India",
    secondaryKeywords: [
      "multistoried residential building contractors India",
      "mixed use residential retail development India",
    ],
    image: "/images/services/residential-high-streets.jpg",
    heroSummary:
      "Integrated residential towers, stilt+4 luxury floors, and mixed-use neighborhood high streets engineered across India.",
    geoAnswerBlock:
      "Aamira Infraventure builds residential high streets, multistoried apartments, and mixed-use developments across India—separating vibrant neighborhood retail podiums from secure, acoustically isolated residential towers and landscaped decks.",
    longOverview: [
      "Modern urban families across India value walkable convenience—groceries, clinics, cafés, and fitness studios steps from their lobby—without sacrificing residential privacy, security, or acoustic calm. Achieving this balance demands intelligent vertical zoning, separate service/parking access, and vibration-free structural separation.",
      "From multistoried residential buildings and staff housing complexes to mixed-use high streets across India, Aamira Infraventure delivers durable homes built to IS-code seismic standards and leak-proof wet-core detailing.",
    ],
    deliverables: [
      { label: "Mixed-Use Podium & Towers", detail: "Independent structural and entry zoning separating retail footfall from residential lobbies." },
      { label: "Turnkey Residential Civil & Finishes", detail: "RCC frames, AAC/brick masonry, waterproofing, woodwork, false ceilings, and stone/tile finishes." },
      { label: "Water Supply & STP Infrastructure", detail: "DI/CI water supply mains, rainwater harvesting, and sewerage/STP integration." },
      { label: "Landscaped Decks & Roads", detail: "Podium waterproofing, interlocking driveways, boundary walls, and green zones." },
    ],
    specsTable: [
      { parameter: "Structural Design", standard: "IS 456 & IS 1893 Seismic Ductile Detailing", benefit: "Multi-decade residential safety across India" },
      { parameter: "Waterproofing", standard: "Multi-Layer Sunken Slab & Terrace Treatment", benefit: "Zero dampness in bathrooms, balconies, and roofs" },
      { parameter: "Utility Infra", standard: "DI/CI Mains, STP & Rainwater Harvesting", benefit: "Reliable water pressure and sustainable drainage" },
      { parameter: "Delivery Flexibility", standard: "Turnkey EPC or Landowner JV Model", benefit: "Aligned with developer and plot-owner goals" },
    ],
    processSteps: [
      { step: "01", title: "Master Zoning & Utility Plan", detail: "Separate retail service bays from residential entry and basement parking." },
      { step: "02", title: "RCC Superstructure", detail: "Execute seismic-compliant columns, slabs, and shear walls with cube testing." },
      { step: "03", title: "MEP, Plumbing & Waterproofing", detail: "Pressure-test all water lines, drainage stacks, and wet-area membranes." },
      { step: "04", title: "Interiors, Facade & Handover", detail: "Complete glazing, wood works, painting, landscaping, and snag-free keys." },
    ],
    relatedProjectSlugs: ["laying-di-pipe-line"],
    relatedInsightSlugs: ["turnkey-construction-guide-india"],
    updatedAt: "2026-12-18",
    approvals: "RERA-aligned milestone quality, NBC Residential/Mercantile Fire NOC readiness, and municipal water/sewerage compliance.",
    typicalTimeline: "12–24 months depending on tower height, basement levels, and unit finishes.",
    faqs: [
      {
        question: "Does Aamira build both independent residential blocks and multistoried towers?",
        answer:
          "Yes. We construct multistoried residential buildings, stilt+4 luxury floors, staff housing complexes, and mixed-use residential high streets across India.",
      },
      {
        question: "How do you isolate retail noise from apartments in mixed-use buildings?",
        answer:
          "We design transfer-slab acoustic separation, independent elevator/stair cores, separate garbage/loading bays, and dedicated residential drop-offs.",
      },
      {
        question: "Do you work with landowners on mixed-use residential redevelopment in India?",
        answer:
          "Yes. Landowners across India can collaborate with us via Joint Venture or turnkey Design & Build contracts.",
      },
      {
        question: "Do you execute external water supply pipelines and STP works for residential townships?",
        answer:
          "Yes. Our completed 100mm DI water supply pipeline and JJM tap connection works demonstrate full in-house utility execution.",
      },
      {
        question: "What interior finishing scopes do you cover for residential projects?",
        answer:
          "We execute false ceilings, wood works, modular/custom joinery, tiling, painting, aluminium glazing, and complete MEP fixture installation.",
      },
    ],
  },
  {
    slug: "schools-universities-construction",
    index: "09",
    title: "Schools & Universities",
    shortTitle: "Schools & Universities",
    category: "Social & Institutional",
    seoTitle: "School & University Campus Builders India | Aamira Infra",
    seoDescription:
      "School, hostel & university campus construction contractors in India. NBC-compliant classrooms, labs & student hostels by Aamira Infraventure.",
    primaryKeyword: "school and university campus construction contractors in India",
    secondaryKeywords: [
      "government school and hostel building contractors India",
      "educational institutional construction company India",
    ],
    image: "/images/services/schools-universities.jpg",
    heroSummary:
      "Safe, daylight-filled K-12 schools, government academic complexes, student hostels, and university campuses delivered across India.",
    geoAnswerBlock:
      "Aamira Infraventure constructs K-12 schools, academic complexes, and residential student hostels across India—proven by our completed works for Seth MR Jaipuriya School in Gomati Nagar, Lucknow.",
    longOverview: [
      "Educational institutions require buildings that inspire learning while meeting strict child-safety, acoustic, daylighting, and NBC fire-evacuation benchmarks. Moreover, academic calendars leave zero room for handover delays—facilities must be ready before admissions and term openings.",
      "With completed civil and institutional plumbing works for Seth MR Jaipuriya School in Gomati Nagar, Lucknow, Aamira Infraventure delivers institutional campuses across India on schedule and within budget.",
    ],
    deliverables: [
      { label: "Academic & Lab Buildings", detail: "Daylight-optimized classrooms, science/computer labs, libraries, and auditoriums." },
      { label: "Student Hostels & Dining", detail: "Durable residential dormitory blocks, kitchen/mess utilities, and warden quarters." },
      { label: "Institutional Plumbing & Safety", detail: "High-capacity toilet blocks, RO/water supply lines, wide fire stairs, and barrier-free ramps." },
      { label: "Sports Grounds & Site Infra", detail: "Boundary walls, interlocking walkways, rainwater harvesting, and campus roads." },
    ],
    specsTable: [
      { parameter: "Proven Institutions", standard: "Seth MR Jaipuriya School, Lucknow", benefit: "Track record in quality educational infrastructure" },
      { parameter: "Safety & Evacuation", standard: "NBC Group B Educational Fire & Seismic Norms", benefit: "Wide corridors, dual staircases & child-safe railings" },
      { parameter: "Durability", standard: "Heavy-Duty Institutional Finishes & Plumbing", benefit: "Low annual maintenance under high student footfall" },
      { parameter: "Schedule Discipline", standard: "Academic-Calendar Milestone Locking", benefit: "Ready in time for session openings" },
    ],
    processSteps: [
      { step: "01", title: "Campus Masterplanning & Audit", detail: "Plan academic blocks, hostels, sports aprons, and bus drop-offs." },
      { step: "02", title: "Seismic-Safe RCC Structure", detail: "Execute wide-span classroom slabs and hostel wings with strict lab QA." },
      { step: "03", title: "Institutional MEP & Plumbing", detail: "Install high-capacity water/sanitary cores, electrical, and fire safety." },
      { step: "04", title: "Campus Finishing & Handover", detail: "Complete child-safe railings, flooring, painting, and external roads." },
    ],
    relatedProjectSlugs: ["seth-mr-jaipuriya-school-lucknow"],
    relatedInsightSlugs: ["turnkey-construction-guide-india"],
    updatedAt: "2026-12-18",
    approvals: "CBSE/ICSE/UGC spatial norms, NBC Part 4 Educational (Group B) Fire NOC readiness, barrier-free accessibility, and public-works quality audit compliance.",
    typicalTimeline: "10–18 months depending on built-up area, hostel capacity, and phased academic-block handover.",
    faqs: [
      {
        question: "What school and educational projects has Aamira Infraventure worked on?",
        answer:
          "We completed civil and plumbing works for Seth MR Jaipuriya School in Gomati Nagar, Lucknow.",
      },
      {
        question: "What safety standards are followed for K-12 school and hostel buildings?",
        answer:
          "All educational builds follow NBC Group B fire-safety norms, wide evacuation staircases, seismic ductile detailing, non-slip flooring, and child-safe parapet heights.",
      },
      {
        question: "Can Aamira build student hostels and faculty quarters alongside academic blocks?",
        answer:
          "Yes. Residential hostels, dining halls, and staff accommodation blocks are core institutional construction capabilities executed by our civil engineering team.",
      },
      {
        question: "Do you execute educational campus projects across all states in India?",
        answer:
          "Yes. We mobilize Pan-India for private educational trusts, K-12 school chains, universities, and government institutional tenders.",
      },
      {
        question: "Can you deliver phased classroom wings before the new academic session?",
        answer:
          "Yes. We structure critical-path schedules to hand over priority classroom and admin wings ahead of term opening dates.",
      },
    ],
  },
  {
    slug: "industrial-warehousing",
    index: "10",
    title: "Industrial Warehousing",
    shortTitle: "Industrial Warehousing",
    category: "Core Execution",
    seoTitle: "Industrial Warehousing & PEB Builders India | Aamira",
    seoDescription:
      "Turnkey industrial warehousing, PEB steel sheds, logistics parks & TR34 FM2 superflat flooring contractors in India by Aamira Infraventure.",
    primaryKeyword: "industrial warehousing construction company in India",
    secondaryKeywords: [
      "PEB and industrial warehouse construction company India",
      "TR34 FM2 superflat warehouse flooring contractor India",
      "Grade-A logistics park builders in India",
    ],
    image: "/images/projects/warehouse-fm2.jpg",
    heroSummary:
      "Turnkey industrial warehousing, PEB steel sheds, high-bay logistics hubs, and TR34 FM2 superflat flooring engineered across India.",
    geoAnswerBlock:
      "Aamira Infraventure delivers turnkey industrial warehousing across India—executing Pre-Engineered Building (PEB) steel sheds, heavy RCC foundations, dock leveler aprons, insulated roofing, and TR34 FM2 superflat densified flooring for logistics, manufacturing, and 3PL operators.",
    longOverview: [
      "Modern industrial warehousing and 3PL logistics parks demand far more than a steel shed. High-bay racking loads, very-narrow-aisle (VNA) forklifts, heavy trailer turning aprons, stormwater drainage, and fire-safety compliance require tightly coordinated civil, PEB, flooring, and MEP engineering.",
      "Proven by our completed dust-proof TR34 FM2 superflat warehouse flooring and diamond-polish execution for LM Steel at Ghaziabad, Aamira Infraventure constructs durable, low-maintenance industrial warehouses across India built for round-the-clock throughput and lower Total Cost of Ownership (TCO).",
    ],
    deliverables: [
      { label: "PEB Steel Sheds & Framing", detail: "Clear-span Pre-Engineered Building structures, crane beams, insulated roof panels, and side cladding." },
      { label: "TR34 FM2 Superflat Flooring", detail: "Laser-screed industrial slabs, armored construction joints, lithium-silicate densification, and diamond polish." },
      { label: "Dock Aprons & External Yards", detail: "Heavy-duty CC/interlocking yards, loading docks, boundary walls, and storm drainage networks." },
      { label: "Warehouse Fire & MEP Systems", detail: "High-bay LED electricals, sprinkler/hydrant readiness, ventilation louvers, and rainwater harvesting." },
    ],
    specsTable: [
      { parameter: "Floor Tolerance", standard: "TR34 FM2 Superflat + Chemical Densification", benefit: "Dust-free, high-load VNA forklift efficiency" },
      { parameter: "Structure Type", standard: "Clear-Span PEB Steel & Heavy RCC Foundations", benefit: "Fast-track erection and maximum usable racking volume" },
      { parameter: "Loading & Yard", standard: "M30+ Heavy-Duty CC Aprons & Dock Bays", benefit: "Withstands continuous multi-axle container traffic" },
      { parameter: "Fire & Safety", standard: "NBC Industrial Storage & Hydrant Readiness", benefit: "Lower insurance risk and compliant 3PL operations" },
    ],
    processSteps: [
      { step: "01", title: "Site Grading & Geotechnical Study", detail: "Assess soil bearing capacity, water table, and truck turning geometry." },
      { step: "02", title: "Foundation & PEB Engineering", detail: "Design isolated/raft footings, anchor bolts, and clear-span steel portals." },
      { step: "03", title: "PEB Erection & Roofing", detail: "Fabricate and erect steel frames, purlins, insulated sheeting, and skylights." },
      { step: "04", title: "FM2 Superflat Slab & Polish", detail: "Pour laser-screed concrete, fit armored joints, densify, and diamond polish." },
      { step: "05", title: "Yard, Fire & Handover", detail: "Complete dock levelers, external roads, drainage, and operational sign-off." },
    ],
    relatedProjectSlugs: ["warehouse-fm2-flooring-polish-work"],
    relatedInsightSlugs: ["fm2-superflat-warehouse-flooring-standards-india"],
    updatedAt: "2026-12-23",
    approvals: "Factory Act & industrial estate bylaw alignment, IS 800 steel & IS 456 RCC structural compliance, NBC Group H/Storage fire safety readiness, and full site EHS governance.",
    typicalTimeline: "4–10 months depending on built-up area, PEB clear height, dock bays, and FM2 floor area.",
    faqs: [
      {
        question: "What does Aamira Infraventure's industrial warehousing service cover?",
        answer:
          "We execute end-to-end industrial warehousing including site development, RCC foundations, PEB steel shed erection, insulated roofing and side cladding, TR34 FM2 superflat flooring, loading dock yards, drainage, and MEP coordination.",
      },
      {
        question: "Do you execute TR34 FM2 superflat flooring and concrete polishing for warehouses?",
        answer:
          "Yes. We deliver laser-screed TR34 FM2 flooring with armored construction joints, lithium-silicate densification, and multi-stage diamond polishing—proven in our completed LM Steel warehouse project in Ghaziabad.",
      },
      {
        question: "Can you build both PEB steel warehouses and hybrid RCC-PEB industrial units?",
        answer:
          "Yes. We construct clear-span PEB warehouses as well as hybrid RCC office-plus-PEB shed facilities tailored for manufacturing, cold storage, and 3PL logistics.",
      },
      {
        question: "Do you mobilize for industrial warehousing projects across India?",
        answer:
          "Yes. Our civil, PEB, and flooring teams execute industrial warehousing projects across North, East, West, Central, and South India.",
      },
      {
        question: "How do you ensure heavy forklift and racking loads do not damage warehouse floors?",
        answer:
          "We engineer proper sub-base compaction, controlled-shrinkage slab thicknesses, dowel-bar armored joints, and silicate-densified surfaces designed for continuous heavy MHE traffic.",
      },
    ],
  },
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return SERVICES.find((s) => s.slug === slug);
}
