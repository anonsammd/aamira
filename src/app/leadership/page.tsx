import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Award, CheckCircle2, Mail, Phone } from "lucide-react";
import { COMPANY } from "@/data/company";
import { LEADERSHIP_FAQS } from "@/data/faqs";
import {
  buildMetadata,
  breadcrumbJsonLd,
  faqJsonLd,
  personJsonLd,
} from "@/data/seo";
import {
  BlueprintRule,
  GsapReveal,
  ParallaxFrame,
} from "@/components/motion/MotionPrimitives";
import { OurTeamSection } from "@/components/sections/OurTeamSection";
import { PanIndiaScopeBlock } from "@/components/sections/PanIndiaScopeBlock";
import { GoldSwooshDivider } from "@/components/brand/GoldSwooshDivider";
import { FaqSection } from "@/components/sections/FaqSection";
import { SharedCTA } from "@/components/sections/SharedCTA";
import { JsonLd } from "@/components/sections/JsonLd";

export const metadata = buildMetadata({
  title: "Leadership & Team | Mr. Manish Kumar Rai – Aamira",
  description:
    "Meet Mr. Manish Kumar Rai, Founder & Director of Aamira Infraventure Pvt. Ltd. — 14+ years leading Pan-India civil construction, PEB & turnkey EPC projects.",
  path: "/leadership",
  ogImage: COMPANY.leadership.image,
  keywords: [
    "Manish Kumar Rai Aamira Infraventure",
    "turnkey construction company in India",
    "civil construction and infrastructure contractors in India",
  ],
});

const LIFECYCLE_AREAS = [
  "Feasibility & Land Due Diligence",
  "Structural & RCC / PEB Framing Coordination",
  "Specialized FM2 Superflat Warehouse Flooring",
  "Ductile Iron (DI) Utility & Water Pipelines",
  "Healthcare & Hospitality MEP Execution",
  "Cost Governance, QA/QC & Final Handover",
];

export default function LeadershipPage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Leadership", path: "/leadership" },
          ]),
          personJsonLd(),
          faqJsonLd(LEADERSHIP_FAQS),
        ]}
      />

      <section className="bg-blueprint-dark pt-24 pb-10 text-white sm:pt-32 sm:pb-16 lg:pt-36 lg:pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-6 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <div className="relative mx-auto max-w-sm overflow-hidden rounded-2xl border-2 border-[#d4af37]/50 shadow-2xl sm:max-w-md sm:rounded-3xl">
                <ParallaxFrame className="relative w-full">
                  <Image
                    src={COMPANY.leadership.image}
                    alt="Mr. Manish Rai — Founder & Director, Aamira Infraventure Pvt. Ltd."
                    width={560}
                    height={660}
                    preload
                    fetchPriority="high"
                    sizes="(max-width: 1024px) 100vw, 448px"
                    className="hero-image-scale h-auto w-full object-cover"
                  />
                </ParallaxFrame>
                <div className="bg-[#0b2249] p-5 border-t border-[#d4af37]/30">
                  <div className="font-display text-xl font-semibold text-white">
                    {COMPANY.leadership.name}
                  </div>
                  <div className="text-xs text-[#e6c86b]">
                    {COMPANY.leadership.role} &bull; {COMPANY.leadership.experience} Experience
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#d4af37]">
                <Award className="h-4 w-4" /> Driven by Vision &bull; Guided by Experience
              </div>
              <h1 className="font-display text-2xl font-semibold leading-tight sm:text-4xl lg:text-5xl">
                Executive Leadership Anchored In On-Site Execution
              </h1>
              <BlueprintRule />
              <p className="text-base leading-relaxed text-slate-200 sm:text-lg">
                {COMPANY.leadership.summary}
              </p>
              <blockquote className="rounded-2xl border-l-4 border-[#d4af37] bg-white/[0.05] p-5 font-display text-lg text-[#e6c86b]">
                &ldquo;{COMPANY.leadership.visionStatement}&rdquo;
              </blockquote>

              <div className="flex flex-wrap gap-4 pt-2">
                <a
                  href={`mailto:${COMPANY.emailDirector}`}
                  className="inline-flex items-center gap-2 rounded-full bg-[#d4af37] px-6 py-3 text-xs font-bold uppercase tracking-wider text-[#061124]"
                >
                  <Mail className="h-4 w-4" /> {COMPANY.emailDirector}
                </a>
                <a
                  href={COMPANY.phoneHref}
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3 text-xs font-bold uppercase tracking-wider text-white hover:border-[#d4af37]"
                >
                  <Phone className="h-4 w-4 text-[#d4af37]" /> {COMPANY.phoneDisplay}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <OurTeamSection showCta={false} />

      <PanIndiaScopeBlock
        title="Director-Led Civil, PEB & Infrastructure Execution Across India"
        intro="Mr. Manish Kumar Rai oversees engineering QA/QC, BOQ cost control, and on-site execution across every commercial, healthcare, hospitality, and industrial project."
      />

      <GoldSwooshDivider />

      <section className="bg-[#f8f7f3] py-12 text-[#0f172a] sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl space-y-8 px-4 sm:space-y-14 sm:px-6 lg:px-8">
          <GsapReveal stagger={0.1} className="grid gap-4 sm:gap-8 md:grid-cols-2">
            <div className="space-y-2.5 rounded-2xl border border-[#e2dfd7] bg-white p-5 sm:space-y-3 sm:rounded-3xl sm:p-8">
              <span className="text-xs uppercase tracking-widest text-[#9a6e04]">
                Hands-On Execution
              </span>
              <h2 className="font-display text-2xl font-semibold text-[#0b2249]">
                Complete Project Lifecycle Oversight
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-slate-600">
                {COMPANY.leadership.handsOnApproach}
              </p>
            </div>

            <div className="space-y-2.5 rounded-2xl border border-[#e2dfd7] bg-white p-5 sm:space-y-3 sm:rounded-3xl sm:p-8">
              <span className="text-xs uppercase tracking-widest text-[#9a6e04]">
                Role at Aamira
              </span>
              <h2 className="font-display text-2xl font-semibold text-[#0b2249]">
                Leading Strategy &amp; Client Accountability
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-slate-600">
                {COMPANY.leadership.roleAtAamira}
              </p>
            </div>
          </GsapReveal>

          <GsapReveal className="space-y-4 rounded-2xl border border-[#e2dfd7] bg-white p-5 sm:space-y-6 sm:rounded-3xl sm:p-10">
            <h2 className="font-display text-2xl font-semibold text-[#0b2249]">
              Core Technical Focus Areas
            </h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {LIFECYCLE_AREAS.map((area) => (
                <div
                  key={area}
                  className="flex items-start gap-3 rounded-xl bg-[#f8f7f3] p-4 border border-[#e2dfd7]"
                >
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#9a6e04]" />
                  <span className="text-sm font-semibold text-[#0b2249]">{area}</span>
                </div>
              ))}
            </div>
            <div className="pt-2">
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#9a6e04] hover:underline"
              >
                Explore Executed Works <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </GsapReveal>
        </div>
      </section>

      <OurTeamSection showCta={false} />

      <PanIndiaScopeBlock
        title="Director-Led Civil, PEB & Infrastructure Execution Across India"
        intro="Mr. Manish Kumar Rai oversees engineering QA/QC, BOQ cost control, and on-site execution across every commercial, healthcare, hospitality, and industrial project."
      />

      <GoldSwooshDivider />

      <FaqSection title="Leadership & Governance FAQs" faqs={LEADERSHIP_FAQS} />

      <SharedCTA />
    </>
  );
}
