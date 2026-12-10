import Link from "next/link";
import type { Locale } from "@/lib/config";
import { path } from "@/lib/routes";

/** DM-WEBSITES logo: DM mark in the brand colours + wordmark (outlined, so no font needed). */
export function Logo({ locale, tone = "dark", className = "" }: { locale: Locale; tagline?: string; tone?: "dark" | "light"; className?: string }) {
  return (
    <Link href={path(locale)} aria-label="DM-WEBSITES" className={`inline-flex shrink-0 items-center ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={tone === "light" ? "/logo/dm-websites-light.svg" : "/logo/dm-websites.svg"} alt="DM-WEBSITES" width={1360} height={211} className="h-9 w-auto md:h-11" />
    </Link>
  );
}
