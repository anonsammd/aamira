import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Building2,
  Compass,
  HardHat,
  Layers,
  MapPin,
  ShieldCheck,
} from "lucide-react";
import { COMPANY } from "@/data/company";
import { SERVICES } from "@/data/services";
import { getAllProjects } from "@/lib/content";
import { HOME_FAQS } from "@/data/faqs";
import { buildMetadata, faqJsonLd } from "@/data/seo";
import { HomeHero } from "@/components/home/HomeHero";
import { StackedServices } from "@/components/home/StackedServices";
import { SidewaysJourney } from "@/components/home/SidewaysJourney";
import { GiantTypeBanner } from "@/components/home/GiantTypeBanner";
import { ArchitecturalFrame } from "@/components/brand/ArchitecturalFrame";
import { GoldSwooshDivider } from "@/components/brand/GoldSwooshDivider";
import {
  AnimatedCounter,
  BlueprintRule,
  GsapReveal,
  ParallaxFrame,
} from "@/components/motion/MotionPrimitives";
import { OurTeamSection } from "@/components/sections/OurTeamSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { SharedCTA } from "@/components/sections/SharedCTA";
import { QuoteForm } from "@/components/forms/QuoteForm";
import { JsonLd } from "@/components/sections/JsonLd";

export const metadata = buildMetadata({
  title: "Aamira Infraventure | Turnkey Construction Company India",
  description:
    "Turnkey construction company in India. Civil construction, PEB warehouses, hospitals, hotels, malls & Design-Build EPC contractors by Aamira Infraventure.",
  path: "/",
  keywords: COMPANY.keywords.slice(0, 8),
});

const FEATURED_SLUGS = [
  "hospitals-healthcare-construction",
  "hotels-hospitality-construction",
  "malls-retail-construction",
  "design-and-build",
];

const PILLARS = [
  {
    icon: Compass,
    num: "01",
    title: "End-to-End Project Execution",
    desc: "From feasibility and statutory coordination to RCC/PEB framing, MEP services, and final handover, every phase is governed under one accountable schedule.",
  },
  {
    icon: HardHat,
    num: "02",
    title: "Experienced Engineering Team",
    desc: "Led by 14+ years of hands-on civil execution experience, our site engineers enforce strict bar-bending, concrete mix, and safety protocols.",
  },
  {
    icon: ShieldCheck,
    num: "03",
    title: "Quality Built To Last",
    desc: "Seismic Zone-IV detailing, multi-coat crystalline waterproofing, and accredited material lab testing ensure long-term structural performance.",
  },
];

const PROCESS_STEPS = [
  {
    step: "01",
    title: "Site & Feasibility Audit",
    desc: "Soil, topography, FAR/bylaws & capex viability study.",
  },
  {
    step: "02",
    title: "Value-Engineered Design",
    desc: "Architectural, structural & clash-free MEP alignment.",
  },
  {
    step: "03",
    title: "Locked BOQ & Schedule",
    desc: "Transparent specs, mill-certified steel & S-curve milestones.",
  },
  {
    step: "04",
    title: "Disciplined Execution",
    desc: "Daily QA/QC inspections, weekly reports & safety gates.",
  },
  {
    step: "05",
    title: "Commissioning & Keys",
    desc: "Testing, snag closure, as-built dossiers & handover.",
  },
];

export default function HomePage() {
  const projects = getAllProjects();
  const visibleHomeServices = SERVICES;
  const featuredServices = FEATURED_SLUGS.map((slug) =>
    visibleHomeServices.find((s) => s.slug === slug)
  ).filter((s): s is (typeof SERVICES)[number] => Boolean(s));

  return (
    <>
      <JsonLd data={faqJsonLd(HOME_FAQS)} />

      {/* 1. Hero: visible instantly, gentle image scale only */}
      <HomeHero />

      {/* 2. Stats Strip (includes relocated engineering desk & Zone-IV facts) */}
      <section className="border-y border-[#d4af37]/30 bg-[#0b2249] py-6 text-white sm:py-10">
        <div className="mx-auto max-w-7xl space-y-4 px-4 sm:space-y-6 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-2.5 sm:gap-5 lg:grid-cols-4 lg:gap-6">
            {COMPANY.stats.map((st) => (
              <div
                key={st.label}
                className="rounded-xl border border-white/10 bg-white/[0.04] p-3.5 text-center sm:rounded-2xl sm:p-5 sm:text-left"
              >
                <div className="font-display text-2xl font-bold text-[#e6c86b] sm:text-4xl">
                  <AnimatedCounter value={st.value} suffix={st.suffix} />
                </div>
                <div className="mt-0.5 text-xs font-semibold text-white sm:mt-1 sm:text-sm">
                  {st.label}
                </div>
                <div className="mt-0.5 text-[10px] leading-snug text-slate-300 sm:text-xs">{st.sub}</div>
              </div>
            ))}
          </div>

          <div className="flex flex-col gap-2.5 rounded-xl border border-[#d4af37]/25 bg-[#061124]/60 px-3.5 py-3 text-[11px] text-slate-200 sm:gap-4 sm:rounded-2xl sm:px-6 sm:py-4 sm:text-xs lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-start gap-2.5 sm:items-center">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#d4af37] sm:mt-0" />
              <span>
                <strong className="text-[#e6c86b]">
                  IS-Code Structural &amp; EHS Rigor
                </strong>{" "}
                &bull; {COMPANY.legalName} — Pan-India turnkey construction
                company, Design &amp; Build EPC, and multi-discipline civil
                infrastructure execution
              </span>
            </div>
            <div className="flex items-start gap-2 text-slate-300 sm:items-center lg:shrink-0">
              <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#d4af37] sm:mt-0" />
              <span>Pan-India Execution &bull; Evolved from MR Infratech Projects (Est. 2018)</span>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Stacked Sticky Panels (Hospitals, Hotels, Malls, Design & Build) + All 9 Services */}
      <StackedServices
        featuredServices={featuredServices}
        allServices={visibleHomeServices}
      />

      <GoldSwooshDivider dark />

      {/* 4. Sideways Journey: 5 Process Steps (Horizontal pinned on desktop, vertical timeline on mobile) */}
      <SidewaysJourney steps={PROCESS_STEPS} />

      {/* 5. Giant Type: "Building today, shaping tomorrow" with Gold Swoosh */}
      <GiantTypeBanner />

      {/* 6a. Projects Portfolio */}
      <section className="bg-[#f8f7f3] py-12 text-[#0f172a] sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end md:gap-6">
            <div className="max-w-2xl space-y-2 sm:space-y-3">
              <p className="text-xs font-semibold text-[#9a6e04] sm:text-sm">
                Proven Execution Track Record
              </p>
              <h2 className="font-display text-2xl font-semibold leading-tight text-[#0b2249] sm:text-4xl lg:text-5xl">
                Projects That Define Our Engineering Work
              </h2>
            </div>
            <div className="grid w-full grid-cols-2 gap-2.5 sm:flex sm:w-auto sm:flex-wrap sm:gap-3 md:self-auto">
              <Link
                href="/projects/done"
                className="inline-flex h-10 items-center justify-center gap-1.5 rounded-full bg-[#0b2249] px-4 text-[11px] font-bold tracking-wide text-white transition-colors hover:bg-[#163870] sm:h-auto sm:gap-2 sm:px-5 sm:py-3 sm:text-xs"
              >
                Projects Done <ArrowRight className="h-3.5 w-3.5 text-[#d4af37]" />
              </Link>
              <Link
                href="/projects/running"
                className="inline-flex h-10 items-center justify-center gap-1.5 rounded-full border border-[#0b2249]/25 bg-white px-4 text-[11px] font-bold tracking-wide text-[#0b2249] transition-colors hover:border-[#d4af37] sm:h-auto sm:gap-2 sm:px-5 sm:py-3 sm:text-xs"
              >
                Projects Running <ArrowRight className="h-3.5 w-3.5 text-[#9a6e04]" />
              </Link>
            </div>
          </div>

          <GsapReveal
            stagger={0.08}
            className="mt-7 grid gap-4 sm:mt-12 sm:gap-6 md:grid-cols-2 lg:grid-cols-3"
          >
            {projects.map((proj, idx) => (
              <Link
                key={proj.slug}
                href={`/projects/${proj.slug}`}
                className={`group flex flex-col overflow-hidden rounded-2xl border border-[#e2dfd7] bg-white shadow-sm transition-all sm:rounded-3xl lg:hover:-translate-y-1 lg:hover:border-[#d4af37] lg:hover:shadow-xl ${
                  idx === 0 ? "md:col-span-2 lg:col-span-2" : ""
                }`}
              >
                <div
                  className={`relative w-full overflow-hidden ${
                    idx === 0 ? "h-48 sm:h-72" : "h-44 sm:h-56"
                  }`}
                >
                  <ArchitecturalFrame
                    src={proj.image}
                    alt={`${proj.title} — ${proj.location}`}
                    label={proj.shortTitle}
                    sublabel="Site Photography Slot Prepared"
                    sizes={
                      idx === 0
                        ? "(max-width: 768px) 100vw, (max-width: 1024px) 100vw, 66vw"
                        : "(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    }
                    className="h-full w-full"
                    imgClassName="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="pointer-events-none absolute inset-0 card-scrim" />
                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2 text-[10px] text-white sm:bottom-4 sm:left-4 sm:right-4 sm:text-xs">
                    <span className="inline-flex min-w-0 items-center gap-1 truncate rounded-full bg-[#061124]/80 px-2.5 py-0.5 text-[#e6c86b] sm:px-3 sm:py-1">
                      <MapPin className="h-3 w-3 shrink-0" /> <span className="truncate">{proj.location}</span>
                    </span>
                    <span className="shrink-0 rounded-full bg-[#d4af37] px-2 py-0.5 text-[10px] font-bold text-[#061124] sm:px-2.5 sm:text-[11px]">
                      {proj.status === "Ongoing" ? "Running" : "Completed"}
                    </span>
                  </div>
                </div>

                <div className="flex flex-1 flex-col justify-between space-y-2.5 p-4 sm:space-y-3 sm:p-6">
                  <div>
                    <span className="text-[11px] font-semibold text-[#9a6e04] sm:text-xs">
                      {proj.category}
                    </span>
                    <h3 className="mt-1 font-display text-lg font-semibold leading-snug text-[#0b2249] transition-colors group-hover:text-[#9a6e04] sm:text-xl">
                      {proj.title}
                    </h3>
                    <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-slate-600 sm:mt-2 sm:text-sm">
                      {proj.summary}
                    </p>
                  </div>
                  <div className="inline-flex items-center gap-1.5 text-[11px] font-bold tracking-wide text-[#0b2249] sm:text-xs">
                    Read Case Study{" "}
                    <ArrowRight className="h-3.5 w-3.5 text-[#9a6e04]" />
                  </div>
                </div>
              </Link>
            ))}
          </GsapReveal>
        </div>
      </section>

      <GoldSwooshDivider />

      {/* 6b. Who We Are + Founder Spotlight + Service Corridors */}
      <section className="bg-blueprint-light py-12 text-[#0f172a] sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl space-y-12 px-4 sm:space-y-16 sm:px-6 lg:space-y-20 lg:px-8">
          {/* Who We Are + 3 Pillars */}
          <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
            <GsapReveal className="space-y-4 sm:space-y-6 lg:col-span-6">
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#9a6e04] sm:text-sm">
                <Layers className="h-4 w-4" />
                Who We Are &bull; Aamira Infraventure
              </div>
              <h2 className="font-display text-2xl font-semibold leading-tight text-[#0b2249] sm:text-4xl lg:text-5xl">
                A New Perspective on Construction &amp; Development
              </h2>
              <BlueprintRule />
              <p className="text-sm leading-relaxed text-slate-700 sm:text-lg">
                {COMPANY.about.intro}
              </p>
              <p className="text-xs leading-relaxed text-slate-600 sm:text-base">
                {COMPANY.about.extendedIntro}
              </p>
              <blockquote className="rounded-xl border-l-4 border-[#d4af37] bg-white p-4 shadow-sm sm:rounded-2xl sm:p-5">
                <p className="font-display text-base font-medium text-[#0b2249] sm:text-lg">
                  &ldquo;{COMPANY.philosophy}&rdquo;
                </p>
              </blockquote>
              <div className="grid grid-cols-2 gap-2.5 pt-1 sm:flex sm:flex-wrap sm:gap-4 sm:pt-2">
                <Link
                  href="/about-us"
                  className="inline-flex h-10 items-center justify-center gap-1.5 rounded-full bg-[#0b2249] px-4 text-[11px] font-bold tracking-wide text-white transition-colors hover:bg-[#163870] sm:h-auto sm:gap-2 sm:px-6 sm:py-3.5 sm:text-xs"
                >
                  About Aamira <ArrowRight className="h-3.5 w-3.5 text-[#d4af37] sm:h-4 sm:w-4" />
                </Link>
                <Link
                  href="/leadership"
                  className="inline-flex h-10 items-center justify-center gap-1.5 rounded-full border border-[#0b2249]/25 bg-white px-4 text-[11px] font-bold tracking-wide text-[#0b2249] hover:border-[#9a6e04] sm:h-auto sm:gap-2 sm:px-6 sm:py-3.5 sm:text-xs"
                >
                  Meet Leadership
                </Link>
              </div>
            </GsapReveal>

            <div className="space-y-4 sm:space-y-6 lg:col-span-6">
              <div className="relative">
                <ParallaxFrame className="relative h-52 w-full rounded-2xl shadow-lg sm:h-80 sm:rounded-3xl sm:shadow-xl">
                  <Image
                    src="/images/team/team-dedication-works.jpg"
                    alt="Aamira Infraventure engineering team supervising reinforcement and civil execution"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </ParallaxFrame>
                <span className="absolute bottom-3 right-3 rounded-full border border-white/20 bg-[#061124]/80 px-2.5 py-0.5 text-[10px] font-medium text-slate-200 sm:bottom-4 sm:right-4 sm:px-3 sm:py-1 sm:text-[11px]">
                  On-Site Engineering Supervision
                </span>
              </div>

              <GsapReveal stagger={0.1} className="grid gap-3 sm:grid-cols-3 sm:gap-4">
                {PILLARS.map((p) => {
                  const Icon = p.icon;
                  return (
                    <div
                      key={p.num}
                      className="rounded-xl border border-[#e2dfd7] bg-white p-4 shadow-sm transition-all sm:rounded-2xl sm:p-5 lg:hover:-translate-y-1 lg:hover:border-[#d4af37]"
                    >
                      <div className="flex items-center justify-between">
                        <Icon className="h-4 w-4 text-[#9a6e04] sm:h-5 sm:w-5" />
                        <span className="text-[11px] font-semibold text-slate-400 sm:text-xs">
                          {p.num}
                        </span>
                      </div>
                      <h3 className="mt-2 text-sm font-bold text-[#0b2249] sm:mt-3">
                        {p.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-slate-600 sm:mt-1.5">
                        {p.desc}
                      </p>
                    </div>
                  );
                })}
              </GsapReveal>
            </div>
          </div>

          {/* Founder Leadership Card */}
          <div className="overflow-hidden rounded-2xl border border-[#d4af37]/30 bg-[#0b2249] text-white shadow-xl sm:rounded-3xl sm:shadow-2xl">
            <div className="grid items-center lg:grid-cols-12">
              <div className="relative h-64 sm:h-80 lg:col-span-4 lg:h-full lg:min-h-[340px]">
                <Image
                  src={COMPANY.leadership.image}
                  alt="Mr. Manish Rai, Founder & Director of Aamira Infraventure"
                  fill
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  className="object-cover object-top"
                />
              </div>
              <div className="space-y-3.5 p-5 sm:space-y-5 sm:p-10 lg:col-span-8 lg:p-12">
                <p className="text-xs font-medium text-[#d4af37] sm:text-sm">
                  Driven By Vision &bull; Guided By 14+ Years Experience
                </p>
                <h2 className="font-display text-2xl font-semibold text-white sm:text-4xl">
                  {COMPANY.leadership.name} — {COMPANY.leadership.role}
                </h2>
                <p className="text-xs leading-relaxed text-slate-200 sm:text-base">
                  {COMPANY.leadership.summary}
                </p>
                <p className="border-l-2 border-[#d4af37] pl-3.5 font-display text-sm text-[#e6c86b] sm:pl-4 sm:text-lg">
                  &ldquo;{COMPANY.leadership.visionStatement}&rdquo;
                </p>
                <Link
                  href="/leadership"
                  className="inline-flex h-10 items-center justify-center gap-2 rounded-full border border-[#d4af37]/50 px-5 text-[11px] font-bold tracking-wide text-[#e6c86b] transition-colors hover:bg-[#d4af37] hover:text-[#061124] sm:h-auto sm:px-6 sm:py-3 sm:text-xs"
                >
                  Read Leadership Profile <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                </Link>
              </div>
            </div>
          </div>

          {/* Service Corridors */}
          <div className="grid items-start gap-6 lg:grid-cols-12 lg:gap-10">
            <div className="space-y-3 sm:space-y-4 lg:col-span-5">
              <p className="text-xs font-semibold text-[#9a6e04] sm:text-sm">
                Pan-India Execution Footprint
              </p>
              <h2 className="font-display text-2xl font-semibold text-[#0b2249] sm:text-4xl">
                Built For India&apos;s Fastest-Growing Infrastructure Corridors
              </h2>
              <p className="text-xs leading-relaxed text-slate-600 sm:text-base">
                As a Pan-India{" "}
                <Link href="/pan-india" className="font-semibold text-[#0b2249] underline decoration-[#d4af37]/70 underline-offset-4 hover:text-[#9a6e04]">
                  turnkey construction company in India
                </Link>
                , we deliver civil construction, IS-code seismic engineering,
                PEB structures, and commercial yield optimization nationwide. From{" "}
                <Link href="/our-services/commercial-high-streets" className="font-semibold text-[#0b2249] underline decoration-[#d4af37]/70 underline-offset-4 hover:text-[#9a6e04]">
                  commercial high-street &amp; office builds
                </Link>{" "}
                and{" "}
                <Link href="/our-services/hospitals-healthcare-construction" className="font-semibold text-[#0b2249] underline decoration-[#d4af37]/70 underline-offset-4 hover:text-[#9a6e04]">
                  NABH-ready hospital construction
                </Link>{" "}
                to luxury hospitality complexes and{" "}
                <Link href="/projects/warehouse-fm2-flooring-polish-work" className="font-semibold text-[#0b2249] underline decoration-[#d4af37]/70 underline-offset-4 hover:text-[#9a6e04]">
                  TR34 FM2 superflat industrial warehouse flooring
                </Link>
                , our 50+ member team aligns design, BOQ cost control, and on-site civil supervision under one roof. Review our{" "}
                <Link href="/insights/turnkey-construction-guide-india" className="font-semibold text-[#0b2249] underline decoration-[#d4af37]/70 underline-offset-4 hover:text-[#9a6e04]">
                  turnkey Design &amp; Build EPC guide
                </Link>{" "}
                for pre-excavation checklists.
              </p>
              <div className="flex flex-wrap gap-3 pt-1">
                <Link
                  href="/locations/gurugram"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#0b2249]/20 bg-white px-4 py-2 text-xs font-semibold text-[#0b2249] hover:border-[#d4af37] hover:text-[#9a6e04]"
                >
                  Turnkey Builders Gurugram
                </Link>
                <Link
                  href="/locations/delhi"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#0b2249]/20 bg-white px-4 py-2 text-xs font-semibold text-[#0b2249] hover:border-[#d4af37] hover:text-[#9a6e04]"
                >
                  Construction Delhi
                </Link>
                <Link
                  href="/locations/delhi-ncr"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#0b2249]/20 bg-white px-4 py-2 text-xs font-semibold text-[#0b2249] hover:border-[#d4af37] hover:text-[#9a6e04]"
                >
                  EPC Delhi NCR
                </Link>
                <Link
                  href="/locations/haryana"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#0b2249]/20 bg-white px-4 py-2 text-xs font-semibold text-[#0b2249] hover:border-[#d4af37] hover:text-[#9a6e04]"
                >
                  Haryana
                </Link>
                <Link
                  href="/locations/gujarat"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#0b2249]/20 bg-white px-4 py-2 text-xs font-semibold text-[#0b2249] hover:border-[#d4af37] hover:text-[#9a6e04]"
                >
                  Gujarat
                </Link>
                <Link
                  href="/locations/rajasthan"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#0b2249]/20 bg-white px-4 py-2 text-xs font-semibold text-[#0b2249] hover:border-[#d4af37] hover:text-[#9a6e04]"
                >
                  Rajasthan
                </Link>
              </div>
              <Link
                href="/locations"
                className="inline-flex items-center gap-2 rounded-full bg-[#0b2249] px-6 py-3 text-xs font-bold tracking-wide text-white hover:bg-[#163870]"
              >
                Explore All Service Locations{" "}
                <ArrowRight className="h-4 w-4 text-[#d4af37]" />
              </Link>
            </div>

            <GsapReveal
              stagger={0.08}
              className="grid gap-3 sm:grid-cols-2 sm:gap-4 lg:col-span-7"
            >
              {COMPANY.panIndiaCorridors.map((c) => (
                <div
                  key={c.name}
                  className="rounded-xl border border-[#e2dfd7] bg-white p-4 shadow-sm sm:rounded-2xl sm:p-6"
                >
                  <div className="flex items-center gap-2 text-[#9a6e04]">
                    <Building2 className="h-4 w-4" />
                    <span className="text-[11px] font-semibold sm:text-xs">Active Corridor</span>
                  </div>
                  <h3 className="mt-1.5 font-display text-base font-semibold text-[#0b2249] sm:mt-2 sm:text-lg">
                    {c.name}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-slate-700">
                    {c.zones}
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600 sm:mt-2">
                    {c.focus}
                  </p>
                </div>
              ))}
            </GsapReveal>
          </div>
        </div>
      </section>

      {/* 6b-2. Our Team — Our Strength */}
      <OurTeamSection />

      {/* 6c. Engineering Capabilities & Regional Depth (SEO Editorial Matrix) */}
      <section className="border-t border-[#e2dfd7] bg-white py-12 text-[#0f172a] sm:py-20">
        <div className="mx-auto max-w-7xl space-y-6 px-4 sm:space-y-10 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-2 sm:space-y-3">
            <p className="text-xs font-semibold text-[#9a6e04] sm:text-sm">
              Technical Scope Across India
            </p>
            <h2 className="font-display text-2xl font-semibold text-[#0b2249] sm:text-4xl">
              Single-Window Civil Construction, Design &amp; Build EPC, and Asset Delivery
            </h2>
            <BlueprintRule />
          </div>

          <GsapReveal stagger={0.08} className="grid gap-3.5 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
            <div className="space-y-2 rounded-xl border border-[#e2dfd7] bg-[#f8f7f3] p-4 sm:space-y-2.5 sm:rounded-2xl sm:p-6">
              <h3 className="font-display text-base font-semibold text-[#0b2249] sm:text-lg">
                Turnkey Commercial &amp; High-Street Builders
              </h3>
              <p className="text-xs leading-relaxed text-slate-600 sm:text-sm">
                Acting as dedicated design and build EPC contractors in India, we deliver commercial high street retail plazas, Grade-A office complexes, shopping mall structures, banking vaults, and mixed-use residential high streets nationwide.
              </p>
            </div>
            <div className="space-y-2 rounded-xl border border-[#e2dfd7] bg-[#f8f7f3] p-4 sm:space-y-2.5 sm:rounded-2xl sm:p-6">
              <h3 className="font-display text-base font-semibold text-[#0b2249] sm:text-lg">
                Healthcare, Hospitality &amp; Campus Specialists
              </h3>
              <p className="text-xs leading-relaxed text-slate-600 sm:text-sm">
                As a trusted hospital and healthcare construction company in India, we deliver NABH-ready multi-specialty hospitals alongside luxury hotel and banquet construction contractors in India and K-12 school and hostel campuses.
              </p>
            </div>
            <div className="space-y-2 rounded-xl border border-[#e2dfd7] bg-[#f8f7f3] p-4 sm:space-y-2.5 sm:rounded-2xl sm:p-6">
              <h3 className="font-display text-base font-semibold text-[#0b2249] sm:text-lg">
                PMC, PEB Warehouses &amp; Civil Infrastructure
              </h3>
              <p className="text-xs leading-relaxed text-slate-600 sm:text-sm">
                We provide construction project management consultancy in India, PEB and industrial warehouse construction with TR34 FM2 superflat flooring, culverts, CC/bituminous roads, and Ductile Iron (DI) water pipeline laying.
              </p>
            </div>
          </GsapReveal>
        </div>
      </section>

      {/* 6d. Construction & Development FAQs */}
      <FaqSection
        title="Construction & Development FAQs"
        subtitle="Key answers for landowners, corporate promoters, and institutional clients across India."
        faqs={HOME_FAQS}
        theme="light"
      />

      {/* 6d. Quick Project Request Section */}
      <section
        id="quote-section"
        className="scroll-mt-20 border-t border-[#e2dfd7] bg-white py-12 sm:scroll-mt-28 sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-start gap-7 lg:grid-cols-12 lg:gap-12">
            <div className="space-y-3 sm:space-y-5 lg:col-span-5">
              <p className="text-xs font-semibold text-[#9a6e04] sm:text-sm">
                Request A Quote
              </p>
              <h2 className="font-display text-2xl font-semibold text-[#0b2249] sm:text-4xl">
                Let&apos;s Discuss Your Next Construction Project
              </h2>
              <p className="text-xs leading-relaxed text-slate-600 sm:text-base">
                Planning a hospital, hotel, commercial high street, school
                campus, PEB warehouse floor, bridge, or turnkey building anywhere
                in India? Share your project scope for a structured technical review.
              </p>
              <div className="space-y-1.5 rounded-xl border border-[#e2dfd7] bg-[#f8f7f3] p-4 text-xs text-slate-700 sm:space-y-2 sm:rounded-2xl sm:p-5 sm:text-sm">
                <div className="font-bold text-[#0b2249]">
                  Pan-India Engineering Desk
                </div>
                <div>{COMPANY.corporateOffice.full}</div>
                <div className="text-[11px] font-semibold text-[#9a6e04] sm:text-xs">
                  {COMPANY.phoneDisplay} &bull; {COMPANY.emailPrimary}
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-[#e2dfd7] bg-[#f8f7f3] p-4 shadow-sm sm:rounded-3xl sm:p-8 lg:col-span-7">
              <QuoteForm formType="Home Page Quote Form" />
            </div>
          </div>
        </div>
      </section>

      {/* 6e. Shared Strategic CTA */}
      <SharedCTA />
    </>
  );
}
