import type { Locale } from "./config";
import { SITE } from "./config";
import { money } from "./format";
import type { PriceSnapshot } from "./pricing";
import { getDict } from "./dictionaries";
import { notifyTo } from "./mailer";

type Answers = {
  package?: string; businessName: string; contactName: string; email: string; phone: string; trade: string;
  town: string; serviceArea: string; existingSite: string; services: string[]; description: string; primaryAction: string;
  layout: string; colours: string; domainStatus: string; websiteLanguage: string; marketingOptIn: boolean;
};
type BriefLike = { reference: string; interfaceLocale: Locale; answers: Answers; price: PriceSnapshot; fileCount?: number };

/* Brand colours (same as globals.css) */
const C = { brand: "#2a4b3c", lime: "#cde770", ink: "#14201b", muted: "#55625b", canvas: "#f6f6f2", line: "#e3e5dc", tint: "#eef3df" };
const FONT = "Manrope,'Segoe UI',Helvetica,Arial,sans-serif";

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const br = (s: string) => esc(s).replace(/\n/g, "<br>");

const L = {
  nl: {
    clientSubject: "We hebben je websiteaanvraag ontvangen",
    clientTitle: "Bedankt voor je aanvraag!",
    clientIntro: (n: string) => `Hallo ${n}, bedankt voor je aanvraag bij DM Website. We bekijken je gegevens en nemen snel contact met je op.`,
    adminSubject: (r: string, b: string) => `Nieuwe DM Website-aanvraag ${r} — ${b}`,
    adminTitle: "Nieuwe aanvraag ontvangen",
    adminIntro: (n: string, b: string) => `${n} (${b}) heeft zojuist de brief ingevuld.`,
    reference: "Referentie", summary: "Samenvatting", package: "Pakket", business: "Bedrijf", websiteLang: "Taal van de website",
    extras: "Gekozen extra's", none: "Geen", oneOff: "Indicatief eenmalig (vanaf)", monthly: "Hosting per maand (vanaf)",
    scheduler: "Afspraakplanner: abonnement van de aanbieder nader te bevestigen.",
    vat: "Prijzen exclusief btw. Definitieve scope en prijs bevestigen we tijdens de kennismaking.",
    cta: "Plan je kennismaking", questions: "Dit is een automatisch bericht. Je hoeft hier niet op te antwoorden. We nemen zelf contact met je op.", rights: "Alle rechten voorbehouden.",
    contact: "Contact", name: "Naam", email: "E-mail", phone: "Telefoon", trade: "Vakgebied", place: "Plaats / werkgebied",
    site: "Huidige website", services: "Diensten", desc: "Omschrijving", action: "Hoofdactie", layout: "Voorbeeldlayout",
    colours: "Kleuren", domain: "Domein", files: "Geüploade bestanden", marketing: "Marketing-opt-in", yes: "Ja", no: "Nee",
    reply: "Beantwoord de klant", locale: "Taal van de pagina",
  },
  en: {
    clientSubject: "We have received your website brief",
    clientTitle: "Thank you for your brief!",
    clientIntro: (n: string) => `Hello ${n}, thank you for your brief at DM Website. We will review your details and get back to you shortly.`,
    adminSubject: (r: string, b: string) => `New DM Website brief ${r} — ${b}`,
    adminTitle: "New brief received",
    adminIntro: (n: string, b: string) => `${n} (${b}) has just submitted the brief.`,
    reference: "Reference", summary: "Summary", package: "Package", business: "Business", websiteLang: "Website language",
    extras: "Selected extras", none: "None", oneOff: "Indicative one-off (from)", monthly: "Hosting per month (from)",
    scheduler: "Appointment scheduler: provider subscription to be confirmed.",
    vat: "Prices exclude VAT. We confirm the final scope and price during the discovery call.",
    cta: "Book your discovery call", questions: "This is an automated message, so please do not reply. We will contact you ourselves.", rights: "All rights reserved.",
    contact: "Contact", name: "Name", email: "Email", phone: "Phone", trade: "Trade", place: "Town / service area",
    site: "Current website", services: "Services", desc: "Description", action: "Main action", layout: "Example layout",
    colours: "Colours", domain: "Domain", files: "Uploaded files", marketing: "Marketing opt-in", yes: "Yes", no: "No",
    reply: "Reply to the customer", locale: "Page language",
  },
} as const;

const row = (k: string, v: string) =>
  `<tr><td style="padding:10px 0;border-bottom:1px solid ${C.line};font-size:13px;color:${C.muted};width:42%;vertical-align:top">${esc(k)}</td><td style="padding:10px 0;border-bottom:1px solid ${C.line};font-size:14px;font-weight:600;color:${C.ink};text-align:right;vertical-align:top">${v}</td></tr>`;
const section = (title: string, rows: string) =>
  `<p style="margin:28px 0 4px;font-size:12px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:${C.brand};text-align:center">${esc(title)}</p><table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-top:2px solid ${C.lime}">${rows}</table>`;

/** One shared, centred, brand-coloured template for both the customer and the admin email. */
/** Prefilled reply (subject + sample message) in the client's language, opened by the admin email button. */
const REPLY = {
  nl: {
    subject: (ref: string) => `Re: je aanvraag bij DM Website (${ref})`,
    body: (name: string, ref: string) => `Hoi ${name},\n\nBedankt voor je aanvraag (${ref}). We hebben je gegevens ontvangen en bekijken ze graag samen met je.\n\nHeb je deze week tijd voor een kort kennismakingsgesprek? Laat me weten welke dag en welk tijdstip je uitkomt, dan plan ik het in.\n\nMet vriendelijke groet,\nDM Website`,
  },
  en: {
    subject: (ref: string) => `Re: your DM Website request (${ref})`,
    body: (name: string, ref: string) => `Hi ${name},\n\nThank you for your request (${ref}). We have received your details and would be glad to go through them with you.\n\nDo you have time for a short introduction call this week? Let me know which day and time suit you and I will schedule it.\n\nKind regards,\nDM Website`,
  },
} as const;

function replyHref(l: Locale, to: string, name: string, ref: string) {
  const r = REPLY[l];
  return `mailto:${to}?subject=${encodeURIComponent(r.subject(ref))}&body=${encodeURIComponent(r.body(name, ref))}`;
}

function layout(o: { showEmail?: boolean; lang: Locale; title: string; intro: string; reference: string; refLabel: string; body: string; ctaLabel: string; ctaHref: string; footerNote: string }) {
  const t = L[o.lang];
  return `<!doctype html><html lang="${o.lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(o.title)}</title></head>
<body style="margin:0;padding:0;background:${C.canvas};font-family:${FONT};color:${C.ink}">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${C.canvas}"><tr><td align="center" style="padding:32px 12px">
<table role="presentation" width="600" cellpadding="0" cellspacing="0" style="width:100%;max-width:600px">
<tr><td align="center" style="background:#ffffff;border-radius:28px 28px 0 0;padding:32px 24px 8px"><img src="cid:dmlogo" alt="DM-WEBSITES" width="240" style="display:block;margin:0 auto;height:auto;border:0"></td></tr>
<tr><td style="background:#ffffff;padding:8px 36px 36px;text-align:center">
<h1 style="margin:16px 0 12px;font-size:28px;line-height:1.2;letter-spacing:-.02em;color:${C.brand}">${esc(o.title)}</h1>
<p style="margin:0 auto;max-width:460px;font-size:16px;line-height:1.65;color:${C.muted}">${esc(o.intro)}</p>
<p style="margin:24px 0 0"><span style="display:inline-block;background:${C.lime};color:${C.brand};border-radius:999px;padding:8px 18px;font-size:13px;font-weight:700;letter-spacing:.04em">${esc(o.refLabel)}: ${esc(o.reference)}</span></p>
<div style="text-align:left">${o.body}</div>
<p style="margin:32px 0 0"><a href="${esc(o.ctaHref)}" style="display:inline-block;background:${C.brand};color:#ffffff;text-decoration:none;border-radius:999px;padding:15px 30px;font-size:15px;font-weight:700">${esc(o.ctaLabel)} <span style="color:${C.lime}">&rarr;</span></a></p>
</td></tr>
<tr><td align="center" style="background:${C.ink};border-radius:0 0 28px 28px;padding:24px;color:rgba(255,255,255,.7);font-size:13px;line-height:1.7">
<div>${esc(o.footerNote)}${o.showEmail === false ? "" : ` <a href="mailto:${esc(SITE.email)}" style="color:${C.lime};text-decoration:none">${esc(SITE.email)}</a>`}</div>
<div style="margin-top:6px">&copy; ${new Date().getFullYear()} ${esc(SITE.name)}. ${t.rights}</div>
</td></tr></table></td></tr></table></body></html>`;
}

function parts(b: BriefLike) {
  const l = b.interfaceLocale; const t = getDict(l); const x = L[l]; const a = b.answers;
  const pkgName = (t.pricing.tiers as Record<string, { name: string }>)[b.price.package]?.name ?? b.price.package;
  const extras = b.price.lines.map((e) => `${(t.addons.items as Record<string, { title: string }>)[e.id]?.title ?? e.id} × ${e.qty}`);
  const trade = (t.brief.s1.trades as Record<string, string>)[a.trade] ?? a.trade;
  const action = (t.brief.s2.actions as Record<string, string>)[a.primaryAction] ?? a.primaryAction;
  const s4 = t.brief.s4 as unknown as { layouts: Record<string, string>; colourOptions: Record<string, string>; domains: Record<string, string>; languages: Record<string, string> };
  const lab = (m: Record<string, string>, k: string) => m[k] ?? k;
  const layoutL = lab(s4.layouts, a.layout), coloursL = lab(s4.colourOptions, a.colours), domainL = lab(s4.domains, a.domainStatus), siteLangL = lab(s4.languages, a.websiteLanguage);
  const prices = [[x.oneOff, money(b.price.setupTotal, l)], [x.monthly, money(b.price.monthlyTotal, l)]] as const;
  return { l, t, x, a, pkgName, extras, trade, action, prices, layoutL, coloursL, domainL, siteLangL };
}

export function customerEmail(b: BriefLike) {
  const { l, x, a, pkgName, extras, prices, siteLangL } = parts(b);
  const body =
    section(x.summary,
      row(x.package, esc(pkgName)) + row(x.business, esc(a.businessName)) + row(x.websiteLang, esc(siteLangL)) +
      row(x.extras, extras.length ? extras.map(esc).join("<br>") : x.none) + prices.map(([k, v]) => row(k, v)).join("")) +
    `<p style="margin:20px 0 0;font-size:13px;line-height:1.6;color:${C.muted};text-align:center">${b.price.providerCostsTbc.length ? esc(x.scheduler) + "<br>" : ""}${esc(x.vat)}</p>`;
  const html = layout({ lang: l, title: x.clientTitle, intro: x.clientIntro(a.contactName), reference: b.reference, refLabel: x.reference, body, ctaLabel: x.cta, ctaHref: /^https?:\/\//i.test(SITE.bookingUrl) ? SITE.bookingUrl : SITE.url, footerNote: x.questions, showEmail: false });
  const text = [x.clientIntro(a.contactName), `${x.reference}: ${b.reference}`, "", `${x.package}: ${pkgName}`, `${x.business}: ${a.businessName}`, `${x.websiteLang}: ${a.websiteLanguage.toUpperCase()}`,
    `${x.extras}: ${extras.join(", ") || x.none}`, ...prices.map(([k, v]) => `${k}: ${v}`), "", x.vat, "", `${x.cta}: ${/^https?:\/\//i.test(SITE.bookingUrl) ? SITE.bookingUrl : SITE.url}`, x.questions].join("\n");
  return { to: a.email, subject: x.clientSubject, text, html };
}

export function internalEmail(b: BriefLike) {
  const { l, x, a, pkgName, extras, trade, action, prices, layoutL, coloursL, domainL, siteLangL } = parts(b);
  const link = (u: string) => (/^https?:\/\//i.test(u) ? `<a href="${esc(u)}" style="color:${C.brand}">${esc(u)}</a>` : esc(u));
  const body =
    section(x.contact, row(x.name, esc(a.contactName)) + row(x.email, `<a href="mailto:${esc(a.email)}" style="color:${C.brand}">${esc(a.email)}</a>`) +
      row(x.phone, esc(a.phone || "-")) + row(x.business, esc(a.businessName)) + row(x.trade, esc(trade)) +
      row(x.place, esc([a.town, a.serviceArea].filter(Boolean).join(" · ") || "-")) + row(x.site, a.existingSite ? link(a.existingSite) : "-")) +
    section(x.summary, row(x.desc, br(a.description)) + row(x.services, esc(a.services.filter(Boolean).join(", ") || "-")) + row(x.action, esc(action)) +
      row(x.layout, esc(layoutL)) + row(x.colours, esc(coloursL)) + row(x.domain, esc(domainL)) + row(x.websiteLang, esc(siteLangL)) +
      row(x.locale, l.toUpperCase()) + row(x.files, String(b.fileCount ?? 0)) + row(x.marketing, a.marketingOptIn ? x.yes : x.no)) +
    section(x.package, row(x.package, esc(pkgName)) + row(x.extras, extras.length ? extras.map(esc).join("<br>") : x.none) + prices.map(([k, v]) => row(k, v)).join(""));
  const html = layout({ lang: l, title: x.adminTitle, intro: x.adminIntro(a.contactName, a.businessName), reference: b.reference, refLabel: x.reference, body, ctaLabel: x.reply, ctaHref: replyHref(l, a.email, a.contactName, b.reference), footerNote: "DM Website" });
  const text = [x.adminIntro(a.contactName, a.businessName), `${x.reference}: ${b.reference}`, "",
    `${x.name}: ${a.contactName}`, `${x.email}: ${a.email}`, `${x.phone}: ${a.phone || "-"}`, `${x.business}: ${a.businessName} (${trade})`, `${x.place}: ${[a.town, a.serviceArea].filter(Boolean).join(" · ") || "-"}`,
    `${x.site}: ${a.existingSite || "-"}`, "", `${x.desc}: ${a.description}`, `${x.services}: ${a.services.filter(Boolean).join(", ") || "-"}`, `${x.action}: ${action}`,
    `${x.websiteLang}: ${siteLangL}`, `${x.package}: ${pkgName}`, `${x.extras}: ${extras.join(", ") || x.none}`, ...prices.map(([k, v]) => `${k}: ${v}`), `${x.files}: ${b.fileCount ?? 0}`].join("\n");
  return { to: notifyTo(), subject: x.adminSubject(b.reference, a.businessName), text, html, replyTo: a.email };
}
