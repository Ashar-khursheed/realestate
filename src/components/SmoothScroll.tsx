"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";

let lenis: Lenis | null = null;

/**
 * Lenis smooth scrolling + cards par cursor spotlight.
 * Jahan andar scroll chahiye (modal, menu, map viewer) wahan `data-lenis-prevent` laga hai.
 */
export default function SmoothScroll() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    lenis = new Lenis({ duration: 1.15, easing: (t) => 1 - Math.pow(1 - t, 4), anchors: { offset: -90 }, autoRaf: true });

    return () => {
      lenis?.destroy();
      lenis = null;
    };
  }, []);

  // Cards par cursor ke peeche chalti roshni (spotlight) — reduced-motion mein bhi theek hai
  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      const card = (e.target as HTMLElement).closest?.<HTMLElement>(".card, .map-card, .spot");
      if (!card) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - r.left}px`);
      card.style.setProperty("--my", `${e.clientY - r.top}px`);
    };
    document.addEventListener("pointermove", onMove, { passive: true });
    return () => document.removeEventListener("pointermove", onMove);
  }, []);

  // Naye page par upar se shuru
  useEffect(() => {
    lenis?.scrollTo(0, { immediate: true });
  }, [pathname]);

  return null;
}

/** Menu / modal khulne par page scroll rokne ke liye */
export function setScrollLocked(locked: boolean) {
  if (locked) lenis?.stop();
  else lenis?.start();
}
