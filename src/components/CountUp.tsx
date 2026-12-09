"use client";

import { useEffect, useRef, useState } from "react";

/** Screen par aane par number 0 se value tak smoothly ginta hai. */
export default function CountUp({ value, from, duration = 1800, className = "" }: { value: number; from?: number; duration?: number; className?: string }) {
  const start = from ?? 0;
  const [n, setN] = useState(start);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return setN(value);
        const t0 = performance.now();
        const tick = (t: number) => {
          const p = Math.min(1, (t - t0) / duration);
          const eased = 1 - Math.pow(1 - p, 4);
          setN(Math.round(start + (value - start) * eased));
          if (p < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.4 }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [value, start, duration]);

  return (
    <span ref={ref} className={className} aria-label={String(value)}>
      {n}
    </span>
  );
}
