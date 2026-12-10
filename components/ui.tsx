import { SHOT_SIZE } from "@/lib/mockups";
import type { ReactNode } from "react";
import { LoopVideo } from "./LoopVideo";

/** Inline stagger delay for [data-reveal] elements. */
export const rd = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

/** Hand-drawn lime double underline, as in the Greenline design. */
export function Accent({ children }: { children: ReactNode }) {
  if (typeof children === "string" && children.includes(" ")) {
    return <span className="underline decoration-lime decoration-[0.07em] underline-offset-[0.16em]">{children}</span>;
  }
  return (
    <span className="relative inline-block">
      {children}
      <svg aria-hidden viewBox="0 0 300 16" preserveAspectRatio="none" className="pointer-events-none absolute -bottom-[0.14em] left-[-2%] h-[0.2em] w-[104%] text-lime">
        <path d="M2 9 C 60 3, 190 3, 298 7" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
        <path d="M40 13 C 110 9, 190 10, 250 11" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
      </svg>
    </span>
  );
}

/** Heading in which the `accent` phrase gets the lime underline. */
export function Heading({ text, accent, as: Tag = "h2", className = "", plain = false }: { text: string; accent?: string; as?: "h1" | "h2" | "h3"; className?: string; plain?: boolean }) {
  const i = accent ? text.indexOf(accent) : -1;
  return (
    <Tag {...(plain ? {} : { "data-reveal": true, style: rd(80) })} className={className}>
      {i < 0 ? (
        text
      ) : (
        <>
          {text.slice(0, i)}
          <Accent>{accent}</Accent>
          {text.slice(i + accent!.length)}
        </>
      )}
    </Tag>
  );
}

/** CSS MacBook: thin black bezel, camera notch, silver base with thumb dip. Children fill the 16:10 screen. */
export function Laptop({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`relative ${className}`}>
      <div className="rounded-t-[3.2%/5%] rounded-b-[1.2%/2%] bg-[#0b0d0c] p-[1.6%] pb-[1.9%] shadow-[0_0_0_1.5px_#8c918a,0_30px_50px_-28px_rgba(0,0,0,0.55)]">
        <div className="relative aspect-[8/5] overflow-hidden rounded-[0.7%/1.1%] bg-white">
          {children}
          <span aria-hidden className="absolute left-1/2 top-0 z-10 h-[4.2%] w-[11%] -translate-x-1/2 rounded-b-[30%/60%] bg-[#0b0d0c]" />
        </div>
      </div>
      <div className="relative -mx-[6%] h-[7px] rounded-b-[18px] rounded-t-[2px] bg-gradient-to-b from-[#e8eae6] via-[#cfd2cc] to-[#a3a8a0] shadow-[0_12px_18px_-8px_rgba(0,0,0,0.4)] sm:h-[11px]">
        <span className="absolute left-1/2 top-0 h-[3px] w-[17%] -translate-x-1/2 rounded-b-[10px] bg-[#9ea39b] sm:h-[5px]" />
      </div>
    </div>
  );
}

/** CSS iPhone: titanium rim, modest corner radius, dynamic island, side buttons. */
export function Phone({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`aspect-[9/19.5] ${className}`}>
      <span aria-hidden className="absolute -left-[1.5%] top-[17%] h-[5%] w-[1.6%] rounded-l bg-[#2b2f2c]" />
      <span aria-hidden className="absolute -left-[1.5%] top-[25%] h-[9%] w-[1.6%] rounded-l bg-[#2b2f2c]" />
      <span aria-hidden className="absolute -right-[1.5%] top-[27%] h-[13%] w-[1.6%] rounded-r bg-[#2b2f2c]" />
      <div className="h-full rounded-[15%/6.9%] bg-[#0b0d0c] p-[3.4%] shadow-[0_0_0_1.5px_#6f746d,0_26px_40px_-20px_rgba(0,0,0,0.65)]">
        <div className="relative h-full overflow-hidden rounded-[12%/5.6%] bg-white">
          {children}
          <span aria-hidden className="absolute left-1/2 top-[1.6%] z-10 h-[3.3%] w-[30%] -translate-x-1/2 rounded-full bg-[#0b0d0c]" />
        </div>
      </div>
    </div>
  );
}

/** Tall website screenshot that scrolls by itself inside a device screen (CSS only, down and back up). */
export function ScrollShot({ name, kind, alt = "", priority = false, delay = 0 }: { name: "d1" | "d2" | "d3"; kind: "desk" | "mob"; alt?: string; priority?: boolean; delay?: number }) {
  const [w, h] = SHOT_SIZE[`${name}-${kind}`];
  const screenAr = kind === "desk" ? 1.6 : 0.455; // slightly conservative so it never over-scrolls
  const end = -(1 - w / h / screenAr) * 100;
  const dur = 40 + (h / w) * (kind === "desk" ? 14 : 6);
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`/mockups/${name}-${kind}-full.webp`}
      alt={alt}
      width={w}
      height={h}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
      draggable={false}
      className="scroll-shot block h-auto w-full max-w-none select-none"
      style={{ ["--end" as string]: `${end}%`, animationDuration: `${dur}s`, animationDelay: `${delay}s` }}
    />
  );
}

/** Static (non-scrolling) screenshot filling a device screen: the top of the page. */
export function StillShot({ name, kind, alt = "", priority = false }: { name: "d1" | "d2" | "d3"; kind: "desk" | "mob"; alt?: string; priority?: boolean }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={`/mockups/${name}-${kind}.webp`} alt={alt} loading={priority ? "eager" : "lazy"} fetchPriority={priority ? "high" : "auto"} decoding="async" draggable={false} className="absolute inset-0 h-full w-full select-none object-cover object-top" />
  );
}

/** Laptop + phone showing one of the demo websites. `video` plays a recorded click-and-scroll demo; `still` shows the page top without any movement. */
export function DeviceScene({
  n, alt = "", priority = false, className = "", video = false, still = false,
}: { n: 1 | 2 | 3; alt?: string; priority?: boolean; className?: string; laptopSizes?: string; video?: boolean; still?: boolean }) {
  return (
    <div className={`relative mx-auto w-full pb-[4%] ${className}`}>
      <Laptop className="w-[84%]">
        {still ? <StillShot name={`d${n}`} kind="desk" alt={alt} priority={priority} /> : video ? <LoopVideo src={`/mockups/ex-d${n}-desk.mp4`} poster={`/mockups/d${n}-desk.webp`} label={alt} /> : <ScrollShot name={`d${n}`} kind="desk" alt={alt} priority={priority} />}
      </Laptop>
      <Phone className="absolute bottom-0 right-0 w-[21%]">
        {still ? <StillShot name={`d${n}`} kind="mob" priority={priority} /> : video ? <LoopVideo src={`/mockups/ex-d${n}-mob.mp4`} poster={`/mockups/d${n}-mob.webp`} label={alt} /> : <ScrollShot name={`d${n}`} kind="mob" priority={priority} delay={-4} />}
      </Phone>
    </div>
  );
}
