"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Replace any `src` below when final custom hero slider photography is ready.
 */
const HERO_SLIDES = [
  {
    src: "/images/projects/grand-dreams-site.png",
    alt: "Active RCC superstructure and tower crane execution at The Grand Dreams, New Delhi",
    badge: "Ongoing • The Grand Dreams, New Delhi",
    headline: "Turnkey construction company in India",
    subline: "Building today, shaping tomorrow — Civil, PEB & EPC delivery up to Rs. 25 Cr.",
  },
  {
    src: "/images/projects/rs-healthcare-aurangabad.jpg",
    alt: "Completed UG+6 multi-specialty hospital building for RS Healthcare, Aurangabad, Bihar",
    badge: "Completed • RS Healthcare (UG+6), Bihar",
    headline: "Hospital & healthcare construction across India",
    subline: "NABH-ready clinical engineering, medical gas risers & multi-specialty execution.",
  },
  {
    src: "/images/projects/oberoi-rajgarh-fort.jpg",
    alt: "Staff accommodation building at Rajgarh Fort for Oberoi Group, Khajuraho, MP",
    badge: "Completed • Oberoi Group, Rajgarh Fort, MP",
    headline: "Hospitality & institutional builders Pan-India",
    subline: "Five-star operator quality benchmarks, large-span banquets & heritage-sensitive sites.",
  },
  {
    src: "/images/services/design-and-build.jpg",
    alt: "Commercial tower crane and structural steel engineering across India",
    badge: "Pan-India EPC • Design & Build",
    headline: "Design & build EPC contractors in India",
    subline: "Single-window feasibility, IS-code structural rigor, BOQ control & on-time handover.",
  },
  {
    src: "/images/projects/warehouse-fm2.jpg",
    alt: "TR34 FM2 superflat industrial warehouse flooring and diamond polish work",
    badge: "Completed • LM Steel FM2 Flooring, Ghaziabad",
    headline: "PEB & industrial warehouse builders in India",
    subline: "TR34 FM2 superflat flooring, heavy steel sheds & high-bay logistics infrastructure.",
  },
];

export function HomeHero() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5500);
    return () => window.clearInterval(id);
  }, [paused]);

  const prevSlide = () =>
    setIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  const nextSlide = () => setIndex((prev) => (prev + 1) % HERO_SLIDES.length);

  const current = HERO_SLIDES[index];

  return (
    <section
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative flex min-h-[84vh] items-end overflow-hidden bg-[#061124] pt-32 pb-16 text-white md:min-h-[88vh] md:items-center md:pt-28 md:pb-20"
      aria-roledescription="carousel"
      aria-label="Featured Pan-India Construction Projects"
    >
      {/* Bright Full-Bleed Slider Images with Light Directional Scrim */}
      <div className="absolute inset-0">
        {HERO_SLIDES.map((slide, idx) => (
          <div
            key={slide.src}
            className={cn(
              "absolute inset-0 transition-opacity duration-700 ease-out",
              idx === index ? "opacity-100" : "pointer-events-none opacity-0"
            )}
          >
            <Image
              src={slide.src}
              alt={slide.alt}
              fill
              priority={idx === 0}
              sizes="100vw"
              className="object-cover object-center brightness-95"
            />
          </div>
        ))}
        {/* Subtle left-side scrim only — keeps center/right bright & crisp */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#061124]/85 via-[#061124]/40 to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#061124]/70 to-transparent" />
      </div>

      {/* Left/Right Navigation Arrows */}
      <button
        type="button"
        onClick={prevSlide}
        aria-label="Previous slide"
        className="absolute left-3 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 bg-[#061124]/55 text-white backdrop-blur-md transition hover:border-[#d4af37] hover:bg-[#061124]/85 hover:text-[#e6c86b] md:left-6 md:h-12 md:w-12"
      >
        <ChevronLeft className="h-5 w-5" />
      </button>
      <button
        type="button"
        onClick={nextSlide}
        aria-label="Next slide"
        className="absolute right-3 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 bg-[#061124]/55 text-white backdrop-blur-md transition hover:border-[#d4af37] hover:bg-[#061124]/85 hover:text-[#e6c86b] md:right-6 md:h-12 md:w-12"
      >
        <ChevronRight className="h-5 w-5" />
      </button>

      {/* Content Overlay */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-12 sm:px-14 lg:px-16">
        <div className="max-w-2xl space-y-5">
          <span className="inline-flex items-center rounded-full border border-[#d4af37]/50 bg-[#061124]/70 px-3.5 py-1 text-xs font-semibold tracking-wide text-[#e6c86b] backdrop-blur-sm">
            {current.badge}
          </span>

          <h1 className="font-display text-3xl font-semibold leading-[1.1] tracking-tight text-white drop-shadow-md sm:text-5xl lg:text-6xl">
            {current.headline}
          </h1>

          <p className="max-w-xl text-base font-medium leading-relaxed text-slate-100 drop-shadow sm:text-lg">
            {current.subline}
          </p>

          <div className="flex flex-wrap items-center gap-3.5 pt-2">
            <Link
              href="/contact-us"
              className="inline-flex items-center gap-2 rounded-full btn-gold px-7 py-3.5 text-xs font-bold uppercase tracking-widest shadow-xl shadow-[#d4af37]/25 transition-transform hover:scale-[1.03]"
            >
              Request a quote
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/projects/done"
              className="inline-flex items-center gap-2 rounded-full border border-white/45 bg-[#061124]/55 px-6 py-3.5 text-xs font-bold uppercase tracking-widest text-white backdrop-blur-sm transition-colors hover:border-[#d4af37] hover:text-[#e6c86b]"
            >
              Projects Done
            </Link>
            <Link
              href="/projects/running"
              className="inline-flex items-center gap-2 rounded-full border border-[#d4af37]/50 bg-[#061124]/55 px-6 py-3.5 text-xs font-bold uppercase tracking-widest text-[#e6c86b] backdrop-blur-sm transition-colors hover:bg-[#d4af37] hover:text-[#061124]"
            >
              Projects Running
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom Slide Dots & Counter */}
      <div className="absolute bottom-5 left-1/2 z-20 flex -translate-x-1/2 items-center gap-3 rounded-full border border-white/20 bg-[#061124]/65 px-4 py-2 backdrop-blur-md">
        <span className="text-[11px] font-bold tracking-wider text-[#e6c86b]">
          0{index + 1} / 0{HERO_SLIDES.length}
        </span>
        <div className="flex items-center gap-1.5">
          {HERO_SLIDES.map((slide, idx) => (
            <button
              key={slide.src}
              type="button"
              onClick={() => setIndex(idx)}
              aria-label={`Go to slide ${idx + 1}: ${slide.badge}`}
              className={cn(
                "h-2 rounded-full transition-all",
                idx === index
                  ? "w-7 bg-[#d4af37]"
                  : "w-2 bg-white/40 hover:bg-white/75"
              )}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
