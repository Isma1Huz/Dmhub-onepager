import type { NextConfig } from "next";

const PRODUCTION = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.dm-website.nl";

const config: NextConfig = {
  reactStrictMode: true,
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
