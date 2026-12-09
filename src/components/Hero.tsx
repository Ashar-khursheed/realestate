"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useState } from "react";
import { areas, neighbourhoods, projects } from "@/lib/site";
import { EnquiryButton } from "./Enquiry";

const HeroMap = dynamic(() => import("./HeroMap"), { ssr: false, loading: () => <div className="hero-map" /> });

const list = (names: string[]) => names.slice(0, -1).join(", ") + " and " + names[names.length - 1];

export default function Hero() {
  const [active, setActive] = useState<string | null>(null);
  const activeArea = areas.find((a) => a.name === active);
  const toggle = (name: string | null) => setActive((cur) => (cur === name ? null : name));

  return (
    <section className="hero">
      <HeroMap active={active} onSelect={toggle} />
      <div className="hero-fade" aria-hidden />

      {activeArea && (
        <aside key={activeArea.name} className="area-card" aria-live="polite">
          <button type="button" className="area-card-close" aria-label="Close" onClick={() => setActive(null)}>×</button>
          <p className="eyebrow">{activeArea.label}</p>
          <h3>{activeArea.name}</h3>
          <p className="muted">{activeArea.blurb}</p>
          <EnquiryButton className="btn btn-primary sm" area={activeArea.name}>Ask about this area</EnquiryButton>
        </aside>
      )}

      <div className="container hero-content">
        <h1 className="hero-title">
          <span className="line">You Trust</span>
          <span className="line accent">We Care</span>
        </h1>
        <p className="hero-lead">
          Boutique real estate counsel for Karachi&apos;s most trusted addresses: {list(neighbourhoods.map((n) => n.name))} (Karachi).
        </p>
        <div className="hero-note">
          Active within <strong>{list(projects.map((p) => p.name))}</strong>.
        </div>
        <div className="hero-ctas">
          <Link href="/contact" className="btn btn-primary">Get in Touch <span aria-hidden>→</span></Link>
          <EnquiryButton />
          <Link href="/founder" className="btn btn-primary">Meet the Founder <span aria-hidden>→</span></Link>
          <Link href="/maps" className="btn btn-primary">Maps <span aria-hidden>→</span></Link>
        </div>
      </div>

      <div className="hero-chips" role="group" aria-label="Areas we serve">
        {areas.map((a, i) => (
          <button key={a.name} type="button" style={{ animationDelay: `${0.6 + i * 0.04}s` }} className={`chip ${active === a.name ? "is-active" : ""}`} onClick={() => toggle(a.name)} aria-pressed={active === a.name}>
            {a.name}
          </button>
        ))}
      </div>

      <div className="scroll-hint" aria-hidden>
        <span>Scroll</span>
        <i />
      </div>
    </section>
  );
}
