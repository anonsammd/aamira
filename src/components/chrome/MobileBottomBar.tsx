"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FileText, MessageCircle, Phone } from "lucide-react";
import { COMPANY } from "@/data/company";
import { cn } from "@/lib/utils";

export function MobileBottomBar() {
  const pathname = usePathname();
  const [inViewPath, setInViewPath] = useState<string | null>(null);
  const [inputFocused, setInputFocused] = useState(false);
  const quoteInView = inViewPath === pathname;

  // Hide bottom bar whenever the quote form section is in view so it never covers the form
  useEffect(() => {
    const quoteEl = document.getElementById("quote-section");
    if (!quoteEl || typeof IntersectionObserver === "undefined") {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        setInViewPath(entries.some((entry) => entry.isIntersecting) ? pathname : null);
      },
      { threshold: 0.1 }
    );

    observer.observe(quoteEl);
    return () => {
      observer.disconnect();
    };
  }, [pathname]);

  // Also hide while any form input is focused on mobile
  useEffect(() => {
    const onFocusIn = (e: FocusEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT")
      ) {
        setInputFocused(true);
      }
    };

    const onFocusOut = () => {
      setInputFocused(false);
    };

    document.addEventListener("focusin", onFocusIn);
    document.addEventListener("focusout", onFocusOut);
    return () => {
      document.removeEventListener("focusin", onFocusIn);
      document.removeEventListener("focusout", onFocusOut);
    };
  }, []);

  const hidden = quoteInView || inputFocused;
  const quoteHref =
    pathname === "/" || pathname === "/contact-us"
      ? "#quote-section"
      : "/contact-us#quote-section";

  return (
    <nav
      aria-label="Quick Mobile Actions"
      aria-hidden={hidden}
      className={cn(
        "fixed inset-x-0 bottom-0 z-40 border-t border-[#d4af37]/25 bg-[#061124]/95 px-2 pt-1.5 backdrop-blur-lg transition-all duration-200 md:hidden pb-[max(0.45rem,env(safe-area-inset-bottom))]",
        hidden
          ? "pointer-events-none translate-y-full opacity-0"
          : "translate-y-0 opacity-100"
      )}
    >
      <div className="mx-auto grid max-w-md grid-cols-3 items-center gap-1.5">
        <a
          href={COMPANY.phoneHref}
          tabIndex={hidden ? -1 : 0}
          className="flex flex-col items-center justify-center gap-0.5 rounded-lg py-1.5 text-[10px] font-medium text-slate-100 transition-colors active:bg-white/10"
        >
          <Phone className="h-4 w-4 text-[#d4af37]" />
          <span>Call</span>
        </a>

        <a
          href={COMPANY.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          tabIndex={hidden ? -1 : 0}
          className="flex flex-col items-center justify-center gap-0.5 rounded-lg py-1.5 text-[10px] font-medium text-slate-100 transition-colors active:bg-white/10"
        >
          <MessageCircle className="h-4 w-4 text-[#d4af37]" />
          <span>WhatsApp</span>
        </a>

        <Link
          href={quoteHref}
          tabIndex={hidden ? -1 : 0}
          className="flex items-center justify-center gap-1.5 rounded-full btn-gold px-3 py-2 text-[11px] font-bold text-[#061124] shadow-md shadow-[#d4af37]/20 active:scale-[0.98]"
        >
          <FileText className="h-3.5 w-3.5 shrink-0" />
          <span>Get quote</span>
        </Link>
      </div>
    </nav>
  );
}
