"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { navLinks, site, whatsappUrl } from "@/lib/site";
import Logo from "./Logo";
import { setScrollLocked } from "./SmoothScroll";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();


  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    setScrollLocked(open);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
        <Link href="/" className="brand" aria-label={`${site.name}, home`} onClick={() => setOpen(false)}>
          <Logo />
        </Link>
        <button className={`menu-btn ${open ? "is-open" : ""}`} onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-controls="site-menu">
          {open ? "Close" : "Menu"}
          <span className="burger" aria-hidden><i /><i /></span>
        </button>
      </header>

      <div id="site-menu" data-lenis-prevent className={`menu-overlay ${open ? "is-open" : ""}`} aria-hidden={!open}>
        <div className="menu-inner container">
          <nav className="menu-nav">
            {navLinks.map((l, i) => (
              <Link key={l.href} href={l.href} onClick={() => setOpen(false)} className={pathname === l.href ? "active" : ""} style={{ transitionDelay: open ? `${80 + i * 60}ms` : "0ms" }} tabIndex={open ? 0 : -1}>
                <span className="num">0{i + 1}</span>
                {l.label}
              </Link>
            ))}
          </nav>
          <aside className="menu-contact">
            <div>
              <p className="eyebrow">Email</p>
              <a href={`mailto:${site.email}`} tabIndex={open ? 0 : -1}>{site.email}</a>
            </div>
            <div>
              <p className="eyebrow">WhatsApp</p>
              <a href={whatsappUrl()} target="_blank" rel="noopener" tabIndex={open ? 0 : -1}>{site.phoneDisplay}</a>
            </div>
            <div>
              <p className="eyebrow">Office</p>
              <span>{site.address}</span>
            </div>
          </aside>
        </div>
      </div>
    </>
  );
}
