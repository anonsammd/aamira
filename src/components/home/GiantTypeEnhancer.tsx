"use client";

import { useEffect, useRef } from "react";
import { loadGsapScrollTrigger } from "@/lib/gsap-lazy";

export function GiantTypeEnhancer({
  sectionId,
  topId,
  bottomId,
  swooshId,
}: {
  sectionId: string;
  topId: string;
  bottomId: string;
  swooshId: string;
}) {
  const attachedRef = useRef(false);

  useEffect(() => {
    const section = document.getElementById(sectionId);
    const topLine = document.getElementById(topId);
    const bottomLine = document.getElementById(bottomId);
    const swoosh = document.getElementById(swooshId);
    if (!section || !topLine || !bottomLine || !swoosh || attachedRef.current) {
      return;
    }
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

        loadGsapScrollTrigger().then(({ gsap }) => {
          if (cancelled) return;
          const mm = gsap.matchMedia();

          mm.add("(prefers-reduced-motion: no-preference)", () => {
            gsap.fromTo(
              topLine,
              { xPercent: -14 },
              {
                xPercent: 0,
                ease: "none",
                scrollTrigger: {
                  trigger: section,
                  start: "top 92%",
                  end: "center 48%",
                  scrub: 0.7,
                },
              }
            );

            gsap.fromTo(
              bottomLine,
              { xPercent: 14 },
              {
                xPercent: 0,
                ease: "none",
                scrollTrigger: {
                  trigger: section,
                  start: "top 92%",
                  end: "center 48%",
                  scrub: 0.7,
                },
              }
            );

            gsap.fromTo(
              swoosh,
              { scaleX: 0.65, opacity: 0.45 },
              {
                scaleX: 1,
                opacity: 1,
                transformOrigin: "left center",
                ease: "none",
                scrollTrigger: {
                  trigger: section,
                  start: "top 88%",
                  end: "center 45%",
                  scrub: 0.7,
                },
              }
            );
          });

          revertFn = () => mm.revert();
        });
      },
      { rootMargin: "450px 0px" }
    );

    observer.observe(section);
    return () => {
      cancelled = true;
      observer.disconnect();
      revertFn?.();
    };
  }, [sectionId, topId, bottomId, swooshId]);

  return null;
}
