"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface HeroSlide {
  src: string;
  alt: string;
  badge?: string;
  headline?: string;
  subline?: string;
  plain?: boolean;
}

/**
 * Replace any `src` below when final custom hero slider photography is ready.
 */
const HERO_SLIDES: HeroSlide[] = [
  {
    src: "/images/projects/grand-dreams-hero.jpg",
    alt: "Active RCC superstructure and tower crane execution at The Grand Dreams (GD Hotel), Kapashera, New Delhi",
    badge: "Ongoing • The Grand Dreams (GD Hotel), Delhi",
    headline: "Turnkey construction company in India",
    subline: "Aamira (Aamira Infraventure) — Building today, shaping tomorrow with end-to-end Civil, PEB & EPC delivery.",
  },
  {
    src: "/images/projects/rs-healthcare-aurangabad.jpg",
    alt: "Million Hope Hospital",
    badge: "Million Hope Hospital",
    headline: "Hospital & healthcare construction across India",
    subline: "NABH-ready clinical engineering, medical gas risers & multi-specialty execution.",
  },
  {
    src: "/media/gd-hotel/gd-hotel-construction-01.jpg",
    alt: "GD Hotel Kapashera Delhi construction view",
    plain: true,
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
  const [loadedSlides, setLoadedSlides] = useState<Set<number>>(() => new Set([0]));
  const [paused, setPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    // Warm up the next slide after initial idle so transitions stay smooth
    const nextIdx = (index + 1) % HERO_SLIDES.length;
    const id = window.setTimeout(() => {
      setLoadedSlides((prev) => {
        if (prev.has(index) && prev.has(nextIdx)) return prev;
        const next = new Set(prev);
        next.add(index);
        next.add(nextIdx);
        return next;
      });
    }, 1500);
    return () => window.clearTimeout(id);
  }, [index]);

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

  const onTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };
  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) > 45) {
      if (delta < 0) nextSlide();
      else prevSlide();
    }
  };

  const current = HERO_SLIDES[index];

  return (
    <section
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
      className="relative flex min-h-[500px] items-end overflow-hidden bg-[#061124] pt-20 pb-14 text-white sm:min-h-[82vh] md:min-h-[88vh] md:items-center md:pt-28 md:pb-20"
      aria-roledescription="carousel"
      aria-label="Featured Pan-India Construction Projects"
    >
      {/* Full-Bleed Slider Images */}
      <div className="absolute inset-0">
        {HERO_SLIDES.map((slide, idx) => {
          const shouldRender = idx === 0 || idx === index || loadedSlides.has(idx);
          return (
            <div
              key={slide.src}
              className={cn(
                "absolute inset-0 transition-opacity duration-700 ease-out",
                idx === index ? "opacity-100" : "pointer-events-none opacity-0"
              )}
            >
              {shouldRender && (
                <Image
                  src={slide.src}
                  alt={slide.alt}
                  fill
                  priority={idx === 0}
                  fetchPriority={idx === 0 ? "high" : undefined}
                  loading={idx === 0 ? undefined : "lazy"}
                  sizes="100vw"
                  className={cn(
                    "object-cover object-center",
                    slide.plain ? "" : "brightness-95"
                  )}
                />
              )}
            </div>
          );
        })}
        {/* Scrim shown only on slides with text overlay */}
        {!current.plain && (
          <>
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#061124]/92 via-[#061124]/55 to-[#061124]/25 md:bg-gradient-to-r md:from-[#061124]/85 md:via-[#061124]/40 md:to-transparent" />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#061124]/80 to-transparent md:h-32" />
          </>
        )}
      </div>

      {/* Desktop Left/Right Navigation Arrows (hidden on mobile so they never overlap text) */}
      <button
        type="button"
        onClick={prevSlide}
        aria-label="Previous slide"
        className="absolute left-5 top-1/2 z-20 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 bg-[#061124]/55 text-white backdrop-blur-md transition hover:border-[#d4af37] hover:bg-[#061124]/85 hover:text-[#e6c86b] md:flex md:left-6 md:h-12 md:w-12"
      >
        <ChevronLeft className="h-5 w-5" />
      </button>
      <button
        type="button"
        onClick={nextSlide}
        aria-label="Next slide"
        className="absolute right-5 top-1/2 z-20 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 bg-[#061124]/55 text-white backdrop-blur-md transition hover:border-[#d4af37] hover:bg-[#061124]/85 hover:text-[#e6c86b] md:flex md:right-6 md:h-12 md:w-12"
      >
        <ChevronRight className="h-5 w-5" />
      </button>

      {/* Stable semantic H1 when viewing secondary or plain slides */}
      {(current.plain || index !== 0) && (
        <h1 className="sr-only">{HERO_SLIDES[0].headline}</h1>
      )}

      {/* Content Overlay (omitted on plain GD Hotel image slide) */}
      {!current.plain && (
        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-8 md:px-16">
          <div className="max-w-2xl space-y-3 sm:space-y-5">
            <span className="inline-flex max-w-full items-center truncate rounded-full border border-[#d4af37]/50 bg-[#061124]/75 px-3 py-1 text-[10px] font-semibold tracking-wide text-[#e6c86b] backdrop-blur-sm sm:px-3.5 sm:text-xs">
              {current.badge}
            </span>

            {index === 0 ? (
              <h1 className="font-display text-[1.7rem] font-semibold leading-[1.15] tracking-tight text-white drop-shadow-md sm:text-4xl lg:text-6xl">
                {current.headline}
              </h1>
            ) : (
              <h2 className="font-display text-[1.7rem] font-semibold leading-[1.15] tracking-tight text-white drop-shadow-md sm:text-4xl lg:text-6xl">
                {current.headline}
              </h2>
            )}

            <p className="max-w-xl text-[13px] font-medium leading-relaxed text-slate-100 drop-shadow sm:text-base lg:text-lg">
              {current.subline}
            </p>

            <div className="flex flex-col gap-2 pt-1 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5 sm:pt-2">
              <Link
                href="/contact-us"
                className="inline-flex h-9 w-full items-center justify-center gap-1.5 rounded-full btn-gold px-4 text-[10.5px] font-bold uppercase tracking-wider shadow-lg shadow-[#d4af37]/25 transition-transform active:scale-[0.98] sm:h-auto sm:w-auto sm:gap-2 sm:px-7 sm:py-3.5 sm:text-xs sm:tracking-widest sm:hover:scale-[1.03]"
              >
                Request a quote
                <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
              </Link>
              <div className="grid grid-cols-2 gap-2 sm:flex sm:items-center sm:gap-3.5">
                <Link
                  href="/projects/done"
                  className="inline-flex h-9 items-center justify-center whitespace-nowrap rounded-full border border-white/40 bg-[#061124]/65 px-2.5 text-[10px] font-bold uppercase tracking-wide text-white backdrop-blur-sm transition-colors hover:border-[#d4af37] hover:text-[#e6c86b] sm:h-auto sm:px-6 sm:py-3.5 sm:text-xs sm:tracking-widest"
                >
                  Projects Done
                </Link>
                <Link
                  href="/projects/running"
                  className="inline-flex h-9 items-center justify-center whitespace-nowrap rounded-full border border-[#d4af37]/50 bg-[#061124]/65 px-2.5 text-[10px] font-bold uppercase tracking-wide text-[#e6c86b] backdrop-blur-sm transition-colors hover:bg-[#d4af37] hover:text-[#061124] sm:h-auto sm:px-6 sm:py-3.5 sm:text-xs sm:tracking-widest"
                >
                  Projects Running
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Bottom Slide Dots, Counter & Mobile Prev/Next */}
      <div className="absolute bottom-3 left-1/2 z-20 flex -translate-x-1/2 items-center gap-1.5 whitespace-nowrap rounded-full border border-white/20 bg-[#061124]/75 px-2 py-1 backdrop-blur-md sm:bottom-5 sm:gap-3 sm:px-4 sm:py-2">
        <button
          type="button"
          onClick={prevSlide}
          aria-label="Previous slide"
          className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-slate-200 transition active:bg-white/10 md:hidden"
        >
          <ChevronLeft className="h-3 w-3" />
        </button>
        <span className="shrink-0 whitespace-nowrap text-[9.5px] font-semibold tracking-wider text-[#e6c86b] sm:text-[11px] sm:font-bold">
          0{index + 1}/0{HERO_SLIDES.length}
        </span>
        <div className="flex shrink-0 items-center gap-1 sm:gap-1.5">
          {HERO_SLIDES.map((slide, idx) => (
            <button
              key={slide.src}
              type="button"
              onClick={() => setIndex(idx)}
              aria-label={`Go to slide ${idx + 1}: ${slide.badge ?? slide.alt}`}
              className={cn(
                "h-1 rounded-full transition-all sm:h-2",
                idx === index
                  ? "w-3.5 bg-[#d4af37] sm:w-7"
                  : "w-1 bg-white/40 hover:bg-white/75 sm:w-2"
              )}
            />
          ))}
        </div>
        <button
          type="button"
          onClick={nextSlide}
          aria-label="Next slide"
          className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-slate-200 transition active:bg-white/10 md:hidden"
        >
          <ChevronRight className="h-3 w-3" />
        </button>
      </div>
    </section>
  );
}
