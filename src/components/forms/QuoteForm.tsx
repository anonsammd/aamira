"use client";

import { useEffect, useId, useRef, useState } from "react";
import {
  CheckCircle2,
  Loader2,
  MessageCircle,
  Phone,
  Send,
} from "lucide-react";
import { COMPANY } from "@/data/company";

const PROJECT_TYPES = [
  "Residential Construction",
  "Commercial Construction",
  "Industrial Construction",
  "Infrastructure Development",
  "Renovation & Remodeling",
  "Turnkey Project",
  "Hospital / Healthcare Facility",
  "Hotel / Hospitality Project",
  "School / University Campus",
  "Other",
];

const TURNSTILE_SCRIPT_SRC =
  "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";

interface TurnstileApi {
  render: (
    container: HTMLElement,
    options: {
      sitekey: string;
      theme?: "light" | "dark" | "auto";
      callback: (token: string) => void;
      "expired-callback"?: () => void;
      "error-callback"?: () => void;
    }
  ) => string;
  reset: (widgetId?: string) => void;
  remove: (widgetId?: string) => void;
}

declare global {
  interface Window {
    turnstile?: TurnstileApi;
  }
}

export function QuoteForm({
  dark = false,
  compact = false,
  formType = "Website Quote Form",
  onSuccess,
}: {
  dark?: boolean;
  compact?: boolean;
  formType?: string;
  onSuccess?: () => void;
}) {
  const uid = useId();
  const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ?? "";
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [reference, setReference] = useState("");
  const [turnstileToken, setTurnstileToken] = useState("");
  const [turnstileError, setTurnstileError] = useState(false);
  const [shouldLoadTurnstile, setShouldLoadTurnstile] = useState(false);

  const formRef = useRef<HTMLFormElement>(null);
  const turnstileContainerRef = useRef<HTMLDivElement>(null);
  const widgetIdRef = useRef<string | null>(null);

  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    projectType: "Commercial Construction",
    location: "",
    requirement: "",
    message: "",
    website: "", // Honeypot field
  });

  // Load Turnstile only on pages with the form and only when near the viewport
  useEffect(() => {
    if (status === "success" || !siteKey || shouldLoadTurnstile) {
      return;
    }

    const target = formRef.current;
    if (!target) return;

    if (typeof IntersectionObserver === "undefined") {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldLoadTurnstile(true);
          observer.disconnect();
        }
      },
      { rootMargin: "300px 0px" }
    );

    observer.observe(target);
    return () => observer.disconnect();
  }, [shouldLoadTurnstile, siteKey, status]);

  // Dynamically inject Turnstile script & mount widget once near view
  useEffect(() => {
    if (!shouldLoadTurnstile || !siteKey || status === "success") {
      return;
    }

    let cancelled = false;

    const renderWidget = () => {
      if (
        cancelled ||
        !turnstileContainerRef.current ||
        !window.turnstile ||
        widgetIdRef.current !== null
      ) {
        return;
      }

      widgetIdRef.current = window.turnstile.render(
        turnstileContainerRef.current,
        {
          sitekey: siteKey,
          theme: dark ? "dark" : "light",
          callback: (token: string) => {
            setTurnstileError(false);
            setTurnstileToken(token);
          },
          "expired-callback": () => {
            setTurnstileToken("");
          },
          "error-callback": () => {
            setTurnstileToken("");
            setTurnstileError(true);
          },
        }
      );
    };

    const handleScriptError = () => {
      if (!cancelled) {
        setTurnstileError(true);
      }
    };

    if (window.turnstile) {
      renderWidget();
    } else {
      let script = document.querySelector<HTMLScriptElement>(
        `script[src="${TURNSTILE_SCRIPT_SRC}"]`
      );
      if (!script) {
        script = document.createElement("script");
        script.src = TURNSTILE_SCRIPT_SRC;
        script.async = true;
        script.defer = true;
        document.head.appendChild(script);
      }
      script.addEventListener("load", renderWidget);
      script.addEventListener("error", handleScriptError);
      return () => {
        cancelled = true;
        script?.removeEventListener("load", renderWidget);
        script?.removeEventListener("error", handleScriptError);
        if (widgetIdRef.current !== null && window.turnstile) {
          window.turnstile.remove(widgetIdRef.current);
          widgetIdRef.current = null;
        }
      };
    }

    return () => {
      cancelled = true;
      if (widgetIdRef.current !== null && window.turnstile) {
        window.turnstile.remove(widgetIdRef.current);
        widgetIdRef.current = null;
      }
    };
  }, [shouldLoadTurnstile, siteKey, dark, status]);

  function resetTurnstile() {
    setTurnstileToken("");
    if (widgetIdRef.current !== null && window.turnstile) {
      window.turnstile.reset(widgetIdRef.current);
    }
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (status === "submitting") {
      return;
    }

    setShouldLoadTurnstile(true);
    setErrorMsg("");

    const trimmedName = form.name.trim();
    const trimmedPhone = form.phone.trim();
    const trimmedEmail = form.email.trim();

    if (!trimmedName || !trimmedPhone || !trimmedEmail) {
      setStatus("error");
      setErrorMsg("Name, phone number, and email address are required.");
      return;
    }

    if (
      trimmedPhone.length > 30 ||
      !/^[+\d\s().-]+$/.test(trimmedPhone) ||
      trimmedPhone.replace(/\D/g, "").length < 7
    ) {
      setStatus("error");
      setErrorMsg("Please enter a valid phone number.");
      return;
    }

    if (
      trimmedEmail.length > 254 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)
    ) {
      setStatus("error");
      setErrorMsg("Please enter a valid email address.");
      return;
    }

    if (!siteKey) {
      setStatus("error");
      setErrorMsg(
        "Security verification is not configured yet. Please contact us directly on WhatsApp or phone."
      );
      return;
    }

    if (turnstileError) {
      setStatus("error");
      setErrorMsg(
        "Security verification could not load. Please refresh the page or contact us via WhatsApp or phone."
      );
      return;
    }

    if (!turnstileToken) {
      setStatus("error");
      setErrorMsg("Please complete the security check before submitting.");
      return;
    }

    setStatus("submitting");

    try {
      const sourceUrl =
        typeof window !== "undefined" ? window.location.href : "";
      const res = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          formType,
          sourceUrl,
          turnstileToken,
        }),
      });
      const json = (await res.json().catch(() => ({}))) as {
        error?: string;
        reference?: string;
      };
      if (!res.ok) {
        throw new Error(json.error || "Unable to submit quote request.");
      }
      setReference(json.reference ?? "");
      setStatus("success");
      onSuccess?.();
    } catch (err) {
      setStatus("error");
      setErrorMsg(
        err instanceof Error
          ? err.message
          : "Network error while submitting. Please try again."
      );
    } finally {
      resetTurnstile();
    }
  }

  const inputCls = dark
    ? "w-full rounded-lg border border-white/15 bg-white/5 px-3.5 py-2.5 text-base text-white placeholder:text-slate-400 focus:border-[#d4af37] focus:outline-none sm:rounded-xl sm:px-4 sm:py-3 sm:text-sm"
    : "w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-base text-slate-900 placeholder:text-slate-400 focus:border-[#0b2249] focus:outline-none sm:rounded-xl sm:px-4 sm:py-3 sm:text-sm";

  const labelCls = dark
    ? "mb-1 block text-[11px] font-semibold uppercase tracking-wider text-slate-300 sm:mb-1.5 sm:text-xs"
    : "mb-1 block text-[11px] font-semibold uppercase tracking-wider text-slate-700 sm:mb-1.5 sm:text-xs";

  if (status === "success") {
    return (
      <div
        className={
          dark
            ? "rounded-2xl border border-[#d4af37]/40 bg-[#0b2249]/80 p-8 text-center text-white"
            : "rounded-2xl border border-emerald-200 bg-emerald-50 p-8 text-center text-slate-900"
        }
      >
        <CheckCircle2 className="mx-auto h-12 w-12 text-[#d4af37]" />
        <h3 className="mt-4 font-display text-2xl font-semibold">
          Project Inquiry Received
        </h3>
        {reference && (
          <p className="mt-1 text-xs font-semibold text-[#9a6e04]">
            Reference: {reference}
          </p>
        )}
        <p className="mt-2 text-sm opacity-85">
          Thank you, {form.name}. Our Pan-India engineering desk will review your{" "}
          <strong>{form.projectType}</strong> requirements and connect within 1
          business day.
        </p>
        <button
          type="button"
          onClick={() => {
            setStatus("idle");
            setReference("");
            setTurnstileToken("");
            setForm({
              name: "",
              phone: "",
              email: "",
              projectType: "Commercial Construction",
              location: "",
              requirement: "",
              message: "",
              website: "",
            });
          }}
          className="mt-6 rounded-full border border-[#d4af37] px-5 py-2 text-xs font-bold uppercase tracking-wider text-[#d4af37]"
        >
          Submit Another Inquiry
        </button>
      </div>
    );
  }

  return (
    <form
      ref={formRef}
      onSubmit={onSubmit}
      onFocusCapture={() => {
        if (!shouldLoadTurnstile) setShouldLoadTurnstile(true);
      }}
      className="relative space-y-4"
    >
      {/* Hidden Honeypot Field */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-[9999px] h-0 w-0 overflow-hidden opacity-0"
      >
        <label htmlFor={`${uid}-website`}>Website</label>
        <input
          id={`${uid}-website`}
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={form.website}
          onChange={(e) => setForm({ ...form, website: e.target.value })}
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor={`${uid}-name`} className={labelCls}>
            Your Name *
          </label>
          <input
            id={`${uid}-name`}
            required
            maxLength={120}
            type="text"
            placeholder="Full Name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className={inputCls}
          />
        </div>
        <div>
          <label htmlFor={`${uid}-phone`} className={labelCls}>
            Phone Number *
          </label>
          <input
            id={`${uid}-phone`}
            required
            maxLength={30}
            type="tel"
            placeholder="+91 98XXX XXXXX"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            className={inputCls}
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor={`${uid}-email`} className={labelCls}>
            Email Address *
          </label>
          <input
            id={`${uid}-email`}
            required
            maxLength={254}
            type="email"
            placeholder="name@company.com"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className={inputCls}
          />
        </div>
        <div>
          <label htmlFor={`${uid}-type`} className={labelCls}>
            Project Type
          </label>
          <select
            id={`${uid}-type`}
            value={form.projectType}
            onChange={(e) => setForm({ ...form, projectType: e.target.value })}
            className={inputCls}
          >
            {PROJECT_TYPES.map((t) => (
              <option key={t} value={t} className="bg-[#0b2249] text-white">
                {t}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor={`${uid}-location`} className={labelCls}>
            Project Location
          </label>
          <input
            id={`${uid}-location`}
            maxLength={200}
            type="text"
            placeholder="e.g., New Delhi / Lucknow / Patna / Mumbai / Bengaluru"
            value={form.location}
            onChange={(e) => setForm({ ...form, location: e.target.value })}
            className={inputCls}
          />
        </div>
        <div>
          <label htmlFor={`${uid}-requirement`} className={labelCls}>
            Scale / Requirement
          </label>
          <input
            id={`${uid}-requirement`}
            maxLength={200}
            type="text"
            placeholder="e.g., 45,000 sq.ft. Turnkey / PMC"
            value={form.requirement}
            onChange={(e) => setForm({ ...form, requirement: e.target.value })}
            className={inputCls}
          />
        </div>
      </div>

      <div>
        <label htmlFor={`${uid}-message`} className={labelCls}>
          Project Scope &amp; Timeline
        </label>
        <textarea
          id={`${uid}-message`}
          rows={compact ? 2 : 4}
          maxLength={4000}
          placeholder="Tell us about your plot status, drawings readiness, or project goals..."
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          className={inputCls}
        />
      </div>

      {siteKey && (
        <div className="min-h-[65px]">
          <div ref={turnstileContainerRef} />
        </div>
      )}

      {status === "error" && (
        <div className="space-y-3 rounded-2xl border border-red-300 bg-red-50 p-4 text-red-900">
          <p className="text-xs font-semibold">{errorMsg}</p>
          <div className="flex flex-wrap gap-2.5">
            <a
              href={COMPANY.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#0b2249] px-4 py-2 text-xs font-bold text-white hover:bg-[#163870]"
            >
              <MessageCircle className="h-3.5 w-3.5 text-[#d4af37]" />
              WhatsApp Desk
            </a>
            <a
              href={COMPANY.phoneHref}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#0b2249]/30 bg-white px-4 py-2 text-xs font-bold text-[#0b2249] hover:border-[#d4af37]"
            >
              <Phone className="h-3.5 w-3.5 text-[#9a6e04]" />
              Call {COMPANY.phoneDisplay}
            </a>
          </div>
        </div>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-full btn-gold px-5 text-xs font-bold uppercase tracking-wider shadow-lg shadow-[#d4af37]/25 transition-transform active:scale-[0.98] disabled:opacity-60 sm:h-auto sm:px-6 sm:py-4 sm:text-sm sm:hover:scale-[1.01]"
      >
        {status === "submitting" ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Submitting Request...
          </>
        ) : (
          <>
            <Send className="h-4 w-4" />
            Submit Project Request
          </>
        )}
      </button>
    </form>
  );
}
