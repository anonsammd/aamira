import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowRight, CheckCircle2, MapPin } from "lucide-react";
import {
  getAllProjects,
  getInsightsBySlugs,
  getProjectBySlug,
  getRelatedProjects,
} from "@/lib/content";
import { SERVICES } from "@/data/services";
import { SITE_URL } from "@/data/company";
import { buildMetadata, breadcrumbJsonLd } from "@/data/seo";
import {
  BlueprintRule,
  GsapReveal,
  ParallaxFrame,
} from "@/components/motion/MotionPrimitives";
import { GoldSwooshDivider } from "@/components/brand/GoldSwooshDivider";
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

  return buildMetadata({
    title: proj.seoTitle,
    description: proj.seoDescription,
    path: `/projects/${proj.slug}`,
    keywords: [proj.primaryKeyword, proj.category, proj.location],
    ogImage: proj.image,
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

  const projectSchema = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: proj.title,
    description: proj.summary,
    url: `${SITE_URL}/projects/${proj.slug}`,
    image: `${SITE_URL}${proj.image}`,
    creator: { "@id": `${SITE_URL}/#organization` },
    locationCreated: proj.location,
  };

  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Projects", path: "/projects" },
            { name: proj.shortTitle, path: `/projects/${proj.slug}` },
          ]),
          projectSchema,
        ]}
      />

      <section className="relative bg-[#061124] pt-36 pb-20 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">
          <Link
            href="/projects"
            className="inline-flex items-center gap-1.5 text-xs uppercase tracking-widest text-[#e6c86b] hover:underline"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> All Projects
          </Link>

          <div className="grid gap-10 lg:grid-cols-12 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#d4af37]/40 bg-[#0b2249]/80 px-3.5 py-1 text-[11px] uppercase tracking-widest text-[#e6c86b]">
                {proj.category}
              </div>
              <h1 className="font-display text-3xl font-semibold leading-tight sm:text-4xl lg:text-5xl">
                {proj.title}
              </h1>
              <BlueprintRule />
              <div className="flex flex-wrap items-center gap-4 text-xs text-slate-300">
                <span className="inline-flex items-center gap-1.5 text-[#e6c86b]">
                  <MapPin className="h-3.5 w-3.5" /> {proj.location}
                </span>
                <span>&bull; {proj.status}</span>
                {proj.client && <span>&bull; Client: {proj.client}</span>}
              </div>
              <p className="text-base leading-relaxed text-slate-200">
                {proj.summary}
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="relative">
                <ParallaxFrame className="relative h-72 w-full overflow-hidden rounded-3xl border border-[#d4af37]/30 shadow-2xl sm:h-80">
                  <Image
                    src={proj.image}
                    alt={
                      proj.isIllustrative
                        ? `Illustrative visual for ${proj.title}`
                        : `${proj.title} in ${proj.location}`
                    }
                    fill
                    preload
                    fetchPriority="high"
                    sizes="(max-width: 1024px) 100vw, 45vw"
                    className="hero-image-scale object-cover"
                  />
                </ParallaxFrame>
                {proj.isIllustrative && (
                  <span className="absolute right-3 bottom-3 rounded-full border border-white/15 bg-[#061124]/75 px-2.5 py-0.5 text-[10px] font-medium text-slate-200">
                    Illustrative image
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#f8f7f3] py-20 text-[#0f172a]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Technical Specs Strip */}
          <GsapReveal stagger={0.07} className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {proj.specs.map((sp) => (
              <div
                key={sp.label}
                className="rounded-2xl border border-[#e2dfd7] bg-white p-5 shadow-sm"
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
                href="/delhi-ncr"
                className="font-semibold text-[#0b2249] underline decoration-[#d4af37]/70 underline-offset-4 hover:text-[#9a6e04]"
              >
                Gurgaon &amp; Delhi NCR engineering hub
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
              .
            </p>
          </GsapReveal>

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
                    <Image
                      src={o.image}
                      alt={o.isIllustrative ? `Illustrative visual for ${o.title}` : o.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover"
                    />
                    {o.isIllustrative && (
                      <span className="absolute right-2 bottom-2 rounded-full border border-white/15 bg-[#061124]/75 px-2 py-0.5 text-[10px] font-medium text-slate-200">
                        Illustrative image
                      </span>
                    )}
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

      <SharedCTA />
    </>
  );
}
