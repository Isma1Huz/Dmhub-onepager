"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Menu, X } from "lucide-react";
import type { Locale } from "@/lib/config";
import { getDict } from "@/lib/dictionaries";
import { path } from "@/lib/routes";
import { track } from "@/lib/analytics";
import { Logo } from "./Logo";
import { LangSwitchClient } from "./LangSwitchClient";
import { useActiveSection } from "./demos/useActiveSection";

/** Floating white pill header (sticky) with an active-tab underline that follows the scroll. */
export function Header({ locale }: { locale: Locale }) {
  const t = getDict(locale);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const active = useActiveSection(t.nav.items.map((i) => i.id), 160);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 320);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  const current = scrolled ? active : null;
  const cta = (
    <Link href={path(locale, "start")} onClick={() => track("cta_click", { locale, where: "header" })} className="btn-primary whitespace-nowrap">
      {t.nav.cta} <ArrowRight aria-hidden />
    </Link>
  );
  return (
    <header className="sticky top-0 z-40 px-3 pt-3 md:px-6 md:pt-4">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-2 focus:rounded focus:bg-white focus:px-3 focus:py-2">
        {t.nav.skip}
      </a>
      <div className="mx-auto max-w-[1280px] rounded-[32px] bg-white shadow-nav">
        <div className="flex h-[64px] items-center justify-between gap-4 pl-4 pr-2.5 md:h-[76px] md:pl-9 md:pr-3.5">
          <Logo locale={locale} />
          <nav aria-label={locale === "nl" ? "Hoofdnavigatie" : "Main navigation"} className="hidden items-center gap-1 whitespace-nowrap text-[15px] font-medium text-ink/75 xl:flex">
            {t.nav.items.map((i) => (
              <a
                key={i.id}
                href={`#${i.id}`}
                aria-current={current === i.id ? "true" : undefined}
                className={`relative rounded-full px-4 py-2 transition-colors hover:text-brand ${current === i.id ? "bg-tint font-semibold text-brand" : ""}`}
              >
                {i.label}
                {current === i.id ? <span aria-hidden className="absolute inset-x-4 -bottom-0.5 h-[3px] rounded-full bg-lime" /> : null}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-3 md:gap-4">
            <div className="hidden sm:block">
              <LangSwitchClient locale={locale} label={t.nav.language} />
            </div>
            <div className="hidden md:block">{cta}</div>
            <button
              type="button"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-brand text-lime md:bg-tint md:text-brand xl:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? t.nav.closeMenu : t.nav.menu}
              onClick={() => setOpen((o) => !o)}
            >
              {open ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
        {open ? (
          <div id="mobile-menu" className="border-t border-line px-3 pb-3 xl:hidden">
            <nav className="flex flex-col py-2" aria-label="Menu">
              {t.nav.items.map((i) => (
                <a
                  key={i.id}
                  href={`#${i.id}`}
                  onClick={() => setOpen(false)}
                  aria-current={current === i.id ? "true" : undefined}
                  className={`rounded-2xl px-4 py-3.5 text-[16px] font-medium ${current === i.id ? "bg-tint font-semibold text-brand" : "text-ink"}`}
                >
                  {i.label}
                </a>
              ))}
            </nav>
            <div className="flex items-center justify-between gap-3 px-3 pt-2">
              <LangSwitchClient locale={locale} label={t.nav.language} />
              {cta}
            </div>
          </div>
        ) : null}
      </div>
    </header>
  );
}
