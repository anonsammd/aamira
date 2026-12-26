import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowRight, CheckCircle2, MapPin } from "lucide-react";
import {
  getAllProjects,
  getInsightsBySlugs,
  getProjectBySlug,
  getRelatedProjects,
} from "@/lib/content";
import { SERVICES } from "@/data/services";
import { PROJECT_ENRICHMENTS } from "@/data/projects-enrichment";
import { SITE_URL } from "@/data/company";
import { buildMetadata, breadcrumbJsonLd, faqJsonLd } from "@/data/seo";
import {
  BlueprintRule,
  GsapReveal,
  ParallaxFrame,
} from "@/components/motion/MotionPrimitives";
import { ArchitecturalFrame } from "@/components/brand/ArchitecturalFrame";
import { GoldSwooshDivider } from "@/components/brand/GoldSwooshDivider";
import { ProjectMediaShowcase } from "@/components/projects/ProjectMediaShowcase";
import {
  GD_HOTEL_FAQS,
  GdHotelSeoDeepDive,
} from "@/components/projects/GdHotelSeoDeepDive";
import { SharedCTA } from "@/components/sections/SharedCTA";
import { JsonLd } from "@/components/sections/JsonLd";

export function generateStaticParams() {
  return getAllProjects().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const proj = getProjectBySlug(slug);
  if (!proj) return {};

  const isGdHotel = proj.slug === "the-grand-dreams-hotel-kapashera-delhi";
  const enrich = PROJECT_ENRICHMENTS[proj.slug];

  return buildMetadata({
    title: enrich?.seoTitle ?? proj.seoTitle,
    description: enrich?.seoDescription ?? proj.seoDescription,
    ogTitle: enrich?.ogTitle,
    twitterTitle: enrich?.twitterTitle,
    imageAlt: enrich?.imageAlt,
    path: `/projects/${proj.slug}`,
    keywords: [
      ...(enrich?.keywords ?? []),
      ...(isGdHotel
        ? [
            "GD Hotel Kapashera Delhi construction",
            "The Grand Dreams hotel and banquet building",
            "AroraCrest Holdings hotel project",
            "luxury hotel and hospitality construction contractors in India",
            "turnkey construction company in India",
            "civil construction and infrastructure contractors in India",
            "design and build EPC contractors in India",
            "hotel and banquet building construction company India",
            "commercial construction contractors India",
            "hospitality infrastructure builders India",
          ]
        : [
            proj.primaryKeyword,
            proj.category,
            proj.location,
            "turnkey construction company in India",
            "civil construction and infrastructure contractors in India",
          ]),
    ],
    ogImage: proj.image || undefined,
  });
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const proj = getProjectBySlug(slug);
  if (!proj) notFound();

  const otherProjects = getRelatedProjects(proj.slug, 3);
  const relatedServices = SERVICES.filter((s) =>
    proj.relatedServiceSlugs.includes(s.slug)
  );
  const relatedInsights = getInsightsBySlugs(proj.relatedInsightSlugs);

  const isGdHotel = proj.slug === "the-grand-dreams-hotel-kapashera-delhi";
  const enrich = PROJECT_ENRICHMENTS[proj.slug];

  const projectSchema = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: proj.title,
    description: enrich?.geoAnswerBlock ?? proj.summary,
    url: `${SITE_URL}/projects/${proj.slug}`,
    image: proj.image ? `${SITE_URL}${proj.image}` : `${SITE_URL}/opengraph-image`,
    creator: { "@id": `${SITE_URL}/#organization` },
    locationCreated: proj.location,
    keywords: enrich?.keywords.join(", "),
  };

  const schemas: Record<string, unknown>[] = [
    breadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "Projects", path: "/projects" },
      { name: proj.shortTitle, path: `/projects/${proj.slug}` },
    ]),
    projectSchema,
  ];

  if (proj.video) {
    schemas.push({
      "@context": "https://schema.org",
      "@type": "VideoObject",
      name: proj.video.title,
      description: proj.video.description,
      thumbnailUrl: `${SITE_URL}${proj.video.poster}`,
      contentUrl: `${SITE_URL}${proj.video.src}`,
      uploadDate: `${proj.updatedAt}T09:00:00+05:30`,
      publisher: { "@id": `${SITE_URL}/#organization` },
    });
  }

  if (isGdHotel) {
    schemas.push(faqJsonLd(GD_HOTEL_FAQS));
  } else if (enrich && enrich.faqs.length > 0) {
    schemas.push(faqJsonLd(enrich.faqs));
  }

  return (
    <>
      <JsonLd data={schemas} />

      <section className="relative bg-[#061124] pt-24 pb-10 text-white sm:pt-32 sm:pb-16 lg:pt-36 lg:pb-20">
        <div className="mx-auto max-w-7xl space-y-4 px-4 sm:space-y-6 sm:px-6 lg:px-8">
          <Link
            href="/projects"
            className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-widest text-[#e6c86b] hover:underline sm:text-xs"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> All Projects
          </Link>

          <div className="grid items-center gap-6 lg:grid-cols-12 lg:gap-10">
            <div className="space-y-3 sm:space-y-4 lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#d4af37]/40 bg-[#0b2249]/80 px-3 py-0.5 text-[10px] uppercase tracking-widest text-[#e6c86b] sm:px-3.5 sm:py-1 sm:text-[11px]">
                {proj.category}
              </div>
              <h1 className="font-display text-2xl font-semibold leading-tight sm:text-4xl lg:text-5xl">
                {proj.title}
              </h1>
              <BlueprintRule />
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[11px] text-slate-300 sm:gap-4 sm:text-xs">
                <span className="inline-flex items-center gap-1.5 text-[#e6c86b]">
                  <MapPin className="h-3.5 w-3.5" /> {proj.location}
                </span>
                <span>&bull; {proj.status}</span>
                {proj.client && <span>&bull; Client: {proj.client}</span>}
              </div>
              <p className="text-sm leading-relaxed text-slate-200 sm:text-base">
                {proj.summary}
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="relative">
                <ParallaxFrame className="relative h-56 w-full overflow-hidden rounded-2xl border border-[#d4af37]/30 shadow-2xl sm:h-80 sm:rounded-3xl">
                  <ArchitecturalFrame
                    src={proj.image}
                    alt={enrich?.imageAlt ?? `${proj.title} in ${proj.location}`}
                    label={proj.shortTitle}
                    sublabel="Site Photography Slot Prepared"
                    priority
                    sizes="(max-width: 1024px) 100vw, 45vw"
                    className="h-full w-full"
                    imgClassName="hero-image-scale object-cover"
                  />
                </ParallaxFrame>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#f8f7f3] py-10 text-[#0f172a] sm:py-20">
        <div className="mx-auto max-w-7xl space-y-8 px-4 sm:space-y-12 sm:px-6 lg:px-8">
          {/* Technical Specs Strip */}
          <GsapReveal stagger={0.07} className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {proj.specs.map((sp) => (
              <div
                key={sp.label}
                className="rounded-xl border border-[#e2dfd7] bg-white p-3.5 shadow-sm sm:rounded-2xl sm:p-5"
              >
                <div className=" text-[11px] uppercase tracking-wider text-[#9a6e04]">
                  {sp.label}
                </div>
                <div className="mt-1.5 text-sm font-bold text-[#0b2249]">
                  {sp.value}
                </div>
              </div>
            ))}
          </GsapReveal>

          {/* Case Study Scope Metrics (Size & Duration) */}
          <GsapReveal className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-[#e2dfd7] bg-white p-6 shadow-sm">
              <div className="text-xs font-semibold text-[#9a6e04]">
                Built-up Area / Scale
              </div>
              <div className="mt-1.5 text-sm font-semibold text-[#0b2249]">
                {proj.areaOrScale ?? "Available upon technical dossier request"}
              </div>
            </div>
            <div className="rounded-2xl border border-[#e2dfd7] bg-white p-6 shadow-sm">
              <div className="text-xs font-semibold text-[#9a6e04]">
                Execution Duration
              </div>
              <div className="mt-1.5 text-sm font-semibold text-[#0b2249]">
                {proj.duration ?? "Available upon technical dossier request"}
              </div>
            </div>
          </GsapReveal>

          {/* Video & Full On-Site Photography Showcase */}
          <ProjectMediaShowcase
            projectTitle={proj.shortTitle}
            video={proj.video}
            galleryItems={proj.galleryItems}
          />

          {/* Challenge & Solution */}
          <GsapReveal stagger={0.1} className="grid gap-8 md:grid-cols-2">
            <div className="rounded-3xl border border-[#e2dfd7] bg-white p-8 space-y-3">
              <span className=" text-xs uppercase tracking-widest text-[#9a6e04]">
                01 / Engineering Challenge
              </span>
              <h2 className="font-display text-2xl font-semibold text-[#0b2249]">
                Site &amp; Technical Requirements
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-slate-600">
                {proj.challenge}
              </p>
            </div>

            <div className="rounded-3xl border border-[#d4af37]/40 bg-[#0b2249] p-8 text-white space-y-3">
              <span className=" text-xs uppercase tracking-widest text-[#d4af37]">
                02 / Aamira Execution Solution
              </span>
              <h2 className="font-display text-2xl font-semibold">
                Methodical Civil Delivery
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-slate-200">
                {proj.solution}
              </p>
            </div>
          </GsapReveal>

          {/* Highlights */}
          <GsapReveal className="rounded-3xl border border-[#e2dfd7] bg-white p-8 space-y-5">
            <h2 className="font-display text-2xl font-semibold text-[#0b2249]">
              Key Engineering Deliverables &amp; Highlights
            </h2>
            <div className="grid gap-4 sm:grid-cols-2">
              {proj.highlights.map((h) => (
                <div key={h} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#9a6e04]" />
                  <span className="text-sm leading-relaxed text-slate-700">{h}</span>
                </div>
              ))}
            </div>
            <p className="border-t border-[#e2dfd7] pt-4 text-sm leading-relaxed text-slate-600">
              This project draws on our{" "}
              {relatedServices.map((svc, idx) => (
                <span key={svc.slug}>
                  {idx > 0 && " and "}
                  <Link
                    href={`/our-services/${svc.slug}`}
                    className="font-semibold text-[#0b2249] underline decoration-[#d4af37]/70 underline-offset-4 hover:text-[#9a6e04]"
                  >
                    {svc.title}
                  </Link>
                </span>
              ))}{" "}
              capabilities, coordinated from our{" "}
              <Link
                href="/pan-india"
                className="font-semibold text-[#0b2249] underline decoration-[#d4af37]/70 underline-offset-4 hover:text-[#9a6e04]"
              >
                Pan-India engineering hub
              </Link>
              {relatedInsights[0] && (
                <>
                  . Related reading:{" "}
                  <Link
                    href={`/insights/${relatedInsights[0].slug}`}
                    className="font-semibold text-[#0b2249] underline decoration-[#d4af37]/70 underline-offset-4 hover:text-[#9a6e04]"
                  >
                    {relatedInsights[0].title}
                  </Link>
                </>
              )}
              {enrich && (
                <>
                  {" "}
                  Explore our regional hub:{" "}
                  <Link
                    href={enrich.locationHref}
                    className="font-semibold text-[#0b2249] underline decoration-[#d4af37]/70 underline-offset-4 hover:text-[#9a6e04]"
                  >
                    {enrich.locationLabel}
                  </Link>
                </>
              )}
              .
            </p>
          </GsapReveal>

          {enrich && (
            <div className="rounded-3xl border-l-4 border-[#d4af37] bg-white p-6 shadow-sm sm:p-8 space-y-3">
              <div className="text-xs font-bold uppercase tracking-widest text-[#9a6e04]">
                Executive Project Summary (AEO / GEO)
              </div>
              <p className="text-sm font-medium leading-relaxed text-[#0b2249] sm:text-base">
                {enrich.geoAnswerBlock}
              </p>
            </div>
          )}

          {!isGdHotel && enrich && enrich.faqs.length > 0 && (
            <div className="rounded-3xl border border-[#e2dfd7] bg-white p-6 shadow-sm sm:p-8 space-y-4">
              <h2 className="font-display text-2xl font-semibold text-[#0b2249]">
                Project FAQs — {proj.shortTitle}
              </h2>
              <div className="divide-y divide-slate-100">
                {enrich.faqs.map((f) => (
                  <div key={f.question} className="py-4 first:pt-0 last:pb-0 space-y-1.5">
                    <h3 className="text-sm font-bold text-[#0b2249] sm:text-base">{f.question}</h3>
                    <p className="text-sm leading-relaxed text-slate-600">{f.answer}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          <GoldSwooshDivider />

          {/* More Projects */}
          <div>
            <div className="flex items-center justify-between">
              <h2 className="font-display text-2xl font-semibold text-[#0b2249]">
                More Portfolio Works
              </h2>
              <Link
                href="/projects"
                className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-[#9a6e04]"
              >
                All Projects <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
            <div className="mt-6 grid gap-6 md:grid-cols-3">
              {otherProjects.map((o) => (
                <Link
                  key={o.slug}
                  href={`/projects/${o.slug}`}
                  className="group overflow-hidden rounded-2xl border border-[#e2dfd7] bg-white hover:border-[#d4af37]"
                >
                  <div className="relative h-44 w-full">
                    <ArchitecturalFrame
                      src={o.image}
                      alt={o.title}
                      label={o.shortTitle}
                      sublabel="Site Photography Slot"
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="h-full w-full"
                    />
                  </div>
                  <div className="p-4">
                    <div className=" text-[10px] uppercase text-[#9a6e04]">
                      {o.location}
                    </div>
                    <div className="mt-1 font-display text-base font-semibold text-[#0b2249] group-hover:text-[#9a6e04]">
                      {o.shortTitle}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {isGdHotel && <GdHotelSeoDeepDive />}

      <SharedCTA />
    </>
  );
}
