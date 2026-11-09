import Link from "next/link";
import type { Locale } from "@/lib/config";
import { path } from "@/lib/routes";

/** Text-free DM Hub mark. `tone="light"` is for dark backgrounds. */
export function Logo({ locale, tone = "dark", className = "" }: { locale: Locale; tagline?: string; tone?: "dark" | "light"; className?: string }) {
  const bg = tone === "light" ? "#cde770" : "#2a4b3c";
  const fg = tone === "light" ? "#2a4b3c" : "#cde770";
  return (
    <Link href={path(locale)} className={`inline-flex shrink-0 items-center gap-2.5 whitespace-nowrap ${className}`}>
      <svg viewBox="0 0 120 120" className="h-11 w-11 md:h-12 md:w-12" aria-hidden>
        <rect width="120" height="120" rx="34" fill={bg} />
        <circle cx="42" cy="42" r="17" fill={fg} />
        <path d="M62 59V42a17 17 0 0 1 17-17h17v17a17 17 0 0 1-17 17z" fill={fg} />
        <path d="M24 78a17 17 0 0 1 17-17h17v17a17 17 0 0 1-17 17H24z" fill={fg} />
        <circle cx="78" cy="78" r="17" fill={fg} />
      </svg>
      <span className={`font-logo text-[22px] font-semibold tracking-[-0.02em] md:text-[26px] ${tone === "light" ? "text-white" : "text-ink"}`}>Dm-websites</span>
    </Link>
  );
}
