"use client";

import { useEffect, useSyncExternalStore } from "react";
import { AamiraMonogramSvg } from "@/components/brand/AamiraMonogramSvg";

const STORAGE_KEY = "aamira_intro_seen";
const MAX_DURATION_MS = 950;

let dismissed = false;
const listeners = new Set<() => void>();

function notifyListeners() {
  for (const listener of listeners) {
    listener();
  }
}

function dismissIntro() {
  if (dismissed) return;
  dismissed = true;
  try {
    sessionStorage.setItem(STORAGE_KEY, "1");
  } catch {
    // Ignore storage errors in restricted browsing contexts
  }
  notifyListeners();
}

function subscribe(callback: () => void) {
  listeners.add(callback);
  return () => {
    listeners.delete(callback);
  };
}

function getSnapshot(): boolean {
  if (dismissed) return false;
  if (typeof window === "undefined") return false;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return false;
  }
  try {
    if (sessionStorage.getItem(STORAGE_KEY) === "1") {
      return false;
    }
  } catch {
    return false;
  }
  return true;
}

function getServerSnapshot(): boolean {
  return false;
}

export function LogoIntro() {
  const visible = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot
  );

  useEffect(() => {
    if (!visible) return;

    const timer = window.setTimeout(() => {
      dismissIntro();
    }, MAX_DURATION_MS);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" || e.key === "Enter" || e.key === " ") {
        dismissIntro();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [visible]);

  if (!visible) {
    return null;
  }

  return (
    <div
      role="button"
      tabIndex={0}
      aria-label="Skip intro animation"
      onClick={dismissIntro}
      className="intro-curtain fixed inset-0 z-[100] flex cursor-pointer flex-col items-center justify-center bg-[#061124] px-6 text-white"
    >
      <div className="relative flex flex-col items-center gap-4">
        <AamiraMonogramSvg animate className="h-36 w-36 sm:h-44 sm:w-44" />
        <p className="intro-wordmark font-display text-lg tracking-[0.22em] text-[#e6c86b] uppercase sm:text-xl">
          Aamira Infraventure
        </p>
        <span className="text-xs text-slate-400">Tap anywhere to skip</span>
      </div>
    </div>
  );
}
