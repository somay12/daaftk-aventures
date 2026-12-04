import { NextResponse } from "next/server";
import { z } from "zod";

const schema = z.object({
  name: z.string().trim().min(2, "Name is required").max(100),
  email: z.string().trim().email("Enter a valid email").max(200),
  phone: z.string().trim().regex(/^(\+91[\s-]?)?[6-9]\d{9}$/, "Enter a valid 10-digit Indian mobile number"),
  message: z.string().trim().min(10, "Message must be at least 10 characters").max(4000),
  consent: z.boolean().refine((v) => v === true, { message: "Consent is required" }),
  companyWebsite: z.string().optional().default(""),
});

const hits = new Map<string, { count: number; ts: number }>();
function rateLimit(ip: string) {
  const now = Date.now();
  const windowMs = 10 * 60 * 1000;
  const max = 5;
  const entry = hits.get(ip);
  if (!entry || now - entry.ts > windowMs) { hits.set(ip, { count: 1, ts: now }); return false; }
  entry.count += 1;
  return entry.count > max;
}

const MAX_BODY_BYTES = 10_000;
const UNAVAILABLE_ERROR = "Abhi submit nahi ho pa raha, kripya WhatsApp ya email karein.";

function hasDeliveryConfig() {
  return Boolean(
    process.env.RESEND_API_KEY ||
    process.env.CONTACT_WEBHOOK_URL ||
    process.env.NEXT_PUBLIC_FORM_ENDPOINT
  );
}

async function deliver(payload: { name: string; email: string; phone: string; message: string; _subject: string; source: string }) {
  const resendKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.CONTACT_TO_EMAIL || "support@daafkventures.com";
  if (resendKey) {
    const from = process.env.CONTACT_FROM_EMAIL || "DAAFK Ventures <onboarding@resend.dev>";
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${resendKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: [toEmail],
        subject: payload._subject,
        reply_to: payload.email,
        text: `Name: ${payload.name}\nEmail: ${payload.email}\nPhone: ${payload.phone}\n\n${payload.message}`,
      }),
      cache: "no-store",
    });
    return res.ok;
  }

  const endpoint = process.env.CONTACT_WEBHOOK_URL || process.env.NEXT_PUBLIC_FORM_ENDPOINT;
  if (!endpoint) return false;
  const headers: Record<string, string> = { "Content-Type": "application/json", Accept: "application/json" };
  if (process.env.CONTACT_WEBHOOK_AUTH) headers.Authorization = process.env.CONTACT_WEBHOOK_AUTH;
  const res = await fetch(endpoint, { method: "POST", headers, body: JSON.stringify(payload), cache: "no-store" });
  return res.ok;
}

export async function POST(req: Request) {
  const contentLength = Number(req.headers.get("content-length") || "0");
  if (Number.isFinite(contentLength) && contentLength > MAX_BODY_BYTES) {
    return NextResponse.json({ ok: false, error: "Request too large." }, { status: 413 });
  }

  let raw = "";
  try { raw = await req.text(); } catch { return NextResponse.json({ ok: false, error: "Invalid request body." }, { status: 400 }); }
  if (raw.length > MAX_BODY_BYTES) {
    return NextResponse.json({ ok: false, error: "Request too large." }, { status: 413 });
  }

  let body: unknown;
  try { body = JSON.parse(raw); } catch { return NextResponse.json({ ok: false, error: "Invalid JSON body." }, { status: 400 }); }
  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ ok: false, error: "Validation failed.", issues: parsed.error.flatten().fieldErrors }, { status: 400 });
  }
  const data = parsed.data;
  if (data.companyWebsite) return NextResponse.json({ ok: true, ignored: true });

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (rateLimit(ip)) return NextResponse.json({ ok: false, error: "Too many requests. Please try again later." }, { status: 429 });

  const subject = "DAAFK Ventures enquiry";
  const payload = { name: data.name, email: data.email, phone: data.phone, message: data.message, _subject: subject, source: "daafk-ventures-site" };

  if (!hasDeliveryConfig()) {
    if (process.env.NODE_ENV === "development") {
      console.log("[contact] Delivery not configured. Submission:", payload);
      return NextResponse.json({ ok: true, dev: true });
    }
    return NextResponse.json({ ok: false, error: UNAVAILABLE_ERROR, unavailable: true }, { status: 503 });
  }

  try {
    const delivered = await deliver(payload);
    if (!delivered) return NextResponse.json({ ok: false, error: "Unable to deliver message right now. Please try again." }, { status: 502 });
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false, error: "Unable to deliver message right now. Please try again." }, { status: 502 });
  }
}

