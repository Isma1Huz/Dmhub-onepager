import type { NextConfig } from "next";

const PRODUCTION = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.dm-website.nl";
const WEEK = "public, max-age=604800, stale-while-revalidate=86400";

const config: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: { formats: ["image/avif", "image/webp"] },
  async headers() {
    const security = [
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
      { key: "X-Frame-Options", value: "SAMEORIGIN" },
      { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), interest-cohort=()" },
      { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
    ];
    return [
      { source: "/:path*", headers: security },
      // Static assets keep their file names, so cache for a week (not "immutable") and revalidate in the background.
      { source: "/(mockups|logo|images|demos|og)/:path*", headers: [{ key: "Cache-Control", value: WEEK }] },
      // The *.vercel.app preview must never compete with the production domain in search results.
      { source: "/:path*", has: [{ type: "host", value: ".+\\.vercel\\.app" }], headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] },
    ];
  },
  async redirects() {
    const base = [
      { source: "/", destination: "/nl/onepage", permanent: false },
      { source: "/onepage", destination: "/nl/onepage", permanent: false },
    ];
    // Once dm-website.nl is live, set REDIRECT_PREVIEW_TO_PRODUCTION=1 on Vercel so the
    // *.vercel.app preview URL permanently redirects to the production domain (no duplicate indexable site).
    if (process.env.REDIRECT_PREVIEW_TO_PRODUCTION === "1") {
      return [
        { source: "/:path*", has: [{ type: "host" as const, value: ".+\\.vercel\\.app" }], destination: `${PRODUCTION}/:path*`, permanent: true },
        ...base,
      ];
    }
    return base;
  },
};

export default config;
