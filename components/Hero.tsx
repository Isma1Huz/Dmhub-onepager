import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import type { Locale } from "@/lib/config";
import { PRICING } from "@/lib/config";
import type { Dict } from "@/lib/dictionaries";
import { money } from "@/lib/format";
import { path } from "@/lib/routes";
import { CtaLink } from "./CtaLink";
import { Accent, DeviceScene } from "./ui";

export function Hero({ locale, t }: { locale: Locale; t: Dict }) {
  const h = t.hero;
  return (
    <section className="px-3 pb-6 pt-3 md:px-6 md:pb-10 md:pt-5">
      <div className="mx-auto grid max-w-[1280px] gap-3 md:gap-5 lg:grid-cols-[1.05fr_1fr]">
        <div className="on-dark relative overflow-hidden rounded-[32px] bg-brand p-6 text-white md:rounded-[40px] md:p-12">
          <svg aria-hidden viewBox="0 0 400 200" className="pointer-events-none absolute -bottom-6 right-0 w-[70%] text-lime/15" fill="none" stroke="currentColor" strokeWidth="1.5">
            {[0, 14, 28, 42, 56].map((o) => (
              <path key={o} d={`M${20 + o} 200 C ${120 + o} ${130 - o}, ${260 + o} ${150 - o}, 400 ${60 - o}`} />
            ))}
          </svg>
          <span className="relative inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 text-[13px] font-semibold text-white/90">
            <span aria-hidden className="h-2 w-2 rounded-full bg-lime" />
            {h.badge}
          </span>
          <h1 className="relative mt-8 text-[40px] font-semibold leading-[1.08] tracking-[-0.035em] md:mt-12 md:text-[60px]">
            <span className="block">
              {h.title1} {h.title1b}
            </span>
            <span className="mt-1 block">
              <Accent>{h.title2}</Accent>
            </span>
          </h1>
          <p className="relative mt-6 max-w-[34rem] text-[16px] leading-[1.65] text-white/80 md:text-[18px]">{h.desc}</p>

          <div className="relative mt-6 inline-flex flex-wrap items-baseline gap-x-3 gap-y-1 rounded-2xl bg-white/10 px-5 py-3">
            <span className="text-[26px] font-bold tracking-tight text-lime">{money(PRICING.setup, locale)}</span>
            <span className="text-[15px] text-white/85 md:text-[16px]">
              {h.oneOff} · {h.hostingFrom} {money(PRICING.monthly, locale)}
              {h.perMonth}
            </span>
          </div>
          <p className="relative mt-2 text-[12px] text-white/60">{h.tax}</p>

          <div className="relative mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <CtaLink locale={locale} where="hero" href={path(locale, "start")} className="btn-lime">
              {h.cta} <ArrowRight aria-hidden />
            </CtaLink>
            <Link href="#examples" className="btn-outline-light">
              {h.secondary}
            </Link>
          </div>
          <ul className="relative mt-8 flex flex-col gap-2 text-[14px] text-white/85 sm:flex-row sm:flex-wrap sm:gap-x-6">
            {h.chips.map((c) => (
              <li key={c} className="flex items-center gap-2">
                <Check size={16} className="text-lime" aria-hidden /> {c}
              </li>
            ))}
          </ul>
          <p className="relative mt-4 text-[13px] font-medium text-white/70">{h.reassurance}</p>
        </div>

        <div className="relative isolate flex min-h-[380px] items-center justify-center overflow-hidden rounded-[32px] bg-[linear-gradient(155deg,#e8f0cf_0%,#cfe0a6_55%,#a9c785_100%)] p-5 pt-28 md:min-h-[560px] md:rounded-[40px] md:p-7 md:pt-32 lg:min-h-0">
          <span aria-hidden className="absolute -right-16 -top-16 -z-10 h-72 w-72 rounded-full bg-lime/70 blur-3xl" />
          <span aria-hidden className="absolute -bottom-20 -left-16 -z-10 h-72 w-72 rounded-full bg-brand/25 blur-3xl" />
          <div className="absolute left-4 top-4 flex max-w-[17rem] items-start gap-3 rounded-[22px] bg-lime p-4 shadow-card md:left-7 md:top-7">
            <p className="text-[14px] leading-snug text-brand">
              <strong className="block text-[16px] font-bold">{h.chips[0].replace(/\*$/, "")}</strong>
              {h.chips[2]}
            </p>
          </div>
          <DeviceScene still n={1} alt={h.mockAlt} priority className="max-w-[620px]" laptopSizes="(min-width:1024px) 480px, 80vw" />
          <p className="absolute bottom-4 left-4 rounded-full bg-white px-5 py-3 text-[14px] font-semibold text-ink shadow-card md:bottom-7 md:left-7 md:text-[15px]">{h.mockCaption}</p>
        </div>
      </div>
    </section>
  );
}
