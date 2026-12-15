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
  eyebrow = "READY TO BUILD IN DELHI NCR & BEYOND",
  heading = "Quality Construction. Responsible Execution. Lasting Value.",
  description = "Partner with Gurugram's precision-driven construction and infrastructure team for turnkey Design & Build, PMC consultancy, or landowner joint ventures.",
  primaryLabel = "Request a Project Quote",
  primaryHref = "/contact-us",
  secondaryLabel = "Explore Partnerships",
  secondaryHref = "/partnership",
}: SharedCTAProps) {
  return (
    <section className="relative overflow-hidden bg-blueprint-dark py-20 text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#d4af37]/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-[#163870]/40 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <GsapReveal className="glass-navy rounded-3xl p-8 sm:p-12 lg:p-14 shadow-2xl">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8 space-y-4">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#d4af37]/40 bg-[#d4af37]/10 px-3.5 py-1 text-[11px] uppercase tracking-widest text-[#e6c86b]">
                {eyebrow}
              </span>
              <h2 className="font-display text-3xl font-semibold leading-tight text-white sm:text-4xl">
                {heading}
              </h2>
              <p className="max-w-2xl text-base leading-relaxed text-slate-300">
                {description}
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-col gap-3">
              <Link
                href={primaryHref}
                className="inline-flex items-center justify-center gap-2 rounded-full btn-gold px-6 py-4 text-sm font-bold uppercase tracking-wider shadow-lg shadow-[#d4af37]/20 transition-transform hover:scale-[1.02]"
              >
                {primaryLabel}
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href={secondaryHref}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:border-[#d4af37] hover:text-[#e6c86b]"
              >
                <Handshake className="h-4 w-4 text-[#d4af37]" />
                {secondaryLabel}
              </Link>
              <a
                href={COMPANY.phoneHref}
                className="mt-1 inline-flex items-center justify-center gap-2 text-xs text-[#e6c86b] hover:underline"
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
