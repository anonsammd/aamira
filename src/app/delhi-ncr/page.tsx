import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Building2, CheckCircle2, MapPin, ShieldCheck } from "lucide-react";
import { COMPANY } from "@/data/company";
import { SERVICES } from "@/data/services";
import { DELHI_NCR_FAQS } from "@/data/faqs";
import { buildMetadata, breadcrumbJsonLd, faqJsonLd } from "@/data/seo";
import { BlueprintRule, GsapReveal } from "@/components/motion/MotionPrimitives";
import { GoldSwooshDivider } from "@/components/brand/GoldSwooshDivider";
import { NcrCorridorExplorer } from "@/components/sections/NcrCorridorExplorer";
import { FaqSection } from "@/components/sections/FaqSection";
import { SharedCTA } from "@/components/sections/SharedCTA";
import { JsonLd } from "@/components/sections/JsonLd";

export const metadata = buildMetadata({
  title: "Turnkey Builders & Contractors in Delhi & Gurgaon | Aamira",
  description:
    "Leading construction company in Delhi, South Delhi & Gurgaon NCR. Turnkey commercial high streets, SCOs, hospitals, hotels & FM2 warehouses by Aamira.",
  path: "/delhi-ncr",
  keywords: [
    "turnkey construction company in Delhi and Gurgaon",
    "best construction company in South Delhi and West Delhi",
    "civil construction and infrastructure contractors in Delhi NCR",
    "commercial high street retail development company in Gurgaon",
  ],
});

const NCR_SPECS = [
  {
    title: "Seismic Zone-IV Ductile Detailing",
    desc: "Every Gurugram & Delhi RCC structure adheres strictly to IS 1893 & IS 13920 lateral-load engineering.",
  },
  {
    title: "DTCP / HSVP / MCD Technical Readiness",
    desc: "Clean FAR/ground-coverage alignment, basement shoring & Fire NOC compliance coordination.",
  },
  {
    title: "NGT & GRAP Dust-Control Compliance",
    desc: "Anti-smog guns, green wind-screens, wheel-washing & covered material staging preventing stop-work notices.",
  },
  {
    title: "High-Water-Table Basement Protection",
    desc: "Diaphragm/secant pile shoring paired with multi-coat crystalline waterproofing across NCR basements.",
  },
];

export default function DelhiNcrPage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Delhi & Gurgaon Hub", path: "/delhi-ncr" },
          ]),
          faqJsonLd(DELHI_NCR_FAQS),
        ]}
      />

      <section className="relative bg-[#061124] pt-36 pb-20 text-white overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/images/services/commercial-high-streets.jpg"
            alt="Illustrative architectural render of a commercial high street development"
            fill
            preload
            fetchPriority="high"
            sizes="100vw"
            className="hero-image-scale object-cover opacity-30"
          />
          <div className="absolute inset-0 hero-scrim" />
        </div>
        <span className="absolute top-24 right-4 z-10 rounded-full border border-white/15 bg-[#061124]/75 px-2.5 py-0.5 text-[10px] font-medium text-slate-200 md:top-auto md:bottom-4 md:right-6">
          Illustrative image
        </span>

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-5">
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#d4af37]">
            <MapPin className="h-4 w-4" /> Delhi NCR &amp; Gurugram Regional Hub
          </div>
          <h1 className="font-display text-4xl font-semibold leading-tight max-w-4xl sm:text-5xl lg:text-6xl">
            Construction &amp; Development Engineering Across Delhi &amp; Gurgaon
          </h1>
          <BlueprintRule className="max-w-xl" />
          <p className="max-w-3xl text-base leading-relaxed text-slate-200 sm:text-lg">
            Serving landowners, institutional trusts, and corporate promoters across New Delhi, South Delhi, West Delhi, Dwarka, Noida, and Gurugram, Aamira Infraventure executes turnkey commercial high streets, SCO plots, luxury builder floors, hospitals, hotels, schools, and FM2 warehouse facilities across every high-growth corridor of Delhi NCR.
          </p>
        </div>
      </section>

      <section className="bg-[#f8f7f3] py-20 text-[#0f172a]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-16">
          <NcrCorridorExplorer />

          <div className="space-y-4 max-w-3xl">
            <span className="text-xs uppercase tracking-[0.2em] text-[#9a6e04]">
              Micro-Market Execution Map
            </span>
            <h2 className="font-display text-3xl font-semibold text-[#0b2249] sm:text-4xl">
              Active Delhi NCR Construction Corridors
            </h2>
          </div>

          <GsapReveal stagger={0.08} className="grid gap-6 md:grid-cols-2">
            {COMPANY.ncrCorridors.map((c) => (
              <div
                key={c.name}
                className="rounded-3xl border border-[#e2dfd7] bg-white p-8 shadow-sm space-y-3"
              >
                <div className="flex items-center gap-2 text-[#9a6e04]">
                  <Building2 className="h-5 w-5" />
                  <span className="text-xs uppercase tracking-wider">
                    NCR Zone
                  </span>
                </div>
                <h3 className="font-display text-2xl font-semibold text-[#0b2249]">
                  {c.name}
                </h3>
                <p className="text-sm font-semibold text-slate-700">{c.zones}</p>
                <p className="text-sm leading-relaxed text-slate-600">{c.focus}</p>
              </div>
            ))}
          </GsapReveal>

          {/* NCR Engineering Standards */}
          <GsapReveal className="rounded-3xl bg-[#0b2249] p-8 sm:p-12 text-white space-y-8">
            <div className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#d4af37]">
              <ShieldCheck className="h-4 w-4" /> Engineered Specifically For Delhi &amp; NCR Conditions
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {NCR_SPECS.map((sp) => (
                <div
                  key={sp.title}
                  className="rounded-2xl border border-white/10 bg-white/[0.04] p-5 space-y-2"
                >
                  <CheckCircle2 className="h-5 w-5 text-[#d4af37]" />
                  <h3 className="font-display text-lg font-semibold">{sp.title}</h3>
                  <p className="text-xs leading-relaxed text-slate-300">{sp.desc}</p>
                </div>
              ))}
            </div>
          </GsapReveal>

          {/* Delhi & New Delhi Focused Execution Depth */}
          <GsapReveal className="rounded-3xl border border-[#e2dfd7] bg-white p-8 sm:p-10 space-y-4">
            <h2 className="font-display text-2xl font-semibold text-[#0b2249] sm:text-3xl">
              Civil Engineering &amp; Turnkey Contracting Across New Delhi, South Delhi &amp; Gurugram
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-slate-700">
              Clients searching for a dependable construction company in Delhi—whether for South Delhi luxury stilt+4 residential high streets in Greater Kailash, Vasant Vihar, or Defence Colony, multi-specialty hospital builds near Jasola and Okhla, boutique hospitality projects around Aerocity, or institutional campuses in West Delhi and Dwarka—require strict MCD bylaw adherence, contiguous pile shoring, and clean GRAP dust governance.
            </p>
            <p className="text-sm sm:text-base leading-relaxed text-slate-600">
              Combined with our Palm Court Gurugram headquarters, we mobilize unified Design &amp; Build teams, independent PMC cost audits, structural retrofitting, and landowner joint venture development across Delhi, Gurgaon, Noida, Greater Noida, and IMT Manesar.
            </p>
          </GsapReveal>

          {/* Corridor & Asset-Class Execution Guide */}
          <GsapReveal className="rounded-3xl border border-[#e2dfd7] bg-white p-8 sm:p-10 space-y-4">
            <h2 className="font-display text-2xl font-semibold text-[#0b2249] sm:text-3xl">
              Turnkey Commercial, Healthcare, Hospitality &amp; Warehouse Builders in Gurgaon &amp; NCR
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-slate-700">
              Developers and institutional promoters searching for reliable civil construction and infrastructure developers in IMT Manesar, South Delhi, Cyber City, Sohna Road, and Dwarka Expressway rely on teams who combine value-engineered BOQ control with DTCP, HSVP, and MCD statutory readiness. Explore our{" "}
              <Link href="/insights/turnkey-construction-guide-gurgaon-delhi-ncr" className="font-semibold text-[#0b2249] underline decoration-[#d4af37]/70 underline-offset-4 hover:text-[#9a6e04]">
                turnkey Design &amp; Build guide for Gurgaon &amp; NCR
              </Link>{" "}
              and{" "}
              <Link href="/insights/fm2-superflat-warehouse-flooring-standards-manesar" className="font-semibold text-[#0b2249] underline decoration-[#d4af37]/70 underline-offset-4 hover:text-[#9a6e04]">
                FM2 warehouse flooring standards in Manesar
              </Link>
              .
            </p>
            <p className="text-sm sm:text-base leading-relaxed text-slate-600">
              Our Gurugram execution wing handles{" "}
              <Link href="/our-services/commercial-high-streets" className="font-semibold text-[#0b2249] underline decoration-[#d4af37]/70 underline-offset-4 hover:text-[#9a6e04]">
                commercial high street retail plazas and SCO plots
              </Link>
              , shopping malls with multi-level basement shoring, residential high streets,{" "}
              <Link href="/our-services/hospitals-healthcare-construction" className="font-semibold text-[#0b2249] underline decoration-[#d4af37]/70 underline-offset-4 hover:text-[#9a6e04]">
                NABH-compliant healthcare hospitals
              </Link>
              , luxury hotels, university campuses, commercial building structural retrofitting, and{" "}
              <Link href="/projects/warehouse-fm2-flooring-polish-work" className="font-semibold text-[#0b2249] underline decoration-[#d4af37]/70 underline-offset-4 hover:text-[#9a6e04]">
                TR34 FM2 superflat industrial warehouse floors
              </Link>
              . View all{" "}
              <Link href="/projects" className="font-semibold text-[#0b2249] underline decoration-[#d4af37]/70 underline-offset-4 hover:text-[#9a6e04]">
                executed projects across India
              </Link>
              .
            </p>
          </GsapReveal>

          <GoldSwooshDivider />

          {/* Quick links to top NCR services */}
          <GsapReveal className="space-y-6">
            <h2 className="font-display text-2xl font-semibold text-[#0b2249]">
              Services Available Across Delhi &amp; Gurugram
            </h2>
            <div className="grid gap-3 sm:grid-cols-3">
              {SERVICES.map((s) => (
                <Link
                  key={s.slug}
                  href={`/our-services/${s.slug}`}
                  className="flex items-center justify-between rounded-xl border border-[#e2dfd7] bg-white p-4 text-sm font-semibold text-[#0b2249] hover:border-[#d4af37]"
                >
                  <span>{s.title}</span>
                  <ArrowRight className="h-4 w-4 text-[#9a6e04]" />
                </Link>
              ))}
            </div>
          </GsapReveal>
        </div>
      </section>

      <FaqSection title="Delhi & Gurgaon Construction FAQs" faqs={DELHI_NCR_FAQS} />

      <SharedCTA />
    </>
  );
}
