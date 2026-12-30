import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  CheckCircle2,
  Compass,
  MapPin,
  ShieldCheck,
} from "lucide-react";
import { LOCATIONS, getLocationBySlug } from "@/data/locations";
import { LOCATION_ENRICHMENTS } from "@/data/locations-enrichment";
import { SERVICES } from "@/data/services";
import { getProjectsBySlugs } from "@/lib/content";
import {
  buildMetadata,
  breadcrumbJsonLd,
  faqJsonLd,
  locationBusinessJsonLd,
} from "@/data/seo";
import { BlueprintRule, GsapReveal } from "@/components/motion/MotionPrimitives";
import { ArchitecturalFrame } from "@/components/brand/ArchitecturalFrame";
import { GoldSwooshDivider } from "@/components/brand/GoldSwooshDivider";
import { FaqSection } from "@/components/sections/FaqSection";
import { QuoteForm } from "@/components/forms/QuoteForm";
import { SharedCTA } from "@/components/sections/SharedCTA";
import { JsonLd } from "@/components/sections/JsonLd";

const STANDALONE_LOCATION_SLUGS = new Set([
  "gurugram",
  "delhi",
  "delhi-ncr",
  "haryana",
  "noida",
  "greater-noida",
  "patna",
  "jaipur",
  "ahmedabad",
]);

export function generateStaticParams() {
  return LOCATIONS.filter((loc) => !STANDALONE_LOCATION_SLUGS.has(loc.slug)).map((loc) => ({
    slug: loc.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const loc = getLocationBySlug(slug);
  if (!loc) return {};
  const enrich = LOCATION_ENRICHMENTS[loc.slug];

  return buildMetadata({
    title: enrich?.seoTitle ?? loc.seoTitle,
    description: enrich?.seoDescription ?? loc.seoDescription,
    ogTitle: enrich?.ogTitle,
    twitterTitle: enrich?.twitterTitle,
    imageAlt: loc.heroImageAlt,
    path: `/locations/${loc.slug}`,
    keywords: [
      loc.primaryKeyword,
      ...loc.secondaryKeywords,
      ...(enrich?.genericKeywords ?? []),
    ],
    ogImage: loc.heroImage || undefined,
  });
}

export default async function LocationDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const loc = getLocationBySlug(slug);
  if (!loc) notFound();

  const enrich = LOCATION_ENRICHMENTS[loc.slug];
  const allFaqs = [...loc.faqs, ...(enrich?.extraFaqs ?? [])];
  const fullDeepGuide = loc.deepGuide ?? enrich?.extraDeepGuide ?? [];
  const featuredProjects = getProjectsBySlugs(loc.featuredProjectSlugs);
  const recommendedServices = SERVICES.filter((s) =>
    loc.recommendedServiceSlugs.includes(s.slug)
  );
  const siblingLocations = LOCATIONS.filter((l) => l.slug !== loc.slug).slice(0, 8);

  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Locations", path: "/locations" },
            { name: loc.name, path: `/locations/${loc.slug}` },
          ]),
          locationBusinessJsonLd({
            slug: loc.slug,
            name: loc.name,
            regionLabel: loc.regionLabel,
            description: loc.geoAnswerBlock,
            areaServed: loc.areaServed,
            services: recommendedServices.map((s) => s.title),
          }),
          faqJsonLd(allFaqs),
        ]}
      />

      {/* ============================
          HERO — DISTINCT PER VARIANT
          ============================ */}
      {loc.layoutVariant === "hq-flagship" && (
        <section className="relative overflow-hidden bg-blueprint-dark pt-24 pb-12 text-white sm:pt-32 sm:pb-16 lg:pt-36 lg:pb-20">
          <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
            <div className="space-y-4 lg:col-span-7">
              <Link
                href="/locations"
                className="inline-flex items-center gap-1.5 text-xs uppercase tracking-widest text-[#e6c86b] hover:underline"
              >
                <ArrowLeft className="h-3.5 w-3.5" /> All Service Locations
              </Link>
              <div className="inline-flex items-center gap-2 rounded-full border border-[#d4af37]/40 bg-[#0b2249] px-3.5 py-1 text-[11px] font-semibold text-[#e6c86b]">
                <MapPin className="h-3.5 w-3.5" /> {loc.badge}
              </div>
              <h1 className="font-display text-3xl font-semibold leading-tight sm:text-4xl lg:text-6xl">
                {loc.h1}
              </h1>
              <BlueprintRule />
              <p className="text-sm leading-relaxed text-slate-200 sm:text-lg">
                {loc.heroSummary}
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href="#local-quote"
                  className="btn-gold inline-flex items-center gap-2 rounded-full px-6 py-3 text-xs font-bold text-[#061124]"
                >
                  Request {loc.name} Quote <ArrowRight className="h-3.5 w-3.5" />
                </a>
                <Link
                  href="/projects"
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3 text-xs font-bold text-white hover:border-[#d4af37]"
                >
                  View Portfolio
                </Link>
              </div>
            </div>
            <div className="lg:col-span-5">
              <div className="relative h-64 overflow-hidden rounded-3xl border border-[#d4af37]/30 shadow-2xl sm:h-96">
                <Image
                  src={loc.heroImage}
                  alt={loc.heroImageAlt}
                  fill
                  preload
                  fetchPriority="high"
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </section>
      )}

      {loc.layoutVariant === "project-spotlight" && (
        <section className="relative overflow-hidden bg-[#061124] pt-24 pb-12 text-white sm:pt-32 sm:pb-16 lg:pt-36 lg:pb-20">
          <Image
            src={loc.heroImage}
            alt={loc.heroImageAlt}
            fill
            preload
            fetchPriority="high"
            sizes="100vw"
            className="object-cover opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#061124] via-[#061124]/80 to-[#061124]/60" />
          <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Link
              href="/locations"
              className="inline-flex items-center gap-1.5 text-xs uppercase tracking-widest text-[#e6c86b] hover:underline"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> All Service Locations
            </Link>
            <div className="mt-5 max-w-4xl space-y-4">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#d4af37] px-3.5 py-1 text-[11px] font-bold text-[#061124]">
                <CheckCircle2 className="h-3.5 w-3.5" /> {loc.badge}
              </span>
              <h1 className="font-display text-3xl font-semibold leading-tight sm:text-4xl lg:text-6xl">
                {loc.h1}
              </h1>
              <p className="max-w-3xl text-sm leading-relaxed text-slate-200 sm:text-lg">
                {loc.heroSummary}
              </p>
            </div>
          </div>
        </section>
      )}

      {(loc.layoutVariant === "corridor-matrix" ||
        loc.layoutVariant === "industrial-guide") && (
        <section className="bg-blueprint-dark pt-24 pb-12 text-white sm:pt-32 sm:pb-16 lg:pt-36 lg:pb-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Link
              href="/locations"
              className="inline-flex items-center gap-1.5 text-xs uppercase tracking-widest text-[#e6c86b] hover:underline"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> All Service Locations
            </Link>
            <div className="mt-5 grid items-end gap-8 lg:grid-cols-12">
              <div className="space-y-4 lg:col-span-8">
                <div className="text-xs font-semibold uppercase tracking-widest text-[#d4af37]">
                  {loc.badge}
                </div>
                <h1 className="font-display text-3xl font-semibold leading-tight sm:text-4xl lg:text-6xl">
                  {loc.h1}
                </h1>
                <BlueprintRule />
                <p className="text-sm leading-relaxed text-slate-200 sm:text-lg">
                  {loc.heroSummary}
                </p>
              </div>
              <div className="rounded-2xl border border-[#d4af37]/30 bg-white/[0.04] p-5 lg:col-span-4">
                <div className="text-[11px] font-semibold uppercase tracking-wider text-[#d4af37]">
                  Region Seismic Rating
                </div>
                <div className="mt-1 text-sm font-semibold text-white">
                  {loc.seismicZone}
                </div>
                <a
                  href="#local-quote"
                  className="btn-gold mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-2.5 text-xs font-bold text-[#061124]"
                >
                  Get {loc.name} Estimate <ArrowRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ============================
          HIGHLIGHTS STRIP
          ============================ */}
      <section className="border-y border-[#d4af37]/30 bg-[#0b2249] py-6 text-white">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-4 px-4 sm:px-6 lg:grid-cols-4 lg:px-8">
          {loc.highlights.map((h) => (
            <div
              key={h.label}
              className="rounded-xl border border-white/10 bg-white/[0.04] p-4"
            >
              <div className="text-[11px] uppercase tracking-wider text-[#d4af37]">
                {h.label}
              </div>
              <div className="mt-1 font-display text-2xl font-bold text-white">
                {h.value}
              </div>
              <div className="mt-0.5 text-xs text-slate-300">{h.detail}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ============================
          GEO EXECUTIVE ANSWER + EDITORIAL
          ============================ */}
      <section className="bg-[#f8f7f3] py-12 text-[#0f172a] sm:py-20">
        <div className="mx-auto grid max-w-7xl items-start gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="space-y-6 lg:col-span-7">
            {/* Self-contained AI-Citable Answer Block (top 30% of page) */}
            <div className="rounded-2xl border-l-4 border-[#d4af37] bg-white p-6 shadow-sm">
              <div className="text-[11px] font-semibold uppercase tracking-widest text-[#9a6e04]">
                Executive Summary &bull; {loc.regionLabel}
              </div>
              <p className="mt-2 text-base font-medium leading-relaxed text-[#0b2249]">
                {loc.geoAnswerBlock}
              </p>
            </div>

            <h2 className="font-display text-2xl font-semibold text-[#0b2249] sm:text-3xl">
              {loc.editorialTitle}
            </h2>
            {loc.editorialParagraphs.map((para) => (
              <p
                key={para.slice(0, 32)}
                className="text-sm leading-relaxed text-slate-700 sm:text-base"
              >
                {para}
              </p>
            ))}

            <div className="rounded-2xl border border-[#e2dfd7] bg-white p-5 text-sm text-slate-700">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#9a6e04]">
                <ShieldCheck className="h-4 w-4" /> Geotechnical &amp; Authority Note
              </div>
              <p className="mt-2 leading-relaxed">{loc.soilAndWaterNote}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {loc.authorities.map((a) => (
                  <span
                    key={a}
                    className="rounded-full border border-[#e2dfd7] bg-[#f8f7f3] px-3 py-1 text-xs font-semibold text-[#0b2249]"
                  >
                    {a}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Contextual Keyword-Rich Internal Links + Core Services */}
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-3xl border border-[#e2dfd7] bg-white p-6 shadow-sm">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#9a6e04]">
                <Compass className="h-4 w-4" /> Explore Related Capabilities
              </div>
              <ul className="mt-4 space-y-3">
                {loc.contextualLinks.map((lnk) => (
                  <li key={lnk.href} className="border-b border-slate-100 pb-3 last:border-0 last:pb-0">
                    <Link
                      href={lnk.href}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold capitalize text-[#0b2249] underline decoration-[#d4af37]/70 underline-offset-4 hover:text-[#9a6e04]"
                    >
                      {lnk.label}
                      <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[#9a6e04]" />
                    </Link>
                    <p className="mt-1 text-xs text-slate-500">{lnk.context}</p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-3xl border border-[#d4af37]/30 bg-[#0b2249] p-6 text-white">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#d4af37]">
                <Building2 className="h-4 w-4" /> Construction Services in {loc.name}
              </div>
              <div className="mt-4 grid gap-2.5">
                {recommendedServices.map((svc) => (
                  <Link
                    key={svc.slug}
                    href={`/our-services/${svc.slug}`}
                    className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-xs font-semibold text-white transition-colors hover:border-[#d4af37] hover:text-[#e6c86b]"
                  >
                    <span>
                      {svc.shortTitle} Construction in {loc.name}
                    </span>
                    <ArrowRight className="h-3.5 w-3.5 text-[#d4af37]" />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================
          LOCAL CORRIDORS GRID
          ============================ */}
      <section className="border-y border-[#e2dfd7] bg-white py-12 text-[#0f172a] sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 space-y-2">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#9a6e04]">
              Active Micro-Markets &amp; Industrial Estates
            </span>
            <h2 className="font-display text-2xl font-semibold text-[#0b2249] sm:text-4xl">
              Zones We Serve Across {loc.name}
            </h2>
          </div>
          <GsapReveal
            stagger={0.08}
            className={`grid gap-5 md:grid-cols-2 ${
              loc.corridors.length >= 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"
            }`}
          >
            {loc.corridors.map((c) => (
              <div
                key={c.name}
                className="rounded-2xl border border-[#e2dfd7] bg-[#f8f7f3] p-6 space-y-2"
              >
                <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#9a6e04]">
                  <MapPin className="h-3.5 w-3.5" /> {c.focus}
                </div>
                <h3 className="font-display text-lg font-semibold text-[#0b2249]">
                  {c.name}
                </h3>
                <p className="text-xs leading-relaxed text-slate-600">
                  {c.assetTypes}
                </p>
              </div>
            ))}
          </GsapReveal>
        </div>
      </section>

      {/* ============================
          LOCAL PROJECTS PROOF
          ============================ */}
      {featuredProjects.length > 0 && (
        <section className="bg-[#f8f7f3] py-12 text-[#0f172a] sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div className="space-y-2">
                <span className="text-xs font-semibold uppercase tracking-widest text-[#9a6e04]">
                  Real Engineering Proof
                </span>
                <h2 className="font-display text-2xl font-semibold text-[#0b2249] sm:text-4xl">
                  Relevant Projects &amp; Case Studies
                </h2>
              </div>
              <Link
                href="/projects"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0b2249] hover:text-[#9a6e04]"
              >
                All Projects <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {featuredProjects.map((p) => (
                <Link
                  key={p.slug}
                  href={`/projects/${p.slug}`}
                  className="group overflow-hidden rounded-3xl border border-[#e2dfd7] bg-white shadow-sm transition-all hover:-translate-y-1 hover:border-[#d4af37] hover:shadow-xl"
                >
                  <div className="relative h-52 w-full">
                    <ArchitecturalFrame
                      src={p.image}
                      alt={p.title}
                      label={p.shortTitle}
                      sublabel={p.location}
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="h-full w-full"
                    />
                  </div>
                  <div className="space-y-2 p-6">
                    <div className="text-[11px] font-semibold text-[#9a6e04]">
                      {p.location} &bull; {p.status}
                    </div>
                    <h3 className="font-display text-lg font-semibold leading-snug text-[#0b2249] group-hover:text-[#9a6e04]">
                      {p.title}
                    </h3>
                    <p className="line-clamp-2 text-xs leading-relaxed text-slate-600">
                      {p.summary}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <GoldSwooshDivider />

      {/* ============================
          LOCAL SPECS / COMPLIANCE TABLE
          ============================ */}
      <section className="bg-white py-12 text-[#0f172a] sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 space-y-2">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#9a6e04]">
              Technical Benchmarks &amp; Bylaws
            </span>
            <h2 className="font-display text-2xl font-semibold text-[#0b2249] sm:text-3xl">
              {loc.name} Engineering Standards &amp; Client Impact
            </h2>
          </div>
          <div className="overflow-x-auto rounded-2xl border border-[#e2dfd7]">
            <table className="w-full min-w-[560px] text-left text-xs sm:text-sm">
              <thead className="bg-[#0b2249] text-white">
                <tr>
                  <th className="px-5 py-4 font-display">Focus Area</th>
                  <th className="px-5 py-4 font-display">Regional Standard / Code</th>
                  <th className="px-5 py-4 font-display">Client Asset Benefit</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e2dfd7]">
                {loc.specsTable.map((row, idx) => (
                  <tr
                    key={row.topic}
                    className={idx % 2 === 0 ? "bg-white" : "bg-[#f8f7f3]"}
                  >
                    <td className="px-5 py-4 font-semibold text-[#0b2249]">
                      {row.topic}
                    </td>
                    <td className="px-5 py-4 text-slate-700">
                      {row.localStandard}
                    </td>
                    <td className="px-5 py-4 text-slate-600">
                      {row.engineeringImpact}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ============================
          LOCAL DEEP GUIDE + FAQs
          ============================ */}
      {fullDeepGuide.length > 0 && (
        <section className="border-t border-[#e2dfd7] bg-[#f8f7f3] py-12 text-[#0f172a] sm:py-20">
          <div className="mx-auto max-w-6xl space-y-8 px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl space-y-2">
              <span className="text-xs font-semibold uppercase tracking-widest text-[#9a6e04]">
                In-Depth Engineering &amp; Buyer Guide
              </span>
              <h2 className="font-display text-2xl font-semibold text-[#0b2249] sm:text-4xl">
                Planning &amp; Executing Construction Projects in {loc.name}
              </h2>
            </div>
            <div className="grid gap-6">
              {fullDeepGuide.map((sec) => (
                <article
                  key={sec.heading}
                  className="space-y-4 rounded-3xl border border-[#e2dfd7] bg-white p-6 shadow-sm sm:p-8"
                >
                  <h3 className="font-display text-xl font-semibold text-[#0b2249] sm:text-2xl">
                    {sec.heading}
                  </h3>
                  {sec.paragraphs.map((p) => (
                    <p
                      key={p.slice(0, 32)}
                      className="text-sm leading-relaxed text-slate-700 sm:text-base"
                    >
                      {p}
                    </p>
                  ))}
                  {sec.bullets && sec.bullets.length > 0 && (
                    <ul className="grid gap-2.5 border-t border-slate-100 pt-4 sm:grid-cols-2">
                      {sec.bullets.map((b) => (
                        <li
                          key={b.slice(0, 24)}
                          className="flex items-start gap-2.5 text-xs leading-relaxed text-slate-700 sm:text-sm"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#9a6e04]" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      <FaqSection
        title={`${loc.name} Construction & EPC FAQs`}
        subtitle={`Direct answers for commercial, hospital, hotel, and industrial promoters in ${loc.regionLabel}.`}
        faqs={allFaqs}
        theme="light"
      />

      {/* ============================
          LOCAL QUOTE FORM + SIBLING HUBS
          ============================ */}
      <section
        id="local-quote"
        className="scroll-mt-24 border-t border-[#e2dfd7] bg-white py-12 sm:py-20"
      >
        <div className="mx-auto grid max-w-6xl items-start gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="space-y-4 lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#9a6e04]">
              Local Engineering Desk
            </p>
            <h2 className="font-display text-2xl font-semibold text-[#0b2249] sm:text-4xl">
              Start Your {loc.name} Construction Project
            </h2>
            <p className="text-sm leading-relaxed text-slate-600">
              Share your plot size, building type, and expected timeline for a technical review from our Gurugram-based engineering leadership.
            </p>
            <div className="pt-2">
              <div className="mb-2 text-xs font-bold uppercase tracking-wider text-[#0b2249]">
                Other Regional Service Hubs
              </div>
              <div className="flex flex-wrap gap-2">
                {siblingLocations.map((s) => (
                  <Link
                    key={s.slug}
                    href={`/locations/${s.slug}`}
                    className="rounded-full border border-[#e2dfd7] bg-[#f8f7f3] px-3 py-1.5 text-xs font-semibold text-[#0b2249] hover:border-[#d4af37] hover:text-[#9a6e04]"
                  >
                    {s.name}
                  </Link>
                ))}
              </div>
            </div>
          </div>
          <div className="rounded-3xl border border-[#e2dfd7] bg-[#f8f7f3] p-5 shadow-sm sm:p-8 lg:col-span-7">
            <QuoteForm formType={`Location Page — ${loc.name}`} />
          </div>
        </div>
      </section>

      <SharedCTA />
    </>
  );
}
