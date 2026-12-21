import Link from "next/link";
import { ArrowRight, Phone, Handshake } from "lucide-react";
import { COMPANY } from "@/data/company";
import { GsapReveal } from "@/components/motion/MotionPrimitives";

interface SharedCTAProps {
  eyebrow?: string;
  heading?: string;
  description?: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}

export function SharedCTA({
  eyebrow = "READY TO BUILD ACROSS INDIA",
  heading = "Quality Construction. Responsible Execution. Lasting Value.",
  description = "Partner with Aamira Infraventure's Pan-India construction and infrastructure team for turnkey Design & Build EPC, PMC consultancy, or landowner joint ventures.",
  primaryLabel = "Request a Project Quote",
  primaryHref = "/contact-us",
  secondaryLabel = "Explore Partnerships",
  secondaryHref = "/partnership",
}: SharedCTAProps) {
  return (
    <section className="relative overflow-hidden bg-blueprint-dark py-12 text-white sm:py-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#d4af37]/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-[#163870]/40 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <GsapReveal className="glass-navy rounded-2xl p-5 shadow-2xl sm:rounded-3xl sm:p-12 lg:p-14">
          <div className="grid items-center gap-6 lg:grid-cols-12 lg:gap-10">
            <div className="space-y-3 sm:space-y-4 lg:col-span-8">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#d4af37]/40 bg-[#d4af37]/10 px-3 py-0.5 text-[10px] uppercase tracking-widest text-[#e6c86b] sm:px-3.5 sm:py-1 sm:text-[11px]">
                {eyebrow}
              </span>
              <h2 className="font-display text-2xl font-semibold leading-tight text-white sm:text-4xl">
                {heading}
              </h2>
              <p className="max-w-2xl text-xs leading-relaxed text-slate-300 sm:text-base">
                {description}
              </p>
            </div>

            <div className="flex flex-col gap-2.5 sm:gap-3 lg:col-span-4">
              <Link
                href={primaryHref}
                className="inline-flex h-11 items-center justify-center gap-2 rounded-full btn-gold px-5 text-xs font-bold uppercase tracking-wider shadow-lg shadow-[#d4af37]/20 transition-transform active:scale-[0.98] sm:h-auto sm:px-6 sm:py-4 sm:text-sm sm:hover:scale-[1.02]"
              >
                {primaryLabel}
                <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
              </Link>
              <Link
                href={secondaryHref}
                className="inline-flex h-10 items-center justify-center gap-2 rounded-full border border-white/25 bg-white/5 px-5 text-xs font-semibold text-white transition-colors hover:border-[#d4af37] hover:text-[#e6c86b] sm:h-auto sm:px-6 sm:py-3.5 sm:text-sm"
              >
                <Handshake className="h-3.5 w-3.5 text-[#d4af37] sm:h-4 sm:w-4" />
                {secondaryLabel}
              </Link>
              <a
                href={COMPANY.phoneHref}
                className="mt-0.5 inline-flex items-center justify-center gap-1.5 text-xs text-[#e6c86b] hover:underline sm:mt-1 sm:gap-2"
              >
                <Phone className="h-3.5 w-3.5" />
                Direct Desk: {COMPANY.phoneDisplay}
              </a>
            </div>
          </div>
        </GsapReveal>
      </div>
    </section>
  );
}
