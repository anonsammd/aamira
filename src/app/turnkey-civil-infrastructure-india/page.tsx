import { CheckCircle2, Layers, ShieldCheck } from "lucide-react";
import { COMPANY } from "@/data/company";
import { buildMetadata, breadcrumbJsonLd, faqJsonLd } from "@/data/seo";
import { BlueprintRule, GsapReveal } from "@/components/motion/MotionPrimitives";
import { FaqSection } from "@/components/sections/FaqSection";
import { SharedCTA } from "@/components/sections/SharedCTA";
import { JsonLd } from "@/components/sections/JsonLd";

const TARGET_KEYWORDS: string[] = [
  "turnkey construction company in India",
  "civil construction and infrastructure contractors in India",
  "design and build EPC contractors in India",
  "PEB and industrial warehouse construction company India",
  "hospital and healthcare construction company in India",
  "luxury hotel and hospitality construction contractors in India",
  "shopping mall and retail destination builders in India",
  "commercial high street retail development company in India",
  "residential high street and mixed-use builders in India",
  "school and university campus construction contractors in India",
  "construction project management consultancy in India",
  "commercial building renovation and structural expansion India",
  "industrial warehouse FM2 flooring and polish contractor India",
  "ductile iron DI water pipeline laying contractor India",
  "joint venture land development partners in India",
  "best real estate and civil infrastructure developer in India",
  "pre-engineered building PEB manufacturers and builders India",
  "Grade A warehousing construction contractors India",
  "e-commerce fulfillment center construction company India",
  "large-span steel structure warehouse builders India",
  "logistics park infrastructure development company India",
  "turnkey industrial plant construction company in India",
  "heavy industrial shed fabrication and construction contractors",
  "manufacturing unit and factory civil construction company India",
  "industrial EPC contractors for processing plants India",
  "NABH compliant hospital architecture and construction contractors",
  "multi-specialty hospital building construction India",
  "healthcare infrastructure and clinic construction services India",
  "medical gas pipeline and hospital MEP construction company",
  "hospitality sector general contractors and builders India",
  "banquet hall and resort civil construction contractors India",
  "commercial hotel interior fit-out and civil construction services",
  "Grade-A commercial office space construction company India",
  "IT park and corporate campus construction contractors India",
  "high-rise commercial building construction company India",
  "turnkey corporate interior fit-out contractors India",
  "end-to-end turnkey construction companies in India",
  "fast-track commercial and industrial construction contractors",
  "PMC consultants for infrastructure projects India",
  "TR34 FM2 superflat concrete flooring contractor India",
  "laser screed industrial warehouse flooring India",
  "lithium silicate concrete densification and polishing India",
  "single lane road bridge SLRB construction contractor India",
  "canal bridge and culvert civil engineering contractor India",
  "CC and interlocking road construction contractors India",
  "bituminous road and industrial apron contractor India",
  "rainwater harvesting and RCC drainage contractors India",
  "sewerage line and STP civil construction company India",
  "water supply DI CI pipeline laying contractors India",
  "Jal Jeevan Mission JJM pipeline contractor India",
  "structural glazing and glass facade contractors India",
  "ACP cladding and aluminium window facade builders India",
  "false ceiling and turnkey wood work contractors India",
  "high-security bank vault room construction India",
  "government school and hostel building contractors India",
  "institutional civil and plumbing contractors India",
  "seismic resistant RCC superstructure contractors India",
  "value engineering and BOQ cost optimization India",
  "EHS compliant civil electrical mechanical contractors India",
  "Rs 25 crore turnkey civil EPC contractor India",
  "Pan-India civil and PEB infrastructure company",
  "multi-state construction mobilization contractors India",
  "warehouse builders in Uttar Pradesh and Haryana",
  "hospital construction contractors in Bihar and North India",
  "hospitality builders in New Delhi and Madhya Pradesh",
];

const STANDALONE_FAQS = [
  {
    question: "What makes Aamira Infraventure a preferred turnkey construction company in India?",
    answer:
      "Evolved from MR Infratech Projects (founded in 2018), Aamira Infraventure combines a 50+ member permanent engineering and field workforce, Rs. 25 Crore single-contract execution capacity, and proven multi-state delivery across hospitals, hotels, bridges, DI pipelines, and FM2 warehouses.",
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
      "We execute TR34 FM2 superflat laser-screed warehouse flooring with lithium-silicate diamond polishing, 100mm+ Ductile Iron (DI) and Cast Iron (CI) water supply pipelines, SLRB bridges, culverts, CC/bituminous roads, STP/sewerage, and rainwater harvesting systems.",
  },
  {
    question: "How does Aamira Infraventure minimize Total Cost of Ownership (TCO) for clients?",
    answer:
      "Through early-stage value engineering, clash-free MEP coordination, durable waterproofing, energy-efficient glass and ACP facades, and strict critical-path schedule control.",
  },
];

export const metadata = buildMetadata({
  title: "Turnkey Civil & EPC Contractors India | Aamira Infra",
  description:
    "Pan-India turnkey construction company, design & build EPC, PEB warehouses, FM2 flooring, NABH hospitals, hotels, bridges & DI pipeline contractors.",
  path: "/turnkey-civil-infrastructure-india",
  keywords: TARGET_KEYWORDS.slice(0, 30),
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
              <strong className="text-white">design and build EPC contractor</strong> delivering civil construction, PEB and industrial warehouse construction, NABH-ready hospital and healthcare construction, luxury hotel and banquet builds, shopping malls, commercial high streets, schools, bridges, and Ductile Iron (DI) water supply pipelines up to {COMPANY.contractCapacity} per contract.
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
                SLRB Bridges, DI Pipelines &amp; STP Utilities
              </h2>
              <p className="text-sm leading-relaxed text-slate-600">
                Our civil construction and infrastructure contractors in India team executes Single Lane Road Bridges (SLRB), canal bridges and culverts, CC and interlocking roads, bituminous roads, Ductile Iron (DI) and CI water supply pipeline laying under Jal Jeevan Mission (JJM), rainwater harvesting, and STP/sewerage networks.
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

          {/* Complete Pan-India Keyword & Technical Capability Directory */}
          <div className="rounded-3xl border border-[#e2dfd7] bg-white p-8 sm:p-10 space-y-6 shadow-sm">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#9a6e04]">
              <ShieldCheck className="h-4 w-4" /> Comprehensive Pan-India Scope Index
            </div>
            <h2 className="font-display text-2xl font-semibold text-[#0b2249] sm:text-3xl">
              Specialized Construction, Civil &amp; MEP Services Executed Nationwide
            </h2>
            <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
              With a 50+ member permanent engineering and skilled labor workforce, EHS-compliant civil, electrical, and mechanical protocols, and single-contract capacity up to Rs. 25 Crore, Aamira Infraventure executes the following specialized construction and infrastructure scopes across North, East, West, Central, and South India:
            </p>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {TARGET_KEYWORDS.map((kw) => (
                <div
                  key={kw}
                  className="flex items-start gap-2 rounded-xl border border-[#e2dfd7] bg-[#f8f7f3] px-4 py-3 text-xs font-medium text-[#0b2249]"
                >
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#9a6e04]" />
                  <span className="capitalize">{kw}</span>
                </div>
              ))}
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
