import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Compass, Leaf, ShieldCheck, Target } from "lucide-react";
import { COMPANY } from "@/data/company";
import { ABOUT_FAQS } from "@/data/faqs";
import { buildMetadata, breadcrumbJsonLd, faqJsonLd } from "@/data/seo";
import {
  AnimatedCounter,
  BlueprintRule,
  GsapReveal,
  ParallaxFrame,
} from "@/components/motion/MotionPrimitives";
import { GiantTypeBanner } from "@/components/home/GiantTypeBanner";
import { GoldSwooshDivider } from "@/components/brand/GoldSwooshDivider";
import { FaqSection } from "@/components/sections/FaqSection";
import { SharedCTA } from "@/components/sections/SharedCTA";
import { JsonLd } from "@/components/sections/JsonLd";

export const metadata = buildMetadata({
  title: "About Aamira Infraventure | Delhi & Gurgaon Builders",
  description:
    "About Aamira Infraventure Pvt. Ltd. — turnkey civil construction, real estate development & infrastructure firm serving Delhi, Gurgaon & North India.",
  path: "/about-us",
  keywords: [
    "Aamira Infraventure Pvt Ltd",
    "construction company in Delhi and Gurgaon",
    "civil construction and infrastructure contractors in Delhi NCR",
  ],
});

export default function AboutUsPage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "About Us", path: "/about-us" },
          ]),
          faqJsonLd(ABOUT_FAQS),
        ]}
      />

      {/* Hero */}
      <section className="bg-blueprint-dark pt-36 pb-20 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div className="text-xs uppercase tracking-[0.2em] text-[#d4af37]">
                Home &bull; About Aamira Infraventure
              </div>
              <h1 className="font-display text-4xl font-semibold leading-tight sm:text-5xl lg:text-6xl">
                A New Perspective on Construction &amp; Development
              </h1>
              <BlueprintRule />
              <p className="text-base leading-relaxed text-slate-200 sm:text-lg">
                {COMPANY.about.intro}
              </p>
              <div className="rounded-2xl border border-[#d4af37]/30 bg-white/[0.04] p-4 text-xs text-[#e6c86b]">
                {COMPANY.legalName} &bull; CIN: {COMPANY.cin} &bull; {COMPANY.roc}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative">
                <ParallaxFrame className="relative h-80 w-full overflow-hidden rounded-3xl border border-[#d4af37]/30 shadow-2xl">
                  <Image
                    src="/images/services/construction-consultancy.jpg"
                    alt="Illustrative architectural render of engineering and site planning"
                    fill
                    preload
                    fetchPriority="high"
                    sizes="(max-width: 1024px) 100vw, 45vw"
                    className="hero-image-scale object-cover"
                  />
                </ParallaxFrame>
                <span className="absolute right-3 bottom-3 rounded-full border border-white/15 bg-[#061124]/75 px-2.5 py-0.5 text-[10px] font-medium text-slate-200">
                  Illustrative image
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <GiantTypeBanner />

      <GoldSwooshDivider />

      {/* Stats Strip */}
      <section className="bg-[#0b2249] border-y border-[#d4af37]/25 py-10 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-2 gap-6 lg:grid-cols-4">
          {COMPANY.stats.map((s) => (
            <div key={s.label} className="text-center sm:text-left">
              <div className="font-display text-3xl font-bold text-[#e6c86b]">
                <AnimatedCounter value={s.value} suffix={s.suffix} />
              </div>
              <div className="text-sm font-semibold text-white">{s.label}</div>
              <div className="text-[11px] text-slate-300">{s.sub}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Vision & Mission Split */}
      <section className="bg-[#f8f7f3] py-24 text-[#0f172a]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-16">
          <GsapReveal stagger={0.1} className="grid gap-8 md:grid-cols-2">
            <div className="rounded-3xl border border-[#e2dfd7] bg-white p-8 sm:p-10 space-y-4 shadow-sm">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#0b2249] text-[#d4af37]">
                <Compass className="h-6 w-6" />
              </div>
              <span className="block text-xs uppercase tracking-widest text-[#9a6e04]">
                Our Vision
              </span>
              <h2 className="font-display text-2xl font-semibold text-[#0b2249] sm:text-3xl">
                To Build What Tomorrow Needs
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-slate-600">
                {COMPANY.about.vision}
              </p>
            </div>

            <div className="rounded-3xl border border-[#d4af37]/40 bg-[#0b2249] p-8 sm:p-10 text-white space-y-4 shadow-xl">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#d4af37] text-[#061124]">
                <Target className="h-6 w-6" />
              </div>
              <span className="block text-xs uppercase tracking-widest text-[#d4af37]">
                Our Mission
              </span>
              <h2 className="font-display text-2xl font-semibold sm:text-3xl">
                Create With Purpose. Deliver With Excellence.
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-slate-200">
                {COMPANY.about.mission}
              </p>
            </div>
          </GsapReveal>

          {/* Core Values Bento */}
          <div className="space-y-8">
            <div className="max-w-2xl space-y-2">
              <span className="text-xs uppercase tracking-[0.2em] text-[#9a6e04]">
                Principles That Shape Every Structure
              </span>
              <h2 className="font-display text-3xl font-semibold text-[#0b2249]">
                Our Guiding Engineering Values
              </h2>
            </div>

            <GsapReveal stagger={0.08} className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {COMPANY.about.values.map((v, i) => (
                <div
                  key={v.title}
                  className="rounded-2xl border border-[#e2dfd7] bg-white p-6 space-y-3"
                >
                  <span className="text-xs text-[#9a6e04]">0{i + 1}</span>
                  <h3 className="font-display text-xl font-semibold text-[#0b2249]">
                    {v.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-slate-600">{v.desc}</p>
                </div>
              ))}
            </GsapReveal>
          </div>

          {/* Sustainability & Leadership Link */}
          <GsapReveal className="grid gap-8 lg:grid-cols-12 items-center rounded-3xl border border-[#e2dfd7] bg-white p-8 sm:p-10">
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-[#9a6e04]">
                <Leaf className="h-4 w-4" /> Sustainability &amp; Responsibility
              </div>
              <h2 className="font-display text-2xl font-semibold text-[#0b2249] sm:text-3xl">
                Development With Environmental &amp; Lifecycle Accountability
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-slate-600">
                {COMPANY.about.sustainability}
              </p>
              <div className="flex flex-wrap gap-4 pt-2 text-xs font-semibold text-[#0b2249]">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-[#9a6e04]" /> Rainwater Harvesting Ready
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-[#9a6e04]" /> Energy-Efficient Facades
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="h-4 w-4 text-[#9a6e04]" /> Zone-IV Seismic Detailing
                </span>
              </div>
            </div>

            <div className="lg:col-span-5 rounded-2xl bg-[#f8f7f3] border border-[#e2dfd7] p-6 space-y-3">
              <div className="text-xs uppercase tracking-wider text-[#9a6e04]">
                Corporate Leadership
              </div>
              <h3 className="font-display text-xl font-semibold text-[#0b2249]">
                {COMPANY.leadership.name}
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                {COMPANY.leadership.summary}
              </p>
              <Link
                href="/leadership"
                className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#0b2249] hover:text-[#9a6e04]"
              >
                Full Leadership Profile <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </GsapReveal>

          {/* Regional & Engineering Specialization */}
          <GsapReveal className="rounded-3xl border border-[#e2dfd7] bg-white p-8 sm:p-10 space-y-4">
            <h2 className="font-display text-2xl font-semibold text-[#0b2249] sm:text-3xl">
              Civil Construction, Turnkey Contracting &amp; Real Estate Development Across Delhi NCR
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-slate-700">
              Headquartered on Mehrauli Road in Gurugram, Aamira Infraventure operates as a turnkey construction company in Gurgaon and Delhi NCR—delivering design and build civil contracts, independent construction project management consultancy (PMC), NDT structural auditing and commercial building retrofitting, and landowner joint venture development across Haryana, Delhi, Uttar Pradesh, and Bihar.
            </p>
            <p className="text-sm sm:text-base leading-relaxed text-slate-600">
              Whether serving as hospital and healthcare facility builders, luxury hotel construction contractors in Gurgaon, shopping mall and SCO commercial high-street builders, educational campus contractors, or industrial warehouse FM2 superflat flooring specialists in IMT Manesar, our focus stays fixed on seismic Zone-IV structural integrity and transparent milestone handover.
            </p>
          </GsapReveal>
        </div>
      </section>

      <GiantTypeBanner />

      <GoldSwooshDivider />

      <FaqSection title="About Aamira Infraventure FAQs" faqs={ABOUT_FAQS} />

      <SharedCTA />
    </>
  );
}
