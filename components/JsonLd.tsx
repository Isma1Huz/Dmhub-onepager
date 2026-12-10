import type { Locale } from "@/lib/config";
import { PRICING, SITE } from "@/lib/config";
import { getDict } from "@/lib/dictionaries";
import { path } from "@/lib/routes";

/** Structured data for the landing page: organisation, website, the three packages and the FAQ (all taken from the visible copy). */
export function JsonLd({ locale }: { locale: Locale }) {
  const t = getDict(locale);
  const pageUrl = `${SITE.baseUrl}${path(locale)}`;
  const tiers = t.pricing.tiers as Record<string, { name: string; tagline: string }>;
  const graph = [
    {
      "@type": "Organization",
      "@id": `${SITE.baseUrl}/#org`,
      name: SITE.name,
      url: SITE.baseUrl,
      logo: `${SITE.baseUrl}/logo/dm-websites.png`,
      email: SITE.email,
      areaServed: "NL",
      parentOrganization: { "@type": "Organization", name: "DM Consultant", url: SITE.dmConsultantUrl },
    },
    { "@type": "WebSite", "@id": `${SITE.baseUrl}/#website`, url: SITE.baseUrl, name: SITE.name, inLanguage: ["nl-NL", "en"], publisher: { "@id": `${SITE.baseUrl}/#org` } },
    { "@type": "WebPage", "@id": `${pageUrl}#page`, url: pageUrl, name: t.meta.title, description: t.meta.description, inLanguage: locale === "nl" ? "nl-NL" : "en", isPartOf: { "@id": `${SITE.baseUrl}/#website` }, about: { "@id": `${SITE.baseUrl}/#org` } },
    ...(["start", "professional", "business"] as const).map((id) => ({
      "@type": "Service",
      name: tiers[id].name,
      description: tiers[id].tagline,
      serviceType: "Website",
      provider: { "@id": `${SITE.baseUrl}/#org` },
      areaServed: "NL",
      offers: { "@type": "Offer", priceCurrency: PRICING.currency, price: (PRICING.tiers[id].setup / 100).toFixed(2), url: pageUrl },
    })),
    { "@type": "FAQPage", mainEntity: t.faq.items.map((i) => ({ "@type": "Question", name: i.q, acceptedAnswer: { "@type": "Answer", text: i.a } })) },
  ];
  const json = JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
