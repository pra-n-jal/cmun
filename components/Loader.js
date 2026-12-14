"use client";
import { useEffect, useRef } from "react";
import { BP } from "@/lib/basePath";

// The slide-out is pure CSS (.ld animation). This only drives the counter.
export default function Loader() {
  const num = useRef(null);
  useEffect(() => {
    const t0 = performance.now();
    let raf;
    const tick = (now) => {
      const p = Math.min(1, (now - t0) / 1600);
      if (num.current) {
        num.current.textContent = Math.round(p * 100);
        num.current.style.fontWeight = 200 + p * 650;
      }
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);
  return (
    <div className="ld" aria-hidden="true">
      <div className="lt">
        <span>Convival 26&apos;</span>
        <span>Loading · 2026</span>
      </div>
      <div className="ld-brand">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`${BP}/logo.png`} alt="Convival 26' logo" />
        <span>Convival 26&apos;</span>
      </div>
      <b ref={num}>0</b>
      <i className="lb" />
    </div>
  );
}
