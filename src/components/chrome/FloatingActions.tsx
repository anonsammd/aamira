"use client";

import { useEffect, useState } from "react";
import { ArrowUp, MessageCircle } from "lucide-react";
import { COMPANY } from "@/data/company";

export function FloatingActions() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 480);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="fixed bottom-16 right-3 z-40 flex flex-col items-end gap-2.5 md:bottom-5 md:right-5 md:gap-3">
      {showTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Scroll back to top"
          className="flex h-9 w-9 items-center justify-center rounded-full border border-[#d4af37]/40 bg-[#061124]/90 text-[#d4af37] shadow-lg backdrop-blur-md transition-transform hover:scale-105 md:h-11 md:w-11"
        >
          <ArrowUp className="h-4 w-4" />
        </button>
      )}

      <a
        href={COMPANY.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Aamira Infraventure on WhatsApp"
        className="hidden items-center gap-2 rounded-full btn-gold px-4 py-3 text-xs font-bold tracking-wide shadow-xl shadow-black/30 transition-transform hover:scale-105 md:flex"
      >
        <MessageCircle className="h-4 w-4 fill-current" />
        <span>WhatsApp Consultation</span>
      </a>
    </div>
  );
}
