import Link from "next/link";
import { ArrowRight, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { SERVICES } from "@/data/services";
import { SERVICES_HUB_FAQS } from "@/data/faqs";
import { buildMetadata, breadcrumbJsonLd, faqJsonLd } from "@/data/seo";
import { BlueprintRule, GsapReveal } from "@/components/motion/MotionPrimitives";
import { ArchitecturalFrame } from "@/components/brand/ArchitecturalFrame";
import { GoldSwooshDivider } from "@/components/brand/GoldSwooshDivider";
import { DeliveryComparisonInteractive } from "@/components/sections/DeliveryComparisonInteractive";
import { PanIndiaScopeBlock } from "@/components/sections/PanIndiaScopeBlock";
import { FaqSection } from "@/components/sections/FaqSection";
import { SharedCTA } from "@/components/sections/SharedCTA";
import { JsonLd } from "@/components/sections/JsonLd";

export const metadata = buildMetadata({
  title:
    "Construction Services in India | Hotel, Hospital, Warehouse, PEB & Commercial Builders — Aamira",
  description:
    "Explore all 10 Pan-India construction verticals: Design & Build EPC, PMC Consultancy, Renovation, Hospitals, Hotels, Malls, Commercial High Streets, Residential, Schools & Industrial Warehouses.",
  path: "/our-services",
  keywords: [
    "best construction company",
    "construction company in India",
    "hotel construction company",
    "hospital construction company",
    "warehouse construction company",
    "PEB company in India",
    "commercial construction company",
    "mall construction company",
    "school construction company",
    "residential construction company",
    "building renovation company",
    "construction consultancy",
    "turnkey construction company in India",
    "civil construction and infrastructure contractors in India",
    "design and build EPC contractors in India",
    "hospital and healthcare construction company in India",
  ],
});

export default function OurServicesPage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Our Services", path: "/our-services" },
          ]),
          faqJsonLd(SERVICES_HUB_FAQS),
        ]}
      />

      {/* Hero Banner */}
      <section className="bg-blueprint-dark pt-24 pb-10 text-white sm:pt-32 sm:pb-16 lg:pt-36 lg:pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-3 sm:space-y-5">
            <div className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.16em] text-[#d4af37] sm:text-xs sm:tracking-[0.2em]">
              Home &bull; Our Services
            </div>
            <h1 className="font-display text-2xl font-semibold leading-tight sm:text-4xl lg:text-6xl">
              Integrated Construction &amp; Development Verticals
            </h1>
            <BlueprintRule />
            <p className="text-sm leading-relaxed text-slate-300 sm:text-lg">
              As a Pan-India turnkey construction company, we unite single-window Design &amp; Build EPC and construction project management consultancy with specialized civil execution across Healthcare Hospitals, Luxury Hotels, Retail Malls, Commercial High Streets, Mixed-Use Residential High Streets, PEB Industrial Warehouses, and Institutional Campuses.
            </p>
          </div>
        </div>
      </section>

      {/* 10 Sub-Service Cards */}
      <section className="bg-[#f8f7f3] py-10 text-[#0f172a] sm:py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <GsapReveal stagger={0.07} className="grid gap-4 sm:gap-8 md:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((svc) => (
              <article
                key={svc.slug}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[#e2dfd7] bg-white shadow-sm transition-all sm:rounded-3xl lg:hover:-translate-y-1.5 lg:hover:border-[#d4af37] lg:hover:shadow-xl"
              >
                <div className="relative h-44 w-full overflow-hidden sm:h-56">
                  <ArchitecturalFrame
                    src={svc.image}
                    alt={`${svc.title} services across India`}
                    label={svc.title}
                    sublabel="Service Photography Slot Prepared"
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="h-full w-full"
                    imgClassName="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="pointer-events-none absolute inset-0 card-scrim" />
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-2 text-xs">
                    <span className="rounded-full bg-[#061124]/85 px-3 py-1 text-[#e6c86b] border border-[#d4af37]/35">
                      {svc.index} &bull; {svc.category}
                    </span>
                  </div>
                </div>

                <div className="flex flex-1 flex-col justify-between p-6 space-y-4">
                  <div className="space-y-2.5">
                    <h2 className="font-display text-2xl font-semibold text-[#0b2249]">
                      {svc.title}
                    </h2>
                    <p className="text-sm leading-relaxed text-slate-600">
                      {svc.geoAnswerBlock}
                    </p>
                  </div>

                  <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
                    <Link
                      href={`/our-services/${svc.slug}`}
                      className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#0b2249] group-hover:text-[#9a6e04]"
                    >
                      View Specs &amp; FAQs <ArrowUpRight className="h-4 w-4" />
                    </Link>
                    <span className="text-[11px] text-slate-400">Technical FAQs</span>
                  </div>
                </div>
              </article>
            ))}
          </GsapReveal>
        </div>
      </section>

      <GoldSwooshDivider />

      {/* Comparative Engagement Matrix (GEO Table) */}
      <section className="bg-white py-20 border-y border-[#e2dfd7]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-10">
          <GsapReveal className="max-w-3xl space-y-2">
            <span className="text-xs font-semibold text-[#9a6e04]">
              Interactive Delivery Comparison
            </span>
            <h2 className="font-display text-3xl font-semibold text-[#0b2249]">
              Choosing the Right Delivery Model for Your Asset Across India
            </h2>
            <p className="text-sm leading-relaxed text-slate-600">
              Whether appointing design and build EPC contractors in India, hiring independent PMC consultants for value-engineered BOQ audits, executing seismic IS-code commercial building expansion, or structuring a landowner joint venture anywhere in India, compare accountability models below.
            </p>
          </GsapReveal>

          <DeliveryComparisonInteractive />

          <div className="overflow-x-auto rounded-2xl border border-[#e2dfd7]">
            <table className="w-full min-w-[540px] text-left text-xs sm:text-sm">
              <thead className="bg-[#0b2249] text-white">
                <tr>
                  <th className="px-3.5 py-3 font-display sm:px-5 sm:py-4">Engagement Track</th>
                  <th className="px-3.5 py-3 font-display sm:px-5 sm:py-4">Best Suited For</th>
                  <th className="px-3.5 py-3 font-display sm:px-5 sm:py-4">Core Deliverable</th>
                  <th className="px-3.5 py-3 font-display sm:px-5 sm:py-4">Link</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e2dfd7]">
                <tr className="bg-white">
                  <td className="px-5 py-4 font-semibold text-[#0b2249]">Design &amp; Build (Turnkey)</td>
                  <td className="px-5 py-4 text-slate-600">Commercial plazas, hotels, hospitals, schools &amp; industrial builds</td>
                  <td className="px-5 py-4 text-slate-600">Single-contract planning, procurement, RCC/PEB, MEP &amp; handover</td>
                  <td className="px-5 py-4">
                    <Link href="/our-services/design-and-build" className="font-semibold text-[#9a6e04] hover:underline">
                      Explore &rarr;
                    </Link>
                  </td>
                </tr>
                <tr className="bg-[#f8f7f3]">
                  <td className="px-5 py-4 font-semibold text-[#0b2249]">Construction Consultancy / PMC</td>
                  <td className="px-5 py-4 text-slate-600">Investors &amp; trusts needing BOQ audit, tendering &amp; site QA</td>
                  <td className="px-5 py-4 text-slate-600">Independent cost control, RA bill verification &amp; schedule recovery</td>
                  <td className="px-5 py-4">
                    <Link href="/our-services/construction-consultancy" className="font-semibold text-[#9a6e04] hover:underline">
                      Explore &rarr;
                    </Link>
                  </td>
                </tr>
                <tr className="bg-white">
                  <td className="px-5 py-4 font-semibold text-[#0b2249]">Renovation &amp; Expansion</td>
                  <td className="px-5 py-4 text-slate-600">Operational hospitals, offices, warehouses &amp; retail facades</td>
                  <td className="px-5 py-4 text-slate-600">NDT retrofitting, extra floor additions &amp; live-facility upgrades</td>
                  <td className="px-5 py-4">
                    <Link href="/our-services/renovation-and-expansion" className="font-semibold text-[#9a6e04] hover:underline">
                      Explore &rarr;
                    </Link>
                  </td>
                </tr>
                <tr className="bg-[#f8f7f3]">
                  <td className="px-5 py-4 font-semibold text-[#0b2249]">Landowner &amp; JV Partnerships</td>
                  <td className="px-5 py-4 text-slate-600">Prime landholders &amp; commercial developers across India</td>
                  <td className="px-5 py-4 text-slate-600">Feasibility, joint development structuring &amp; revenue creation</td>
                  <td className="px-5 py-4">
                    <Link href="/partnership" className="font-semibold text-[#9a6e04] hover:underline">
                      Explore &rarr;
                    </Link>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-6 text-xs text-slate-600">
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-[#9a6e04]" /> IS 1893 Seismic Zone-IV Compliant
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-[#9a6e04]" /> Accredited Lab Cube &amp; Steel Testing
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-[#9a6e04]" /> Transparent Milestone Billing
            </span>
            <Link href="/contact-us" className="ml-auto inline-flex items-center gap-1 font-bold text-[#0b2249] hover:text-[#9a6e04]">
              Schedule Engineering Review <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </section>

      <PanIndiaScopeBlock
        title="Complete Pan-India Construction, Civil & MEP Service Directory"
        intro="From Design & Build EPC and PMC Consultancy to Hospitals, Luxury Hotels, Malls, Commercial High Streets, PEB Warehouses, and DI Pipelines."
      />

      <FaqSection
        title="Construction Services FAQs"
        subtitle="Answers covering turnkey contracting, PMC consultancy, Pan-India compliance, and specialized verticals."
        faqs={SERVICES_HUB_FAQS}
      />

      <SharedCTA />
    </>
  );
}
