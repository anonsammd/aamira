"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { CheckCircle2, ShieldCheck, X } from "lucide-react";
import { QuoteForm } from "@/components/forms/QuoteForm";

const MODAL_SEEN_KEY = "aamira_quote_modal_seen";
const DELAY_MS = 30000;
const SCROLL_TRIGGER_RATIO = 0.55;
const SKIP_PATHS = new Set([
  "/contact-us",
  "/offline",
  "/privacy-policy",
  "/terms-of-service",
]);

export function DelayedQuoteModal() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (SKIP_PATHS.has(pathname)) return;

    try {
      if (localStorage.getItem(MODAL_SEEN_KEY) === "1") {
        return;
      }
    } catch {
      return;
    }

    let triggered = false;
    const triggerModal = () => {
      if (triggered) return;
      // Do not interrupt if the visitor already scrolled directly to the quote form
      const quoteSection = document.getElementById("quote-section");
      if (quoteSection) {
        const rect = quoteSection.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
          return;
        }
      }

      triggered = true;
      try {
        localStorage.setItem(MODAL_SEEN_KEY, "1");
      } catch {
        // Ignore storage errors
      }
      setOpen(true);
    };

    const timer = window.setTimeout(triggerModal, DELAY_MS);
    const onScroll = () => {
      const scrollable =
        document.documentElement.scrollHeight - window.innerHeight;
      if (scrollable > 0 && window.scrollY / scrollable >= SCROLL_TRIGGER_RATIO) {
        triggerModal();
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("scroll", onScroll);
    };
  }, [pathname]);

  useEffect(() => {
    if (!open) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        setOpen(false);
        return;
      }

      if (e.key === "Tab" && dialogRef.current) {
        const focusables = dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input:not([type="hidden"]):not([tabindex="-1"]), select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        const active = document.activeElement as HTMLElement | null;

        if (e.shiftKey) {
          if (!active || active === first || !dialogRef.current.contains(active)) {
            e.preventDefault();
            last.focus();
          }
        } else if (!active || active === last || !dialogRef.current.contains(active)) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  if (!open) {
    return null;
  }

  return (
    <div
      className="fixed inset-0 z-[90] flex items-end justify-center bg-[#061124]/80 p-0 backdrop-blur-sm sm:items-center sm:p-6"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) {
          setOpen(false);
        }
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="delayed-quote-title"
        data-lenis-prevent
        className="relative max-h-[88dvh] w-full max-w-4xl overflow-y-auto rounded-t-2xl border border-[#d4af37]/35 bg-[#f8f7f3] text-[#0f172a] shadow-2xl sm:max-h-[92vh] sm:rounded-3xl"
      >
        <button
          ref={closeBtnRef}
          type="button"
          onClick={() => setOpen(false)}
          aria-label="Close consultation modal"
          className="absolute right-3 top-3 z-20 inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/25 bg-[#061124]/90 text-white shadow-md transition-colors hover:border-[#d4af37] hover:text-[#e6c86b] sm:right-4 sm:top-4 sm:h-10 sm:w-10"
        >
          <X className="h-4 w-4 sm:h-5 sm:w-5" />
        </button>

        <div className="grid lg:grid-cols-12">
          {/* Left Psychological Framing Band */}
          <div className="flex flex-col justify-between bg-[#061124] p-5 text-white sm:p-8 lg:col-span-5">
            <div className="space-y-3 pr-8 sm:space-y-4 sm:pr-0">
              <div className="inline-flex items-center gap-1.5 rounded-full border border-[#d4af37]/40 bg-[#0b2249]/80 px-2.5 py-1 text-[10px] font-medium text-[#e6c86b] sm:gap-2 sm:px-3 sm:text-xs">
                <ShieldCheck className="h-3.5 w-3.5 text-[#d4af37]" />
                Pan-India Engineering &amp; EPC Desk
              </div>

              <h2
                id="delayed-quote-title"
                className="font-display text-xl font-semibold leading-snug text-white sm:text-3xl"
              >
                Before You Lock Your Construction Budget…
              </h2>

              <p className="text-xs leading-relaxed text-slate-300 sm:text-sm">
                Most costly site overruns start before excavation—from
                uncoordinated MEP sleeves, unverified BOQ quantities, or missed
                DTCP, HSVP, and MCD technical checks.
              </p>

              <p className="hidden text-sm leading-relaxed text-[#e6c86b] sm:block">
                Request a structured engineering &amp; cost-feasibility review
                from our Pan-India engineering team within 1 business day.
              </p>
            </div>

            <ul className="mt-4 hidden space-y-2.5 border-t border-white/10 pt-5 text-xs text-slate-200 sm:mt-6 sm:block">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#d4af37]" />
                <span>14+ years hands-on civil &amp; turnkey leadership</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#d4af37]" />
                <span>IS 1893 Seismic Zone-IV structural &amp; BOQ rigor</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#d4af37]" />
                <span>Serving Commercial, Healthcare, Hospitality &amp; Industrial Sites Pan-India</span>
              </li>
            </ul>
          </div>

          {/* Right Form */}
          <div className="p-4 pb-[max(1.25rem,env(safe-area-inset-bottom))] sm:p-8 lg:col-span-7">
            <div className="mb-3 sm:mb-4 sm:pr-8">
              <h3 className="font-display text-lg font-semibold text-[#0b2249] sm:text-xl">
                Get Your Feasibility &amp; Quote Review
              </h3>
              <p className="mt-0.5 text-[11px] text-slate-600 sm:mt-1 sm:text-xs">
                No obligation—share your plot or asset scope for direct technical guidance.
              </p>
            </div>
            <QuoteForm compact formType="Consultation Modal Form" />
          </div>
        </div>
      </div>
    </div>
  );
}
