import "server-only";
import nodemailer, { type Transporter } from "nodemailer";
import { LOGO_PNG_BASE64 } from "./email-logo";
import { DEFAULT_NOTIFY_TO } from "./config";

/** Where enquiries go: BRIEF_NOTIFY_TO if set (comma-separated allowed), otherwise Jurre. */
export const notifyTo = () => process.env.BRIEF_NOTIFY_TO?.trim() || DEFAULT_NOTIFY_TO;

export const mailConfigured = () => !!(process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS);

let transport: Transporter | null = null;
function getTransport() {
  if (!transport) {
    const port = Number(process.env.SMTP_PORT ?? 465);
    transport = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port,
      secure: process.env.SMTP_SECURE ? process.env.SMTP_SECURE === "true" : port === 465,
      auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
    });
  }
  return transport;
}

export type Mail = { to: string; subject: string; text: string; html: string; replyTo?: string };

export async function sendMail(m: Mail) {
  if (!mailConfigured()) throw new Error("SMTP not configured (SMTP_HOST / SMTP_USER / SMTP_PASS)");
  const user = process.env.SMTP_USER!;
  await getTransport().sendMail({
    from: process.env.MAIL_FROM?.trim() || `DM Website <${user}>`,
    to: m.to,
    replyTo: m.replyTo,
    subject: m.subject,
    text: m.text,
    html: m.html,
    attachments: [{ filename: "dm-websites.png", content: Buffer.from(LOGO_PNG_BASE64, "base64"), cid: "dmlogo", contentDisposition: "inline" }],
  });
}
