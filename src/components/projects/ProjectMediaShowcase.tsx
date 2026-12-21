"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Camera,
  ChevronLeft,
  ChevronRight,
  Expand,
  Film,
  Phone,
  X,
} from "lucide-react";
import { COMPANY } from "@/data/company";

interface GalleryItem {
  src: string;
  alt: string;
  caption: string;
}

interface VideoData {
  src: string;
  poster: string;
  title: string;
  description: string;
}

interface ProjectMediaShowcaseProps {
  projectTitle: string;
  video?: VideoData;
  galleryItems?: GalleryItem[];
}

export function ProjectMediaShowcase({
  projectTitle,
  video,
  galleryItems,
}: ProjectMediaShowcaseProps) {
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  useEffect(() => {
    if (lightboxIdx === null || !galleryItems?.length) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIdx(null);
      if (e.key === "ArrowRight")
        setLightboxIdx((p) => (p === null ? 0 : (p + 1) % galleryItems.length));
      if (e.key === "ArrowLeft")
        setLightboxIdx((p) =>
          p === null ? 0 : (p - 1 + galleryItems.length) % galleryItems.length
        );
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxIdx, galleryItems]);

  if (!video && (!galleryItems || galleryItems.length === 0)) return null;

  return (
    <div className="space-y-12">
      {/* Highlighted Construction Video Showcase */}
      {video && (
        <div className="overflow-hidden rounded-3xl border border-[#d4af37]/40 bg-[#061124] text-white shadow-2xl">
          <div className="grid items-center gap-0 lg:grid-cols-12">
            <div className="relative bg-black lg:col-span-7">
              <div className="aspect-video w-full">
                <video
                  src={video.src}
                  poster={video.poster}
                  controls
                  playsInline
                  preload="metadata"
                  className="h-full w-full object-contain"
                >
                  Your browser does not support HTML5 video playback.
                </video>
              </div>
            </div>

            <div className="flex flex-col justify-between space-y-4 p-4 sm:space-y-6 sm:p-8 lg:col-span-5 lg:p-10">
              <div className="space-y-2.5 sm:space-y-3">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#d4af37]/50 bg-[#d4af37]/15 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#e6c86b] sm:gap-2 sm:px-3.5 sm:text-[11px] sm:tracking-widest">
                  <Film className="h-3.5 w-3.5" /> Live Site Construction Video
                </span>
                <h2 className="font-display text-xl font-semibold leading-snug text-white sm:text-3xl">
                  {video.title}
                </h2>
                <p className="text-xs leading-relaxed text-slate-300 sm:text-sm">
                  {video.description}
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4 text-xs text-slate-300 space-y-1">
                <div className="font-semibold text-[#e6c86b]">
                  Planning a Hotel, Banquet, or Commercial Build in India?
                </div>
                <div>
                  Get BOQ estimation, structural concept design &amp; turnkey EPC execution up to {COMPANY.contractCapacity}.
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                <Link
                  href="/contact-us"
                  className="btn-gold inline-flex items-center gap-2 rounded-full px-6 py-3 text-xs font-bold uppercase tracking-wider text-[#061124]"
                >
                  Request Project Quote <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <a
                  href={COMPANY.phoneHref}
                  className="inline-flex items-center gap-2 rounded-full border border-[#d4af37]/40 px-5 py-3 text-xs font-semibold text-[#e6c86b] transition hover:bg-[#d4af37]/15"
                >
                  <Phone className="h-3.5 w-3.5" /> {COMPANY.phoneDisplay}
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Full On-Site Photo Gallery */}
      {galleryItems && galleryItems.length > 0 && (
        <div className="space-y-6">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#9a6e04]">
                <Camera className="h-4 w-4" /> On-Site Construction Gallery ({galleryItems.length} Photos)
              </div>
              <h2 className="mt-1 font-display text-2xl font-semibold text-[#0b2249] sm:text-3xl">
                Site Progress Photography — {projectTitle}
              </h2>
            </div>
            <span className="text-xs text-slate-500">
              Click any photograph to inspect full-screen
            </span>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {galleryItems.map((item, idx) => (
              <button
                key={item.src}
                type="button"
                onClick={() => setLightboxIdx(idx)}
                className="group relative overflow-hidden rounded-2xl border border-[#e2dfd7] bg-white text-left shadow-sm transition hover:border-[#d4af37] hover:shadow-lg"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#061124]">
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    loading="lazy"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#061124]/70 via-transparent to-transparent opacity-80" />
                  <span className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-[#061124]/75 text-white opacity-0 transition group-hover:opacity-100">
                    <Expand className="h-4 w-4" />
                  </span>
                  <span className="absolute bottom-2.5 left-3 right-3 text-xs font-medium text-white line-clamp-1">
                    {item.caption}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Lightbox Modal */}
      {lightboxIdx !== null && galleryItems && galleryItems[lightboxIdx] && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={galleryItems[lightboxIdx].caption}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm"
          onClick={() => setLightboxIdx(null)}
        >
          <button
            type="button"
            onClick={() => setLightboxIdx(null)}
            aria-label="Close gallery"
            className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white hover:bg-white/20 sm:right-5 sm:top-5 sm:h-11 sm:w-11"
          >
            <X className="h-4 w-4 sm:h-5 sm:w-5" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIdx(
                (lightboxIdx - 1 + galleryItems.length) % galleryItems.length
              );
            }}
            aria-label="Previous image"
            className="absolute left-2 top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/70 text-white hover:border-[#d4af37] sm:left-4 sm:h-11 sm:w-11"
          >
            <ChevronLeft className="h-4 w-4 sm:h-5 sm:w-5" />
          </button>

          <div
            className="relative max-h-[85vh] w-full max-w-5xl space-y-3"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-white/15 bg-black">
              <Image
                src={galleryItems[lightboxIdx].src}
                alt={galleryItems[lightboxIdx].alt}
                fill
                sizes="90vw"
                className="object-contain"
              />
            </div>
            <div className="flex items-center justify-between text-xs text-slate-200 px-1">
              <span>{galleryItems[lightboxIdx].caption}</span>
              <span className="font-bold text-[#e6c86b]">
                {String(lightboxIdx + 1).padStart(2, "0")} /{" "}
                {String(galleryItems.length).padStart(2, "0")}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIdx((lightboxIdx + 1) % galleryItems.length);
            }}
            aria-label="Next image"
            className="absolute right-2 top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/70 text-white hover:border-[#d4af37] sm:right-4 sm:h-11 sm:w-11"
          >
            <ChevronRight className="h-4 w-4 sm:h-5 sm:w-5" />
          </button>
        </div>
      )}
    </div>
  );
}
