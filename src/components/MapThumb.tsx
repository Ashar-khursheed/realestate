/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import type { MapDoc } from "@/lib/site";

export default function MapThumb({ doc }: { doc: MapDoc }) {
  return (
    <article className="map-card reveal">
      <Link href={`/maps/view/${doc.slug}`} className="map-thumb" aria-label={`View ${doc.title}`}>
        <img src={doc.file} alt={`${doc.title} map`} loading="lazy" />
        <span className="map-thumb-hover">View map ⊕</span>
      </Link>
      <div className="map-card-body">
        <h3>{doc.title}</h3>
        <p className="muted">{doc.desc}</p>
        <div className="map-actions">
          <Link className="btn btn-primary sm" href={`/maps/view/${doc.slug}`}>View <span aria-hidden>⊕</span></Link>
          <a className="btn btn-primary sm" href={doc.file} download>Download <span aria-hidden>↓</span></a>
        </div>
        <p className="map-meta">{doc.meta}</p>
      </div>
    </article>
  );
}
