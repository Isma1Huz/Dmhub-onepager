"use client";
import { useState } from "react";
import Link from "next/link";
import { ChevronDown, Menu, X } from "lucide-react";
import { useActiveSection } from "./useActiveSection";

type Props = { brand: string; nav: { id: string; label: string }[]; contact: string; menu: string; otherHref: string; otherLang: string; otherName: string; order: string[] };

function Logo() {
  return (
    <a href="#home" className="flex items-center gap-2.5">
      <svg width="34" height="34" viewBox="0 0 34 34" aria-hidden>
        <g fill="none" strokeWidth="4.2" strokeLinecap="round">
          <path d="M8 6c8 3 10 13 18 22" stroke="#1a1a1a" />
          <path d="M26 6c-8 3-10 13-18 22" stroke="#ee7f4c" />
          <circle cx="17" cy="17" r="3" fill="#fff" stroke="none" />
        </g>
      </svg>
      <span className="text-[22px] font-normal tracking-[-0.01em] text-[#222]">x3D-Print</span>
    </a>
  );
}

/** Sticky header with scroll-spy active tab (demo 1). */
export function Demo1Header({ brand, nav, contact, menu, otherHref, otherLang, otherName, order }: Props) {
  const active = useActiveSection(order);
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-[#dedede] bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-[66px] max-w-[1200px] items-stretch">
        <div className="flex items-center px-5 md:w-[230px] md:justify-center md:border-r md:border-[#dedede] md:px-0"><Logo /></div>
        <nav aria-label={brand} className="hidden flex-1 items-center gap-1 pl-10 text-[13.5px] text-[#555] md:flex">
          {nav.map((n) => {
            const on = active === n.id;
            return (
              <a key={n.id} href={`#${n.id}`} aria-current={on ? "true" : undefined} className={`rounded-full px-[18px] py-[9px] transition-colors ${on ? "bg-[#ededed] font-semibold text-[#222]" : "hover:bg-[#f5f5f5] hover:text-[#222]"}`}>
                {n.label}
                <span className={`mx-auto mt-[2px] block h-[2px] w-4 rounded transition-opacity ${on ? "bg-[#ee7f4c] opacity-100" : "opacity-0"}`} />
              </a>
            );
          })}
        </nav>
        <div className="ml-auto flex items-center gap-4 pr-5 md:pr-4">
          <Link href={otherHref} hrefLang={otherLang} lang={otherLang} className="hidden items-center gap-1 text-[13px] text-[#444] hover:text-black sm:flex">{otherName} <ChevronDown size={13} aria-hidden /></Link>
          <a href="#contact" className="rounded-full bg-[#ee7f4c] px-[18px] py-[11px] text-[13.5px] font-semibold text-white transition-colors hover:bg-[#e06f3c] md:px-5">{contact}</a>
          <button type="button" aria-label={menu} aria-expanded={open} onClick={() => setOpen((o) => !o)} className="grid h-10 w-10 place-items-center rounded-full bg-[#ededed] md:hidden">{open ? <X size={20} aria-hidden /> : <Menu size={20} aria-hidden />}</button>
        </div>
      </div>
      {open ? (
        <div className="border-t border-[#e4e4e4] bg-white p-2 md:hidden">
          {nav.map((n) => (
            <a key={n.id} href={`#${n.id}`} onClick={() => setOpen(false)} aria-current={active === n.id ? "true" : undefined} className={`block rounded-xl px-4 py-3 text-[15px] ${active === n.id ? "bg-[#f1f1f1] font-semibold" : ""}`}>{n.label}</a>
          ))}
          <Link href={otherHref} hrefLang={otherLang} lang={otherLang} className="block rounded-xl px-4 py-3 text-[15px] text-[#555]">{otherName}</Link>
        </div>
      ) : null}
    </header>
  );
}
