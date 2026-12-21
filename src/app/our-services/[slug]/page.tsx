import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowRight, CheckCircle2, Clock, Layers, ShieldCheck } from "lucide-react";
import { SERVICES, getServiceBySlug } from "@/data/services";
import { getInsightsBySlugs, getProjectsBySlugs } from "@/lib/content";
import {
  buildMetadata,
  breadcrumbJsonLd,
  faqJsonLd,
  serviceJsonLd,
} from "@/data/seo";
import { BlueprintRule, GsapReveal } from "@/components/motion/MotionPrimitives";
import { ArchitecturalFrame } from "@/components/brand/ArchitecturalFrame";
import { GoldSwooshDivider } from "@/components/brand/GoldSwooshDivider";
import { PanIndiaScopeBlock } from "@/components/sections/PanIndiaScopeBlock";
import { FaqSection } from "@/components/sections/FaqSection";
import { SharedCTA } from "@/components/sections/SharedCTA";
import { JsonLd } from "@/components/sections/JsonLd";

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const svc = getServiceBySlug(slug);
  if (!svc) return {};

  return buildMetadata({
    title: svc.seoTitle,
    description: svc.seoDescription,
    path: `/our-services/${svc.slug}`,
    keywords: [svc.primaryKeyword, ...svc.secondaryKeywords],
    ogImage: svc.image || undefined,
  });
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const svc = getServiceBySlug(slug);
  if (!svc) notFound();

  const relatedProjects = getProjectsBySlugs(svc.relatedProjectSlugs);
  const relatedInsights = getInsightsBySlugs(svc.relatedInsightSlugs);
  const otherServices = SERVICES.filter((s) => s.slug !== svc.slug).slice(0, 4);

  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Our Services", path: "/our-services" },
            { name: svc.title, path: `/our-services/${svc.slug}` },
          ]),
          serviceJsonLd({
            name: svc.title,
            description: svc.geoAnswerBlock,
            path: `/our-services/${svc.slug}`,
            image: svc.image,
            category: svc.category,
          }),
          faqJsonLd(svc.faqs),
        ]}
      />

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-[#061124] pt-24 pb-10 text-white sm:pt-32 sm:pb-16 lg:pt-36 lg:pb-20">
        <div className="absolute inset-0">
          <ArchitecturalFrame
            src={svc.image}
            alt={`${svc.title} execution across India`}
            label=""
            sublabel=""
            priority
            sizes="100vw"
            className="h-full w-full opacity-35"
          />
          <div className="absolute inset-0 hero-scrim" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/our-services"
            className="inline-flex items-center gap-1.5 text-xs uppercase tracking-widest text-[#e6c86b] hover:underline"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Back to All Services
          </Link>

          <div className="mt-6 grid gap-10 lg:grid-cols-12 items-end">
            <div className="lg:col-span-8 space-y-5">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#d4af37]/40 bg-[#0b2249]/80 px-3.5 py-1 text-[11px] uppercase tracking-widest text-[#e6c86b]">
                Vertical {svc.index} &bull; {svc.category}
              </div>
              <h1 className="font-display text-2xl font-semibold leading-tight sm:text-4xl lg:text-6xl">
                {svc.title}
              </h1>
              <p className="text-sm leading-relaxed text-slate-200 sm:text-lg">
                {svc.heroSummary}
              </p>
            </div>

            <div className="lg:col-span-4">
              <div className="glass-navy rounded-2xl p-5 space-y-3">
                <div className=" text-[11px] uppercase tracking-widest text-[#d4af37]">
                  Primary Pan-India Focus
                </div>
                <div className="text-sm font-semibold text-white capitalize">
                  {svc.primaryKeyword}
                </div>
                <Link
                  href="/contact-us"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#d4af37] px-5 py-3 text-xs font-bold uppercase tracking-wider text-[#061124] hover:bg-[#e6c86b]"
                >
                  Request Scope Estimate <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* GEO Direct Answer + Long Engineering Overview */}
      <section className="bg-[#f8f7f3] py-12 text-[#0f172a] sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12 items-start">
            <div className="lg:col-span-7 space-y-6">
              <BlueprintRule />
              <div className="rounded-2xl border-l-4 border-[#d4af37] bg-white p-6 shadow-sm">
                <span className=" text-[11px] uppercase tracking-widest text-[#9a6e04]">
                  Executive Summary
                </span>
                <p className="mt-2 text-base font-medium leading-relaxed text-[#0b2249]">
                  {svc.geoAnswerBlock}
                </p>
              </div>

              {svc.longOverview.map((para) => (
                <p
                  key={para.slice(0, 30)}
                  className="text-base leading-relaxed text-slate-700"
                >
                  {para}
                </p>
              ))}

              <p className="text-sm leading-relaxed text-slate-600">
                Explore how this capability integrates with our{" "}
                <Link href="/pan-india" className="font-semibold text-[#0b2249] underline decoration-[#d4af37]/70 underline-offset-4 hover:text-[#9a6e04]">
                  Pan-India civil construction and EPC operations
                </Link>
                {relatedProjects[0] && (
                  <>
                    , see our{" "}
                    <Link href={`/projects/${relatedProjects[0].slug}`} className="font-semibold text-[#0b2249] underline decoration-[#d4af37]/70 underline-offset-4 hover:text-[#9a6e04]">
                      {relatedProjects[0].shortTitle} case study
                    </Link>
                  </>
                )}
                {relatedInsights[0] && (
                  <>
                    , or read our technical note on{" "}
                    <Link href={`/insights/${relatedInsights[0].slug}`} className="font-semibold text-[#0b2249] underline decoration-[#d4af37]/70 underline-offset-4 hover:text-[#9a6e04]">
                      {relatedInsights[0].title}
                    </Link>
                  </>
                )}
                .
              </p>

              {/* Approvals & Typical Timelines */}
              <div className="grid gap-4 pt-2 sm:grid-cols-2">
                <div className="rounded-2xl border border-[#e2dfd7] bg-white p-5 shadow-sm">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#9a6e04]">
                    <ShieldCheck className="h-4 w-4" />
                    Approvals &amp; Statutory Readiness
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {svc.approvals}
                  </p>
                </div>
                <div className="rounded-2xl border border-[#e2dfd7] bg-white p-5 shadow-sm">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#9a6e04]">
                    <Clock className="h-4 w-4" />
                    Typical Project Timeline
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {svc.typicalTimeline}
                  </p>
                </div>
              </div>
            </div>

            {/* 4 Deliverable Bento Cards */}
            <GsapReveal stagger={0.08} className="lg:col-span-5 grid gap-4">
              {svc.deliverables.map((d) => (
                <div
                  key={d.label}
                  className="rounded-2xl border border-[#e2dfd7] bg-white p-5 shadow-sm"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#9a6e04]" />
                    <div>
                      <h2 className="font-display text-lg font-semibold text-[#0b2249]">
                        {d.label}
                      </h2>
                      <p className="mt-1 text-sm leading-relaxed text-slate-600">
                        {d.detail}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </GsapReveal>
          </div>
        </div>
      </section>

      {/* Engineering Specifications Table */}
      <section className="bg-white py-20 border-y border-[#e2dfd7]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 space-y-2">
            <span className=" text-xs uppercase tracking-[0.2em] text-[#9a6e04]">
              Technical Standards &amp; Benchmarks
            </span>
            <h2 className="font-display text-3xl font-semibold text-[#0b2249]">
              {svc.title} Specifications &amp; Client Benefits
            </h2>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-[#e2dfd7]">
            <table className="w-full min-w-[540px] text-left text-xs sm:text-sm">
              <thead className="bg-[#0b2249] text-white">
                <tr>
                  <th className="px-3.5 py-3 font-display sm:px-5 sm:py-4">Engineering Parameter</th>
                  <th className="px-3.5 py-3 font-display sm:px-5 sm:py-4">Aamira Standard</th>
                  <th className="px-3.5 py-3 font-display sm:px-5 sm:py-4">Asset Value Impact</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e2dfd7]">
                {svc.specsTable.map((row, idx) => (
                  <tr
                    key={row.parameter}
                    className={idx % 2 === 0 ? "bg-white" : "bg-[#f8f7f3]"}
                  >
                    <td className="px-5 py-4 font-semibold text-[#0b2249]">
                      {row.parameter}
                    </td>
                    <td className="px-5 py-4 text-xs text-slate-700">
                      {row.standard}
                    </td>
                    <td className="px-5 py-4 text-slate-600">{row.benefit}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <GoldSwooshDivider />

      {/* Execution Workflow */}
      <section className="bg-[#061124] py-20 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 space-y-2">
            <span className="text-xs uppercase tracking-[0.2em] text-[#d4af37]">
              Execution Workflow
            </span>
            <h2 className="font-display text-3xl font-semibold">
              Disciplined Delivery Process for {svc.shortTitle}
            </h2>
          </div>
          <GsapReveal stagger={0.08} className="grid gap-4 md:grid-cols-5">
            {svc.processSteps.map((st) => (
              <div
                key={st.step}
                className="rounded-2xl border border-[#d4af37]/25 bg-[#0b2249]/60 p-5 space-y-2"
              >
                <div className=" text-xl font-bold text-[#d4af37]">
                  {st.step}
                </div>
                <h3 className="font-display text-base font-semibold text-white">
                  {st.title}
                </h3>
                <p className="text-xs leading-relaxed text-slate-300">
                  {st.detail}
                </p>
              </div>
            ))}
          </GsapReveal>
        </div>
      </section>

      {/* Related Executed Projects & Other Verticals */}
      <section className="bg-white py-20 border-b border-[#e2dfd7]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-14">
          {relatedProjects.length > 0 && (
            <div>
              <h2 className="font-display text-2xl font-semibold text-[#0b2249] sm:text-3xl">
                Relevant Executed Works
              </h2>
              <div className="mt-6 grid gap-6 md:grid-cols-2">
                {relatedProjects.map((p) => (
                  <Link
                    key={p.slug}
                    href={`/projects/${p.slug}`}
                    className="group flex flex-col sm:flex-row overflow-hidden rounded-2xl border border-[#e2dfd7] bg-[#f8f7f3] hover:border-[#d4af37]"
                  >
                    <div className="relative h-44 w-full sm:h-auto sm:w-48 shrink-0">
                      <ArchitecturalFrame
                        src={p.image}
                        alt={p.title}
                        label={p.shortTitle}
                        sublabel="Site Photography Slot"
                        sizes="(max-width: 640px) 100vw, 200px"
                        className="h-full w-full"
                      />
                    </div>
                    <div className="p-5 space-y-1.5">
                      <div className=" text-[11px] uppercase text-[#9a6e04]">
                        {p.location}
                      </div>
                      <h3 className="font-display text-lg font-semibold text-[#0b2249] group-hover:text-[#9a6e04]">
                        {p.title}
                      </h3>
                      <p className="text-xs leading-relaxed text-slate-600 line-clamp-2">
                        {p.summary}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}

          <div>
            <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-[#9a6e04]">
              <Layers className="h-4 w-4" /> Explore Other Verticals
            </div>
            <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {otherServices.map((o) => (
                <Link
                  key={o.slug}
                  href={`/our-services/${o.slug}`}
                  className="rounded-xl border border-[#e2dfd7] bg-[#f8f7f3] p-4 hover:border-[#d4af37] transition-colors"
                >
                  <div className=" text-[11px] text-[#9a6e04]">
                    {o.index}
                  </div>
                  <div className="mt-1 font-display text-base font-semibold text-[#0b2249]">
                    {o.title}
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <PanIndiaScopeBlock
        eyebrow={`${svc.title} • Pan-India Capability`}
        title={`${svc.title} Across North, East, West & South India`}
        intro={`Aamira Infraventure executes ${svc.primaryKeyword} and ${svc.secondaryKeywords.join(", ")} with single-contract capacity up to Rs. 25 Crore and a 50+ member engineering team.`}
      />

      {/* 7 Service-Specific AEO FAQs */}
      <FaqSection
        title={`${svc.shortTitle} FAQs`}
        subtitle={`Technical, regulatory, and commercial answers for ${svc.title.toLowerCase()} across India.`}
        faqs={svc.faqs}
      />

      <SharedCTA
        eyebrow={`PLANNING A ${svc.shortTitle.toUpperCase()} PROJECT?`}
        heading={`Build Your ${svc.shortTitle} Asset With Aamira Infraventure`}
        description="Speak directly with our Pan-India civil engineering team for BOQ guidance, feasibility assessment, and turnkey execution timelines up to Rs. 25 Cr."
      />
    </>
  );
}
