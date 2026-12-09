import type { Metadata } from "next";
import Link from "next/link";
import FounderPhoto from "@/components/FounderPhoto";
import CountUp from "@/components/CountUp";
import { EnquiryButton } from "@/components/Enquiry";
import { site, whatsappUrl } from "@/lib/site";

export const metadata: Metadata = { title: `${site.founder.name} — Founder` };

export default function Founder() {
  const f = site.founder;
  const next = site.nextChapter;
  return (
    <>
      <section className="section page-top">
        <div className="container founder-split">
          <div className="founder-photo-wrap reveal">
            <FounderPhoto className="tall" />
            <div className="photo-badge">
              <span className="live-dot" /> {f.role} · Karachi
            </div>
          </div>
          <div>
            <p className="eyebrow reveal">The people behind the map</p>
            <h1 className="page-title reveal">{f.name}</h1>
            <p className="founder-role reveal">{f.title}, {site.fullName}</p>
            <blockquote className="quote reveal">“{f.quote}”</blockquote>
            <div className="prose">
              {f.bio.map((p, i) => <p key={i} className="reveal">{p}</p>)}
            </div>
            <div className="hero-ctas reveal">
              <a className="btn btn-primary" href={whatsappUrl()} target="_blank" rel="noopener">Message on WhatsApp <span aria-hidden>→</span></a>
              <EnquiryButton className="btn btn-outline" />
            </div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="section pt-0">
        <div className="container stats">
          {f.stats.map((s) => (
            <div key={s.label} className="stat-box reveal">
              <p className="stat"><CountUp value={s.value} from={s.plain ? s.value - 60 : 0} /></p>
              <span>{s.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* RECORD / TIMELINE */}
      <section className="section light">
        <div className="container record">
          <div className="record-intro">
            <p className="eyebrow reveal">The record</p>
            <h2 className="section-title reveal">Chairs, charters<br />&amp; a newspaper.</h2>
            <p className="record-sub reveal">FPCCI · Publisher · Civic leadership</p>
          </div>
          <ol className="timeline">
            {f.record.map((r) => (
              <li key={r.year} className="timeline-item reveal">
                <span className="timeline-year">{r.year}</span>
                <div>
                  <p>{r.text}</p>
                  <span className="timeline-tag">{r.tag}</span>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* MEMBERSHIPS TICKER */}
      <section className="ticker-section" aria-label="Memberships">
        <div className="ticker">
          <div className="ticker-track">
            {[...f.memberships, ...f.memberships].map((m, i) => (
              <span key={i} className="ticker-item" aria-hidden={i >= f.memberships.length}>{m}<i className="diamond" /></span>
            ))}
          </div>
        </div>
      </section>

      {/* NEXT CHAPTER */}
      <section className="section">
        <div className="container next-chapter">
          <div>
            <p className="eyebrow reveal">The next chapter</p>
            <h2 className="section-title reveal">{next.name}</h2>
            <p className="founder-role reveal">{next.title}, {site.fullName}</p>
            <p className="muted reveal">{next.line}</p>
            <blockquote className="quote reveal">“{next.quote}”</blockquote>
          </div>
          <div className="roles">
            {next.roles.map((r) => (
              <div key={r.org} className="card role-card reveal">
                <span className="role">{r.role}</span>
                <h3>{r.org}</h3>
                <span className="muted">{r.kind}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section pt-0">
        <div className="container center">
          <h2 className="display reveal">Talk to <span className="accent">a human.</span></h2>
          <Link href="/contact" className="btn btn-primary reveal">Get in Touch <span aria-hidden>→</span></Link>
        </div>
      </section>
    </>
  );
}
