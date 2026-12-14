import "server-only";
import nodemailer from "nodemailer";
import { LOGO_PNG_BASE64 } from "./email-logo";
import { DEFAULT_NOTIFY_TO } from "./config";

/** Where enquiries go: BRIEF_NOTIFY_TO if set (comma-separated allowed), otherwise Jurre. */
export const notifyTo = () => process.env.BRIEF_NOTIFY_TO?.trim() || DEFAULT_NOTIFY_TO;

/** MAILPIT=1 sends to a local Mailpit (SMTP localhost:1025, no login, UI on http://localhost:8025). Nothing leaves your machine. */
// Never active in production or on Vercel, even if MAILPIT is set by mistake.
const mailpit = () => process.env.NODE_ENV !== "production" && !process.env.VERCEL && (process.env.MAILPIT === "1" || process.env.MAILPIT === "true");

/** RESEND_API_KEY set -> send through the Resend HTTP API (no SMTP needed). */
const resend = () => !!process.env.RESEND_API_KEY?.trim();

export const mailConfigured = () => mailpit() || resend() || !!(process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS);

export type Mail = { to: string; subject: string; text: string; html: string; replyTo?: string };
export type MailKind = "admin" | "client";

/** One brand-new SMTP connection per message, so the two emails can never interfere with each other. */
function makeTransport() {
  if (mailpit()) {
    return nodemailer.createTransport({ host: process.env.MAILPIT_HOST || "127.0.0.1", port: Number(process.env.MAILPIT_PORT ?? 1025), secure: false, ignoreTLS: true });
  }
  const port = Number(process.env.SMTP_PORT ?? 465);
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port,
    secure: process.env.SMTP_SECURE ? process.env.SMTP_SECURE === "true" : port === 465,
    auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 20_000,
  });
}

function fromFor(kind: MailKind) {
  const user = process.env.SMTP_USER || "noreply@dm-website.nl";
  // MAIL_FROM: sender of the admin notification. MAIL_FROM_CLIENT: sender of the client confirmation (no-reply).
  if (kind === "client") return process.env.MAIL_FROM_CLIENT?.trim() || `DM Website (niet beantwoorden) <${user}>`;
  return process.env.MAIL_FROM?.trim() || `DM Website <${user}>`;
}

/** Resend API. MAIL_FROM must be an address on a domain verified in Resend (e.g. "DM Website <noreply@yourdomain.nl>"). */
async function sendViaResend(kind: MailKind, m: Mail) {
  const from = kind === "client" ? process.env.MAIL_FROM_CLIENT?.trim() || process.env.MAIL_FROM?.trim() : process.env.MAIL_FROM?.trim();
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY!.trim()}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: from || "DM Website <onboarding@resend.dev>",
      to: m.to.split(",").map((x) => x.trim()).filter(Boolean),
      reply_to: kind === "admin" ? m.replyTo : undefined,
      subject: m.subject,
      text: m.text,
      html: m.html,
      attachments: [{ filename: "dm-websites.png", content: LOGO_PNG_BASE64, content_id: "dmlogo" }],
    }),
    signal: AbortSignal.timeout(15_000),
  });
  if (!res.ok) throw new Error(`Resend ${res.status}: ${(await res.text()).slice(0, 300)}`);
}

async function sendOnce(kind: MailKind, m: Mail) {
  if (!mailpit() && resend()) return sendViaResend(kind, m);
  const t = makeTransport();
  try {
    await t.sendMail({
      from: fromFor(kind),
      to: m.to,
      // The client confirmation has NO reply-to, so the receiving inbox is never exposed to the client.
      replyTo: kind === "admin" ? m.replyTo : undefined,
      subject: m.subject,
      text: m.text,
      html: m.html,
      headers: kind === "client" ? { "Auto-Submitted": "auto-generated", "X-Auto-Response-Suppress": "All" } : undefined,
      attachments: [{ filename: "dm-websites.png", content: Buffer.from(LOGO_PNG_BASE64, "base64"), cid: "dmlogo", contentDisposition: "inline" }],
    });
  } finally {
    t.close();
  }
}

/** Sends one email; retries once on a transient failure. Throws only if both attempts fail. */
export async function sendMail(kind: MailKind, m: Mail) {
  if (!mailConfigured()) throw new Error("Email not configured (RESEND_API_KEY, or SMTP_HOST / SMTP_USER / SMTP_PASS)");
  try {
    await sendOnce(kind, m);
  } catch (e) {
    console.warn(`[mail] ${kind} attempt 1 failed, retrying`, e instanceof Error ? e.message : e);
    await new Promise((r) => setTimeout(r, 1500));
    await sendOnce(kind, m);
  }
}
