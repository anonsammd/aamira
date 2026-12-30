import Link from "next/link";
import { ArrowRight, Building2, Compass, HardHat, MapPin } from "lucide-react";
import {
  EXPANSION_LOCATIONS,
  NCR_LOCATIONS,
  PROJECT_CITY_LOCATIONS,
} from "@/data/locations";
import { AAMIRA_BRAND_FAQS } from "@/data/faqs";
import { buildMetadata, breadcrumbJsonLd, faqJsonLd } from "@/data/seo";
import { BlueprintRule, GsapReveal } from "@/components/motion/MotionPrimitives";
import { GoldSwooshDivider } from "@/components/brand/GoldSwooshDivider";
import { FaqSection } from "@/components/sections/FaqSection";
import { SharedCTA } from "@/components/sections/SharedCTA";
import { JsonLd } from "@/components/sections/JsonLd";

export const metadata = buildMetadata({
  title:
    "Service Locations | Best Construction Company in Delhi, Gurugram, Noida, Jaipur, Patna & Ahmedabad | Aamira",
  description:
    "Explore Aamira Infraventure's 15 regional construction hubs across Gurugram, Delhi, Noida, Greater Noida, Delhi NCR, Faridabad, Ghaziabad, Lucknow, Patna, Bihar, Haryana, Gujarat, Ahmedabad, Rajasthan & Jaipur.",
  path: "/locations",
  keywords: [
    "best construction company in delhi",
    "best construction company in gurugram",
    "best construction company in noida",
    "best construction company in greater noida",
    "best construction company in delhi ncr",
    "best construction company in faridabad",
    "best construction company in ghaziabad",
    "best construction company in lucknow",
    "best construction company in patna",
    "best construction company in bihar",
    "best construction company in haryana",
    "best construction company in gujarat",
    "best construction company in ahmedabad",
    "best construction company in rajasthan",
    "best construction company in jaipur",
    "turnkey construction company in Gurugram",
    "turnkey construction company in Delhi",
    "design and build EPC contractors Delhi NCR",
    "civil construction contractors Haryana Gujarat Rajasthan",
    "hospital construction company in Bihar",
  ],
});

export default function LocationsHubPage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Service Locations", path: "/locations" },
          ]),
          faqJsonLd(AAMIRA_BRAND_FAQS),
        ]}
      />

      <section className="bg-blueprint-dark pt-24 pb-12 text-white sm:pt-32 sm:pb-16 lg:pt-36 lg:pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <div className="text-[11px] uppercase tracking-[0.18em] text-[#d4af37] sm:text-xs">
              Home &bull; Regional Service Hubs
            </div>
            <h1 className="font-display text-2xl font-semibold leading-tight sm:text-4xl lg:text-6xl">
              Local Engineering Precision. Pan-India Construction Reach.
            </h1>
            <BlueprintRule />
            <p className="text-sm leading-relaxed text-slate-300 sm:text-lg">
              Headquartered in Gurugram, Haryana, Aamira Infraventure executes turnkey commercial, hospital, hotel, PEB warehouse, FM2 flooring, and civil infrastructure projects across Delhi NCR, Haryana, Gujarat, Rajasthan, Uttar Pradesh, Bihar, and Pan-India.
            </p>
          </div>
        </div>
      </section>

      {/* Group 1: Delhi NCR Core */}
      <section className="bg-[#f8f7f3] py-12 text-[#0f172a] sm:py-20">
        <div className="mx-auto max-w-7xl space-y-14 px-4 sm:px-6 lg:px-8">
          <div>
            <div className="mb-6 flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#9a6e04]">
              <Compass className="h-4 w-4" /> Priority NCR Core
            </div>
            <h2 className="font-display text-2xl font-semibold text-[#0b2249] sm:text-4xl">
              Gurugram, New Delhi, Noida, Greater Noida &amp; Delhi NCR
            </h2>
            <GsapReveal stagger={0.08} className="mt-7 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {NCR_LOCATIONS.map((loc) => (
                <Link
                  key={loc.slug}
                  href={`/locations/${loc.slug}`}
                  className="group flex flex-col justify-between rounded-3xl border border-[#e2dfd7] bg-white p-7 shadow-sm transition-all hover:-translate-y-1 hover:border-[#d4af37] hover:shadow-xl"
                >
                  <div className="space-y-3">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0b2249]/5 px-3 py-1 text-[11px] font-semibold text-[#9a6e04]">
                      <MapPin className="h-3 w-3" /> {loc.badge}
                    </span>
                    <h3 className="font-display text-2xl font-semibold text-[#0b2249] group-hover:text-[#9a6e04]">
                      {loc.name}
                    </h3>
                    <p className="text-sm leading-relaxed text-slate-600">
                      {loc.heroSummary}
                    </p>
                  </div>
                  <div className="mt-6 inline-flex items-center gap-1.5 text-xs font-bold capitalize text-[#0b2249]">
                    {loc.primaryKeyword}{" "}
                    <ArrowRight className="h-3.5 w-3.5 text-[#9a6e04] transition-transform group-hover:translate-x-1" />
                  </div>
                </Link>
              ))}
            </GsapReveal>
          </div>

          <GoldSwooshDivider />

          {/* Group 2: Executed Project Cities & States */}
          <div>
            <div className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#9a6e04]">
              <HardHat className="h-4 w-4" /> Delivered &amp; Active Project Markets
            </div>
            <h2 className="font-display text-2xl font-semibold text-[#0b2249] sm:text-4xl">
              Cities &amp; States With Real Aamira Projects
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-600 sm:text-base">
              Dedicated regional pages built directly around our completed and ongoing hospital, pipeline, school, and industrial flooring works.
            </p>
            <GsapReveal stagger={0.08} className="mt-7 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {PROJECT_CITY_LOCATIONS.map((loc) => (
                <Link
                  key={loc.slug}
                  href={`/locations/${loc.slug}`}
                  className="group flex flex-col justify-between rounded-2xl border border-[#e2dfd7] bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:border-[#d4af37] hover:shadow-lg"
                >
                  <div className="space-y-2.5">
                    <span className="text-[11px] font-semibold text-[#9a6e04]">
                      {loc.badge}
                    </span>
                    <h3 className="font-display text-xl font-semibold text-[#0b2249] group-hover:text-[#9a6e04]">
                      {loc.name}
                    </h3>
                    <p className="line-clamp-3 text-xs leading-relaxed text-slate-600">
                      {loc.heroSummary}
                    </p>
                  </div>
                  <div className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-[#0b2249]">
                    Explore {loc.name} Work <ArrowRight className="h-3.5 w-3.5 text-[#9a6e04]" />
                  </div>
                </Link>
              ))}
            </GsapReveal>
          </div>

          <GoldSwooshDivider />

          {/* Group 3: Industrial Expansion Corridors */}
          <div>
            <div className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#9a6e04]">
              <Building2 className="h-4 w-4" /> Strategic State Corridors
            </div>
            <h2 className="font-display text-2xl font-semibold text-[#0b2249] sm:text-4xl">
              Haryana, Gujarat, Ahmedabad, Rajasthan &amp; Jaipur
            </h2>
            <GsapReveal stagger={0.08} className="mt-7 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {EXPANSION_LOCATIONS.map((loc) => (
                <Link
                  key={loc.slug}
                  href={`/locations/${loc.slug}`}
                  className="group flex flex-col justify-between rounded-3xl border border-[#d4af37]/30 bg-[#0b2249] p-7 text-white shadow-lg transition-all hover:-translate-y-1 hover:border-[#d4af37]"
                >
                  <div className="space-y-3">
                    <span className="text-[11px] font-semibold text-[#d4af37]">
                      {loc.badge}
                    </span>
                    <h3 className="font-display text-2xl font-semibold text-white group-hover:text-[#e6c86b]">
                      {loc.name}
                    </h3>
                    <p className="text-sm leading-relaxed text-slate-300">
                      {loc.heroSummary}
                    </p>
                  </div>
                  <div className="mt-6 inline-flex items-center gap-1.5 text-xs font-bold capitalize text-[#e6c86b]">
                    {loc.primaryKeyword} <ArrowRight className="h-3.5 w-3.5" />
                  </div>
                </Link>
              ))}
            </GsapReveal>
          </div>
        </div>
      </section>

      <FaqSection
        title="About Aamira — Brand & Regional FAQs"
        faqs={AAMIRA_BRAND_FAQS}
      />

      <SharedCTA
        eyebrow="PLANNING A PROJECT?"
        heading="Request a Site Inspection Across India"
        description="Connect directly with our Gurugram engineering desk for turnkey civil, PEB warehouse, hospital, or hotel proposals anywhere in India."
      />
    </>
  );
}
