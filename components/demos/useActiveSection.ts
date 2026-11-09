"use client";
import { useEffect, useState } from "react";

/** Scroll-spy: the section whose top edge most recently passed the header line is "active". `ids` must be in page order. */
export function useActiveSection(ids: string[], line = 150) {
  const [active, setActive] = useState(ids[0]);
  const key = ids.join("|");
  useEffect(() => {
    const list = key.split("|");
    const update = () => {
      let cur = list[0];
      let best = -Infinity;
      for (const id of list) {
        const el = document.getElementById(id);
        if (!el) continue;
        const top = el.getBoundingClientRect().top;
        if (top <= line && top > best) { best = top; cur = id; }
      }
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) cur = list[list.length - 1];
      setActive(cur);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => { window.removeEventListener("scroll", update); window.removeEventListener("resize", update); };
  }, [key, line]);
  return active;
}
