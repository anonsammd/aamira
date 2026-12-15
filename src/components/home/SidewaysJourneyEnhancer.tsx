"use client";

import { useEffect, useRef } from "react";
import { loadGsapScrollTrigger } from "@/lib/gsap-lazy";

export function SidewaysJourneyEnhancer({
  sectionId,
  viewportId,
  trackId,
  progressId,
}: {
  sectionId: string;
  viewportId: string;
  trackId: string;
  progressId: string;
}) {
  const attachedRef = useRef(false);

  useEffect(() => {
    const section = document.getElementById(sectionId);
    const viewport = document.getElementById(viewportId);
    const track = document.getElementById(trackId);
    const progress = document.getElementById(progressId);
    if (!section || !viewport || !track || attachedRef.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (typeof IntersectionObserver === "undefined") return;

    let cancelled = false;
    let revertFn: (() => void) | undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting) || attachedRef.current) {
          return;
        }
        attachedRef.current = true;
        observer.disconnect();

        loadGsapScrollTrigger().then(({ gsap, ScrollTrigger }) => {
          if (cancelled) return;
          const mm = gsap.matchMedia();

          mm.add(
            "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
            () => {
              const getDistance = () =>
                Math.max(0, track.scrollWidth - viewport.clientWidth);

              const tween = gsap.fromTo(
                track,
                { x: 0 },
                {
                  x: () => -getDistance(),
                  ease: "none",
                  scrollTrigger: {
                    trigger: section,
                    start: "top top",
                    end: "bottom bottom",
                    scrub: 0.65,
                    invalidateOnRefresh: true,
                  },
                }
              );

              if (progress) {
                gsap.fromTo(
                  progress,
                  { scaleX: 0 },
                  {
                    scaleX: 1,
                    ease: "none",
                    transformOrigin: "left center",
                    scrollTrigger: {
                      trigger: section,
                      start: "top top",
                      end: "bottom bottom",
                      scrub: 0.65,
                      invalidateOnRefresh: true,
                    },
                  }
                );
              }

              ScrollTrigger.refresh();

              return () => {
                tween.kill();
              };
            }
          );

          revertFn = () => mm.revert();
        });
      },
      { rootMargin: "500px 0px" }
    );

    observer.observe(section);
    return () => {
      cancelled = true;
      observer.disconnect();
      revertFn?.();
    };
  }, [sectionId, viewportId, trackId, progressId]);

  return null;
}
