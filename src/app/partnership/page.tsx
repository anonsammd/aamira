import Link from "next/link";
import { ArrowRight, Building2, Handshake, Landmark, Users } from "lucide-react";
import { COMPANY } from "@/data/company";
import { PARTNERSHIP_FAQS } from "@/data/faqs";
import { buildMetadata, breadcrumbJsonLd, faqJsonLd } from "@/data/seo";
import { BlueprintRule, GsapReveal } from "@/components/motion/MotionPrimitives";
import { GoldSwooshDivider } from "@/components/brand/GoldSwooshDivider";
import { DeliveryComparisonInteractive } from "@/components/sections/DeliveryComparisonInteractive";
import { PanIndiaScopeBlock } from "@/components/sections/PanIndiaScopeBlock";
import { FaqSection } from "@/components/sections/FaqSection";
import { SharedCTA } from "@/components/sections/SharedCTA";
import { JsonLd } from "@/components/sections/JsonLd";

export const metadata = buildMetadata({
  title: "Joint Venture & Land Partnerships India | Aamira Infra",
  description:
    "Joint venture land development partners across India. Partner with Aamira Infraventure for commercial, hospitality, healthcare & institutional builds.",
  path: "/partnership",
  keywords: [
    "joint venture land development partners in India",
    "real estate JV developer India",
    "construction strategic partnership India",
  ],
});

export default function PartnershipPage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Partnership", path: "/partnership" },
          ]),
          faqJsonLd(PARTNERSHIP_FAQS),
        ]}
      />

      <section className="bg-blueprint-dark pt-24 pb-10 text-white sm:pt-32 sm:pb-16 lg:pt-36 lg:pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-3 sm:space-y-5">
            <div className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.16em] text-[#d4af37] sm:text-xs sm:tracking-[0.2em]">
              <Handshake className="h-4 w-4" /> Home &bull; Strategic Partnerships
            </div>
            <h1 className="font-display text-2xl font-semibold leading-tight sm:text-4xl lg:text-6xl">
              Where High-Potential Land &amp; Institutional Vision Meet Execution
            </h1>
            <BlueprintRule />
            <p className="text-sm leading-relaxed text-slate-300 sm:text-lg">
              We partner with landowners, private investors, healthcare/educational trusts, and architectural studios across India to transform under-utilized land and briefs into commercially resilient landmarks.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#f8f7f3] py-12 text-[#0f172a] sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl space-y-10 px-4 sm:space-y-16 sm:px-6 lg:px-8">
          <GsapReveal stagger={0.1} className="grid gap-4 sm:gap-8 md:grid-cols-2">
            <div className="space-y-3.5 rounded-2xl border border-[#e2dfd7] bg-white p-5 shadow-sm sm:space-y-5 sm:rounded-3xl sm:p-10">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#0b2249] text-[#d4af37]">
                <Landmark className="h-6 w-6" />
              </div>
              <div className="text-xs uppercase tracking-widest text-[#9a6e04]">
                Landowners &bull; Investors &bull; Co-Developers
              </div>
              <h2 className="font-display text-3xl font-semibold text-[#0b2249]">
                Development &amp; Investment Partnerships
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-slate-600">
                Own a prime commercial, hospitality, healthcare, or mixed-use plot anywhere in India? We collaborate on Joint Venture (JV) / Joint Development models—handling feasibility, bylaw/FAR optimization, Design &amp; Build delivery, and asset value creation without burdening landowners with execution risk.
              </p>
              <Link
                href="/contact-us"
                className="inline-flex items-center gap-2 rounded-full bg-[#0b2249] px-6 py-3 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#163870]"
              >
                Discuss Land JV <ArrowRight className="h-3.5 w-3.5 text-[#d4af37]" />
              </Link>
            </div>

            <div className="space-y-3.5 rounded-2xl border border-[#d4af37]/40 bg-[#0b2249] p-5 text-white shadow-xl sm:space-y-5 sm:rounded-3xl sm:p-10">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#d4af37] text-[#061124]">
                <Users className="h-6 w-6" />
              </div>
              <div className="text-xs uppercase tracking-widest text-[#d4af37]">
                Institutions &bull; Architects &bull; Consultants
              </div>
              <h2 className="font-display text-3xl font-semibold">
                Project &amp; Strategic Partnerships
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-slate-200">
                We team with hospital trusts, university boards, architectural design practices, and specialized MEP vendors as a reliable civil &amp; turnkey construction partner—combining technical manpower, site controls, and timely execution across North India.
              </p>
              <Link
                href="/contact-us"
                className="inline-flex items-center gap-2 rounded-full bg-[#d4af37] px-6 py-3 text-xs font-bold uppercase tracking-wider text-[#061124] hover:bg-[#e6c86b]"
              >
                Explore Execution Alliance <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </GsapReveal>

          {/* Direct Partnership Desk */}
          <GsapReveal className="flex flex-col justify-between gap-4 rounded-2xl border border-[#e2dfd7] bg-white p-5 sm:gap-6 sm:rounded-3xl sm:p-8 md:flex-row md:items-center">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-2 text-xs uppercase tracking-wider text-[#9a6e04]">
                <Building2 className="h-4 w-4" /> Confidential Partnership Desk
              </div>
              <h3 className="font-display text-2xl font-semibold text-[#0b2249]">
                For Business Enquiries &amp; Land Proposals
              </h3>
              <p className="text-sm text-slate-600">
                Pan-India Engineering Desk &bull; {COMPANY.corporateOffice.street}, {COMPANY.corporateOffice.state}
              </p>
            </div>
            <div className="flex flex-wrap gap-3 text-xs">
              <a
                href={COMPANY.phoneHref}
                className="rounded-full bg-[#0b2249] px-5 py-3 font-semibold text-white"
              >
                Call {COMPANY.phoneDisplay}
              </a>
              <a
                href={`mailto:${COMPANY.emailPrimary}`}
                className="rounded-full border border-[#0b2249]/25 px-5 py-3 font-semibold text-[#0b2249]"
              >
                {COMPANY.emailPrimary}
              </a>
            </div>
          </GsapReveal>

          <GsapReveal className="rounded-3xl border border-[#e2dfd7] bg-white p-8 space-y-3">
            <h2 className="font-display text-2xl font-semibold text-[#0b2249]">
              Joint Venture Land Development &amp; Institutional Execution Alliances Across India
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-slate-600">
              Whether structuring joint venture land development partnerships across India for commercial high streets and mixed-use retail plazas, or collaborating as a turnkey construction partner for hospitals, hospitality resorts, and university campuses nationwide, Aamira Infraventure brings transparent BOQ feasibility, statutory technical alignment, and director-led execution accountability up to {COMPANY.contractCapacity}.
            </p>
          </GsapReveal>

          <DeliveryComparisonInteractive />
        </div>
      </section>

      <GoldSwooshDivider />

      <PanIndiaScopeBlock
        title="Asset Verticals Covered Under Joint Venture & Turnkey Alliances"
        intro="Landowners, institutional trusts, and architectural practices partner with Aamira Infraventure across commercial, healthcare, hospitality, and industrial developments Pan-India."
      />

      <FaqSection title="Partnership & Joint Venture FAQs" faqs={PARTNERSHIP_FAQS} />

      <SharedCTA />
    </>
  );
}
