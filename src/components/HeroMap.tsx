"use client";

import "leaflet/dist/leaflet.css";
import { useEffect, useRef } from "react";
import type { Map as LMap, Marker, LatLngBounds } from "leaflet";
import { areas } from "@/lib/site";

// Shuru mein ye areas frame mein dikhte hain (DHA City / Bahria door hain, click par fly karta hai)
const CORE = areas.filter((a) => a.name !== "DHA City" && a.name !== "Bahria Town");

// Mobile par sirf in pins ke labels hamesha dikhte hain (baaki active/tap par)
const MAJOR = ["DHA Karachi", "Clifton"];

// Content left side par hai, is liye desktop par map ko right side par focus karte hain.
// Mobile par map ek chhota card hai — padding kam.
function homePad(w: number) {
  if (w <= 768) return { paddingTopLeft: [28, 28] as [number, number], paddingBottomRight: [28, 28] as [number, number] };
  const left = w > 980 ? Math.round(w * 0.46) : 30;
  return { paddingTopLeft: [left, 110] as [number, number], paddingBottomRight: [60, 170] as [number, number] };
}

type Props = { active: string | null; onSelect: (name: string | null) => void };

export default function HeroMap({ active, onSelect }: Props) {
  const el = useRef<HTMLDivElement>(null);
  const map = useRef<LMap | null>(null);
  const markers = useRef<Record<string, Marker>>({});
  const home = useRef<LatLngBounds | null>(null);
  const selectRef = useRef(onSelect);
  useEffect(() => {
    selectRef.current = onSelect;
  }, [onSelect]);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const L = (await import("leaflet")).default;
      if (cancelled || !el.current || map.current) return;

      const m = L.map(el.current, {
        zoomControl: false,
        attributionControl: true,
        scrollWheelZoom: false,
        dragging: !L.Browser.mobile,
        zoomSnap: 0.25,
        minZoom: 9,
        maxZoom: 16,
      });
      map.current = m;
      m.attributionControl.setPrefix(false);

      // Esri Dark Gray (bina API key). Reference labels alag layer mein upar aate hain.
      const esri = "https://server.arcgisonline.com/ArcGIS/rest/services/Canvas";
      L.tileLayer(`${esri}/World_Dark_Gray_Base/MapServer/tile/{z}/{y}/{x}`, {
        maxZoom: 16,
        attribution: 'Tiles &copy; Esri, HERE, Garmin, &copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      }).addTo(m);

      home.current = L.latLngBounds(CORE.map((a) => [a.lat, a.lng] as [number, number]));
      m.fitBounds(home.current, { ...homePad(el.current?.clientWidth ?? 1200), animate: false });

      areas.forEach((a, i) => {
        const icon = L.divIcon({
          className: MAJOR.includes(a.name) ? "pin major" : "pin",
          html: `<span class="pin-inner" style="--d:${0.4 + i * 0.07}s"><span class="pin-dot"></span><span class="pin-label">${a.name}</span></span>`,
          iconSize: [0, 0],
        });
        const mk = L.marker([a.lat, a.lng], { icon, title: a.name, keyboard: true, riseOnHover: true }).addTo(m);
        mk.on("click", () => selectRef.current(a.name));
        markers.current[a.name] = mk;
      });
    })();
    return () => {
      cancelled = true;
      map.current?.remove();
      map.current = null;
      markers.current = {};
    };
  }, []);

  // Active area par fly karna
  useEffect(() => {
    const m = map.current;
    if (!m) return;
    Object.entries(markers.current).forEach(([name, mk]) => {
      const node = mk.getElement();
      node?.classList.toggle("is-active", name === active);
      if (name === active) mk.setZIndexOffset(1000);
      else mk.setZIndexOffset(0);
    });

    if (!active) {
      if (home.current) m.flyToBounds(home.current, { ...homePad(el.current?.clientWidth ?? 1200), duration: 1.4 });
      return;
    }
    const a = areas.find((x) => x.name === active);
    if (!a) return;
    const zoom = 14;
    // Pin ko content se hata kar right-center mein rakhna
    const w = el.current?.clientWidth ?? 1200;
    const shift = w > 980 ? homePad(w).paddingTopLeft[0] / 2 - 80 : 0;
    const pt = m.project([a.lat, a.lng], zoom).subtract([shift, 0]);
    m.flyTo(m.unproject(pt, zoom), zoom, { duration: 1.8, easeLinearity: 0.2 });
  }, [active]);

  return (
    <div className="hero-map" role="region" aria-label="Interactive map of the Karachi areas we serve">
      <div ref={el} className="hero-map-canvas" />
      <div className="map-zoom">
        <button type="button" aria-label="Zoom in" onClick={() => map.current?.zoomIn()}>+</button>
        <button type="button" aria-label="Zoom out" onClick={() => map.current?.zoomOut()}>−</button>
      </div>
    </div>
  );
}
