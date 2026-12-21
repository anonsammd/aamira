import Link from "next/link";
import { ArrowRight, CheckCircle2, Clock } from "lucide-react";
import { COMPLETED_PROJECTS, ONGOING_PROJECTS } from "@/data/projects";
import { PROJECTS_FAQS } from "@/data/faqs";
import { buildMetadata, breadcrumbJsonLd, faqJsonLd } from "@/data/seo";
import { ProjectsFilterGrid } from "@/components/projects/ProjectsFilterGrid";
import { BlueprintRule, GsapReveal } from "@/components/motion/MotionPrimitives";
import { GoldSwooshDivider } from "@/components/brand/GoldSwooshDivider";
import { PanIndiaScopeBlock } from "@/components/sections/PanIndiaScopeBlock";
import { FaqSection } from "@/components/sections/FaqSection";
import { SharedCTA } from "@/components/sections/SharedCTA";
import { JsonLd } from "@/components/sections/JsonLd";

export const metadata = buildMetadata({
  title: "Projects Done | Completed Works India | Aamira Infra",
  description:
    "Projects Done by Aamira Infraventure across India: RS Healthcare, Shalyam Hospital, Oberoi Rajgarh Fort, SLRB Bridges, FM2 Flooring & DI Pipelines.",
  path: "/projects/done",
  keywords: [
    "completed civil construction projects India",
    "hospital construction company in India",
    "industrial warehouse FM2 flooring contractor India",
    "ductile iron DI water pipeline laying contractor India",
  ],
});

export default function ProjectsDonePage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Projects", path: "/projects" },
            { name: "Projects Done", path: "/projects/done" },
          ]),
          faqJsonLd(PROJECTS_FAQS),
        ]}
      />

      <section className="bg-blueprint-dark pt-24 pb-10 text-white sm:pt-32 sm:pb-16 lg:pt-36 lg:pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-3 sm:space-y-5">
            <div className="text-[11px] uppercase tracking-[0.16em] text-[#d4af37] sm:text-xs sm:tracking-[0.2em]">
              Home &bull; Projects &bull; Projects Done
            </div>
            <h1 className="font-display text-2xl font-semibold leading-tight sm:text-4xl lg:text-6xl">
              Projects Done — Completed Works Across India
            </h1>
            <BlueprintRule />
            <p className="text-sm leading-relaxed text-slate-300 sm:text-lg">
              Delivered on schedule across Bihar, Uttar Pradesh, Madhya Pradesh, Haryana, and New Delhi—our completed portfolio spans UG+6 and G+3 multi-specialty hospitals, Oberoi Group hospitality staff quarters, Central Government SLRB canal bridges, TR34 FM2 warehouse flooring, DI water pipelines, school infrastructure, and HSBC Bank vault construction.
            </p>
            <div className="flex flex-wrap gap-2.5 pt-1 sm:gap-3 sm:pt-2">
              <span className="inline-flex h-9 items-center gap-1.5 rounded-full border border-emerald-400/50 bg-emerald-500/20 px-4 text-xs font-semibold text-emerald-200 sm:h-auto sm:gap-2 sm:px-5 sm:py-2.5 sm:text-sm">
                <CheckCircle2 className="h-3.5 w-3.5 sm:h-4 sm:w-4" /> {COMPLETED_PROJECTS.length} Completed
              </span>
              <Link
                href="/projects/running"
                className="inline-flex h-9 items-center gap-1.5 rounded-full border border-[#d4af37]/40 bg-[#d4af37]/10 px-4 text-xs font-semibold text-[#f3cf7a] transition hover:bg-[#d4af37]/25 sm:h-auto sm:gap-2 sm:px-5 sm:py-2.5 sm:text-sm"
              >
                <Clock className="h-3.5 w-3.5 sm:h-4 sm:w-4" /> Running ({ONGOING_PROJECTS.length}) <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#f8f7f3] py-10 text-[#0f172a] sm:py-20">
        <div className="mx-auto max-w-7xl space-y-8 px-4 sm:space-y-12 sm:px-6 lg:px-8">
          <ProjectsFilterGrid projects={COMPLETED_PROJECTS} />
          <GsapReveal className="rounded-3xl border border-[#e2dfd7] bg-white p-8 space-y-3">
            <h2 className="font-display text-2xl font-semibold text-[#0b2249]">
              Verified Track Record Across Healthcare, Hospitality &amp; Public Infra
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-slate-600">
              From RS Healthcare&apos;s UG+6 multi-specialty hospital in Aurangabad and Shalyam Hospital in Gopalganj to Central Government SLRB bridges at North Koel Canal, Oberoi Group&apos;s Rajgarh Fort staff housing, LM Steel&apos;s FM2 warehouse floor in Ghaziabad, and JJM DI pipelines in Faridabad, every completed project reflects Aamira Infraventure&apos;s commitment to quality and timely completion.
            </p>
          </GsapReveal>
        </div>
      </section>

      <GoldSwooshDivider />

      <PanIndiaScopeBlock
        title="Proven Civil, Healthcare, Hospitality & Utility Capabilities Delivered"
        intro="Explore the full range of turnkey construction, PEB, FM2 flooring, bridge, and pipeline engineering capabilities behind our completed portfolio."
      />

      <FaqSection title="Completed Projects & Execution FAQs" faqs={PROJECTS_FAQS} />
      <SharedCTA />
    </>
  );
}
