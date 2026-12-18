import Image from "next/image";
import Link from "next/link";
import { ArrowRight, HardHat, ShieldCheck, Users } from "lucide-react";
import { COMPANY } from "@/data/company";

export function OurTeamSection({ showCta = true }: { showCta?: boolean }) {
  return (
    <section className="relative bg-[#061124] py-20 text-white md:py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#d4af37]/30 bg-[#d4af37]/10 px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-[#f3cf7a]">
              <Users className="h-3.5 w-3.5" /> {COMPANY.team.headline}
            </span>
            <h2 className="mt-4 font-serif text-3xl font-bold tracking-tight text-white md:text-5xl">
              50+ Engineers, Supervisors &amp; Skilled Workforce Across India
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-300 md:text-lg">
              {COMPANY.team.intro}
            </p>
          </div>
          {showCta && (
            <Link
              href="/leadership"
              className="inline-flex shrink-0 items-center gap-2 rounded-full border border-[#d4af37]/40 bg-[#0b2249]/80 px-6 py-3 text-sm font-semibold text-[#f3cf7a] transition hover:border-[#d4af37] hover:bg-[#d4af37] hover:text-[#061124]"
            >
              Leadership &amp; Team <ArrowRight className="h-4 w-4" />
            </Link>
          )}
        </div>

        {/* Real PPT Team Photos Grid */}
        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          {COMPANY.team.photos.map((photo) => (
            <figure
              key={photo.src}
              className="group overflow-hidden rounded-3xl border border-[#d4af37]/25 bg-[#0b1f3f]/70 shadow-xl"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <Image
                  src={photo.src}
                  alt={photo.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#061124]/90 via-[#061124]/20 to-transparent" />
                <div className="absolute bottom-4 left-5 right-5">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#d4af37]/40 bg-[#061124]/85 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#f3cf7a]">
                    <HardHat className="h-3.5 w-3.5" /> On-Site Execution Team
                  </span>
                  <h3 className="mt-2 font-serif text-xl font-bold text-white">
                    {photo.title}
                  </h3>
                </div>
              </div>
              <figcaption className="p-6 text-sm leading-relaxed text-slate-300">
                {photo.caption}
              </figcaption>
            </figure>
          ))}
        </div>

        {/* Team Pillars & EHS Safety Policy */}
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          <div className="rounded-2xl border border-white/10 bg-[#0b1f3f]/60 p-6">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#f3cf7a]">
              <ShieldCheck className="h-4 w-4" /> Zero-Compromise EHS Safety
            </div>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">
              {COMPANY.team.safetyPolicy}
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-[#0b1f3f]/60 p-6">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#f3cf7a]">
              <Users className="h-4 w-4" /> Multi-Disciplinary Site Crew
            </div>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">
              In-house civil site engineers, bar-benders, shuttering carpenters, masons, PEB erectors, MEP technicians, and quality supervisors mobilized across India.
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-[#0b1f3f]/60 p-6">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#f3cf7a]">
              <HardHat className="h-4 w-4" /> Rs. 25 Cr Execution Capacity
            </div>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">
              From a founder-led fabrication workshop in 2018–2020 to a 50+ member organization capable of executing civil, electrical, and mechanical contracts up to {COMPANY.contractCapacity}.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
