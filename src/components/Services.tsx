"use client";

import { useState } from "react";
import { services } from "@/lib/site";

/** Services accordion — ek waqt mein ek khulta hai, height smoothly animate hoti hai. */
export default function Services() {
  const [open, setOpen] = useState(0);
  return (
    <div className="services">
      {services.map((s, i) => {
        const isOpen = open === i;
        return (
          <div key={s.title} className={`service ${isOpen ? "is-open" : ""}`}>
            <button type="button" className="service-head" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? -1 : i)}>
              <span className="service-num">0{i + 1}</span>
              <span className="service-title">{s.title}</span>
              <span className="service-icon" aria-hidden />
            </button>
            <div className="service-body">
              <div>
                <p>{s.text}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
