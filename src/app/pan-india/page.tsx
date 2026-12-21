import Link from "next/link";
import { ArrowRight, CheckCircle2, MapPin, ShieldCheck } from "lucide-react";
import { COMPANY } from "@/data/company";
import { PAN_INDIA_FAQS } from "@/data/faqs";
import { buildMetadata, breadcrumbJsonLd, faqJsonLd } from "@/data/seo";
import { BlueprintRule, GsapReveal } from "@/components/motion/MotionPrimitives";
import { PanIndiaCorridorExplorer } from "@/components/sections/PanIndiaCorridorExplorer";
import { GoldSwooshDivider } from "@/components/brand/GoldSwooshDivider";
import { PanIndiaScopeBlock } from "@/components/sections/PanIndiaScopeBlock";
import { FaqSection } from "@/components/sections/FaqSection";
import { SharedCTA } from "@/components/sections/SharedCTA";
import { JsonLd } from "@/components/sections/JsonLd";

export const metadata = buildMetadata({
  title: "Pan-India Civil & Turnkey Builders | Aamira Infraventure",
  description:
    "Pan-India turnkey construction company and civil infrastructure contractors. Hospitals, hotels, PEB warehouses, bridges & DI pipelines across India.",
  path: "/pan-india",
  keywords: [
    "turnkey construction company in India",
    "civil construction and infrastructure contractors in India",
    "PEB and industrial warehouse construction company India",
    "hospital and healthcare construction company in India",
    "design and build EPC contractors in India",
  ],
});

export default function PanIndiaPage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Pan-India Execution", path: "/pan-india" },
          ]),
          faqJsonLd(PAN_INDIA_FAQS),
        ]}
      />

      <section className="bg-blueprint-dark pt-24 pb-10 text-white sm:pt-32 sm:pb-16 lg:pt-36 lg:pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-3 sm:space-y-5">
            <div className="text-[11px] uppercase tracking-[0.16em] text-[#d4af37] sm:text-xs sm:tracking-[0.2em]">
              Home &bull; Pan-India Presence
            </div>
            <h1 className="font-display text-2xl font-semibold leading-tight sm:text-4xl lg:text-6xl">
              Pan-India Turnkey Construction &amp; Civil Infrastructure Partner
            </h1>
            <BlueprintRule />
            <p className="text-sm leading-relaxed text-slate-300 sm:text-lg">
              Aamira Infraventure Private Limited mobilizes engineering teams, machinery, and a 50+ member workforce across India—delivering hospitals, luxury hotels, schools, SLRB bridges, DI water pipelines, and TR34 FM2 industrial warehouses up to {COMPANY.contractCapacity} per contract.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#f8f7f3] py-10 text-[#0f172a] sm:py-20">
        <div className="mx-auto max-w-7xl space-y-8 px-4 sm:space-y-14 sm:px-6 lg:px-8">
          <PanIndiaCorridorExplorer />

          <GsapReveal className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {COMPANY.panIndiaCorridors.map((c) => (
              <div
                key={c.name}
                className="rounded-3xl border border-[#e2dfd7] bg-white p-6 shadow-sm space-y-3"
              >
                <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#9a6e04]">
                  <MapPin className="h-3.5 w-3.5" /> Regional Footprint
                </div>
                <h2 className="font-display text-xl font-semibold text-[#0b2249]">
                  {c.name}
                </h2>
                <p className="text-xs leading-relaxed text-slate-600">{c.zones}</p>
                <div className="border-t border-slate-100 pt-3 text-xs font-medium text-[#0b2249]">
                  {c.focus}
                </div>
              </div>
            ))}
          </GsapReveal>

          <div className="rounded-3xl border border-[#e2dfd7] bg-white p-8 sm:p-10 space-y-6">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#9a6e04]">
              <ShieldCheck className="h-4 w-4" /> Nationwide Engineering &amp; Safety Standards
            </div>
            <h2 className="font-display text-2xl font-semibold text-[#0b2249] sm:text-3xl">
              Why Institutional &amp; Commercial Clients Trust Us Across India
            </h2>
            <div className="grid gap-4 md:grid-cols-2">
              {[
                "Single-contract execution capacity up to Rs. 25 Crore across civil, electrical, PEB & MEP works",
                "Proven multi-state delivery in New Delhi, Haryana, Uttar Pradesh, Bihar & Madhya Pradesh",
                "Full compliance with IS 1893 seismic zones (II–V), NBC 2016 Fire norms & NABH hospital standards",
                "Direct founder oversight by Mr. Manish Kumar Rai with 14+ years field experience",
              ].map((pt) => (
                <div key={pt} className="flex items-start gap-2.5 text-sm text-slate-700">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#9a6e04]" />
                  <span>{pt}</span>
                </div>
              ))}
            </div>
            <div className="pt-2 flex flex-wrap gap-3">
              <Link
                href="/projects/done"
                className="btn-gold inline-flex items-center gap-2 rounded-full px-6 py-3 text-xs font-bold text-[#061124]"
              >
                Explore Projects Done <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                href="/projects/running"
                className="inline-flex items-center gap-2 rounded-full border border-[#0b2249]/20 px-6 py-3 text-xs font-bold text-[#0b2249] hover:border-[#d4af37]"
              >
                View Projects Running <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <GoldSwooshDivider />
      <PanIndiaScopeBlock
        title="Pan-India Turnkey, Civil & Specialized Infrastructure Capabilities"
        intro="Mobilizing across North, East, West, Central, and South India for commercial, healthcare, hospitality, educational, and industrial contracts up to Rs. 25 Crore."
      />
      <FaqSection title="Pan-India Construction & Mobilization FAQs" faqs={PAN_INDIA_FAQS} />
      <SharedCTA />
    </>
  );
}
