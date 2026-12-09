"use client";

import { useEffect, useRef } from "react";

/** Scroll ke sath har word dheere dheere roshan hota hai. */
export default function WordReveal({ text, className = "" }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const words = text.split(" ");

  useEffect(() => {
    const p = ref.current;
    if (!p) return;
    const spans = Array.from(p.querySelectorAll<HTMLSpanElement>("span"));
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = p.getBoundingClientRect();
      const vh = window.innerHeight;
      // 0 jab paragraph screen ke 85% par ho, 1 jab 35% par
      const start = vh * 0.85, end = vh * 0.35;
      const progress = Math.min(1, Math.max(0, (start - r.top) / (start - end + r.height * 0.6)));
      const lit = progress * spans.length;
      spans.forEach((s, i) => {
        const o = Math.min(1, Math.max(0, lit - i));
        s.style.opacity = String(0.18 + o * 0.82);
      });
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [text]);

  return (
    <p ref={ref} className={`word-reveal ${className}`} aria-label={text}>
      {words.map((w, i) => (
        <span key={i} aria-hidden>
          {w}{" "}
        </span>
      ))}
    </p>
  );
}
