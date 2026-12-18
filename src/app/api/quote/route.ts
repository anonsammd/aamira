import { NextResponse } from "next/server";

const TURNSTILE_VERIFY_URL =
  "https://challenges.cloudflare.com/turnstile/v0/siteverify";
const MAX_BODY_BYTES = 32 * 1024; // 32 KB

interface ValidatedQuotePayload {
  name: string;
  phone: string;
  email: string;
  projectType: string;
  location: string;
  requirement: string;
  message: string;
  formType: string;
  sourceUrl: string;
  turnstileToken: string;
}

function stripControlChars(value: string): string {
  return value.replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g, "");
}

function stripLineBreaks(value: string): string {
  return stripControlChars(value).replace(/[\r\n]+/g, " ").trim();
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
  return stripControlChars(val).trim();
}

function hasLineBreak(value: string): boolean {
  return /[\r\n]/.test(value);
}

function sanitizeSourceUrl(raw: string): string {
  if (!raw) return "";
  const cleaned = stripLineBreaks(raw).slice(0, 500);
  if (cleaned.startsWith("/")) {
    return cleaned;
  }
  try {
    const parsed = new URL(cleaned);
    if (parsed.protocol === "http:" || parsed.protocol === "https:") {
      return parsed.toString();
    }
  } catch {
    return "";
  }
  return "";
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
  const formTypeRaw = readStringField(obj, "formType");
  const sourceUrlRaw = readStringField(obj, "sourceUrl");
  const turnstileToken = readStringField(obj, "turnstileToken", true);

  if (
    name === null ||
    phone === null ||
    email === null ||
    projectTypeRaw === null ||
    location === null ||
    requirement === null ||
    message === null ||
    formTypeRaw === null ||
    sourceUrlRaw === null ||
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
  if (
    phone.length > 30 ||
    !/^[+\d\s().-]+$/.test(phone) ||
    phone.replace(/\D/g, "").length < 7
  ) {
    return { ok: false, error: "Please enter a valid phone number." };
  }
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { ok: false, error: "Please enter a valid email address." };
  }

  const projectType = stripLineBreaks(projectTypeRaw) || "Commercial Construction";
  if (projectType.length > 100) {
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

  const formType = stripLineBreaks(formTypeRaw).slice(0, 80) || "Website Quote Form";
  const sourceUrl = sanitizeSourceUrl(sourceUrlRaw);

  if (!turnstileToken || turnstileToken.length > 2048 || hasLineBreak(turnstileToken)) {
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
      location: stripLineBreaks(location),
      requirement: stripLineBreaks(requirement),
      message,
      formType,
      sourceUrl,
      turnstileToken,
    },
  };
}

async function verifyTurnstileToken(
  token: string,
  remoteIp: string | null
): Promise<{ ok: boolean; error?: string; status?: number }> {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) {
    console.error("[quote] TURNSTILE_SECRET_KEY is not configured.");
    return {
      ok: false,
      error: "Security verification service is currently unavailable.",
      status: 503,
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
      status: 502,
    };
  }

  const verifyJson = (await verifyRes.json()) as {
    success?: boolean;
    "error-codes"?: string[];
  };

  if (!verifyJson.success) {
    const codes = verifyJson["error-codes"] ?? [];
    if (codes.includes("timeout-or-duplicate")) {
      return {
        ok: false,
        error: "Security verification expired or was already used. Please retry.",
        status: 400,
      };
    }
    return {
      ok: false,
      error: "Security verification failed. Please complete the check and try again.",
      status: 400,
    };
  }

  return { ok: true };
}

function formatIstTimestamp(isoDate: string): string {
  try {
    return new Intl.DateTimeFormat("en-IN", {
      timeZone: "Asia/Kolkata",
      dateStyle: "medium",
      timeStyle: "medium",
      hour12: true,
    }).format(new Date(isoDate));
  } catch {
    return isoDate;
  }
}

function buildReferenceId(): string {
  const rand = Math.floor(1000 + Math.random() * 9000);
  const ts = Date.now().toString().slice(-4);
  return `AAM-${ts}${rand}`;
}

async function sendLeadEmail(
  data: ValidatedQuotePayload,
  reference: string,
  receivedAt: string
): Promise<void> {
  const host = process.env.SMTP_HOST?.trim();
  const portRaw = process.env.SMTP_PORT?.trim() ?? "465";
  const user = process.env.SMTP_USER?.trim();
  const pass = process.env.SMTP_PASS;
  const to = process.env.LEAD_TO_EMAIL?.trim();

  if (!host || !user || !pass || !to) {
    throw new Error("SMTP configuration is incomplete.");
  }

  const port = Number.parseInt(portRaw, 10);
  if (port !== 465 && port !== 587) {
    throw new Error("SMTP_PORT must be 465 (SSL) or 587 (STARTTLS).");
  }

  const safeSubjectName = stripLineBreaks(data.name).slice(0, 60);
  const safeSubjectType = stripLineBreaks(data.projectType).slice(0, 60);
  const istTime = formatIstTimestamp(receivedAt);
  const subject = `New Website Enquiry – Aamira Infraventure (${safeSubjectType} - ${safeSubjectName}) [${reference}]`;

  const plainTextBody = [
    "New Website Enquiry – Aamira Infraventure",
    "================================================",
    `Company:         Aamira Infraventure`,
    `Reference:       ${reference}`,
    `Form Type:       ${data.formType}`,
    `Submitted At:    ${istTime} IST (${receivedAt})`,
    `Page/Source URL: ${data.sourceUrl || "Not provided"}`,
    "",
    "Visitor Details",
    "------------------------------------------------",
    `Name:            ${data.name}`,
    `Email:           ${data.email}`,
    `Phone:           ${data.phone}`,
    "",
    "Project Enquiry Details",
    "------------------------------------------------",
    `Project Type:    ${data.projectType}`,
    `Location:        ${data.location || "Not specified"}`,
    `Scale / Scope:   ${data.requirement || "Not specified"}`,
    "",
    "Message:",
    data.message || "No additional notes provided.",
  ].join("\n");

  const recipients = to
    .split(",")
    .map((entry) => entry.trim())
    .filter(Boolean);

  if (recipients.length === 0) {
    throw new Error("LEAD_TO_EMAIL has no valid recipient address.");
  }

  const isCloudflareWorker =
    typeof navigator !== "undefined" &&
    navigator.userAgent === "Cloudflare-Workers";

  if (isCloudflareWorker) {
    const { LogLevel, WorkerMailer } = await import("worker-mailer");
    const mailer = await WorkerMailer.connect({
      host,
      port,
      secure: port === 465,
      startTls: port === 587,
      authType: ["plain", "login", "cram-md5"],
      credentials: {
        username: user,
        password: pass,
      },
      socketTimeoutMs: 15000,
      responseTimeoutMs: 20000,
      logLevel: LogLevel.ERROR,
    });

    try {
      await mailer.send({
        from: { name: "Aamira Infraventure Website", email: user },
        to: recipients.length === 1 ? recipients[0] : recipients,
        reply: { name: safeSubjectName, email: data.email },
        subject,
        text: plainTextBody,
      });
    } finally {
      await mailer.close().catch(() => {});
    }
    return;
  }

  const nodemailer = (await import("nodemailer")).default;
  const transporter = nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    requireTLS: port === 587,
    auth: { user, pass },
    connectionTimeout: 15000,
    greetingTimeout: 15000,
    socketTimeout: 20000,
  });

  const info = await transporter.sendMail({
    from: `"Aamira Infraventure Website" <${user}>`,
    to: recipients.join(", "),
    replyTo: data.email,
    subject,
    text: plainTextBody,
  });

  if (!info.accepted || info.accepted.length === 0) {
    throw new Error("SMTP server did not accept any recipients.");
  }
}

export async function POST(request: Request) {
  const contentLengthHeader = request.headers.get("content-length");
  if (contentLengthHeader) {
    const contentLength = Number.parseInt(contentLengthHeader, 10);
    if (Number.isFinite(contentLength) && contentLength > MAX_BODY_BYTES) {
      return NextResponse.json(
        { error: "Request payload is too large." },
        { status: 413 }
      );
    }
  }

  let rawText: string;
  try {
    rawText = await request.text();
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }

  if (new TextEncoder().encode(rawText).byteLength > MAX_BODY_BYTES) {
    return NextResponse.json(
      { error: "Request payload is too large." },
      { status: 413 }
    );
  }

  let rawBody: unknown;
  try {
    rawBody = JSON.parse(rawText);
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

  const cfIp = request.headers.get("cf-connecting-ip");
  const forwardedFor = request.headers.get("x-forwarded-for");
  const remoteIp =
    cfIp?.trim() ||
    forwardedFor?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip")?.trim() ||
    null;

  try {
    const turnstile = await verifyTurnstileToken(
      validation.data.turnstileToken,
      remoteIp
    );
    if (!turnstile.ok) {
      return NextResponse.json(
        { error: turnstile.error || "Security verification failed." },
        { status: turnstile.status ?? 400 }
      );
    }
  } catch {
    console.error("[quote] Turnstile verification request failed.");
    return NextResponse.json(
      { error: "Unable to complete security verification. Please try again." },
      { status: 502 }
    );
  }

  const { data } = validation;
  const receivedAt = new Date().toISOString();
  const reference = buildReferenceId();

  try {
    await sendLeadEmail(data, reference, receivedAt);
  } catch (err) {
    console.error(
      "[quote] SMTP delivery failed:",
      err instanceof Error ? err.message : "Unknown SMTP error"
    );
    return NextResponse.json(
      {
        error:
          "We could not send your enquiry right now. Please contact our engineering desk directly via WhatsApp or phone.",
      },
      { status: 502 }
    );
  }

  return NextResponse.json({
    ok: true,
    receivedAt,
    reference,
  });
}
