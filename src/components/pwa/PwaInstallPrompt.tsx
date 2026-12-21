"use client";

import { useEffect, useState } from "react";
import { Download, X } from "lucide-react";

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

const DISMISS_KEY = "aamira_pwa_prompt_dismissed";

export function PwaInstallPrompt() {
  const [deferredPrompt, setDeferredPrompt] =
    useState<BeforeInstallPromptEvent | null>(null);
  const [scrolledPast, setScrolledPast] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    try {
      if (localStorage.getItem(DISMISS_KEY) === "1") {
        return;
      }
    } catch {
      // Ignore storage errors
    }

    const onBeforeInstall = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };

    const onAppInstalled = () => {
      setDeferredPrompt(null);
      setDismissed(true);
    };

    const onScroll = () => {
      if (window.scrollY > 420) {
        setScrolledPast(true);
      }
    };

    window.addEventListener("beforeinstallprompt", onBeforeInstall);
    window.addEventListener("appinstalled", onAppInstalled);
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.removeEventListener("beforeinstallprompt", onBeforeInstall);
      window.removeEventListener("appinstalled", onAppInstalled);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  if (!deferredPrompt || !scrolledPast || dismissed) {
    return null;
  }

  async function handleInstall() {
    if (!deferredPrompt) return;
    await deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    if (outcome === "accepted") {
      setDeferredPrompt(null);
    }
    setDismissed(true);
  }

  function handleDismiss() {
    setDismissed(true);
    try {
      localStorage.setItem(DISMISS_KEY, "1");
    } catch {
      // Ignore storage errors
    }
  }

  return (
    <aside
      aria-label="Install Aamira web app"
      className="fixed inset-x-3 bottom-16 z-40 flex items-center gap-2.5 rounded-2xl border border-[#d4af37]/35 bg-[#061124]/95 px-3.5 py-2.5 text-white shadow-2xl backdrop-blur-md md:inset-x-auto md:bottom-5 md:left-16 md:max-w-sm md:gap-3 md:px-4 md:py-3"
    >
      <div className="min-w-0 flex-1 text-xs">
        <div className="font-semibold text-[#e6c86b]">Install Aamira App</div>
        <div className="truncate text-slate-300">Fast access to services &amp; desk</div>
      </div>
      <button
        type="button"
        onClick={handleInstall}
        className="inline-flex items-center gap-1.5 rounded-full btn-gold px-3.5 py-1.5 text-xs font-bold text-[#061124]"
      >
        <Download className="h-3.5 w-3.5" />
        Install
      </button>
      <button
        type="button"
        onClick={handleDismiss}
        aria-label="Dismiss install prompt"
        className="rounded-full p-1 text-slate-400 transition-colors hover:text-white"
      >
        <X className="h-4 w-4" />
      </button>
    </aside>
  );
}
