"use client";
import { useState } from "react";
import { ChevronDown } from "lucide-react";

/** FAQ accordion for demo-2 (plain props only, so it can be fed from the server). */
export function Demo2Faq({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(1);
  return (
    <ul className="border-t border-[#2a2623]">
      {items.map((it, i) => {
        const isOpen = open === i;
        return (
          <li key={it.q} className={`border-b ${isOpen ? "border-[#b9502a]/60" : "border-[#2a2623]"}`}>
            <h3>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`faq2-${i}`}
                onClick={() => setOpen(isOpen ? null : i)}
                className={`flex w-full items-center justify-between gap-4 py-[17px] text-left text-[16px] font-medium transition-colors md:text-[17px] ${isOpen ? "text-[#b9502a]" : "text-[#1e1c1d]"}`}
              >
                {it.q}
                <ChevronDown size={18} aria-hidden className={`shrink-0 transition-transform ${isOpen ? "rotate-180" : ""}`} />
              </button>
            </h3>
            <div id={`faq2-${i}`} role="region" hidden={!isOpen} className="pb-5 pr-8 text-[13.5px] leading-[1.7] text-[#4a4541]">{it.a}</div>
          </li>
        );
      })}
    </ul>
  );
}
