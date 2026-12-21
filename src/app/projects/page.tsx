import Link from "next/link";
import { CheckCircle2, Clock } from "lucide-react";
import { getAllProjects } from "@/lib/content";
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
  title: "Projects Portfolio | Pan-India Builders | Aamira Infra",
  description:
    "Explore Aamira Infraventure's completed (Projects Done) & ongoing (Projects Running) hospitals, hotels, bridges, DI pipelines & FM2 warehouses across India.",
  path: "/projects",
  keywords: [
    "turnkey construction company in India",
    "civil construction and infrastructure contractors in India",
    "hospital and healthcare construction company in India",
    "industrial warehouse FM2 flooring and polish contractor India",
  ],
});

export default function ProjectsPage() {
  const projects = getAllProjects();
  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Projects", path: "/projects" },
          ]),
          faqJsonLd(PROJECTS_FAQS),
        ]}
      />

      <section className="bg-blueprint-dark pt-24 pb-10 text-white sm:pt-32 sm:pb-16 lg:pt-36 lg:pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-3 sm:space-y-5">
            <div className="text-[11px] uppercase tracking-[0.16em] text-[#d4af37] sm:text-xs sm:tracking-[0.2em]">
              Home &bull; Pan-India Portfolio
            </div>
            <h1 className="font-display text-2xl font-semibold leading-tight sm:text-4xl lg:text-6xl">
              Landmark Projects Across Infrastructure, Healthcare &amp; Hospitality
            </h1>
            <BlueprintRule />
            <p className="text-sm leading-relaxed text-slate-300 sm:text-lg">
              Every project reflects disciplined Pan-India civil engineering—spanning multi-specialty hospitals (RS Healthcare, Shalyam Hospital), luxury hospitality (The Grand Dreams for AroraCrest Holdings, Oberoi Group Rajgarh Fort), SLRB bridges, Ductile Iron water pipelines, FM2 superflat warehouse flooring, and government schools.
            </p>
            <div className="grid grid-cols-2 gap-2.5 pt-1 sm:flex sm:flex-wrap sm:gap-3 sm:pt-2">
              <Link
                href="/projects/done"
                className="inline-flex h-10 items-center justify-center gap-1.5 rounded-full border border-emerald-400/40 bg-emerald-500/10 px-3 text-[11px] font-semibold text-emerald-200 transition hover:bg-emerald-500/20 sm:h-auto sm:gap-2 sm:px-5 sm:py-2.5 sm:text-sm"
              >
                <CheckCircle2 className="h-3.5 w-3.5 sm:h-4 sm:w-4" /> Done ({COMPLETED_PROJECTS.length})
              </Link>
              <Link
                href="/projects/running"
                className="inline-flex h-10 items-center justify-center gap-1.5 rounded-full border border-[#d4af37]/50 bg-[#d4af37]/15 px-3 text-[11px] font-semibold text-[#f3cf7a] transition hover:bg-[#d4af37]/25 sm:h-auto sm:gap-2 sm:px-5 sm:py-2.5 sm:text-sm"
              >
                <Clock className="h-3.5 w-3.5 sm:h-4 sm:w-4" /> Running ({ONGOING_PROJECTS.length})
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#f8f7f3] py-10 text-[#0f172a] sm:py-20">
        <div className="mx-auto max-w-7xl space-y-8 px-4 sm:space-y-12 sm:px-6 lg:px-8">
          <ProjectsFilterGrid projects={projects} />
          <GsapReveal className="rounded-3xl border border-[#e2dfd7] bg-white p-8 space-y-3">
            <h2 className="font-display text-2xl font-semibold text-[#0b2249]">
              Civil Construction &amp; Turnkey EPC Execution Across India
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-slate-600">
              As a Pan-India turnkey construction company and civil infrastructure contractor, Aamira Infraventure mobilizes engineering teams across New Delhi, Haryana, Uttar Pradesh, Bihar, Madhya Pradesh, and growth corridors nationwide—delivering contracts up to Rs. 25 Crore across hospitals, hotels, schools, bridges, DI pipelines, and TR34 FM2 industrial warehouses.
            </p>
          </GsapReveal>
        </div>
      </section>

      <GoldSwooshDivider />

      <PanIndiaScopeBlock
        title="Pan-India Construction & Infrastructure Scope Across All Project Sectors"
        intro="Every completed and ongoing site is backed by Aamira Infraventure's 50+ member engineering team and Rs. 25 Crore single-contract execution capacity."
      />

      <FaqSection
        title="Project Portfolio & Execution FAQs"
        faqs={PROJECTS_FAQS}
      />

      <SharedCTA />
    </>
  );
}
