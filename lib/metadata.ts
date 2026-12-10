import type { Metadata } from "next";
import { LOCALES, SITE, type Locale } from "./config";
import { path, type PageKey } from "./routes";

export function buildMetadata(opts: {
  locale: Locale;
  page: PageKey;
  title: string;
  description: string;
  index?: boolean;
  pathFor?: (l: Locale) => string;
}): Metadata {
  const url = (l: Locale) => `${SITE.baseUrl}${opts.pathFor ? opts.pathFor(l) : path(l, opts.page)}`;
  return {
    metadataBase: new URL(SITE.baseUrl),
    title: opts.title,
    description: opts.description,
    alternates: {
      canonical: url(opts.locale),
      languages: { ...Object.fromEntries(LOCALES.map((l) => [l, url(l)])), "x-default": url("nl") },
    },
    robots: opts.index === false ? { index: false, follow: false } : { index: true, follow: true },
    applicationName: SITE.name,
    openGraph: {
      title: opts.title,
      description: opts.description,
      url: url(opts.locale),
      siteName: SITE.name,
      locale: opts.locale === "nl" ? "nl_NL" : "en_IE",
      alternateLocale: opts.locale === "nl" ? ["en_IE"] : ["nl_NL"],
      type: "website",
      images: [{ url: `/og/og-${opts.locale}.png`, width: 1200, height: 630, alt: opts.title }],
    },
    twitter: { card: "summary_large_image", title: opts.title, description: opts.description, images: [`/og/og-${opts.locale}.png`] },
  };
}
