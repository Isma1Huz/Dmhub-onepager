import type { MetadataRoute } from "next";
import { LOCALES, SITE } from "@/lib/config";
import { path } from "@/lib/routes";

/** Only the indexable landing pages. The brief, thank-you and demo pages are noindex. */
export default function sitemap(): MetadataRoute.Sitemap {
  const url = (l: (typeof LOCALES)[number]) => `${SITE.baseUrl}${path(l)}`;
  return LOCALES.map((l) => ({
    url: url(l),
    changeFrequency: "monthly" as const,
    priority: l === "nl" ? 1 : 0.9,
    alternates: { languages: { ...Object.fromEntries(LOCALES.map((x) => [x, url(x)])), "x-default": url("nl") } },
  }));
}
