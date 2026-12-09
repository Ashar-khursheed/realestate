import Link from "next/link";
import { navLinks, site, whatsappUrl } from "@/lib/site";
import { currentYear } from "@/lib/year";
import Logo from "./Logo";

export default async function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <Logo />
          <p className="muted footer-about">
            Commercial &amp; residential brokerage, valuations and property management across Defence and Clifton for four decades.
          </p>
        </div>
        <div>
          <p className="eyebrow">Navigate</p>
          <ul className="footer-list">
            {navLinks.map((l) => (
              <li key={l.href}><Link href={l.href}>{l.label}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <p className="eyebrow">Reach us</p>
          <ul className="footer-list">
            <li><a href={`mailto:${site.email}`}>{site.email}</a></li>
            <li><a href={whatsappUrl()} target="_blank" rel="noopener">{site.phoneDisplay}</a></li>
            <li><a href={`https://${site.website}`} target="_blank" rel="noopener">{site.website}</a></li>
            {site.socials.map((s) => (
              <li key={s.label}><a href={s.href} target="_blank" rel="noopener">{s.label} ↗</a></li>
            ))}
          </ul>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {await currentYear()} {site.fullName}. All rights reserved.</span>
        <span>Karachi, Pakistan</span>
      </div>
    </footer>
  );
}
