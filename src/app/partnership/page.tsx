import Link from "next/link";
import { ArrowRight, Building2, Handshake, Landmark, Users } from "lucide-react";
import { COMPANY } from "@/data/company";
import { PARTNERSHIP_FAQS } from "@/data/faqs";
import { buildMetadata, breadcrumbJsonLd, faqJsonLd } from "@/data/seo";
import { BlueprintRule, GsapReveal } from "@/components/motion/MotionPrimitives";
import { GoldSwooshDivider } from "@/components/brand/GoldSwooshDivider";
import { DeliveryComparisonInteractive } from "@/components/sections/DeliveryComparisonInteractive";
import { FaqSection } from "@/components/sections/FaqSection";
import { SharedCTA } from "@/components/sections/SharedCTA";
import { JsonLd } from "@/components/sections/JsonLd";

export const metadata = buildMetadata({
  title: "Joint Venture & Land Partnerships Delhi NCR | Aamira",
  description:
    "Joint venture land development partners in Delhi, South Delhi & Gurgaon NCR. Partner with Aamira Infraventure across commercial & institutional builds.",
  path: "/partnership",
  keywords: [
    "joint venture land development partners in South Delhi and Gurgaon",
    "real estate JV developer Delhi NCR",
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

      <section className="bg-blueprint-dark pt-36 pb-20 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-5">
            <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#d4af37]">
              <Handshake className="h-4 w-4" /> Home &bull; Strategic Partnerships
            </div>
            <h1 className="font-display text-4xl font-semibold leading-tight sm:text-5xl lg:text-6xl">
              Where High-Potential Land &amp; Institutional Vision Meet Execution
            </h1>
            <BlueprintRule />
            <p className="text-base leading-relaxed text-slate-300 sm:text-lg">
              We partner with landowners, private investors, healthcare/educational trusts, and architectural studios across Gurgaon and Delhi NCR to transform under-utilized land and briefs into commercially resilient landmarks.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#f8f7f3] py-24 text-[#0f172a]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-16">
          <GsapReveal stagger={0.1} className="grid gap-8 md:grid-cols-2">
            <div className="rounded-3xl border border-[#e2dfd7] bg-white p-8 sm:p-10 space-y-5 shadow-sm">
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
                Own a prime commercial, SCO, hospitality, or mixed-use plot in Gurugram or Delhi NCR? We collaborate on Joint Venture (JV) / Joint Development models—handling feasibility, bylaw/FAR optimization, Design &amp; Build delivery, and asset value creation without burdening landowners with execution risk.
              </p>
              <Link
                href="/contact-us"
                className="inline-flex items-center gap-2 rounded-full bg-[#0b2249] px-6 py-3 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#163870]"
              >
                Discuss Land JV <ArrowRight className="h-3.5 w-3.5 text-[#d4af37]" />
              </Link>
            </div>

            <div className="rounded-3xl border border-[#d4af37]/40 bg-[#0b2249] p-8 sm:p-10 text-white space-y-5 shadow-xl">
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
          <GsapReveal className="rounded-3xl border border-[#e2dfd7] bg-white p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-2 text-xs uppercase tracking-wider text-[#9a6e04]">
                <Building2 className="h-4 w-4" /> Confidential Partnership Desk
              </div>
              <h3 className="font-display text-2xl font-semibold text-[#0b2249]">
                For Business Enquiries &amp; Land Proposals
              </h3>
              <p className="text-sm text-slate-600">
                Direct Gurugram Office &bull; {COMPANY.corporateOffice.street}, {COMPANY.corporateOffice.city}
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
              Joint Venture Land Development &amp; Institutional Execution Alliances in Delhi NCR
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-slate-600">
              Whether structuring joint venture land development partnerships in South Delhi, West Delhi, Dwarka, and Gurugram for SCO commercial high streets and mixed-use retail plazas, or collaborating as a turnkey construction partner for hospitals, hospitality resorts, and university campuses across North India, Aamira Infraventure brings transparent BOQ feasibility, MCD/DTCP/HSVP technical alignment, and director-led execution accountability.
            </p>
          </GsapReveal>

          <DeliveryComparisonInteractive />
        </div>
      </section>

      <GoldSwooshDivider />

      <FaqSection title="Partnership & Joint Venture FAQs" faqs={PARTNERSHIP_FAQS} />

      <SharedCTA />
    </>
  );
}
