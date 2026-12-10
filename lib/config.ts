export const LOCALES = ["nl", "en"] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = "nl";

export const isLocale = (v: string): v is Locale => (LOCALES as readonly string[]).includes(v);

/**
 * DRAFT commercial values (minor units, EUR, excl. VAT).
 * Must be approved by the business before public launch (brief §13).
 */
export const PRICING = {
  version: "2026-11-draft-2",
  currency: "EUR",
  /** Entry product (Start onepager): build fee and hosting. Used for hero, sticky bar and brief summary. */
  setup: 24900,
  monthly: 795,
  tiers: {
    start: { setup: 24900, monthly: 795 },
    professional: { setup: 39900, monthly: 795 },
    business: { setup: 69900, monthly: 1295 },
  },
  services: { domainYear: 1495, smallEdit: 1995, prepaidHour: 5900, monthlyEdits: 2495 },
  addons: {
    extraPage: { setup: 12500, max: 3 },
    mailbox: { setup: 2500, monthly: 700, max: 5 },
    scheduler: { setup: 14900 },
    secondLanguage: { setup: 19500 },
    gallery: { setup: 7500 },
    extraWork: { perBlock: 3500 },
  },
} as const;

export const TIER_IDS = ["start", "professional", "business"] as const;
export type TierId = (typeof TIER_IDS)[number];
export const tierFirstYear = (id: TierId) => PRICING.tiers[id].setup + PRICING.tiers[id].monthly * 12;

export const firstYearTotal = () => PRICING.setup + PRICING.monthly * 12;

export const SITE = {
  name: "DM Website",
  email: "jurre@dmconsultant.nl",
  url: "https://www.dm-website.nl",
  // Replace with the approved agency privacy / terms pages.
  privacyUrl: "https://www.dm-website.nl/privacy",
  termsUrl: "https://www.dm-website.nl/terms",
  dmHubUrl: "https://www.dmhub.dev",
  dmConsultantUrl: "https://www.dmconsultant.nl",
  baseUrl: process.env.NEXT_PUBLIC_SITE_URL ?? (process.env.NODE_ENV === "production" ? "https://www.dm-website.nl" : "http://localhost:3000"),
  bookingUrl:
    process.env.NEXT_PUBLIC_BOOKING_URL ||
    "mailto:jurre@dmconsultant.nl?subject=Kennismaking%20DM%20Website",
};

/** Default inbox for enquiries when BRIEF_NOTIFY_TO is not set (go-live address). */
export const DEFAULT_NOTIFY_TO = "jurre@dmconsultant.nl";

export const TRADES = ["painter", "gardener", "cleaner", "electrician", "handyman", "consultant", "other"] as const;
export type Trade = (typeof TRADES)[number];
export const DEMOS = ["demo-1", "demo-2", "demo-3"] as const;
export type DemoId = (typeof DEMOS)[number];

export const UPLOAD = {
  maxFiles: 10,
  maxBytes: 10 * 1024 * 1024,
  types: ["image/jpeg", "image/png", "image/webp", "application/pdf"],
} as const;
