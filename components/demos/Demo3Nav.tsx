"use client";
import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useActiveSection } from "./useActiveSection";

type Item = { label: string; id: string };
type Props = { brand: string; left: Item[]; right: Item[]; menu: string; otherHref: string; otherLang: string; order: string[] };

/** Sticky glass navigation pill with scroll-spy active item (demo 3). Zero-height wrapper so the hero photo runs underneath. */
export function Demo3Nav({ brand, left, right, menu, otherHref, otherLang, order }: Props) {
  const active = useActiveSection(order);
  const [open, setOpen] = useState(false);
  const link = (n: Item) => (
    <li key={n.label}>
      <a href={`#${n.id}`} aria-current={active === n.id ? "true" : undefined} className={`relative block py-1 after:absolute after:inset-x-0 after:-bottom-[1px] after:h-[2px] after:bg-black after:transition-opacity ${active === n.id ? "after:opacity-100" : "after:opacity-0 hover:after:opacity-40"}`}>{n.label}</a>
    </li>
  );
  return (
    <div className="sticky top-0 z-40 h-0">
      <nav aria-label={brand} className="absolute inset-x-3 top-3 flex h-[56px] items-center justify-between rounded-full border border-black/70 bg-white/35 px-5 text-[13px] uppercase tracking-[-0.04em] text-black backdrop-blur-xl [box-shadow:inset_0_0_20px_rgba(255,255,255,.25),0_6px_24px_rgba(0,0,0,.08)] md:inset-x-[1.1%] md:top-[14px] md:h-[clamp(50px,3.3vw,62px)] md:px-[2%] md:text-[clamp(12px,0.84vw,16px)]">
        <ul className="hidden gap-[clamp(14px,1.7vw,32px)] md:flex">{left.map(link)}</ul>
        <a href="#top" className="text-[19px] font-semibold normal-case tracking-[-0.06em] md:absolute md:left-1/2 md:-translate-x-1/2 md:text-[clamp(16px,1.2vw,23px)]">{brand}</a>
        <ul className="hidden gap-[clamp(14px,1.7vw,32px)] md:flex">{right.map(link)}</ul>
        <div className="ml-auto flex items-center gap-3 md:hidden">
          <Link href={otherHref} hrefLang={otherLang} lang={otherLang} className="text-[12px] font-semibold">{otherLang.toUpperCase()}</Link>
          <button type="button" aria-label={menu} aria-expanded={open} onClick={() => setOpen((o) => !o)} className="grid h-9 w-9 place-items-center rounded-full bg-black text-white">{open ? <X size={17} aria-hidden /> : <Menu size={17} aria-hidden />}</button>
        </div>
        {open ? (
          <ul className="absolute inset-x-0 top-[64px] space-y-0.5 rounded-3xl bg-white p-2 text-[14px] shadow-xl md:hidden">
            {[...left, ...right].map((n) => <li key={n.label}><a href={`#${n.id}`} onClick={() => setOpen(false)} className={`block rounded-xl px-4 py-2.5 ${active === n.id ? "bg-[#f1f1f1] font-semibold" : ""}`}>{n.label}</a></li>)}
          </ul>
        ) : null}
      </nav>
    </div>
  );
}
