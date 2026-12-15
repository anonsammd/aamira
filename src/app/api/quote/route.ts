import { createHash } from "node:crypto";
import { eq } from "drizzle-orm";
import nodemailer from "nodemailer";
import { NextResponse } from "next/server";
import { getDb, leads } from "@/db";

export const runtime = "nodejs";

const TURNSTILE_VERIFY_URL =
  "https://challenges.cloudflare.com/turnstile/v0/siteverify";
const TOKEN_TTL_MS = 10 * 60 * 1000;
const usedTokenHashes = new Map<string, number>();

interface ValidatedQuotePayload {
  name: string;
  phone: string;
  email: string;
  projectType: string;
  location: string;
  requirement: string;
  message: string;
  turnstileToken: string;
}

function hashToken(token: string): string {
  return createHash("sha256").update(token).digest("hex");
}

function pruneUsedTokens(now: number) {
  for (const [hash, expiresAt] of usedTokenHashes.entries()) {
    if (expiresAt <= now) {
      usedTokenHashes.delete(hash);
    }
  }
  if (usedTokenHashes.size > 1000) {
    const oldestKey = usedTokenHashes.keys().next().value;
    if (oldestKey) usedTokenHashes.delete(oldestKey);
  }
}

function readStringField(
  obj: Record<string, unknown>,
  key: string,
  required = false
): string | null {
  const val = obj[key];
  if (val === undefined || val === null) {
    return required ? null : "";
  }
  if (typeof val !== "string") {
    return null;
  }
  return val.trim();
}

function hasLineBreak(value: string): boolean {
  return /[\r\n]/.test(value);
}

function validatePayload(
  raw: unknown
): { ok: true; data: ValidatedQuotePayload } | { ok: false; error: string } {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) {
    return { ok: false, error: "Invalid request payload." };
  }

  const obj = raw as Record<string, unknown>;

  // Hidden honeypot check
  const honeypot = readStringField(obj, "website");
  if (honeypot === null || honeypot.length > 0) {
    return { ok: false, error: "Unable to verify submission." };
  }

  const name = readStringField(obj, "name", true);
  const phone = readStringField(obj, "phone", true);
  const email = readStringField(obj, "email", true);
  const projectTypeRaw = readStringField(obj, "projectType");
  const location = readStringField(obj, "location");
  const requirement = readStringField(obj, "requirement");
  const message = readStringField(obj, "message");
  const turnstileToken = readStringField(obj, "turnstileToken", true);

  if (
    name === null ||
    phone === null ||
    email === null ||
    projectTypeRaw === null ||
    location === null ||
    requirement === null ||
    message === null ||
    turnstileToken === null
  ) {
    return { ok: false, error: "All form fields must be valid text." };
  }

  if (!name || !phone || !email) {
    return {
      ok: false,
      error: "Name, phone number, and email address are required.",
    };
  }

  if (hasLineBreak(name) || hasLineBreak(email) || hasLineBreak(phone)) {
    return {
      ok: false,
      error: "Name, phone, and email cannot contain line breaks.",
    };
  }

  if (name.length > 120) {
    return { ok: false, error: "Name must be 120 characters or fewer." };
  }
  if (phone.length > 30 || !/^[+\d\s().-]+$/.test(phone) || phone.replace(/\D/g, "").length < 7) {
    return { ok: false, error: "Please enter a valid phone number." };
  }
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { ok: false, error: "Please enter a valid email address." };
  }

  const projectType = projectTypeRaw || "Commercial Construction";
  if (hasLineBreak(projectType) || projectType.length > 100) {
    return { ok: false, error: "Please select a valid project type." };
  }
  if (location.length > 200) {
    return { ok: false, error: "Location must be 200 characters or fewer." };
  }
  if (requirement.length > 200) {
    return { ok: false, error: "Requirement must be 200 characters or fewer." };
  }
  if (message.length > 4000) {
    return { ok: false, error: "Message must be 4000 characters or fewer." };
  }
  if (!turnstileToken || turnstileToken.length > 2048) {
    return {
      ok: false,
      error: "Please complete the security verification check.",
    };
  }

  return {
    ok: true,
    data: {
      name,
      phone,
      email,
      projectType,
      location,
      requirement,
      message,
      turnstileToken,
    },
  };
}

async function verifyTurnstileToken(
  token: string,
  remoteIp: string | null
): Promise<{ ok: boolean; error?: string }> {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) {
    console.error("[quote] TURNSTILE_SECRET_KEY is not configured.");
    return {
      ok: false,
      error: "Verification service is currently unavailable.",
    };
  }

  const now = Date.now();
  pruneUsedTokens(now);
  const tokenHash = hashToken(token);
  if (usedTokenHashes.has(tokenHash)) {
    return {
      ok: false,
      error: "Verification token has already been used. Please retry.",
    };
  }

  const formBody = new URLSearchParams({
    secret,
    response: token,
  });
  if (remoteIp) {
    formBody.set("remoteip", remoteIp);
  }

  const verifyRes = await fetch(TURNSTILE_VERIFY_URL, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: formBody,
  });

  if (!verifyRes.ok) {
    return {
      ok: false,
      error: "Could not verify security check. Please try again.",
    };
  }

  const verifyJson = (await verifyRes.json()) as {
    success?: boolean;
    "error-codes"?: string[];
  };

  if (!verifyJson.success) {
    return {
      ok: false,
      error: "Security verification failed or expired. Please try again.",
    };
  }

  usedTokenHashes.set(tokenHash, now + TOKEN_TTL_MS);
  return { ok: true };
}

async function sendLeadEmail(
  data: ValidatedQuotePayload,
  leadId: number | null,
  receivedAt: string
): Promise<void> {
  const host = process.env.SMTP_HOST;
  const portRaw = process.env.SMTP_PORT ?? "465";
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  const to = process.env.LEAD_TO_EMAIL;

  if (!host || !user || !pass || !to) {
    throw new Error("SMTP configuration is incomplete.");
  }

  const port = Number.parseInt(portRaw, 10);
  if (port !== 465 && port !== 587) {
    throw new Error("SMTP_PORT must be 465 (SSL) or 587 (STARTTLS).");
  }

  const transporter = nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    requireTLS: port === 587,
    auth: { user, pass },
  });

  const reference =
    leadId !== null
      ? `AAM-${String(leadId).padStart(5, "0")}`
      : `AAM-${Date.now().toString().slice(-6)}`;

  const plainTextBody = [
    "New Project Quote Inquiry — Aamira Infraventure",
    "================================================",
    `Reference:    ${reference}`,
    `Received At:  ${receivedAt}`,
    `Name:         ${data.name}`,
    `Phone:        ${data.phone}`,
    `Email:        ${data.email}`,
    `Project Type: ${data.projectType}`,
    `Location:     ${data.location || "Not specified"}`,
    `Scale/Scope:  ${data.requirement || "Not specified"}`,
    "",
    "Message:",
    data.message || "No additional notes provided.",
  ].join("\n");

  await transporter.sendMail({
    from: user,
    to,
    replyTo: data.email,
    subject: `Quote Request (${reference}): ${data.projectType} - ${data.name}`,
    text: plainTextBody,
  });
}

export async function POST(request: Request) {
  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }

  const validation = validatePayload(rawBody);
  if (!validation.ok) {
    return NextResponse.json({ error: validation.error }, { status: 400 });
  }

  const forwardedFor = request.headers.get("x-forwarded-for");
  const remoteIp = forwardedFor
    ? forwardedFor.split(",")[0]?.trim() || null
    : request.headers.get("x-real-ip");

  try {
    const turnstile = await verifyTurnstileToken(
      validation.data.turnstileToken,
      remoteIp
    );
    if (!turnstile.ok) {
      return NextResponse.json(
        { error: turnstile.error || "Security verification failed." },
        { status: 400 }
      );
    }
  } catch (err) {
    console.error(
      "[quote] Turnstile verification request failed:",
      err instanceof Error ? err.message : "Unknown error"
    );
    return NextResponse.json(
      { error: "Unable to complete security verification. Please try again." },
      { status: 502 }
    );
  }

  const { data } = validation;
  const receivedAt = new Date().toISOString();
  let leadId: number | null = null;
  let dbSaved = false;
  let emailSent = false;

  // 1. Save lead to Neon Postgres first
  try {
    const db = getDb();
    const inserted = await db
      .insert(leads)
      .values({
        name: data.name,
        phone: data.phone,
        email: data.email,
        projectType: data.projectType,
        location: data.location,
        requirement: data.requirement,
        message: data.message,
        emailSent: false,
        status: "new",
      })
      .returning({ id: leads.id });

    leadId = inserted[0]?.id ?? null;
    dbSaved = leadId !== null;
  } catch (err) {
    console.error(
      "[quote] Failed to persist lead:",
      err instanceof Error ? err.message : "Unknown database error"
    );
  }

  // 2. Send email via company SMTP mailbox
  try {
    await sendLeadEmail(data, leadId, receivedAt);
    emailSent = true;
  } catch (err) {
    console.error(
      "[quote] Failed to send lead email:",
      err instanceof Error ? err.message : "Unknown SMTP error"
    );
  }

  // 3. Mark email_sent = true if both DB insert and SMTP succeeded
  if (emailSent && leadId !== null) {
    try {
      const db = getDb();
      await db
        .update(leads)
        .set({ emailSent: true })
        .where(eq(leads.id, leadId));
    } catch (err) {
      console.error(
        "[quote] Failed to update email_sent flag:",
        err instanceof Error ? err.message : "Unknown database error"
      );
    }
  }

  // 4. Succeed if either persistence or email succeeded; fail only if both failed
  if (!dbSaved && !emailSent) {
    return NextResponse.json(
      {
        error:
          "We could not submit your request right now. Please contact our Gurugram desk directly via WhatsApp or phone.",
      },
      { status: 502 }
    );
  }

  const reference =
    leadId !== null
      ? `AAM-${String(leadId).padStart(5, "0")}`
      : `AAM-${Date.now().toString().slice(-6)}`;

  return NextResponse.json({
    ok: true,
    receivedAt,
    reference,
  });
}
