import Link from "next/link";
import { ArrowRight, BookOpen, Clock } from "lucide-react";
import { getAllInsights } from "@/lib/content";
import { AAMIRA_BRAND_FAQS } from "@/data/faqs";
import { buildMetadata, breadcrumbJsonLd, faqJsonLd } from "@/data/seo";
import { BlueprintRule, GsapReveal } from "@/components/motion/MotionPrimitives";
import { GoldSwooshDivider } from "@/components/brand/GoldSwooshDivider";
import { FaqSection } from "@/components/sections/FaqSection";
import { PanIndiaScopeBlock } from "@/components/sections/PanIndiaScopeBlock";
import { SharedCTA } from "@/components/sections/SharedCTA";
import { JsonLd } from "@/components/sections/JsonLd";

export const metadata = buildMetadata({
  title: "Construction & Infra Insights India | Aamira Infraventure",
  description:
    "Engineering guides for India's builders: turnkey Design & Build EPC checklists, TR34 FM2 warehouse flooring & NABH hospital construction standards.",
  path: "/insights",
  keywords: [
    "turnkey construction guide India",
    "FM2 warehouse flooring standards India",
    "NABH hospital construction checklist India",
  ],
});

export default function InsightsPage() {
  const insights = getAllInsights();
  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Insights", path: "/insights" },
          ]),
          faqJsonLd(AAMIRA_BRAND_FAQS),
        ]}
      />

      <section className="bg-blueprint-dark pt-24 pb-10 text-white sm:pt-32 sm:pb-16 lg:pt-36 lg:pb-20">
        <div className="mx-auto max-w-7xl space-y-3 px-4 sm:space-y-4 sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.16em] text-[#d4af37] sm:text-xs sm:tracking-[0.2em]">
            <BookOpen className="h-4 w-4" /> Engineering Knowledge Hub
          </div>
          <h1 className="font-display text-2xl font-semibold leading-tight sm:text-4xl lg:text-5xl">
            Construction &amp; Infrastructure Insights Across India
          </h1>
          <BlueprintRule className="max-w-xl" />
          <p className="max-w-2xl text-sm text-slate-300 sm:text-base">
            Practical engineering notes, technical checklists, and market feasibility guidance for landowners, healthcare promoters, and logistics developers.
          </p>
        </div>
      </section>

      <section className="bg-[#f8f7f3] py-10 text-[#0f172a] sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <GsapReveal stagger={0.08} className="grid gap-4 sm:gap-8 md:grid-cols-3">
            {insights.map((art) => (
              <Link
                key={art.slug}
                href={`/insights/${art.slug}`}
                className="group flex flex-col justify-between rounded-2xl border border-[#e2dfd7] bg-white p-5 shadow-sm transition-all sm:rounded-3xl sm:p-7 lg:hover:-translate-y-1 lg:hover:border-[#d4af37] lg:hover:shadow-xl"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs text-[#9a6e04]">
                    <span>{art.category}</span>
                    <span className="inline-flex items-center gap-1 text-slate-500">
                      <Clock className="h-3.5 w-3.5" /> {art.readTime}
                    </span>
                  </div>
                  <h2 className="font-display text-xl font-semibold text-[#0b2249] group-hover:text-[#9a6e04]">
                    {art.title}
                  </h2>
                  <p className="text-sm leading-relaxed text-slate-600">
                    {art.excerpt}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-bold uppercase tracking-wider text-[#0b2249]">
                  <span>Read Guide</span>
                  <ArrowRight className="h-4 w-4 text-[#9a6e04]" />
                </div>
              </Link>
            ))}
          </GsapReveal>
        </div>
      </section>

      <GoldSwooshDivider />

      <PanIndiaScopeBlock
        title="Engineering & Turnkey Construction Domains Covered Across India"
        intro="Explore the core civil, industrial, healthcare, hospitality, and commercial execution verticals behind our technical field guides."
      />

      <FaqSection
        title="About Aamira — Brand & Engineering FAQs"
        faqs={AAMIRA_BRAND_FAQS}
      />

      <SharedCTA />
    </>
  );
}
