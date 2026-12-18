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
  title: "Projects Running | Ongoing Works India | Aamira Infra",
  description:
    "Projects Running by Aamira Infraventure: The Grand Dreams (AroraCrest Holdings, Delhi), RS Healthcare (Dehri-on-Son) & UP Govt School & Hostel.",
  path: "/projects/running",
  keywords: [
    "ongoing construction projects India",
    "hotel and banquet construction contractors in India",
    "hospital construction company in India",
    "school and hostel construction contractors India",
  ],
});

export default function ProjectsRunningPage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Projects", path: "/projects" },
            { name: "Projects Running", path: "/projects/running" },
          ]),
          faqJsonLd(PROJECTS_FAQS),
        ]}
      />

      <section className="bg-blueprint-dark pt-36 pb-20 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-5">
            <div className="text-xs uppercase tracking-[0.2em] text-[#d4af37]">
              Home &bull; Projects &bull; Projects Running
            </div>
            <h1 className="font-display text-4xl font-semibold leading-tight sm:text-5xl lg:text-6xl">
              Projects Running — Active Execution Across India
            </h1>
            <BlueprintRule />
            <p className="text-base leading-relaxed text-slate-300 sm:text-lg">
              Currently mobilized across New Delhi, Bihar, and Uttar Pradesh—our active project sites include The Grand Dreams hotel and banquet complex for AroraCrest Holdings (GD Hotel, Kapashera, Delhi), RS Healthcare&apos;s multi-specialty hospital at Dehri-on-Son (Sasaram, Bihar), and the Government School &amp; Hostel Building at Awanti, Chandauli for the UP Government.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#d4af37]/50 bg-[#d4af37]/20 px-5 py-2.5 text-sm font-semibold text-[#f3cf7a]">
                <Clock className="h-4 w-4" /> {ONGOING_PROJECTS.length} Active Ongoing Sites
              </span>
              <Link
                href="/projects/done"
                className="inline-flex items-center gap-2 rounded-full border border-emerald-400/40 bg-emerald-500/10 px-5 py-2.5 text-sm font-semibold text-emerald-200 transition hover:bg-emerald-500/20"
              >
                <CheckCircle2 className="h-4 w-4" /> View Projects Done ({COMPLETED_PROJECTS.length}) <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#f8f7f3] py-20 text-[#0f172a]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <ProjectsFilterGrid projects={ONGOING_PROJECTS} />
          <GsapReveal className="rounded-3xl border border-[#e2dfd7] bg-white p-8 space-y-3">
            <h2 className="font-display text-2xl font-semibold text-[#0b2249]">
              Active Site Mobilization &amp; Zero-Compromise EHS Governance
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-slate-600">
              Every active site under Aamira Infraventure operates with dedicated site engineers, safety marshals, tower-crane and batching logistics, and weekly critical-path milestone tracking—delivering up to Rs. 25 Crore per contract with full transparency.
            </p>
          </GsapReveal>
        </div>
      </section>

      <GoldSwooshDivider />

      <PanIndiaScopeBlock
        title="Active Site Execution & Turnkey Mobilization Across India"
        intro="Our ongoing builds across New Delhi, Bihar, and Uttar Pradesh demonstrate single-window coordination across hospitality, healthcare, and institutional education."
      />

      <FaqSection title="Ongoing Projects & Mobilization FAQs" faqs={PROJECTS_FAQS} />
      <SharedCTA />
    </>
  );
}
