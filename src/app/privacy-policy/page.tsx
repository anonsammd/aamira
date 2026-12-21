import { COMPANY } from "@/data/company";
import { buildMetadata } from "@/data/seo";
import { BlueprintRule, GsapReveal } from "@/components/motion/MotionPrimitives";

export const metadata = buildMetadata({
  title: "Privacy Policy | Aamira Infraventure Pvt. Ltd.",
  description:
    "Privacy policy governing project inquiry forms, contact details & website usage for Aamira Infraventure Private Limited.",
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <section className="bg-[#f8f7f3] pt-24 pb-16 text-[#0f172a] sm:pt-32 sm:pb-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <GsapReveal className="space-y-4 rounded-2xl border border-[#e2dfd7] bg-white p-5 sm:space-y-6 sm:rounded-3xl sm:p-12">
        <h1 className="font-display text-2xl font-semibold text-[#0b2249] sm:text-4xl">
          Privacy Policy
        </h1>
        <BlueprintRule />
        <p className="text-sm text-slate-500 ">
          {COMPANY.legalName} &bull; Effective 2026
        </p>
        <p className="text-base leading-relaxed text-slate-700">
          {COMPANY.legalName} respects the privacy of clients, landowners, vendors, and website visitors. Information submitted via our Request a Quote or Contact forms (including name, phone number, email address, project type, location, scale/requirement, and project scope) is forwarded directly via email to our engineering desk solely to review and respond to your construction, consultancy, or partnership inquiry, and is not stored in a website database.
        </p>
        <p className="text-base leading-relaxed text-slate-700">
          Our inquiry forms use Cloudflare Turnstile to protect against automated spam and abuse. We do not sell, rent, or trade contact details to third parties, and we retain inquiry records only as long as necessary for project communication or applicable legal requirements.
        </p>
        <p className="text-base leading-relaxed text-slate-700">
          For data access, updates, or removal requests, contact{" "}
          <a href={`mailto:${COMPANY.emailPrimary}`} className="text-[#9a6e04] underline">
            {COMPANY.emailPrimary}
          </a>{" "}
          or write to {COMPANY.corporateOffice.full}.
        </p>
        </GsapReveal>
      </div>
    </section>
  );
}
