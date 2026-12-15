export interface InsightArticle {
  slug: string;
  title: string;
  category: "Delhi NCR Market" | "Industrial & Flooring" | "Healthcare EPC";
  readTime: string;
  publishedAt: string;
  seoTitle: string; // < 60 chars
  seoDescription: string; // < 160 chars
  excerpt: string;
  keyTakeaways: string[];
  sections: { heading: string; body: string }[];
  relatedServiceSlugs: string[];
  relatedProjectSlugs: string[];
}

export const INSIGHTS: InsightArticle[] = [
  {
    slug: "turnkey-construction-guide-gurgaon-delhi-ncr",
    title: "Turnkey Design & Build Construction Guide for Gurgaon & Delhi NCR",
    category: "Delhi NCR Market",
    readTime: "6 min read",
    publishedAt: "2026-11-18",
    seoTitle: "Turnkey Construction Guide Gurgaon NCR | Aamira Infra",
    seoDescription:
      "How turnkey Design & Build reduces cost overruns & delays for commercial, SCO & institutional projects in Gurgaon & Delhi NCR. Engineering checklist inside.",
    excerpt:
      "Why institutional promoters and landowners in Gurugram are shifting from fragmented contracting to single-window Design & Build execution.",
    keyTakeaways: [
      "Single-window EPC cuts typical coordination delays by overlapping structural detailing with site mobilization.",
      "Delhi NCR Seismic Zone-IV (IS 1893) and NGT/GRAP dust norms must be priced into the baseline BOQ from Day 1.",
      "Locked material specifications (Fe-550D rebar, RMC grades, DGU glazing) protect capex against mid-project surprises.",
    ],
    sections: [
      {
        heading: "1. The Hidden Cost of Fragmented Contracting in NCR",
        body: "When landowners hire separate architectural studios, structural consultants, MEP vendors, and labor-rate civil contractors, design clashes often surface only after slabs are poured. Core-cutting, variation claims, and schedule slippage routinely inflate budgets by 15% or more across Gurugram commercial and residential high-street builds.",
      },
      {
        heading: "2. How Design & Build Solves Budget & Timeline Certainty",
        body: "Under an integrated Design & Build firm in Gurugram, one leadership team owns value engineering, clash-free BIM/MEP coordination, procurement, and site QA/QC. Every concrete pour, waterproofing test, and facade milestone maps to a single critical-path schedule.",
      },
      {
        heading: "3. NCR Compliance Checklist Before Excavation",
        body: "Before mobilizing machinery on MG Road, Dwarka Expressway, or South Delhi plots, verify geotechnical soil bearing capacity, contiguous/secant pile shoring for basements, seismic Zone-IV ductile detailing, rainwater harvesting pits, and GRAP-compliant dust mitigation.",
      },
    ],
    relatedServiceSlugs: ["design-and-build", "construction-consultancy", "commercial-high-streets"],
    relatedProjectSlugs: ["prefabricated-building-nuppl", "construction-of-staff-accommodation-building"],
  },
  {
    slug: "fm2-superflat-warehouse-flooring-standards-manesar",
    title: "FM2 Superflat Warehouse Flooring: Engineering Standards for Manesar & NCR",
    category: "Industrial & Flooring",
    readTime: "5 min read",
    publishedAt: "2026-11-04",
    seoTitle: "FM2 Warehouse Flooring Standards Gurgaon | Aamira Infra",
    seoDescription:
      "Technical guide to TR34 FM2 superflat concrete flooring, armored joints & silicate diamond polishing for logistics warehouses in Gurgaon & Manesar.",
    excerpt:
      "Inside the TR34 FM2 tolerances, joint armoring, and lithium-silicate densification required for modern high-bay 3PL warehouses.",
    keyTakeaways: [
      "TR34 FM2 limits elevation differences so tall reach-trucks operate safely without mast sway or wheel damage.",
      "Armored dowel-bar construction joints prevent spalling under continuous heavy forklift traffic.",
      "Multi-stage diamond polishing with chemical densifiers eliminates concrete dusting for pharma and e-commerce hubs.",
    ],
    sections: [
      {
        heading: "1. Why Standard Concrete Slabs Fail in High-Bay Warehouses",
        body: "In modern 12–15 meter clear-height logistics facilities across IMT Manesar, Tauru, and Bhiwadi, even a 4 mm floor undulation causes magnified mast sway at racking height—slowing picking speeds and straining MHE axles.",
      },
      {
        heading: "2. Achieving TR34 FM2 Flatness & Crack Control",
        body: "Achieving FM2 requires low-shrinkage concrete mix design, disciplined sub-base compaction, laser-screed placement, controlled saw-cut timing, and steel-armored construction joints with plate dowels.",
      },
      {
        heading: "3. Silicate Densification & Mirror Polishing",
        body: "Applying lithium/sodium silicate densifiers followed by progressive diamond grinding seals capillary pores, increases surface abrasion resistance, boosts warehouse light reflectivity, and cuts lifecycle cleaning cost.",
      },
    ],
    relatedServiceSlugs: ["renovation-and-expansion", "design-and-build"],
    relatedProjectSlugs: ["warehouse-fm2-flooring-polish-work"],
  },
  {
    slug: "nabh-ready-hospital-construction-checklist-india",
    title: "NABH-Ready Hospital Construction Checklist for Healthcare Promoters",
    category: "Healthcare EPC",
    readTime: "5 min read",
    publishedAt: "2026-10-22",
    seoTitle: "NABH Hospital Construction Checklist | Aamira Infra",
    seoDescription:
      "Essential civil, MEP, MRI/CT shielding & OT cleanroom planning benchmarks for hospital construction projects in Delhi NCR and North India.",
    excerpt:
      "Critical civil, floor-height, radiation-shielding, and cleanroom MEP specs every healthcare trust should lock before hospital construction starts.",
    keyTakeaways: [
      "Plan 4.0m–4.5m floor-to-floor heights on OT, ICU, and diagnostic levels to avoid cramped HVAC plenums.",
      "Separate clean clinical corridors from dirty utility/biomedical waste routes at the architectural grid stage.",
      "Design MRI vibration isolation and lead/high-density concrete X-ray/CT bunkers into the primary structural drawings.",
    ],
    sections: [
      {
        heading: "1. Structural Floor Heights & Diagnostic Loads",
        body: "Retrofitting medical gas manifolds, laminar-airflow HEPA ducts, and heavy diagnostic machines into low commercial slabs is one of the costliest mistakes in Indian healthcare construction. Structural grids must reflect radiology and OT equipment weights upfront.",
      },
      {
        heading: "2. NBC Fire Safety & Stretcher Circulation",
        body: "Hospital buildings require wide dual-ramp/stair evacuation paths, stretcher-sized bed elevators, compartmented smoke zones, and uninterrupted DG backup integration across life-support floors.",
      },
      {
        heading: "3. Infection-Control Finishes from Slab Up",
        body: "Seamless epoxy wall systems, coved floor-to-wall junctions, anti-bacterial vinyl flooring, and pressure-tested wet cores ensure long-term hygiene and fast NABH accreditation readiness.",
      },
    ],
    relatedServiceSlugs: ["hospitals-healthcare-construction", "construction-consultancy"],
    relatedProjectSlugs: ["milion-hope-hospital", "shalyam-hospital"],
  },
];

export function getInsightBySlug(slug: string): InsightArticle | undefined {
  return INSIGHTS.find((i) => i.slug === slug);
}
