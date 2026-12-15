"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

export function LenisProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const lenisRef = useRef<import("lenis").default | null>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const isDesktopPointer = window.matchMedia(
      "(pointer: fine) and (hover: hover)"
    ).matches;

    if (prefersReduced || !isDesktopPointer) {
      return;
    }

    let cancelled = false;
    let resizeObserver: ResizeObserver | null = null;
    let unsubScroll: (() => void) | undefined;

    const initLenis = () => {
      if (cancelled) return;
      Promise.all([import("lenis"), import("@/lib/gsap-lazy")]).then(
        ([{ default: Lenis }, { loadGsapScrollTrigger }]) => {
          if (cancelled) return;

          const lenis = new Lenis({
            autoRaf: true,
            lerp: 0.1,
            smoothWheel: true,
            wheelMultiplier: 1,
            allowNestedScroll: true,
            anchors: true,
            stopInertiaOnNavigate: true,
          });
          lenisRef.current = lenis;

          loadGsapScrollTrigger().then(({ ScrollTrigger }) => {
            if (cancelled) return;
            unsubScroll = lenis.on("scroll", () => {
              ScrollTrigger.update();
            });
          });

          if (typeof ResizeObserver !== "undefined") {
            resizeObserver = new ResizeObserver(() => {
              lenis.resize();
            });
            resizeObserver.observe(document.body);
          }
        }
      );
    };

    if ("requestIdleCallback" in window) {
      const id = window.requestIdleCallback(initLenis, { timeout: 1200 });
      return () => {
        cancelled = true;
        window.cancelIdleCallback(id);
        resizeObserver?.disconnect();
        unsubScroll?.();
        lenisRef.current?.destroy();
        lenisRef.current = null;
      };
    }

    const timer = globalThis.setTimeout(initLenis, 600);
    return () => {
      cancelled = true;
      globalThis.clearTimeout(timer);
      resizeObserver?.disconnect();
      unsubScroll?.();
      lenisRef.current?.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Recalculate document dimensions after route changes
  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;
    const id = window.requestAnimationFrame(() => {
      lenis.resize();
    });
    return () => window.cancelAnimationFrame(id);
  }, [pathname]);

  return <>{children}</>;
}
