"use client";

import { useEffect, useRef } from "react";
import { loadGsapScrollTrigger } from "@/lib/gsap-lazy";

export function StackedServicesEnhancer({
  targetId,
}: {
  targetId: string;
}) {
  const attachedRef = useRef(false);

  useEffect(() => {
    const container = document.getElementById(targetId);
    if (!container || attachedRef.current) return;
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
          const panels = gsap.utils.toArray<HTMLElement>(
            ".stacked-panel",
            container
          );
          if (panels.length < 2) return;

          const mm = gsap.matchMedia();
          mm.add(
            "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
            () => {
            panels.forEach((panel, index) => {
              const nextPanel = panels[index + 1];
              if (!nextPanel) return;

              gsap.to(panel, {
                scale: 0.94,
                opacity: 0.72,
                transformOrigin: "top center",
                ease: "none",
                scrollTrigger: {
                  trigger: nextPanel,
                  start: "top 82%",
                  end: "top 24%",
                  scrub: true,
                },
              });
            });
          }
          );

          revertFn = () => mm.revert();
        });
      },
      { rootMargin: "450px 0px" }
    );

    observer.observe(container);
    return () => {
      cancelled = true;
      observer.disconnect();
      revertFn?.();
    };
  }, [targetId]);

  return null;
}
