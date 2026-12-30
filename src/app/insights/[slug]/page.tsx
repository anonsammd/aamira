import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, Clock } from "lucide-react";
import {
  getAllInsights,
  getInsightBySlug,
  getProjectsBySlugs,
} from "@/lib/content";
import { SERVICES } from "@/data/services";
import { COMPANY, SITE_URL } from "@/data/company";
import { AAMIRA_BRAND_FAQS } from "@/data/faqs";
import { buildMetadata, breadcrumbJsonLd, faqJsonLd } from "@/data/seo";
import { BlueprintRule, GsapReveal } from "@/components/motion/MotionPrimitives";
import { GoldSwooshDivider } from "@/components/brand/GoldSwooshDivider";
import { FaqSection } from "@/components/sections/FaqSection";
import { SharedCTA } from "@/components/sections/SharedCTA";
import { JsonLd } from "@/components/sections/JsonLd";

export function generateStaticParams() {
  return getAllInsights().map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const art = getInsightBySlug(slug);
  if (!art) return {};

  return buildMetadata({
    title: art.seoTitle,
    description: art.seoDescription,
    path: `/insights/${art.slug}`,
    type: "article",
  });
}

export default async function InsightArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const art = getInsightBySlug(slug);
  if (!art) notFound();

  const relatedServices = SERVICES.filter((s) =>
    art.relatedServiceSlugs.includes(s.slug)
  );
  const relatedProjects = getProjectsBySlugs(art.relatedProjectSlugs);

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: art.title,
    description: art.seoDescription,
    image: `${SITE_URL}/opengraph-image`,
    datePublished: art.publishedAt,
    dateModified: art.publishedAt,
    author: { "@id": `${SITE_URL}/leadership#manish-rai` },
    publisher: { "@id": `${SITE_URL}/#organization` },
    mainEntityOfPage: `${SITE_URL}/insights/${art.slug}`,
  };

  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Insights", path: "/insights" },
            { name: art.title, path: `/insights/${art.slug}` },
          ]),
          articleJsonLd,
          faqJsonLd(AAMIRA_BRAND_FAQS),
        ]}
      />

      <section className="bg-blueprint-dark pt-24 pb-10 text-white sm:pt-32 sm:pb-14 lg:pt-36 lg:pb-16">
        <div className="mx-auto max-w-4xl space-y-3 px-4 sm:space-y-5 sm:px-6 lg:px-8">
          <Link
            href="/insights"
            className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-widest text-[#e6c86b] hover:underline sm:text-xs"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Back to Insights
          </Link>
          <div className="flex flex-wrap items-center gap-3 text-[11px] text-[#d4af37] sm:gap-4 sm:text-xs">
            <span>{art.category}</span>
            <span>&bull; {art.publishedAt}</span>
            <span className="inline-flex items-center gap-1 text-slate-300">
              <Clock className="h-3.5 w-3.5" /> {art.readTime}
            </span>
          </div>
          <h1 className="font-display text-2xl font-semibold leading-tight sm:text-4xl lg:text-5xl">
            {art.title}
          </h1>
          <BlueprintRule />
          <p className="text-sm text-slate-300">
            Reviewed by {COMPANY.leadership.name}, {COMPANY.leadership.role}
          </p>
        </div>
      </section>

      <article className="bg-[#f8f7f3] py-10 text-[#0f172a] sm:py-16">
        <div className="mx-auto max-w-4xl space-y-6 px-4 sm:space-y-10 sm:px-6 lg:px-8">
          <GsapReveal className="space-y-2.5 rounded-2xl border border-[#d4af37]/40 bg-white p-5 shadow-sm sm:space-y-3 sm:rounded-3xl sm:p-7">
            <div className=" text-xs uppercase tracking-widest text-[#9a6e04]">
              Key Engineering Takeaways
            </div>
            <ul className="space-y-2.5">
              {art.keyTakeaways.map((k) => (
                <li key={k} className="flex items-start gap-2.5 text-sm text-slate-700">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#9a6e04]" />
                  <span>{k}</span>
                </li>
              ))}
            </ul>
          </GsapReveal>

          <GsapReveal className="space-y-6 rounded-2xl border border-[#e2dfd7] bg-white p-5 sm:space-y-8 sm:rounded-3xl sm:p-10">
            {art.sections.map((sec) => (
              <section key={sec.heading} className="space-y-3">
                <h2 className="font-display text-2xl font-semibold text-[#0b2249]">
                  {sec.heading}
                </h2>
                <p className="text-base leading-relaxed text-slate-700">
                  {sec.body}
                </p>
              </section>
            ))}

            <p className="border-t border-[#e2dfd7] pt-6 text-sm leading-relaxed text-slate-600">
              Planning a build{" "}
              <Link href="/pan-india" className="font-semibold text-[#0b2249] underline decoration-[#d4af37]/70 underline-offset-4 hover:text-[#9a6e04]">
                anywhere in India
              </Link>
              ? Explore our{" "}
              {relatedServices.map((svc, idx) => (
                <span key={svc.slug}>
                  {idx > 0 && ", "}
                  <Link
                    href={`/our-services/${svc.slug}`}
                    className="font-semibold text-[#0b2249] underline decoration-[#d4af37]/70 underline-offset-4 hover:text-[#9a6e04]"
                  >
                    {svc.title}
                  </Link>
                </span>
              ))}
              {relatedProjects.length > 0 && (
                <>
                  {" "}services and review relevant executed works including{" "}
                  {relatedProjects.map((proj, idx) => (
                    <span key={proj.slug}>
                      {idx > 0 && " and "}
                      <Link
                        href={`/projects/${proj.slug}`}
                        className="font-semibold text-[#0b2249] underline decoration-[#d4af37]/70 underline-offset-4 hover:text-[#9a6e04]"
                      >
                        {proj.shortTitle}
                      </Link>
                    </span>
                  ))}
                </>
              )}
              .
            </p>
          </GsapReveal>
        </div>
      </article>

      <GoldSwooshDivider />

      <FaqSection
        title="About Aamira — Brand & Project FAQs"
        faqs={AAMIRA_BRAND_FAQS}
      />

      <SharedCTA />
    </>
  );
}
