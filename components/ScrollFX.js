"use client";
import { useEffect } from "react";

// Scroll-driven motion: sets --sy (scroll px) on <html>, and --p / --c
// (progress through the viewport, and how centered) on tagged elements.
export default function ScrollFX() {
  useEffect(() => {
    const els = [...document.querySelectorAll(".slide,.sr b,.dt .g,.band span")];
    const root = document.documentElement;
    let queued = false;
    const update = () => {
      queued = false;
      root.style.setProperty("--sy", window.scrollY);
      const h = window.innerHeight;
      for (const e of els) {
        const r = e.getBoundingClientRect();
        const p = Math.min(1, Math.max(0, (h - r.top) / (h + r.height)));
        e.style.setProperty("--p", p);
        e.style.setProperty("--c", 1 - Math.abs(2 * p - 1));
      }
    };
    const onScroll = () => {
      if (!queued) { queued = true; requestAnimationFrame(update); }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", update);
    update();
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", update);
    };
  }, []);
  return null;
}
