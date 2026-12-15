import { getAllProjects } from "@/lib/content";
import { PROJECTS_FAQS } from "@/data/faqs";
import { buildMetadata, breadcrumbJsonLd, faqJsonLd } from "@/data/seo";
import { ProjectsFilterGrid } from "@/components/projects/ProjectsFilterGrid";
import { BlueprintRule, GsapReveal } from "@/components/motion/MotionPrimitives";
import { GoldSwooshDivider } from "@/components/brand/GoldSwooshDivider";
import { FaqSection } from "@/components/sections/FaqSection";
import { SharedCTA } from "@/components/sections/SharedCTA";
import { JsonLd } from "@/components/sections/JsonLd";

export const metadata = buildMetadata({
  title: "Projects Portfolio | Builders in Gurgaon & India",
  description:
    "Explore Aamira Infraventure's executed infrastructure, healthcare, hospitality, DI pipeline, prefabricated & FM2 warehouse flooring projects.",
  path: "/projects",
  keywords: [
    "Aamira Infraventure projects",
    "industrial warehouse FM2 flooring contractor Gurgaon",
    "hospital construction projects India",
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

      <section className="bg-blueprint-dark pt-36 pb-20 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-5">
            <div className="text-xs uppercase tracking-[0.2em] text-[#d4af37]">
              Home &bull; Portfolio
            </div>
            <h1 className="font-display text-4xl font-semibold leading-tight sm:text-5xl lg:text-6xl">
              Landmark Projects Across Infrastructure, Healthcare &amp; Hospitality
            </h1>
            <BlueprintRule />
            <p className="text-base leading-relaxed text-slate-300 sm:text-lg">
              Every project reflects disciplined civil engineering—spanning industrial pre-fab campuses at NUPPL Ghatampur, Ductile Iron utility pipelines, FM2 superflat warehouse floors, multi-specialty hospitals in Bihar, and luxury hospitality infrastructure.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#f8f7f3] py-20 text-[#0f172a]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <ProjectsFilterGrid projects={projects} />
          <GsapReveal className="rounded-3xl border border-[#e2dfd7] bg-white p-8 space-y-3">
            <h2 className="font-display text-2xl font-semibold text-[#0b2249]">
              Civil Engineering &amp; Turnkey Execution Across India
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-slate-600">
              Beyond our core Gurugram and Delhi NCR turnkey construction and SCO commercial high-street practice, our project engineering teams mobilize across Uttar Pradesh, Bihar, Madhya Pradesh, and Rajasthan—delivering prefabricated industrial buildings, Ductile Iron (DI) water pipelines, TR34 FM2 superflat warehouse flooring, multi-specialty healthcare hospitals, and hospitality infrastructure.
            </p>
          </GsapReveal>
        </div>
      </section>

      <GoldSwooshDivider />

      <FaqSection
        title="Project Portfolio & Execution FAQs"
        faqs={PROJECTS_FAQS}
      />

      <SharedCTA />
    </>
  );
}
