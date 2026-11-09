import type { Viewport } from "next";
import { notFound } from "next/navigation";
import "@fontsource-variable/manrope";
import "@fontsource-variable/urbanist";
import "@fontsource-variable/inter";
import "@fontsource/caveat/500.css";
import "../globals.css";
import { LOCALES, isLocale } from "@/lib/config";

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#f6f6f2" };

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export default async function RootLayout({ children, params }: { children: React.ReactNode; params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return (
    <html lang={locale} data-scroll-behavior="smooth" className="reveal-ready">
      <body>
        <noscript>
          <style>{"[data-reveal]{opacity:1!important;transform:none!important}"}</style>
        </noscript>
        {children}
      </body>
    </html>
  );
}
