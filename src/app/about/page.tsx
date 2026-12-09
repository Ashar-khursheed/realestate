import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import { neighbourhoods, projects, site } from "@/lib/site";
import { yearsActive } from "@/lib/year";

export const metadata: Metadata = { title: "About Us" };

const values = [
  { t: "Relationships over volume", d: "We deliberately take on fewer clients so each one gets our full attention, start to finish." },
  { t: "Founder-led", d: "Every negotiation is handled personally by our founder — never passed down a chain of agents." },
  { t: "Discretion", d: "Privacy matters. Enquiries, negotiations and closings are handled quietly, on your terms." },
  { t: "Verified documentation", d: "Title checks, NOCs and transfers handled carefully so there are no surprises at closing." },
];

export default async function About() {
  return (
    <>
      <PageHero
        eyebrow="About us"
        title={<>Built to be trusted,<br /><span className="accent">not to be the biggest.</span></>}
        lead={`Since ${site.foundedYear}, ${site.fullName} has quietly guided families and investors through Karachi's premium property market.`}
      />

      <section className="section pt-0">
        <div className="container stats">
          <div className="stat-box reveal"><p className="stat">{await yearsActive()}+</p><span>Years in DHA</span></div>
          <div className="stat-box reveal"><p className="stat">{neighbourhoods.length}</p><span>Core neighbourhoods</span></div>
          <div className="stat-box reveal"><p className="stat">{projects.length}</p><span>Flagship developments</span></div>
          <div className="stat-box reveal"><p className="stat">1:1</p><span>Founder-led service</span></div>
        </div>
      </section>

      <section className="section pt-0">
        <div className="container who">
          <p className="eyebrow reveal">Our story</p>
          <div className="prose">
            <p className="reveal">{site.fullName} began in Defence, Karachi with a straightforward idea: a property decision is one of the most important a family makes, and it deserves a consultant who knows the streets, the paperwork and the people.</p>
            <p className="reveal">Four decades later the practice remains founder-led. We work across Defence, Clifton, Bath Island, Frere Town and Civil Lines, and within flagship developments such as {projects.map((p) => p.name).join(", ")}.</p>
            <p className="reveal">Agents, valuers and property managers work under one roof, so the person who prices your home is the person who sells it — and the person who looks after it once you are abroad.</p>
          </div>
        </div>
      </section>

      <section className="section light">
        <div className="container">
          <p className="eyebrow reveal">What we stand for</p>
          <h2 className="section-title reveal">Our principles.</h2>
          <div className="values">
            {values.map((v, i) => (
              <div key={v.t} className="value reveal">
                <span className="num">0{i + 1}</span>
                <h3>{v.t}</h3>
                <p>{v.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container center">
          <h2 className="section-title reveal">Let&apos;s talk about your next move.</h2>
          <Link href="/contact" className="btn btn-primary reveal">Get in Touch <span aria-hidden>→</span></Link>
        </div>
      </section>
    </>
  );
}
