import Image from "next/image";
import Link from "next/link";
import { ArrowRight, HardHat, ShieldCheck, Users } from "lucide-react";
import { COMPANY } from "@/data/company";

export function OurTeamSection({ showCta = true }: { showCta?: boolean }) {
  return (
    <section className="relative bg-[#061124] py-12 text-white sm:py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end md:gap-6">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#d4af37]/30 bg-[#d4af37]/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#f3cf7a] sm:gap-2 sm:px-4 sm:text-xs sm:tracking-[0.2em]">
              <Users className="h-3 w-3 sm:h-3.5 sm:w-3.5" /> {COMPANY.team.headline}
            </span>
            <h2 className="mt-3 font-serif text-2xl font-bold leading-tight tracking-tight text-white sm:mt-4 sm:text-4xl md:text-5xl">
              50+ Engineers, Supervisors &amp; Skilled Workforce Across India
            </h2>
            <p className="mt-2.5 text-xs leading-relaxed text-slate-300 sm:mt-4 sm:text-base md:text-lg">
              {COMPANY.team.intro}
            </p>
          </div>
          {showCta && (
            <Link
              href="/leadership"
              className="inline-flex h-10 shrink-0 items-center justify-center gap-2 self-start rounded-full border border-[#d4af37]/40 bg-[#0b2249]/80 px-5 text-xs font-semibold text-[#f3cf7a] transition hover:border-[#d4af37] hover:bg-[#d4af37] hover:text-[#061124] sm:h-auto sm:px-6 sm:py-3 sm:text-sm"
            >
              Leadership &amp; Team <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
            </Link>
          )}
        </div>

        {/* Real PPT Team Photos Grid */}
        <div className="mt-8 grid gap-4 sm:mt-12 sm:gap-8 lg:grid-cols-2">
          {COMPANY.team.photos.map((photo) => (
            <figure
              key={photo.src}
              className="group overflow-hidden rounded-2xl border border-[#d4af37]/25 bg-[#0b1f3f]/70 shadow-xl sm:rounded-3xl"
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
                <div className="absolute bottom-3 left-3.5 right-3.5 sm:bottom-4 sm:left-5 sm:right-5">
                  <span className="inline-flex items-center gap-1 rounded-full border border-[#d4af37]/40 bg-[#061124]/85 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#f3cf7a] sm:gap-1.5 sm:px-3 sm:py-1 sm:text-[11px]">
                    <HardHat className="h-3 w-3 sm:h-3.5 sm:w-3.5" /> On-Site Execution Team
                  </span>
                  <h3 className="mt-1.5 font-serif text-base font-bold text-white sm:mt-2 sm:text-xl">
                    {photo.title}
                  </h3>
                </div>
              </div>
              <figcaption className="p-4 text-xs leading-relaxed text-slate-300 sm:p-6 sm:text-sm">
                {photo.caption}
              </figcaption>
            </figure>
          ))}
        </div>

        {/* Team Pillars & EHS Safety Policy */}
        <div className="mt-6 grid gap-3 sm:mt-10 sm:gap-6 md:grid-cols-3">
          <div className="rounded-xl border border-white/10 bg-[#0b1f3f]/60 p-4 sm:rounded-2xl sm:p-6">
            <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-[#f3cf7a] sm:text-xs">
              <ShieldCheck className="h-4 w-4 shrink-0" /> Zero-Compromise EHS Safety
            </div>
            <p className="mt-2 text-xs leading-relaxed text-slate-300 sm:mt-3 sm:text-sm">
              {COMPANY.team.safetyPolicy}
            </p>
          </div>
          <div className="rounded-xl border border-white/10 bg-[#0b1f3f]/60 p-4 sm:rounded-2xl sm:p-6">
            <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-[#f3cf7a] sm:text-xs">
              <Users className="h-4 w-4 shrink-0" /> Multi-Disciplinary Site Crew
            </div>
            <p className="mt-2 text-xs leading-relaxed text-slate-300 sm:mt-3 sm:text-sm">
              In-house civil site engineers, bar-benders, shuttering carpenters, masons, PEB erectors, MEP technicians, and quality supervisors mobilized across India.
            </p>
          </div>
          <div className="rounded-xl border border-white/10 bg-[#0b1f3f]/60 p-4 sm:rounded-2xl sm:p-6">
            <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-[#f3cf7a] sm:text-xs">
              <HardHat className="h-4 w-4 shrink-0" /> Rs. 25 Cr Execution Capacity
            </div>
            <p className="mt-2 text-xs leading-relaxed text-slate-300 sm:mt-3 sm:text-sm">
              From a founder-led fabrication workshop in 2018–2020 to a 50+ member organization capable of executing civil, electrical, and mechanical contracts up to {COMPANY.contractCapacity}.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
