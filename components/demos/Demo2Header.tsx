"use client";
import { useState } from "react";
import Link from "next/link";
import { ChevronDown, Hammer, Menu, X } from "lucide-react";
import { useActiveSection } from "./useActiveSection";

type Props = { brand: string; nav: { id: string; label: string }[]; call: string; callHref: string; otherHref: string; otherLang: string; order: string[] };

/** Sticky header with scroll-spy active tab (demo 2). */
export function Demo2Header({ brand, nav, call, callHref, otherHref, otherLang, order }: Props) {
  const active = useActiveSection(order);
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-[#d9cfbf]/0 bg-[#f3eee1]/92 backdrop-blur-md transition-shadow [box-shadow:0_1px_0_rgba(90,70,40,.08)]">
      <div className="mx-auto flex w-full max-w-[1085px] items-center justify-between px-5 py-3 md:px-[48px] md:py-[16px]">
        <a href="#home" aria-label={brand} className="inline-flex flex-col items-center text-[#2a2523]">
          <span className="grid h-[38px] w-[38px] place-items-center rounded-full border-2 border-current"><Hammer size={17} aria-hidden /></span>
          <span className="-mt-1 border-2 border-current bg-[#f3eee1] px-2.5 py-[1px] font-mono text-[10.5px] font-bold leading-[1.4] tracking-[0.1em]">{brand}</span>
        </a>
        <nav aria-label={brand} className="hidden items-center gap-[34px] text-[13px] md:flex">
          {nav.map((n) => {
            const on = active === n.id;
            return (
              <a key={n.id} href={`#${n.id}`} aria-current={on ? "true" : undefined} className={`relative inline-flex items-center gap-1 py-2 transition-colors after:absolute after:inset-x-0 after:bottom-0 after:h-[2px] after:rounded after:bg-[#c2581f] after:transition-opacity ${on ? "text-[#c2581f] after:opacity-100" : "text-[#3c3733] after:opacity-0 hover:text-[#c2581f]"}`}>
                {n.label}{n.id === "diensten" ? <ChevronDown size={13} aria-hidden /> : null}
              </a>
            );
          })}
        </nav>
        <div className="flex items-center gap-3">
          <a href={callHref} className="hidden rounded-full bg-[#1e1c1d] px-[18px] py-[11px] text-[13px] font-medium text-white transition-colors hover:bg-black sm:block">{call}</a>
          <Link href={otherHref} hrefLang={otherLang} lang={otherLang} className="rounded-full border border-[#1e1c1d]/30 px-3 py-[8px] text-[12px] font-semibold md:hidden">{otherLang.toUpperCase()}</Link>
          <button type="button" aria-label="Menu" aria-expanded={open} onClick={() => setOpen((o) => !o)} className="grid h-10 w-10 place-items-center rounded-full bg-[#1e1c1d] text-white md:hidden">{open ? <X size={19} aria-hidden /> : <Menu size={19} aria-hidden />}</button>
        </div>
      </div>
      {open ? (
        <div className="border-t border-[#d9cfbf] bg-[#f8f4eb] p-2 md:hidden">
          {nav.map((n) => <a key={n.id} href={`#${n.id}`} onClick={() => setOpen(false)} aria-current={active === n.id ? "true" : undefined} className={`block rounded-lg px-4 py-3 text-[15px] ${active === n.id ? "bg-[#ece5d4] font-semibold text-[#c2581f]" : ""}`}>{n.label}</a>)}
          <a href={callHref} className="mt-1 block rounded-lg bg-[#1e1c1d] px-4 py-3 text-center text-[15px] font-medium text-white">{call}</a>
        </div>
      ) : null}
    </header>
  );
}
