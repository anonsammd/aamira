import Link from "next/link";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  ChevronRight,
  Compass,
  Cpu,
  FileCheck2,
  Layers,
  Lock,
  MapPin,
  Phone,
  ShieldCheck,
  Sparkles,
  SunMedium,
  Wrench,
  Zap,
} from "lucide-react";
import { buildMetadata, breadcrumbJsonLd, faqJsonLd, serviceJsonLd } from "@/data/seo";
import { COMPANY } from "@/data/company";
import { JsonLd } from "@/components/sections/JsonLd";
import { SharedCTA } from "@/components/sections/SharedCTA";
import { QuoteForm } from "@/components/forms/QuoteForm";
import { ArchitecturalFrame } from "@/components/brand/ArchitecturalFrame";
import { GoldSwooshDivider } from "@/components/brand/GoldSwooshDivider";
import { GsapReveal } from "@/components/motion/MotionPrimitives";

const PAGE_PATH = "/our-services/commercial-high-streets";
const PAGE_IMAGE = "/images/services/commercial-high-streets.jpg";

export const metadata = buildMetadata({
  title: "Commercial High Streets, SCO & Office Builders | Aamira",
  description:
    "Turnkey commercial construction company for SCO plazas, Grade-A corporate offices, showrooms & bank vaults in India. Built by Aamira Infraventure.",
  path: PAGE_PATH,
  ogImage: PAGE_IMAGE,
  imageAlt:
    "Commercial high-street SCO plaza, glazed showroom facade, and Grade-A corporate office building built in India by Aamira Infraventure",
  keywords: [
    "commercial construction company",
    "SCO construction company",
    "office building contractor India",
    "commercial high street retail and SCO plaza builders India",
    "Grade-A corporate office and high-security bank vault contractor",
  ],
});

const DOSSIER_SPECS = [
  {
    code: "DOC-01",
    label: "Core Delivery Scope",
    value: "SCO Plazas, Showrooms, Grade-A Offices & High-Security Bank Vaults by a commercial construction company",
  },
  {
    code: "DOC-02",
    label: "Structural Systems",
    value: "RCC Frames, PT Slabs & M40+ Vault Cages built by an SCO construction company & office building contractor India",
  },
  {
    code: "DOC-03",
    label: "Verified Vault Proof",
    value: "HSBC Bank Vault Room, Lajpat Nagar, New Delhi — Grade-A corporate office and high-security bank vault contractor",
  },
  {
    code: "DOC-04",
    label: "Execution Governance",
    value: "IS 456, IS 1893 Seismic, NBC 2016 Fire — commercial high street retail and SCO plaza builders India",
  },
];

const OVERVIEW_PILLARS = [
  {
    icon: Building2,
    title: "High-Street Retail Visibility",
    body: "An experienced commercial construction company designs column-free corner bays, generous glazing ratios, and weather-protected colonnades so retail brands command clear frontage. As a dedicated SCO construction company, we align plinth elevations, signage fascias, and service lanes early. Every decision by an office building contractor India shapes footfall, while commercial high street retail and SCO plaza builders India maximize corner sightlines alongside the precision of a Grade-A corporate office and high-security bank vault contractor.",
  },
  {
    icon: Layers,
    title: "Dual-Purpose Structural Grids",
    body: "Modern commercial high street retail and SCO plaza builders India reconcile double-height ground retail with repetitive office suites inside one shell. Engineers balance shear walls, transfer beams, and flat slabs so tenants partition freely. That discipline defines a Grade-A corporate office and high-security bank vault contractor, reinforcing how a commercial construction company, SCO construction company, and office building contractor India protect flexible leasing.",
  },
  {
    icon: ShieldCheck,
    title: "Statutory & Fire Readiness",
    body: "A commercial construction company never treats statutory compliance as an afterthought. Setbacks, fire-tender radii, pressurized stairs, and refuge ledges enter GFC Revision-0 issued by our SCO construction company. An accountable office building contractor India prevents retrofit shocks, meeting benchmarks expected of commercial high street retail and SCO plaza builders India and every Grade-A corporate office and high-security bank vault contractor.",
  },
  {
    icon: Wrench,
    title: "Lifecycle Asset Durability",
    body: "Commercial plazas absorb heavy footfall, rooftop condensers, and urban dust. Top commercial high street retail and SCO plaza builders India specify corrosion-resistant fasteners, durable lobby stone, and accessible shafts. Likewise, a Grade-A corporate office and high-security bank vault contractor executes robust waterproofing—matching what owners expect from a commercial construction company, SCO construction company, and office building contractor India.",
  },
];

const SCO_BYLAWS_ROWS = [
  {
    parameter: "Ground-Floor Showroom Clear Height",
    guidance: "4.5 m to 6.0 m floor-to-soffit (double-height ready)",
    structuralImpact:
      "A commercial construction company checks slender-column buckling and high-bay bracing so front bays stay open; commercial high street retail and SCO plaza builders India align mezzanine pockets cleanly.",
    ownerBenefit: "Supports flagship leases under an SCO construction company and office building contractor India spec, ready for a Grade-A corporate office and high-security bank vault contractor tenant.",
  },
  {
    parameter: "Column Grid & Frontage Span",
    guidance: "6.0 m × 9.0 m to 8.4 m × 10.5 m rhythmic grid",
    structuralImpact:
      "Every office building contractor India aligns basement bays under showroom columns to cut heavy transfer girders; a commercial construction company optimizes steel tonnage.",
    ownerBenefit: "Lets commercial high street retail and SCO plaza builders India merge adjacent plots, giving an SCO construction company and Grade-A corporate office and high-security bank vault contractor clear bays.",
  },
  {
    parameter: "Setbacks, Arcade & Fire Tender Path",
    guidance: "6.0 m clear perimeter driveway (45-tonne rating)",
    structuralImpact:
      "Podium decks are rated for heavy emergency wheel loads by a Grade-A corporate office and high-security bank vault contractor and commercial construction company.",
    ownerBenefit: "Speeds fire NOC approval for an SCO construction company, office building contractor India, and commercial high street retail and SCO plaza builders India.",
  },
  {
    parameter: "Signage Fascia & Louver Band",
    guidance: "1.2 m continuous structural band above glazing",
    structuralImpact:
      "As a detail-driven commercial construction company, we cast MS anchors and concealed conduits into fascia beams; an office building contractor India shields waterproof joints.",
    ownerBenefit: "Stops random facade drilling for an SCO construction company, commercial high street retail and SCO plaza builders India, and Grade-A corporate office and high-security bank vault contractor.",
  },
  {
    parameter: "Basement Count & Floor-to-Floor",
    guidance: "Double/triple basement, 3.4 m–3.8 m clear height",
    structuralImpact:
      "An office building contractor India models uplift pressure and shoring protection; an SCO construction company coordinates excavation monitoring with neighboring plots.",
    ownerBenefit: "Preserves FAR and parking yield for commercial high street retail and SCO plaza builders India, a commercial construction company, and Grade-A corporate office and high-security bank vault contractor.",
  },
  {
    parameter: "Mezzanine & Live-Load Allowance",
    guidance: "5.0 kN/m² retail; 4.0 kN/m² office; 7.5 kN/m² vault/UPS",
    structuralImpact:
      "Targeted heavy-load zones let a Grade-A corporate office and high-security bank vault contractor support safes and dense servers without retrofitting.",
    ownerBenefit: "Removes steel-jacketing costs across assets by a commercial construction company, SCO construction company, office building contractor India, and commercial high street retail and SCO plaza builders India.",
  },
  {
    parameter: "Upper-Floor Terrace & Breakout Zone",
    guidance: "Permeable pavers over SBS waterproofing + glass rails",
    structuralImpact:
      "Our commercial construction company anchors base-shoes into upturned curbs so railings never pierce membranes; an office building contractor India slopes drains cleanly.",
    ownerBenefit: "Creates café terraces for an SCO construction company, commercial high street retail and SCO plaza builders India, and Grade-A corporate office and high-security bank vault contractor.",
  },
  {
    parameter: "Service Corridor & Freight Access",
    guidance: "Rear goods entry, 2.0 m lane & freight lift",
    structuralImpact:
      "An experienced office building contractor India isolates trash, maintenance, and cash-in-transit routes; a commercial construction company protects marble lobbies.",
    ownerBenefit: "Streamlines back-of-house flow for commercial high street retail and SCO plaza builders India, an SCO construction company, and Grade-A corporate office and high-security bank vault contractor.",
  },
];

const SHOWROOM_CHECKLIST = [
  "Cast recessed channels for frameless spider glazing and door-closer floor springs prior to screed pours so a commercial construction company and commercial high street retail and SCO plaza builders India avoid post-cure chipping.",
  "Provide independent electrical riser shafts per unit with CT metering and earthing pits executed by an SCO construction company and office building contractor India.",
  "Route VRV and chilled-water sleeves through GI puddle flanges above ceiling zones—standard practice for an office building contractor India and Grade-A corporate office and high-security bank vault contractor.",
  "Conceal rolling-shutter hood boxes inside RCC pelmets so streetfronts stay crisp when delivered by commercial high street retail and SCO plaza builders India and a commercial construction company.",
  "Install redundant sump pits and non-return valves across ramp trenches to protect bank lockers built by a Grade-A corporate office and high-security bank vault contractor and SCO construction company.",
  "Deliver laser-leveled ground toppings tuned for heavy stone or large-format showroom tiles across plazas by a commercial construction company, SCO construction company, and office building contractor India.",
];

const OFFICE_EFFICIENCY_CARDS = [
  {
    metric: "Core-to-Carpet Efficiency",
    spec: "Target 72%–78% Net Usable Ratio",
    detail:
      "A sharp commercial construction company consolidates lifts, fire stairs, and wet shafts into a compact core. That boosts rent-roll yield for an SCO construction company, an office building contractor India, commercial high street retail and SCO plaza builders India, and any Grade-A corporate office and high-security bank vault contractor optimizing upper suites.",
  },
  {
    metric: "Raised Access Floor Plenum",
    spec: "150 mm – 300 mm Modular Pedestal Grid",
    detail:
      "Corporate and banking teams require flexible power and fiber routing beneath floors. Commercial high street retail and SCO plaza builders India depress thresholds cleanly, while a Grade-A corporate office and high-security bank vault contractor strengthens UPS slabs—coordinated by a commercial construction company, SCO construction company, and office building contractor India.",
  },
  {
    metric: "VRV / VRF & Chiller Plant Integration",
    spec: "Dual-Header Risers & Acoustic Pads",
    detail:
      "Thermal comfort drives tenant retention. Our commercial construction company compares VRV condensers with central chillers, sizing acoustic plinths and steel dunnage. Early ducting lets an SCO construction company, office building contractor India, commercial high street retail and SCO plaza builders India, and Grade-A corporate office and high-security bank vault contractor hold generous ceiling heights.",
  },
  {
    metric: "DG Backup & Synchronized Power",
    spec: "N+1 Redundant Acoustic Enclosures",
    detail:
      "Zero-downtime branches demand clean power continuity. Experienced commercial high street retail and SCO plaza builders India plan acoustic DG yards and AMF panels, while a Grade-A corporate office and high-security bank vault contractor isolates spring vibration. Reliable backup remains mandatory for any commercial construction company, SCO construction company, and office building contractor India.",
  },
];

const CORPORATE_SYSTEMS_TABLE = [
  {
    system: "Typical Floor-to-Floor Height",
    scout: "3.9 m – 4.2 m (clear 2.9 m+)",
    gradeA: "4.2 m – 4.5 m (deep plenum)",
    note: "A commercial construction company and office building contractor India verify beam depths so HVAC clears sprinklers.",
  },
  {
    system: "Live-Load Structural Capacity",
    scout: "4.0 kN/m² + partitions",
    gradeA: "4.0–5.0 office; 7.5–10.0 vault/server",
    note: "An SCO construction company and Grade-A corporate office and high-security bank vault contractor reinforce heavy zones early.",
  },
  {
    system: "Vertical Transportation",
    scout: "Passenger + service lift",
    gradeA: "Destination banks + fireman lift",
    note: "An office building contractor India and commercial high street retail and SCO plaza builders India keep shafts within +/- 10 mm plumb.",
  },
  {
    system: "Fresh Air & Indoor Air Quality",
    scout: "TFA units per zone",
    gradeA: "MERV-14 / HEPA + CO₂ control",
    note: "Commercial high street retail and SCO plaza builders India and a commercial construction company shield intake louvers from road exhaust.",
  },
  {
    system: "Electrical & Power Redundancy",
    scout: "100% essential backup",
    gradeA: "Dual feed + N+1 DG + busbar",
    note: "A Grade-A corporate office and high-security bank vault contractor and SCO construction company isolate shielded ATM conduits.",
  },
  {
    system: "Fire & Life Safety",
    scout: "Wet riser, sprinklers, signage",
    gradeA: "Addressable panel & stair pressure",
    note: "Our commercial construction company and office building contractor India run full mock hydrant drills before handover.",
  },
];

const VAULT_PROTOCOL_STEPS = [
  {
    step: "01",
    title: "Structural Load Verification & Sub-Slab Base",
    detail:
      "A Grade-A corporate office and high-security bank vault contractor verifies load transfer down to strata before pouring. On our completed HSBC Bank Vault Room in Lajpat Nagar, New Delhi (Raj Wood Interior), surveying, moisture barriers, and grounding came first. A disciplined commercial construction company and SCO construction company never permit differential vault settlement.",
  },
  {
    step: "02",
    title: "Double-Layer Fe500D/Fe550D Rebar Cage",
    detail:
      "Armored banking rooms block intrusion via interlocked steel cages. Our SCO construction company and office building contractor India fabricate dual bar curtains, diagonal shear ties, and welded cross-mesh so no drill lane exists. Commercial high street retail and SCO plaza builders India log every stirrup spacing via pre-pour audits.",
  },
  {
    step: "03",
    title: "Strong-Room Door Frame Plumbness",
    detail:
      "Vault door frames must be braced and laser-aligned prior to concreting. Commercial high street retail and SCO plaza builders India face ultra-tight tolerances where slight bow jams bolts. As a verified Grade-A corporate office and high-security bank vault contractor and commercial construction company, we weld rigid throat struts against hydrostatic pressure.",
  },
  {
    step: "04",
    title: "M40+ Blast & Drill-Resistant Mix Design",
    detail:
      "Our commercial construction company designs batching-plant M40+ mixes with hard angular aggregates and low water-cement ratios for flow around tight cages. That specialty mix lets an SCO construction company, office building contractor India, and Grade-A corporate office and high-security bank vault contractor stop rotary coring and thermal lancing.",
  },
  {
    step: "05",
    title: "Zero-Cold-Joint Continuous Monolithic Pour",
    detail:
      "Cold joints ruin strong-room security. An office building contractor India schedules back-to-back mixers, standby pumps, and vibrator teams for seamless continuous pours. Commercial high street retail and SCO plaza builders India and a Grade-A corporate office and high-security bank vault contractor reject stale concrete trucks at the gate.",
  },
  {
    step: "06",
    title: "Controlled Curing & Non-Destructive Testing",
    detail:
      "A Grade-A corporate office and high-security bank vault contractor maintains moist thermal curing to halt shrinkage cracks. Accredited labs test 7/28-day cubes plus rebound-hammer checks where requested. Once cleared, our commercial construction company and SCO construction company strip forms cleanly for banking fit-out handover.",
  },
];

const FACADE_PERFORMANCE_ROWS = [
  {
    system: "DGU Unitized Curtain Wall",
    uValue: "1.4 – 1.8 W/m²K",
    shgc: "0.24 – 0.34",
    acoustic: "38 – 42 dB STC",
    idealFor: "Flagship towers by a commercial construction company and Grade-A corporate office and high-security bank vault contractor.",
  },
  {
    system: "Semi-Unitized Structural Glazing",
    uValue: "1.7 – 2.2 W/m²K",
    shgc: "0.28 – 0.38",
    acoustic: "34 – 38 dB STC",
    idealFor: "Mid-rise plazas where an SCO construction company and office building contractor India balance crisp lines with speed.",
  },
  {
    system: "FR-Grade 4 mm ACP Cladding (PVDF)",
    uValue: "Ventilated Rainscreen",
    shgc: "High Reflectance",
    acoustic: "28 – 32 dB",
    idealFor: "Signage fascias and fins detailed by an office building contractor India and commercial high street retail and SCO plaza builders India.",
  },
  {
    system: "Laminated Acoustic Storefront Glass",
    uValue: "2.8 – 3.4 W/m²K",
    shgc: "0.45 – 0.58",
    acoustic: "36 – 40 dB STC",
    idealFor: "Double-height displays built by commercial high street retail and SCO plaza builders India and an SCO construction company.",
  },
  {
    system: "Dry-Clad Sintered Stone / Granite",
    uValue: "Thermal Break Cavity",
    shgc: "Low Heat Gain",
    acoustic: "40+ dB STC",
    idealFor: "Podium bases and banking halls by a Grade-A corporate office and high-security bank vault contractor and commercial construction company.",
  },
  {
    system: "Perforated Aluminium Sun-Breakers",
    uValue: "External Shading",
    shgc: "Up to 45% Glare Cut",
    acoustic: "Service Screen",
    idealFor: "Concealing condensers for a commercial construction company, SCO construction company, and office building contractor India.",
  },
];

const PARKING_EV_SPECS = [
  {
    zone: "Primary Vehicle Ramp Gradient",
    spec: "1:10 Standard (1:8 Max w/ Transitions)",
    engineeringNote:
      "Every SCO construction company and commercial construction company builds 3.0 m transition aprons at crests so low sedans never scrape bumpers.",
  },
  {
    zone: "Ramp Width & Turning Radii",
    spec: "3.6 m One-Way / 6.0 m Two-Way",
    engineeringNote:
      "An office building contractor India and commercial high street retail and SCO plaza builders India verify SUV swept-path radii before locking walls.",
  },
  {
    zone: "EV Charging Electrical Readiness",
    spec: "Dedicated Sub-Main Tray & Load Balancing",
    engineeringNote:
      "Commercial high street retail and SCO plaza builders India and a Grade-A corporate office and high-security bank vault contractor install oversized trays for future 7.4–60 kW EV units.",
  },
  {
    zone: "Smoke Extraction & Jet-Fan Ventilation",
    spec: "6 ACH Normal / 12 ACH Fire-Mode",
    engineeringNote:
      "A Grade-A corporate office and high-security bank vault contractor and office building contractor India mount axial jet fans to prevent CO pockets.",
  },
  {
    zone: "Floor Topping & Wayfinding",
    spec: "Hardener + High-Build Epoxy Coating",
    engineeringNote:
      "Applying FM2 lessons (LM Steel, Ghaziabad), our commercial construction company and SCO construction company seal slabs against oil and dusting.",
  },
  {
    zone: "Basement Waterproofing & Sump Pumps",
    spec: "Crystalline Mix + Membrane + Dual Pumps",
    engineeringNote:
      "Proactive negative-side sealing keeps bays dry for an SCO construction company, office building contractor India, and commercial high street retail and SCO plaza builders India.",
  },
];

const REAL_PROOF_PROJECTS = [
  {
    title: "HSBC Bank Vault Room",
    location: "Lajpat Nagar, New Delhi",
    client: "Raj Wood Interior",
    status: "Completed",
    summary:
      "Monolithic strong-room execution proving real credentials as a Grade-A corporate office and high-security bank vault contractor and commercial construction company: dense cages, frame alignment, and zero-cold-joint pours.",
  },
  {
    title: "The Grand Dreams (GD Hotel)",
    location: "Kapashera, New Delhi",
    client: "AroraCrest Holdings",
    status: "Ongoing",
    summary:
      "Luxury hospitality and banquet execution showing multi-floor RCC, heavy MEP, and facade sequencing expected from an SCO construction company and office building contractor India.",
  },
  {
    title: "Warehouse FM2 Flooring & Polish",
    location: "Ghaziabad, Uttar Pradesh",
    client: "LM Steel",
    status: "Completed",
    summary:
      "Laser-guided superflat slab execution proving floor-tolerance control for commercial high street retail and SCO plaza builders India and an office building contractor India.",
  },
  {
    title: "Seth MR Jaipuriya School Civil & Plumbing",
    location: "Gomati Nagar, Lucknow",
    client: "Raj Wood Interior",
    status: "Completed",
    summary:
      "Institutional civil and plumbing handover proving schedule discipline transferable to any commercial construction company, SCO construction company, and Grade-A corporate office and high-security bank vault contractor.",
  },
];

const COMMERCIAL_FAQS = [
  {
    q: "What distinguishes a specialist commercial construction company from a general builder?",
    a: "A specialist commercial construction company engineers column-free spans, heavy live loads, pressurized NBC 2016 escapes, wind-rated curtain walls, and metered MEP. An SCO construction company and office building contractor India also manage deep basement retention and landlord-tenant fit-out interfaces seamlessly.",
  },
  {
    q: "How does an SCO construction company balance ground retail with upper offices?",
    a: "An SCO construction company aligns one rhythmic grid serving basement parking, double-height storefronts, and divisible offices above. Coordinated signage bands and rear lanes help commercial high street retail and SCO plaza builders India and a commercial construction company protect tenant flexibility.",
  },
  {
    q: "Why hire one office building contractor India for shell, core, and MEP?",
    a: "One accountable office building contractor India eliminates clashes between civil, glazing, HVAC, and fire trades. Unified BIM checks cast sleeves cleanly the first time—keeping a commercial construction company, SCO construction company, and Grade-A corporate office and high-security bank vault contractor on schedule.",
  },
  {
    q: "How are Grade-A offices built for lower Total Cost of Ownership?",
    a: "A Grade-A corporate office and high-security bank vault contractor specifies low-U DGU glass, thermal-break framing, reflective roofs, and right-sized VRV/chiller plants. Commercial high street retail and SCO plaza builders India lower solar gain early, permanently curbing electricity bills for tenants.",
  },
  {
    q: "What steps make a bank vault room blast- and drill-resistant?",
    a: "A Grade-A corporate office and high-security bank vault contractor builds dual Fe500D/Fe550D cages, angular-aggregate M40+ mixes, braced armored door frames, and continuous zero-cold-joint pours. Our completed HSBC Bank Vault Room proves the discipline of a true commercial construction company.",
  },
  {
    q: "Can an existing shell be retrofitted for a banking branch or vault?",
    a: "Yes, after an office building contractor India verifies foundation reserves and slab shear capacity. A commercial construction company or Grade-A corporate office and high-security bank vault contractor may install steel transfer frames or micro-piles before casting the monolithic vault shell.",
  },
  {
    q: "How should ACP cladding and curtain walls be tested pre-handover?",
    a: "Every SCO construction company mandates hose-spray water tests, silicone adhesion pull checks, and torque audits. Commercial high street retail and SCO plaza builders India and an office building contractor India verify FR-grade ACP core certificates to meet NBC 2016 and insurance rules.",
  },
  {
    q: "What EV readiness belongs in basement core construction?",
    a: "An office building contractor India installs dedicated riser trays, marked feeder sleeves, earthing continuity, load-balanced panels, and fire blankets. Preparing early lets commercial high street retail and SCO plaza builders India and a commercial construction company avoid post-handover slab coring.",
  },
  {
    q: "How does Aamira govern site safety across dense high-street plots?",
    a: "Our 50+ permanent team under Mr. Manish Kumar Rai enforces PPE, barricading, dust chutes, and cube testing. That EHS rigor spans every SCO construction company site, office building contractor India mandate, and Grade-A corporate office and high-security bank vault contractor project.",
  },
  {
    q: "Do you deliver commercial projects outside Delhi NCR?",
    a: "Yes. From Gurugram HQ, our commercial construction company mobilizes across North, East, Central, West, and South India—active in Delhi, Ghaziabad, Faridabad, Lucknow, Aurangabad, Dehri-on-Son, and Gopalganj for commercial high street retail and SCO plaza builders India and banking mandates.",
  },
  {
    q: "What contract models serve landowners and corporate developers?",
    a: "An institutional office building contractor India like Aamira supports Turnkey Design & Build EPC, item-rate BOQ, PMC, and landowner joint ventures—aligning milestones cleanly for an SCO construction company, commercial construction company, and Grade-A corporate office and high-security bank vault contractor.",
  },
  {
    q: "How do clients initiate feasibility checks or tender bids?",
    a: "Send plot specs, bylaws, or bank vault briefs to our Gurugram desk. Whether seeking commercial high street retail and SCO plaza builders India, a Grade-A corporate office and high-security bank vault contractor, or an SCO construction company, we reply within one business day.",
  },
];

const DELIVERY_STAGES = [
  {
    phase: "Phase 01",
    title: "Plot Audit, Soil Test & Bylaw Mapping",
    copy: "Our commercial construction company opens with boreholes, boundary surveys, and FAR checks so an SCO construction company never hits hidden water-table surprises.",
  },
  {
    phase: "Phase 02",
    title: "Structural Value Engineering & BIM Clash Check",
    copy: "An office building contractor India runs unified RCC, steel, glazing, and MEP modeling so commercial high street retail and SCO plaza builders India avoid beam collisions.",
  },
  {
    phase: "Phase 03",
    title: "Deep Excavation, Shoring & Basement Shell",
    copy: "A disciplined office building contractor India sequences soldier piles, dewatering, rafts, and crystalline waterproofing before rising for any Grade-A corporate office and high-security bank vault contractor.",
  },
  {
    phase: "Phase 04",
    title: "Superstructure, Double-Height Bays & Vault Cores",
    copy: "Commercial high street retail and SCO plaza builders India drive fast floor cycles and zero-cold-joint vault pours audited by our commercial construction company QA team.",
  },
  {
    phase: "Phase 05",
    title: "Envelope Glazing, ACP Cladding & MEP First-Fix",
    copy: "While a Grade-A corporate office and high-security bank vault contractor fits armored frames, an SCO construction company closes the weather envelope with water-tested facades.",
  },
  {
    phase: "Phase 06",
    title: "Commissioning, Fire Drills & Handover Dossier",
    copy: "Our commercial construction company compiles as-built drawings, NDT vault reports, and pump curves—closing every office building contractor India and commercial high street retail and SCO plaza builders India scope cleanly.",
  },
];

const MEP_COORDINATION_CHECKLIST = [
  {
    discipline: "Electrical Power & Metering",
    standard: "IS 732 / IEC 61439 LT Panels",
    detail:
      "Separate landlord panels, busducts, and metering rooms simplify billing delivered by an SCO construction company and commercial construction company.",
  },
  {
    discipline: "HVAC & Smoke Control",
    standard: "ASHRAE / ISHRAE + NBC 2016",
    detail:
      "An office building contractor India aligns cooling towers, risers, and fire dampers across retail plazas built by commercial high street retail and SCO plaza builders India.",
  },
  {
    discipline: "Fire Hydrant & Sprinkler Loops",
    standard: "IS 15105 / IS 3844 Wet Risers",
    detail:
      "Commercial high street retail and SCO plaza builders India pressure-test risers, sprinklers, and fire tanks before an SCO construction company closes ceilings.",
  },
  {
    discipline: "Plumbing, STP & Rainwater Harvesting",
    standard: "NBC 2016 Dual-Flush Loops",
    detail:
      "A Grade-A corporate office and high-security bank vault contractor and commercial construction company isolate greywater lines, café grease traps, and recharge pits.",
  },
  {
    discipline: "Low-Voltage, CCTV & Access Control",
    standard: "Cat6A / Fiber Conduits",
    detail:
      "Concealed trays carry seismic vault sensors, biometrics, and ANPR barriers expected from a Grade-A corporate office and high-security bank vault contractor and office building contractor India.",
  },
  {
    discipline: "Lightning Protection & Earthing",
    standard: "IS/IEC 62305 + IS 3043 Pits",
    detail:
      "Dedicated earth pits shield solar inverters, ATMs, lifts, and IT racks built by an SCO construction company, commercial construction company, and office building contractor India.",
  },
];

const MATERIAL_QA_MATRIX = [
  {
    material: "Structural Concrete (M25–M40+)",
    test: "Slump check, 7/28-day cubes & NDT",
    frequency: "Every pour & batch lot",
    note: "Verified on every office building contractor India pour and continuous Grade-A corporate office and high-security bank vault contractor vault cast.",
  },
  {
    material: "Reinforcement Steel (Fe500D/Fe550D)",
    test: "MTC, bend/rebend & tensile elongation",
    frequency: "Every heat number / lot",
    note: "Commercial high street retail and SCO plaza builders India and a commercial construction company store bars elevated off damp soil.",
  },
  {
    material: "Curtain-Wall Glass & ACP Panels",
    test: "IGU dew-point, FR-core & spray check",
    frequency: "Mockup + 10% bay audit",
    note: "A Grade-A corporate office and high-security bank vault contractor and SCO construction company audit every structural silicone joint.",
  },
  {
    material: "Waterproofing Membranes & Sealants",
    test: "Moisture check, lap audit & 72-hr ponding",
    frequency: "100% of basements & roofs",
    note: "Dry subterranean seams protect interiors delivered by a commercial construction company and office building contractor India.",
  },
  {
    material: "Fire Doors & Hardware",
    test: "2-hr rating tag, panic bar & seal check",
    frequency: "100% of stairs & vaults",
    note: "An SCO construction company and Grade-A corporate office and high-security bank vault contractor match grouting to certified assemblies.",
  },
  {
    material: "Stone, Tiles & Floor Hardeners",
    test: "Absorption, shade & flatness check",
    frequency: "Per lot & showroom bay",
    note: "Lobbies by commercial high street retail and SCO plaza builders India and an office building contractor India stay crisp and lippage-free.",
  },
];

const COMMERCIAL_RISK_CONTROLS = [
  {
    risk: "Cold Joints in Heavy Vault & Raft Pours",
    mitigation:
      "Commercial high street retail and SCO plaza builders India lock dual batching plants and standby pumps before a Grade-A corporate office and high-security bank vault contractor authorizes pours.",
  },
  {
    risk: "Neighboring Plot Settlement",
    mitigation:
      "A Grade-A corporate office and high-security bank vault contractor and commercial construction company track tiltmeters and crack gauges beside deep pits.",
  },
  {
    risk: "Facade Glare, Leakage & Heat Gain",
    mitigation:
      "Our commercial construction company and SCO construction company tune SHGC coatings and recessed mullions before ordering glazing extrusions.",
  },
  {
    risk: "MEP Clash Delays & Rework",
    mitigation:
      "Early shaft freezing helps an SCO construction company and office building contractor India avoid core-cutting post-tensioned beams.",
  },
  {
    risk: "Fire NOC Rejection at Handover",
    mitigation:
      "An office building contractor India and commercial high street retail and SCO plaza builders India audit stair widths and hydrant flows progressively.",
  },
  {
    risk: "Post-Handover Waterproofing Failures",
    mitigation:
      "Documented ponding logs keep roofs dry across projects by commercial high street retail and SCO plaza builders India, a commercial construction company, and an SCO construction company.",
  },
];

export default function CommercialHighStreetsPage() {
  const breadcrumbs = breadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Our Services", path: "/our-services" },
    { name: "Commercial High Streets & SCO Plazas", path: PAGE_PATH },
  ]);

  const serviceSchema = serviceJsonLd({
    name: "Commercial High Streets, SCO Plazas, Grade-A Offices & Bank Vault Construction",
    description:
      "Turnkey commercial construction company and SCO construction company in India delivering high-street retail plazas, Grade-A corporate offices, and M40+ high-security bank vaults.",
    path: PAGE_PATH,
    image: PAGE_IMAGE,
    category: "Commercial Construction & Corporate Infrastructure",
    keywords: [
      "commercial construction company",
      "SCO construction company",
      "office building contractor India",
      "commercial high street retail and SCO plaza builders India",
      "Grade-A corporate office and high-security bank vault contractor",
    ],
  });

  const faqSchema = faqJsonLd(
    COMMERCIAL_FAQS.map((item) => ({ question: item.q, answer: item.a }))
  );

  return (
    <main className="min-h-screen bg-[#f8f7f3] text-[#0f172a]">
      <JsonLd data={[breadcrumbs, serviceSchema, faqSchema]} />

      {/* 1. CREAM-AND-GOLD ARCHITECTURAL HERO WITH SIDE DOSSIER CARD */}
      <section className="relative overflow-hidden border-b border-[#e2dfd7] bg-[#f8f7f3] pb-14 pt-24 sm:pb-20 sm:pt-32">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-45"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(11,34,73,0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(11,34,73,0.045) 1px, transparent 1px)",
            backgroundSize: "44px 44px",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-0 top-0 h-[460px] w-[460px] rounded-full bg-[#d4af37]/12 blur-3xl"
        />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex flex-wrap items-center gap-2 text-xs font-medium text-slate-600"
          >
            <Link href="/" className="hover:text-[#0b2249]">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-[#9a6e04]" />
            <Link href="/our-services" className="hover:text-[#0b2249]">
              Our Services
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-[#9a6e04]" />
            <span className="font-semibold text-[#0b2249]">
              Commercial High Streets &amp; SCO Plazas
            </span>
          </nav>

          <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="space-y-5 lg:col-span-7">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#d4af37]/60 bg-white px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#9a6e04] shadow-sm">
                <Sparkles className="h-3.5 w-3.5 text-[#d4af37]" />
                Showroom Facade &amp; Vault Engineering Dossier
              </span>

              <h1 className="font-display text-3xl font-bold leading-[1.12] tracking-tight text-[#0b2249] sm:text-5xl lg:text-[3.35rem]">
                Commercial High Streets, SCO Plazas &amp;{" "}
                <span className="text-[#9a6e04]">Grade-A Offices</span> Built for
                Generational Yield
              </h1>

              <p className="max-w-2xl text-sm leading-relaxed text-slate-700 sm:text-base">
                As an execution-led commercial construction company{" "}
                headquartered in Gurugram, Aamira Infraventure Private Limited
                engineers high-visibility streetfront retail blocks, corporate
                headquarters, and fortified banking strong rooms across India.
                Whether appointed as your turnkey{" "}
                SCO construction company or specialized{" "}
                office building contractor India, our 50+ member
                permanent workforce unites architectural discipline with strict
                IS-code structural accountability.
              </p>

              <p className="max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
                Few commercial high street retail and SCO plaza builders India{" "}
                also carry proven credentials as a{" "}
                Grade-A corporate office and high-security bank vault contractor.
                Backed by real completed execution including the HSBC Bank Vault
                Room in Lajpat Nagar, New Delhi, we bridge double-height retail
                elegance and zero-cold-joint monolithic security inside one
                single-point delivery platform.
              </p>

              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href="#consultation-desk"
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-[#0b2249] px-6 text-xs font-bold uppercase tracking-wider text-white shadow-lg shadow-[#0b2249]/20 transition-transform hover:scale-[1.02] hover:bg-[#163870] sm:h-12 sm:text-sm"
                >
                  Request Commercial Dossier
                  <ArrowRight className="h-4 w-4 text-[#e6c86b]" />
                </a>
                <a
                  href={COMPANY.phoneHref}
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-[#d4af37] bg-white px-6 text-xs font-bold text-[#0b2249] transition-colors hover:bg-[#fffaf0] sm:h-12 sm:text-sm"
                >
                  <Phone className="h-4 w-4 text-[#9a6e04]" />
                  {COMPANY.phoneDisplay}
                </a>
              </div>

              <div className="grid gap-3 pt-4 sm:grid-cols-3">
                <div className="rounded-xl border border-[#e2dfd7] bg-white p-3.5 shadow-sm">
                  <div className="text-[10px] font-bold uppercase tracking-widest text-[#9a6e04]">
                    Heritage &amp; CIN
                  </div>
                  <div className="mt-1 text-sm font-bold text-[#0b2249]">
                    Est. 2018 (Legacy)
                  </div>
                  <div className="mt-0.5 text-[11px] text-slate-600">
                    {COMPANY.cin}
                  </div>
                </div>
                <div className="rounded-xl border border-[#e2dfd7] bg-white p-3.5 shadow-sm">
                  <div className="text-[10px] font-bold uppercase tracking-widest text-[#9a6e04]">
                    Field Strength
                  </div>
                  <div className="mt-1 text-sm font-bold text-[#0b2249]">
                    50+ Permanent Team
                  </div>
                  <div className="mt-0.5 text-[11px] text-slate-600">
                    Led by Mr. Manish Kumar Rai
                  </div>
                </div>
                <div className="rounded-xl border border-[#e2dfd7] bg-white p-3.5 shadow-sm">
                  <div className="text-[10px] font-bold uppercase tracking-widest text-[#9a6e04]">
                    Vault Credential
                  </div>
                  <div className="mt-1 text-sm font-bold text-[#0b2249]">
                    HSBC Bank Vault
                  </div>
                  <div className="mt-0.5 text-[11px] text-slate-600">
                    Lajpat Nagar, New Delhi
                  </div>
                </div>
              </div>
            </div>

            {/* Side Architectural Dossier Card */}
            <aside className="lg:col-span-5">
              <div className="overflow-hidden rounded-3xl border border-[#d4af37]/45 bg-[#061124] text-white shadow-2xl">
                <div className="relative h-60 sm:h-72">
                  <ArchitecturalFrame
                    src={PAGE_IMAGE}
                    alt="Modern commercial high street SCO plaza with double-height glazed showrooms and corporate offices"
                    priority
                    className="h-full w-full"
                    sizes="(max-width: 1024px) 100vw, 40vw"
                  />
                  <div className="card-scrim absolute inset-0" />
                  <div className="absolute inset-x-0 bottom-0 p-5">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#d4af37]/50 bg-[#061124]/80 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-widest text-[#e6c86b]">
                      <Compass className="h-3 w-3" />
                      Dossier File • CHS-2026
                    </span>
                    <div className="mt-2 font-display text-lg font-semibold text-white">
                      Showroom &amp; Strong-Room Technical Brief
                    </div>
                  </div>
                </div>

                <div className="space-y-3 p-5 sm:p-6">
                  {DOSSIER_SPECS.map((item) => (
                    <div
                      key={item.code}
                      className="flex items-start justify-between gap-4 border-b border-white/10 pb-3 last:border-b-0 last:pb-0"
                    >
                      <div>
                        <div className="text-[10px] font-bold uppercase tracking-widest text-[#e6c86b]">
                          {item.code} • {item.label}
                        </div>
                        <div className="mt-0.5 text-xs leading-relaxed text-slate-200 sm:text-sm">
                          {item.value}
                        </div>
                      </div>
                    </div>
                  ))}
                  <div className="mt-2 rounded-xl border border-[#d4af37]/30 bg-[#0b2249]/80 p-3.5 text-xs leading-relaxed text-slate-300">
                    Direct engineering desk for{" "}
                    
                      commercial construction company
                    {" "}
                    tenders,{" "}
                    
                      SCO construction company
                    {" "}
                    feasibility checks, and{" "}
                    
                      office building contractor India
                    {" "}
                    mandates across Delhi NCR and Pan-India corridors.
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <GoldSwooshDivider />

      {/* 2. EXECUTIVE OVERVIEW & COMMERCIAL PILLARS */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <GsapReveal className="max-w-4xl space-y-4">
          <span className="inline-block rounded-full border border-[#d4af37]/50 bg-white px-3 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#9a6e04]">
            01 • Architectural Vision &amp; Urban Performance
          </span>
          <h2 className="font-display text-2xl font-bold text-[#0b2249] sm:text-4xl">
            Why Modern High-Street Assets Demand Integrated Civil, Facade &amp;
            Security Engineering
          </h2>
          <p className="text-sm leading-relaxed text-slate-700 sm:text-base">
            Street-facing retail plazas and boutique corporate headquarters sit at
            the most unforgiving intersection of urban real estate: they must
            attract aspirational brands with clean glass frontages while
            sustaining decades of intensive daily occupancy underneath. Engaging a
            proven commercial construction company from feasibility stage ensures
            structural grids, basement ramps, and utility shafts reinforce rather
            than constrain tenant layouts. At Aamira Infraventure, our role as an
            SCO construction company begins long before pouring concrete—it starts
            with understanding how anchor retailers, banks, cafes, and corporate
            tenants actually monetize every metre of frontage.
          </p>
          <p className="text-sm leading-relaxed text-slate-700 sm:text-base">
            Across rapidly expanding NCR sectors, state capitals, and tier-two
            business districts, landlords increasingly replace fragmented trade
            subcontracting with a single accountable office building contractor
            India. When separate vendors handle civil frames, structural glazing,
            chiller piping, and strong-room concreting, misaligned embeds cause
            delays that push grand-opening dates back by months. Integrated
            commercial high street retail and SCO plaza builders India eliminate
            those interface blind spots by issuing unified shop drawings and
            owning every milestone from soil testing to occupancy filing. Even
            more critically, partnering with a verified Grade-A corporate office
            and high-security bank vault contractor gives developers unmatched
            confidence whenever national banks or institutional tenants demand
            specialized heavy-load or armored bays on short fit-out timelines.
          </p>
          <p className="text-sm leading-relaxed text-slate-700 sm:text-base">
            Evolved from MR Infratech Projects (established in 2018) and led by
            Founder &amp; Director Mr. Manish Kumar Rai with over 14 years of
            hands-on civil and PEB leadership, Aamira Infraventure Private Limited
            operates out of SF-328, Tower A, Ansal's Corporate Plaza, Palam Vihar, Gurugram, Haryana. Our
            commercial construction company brings permanent site engineers,
            quantity surveyors, and EHS officers rather than transient labor
            brokers, ensuring consistent quality across North, East, Central, and
            West India. That steady supervision culture defines how our SCO
            construction company delivers crisp plumb lines, watertight podiums,
            and energy-smart facades across every corridor.
          </p>
        </GsapReveal>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {OVERVIEW_PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <article
                key={pillar.title}
                className="rounded-2xl border border-[#e2dfd7] bg-white p-6 shadow-sm transition-shadow hover:shadow-md sm:p-7"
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
            In practice, an office building contractor India measures value by
            total cost of ownership rather than cheapest initial tender rates.
            Superior expansion joints, corrosion-resistant fasteners, and tested
            basement admixtures cut lifecycle repainting. Those priorities
            separate disciplined commercial high street retail and SCO plaza
            builders India from speculators and anchor our standing as a
            commercial construction company, SCO construction company, and
            Grade-A corporate office and high-security bank vault contractor.
          </p>
          <p className="mt-3 text-sm leading-relaxed text-slate-700">
            Across multi-tenant campuses, a commercial construction company and
            SCO construction company streamline leasing turnarounds when an
            office building contractor India embeds plug-and-play risers. That
            discipline defines commercial high street retail and SCO plaza
            builders India and every Grade-A corporate office and high-security
            bank vault contractor.
          </p>
          <p className="mt-3 text-sm leading-relaxed text-slate-700">
            Institutional landlords evaluating commercial high street retail and
            SCO plaza builders India alongside a Grade-A corporate office and
            high-security bank vault contractor also demand clear handover logs,
            calibrated facade drainage channels, and dedicated fire-alarm zones
            so anchor tenants open on schedule.
          </p>
          <p className="mt-3 text-sm leading-relaxed text-slate-700">
            From basement waterproofing to rooftop solar dunnage, commercial high
            street retail and SCO plaza builders India and every Grade-A
            corporate office and high-security bank vault contractor protect long-
            term capital by testing every seam before tenant fit-outs start.
          </p>
        </div>
      </section>

      {/* 3. SCO PLOT DEVELOPMENT BYLAWS & DOUBLE-HEIGHT SHOWROOM GRID TABLE */}
      <section className="border-y border-[#e2dfd7] bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <GsapReveal className="max-w-4xl space-y-3">
            <span className="inline-block rounded-full border border-[#d4af37]/50 bg-[#f8f7f3] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#9a6e04]">
              02 • SCO Plot Development Bylaws &amp; Showroom Grids
            </span>
            <h2 className="font-display text-2xl font-bold text-[#0b2249] sm:text-4xl">
              Architectural Bylaws &amp; Double-Height Showroom Grid Matrix
            </h2>
            <p className="text-sm leading-relaxed text-slate-700 sm:text-base">
              Shop-cum-Office (SCO) developments across Haryana, Delhi NCR, Punjab,
              and emerging state corridors reward strict geometric planning. Every
              commercial construction company working on plotted commercial belts
              must respect uniform municipal elevation controls, arcade walkways,
              and structural party-wall alignments. Below is the engineering grid
              framework used by our SCO construction company to harmonize basement
              parking, double-height retail visibility, and flexible upper-floor
              office suites.
            </p>
            <p className="text-sm leading-relaxed text-slate-700 sm:text-base">
              When an experienced office building contractor India optimizes
              structural bays early, owners avoid awkward corner columns blocking
              display windows or restricting vehicle entry below. The table below
              translates planning bylaws directly into slab design, reinforcement
              loads, and day-one leasing advantages for commercial high street
              retail and SCO plaza builders India—including provisions for anchor
              banking units overseen by a Grade-A corporate office and high-security
              bank vault contractor.
            </p>
          </GsapReveal>

          <div className="mt-8 overflow-x-auto rounded-2xl border border-[#e2dfd7] shadow-sm">
            <table className="min-w-[820px] w-full border-collapse text-left text-sm">
              <thead className="bg-[#0b2249] text-white">
                <tr>
                  <th className="px-5 py-4 font-display text-xs uppercase tracking-wider text-[#e6c86b]">
                    Bylaw / Grid Parameter
                  </th>
                  <th className="px-5 py-4 font-display text-xs uppercase tracking-wider text-[#e6c86b]">
                    Typical Target Benchmark
                  </th>
                  <th className="px-5 py-4 font-display text-xs uppercase tracking-wider text-[#e6c86b]">
                    Structural &amp; Site Execution Impact
                  </th>
                  <th className="px-5 py-4 font-display text-xs uppercase tracking-wider text-[#e6c86b]">
                    Commercial Asset Benefit
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e2dfd7] bg-white">
                {SCO_BYLAWS_ROWS.map((row, idx) => (
                  <tr
                    key={row.parameter}
                    className={idx % 2 === 1 ? "bg-[#f8f7f3]/70" : "bg-white"}
                  >
                    <td className="px-5 py-4 font-semibold text-[#0b2249] align-top">
                      {row.parameter}
                    </td>
                    <td className="px-5 py-4 font-medium text-[#9a6e04] align-top">
                      {row.guidance}
                    </td>
                    <td className="px-5 py-4 text-slate-700 leading-relaxed align-top">
                      {row.structuralImpact}
                    </td>
                    <td className="px-5 py-4 text-slate-600 leading-relaxed align-top">
                      {row.ownerBenefit}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-10 grid gap-8 lg:grid-cols-12">
            <div className="rounded-2xl border border-[#e2dfd7] bg-[#f8f7f3] p-6 sm:p-8 lg:col-span-7">
              <h3 className="font-display text-xl font-bold text-[#0b2249]">
                Double-Height Showroom Detailing Checklist
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Before releasing shuttering for ground-floor showroom pours, our
                field supervisors verify these six commercial detailing gates:
              </p>
              <ul className="mt-5 space-y-3">
                {SHOWROOM_CHECKLIST.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-slate-700">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#9a6e04]" />
                    <span className="leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-[#0b2249]/15 bg-[#061124] p-6 text-white sm:p-8 lg:col-span-5">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#d4af37]/40 bg-[#d4af37]/10 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-[#e6c86b]">
                Plot Consolidation Strategy
              </span>
              <h3 className="mt-3 font-display text-xl font-bold text-white">
                Twin-Plot &amp; Corner SCO Structural Flexibility
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                Many investors acquire adjacent SCO plots intending to lease them
                individually today and merge them for a flagship bank, showroom, or
                corporate branch tomorrow. A forward-thinking commercial
                construction company details knock-out slab zones, non-load-bearing
                AAC block party walls, and shared drainage headers so alterations
                never compromise lateral seismic stability.
              </p>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                Equally important, an experienced SCO construction company aligns
                staircase landings and lift lobbies along the quieter side edge so
                corner glazing wraps cleanly around two streets. That geometry is
                exactly what an office building contractor India prioritizes when
                maximizing brand signage exposure, and it allows commercial high
                street retail and SCO plaza builders India to attract premium
                anchor tenants quickly. Where vault installations or server cores
                are anticipated on ground or lower-ground levels, a Grade-A
                corporate office and high-security bank vault contractor stubs
                extra dowel bars and conduit sleeves inside the initial plinth pour
                for seamless expansion.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. GRADE-A CORPORATE FLOOR-PLATE EFFICIENCY GUIDE */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <GsapReveal className="max-w-4xl space-y-3">
          <span className="inline-block rounded-full border border-[#d4af37]/50 bg-white px-3 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#9a6e04]">
            03 • Grade-A Corporate Floor-Plate Engineering
          </span>
          <h2 className="font-display text-2xl font-bold text-[#0b2249] sm:text-4xl">
            Maximizing Net Usable Space, Comfort &amp; Power Resilience
          </h2>
          <p className="text-sm leading-relaxed text-slate-700 sm:text-base">
            Corporate tenants evaluate commercial buildings on hard operational
            metrics: core-to-carpet efficiency, natural daylight depth, raised
            floor flexibility, reliable air-conditioning, and uninterrupted power
            backup. A disciplined commercial construction company designs floor
            plates where structural depth and mechanical distribution occupy the
            slimmest possible vertical envelope. Working alongside an accountable
            SCO construction company ensures even boutique multi-story office
            blocks compete effectively against institutional IT parks.
          </p>
          <p className="text-sm leading-relaxed text-slate-700 sm:text-base">
            Whether a developer builds a standalone headquarters or leases upper
            levels above retail bays, hiring an office building contractor India
            skilled in HVAC zoning, raised access flooring, and synchronized DG
            yards protects long-term occupancy. Below, we outline the four
            efficiency levers used by commercial high street retail and SCO plaza
            builders India—paired with the technical benchmark sheet trusted by a
            Grade-A corporate office and high-security bank vault contractor.
          </p>
        </GsapReveal>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {OFFICE_EFFICIENCY_CARDS.map((card) => (
            <div
              key={card.metric}
              className="rounded-2xl border border-[#e2dfd7] bg-white p-6 shadow-sm sm:p-7"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-display text-lg font-bold text-[#0b2249]">
                  {card.metric}
                </h3>
                <span className="rounded-full bg-[#0b2249]/6 px-3 py-1 text-[11px] font-bold text-[#9a6e04]">
                  {card.spec}
                </span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-slate-700">
                {card.detail}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-10 overflow-x-auto rounded-2xl border border-[#e2dfd7] bg-white shadow-sm">
          <table className="min-w-[780px] w-full border-collapse text-left text-sm">
            <thead className="bg-[#061124] text-white">
              <tr>
                <th className="px-5 py-4 font-display text-xs uppercase tracking-wider text-[#e6c86b]">
                  Building System
                </th>
                <th className="px-5 py-4 font-display text-xs uppercase tracking-wider text-[#e6c86b]">
                  Boutique SCO Upper Offices
                </th>
                <th className="px-5 py-4 font-display text-xs uppercase tracking-wider text-[#e6c86b]">
                  Grade-A Corporate Floor Plate
                </th>
                <th className="px-5 py-4 font-display text-xs uppercase tracking-wider text-[#e6c86b]">
                  Engineering Verification Note
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#e2dfd7]">
              {CORPORATE_SYSTEMS_TABLE.map((row, idx) => (
                <tr
                  key={row.system}
                  className={idx % 2 === 1 ? "bg-[#f8f7f3]/75" : "bg-white"}
                >
                  <td className="px-5 py-4 font-semibold text-[#0b2249] align-top">
                    {row.system}
                  </td>
                  <td className="px-5 py-4 text-slate-700 align-top">
                    {row.scout}
                  </td>
                  <td className="px-5 py-4 font-medium text-[#0b2249] align-top">
                    {row.gradeA}
                  </td>
                  <td className="px-5 py-4 text-slate-600 leading-relaxed align-top">
                    {row.note}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          <div className="rounded-2xl border border-[#e2dfd7] bg-[#f8f7f3] p-5">
            <Cpu className="h-5 w-5 text-[#9a6e04]" />
            <h4 className="mt-3 font-display text-base font-bold text-[#0b2249]">
              BMS-Ready Metering &amp; Controls
            </h4>
            <p className="mt-2 text-xs leading-relaxed text-slate-700 sm:text-sm">
              A sharp commercial construction company installs Modbus power
              analyzers, chiller BTU meters, and relay cabinets for commercial
              high street retail and SCO plaza builders India and every Grade-A
              corporate office and high-security bank vault contractor site.
            </p>
          </div>
          <div className="rounded-2xl border border-[#e2dfd7] bg-[#f8f7f3] p-5">
            <Zap className="h-5 w-5 text-[#9a6e04]" />
            <h4 className="mt-3 font-display text-base font-bold text-[#0b2249]">
              Dedicated UPS &amp; Server Floors
            </h4>
            <p className="mt-2 text-xs leading-relaxed text-slate-700 sm:text-sm">
              Every SCO construction company serving corporate branches isolates
              battery ventilation, gas suppression, and anti-static raised floors
              required by a Grade-A corporate office and high-security bank vault
              contractor.
            </p>
          </div>
          <div className="rounded-2xl border border-[#e2dfd7] bg-[#f8f7f3] p-5">
            <SunMedium className="h-5 w-5 text-[#9a6e04]" />
            <h4 className="mt-3 font-display text-base font-bold text-[#0b2249]">
              Daylight &amp; Acoustic Equilibrium
            </h4>
            <p className="mt-2 text-xs leading-relaxed text-slate-700 sm:text-sm">
              An attentive office building contractor India pairs perimeter low-E
              glass with acoustic baffles so commercial high street retail and SCO
              plaza builders India deliver calm workplaces beside busy avenues.
            </p>
          </div>
        </div>
      </section>

      {/* 5. DEDICATED M40+ MONOLITHIC BANK VAULT ENGINEERING SPOTLIGHT */}
      <section className="relative overflow-hidden bg-blueprint-dark py-16 text-white sm:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-32 top-16 h-96 w-96 rounded-full bg-[#d4af37]/10 blur-3xl"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-start gap-8 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-7">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#d4af37]/45 bg-[#d4af37]/10 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#e6c86b]">
                <Lock className="h-3.5 w-3.5" />
                04 • High-Security Engineering Spotlight
              </span>
              <h2 className="font-display text-2xl font-bold leading-tight text-white sm:text-4xl">
                M40+ Monolithic Bank Vault Engineering:{" "}
                <span className="text-[#e6c86b]">
                  HSBC Bank Vault Room, Lajpat Nagar
                </span>
              </h2>
              <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
                Ordinary masonry or standard framed RCC walls fail banking
                security audits instantaneously. Delivering a compliant strong room
                requires the rare structural precision of a Grade-A corporate
                office and high-security bank vault contractor capable of uniting
                heavy dual-layer reinforcement, blast- and drill-resistant concrete
                chemistry, and uninterrupted monolithic pouring inside an active
                urban building. Our completed HSBC Bank Vault Room in Lajpat
                Nagar, New Delhi (executed for Raj Wood Interior) stands as real
                field proof that Aamira Infraventure executes mission-critical
                security cores cleanly and on schedule.
              </p>
              <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
                For landlords courting nationalized banks, private wealth
                branches, bullion vaults, or safe-deposit locker operators, hiring
                a commercial construction company with direct vault experience
                prevents rejected handovers and expensive core-wall demolition.
                Both an SCO construction company adding a ground-floor bank branch
                and an office building contractor India upgrading an existing
                commercial bay must enforce strict zero-cold-joint pour discipline,
                tight door-frame bracing, and verified 28-day lab cube reports.
                That end-to-end rigor is rarely found among ordinary commercial
                high street retail and SCO plaza builders India.
              </p>
            </div>

            <div className="rounded-3xl border border-[#d4af37]/35 bg-[#0b2249]/80 p-6 shadow-2xl sm:p-7 lg:col-span-5">
              <div className="text-[11px] font-bold uppercase tracking-widest text-[#e6c86b]">
                Verified Project Record
              </div>
              <h3 className="mt-1 font-display text-xl font-bold text-white">
                HSBC Bank Vault Room
              </h3>
              <p className="mt-1 flex items-center gap-1.5 text-xs text-slate-300">
                <MapPin className="h-3.5 w-3.5 text-[#d4af37]" />
                Lajpat Nagar, New Delhi • Client: Raj Wood Interior
              </p>
              <dl className="mt-5 grid grid-cols-2 gap-3 text-xs">
                <div className="rounded-xl border border-white/10 bg-[#061124]/70 p-3">
                  <dt className="uppercase tracking-wider text-slate-400">
                    Concrete Class
                  </dt>
                  <dd className="mt-1 font-bold text-[#e6c86b]">
                    M40+ High-Density
                  </dd>
                </div>
                <div className="rounded-xl border border-white/10 bg-[#061124]/70 p-3">
                  <dt className="uppercase tracking-wider text-slate-400">
                    Reinforcement
                  </dt>
                  <dd className="mt-1 font-bold text-[#e6c86b]">
                    Double-Layer Cage
                  </dd>
                </div>
                <div className="rounded-xl border border-white/10 bg-[#061124]/70 p-3">
                  <dt className="uppercase tracking-wider text-slate-400">
                    Pour Method
                  </dt>
                  <dd className="mt-1 font-bold text-[#e6c86b]">
                    Zero Cold Joint
                  </dd>
                </div>
                <div className="rounded-xl border border-white/10 bg-[#061124]/70 p-3">
                  <dt className="uppercase tracking-wider text-slate-400">
                    Project Status
                  </dt>
                  <dd className="mt-1 font-bold text-emerald-400">Completed</dd>
                </div>
              </dl>
              <p className="mt-4 text-xs leading-relaxed text-slate-300">
                Executed under strict urban site access controls with continuous
                engineering supervision, demonstrating why leading brands entrust
                high-stakes interiors to our Grade-A corporate office and
                high-security bank vault contractor division.
              </p>
            </div>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {VAULT_PROTOCOL_STEPS.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl border border-white/10 bg-[#0b2249]/55 p-6 backdrop-blur-sm"
              >
                <div className="flex items-center justify-between">
                  <span className="font-display text-2xl font-bold text-[#e6c86b]">
                    {item.step}
                  </span>
                  <ShieldCheck className="h-5 w-5 text-[#d4af37]" />
                </div>
                <h3 className="mt-3 font-display text-base font-bold text-white sm:text-lg">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-xs leading-relaxed text-slate-300 sm:text-sm">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10 rounded-2xl border border-[#d4af37]/30 bg-[#061124]/80 p-6 sm:p-7">
            <h3 className="font-display text-lg font-bold text-[#e6c86b]">
              Security Conduit, Alarm &amp; Ventilation Integrity
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">
              Beyond concrete mass, a commercial construction company protects
              bank strong rooms by bending ventilation sleeves and alarm conduits
              at offset angles with embedded steel baffles. Our SCO construction
              company teams cast vibration-detector boxes cleanly before pouring,
              while an office building contractor India aligns armored emergency
              doors and biometric vestibules. These controls show why commercial
              high street retail and SCO plaza builders India rely on an audited
              Grade-A corporate office and high-security bank vault contractor.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">
              Dedicated vault handover dossiers record batch tickets, rebar mill
              certificates, frame-plumb laser logs, and 28-day lab cubes for
              review by commercial high street retail and SCO plaza builders India
              and every Grade-A corporate office and high-security bank vault
              contractor client across India.
            </p>
          </div>
        </div>
      </section>

      {/* 6. EXTERIOR ACP / DGU CURTAIN-WALL PERFORMANCE TABLE */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <GsapReveal className="max-w-4xl space-y-3">
          <span className="inline-block rounded-full border border-[#d4af37]/50 bg-white px-3 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#9a6e04]">
            05 • Building Envelope &amp; Facade Engineering
          </span>
          <h2 className="font-display text-2xl font-bold text-[#0b2249] sm:text-4xl">
            Exterior ACP, Stone &amp; DGU Curtain-Wall Performance Matrix
          </h2>
          <p className="text-sm leading-relaxed text-slate-700 sm:text-base">
            A high-street building&apos;s facade acts simultaneously as its
            billboard, thermal shield, acoustic barrier, and rainscreen. Across
            India&apos;s extreme summer heat, monsoon squalls, and urban particulate
            exposure, poorly engineered curtain walls suffer water leaks, warped
            aluminium composites, and runaway cooling loads. A seasoned commercial
            construction company engineers every mullion, pressure plate, and
            EPDM gasket for wind-load deflection and thermal expansion—just as an
            SCO construction company chooses fade-resistant PVDF finishes that
            keep plazas looking freshly commissioned years after opening.
          </p>
          <p className="text-sm leading-relaxed text-slate-700 sm:text-base">
            Comparing thermal U-values, solar heat gain coefficients (SHGC), and
            acoustic STC ratings allows an office building contractor India to
            right-size HVAC equipment and curb operating costs. Commercial high
            street retail and SCO plaza builders India use the matrix below to
            balance streetfront clarity with energy compliance, while a Grade-A
            corporate office and high-security bank vault contractor specifies
            laminated safety glass on ground banking bays for enhanced impact
            resistance.
          </p>
        </GsapReveal>

        <div className="mt-8 overflow-x-auto rounded-2xl border border-[#e2dfd7] bg-white shadow-sm">
          <table className="min-w-[820px] w-full border-collapse text-left text-sm">
            <thead className="bg-[#0b2249] text-white">
              <tr>
                <th className="px-5 py-4 font-display text-xs uppercase tracking-wider text-[#e6c86b]">
                  Facade / Cladding System
                </th>
                <th className="px-5 py-4 font-display text-xs uppercase tracking-wider text-[#e6c86b]">
                  Thermal U-Value
                </th>
                <th className="px-5 py-4 font-display text-xs uppercase tracking-wider text-[#e6c86b]">
                  Solar Control (SHGC)
                </th>
                <th className="px-5 py-4 font-display text-xs uppercase tracking-wider text-[#e6c86b]">
                  Acoustic Rating
                </th>
                <th className="px-5 py-4 font-display text-xs uppercase tracking-wider text-[#e6c86b]">
                  Recommended Application
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#e2dfd7]">
              {FACADE_PERFORMANCE_ROWS.map((row, idx) => (
                <tr
                  key={row.system}
                  className={idx % 2 === 1 ? "bg-[#f8f7f3]/75" : "bg-white"}
                >
                  <td className="px-5 py-4 font-semibold text-[#0b2249] align-top">
                    {row.system}
                  </td>
                  <td className="px-5 py-4 text-slate-700 align-top">
                    {row.uValue}
                  </td>
                  <td className="px-5 py-4 font-medium text-[#9a6e04] align-top">
                    {row.shgc}
                  </td>
                  <td className="px-5 py-4 text-slate-700 align-top">
                    {row.acoustic}
                  </td>
                  <td className="px-5 py-4 text-slate-600 leading-relaxed align-top">
                    {row.idealFor}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-[#e2dfd7] bg-white p-6">
            <h3 className="font-display text-lg font-bold text-[#0b2249]">
              Fire-Stopping &amp; Spandrel Cavity Barriers
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-700">
              Every slab edge meeting a glass curtain wall creates a smoke path
              if left unsealed. A rigorous commercial construction company packs
              mineral-wool safing insulation and firestop spray at every floor
              line—protecting upper suites for an SCO construction company, an
              office building contractor India, commercial high street retail and
              SCO plaza builders India, and a Grade-A corporate office and
              high-security bank vault contractor.
            </p>
          </div>
          <div className="rounded-2xl border border-[#e2dfd7] bg-white p-6">
            <h3 className="font-display text-lg font-bold text-[#0b2249]">
              BMU Maintenance Tracks &amp; Weather Sealant Checks
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-700">
              Tall glazed facades dull rapidly without safe cleaning access.
              Proactive commercial high street retail and SCO plaza builders India
              cast parapet davit sockets during structural execution, while a
              Grade-A corporate office and high-security bank vault contractor,
              commercial construction company, SCO construction company, and
              office building contractor India enforce non-staining neutral-cure
              silicones across stone and metal bands.
            </p>
          </div>
        </div>
      </section>

      {/* 7. BASEMENT PARKING RAMP GRADIENTS & EV CHARGING READINESS */}
      <section className="border-y border-[#e2dfd7] bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <GsapReveal className="max-w-4xl space-y-3">
            <span className="inline-block rounded-full border border-[#d4af37]/50 bg-[#f8f7f3] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#9a6e04]">
              06 • Subterranean Logistics &amp; Future Mobility
            </span>
            <h2 className="font-display text-2xl font-bold text-[#0b2249] sm:text-4xl">
              Basement Parking Ramp Gradients, Slab Durability &amp; EV Readiness
            </h2>
            <p className="text-sm leading-relaxed text-slate-700 sm:text-base">
              Even the sharpest architectural streetfront loses customers when
              basement ramps scrape bumpers, choke with exhaust fumes, or flood
              after a cloudburst. A seasoned commercial construction company
              treats subterranean parking decks as precision mobility machines,
              aligning column spacing, ramp transition crests, drainage channels,
              and bright LED wayfinding. As a disciplined SCO construction company,
              we design parking infrastructure to support smooth ingress during
              festive retail surges and morning corporate rush hours alike.
            </p>
            <p className="text-sm leading-relaxed text-slate-700 sm:text-base">
              Electric mobility is also transforming leasing checklists across
              major hubs. Every forward-looking office building contractor India
              integrates dedicated EV cable trays, metering spaces, and thermal
              fire-mitigation provisions right into basement core works so tenants
              can deploy chargers effortlessly. These infrastructure choices help
              commercial high street retail and SCO plaza builders India command
              stronger occupancy while meeting the reliability standards of a
              Grade-A corporate office and high-security bank vault contractor.
            </p>
          </GsapReveal>

          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {PARKING_EV_SPECS.map((item) => (
              <div
                key={item.zone}
                className="rounded-2xl border border-[#e2dfd7] bg-[#f8f7f3] p-6 shadow-sm"
              >
                <div className="text-[11px] font-bold uppercase tracking-wider text-[#9a6e04]">
                  {item.spec}
                </div>
                <h3 className="mt-2 font-display text-lg font-bold text-[#0b2249]">
                  {item.zone}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-700">
                  {item.engineeringNote}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-8 rounded-2xl border border-[#e2dfd7] bg-[#fffdf7] p-6 sm:p-7">
            <p className="text-sm leading-relaxed text-slate-700">
              In high-water-table zones across Gurugram, Noida, and riverfront
              plains, hydrostatic uplift is just as critical as gravity loads. A
              commercial construction company coordinates well-point dewatering
              and continuous PVC waterstops across retaining wall joints. Pairing
              that discipline with hardened parking floors lets our SCO
              construction company eliminate damp efflorescence and tire dusting.
              When an office building contractor India installs clearance bars
              and CCTV across ramp turns, commercial high street retail and SCO
              plaza builders India and any Grade-A corporate office and
              high-security bank vault contractor deliver calm, dry subterranean
              arrival decks.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-slate-700">
              Every commercial construction company and SCO construction company
              benchmarking long-term parking ROI pairs EV-ready cable trays with
              tested drainage trenches. An office building contractor India
              coordinating commercial high street retail and SCO plaza builders
              India assets also aligns vault cash-in-transit bays directly with
              service lifts managed by a Grade-A corporate office and
              high-security bank vault contractor.
            </p>
          </div>
        </div>
      </section>

      {/* 8. MEP, FIRE SAFETY, QUALITY MATRIX & RISK CONTROLS */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <GsapReveal className="max-w-4xl space-y-3">
          <span className="inline-block rounded-full border border-[#d4af37]/50 bg-white px-3 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#9a6e04]">
            07 • MEP Systems, Material QA &amp; Risk Governance
          </span>
          <h2 className="font-display text-2xl font-bold text-[#0b2249] sm:text-4xl">
            MEP Coordination, Material Testing &amp; Site Risk Controls
          </h2>
          <p className="text-sm leading-relaxed text-slate-700 sm:text-base">
            Structural shells give a property its bones, yet mechanical,
            electrical, plumbing, and fire-safety systems bring it alive. Without
            tight coordination led by a single commercial construction company,
            ductwork fights sprinkler mains, power trays block access hatches, and
            noisy condensers rattle office partitions. Below is the integrated
            MEP, material QA, and risk-mitigation standard our SCO construction
            company applies to every site—the same framework expected from a
            trusted office building contractor India delivering complex urban
            developments.
          </p>
        </GsapReveal>

        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {MEP_COORDINATION_CHECKLIST.map((item) => (
            <div
              key={item.discipline}
              className="rounded-2xl border border-[#e2dfd7] bg-white p-5 shadow-sm"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-full bg-[#0b2249] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#e6c86b]">
                  {item.standard}
                </span>
                <FileCheck2 className="h-4 w-4 text-[#9a6e04]" />
              </div>
              <h3 className="mt-3 font-display text-base font-bold text-[#0b2249]">
                {item.discipline}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-700 sm:text-sm">
                {item.detail}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-10 overflow-x-auto rounded-2xl border border-[#e2dfd7] bg-white shadow-sm">
          <table className="min-w-[780px] w-full border-collapse text-left text-sm">
            <thead className="bg-[#061124] text-white">
              <tr>
                <th className="px-5 py-4 font-display text-xs uppercase tracking-wider text-[#e6c86b]">
                  Material / Trade Package
                </th>
                <th className="px-5 py-4 font-display text-xs uppercase tracking-wider text-[#e6c86b]">
                  Mandatory Field / Lab Test
                </th>
                <th className="px-5 py-4 font-display text-xs uppercase tracking-wider text-[#e6c86b]">
                  Audit Frequency
                </th>
                <th className="px-5 py-4 font-display text-xs uppercase tracking-wider text-[#e6c86b]">
                  Quality Control Standard
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#e2dfd7]">
              {MATERIAL_QA_MATRIX.map((row, idx) => (
                <tr
                  key={row.material}
                  className={idx % 2 === 1 ? "bg-[#f8f7f3]/75" : "bg-white"}
                >
                  <td className="px-5 py-4 font-semibold text-[#0b2249] align-top">
                    {row.material}
                  </td>
                  <td className="px-5 py-4 text-slate-700 align-top">
                    {row.test}
                  </td>
                  <td className="px-5 py-4 font-medium text-[#9a6e04] align-top">
                    {row.frequency}
                  </td>
                  <td className="px-5 py-4 text-slate-600 leading-relaxed align-top">
                    {row.note}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {COMMERCIAL_RISK_CONTROLS.map((item) => (
            <div
              key={item.risk}
              className="rounded-2xl border border-[#d4af37]/35 bg-[#fffdf7] p-5"
            >
              <div className="text-[11px] font-bold uppercase tracking-wider text-[#9a6e04]">
                Risk Control
              </div>
              <h3 className="mt-1 font-display text-base font-bold text-[#0b2249]">
                {item.risk}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-700 sm:text-sm">
                {item.mitigation}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-8 rounded-2xl border border-[#e2dfd7] bg-[#f8f7f3] p-6 sm:p-7">
          <h3 className="font-display text-lg font-bold text-[#0b2249]">
            Pre-Tender Technical Readiness Checklist
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-700">
            Before mobilizing site cabins, commercial high street retail and SCO
            plaza builders India and a Grade-A corporate office and high-security
            bank vault contractor validate soil boreholes, municipal setback
            approvals, utility shifting corridors, and banking security layouts
            together. That discipline enables our commercial construction company,
            SCO construction company, and office building contractor India teams
            to publish realistic baseline schedules and zero-surprise BOQs.
          </p>
          <p className="mt-2.5 text-sm leading-relaxed text-slate-700">
            Weekly review logs shared with promoters track concrete cube breaks,
            rebar mill tags, glazing mockup checks, and fire-safety milestones so
            commercial high street retail and SCO plaza builders India and every
            Grade-A corporate office and high-security bank vault contractor
            partner maintain total transparency through occupancy certification.
          </p>
          <p className="mt-2.5 text-sm leading-relaxed text-slate-700">
            Post-handover warranty files compile vendor contacts, DG service
            intervals, waterproofing ponding records, and vault NDT certificates
            for commercial high street retail and SCO plaza builders India, a
            dedicated SCO construction company, an experienced office building
            contractor India, and every Grade-A corporate office and high-security
            bank vault contractor asset delivered across India.
          </p>
          <p className="mt-2.5 text-sm leading-relaxed text-slate-700">
            High-street plazas that unite double-height showrooms, resilient
            corporate suites, and certified banking strong rooms always rely on
            proactive collaboration among commercial high street retail and SCO
            plaza builders India, a Grade-A corporate office and high-security
            bank vault contractor, and an accountable commercial construction
            company.
          </p>
          <p className="mt-2.5 text-sm leading-relaxed text-slate-700">
            Before final commissioning, commercial high street retail and SCO
            plaza builders India confirm that signage louvers, glazed corners,
            and ramp trenches match approved GFC sheets reviewed by an SCO
            construction company and office building contractor India. Every
            Grade-A corporate office and high-security bank vault contractor
            likewise logs armored door alignment and continuous pour certificates
            for long-term institutional audits.
          </p>
          <p className="mt-2.5 text-sm leading-relaxed text-slate-700">
            From feasibility through occupancy handover, commercial high street
            retail and SCO plaza builders India trust integrated supervision by
            an SCO construction company, office building contractor India, and
            Grade-A corporate office and high-security bank vault contractor to
            protect asset yield. Owners comparing commercial high street retail
            and SCO plaza builders India select partners backed by real site
            credentials—including our completed HSBC Bank Vault Room in Lajpat
            Nagar, New Delhi.
          </p>
          <p className="mt-2.5 text-sm leading-relaxed text-slate-700">
            Whether commissioning flagship showrooms or multi-floor headquarters,
            commercial high street retail and SCO plaza builders India align
            facade waterproofing, fire life-safety, and acoustic comfort early
            with a Grade-A corporate office and high-security bank vault
            contractor. Across North, East, Central, and West India, commercial
            high street retail and SCO plaza builders India deliver lasting value
            through disciplined milestone control.
          </p>
        </div>
      </section>

      {/* 9. DELIVERY LIFECYCLE & REAL PORTFOLIO PROOF */}
      <section className="border-y border-[#e2dfd7] bg-[#f8f7f3] py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <GsapReveal className="max-w-4xl space-y-3">
            <span className="inline-block rounded-full border border-[#d4af37]/50 bg-white px-3 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#9a6e04]">
              08 • Pan-India Execution &amp; Verified Proof
            </span>
            <h2 className="font-display text-2xl font-bold text-[#0b2249] sm:text-4xl">
              Six-Stage Commercial Delivery &amp; Real Project Credentials
            </h2>
            <p className="text-sm leading-relaxed text-slate-700 sm:text-base">
              Credibility in civil construction comes strictly from delivered
              concrete, tested reinforcement, and satisfied clients—never
              inflated projections. Below is our transparent six-phase execution
              workflow alongside verified projects executed by Aamira
              Infraventure Private Limited, proving our real capability as a
              commercial construction company, an SCO construction company, and an
              office building contractor India delivering across active markets.
            </p>
          </GsapReveal>

          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {DELIVERY_STAGES.map((stage) => (
              <div
                key={stage.phase}
                className="rounded-2xl border border-[#e2dfd7] bg-white p-6 shadow-sm"
              >
                <span className="inline-block rounded-full bg-[#0b2249]/8 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#9a6e04]">
                  {stage.phase}
                </span>
                <h3 className="mt-3 font-display text-lg font-bold text-[#0b2249]">
                  {stage.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-700">
                  {stage.copy}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {REAL_PROOF_PROJECTS.map((project) => (
              <article
                key={project.title}
                className="rounded-2xl border border-[#0b2249]/15 bg-white p-6 shadow-sm sm:p-7"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#9a6e04]">
                    <MapPin className="h-3.5 w-3.5" />
                    {project.location}
                  </span>
                  <span
                    className={`rounded-full px-3 py-0.5 text-[11px] font-bold uppercase tracking-wider ${
                      project.status === "Completed"
                        ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                        : "bg-amber-50 text-[#9a6e04] border border-[#d4af37]/40"
                    }`}
                  >
                    {project.status}
                  </span>
                </div>
                <h3 className="mt-3 font-display text-xl font-bold text-[#0b2249]">
                  {project.title}
                </h3>
                <div className="mt-1 text-xs font-medium text-slate-500">
                  Client / Partner: {project.client}
                </div>
                <p className="mt-3 text-sm leading-relaxed text-slate-700">
                  {project.summary}
                </p>
              </article>
            ))}
          </div>

          <div className="mt-8 rounded-2xl border border-[#d4af37]/35 bg-[#061124] p-6 text-white sm:p-8">
            <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
              <div className="space-y-2 lg:col-span-8">
                <div className="text-[11px] font-bold uppercase tracking-widest text-[#e6c86b]">
                  Leadership Accountability &amp; Corridors
                </div>
                <h3 className="font-display text-xl font-bold text-white sm:text-2xl">
                  From Gurugram HQ to Pan-India Commercial Corridors
                </h3>
                <p className="text-sm leading-relaxed text-slate-300">
                  Led by Founder &amp; Director {COMPANY.leadership.name} (14+
                  years civil &amp; PEB experience), our 50+ member team handles
                  projects across Delhi NCR, Haryana, Uttar Pradesh, Bihar,
                  Rajasthan, Gujarat, Maharashtra, and South India. That direct
                  founder oversight ensures commercial high street retail and SCO
                  plaza builders India engagements, SCO construction company
                  plots, office building contractor India towers, and specialized
                  Grade-A corporate office and high-security bank vault contractor
                  works receive senior engineering attention from our commercial
                  construction company every single week.
                </p>
              </div>
              <div className="flex flex-col gap-2.5 lg:col-span-4">
                <Link
                  href="/projects"
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-full btn-gold px-5 text-xs font-bold uppercase tracking-wider"
                >
                  View Full Project Portfolio
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/locations"
                  className="inline-flex h-10 items-center justify-center gap-2 rounded-full border border-white/25 px-5 text-xs font-semibold text-white hover:border-[#d4af37] hover:text-[#e6c86b]"
                >
                  Explore Service Corridors
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 10. STRUCTURED Q&A GRID */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <GsapReveal className="max-w-4xl space-y-3">
          <span className="inline-block rounded-full border border-[#d4af37]/50 bg-white px-3 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#9a6e04]">
            09 • Technical Q&amp;A Engineering Grid
          </span>
          <h2 className="font-display text-2xl font-bold text-[#0b2249] sm:text-4xl">
            Frequently Asked Questions: High Streets, SCO Plazas &amp; Bank Vaults
          </h2>
          <p className="text-sm leading-relaxed text-slate-700 sm:text-base">
            Direct engineering answers for landowners, retail promoters, corporate
            workplace heads, and banking security consultants evaluating a
            commercial construction company, SCO construction company, or office
            building contractor India—alongside experienced commercial high street
            retail and SCO plaza builders India and a Grade-A corporate office and
            high-security bank vault contractor.
          </p>
        </GsapReveal>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {COMMERCIAL_FAQS.map((faq, idx) => (
            <article
              key={faq.q}
              className="rounded-2xl border border-[#e2dfd7] bg-white p-6 shadow-sm"
            >
              <div className="text-[10px] font-bold uppercase tracking-widest text-[#9a6e04]">
                Q{String(idx + 1).padStart(2, "0")} • Technical Advisory
              </div>
              <h3 className="mt-2 font-display text-base font-bold leading-snug text-[#0b2249] sm:text-lg">
                {faq.q}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-700">
                {faq.a}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* 11. EMBEDDED CONSULTATION & QUOTE DESK */}
      <section
        id="consultation-desk"
        className="border-t border-[#e2dfd7] bg-white py-14 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-start gap-10 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-5">
              <span className="inline-block rounded-full border border-[#d4af37]/50 bg-[#f8f7f3] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#9a6e04]">
                10 • Direct Engineering Desk
              </span>
              <h2 className="font-display text-2xl font-bold text-[#0b2249] sm:text-3xl">
                Discuss Your Commercial High-Street, SCO or Vault Scope
              </h2>
              <p className="text-sm leading-relaxed text-slate-700">
                Submit plot details, architectural drawings, or bank security
                specifications directly to our Gurugram headquarters. Whether you
                are hiring a turnkey commercial construction company, an agile SCO
                construction company, or an experienced office building contractor
                India, our engineers respond with actionable execution inputs
                within one business day.
              </p>
              <p className="text-sm leading-relaxed text-slate-700">
                Institutional clients seeking commercial high street retail and
                SCO plaza builders India or a proven Grade-A corporate office and
                high-security bank vault contractor can also connect directly on
                phone or WhatsApp for priority site visits across India.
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
                formType="Commercial High Streets & SCO Plaza Inquiry"
                compact
              />
            </div>
          </div>
        </div>
      </section>

      <SharedCTA
        eyebrow="COMMERCIAL HIGH STREETS • SCO • GRADE-A OFFICES"
        heading="Build High-Yield Commercial Plazas & Fortified Banking Cores"
        description="Engage Aamira Infraventure as your commercial construction company, SCO construction company, and office building contractor India. Proven commercial high street retail and SCO plaza builders India and verified Grade-A corporate office and high-security bank vault contractor."
        primaryLabel="Request Commercial Proposal"
        primaryHref="/contact-us"
        secondaryLabel="Explore Landowner Partnerships"
        secondaryHref="/partnership"
      />
    </main>
  );
}
