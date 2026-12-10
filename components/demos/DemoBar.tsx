import "@fontsource-variable/inter";
import Link from "next/link";
import { Info } from "lucide-react";
import type { DemoId, Locale } from "@/lib/config";
import { getDict } from "@/lib/dictionaries";
import { demoPath, path } from "@/lib/routes";

/** Slim notice on top of every demo: it is an example (no real enquiries), plus the NL/EN switch. */
export function DemoBar({ locale, demo }: { locale: Locale; demo: DemoId }) {
  const t = getDict(locale);
  const other: Locale = locale === "nl" ? "en" : "nl";
  return (
    <div className="bg-[#0f172a] px-4 py-2.5 font-sans text-[13px] leading-snug text-white" style={{ fontFamily: "'Inter Variable', system-ui, sans-serif" }}>
      <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-x-6 gap-y-1">
        <p className="flex items-center gap-2"><Info size={15} aria-hidden className="shrink-0" /> {t.demo.banner}</p>
        <div className="flex items-center gap-5">
          <Link href={path(locale, "landing", "#examples")} className="underline-offset-2 hover:underline">{t.demo.back}</Link>
          <nav aria-label={t.nav.language} className="flex items-center gap-2 text-[12px] font-semibold">
            {(["nl", "en"] as const).map((l) =>
              l === locale ? (
                <span key={l} aria-current="true" className="text-white">{l.toUpperCase()}</span>
              ) : (
                <Link key={l} href={demoPath(l, demo)} hrefLang={l} lang={l} className="text-white/70 hover:text-white">{l.toUpperCase()}</Link>
              ),
            )}
          </nav>
          <span className="sr-only">{other}</span>
        </div>
      </div>
    </div>
  );
}
