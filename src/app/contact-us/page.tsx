import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { COMPANY } from "@/data/company";
import { HOME_FAQS } from "@/data/faqs";
import { buildMetadata, breadcrumbJsonLd, faqJsonLd } from "@/data/seo";
import { BlueprintRule, GsapReveal } from "@/components/motion/MotionPrimitives";
import { GoldSwooshDivider } from "@/components/brand/GoldSwooshDivider";
import { QuoteForm } from "@/components/forms/QuoteForm";
import { PanIndiaScopeBlock } from "@/components/sections/PanIndiaScopeBlock";
import { FaqSection } from "@/components/sections/FaqSection";
import { JsonLd } from "@/components/sections/JsonLd";

export const metadata = buildMetadata({
  title: "Contact Aamira Infraventure | Pan-India Construction Desk",
  description:
    "Contact Aamira Infraventure for Pan-India turnkey construction, PEB warehouses, hospitals, hotels, PMC proposals & JV discussions (+91 98525-90489).",
  path: "/contact-us",
  keywords: [
    "contact Aamira Infraventure India",
    "turnkey construction quote India",
    "civil construction contractors India",
  ],
});

export default function ContactUsPage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Contact Us", path: "/contact-us" },
          ]),
          faqJsonLd(HOME_FAQS),
        ]}
      />

      <section className="bg-blueprint-dark pt-24 pb-10 text-white sm:pt-32 sm:pb-16 lg:pt-36 lg:pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-3 sm:space-y-4">
            <div className="text-[11px] uppercase tracking-[0.16em] text-[#d4af37] sm:text-xs sm:tracking-[0.2em]">
              Home &bull; Contact Us
            </div>
            <h1 className="font-display text-2xl font-semibold leading-tight sm:text-4xl lg:text-6xl">
              Have a Construction or Development Project in Mind?
            </h1>
            <BlueprintRule />
            <p className="text-sm leading-relaxed text-slate-300 sm:text-lg">
              Whether you are planning a multi-specialty NABH-ready hospital, luxury hotel, commercial high street, university campus, PEB warehouse with FM2 flooring, bridge, or DI pipeline anywhere in India, connect with our Pan-India engineering desk.
            </p>
          </div>
        </div>
      </section>

      <section id="quote-section" className="scroll-mt-20 bg-[#f8f7f3] py-10 text-[#0f172a] sm:scroll-mt-28 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-start gap-6 lg:grid-cols-12 lg:gap-10">
            {/* Left Info Cards */}
            <GsapReveal className="space-y-4 lg:col-span-5 lg:space-y-5">
              <div className="space-y-4 rounded-2xl border border-[#e2dfd7] bg-white p-5 shadow-sm sm:space-y-5 sm:rounded-3xl sm:p-7">
                <h2 className="font-display text-2xl font-semibold text-[#0b2249]">
                  Direct Office &amp; Desk Details
                </h2>

                <div className="space-y-4 text-sm text-slate-700">
                  <div className="flex items-start gap-3">
                    <MapPin className="mt-1 h-5 w-5 shrink-0 text-[#9a6e04]" />
                    <div>
                      <div className="font-bold text-[#0b2249]">Corporate Office</div>
                      <div>{COMPANY.corporateOffice.full}</div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <MapPin className="mt-1 h-5 w-5 shrink-0 text-slate-400" />
                    <div>
                      <div className="font-bold text-[#0b2249]">Registered Office</div>
                      <div className="text-xs text-slate-600">
                        {COMPANY.registeredOffice.full}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Phone className="mt-1 h-5 w-5 shrink-0 text-[#9a6e04]" />
                    <div>
                      <div className="font-bold text-[#0b2249]">Phone</div>
                      <div className="flex flex-col gap-0.5">
                        <a
                          href={COMPANY.phoneHref}
                          className="text-sm font-semibold hover:text-[#9a6e04]"
                        >
                          {COMPANY.phoneDisplay} (Primary)
                        </a>
                        <a
                          href={COMPANY.phoneAltHref}
                          className="text-xs text-slate-500 hover:text-[#9a6e04]"
                        >
                          {COMPANY.phoneAltDisplay} (Backup)
                        </a>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Mail className="mt-1 h-5 w-5 shrink-0 text-[#9a6e04]" />
                    <div>
                      <div className="font-bold text-[#0b2249]">Email</div>
                      <div className="flex flex-col">
                        <a
                          href={`mailto:${COMPANY.emailPrimary}`}
                          className="hover:text-[#9a6e04]"
                        >
                          {COMPANY.emailPrimary}
                        </a>
                        <a
                          href={`mailto:${COMPANY.emailDirector}`}
                          className="text-xs text-slate-500 hover:text-[#9a6e04]"
                        >
                          {COMPANY.emailDirector}
                        </a>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock className="mt-1 h-5 w-5 shrink-0 text-[#9a6e04]" />
                    <div>
                      <div className="font-bold text-[#0b2249]">Office Hours</div>
                      <div>{COMPANY.hours}</div>
                    </div>
                  </div>
                </div>

                <a
                  href={COMPANY.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#0b2249] px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#163870]"
                >
                  <MessageCircle className="h-4 w-4 text-[#d4af37]" />
                  Instant WhatsApp Desk
                </a>
              </div>
            </GsapReveal>

            {/* Right Quote Form */}
            <GsapReveal delay={0.08} className="rounded-2xl border border-[#e2dfd7] bg-white p-5 shadow-sm sm:rounded-3xl sm:p-8 lg:col-span-7 lg:p-10">
              <div className="mb-6 space-y-1">
                <span className="text-xs uppercase tracking-widest text-[#9a6e04]">
                  Request A Quote
                </span>
                <h2 className="font-display text-2xl font-semibold text-[#0b2249] sm:text-3xl">
                  Share Your Project Scope
                </h2>
                <p className="text-sm text-slate-600">
                  Receive a feasibility call and preliminary engineering guidance from our Pan-India team.
                </p>
              </div>
              <QuoteForm formType="Contact Page Quote Form" />
            </GsapReveal>
          </div>
        </div>
      </section>

      <GoldSwooshDivider />

      <PanIndiaScopeBlock
        title="Services & Tenders You Can Enquire About Pan-India"
        intro="Call +91 98525-90489 (Primary) or +91 75038-15376 (Backup) for turnkey Design & Build EPC, PMC, hospital, hotel, warehouse, or civil infrastructure proposals."
      />

      <FaqSection title="Project Inquiry & Onboarding FAQs" faqs={HOME_FAQS} />
    </>
  );
}
