"use client";
import { useState } from "react";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";

type R = { t: string; n: string };
const Stars = () => <span className="flex gap-[3px]" aria-hidden>{Array.from({ length: 5 }, (_, i) => <Star key={i} size={15} fill="#f97316" stroke="none" />)}</span>;

/** Hero review card with working prev/next. */
export function Demo2HeroReview({ items, prev, next }: { items: R[]; prev: string; next: string }) {
  const [i, setI] = useState(0);
  const go = (d: number) => setI((x) => (x + d + items.length) % items.length);
  const it = items[i];
  return (
    <figure className="relative z-10 mt-4 w-full rounded-[3px] bg-[#fbf9f4] p-5 shadow-[0_6px_24px_rgba(0,0,0,.08)] lg:absolute lg:bottom-[31px] lg:right-0 lg:mt-0 lg:min-h-[167px] lg:w-[314px]">
      <Stars />
      <blockquote aria-live="polite" className="mt-3 text-[11.5px] leading-[1.55] text-[#2a2523]">{it.t}</blockquote>
      <figcaption className="mt-4 flex items-center justify-between lg:mt-[18px]">
        <span className="text-[11px] font-semibold">{it.n}</span>
        <span className="flex gap-2">
          <button type="button" aria-label={prev} onClick={() => go(-1)} className="grid h-[33px] w-[33px] place-items-center rounded-full border border-[#b9502a] text-[#b9502a] transition-colors hover:bg-[#b9502a] hover:text-white"><ChevronLeft size={15} aria-hidden /></button>
          <button type="button" aria-label={next} onClick={() => go(1)} className="grid h-[33px] w-[33px] place-items-center rounded-full bg-[#b9502a] text-white transition-colors hover:bg-[#9c4120]"><ChevronRight size={15} aria-hidden /></button>
        </span>
      </figcaption>
    </figure>
  );
}

/** Masonry testimonials with a working "load more". */
export function Demo2Testimonials({ items, more, less }: { items: R[]; more: string; less: string }) {
  const [all, setAll] = useState(false);
  const shown = all ? items : items.slice(0, 6);
  const cols = [0, 1, 2].map((c) => shown.map((it, i) => ({ it, i })).filter(({ i }) => i % 3 === c));
  return (
    <>
      <div className="mt-12 grid items-start gap-[15px] md:mt-[58px] md:grid-cols-3">
        {cols.map((c, ci) => (
          <div key={ci} className="grid gap-[15px]">
            {c.map(({ it, i }) => (
              <figure key={i} className="relative overflow-hidden rounded-[4px] bg-[#f0eadc] p-6 pb-5">
                <Stars />
                <blockquote className="mt-4 text-[12px] leading-[1.65] text-[#2a2523]">{it.t}</blockquote>
                <figcaption className="mt-5 text-[12px] font-semibold">{it.n}</figcaption>
                <span aria-hidden className="absolute bottom-3 right-4 flex gap-[6px] opacity-70">
                  <i className="block h-[28px] w-[28px] bg-white/70 [clip-path:polygon(0_0,100%_0,0_100%)]" />
                  <i className="block h-[28px] w-[28px] bg-white/70 [clip-path:polygon(0_0,100%_0,0_100%)]" />
                </span>
              </figure>
            ))}
          </div>
        ))}
      </div>
      <div className="mt-12 text-center md:mt-[52px]">
        <button type="button" onClick={() => setAll((a) => !a)} className="rounded-full border border-[#b9502a] px-[24px] py-[12px] text-[12.5px] font-medium transition-colors hover:bg-[#b9502a] hover:text-white">{all ? less : more}</button>
      </div>
    </>
  );
}
