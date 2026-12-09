/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import WordReveal from "@/components/WordReveal";
import Tiles from "@/components/Tiles";
import FounderPhoto from "@/components/FounderPhoto";
import CountUp from "@/components/CountUp";
import Services from "@/components/Services";
import { EnquiryButton } from "@/components/Enquiry";
import { areas, lanes, mapDocs, neighbourhoods, projects, site } from "@/lib/site";
import { yearsActive } from "@/lib/year";

export default async function Home() {
  const years = await yearsActive();
  const featuredMap = mapDocs[0];

  return (
    <>
      <Hero />

      <section className="marquees">
        <Marquee items={areas.filter((a) => a.kind === "project" || a.name === "DHA Karachi").map((p) => p.name)} />
        <Marquee items={[...areas].reverse().map((p) => p.name)} reverse speed={55} />
      </section>

      {/* WHO WE ARE */}
      <section className="section">
        <div className="container who">
          <p className="eyebrow">Who we are</p>
          <div>
            <WordReveal
              className="big-statement"
              text={`${site.fullName} has worked Defence and Clifton for four decades. Agents, valuers and property managers under one roof, so the person who prices your home is the person who sells it, and the person who looks after it once you're abroad.`}
            />
            <div className="who-cols">
              <p className="muted reveal">The best DHA &amp; Clifton deals move quietly through {site.founder.name}&apos;s network. Tell us what you need and we&apos;ll find it before it&apos;s public.</p>
              <p className="muted reveal">
                Beyond Defence and Clifton we are active within flagship developments like {projects.map((p) => p.name).join(", ")}, one introduction, one closed deal, one long-term relationship at a time.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* WHAT WE DO */}
      <section className="section pt-0">
        <div className="container">
          <div className="split-head">
            <h2 className="section-title reveal">Premium residential real estate, handled personally.</h2>
            <p className="muted reveal">DHA plots, bungalows and premium properties across Karachi&apos;s most established neighbourhoods and developments, represented directly by the founder, not passed down a chain of agents.</p>
          </div>
          <div className="bento">
            <article className="card bento-big reveal">
              <Tiles />
              <div>
                <h3>Founder-led, always.</h3>
                <p className="muted">Every relationship and every negotiation is personally handled by our founder: no handoffs, no middleman churn, no junior substitutes.</p>
              </div>
            </article>
            <article className="card bento-small reveal">
              <span className="card-dot" />
              <h3>Discretion first.</h3>
              <p className="muted">Many of our clients value privacy as much as price. Enquiries, negotiations and closings are handled quietly and carefully, on your terms.</p>
            </article>
            <article className="card bento-small reveal">
              <p className="stat"><CountUp value={years} /><span>years</span></p>
              <h3>Deep local knowledge.</h3>
              <p className="muted">{years} years of on-the-ground relationships across Defence, Clifton, Bath Island, Frere Town and Civil Lines (Karachi), knowledge that can&apos;t be looked up.</p>
            </article>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="section pt-0">
        <div className="container services-wrap">
          <div className="services-intro">
            <p className="eyebrow reveal">The practice · Commercial &amp; residential</p>
            <h2 className="section-title reveal">Five ways<br /><span className="accent">we work for you.</span></h2>
            <p className="muted reveal">Agents, valuers and property managers under one roof — so the person who prices your home is the person who sells it.</p>
            <p className="eyebrow lanes-title reveal">Where we know every lane</p>
            <div className="lanes reveal">
              {lanes.map((l, i) => <span key={l} className="lane" style={{ animationDelay: `${i * 0.06}s` }}>{l}</span>)}
            </div>
            <EnquiryButton className="btn btn-primary reveal">Get a valuation quote <span aria-hidden>→</span></EnquiryButton>
          </div>
          <Services />
        </div>
      </section>

      {/* PROJECTS */}
      <section className="section light">
        <div className="container">
          <p className="eyebrow reveal">Projects we work within</p>
          <h2 className="section-title reveal">The addresses behind<br />our relationships.</h2>
          <div className="logo-grid reveal">
            {areas.filter((a) => a.kind === "project" || a.name === "DHA Karachi").map((p) => (
              <div key={p.name} className="logo-cell" tabIndex={0}>
                {p.logo ? <img src={p.logo} alt={p.name} /> : <span className="wordmark">{p.name}</span>}
                <span className="logo-tip">{p.blurb}</span>
              </div>
            ))}
          </div>
          <div className="hoods reveal">
            <p className="eyebrow">Neighbourhoods we serve</p>
            <div className="hood-pills">
              {neighbourhoods.filter((n) => n.name !== "DHA Karachi").map((n) => (
                <span key={n.name} className="hood-pill"><i />{n.name}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FOUNDER */}
      <section className="section">
        <div className="container founder-split">
          <FounderPhoto className="reveal" />
          <div>
            <p className="eyebrow reveal">Who are we</p>
            <h2 className="section-title reveal">{site.founder.name}</h2>
            <p className="founder-role reveal">{site.founder.title}, {site.fullName}</p>
            <p className="muted reveal">{site.founder.short}</p>
            <div className="founder-stats reveal">
              {site.founder.stats.map((s) => (
                <div key={s.label}>
                  <CountUp className="stat-num" value={s.value} from={s.plain ? s.value - 60 : 0} />
                  <span>{s.label}</span>
                </div>
              ))}
            </div>
            <blockquote className="quote reveal">“{site.founder.quote}”</blockquote>
            <Link href="/founder" className="btn btn-primary reveal">Read the full profile <span aria-hidden>→</span></Link>
          </div>
        </div>
      </section>

      {/* MAPS */}
      <section className="section">
        <div className="container maps-cta">
          <div>
            <p className="eyebrow reveal">Maps</p>
            <h2 className="section-title reveal">Download the maps.</h2>
            <p className="muted reveal">Full-resolution layout plans of DHA Karachi, DHA City, Bahria Town, Clifton, Civil Lines, Frere Town and Bath Island. View them in your browser, zoom in to read every plot number, and save the file to your phone or computer.</p>
            <Link href="/maps" className="btn btn-primary reveal">Browse the maps <span aria-hidden>→</span></Link>
          </div>
          <Link href={`/maps/view/${featuredMap.slug}`} className="tilted-map reveal" aria-label={`Open ${featuredMap.title}`}>
            <img src={featuredMap.file} alt={featuredMap.title} />
          </Link>
        </div>
      </section>

      {/* CONTACT */}
      <section className="section contact-cta">
        <div className="container">
          <p className="eyebrow reveal">Contact</p>
          <h2 className="display reveal">A calm, low-pressure<br />conversation.</h2>
          <p className="muted reveal">No forms, no pressure, just reach out directly whenever it suits you.</p>
          <Link href="/contact" className="btn btn-primary reveal">Get in Touch <span aria-hidden>→</span></Link>
        </div>
      </section>
    </>
  );
}
