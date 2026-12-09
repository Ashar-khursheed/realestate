"use client";

import { useEffect, useState } from "react";

/** 2x2 tiles jo baari baari yellow hote hain (Founder-led card). */
export default function Tiles() {
  const [on, setOn] = useState([true, false, false, true]);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => {
      setOn((prev) => {
        const next = [...prev];
        const i = Math.floor(Math.random() * 4);
        next[i] = !next[i];
        if (!next.some(Boolean)) next[(i + 1) % 4] = true;
        return next;
      });
    }, 1100);
    return () => clearInterval(id);
  }, []);
  return (
    <div className="tiles" aria-hidden>
      {on.map((v, i) => <i key={i} className={v ? "on" : ""} />)}
    </div>
  );
}
