import { COMPANY } from "@/data/company";
import { buildMetadata } from "@/data/seo";
import { BlueprintRule, GsapReveal } from "@/components/motion/MotionPrimitives";

export const metadata = buildMetadata({
  title: "Terms of Service | Aamira Infraventure Pvt. Ltd.",
  description:
    "Terms of service & disclaimer governing project portfolios, specifications & inquiries on aamirainfraventure.com.",
  path: "/terms-of-service",
});

export default function TermsOfServicePage() {
  return (
    <section className="bg-[#f8f7f3] pt-24 pb-16 text-[#0f172a] sm:pt-32 sm:pb-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <GsapReveal className="space-y-4 rounded-2xl border border-[#e2dfd7] bg-white p-5 sm:space-y-6 sm:rounded-3xl sm:p-12">
        <h1 className="font-display text-2xl font-semibold text-[#0b2249] sm:text-4xl">
          Terms of Service
        </h1>
        <BlueprintRule />
        <p className="text-sm text-slate-500 ">
          {COMPANY.legalName} &bull; CIN: {COMPANY.cin}
        </p>
        <p className="text-base leading-relaxed text-slate-700">
          All engineering descriptions, service workflows, and project summaries presented on this website are provided for informational and business evaluation purposes. Formal project scopes, BOQs, timelines, and commercial commitments are governed strictly by executed bilateral contracts.
        </p>
        <p className="text-base leading-relaxed text-slate-700">
          All brand trademarks, the Aamira Infraventure architectural monogram, and written copy are the intellectual property of {COMPANY.legalName}. Jurisdiction for all corporate matters rests with the competent courts of Haryana, India.
        </p>
        </GsapReveal>
      </div>
    </section>
  );
}
