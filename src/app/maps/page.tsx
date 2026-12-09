import type { Metadata } from "next";
import Link from "next/link";
import MapThumb from "@/components/MapThumb";
import { mapAreas, mapDocs, slugify } from "@/lib/site";

export const metadata: Metadata = { title: "Maps" };

export default function Maps() {
  return (
    <section className="section page-top maps-page">
      <div className="container">
        <p className="eyebrow reveal">Maps</p>
        <h1 className="page-title sm reveal">Maps, ready to download.</h1>
        <nav className="map-filters reveal" aria-label="Jump to area">
          {mapAreas.map((a) => (
            <a key={a} href={`#${slugify(a)}`} className="pill">
              {a} <span>{mapDocs.filter((m) => m.area === a).length}</span>
            </a>
          ))}
        </nav>

        {mapAreas.map((a) => (
          <div key={a} id={slugify(a)} className="map-group">
            <h2 className="reveal">{a}</h2>
            <div className="map-grid">
              {mapDocs.filter((m) => m.area === a).map((m) => <MapThumb key={m.slug} doc={m} />)}
            </div>
          </div>
        ))}

        <p className="muted maps-foot">
          More maps are added as they&apos;re ready. Need a specific phase or a printed copy? <Link href="/contact" className="accent">Get in touch</Link>
        </p>
      </div>
    </section>
  );
}
