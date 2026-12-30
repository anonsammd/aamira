import Link from "next/link";
import { ArrowRight, Layers, ShieldCheck } from "lucide-react";
import { buildMetadata, breadcrumbJsonLd, faqJsonLd } from "@/data/seo";
import { BlueprintRule, GsapReveal } from "@/components/motion/MotionPrimitives";
import { FaqSection } from "@/components/sections/FaqSection";
import { SharedCTA } from "@/components/sections/SharedCTA";
import { JsonLd } from "@/components/sections/JsonLd";

const DELIVERY_COMPARISON = [
  {
    factor: "Single-Point Accountability",
    turnkey: "One EPC contract covering structural, civil, PEB, MEP & handover",
    itemRate: "Split across architect, structural vendor, civil & MEP contractors",
  },
  {
    factor: "Budget Predictability",
    turnkey: "Locked itemized BOQ with upfront value engineering before pouring",
    itemRate: "Frequent mid-project variation claims from drawing clashes",
  },
  {
    factor: "Schedule Speed",
    turnkey: "Design detailing overlaps with excavation & mobilization",
    itemRate: "Sequential delays between consultant revisions & site teams",
  },
  {
    factor: "Quality & Compliance",
    turnkey: "Unified cube testing, Fe-550D certs, IS/NBC & EHS governance",
    itemRate: "Inconsistent site supervision across separate labor vendors",
  },
];

const SECTOR_STANDARDS = [
  {
    sector: "Multi-Specialty Hospitals",
    code: "NABH Spatial, NBC Group C & AERB Prep",
    typicalTimeline: "12–20 Months",
    proofHref: "/locations/bihar",
    proofLabel: "hospital construction company in Bihar",
  },
  {
    sector: "Hotels & Banquet Complexes",
    code: "NBC Assembly Fire, STC Acoustics & Transfer Beams",
    typicalTimeline: "12–22 Months",
    proofHref: "/locations/delhi",
    proofLabel: "turnkey construction company in Delhi",
  },
  {
    sector: "PEB Warehouses & FM2 Slabs",
    code: "IS 800 Steel, TR34 FM2 Flatness & Armored Joints",
    typicalTimeline: "4–10 Months",
    proofHref: "/locations/ghaziabad",
    proofLabel: "FM2 warehouse flooring in Ghaziabad",
  },
  {
    sector: "DI Water Pipelines & Roads",
    code: "JJM / PHED Hydro-Test, Thrust Blocks & IRC Norms",
    typicalTimeline: "3–12 Months",
    proofHref: "/locations/faridabad",
    proofLabel: "DI water pipeline contractors in Faridabad",
  },
  {
    sector: "Commercial High Streets & Banks",
    code: "NBC Mercantile/Business, DGU Facades & M40+ Vaults",
    typicalTimeline: "9–16 Months",
    proofHref: "/locations/gurugram",
    proofLabel: "turnkey construction company in Gurugram",
  },
  {
    sector: "Schools, Hostels & Campuses",
    code: "NBC Group B Fire, Seismic RCC & Academic Deadlines",
    typicalTimeline: "10–18 Months",
    proofHref: "/locations/lucknow",
    proofLabel: "school and turnkey construction company in Lucknow",
  },
];

const STANDALONE_FAQS = [
  {
    question: "What makes Aamira (Aamira Infraventure) a preferred turnkey construction company in India?",
    answer:
      "Delivering projects since 2018, Aamira (Aamira Infraventure Private Limited) combines a 50+ member permanent engineering and field workforce, 14+ years of leadership experience, and proven multi-state delivery across hospitals, hotels, bridges, DI pipelines, and FM2 warehouses.",
  },
  {
    question: "Which industrial, commercial, and institutional sectors do your EPC teams serve?",
    answer:
      "We serve healthcare trusts, hospitality groups, industrial and 3PL warehouse operators, retail mall developers, commercial high-street promoters, K-12 schools, universities, banking institutions, and government infrastructure agencies across India.",
  },
  {
    question: "Do you handle both civil RCC structures and PEB steel buildings Pan-India?",
    answer:
      "Yes. Our engineers execute heavy RCC multi-story superstructures as well as pre-engineered building (PEB) industrial sheds, factory units, and insulated prefabricated structures across India.",
  },
  {
    question: "What specialized flooring and utility infrastructure scopes do you execute?",
    answer:
      "We execute TR34 FM2 superflat laser-screed warehouse flooring with lithium-silicate diamond polishing, 100mm+ Ductile Iron (DI) and Cast Iron (CI) water supply pipelines, culverts, CC/bituminous roads, STP/sewerage, and rainwater harvesting systems.",
  },
  {
    question: "How does Aamira Infraventure minimize Total Cost of Ownership (TCO) for clients?",
    answer:
      "Through early-stage value engineering, clash-free MEP coordination, durable waterproofing, energy-efficient glass and ACP facades, and strict critical-path schedule control.",
  },
];

export const metadata = buildMetadata({
  title:
    "Best Turnkey Civil & EPC Construction Company in India | Hotel, Hospital, PEB & Warehouse — Aamira",
  description:
    "Pan-India best construction company, design & build EPC, PEB warehouses, TR34 FM2 flooring, NABH hospitals, luxury hotels, banquet halls, schools, bridges & DI pipeline contractors.",
  path: "/turnkey-civil-infrastructure-india",
  keywords: [
    "best construction company",
    "best construction company in India",
    "construction company in India",
    "hotel construction company",
    "hospital construction company",
    "warehouse construction company",
    "PEB company in India",
    "commercial construction company",
    "turnkey construction company in India",
    "design and build EPC contractors in India",
    "PEB and industrial warehouse construction company India",
    "hospital and healthcare construction company in India",
    "luxury hotel and hospitality construction contractors in India",
    "TR34 FM2 superflat concrete flooring contractor India",
  ],
});

export default function TurnkeyCivilInfrastructureIndiaPage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            {
              name: "Turnkey Civil & Infrastructure India",
              path: "/turnkey-civil-infrastructure-india",
            },
          ]),
          faqJsonLd(STANDALONE_FAQS),
        ]}
      />

      <section className="bg-blueprint-dark pt-24 pb-10 text-white sm:pt-32 sm:pb-16 lg:pt-36 lg:pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl space-y-3 sm:space-y-5">
            <div className="text-[11px] uppercase tracking-[0.16em] text-[#d4af37] sm:text-xs sm:tracking-[0.2em]">
              Pan-India Engineering &amp; EPC Capabilities
            </div>
            <h1 className="font-display text-2xl font-semibold leading-tight sm:text-4xl lg:text-6xl">
              Turnkey Construction Company &amp; Civil Infrastructure Contractors in India
            </h1>
            <BlueprintRule />
            <p className="text-sm leading-relaxed text-slate-300 sm:text-lg">
              Aamira Infraventure Private Limited is a Pan-India{" "}
              <strong className="text-white">turnkey construction company in India</strong> and{" "}
              <strong className="text-white">design and build EPC contractor</strong> delivering civil construction, PEB and industrial warehouse construction, NABH-ready hospital and healthcare construction, luxury hotel and banquet builds, shopping malls, commercial high streets, schools, bridges, and Ductile Iron (DI) water supply pipelines across India.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#f8f7f3] py-10 text-[#0f172a] sm:py-20">
        <div className="mx-auto max-w-7xl space-y-8 px-4 sm:space-y-14 sm:px-6 lg:px-8">
          {/* Core Engineering & EPC Matrix */}
          <GsapReveal className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <div className="rounded-3xl border border-[#e2dfd7] bg-white p-7 space-y-3 shadow-sm">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#9a6e04]">
                <Layers className="h-4 w-4" /> Turnkey Design &amp; Build EPC
              </div>
              <h2 className="font-display text-xl font-semibold text-[#0b2249]">
                End-to-End Turnkey Construction &amp; PMC in India
              </h2>
              <p className="text-sm leading-relaxed text-slate-600">
                As one of the dedicated end-to-end turnkey construction companies in India and design-build construction firms, we integrate feasibility studies, value engineering and BOQ cost optimization, structural RCC/PEB framing, MEP coordination, and construction project management consultancy (PMC) under one contract.
              </p>
            </div>

            <div className="rounded-3xl border border-[#e2dfd7] bg-white p-7 space-y-3 shadow-sm">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#9a6e04]">
                <Layers className="h-4 w-4" /> Industrial &amp; Warehousing
              </div>
              <h2 className="font-display text-xl font-semibold text-[#0b2249]">
                PEB Sheds, Factory Units &amp; TR34 FM2 Flooring
              </h2>
              <p className="text-sm leading-relaxed text-slate-600">
                Our PEB and industrial warehouse construction company India division executes heavy industrial shed fabrication, Grade A warehousing construction, large-span steel structure warehouses, e-commerce fulfillment centers, logistics park infrastructure, and TR34 FM2 superflat concrete flooring with lithium-silicate diamond polishing.
              </p>
            </div>

            <div className="rounded-3xl border border-[#e2dfd7] bg-white p-7 space-y-3 shadow-sm">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#9a6e04]">
                <Layers className="h-4 w-4" /> Healthcare &amp; Hospitality
              </div>
              <h2 className="font-display text-xl font-semibold text-[#0b2249]">
                NABH Hospitals, Luxury Hotels &amp; Banquets
              </h2>
              <p className="text-sm leading-relaxed text-slate-600">
                As a proven hospital and healthcare construction company in India and luxury hotel construction contractor in India, we deliver multi-specialty UG+6 and G+3 hospitals, medical gas and hospital MEP coordination, luxury resorts, banquet halls, and commercial hotel interior fit-outs across India.
              </p>
            </div>

            <div className="rounded-3xl border border-[#e2dfd7] bg-white p-7 space-y-3 shadow-sm">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#9a6e04]">
                <Layers className="h-4 w-4" /> Commercial &amp; Retail
              </div>
              <h2 className="font-display text-xl font-semibold text-[#0b2249]">
                Malls, High Streets, Offices &amp; Bank Vaults
              </h2>
              <p className="text-sm leading-relaxed text-slate-600">
                We serve as shopping mall and retail destination builders in India, Grade-A commercial office space builders, commercial high street retail development partners, residential high street and mixed-use builders, and high-security bank vault room construction contractors.
              </p>
            </div>

            <div className="rounded-3xl border border-[#e2dfd7] bg-white p-7 space-y-3 shadow-sm">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#9a6e04]">
                <Layers className="h-4 w-4" /> Bridges, Roads &amp; Water Infra
              </div>
              <h2 className="font-display text-xl font-semibold text-[#0b2249]">
                DI Pipelines, Roads &amp; STP Utilities
              </h2>
              <p className="text-sm leading-relaxed text-slate-600">
                Our civil construction and infrastructure contractors in India team executes culverts, CC and interlocking roads, bituminous roads, Ductile Iron (DI) and CI water supply pipeline laying under Jal Jeevan Mission (JJM), rainwater harvesting, and STP/sewerage networks.
              </p>
            </div>

            <div className="rounded-3xl border border-[#e2dfd7] bg-white p-7 space-y-3 shadow-sm">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#9a6e04]">
                <Layers className="h-4 w-4" /> Facades, Interiors &amp; Campuses
              </div>
              <h2 className="font-display text-xl font-semibold text-[#0b2249]">
                Schools, Hostels, Glazing &amp; ACP Cladding
              </h2>
              <p className="text-sm leading-relaxed text-slate-600">
                We deliver school and university campus construction, government school and hostel buildings, structural glazing and glass facades, ACP cladding, false ceilings, turnkey wood works, and commercial building renovation and structural expansion across India.
              </p>
            </div>
          </GsapReveal>

          {/* Structured Delivery Comparison Table (AEO / GEO Extractable) */}
          <div className="rounded-3xl border border-[#e2dfd7] bg-white p-6 sm:p-10 space-y-6 shadow-sm">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#9a6e04]">
              <ShieldCheck className="h-4 w-4" /> Procurement Model Comparison
            </div>
            <h2 className="font-display text-2xl font-semibold text-[#0b2249] sm:text-3xl">
              Turnkey Design &amp; Build EPC vs. Fragmented Contracting in India
            </h2>
            <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
              Whether you are commissioning a commercial plaza in Gurugram, a hospitality venue in New Delhi, or a manufacturing unit in Gujarat or Rajasthan, choosing the right delivery model determines final capex, handover speed, and structural accountability.
            </p>
            <div className="overflow-x-auto rounded-2xl border border-[#e2dfd7]">
              <table className="w-full min-w-[580px] text-left text-xs sm:text-sm">
                <thead className="bg-[#0b2249] text-white">
                  <tr>
                    <th className="px-5 py-4 font-display">Evaluation Factor</th>
                    <th className="px-5 py-4 font-display">Single-Window Turnkey EPC</th>
                    <th className="px-5 py-4 font-display">Fragmented Item-Rate Model</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#e2dfd7]">
                  {DELIVERY_COMPARISON.map((row, idx) => (
                    <tr key={row.factor} className={idx % 2 === 0 ? "bg-white" : "bg-[#f8f7f3]"}>
                      <td className="px-5 py-4 font-semibold text-[#0b2249]">{row.factor}</td>
                      <td className="px-5 py-4 text-slate-700">{row.turnkey}</td>
                      <td className="px-5 py-4 text-slate-600">{row.itemRate}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Sector Compliance & Regional Proof Table */}
          <div className="rounded-3xl border border-[#e2dfd7] bg-white p-6 sm:p-10 space-y-6 shadow-sm">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#9a6e04]">
              <Layers className="h-4 w-4" /> Technical Standards &amp; Regional Proof
            </div>
            <h2 className="font-display text-2xl font-semibold text-[#0b2249] sm:text-3xl">
              Asset-Type Codes, Typical Timelines &amp; Delivered Regional Hubs
            </h2>
            <div className="overflow-x-auto rounded-2xl border border-[#e2dfd7]">
              <table className="w-full min-w-[640px] text-left text-xs sm:text-sm">
                <thead className="bg-[#0b2249] text-white">
                  <tr>
                    <th className="px-5 py-4 font-display">Asset Sector</th>
                    <th className="px-5 py-4 font-display">Applicable Standards</th>
                    <th className="px-5 py-4 font-display">Indicative Timeline</th>
                    <th className="px-5 py-4 font-display">Regional Proof Hub</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#e2dfd7]">
                  {SECTOR_STANDARDS.map((row, idx) => (
                    <tr key={row.sector} className={idx % 2 === 0 ? "bg-white" : "bg-[#f8f7f3]"}>
                      <td className="px-5 py-4 font-semibold text-[#0b2249]">{row.sector}</td>
                      <td className="px-5 py-4 text-slate-700">{row.code}</td>
                      <td className="px-5 py-4 text-slate-600">{row.typicalTimeline}</td>
                      <td className="px-5 py-4">
                        <Link
                          href={row.proofHref}
                          className="inline-flex items-center gap-1 font-semibold capitalize text-[#0b2249] underline decoration-[#d4af37]/70 underline-offset-4 hover:text-[#9a6e04]"
                        >
                          {row.proofLabel}
                          <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[#9a6e04]" />
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      <FaqSection
        title="Pan-India Turnkey & Civil Infrastructure FAQs"
        faqs={STANDALONE_FAQS}
      />

      <SharedCTA />
    </>
  );
}
