import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ChevronRight } from "lucide-react";

export function HomeHero() {
  return (
    <section className="relative flex min-h-[88vh] items-end overflow-hidden bg-[#061124] pt-32 pb-14 text-white md:min-h-[90vh] md:items-center md:pt-28 md:pb-20">
      {/* Background Real Site Photography (The Grand Dreams, New Delhi) */}
      <div className="absolute inset-0">
        <Image
          src="/images/projects/grand-dreams-site.png"
          alt="Active RCC superstructure and tower crane execution by Aamira Infraventure in India"
          fill
          preload
          fetchPriority="high"
          sizes="100vw"
          className="hero-image-scale object-cover object-center"
        />
        <div className="absolute inset-0 hero-scrim" />
      </div>

      <span className="absolute top-24 right-4 z-10 rounded-full border border-white/20 bg-[#061124]/75 px-3 py-1 text-[11px] font-medium text-slate-200 backdrop-blur-sm md:top-auto md:bottom-5 md:right-6">
        On-Site Execution — The Grand Dreams, Delhi
      </span>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-xl space-y-5">
          <h1 className="font-display text-3xl font-semibold leading-[1.1] tracking-tight text-white drop-shadow-sm sm:text-5xl lg:text-6xl">
            Turnkey construction company in India
          </h1>

          <p className="text-lg font-medium leading-relaxed text-[#e6c86b] drop-shadow-sm sm:text-xl">
            Building today, shaping tomorrow.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <Link
              href="/contact-us"
              className="inline-flex items-center gap-2 rounded-full btn-gold px-7 py-4 text-xs font-bold uppercase tracking-widest shadow-xl shadow-[#d4af37]/25 transition-transform hover:scale-[1.03]"
            >
              Request a quote
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-[#061124]/55 px-7 py-4 text-xs font-bold uppercase tracking-widest text-white backdrop-blur-sm transition-colors hover:border-[#d4af37] hover:text-[#e6c86b]"
            >
              See our projects
              <ChevronRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
