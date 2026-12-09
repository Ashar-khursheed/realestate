"use client";
/* eslint-disable @next/next/no-img-element */

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";

type View = { s: number; x: number; y: number };

export default function MapViewer({ src, title }: { src: string; title: string }) {
  const stage = useRef<HTMLDivElement>(null);
  const root = useRef<HTMLDivElement>(null);
  const [nat, setNat] = useState<{ w: number; h: number } | null>(null);
  const [view, setView] = useState<View>({ s: 1, x: 0, y: 0 });
  const [box, setBox] = useState({ w: 1, h: 1 });
  const [animate, setAnimate] = useState(false);
  const fitOf = (n: { w: number; h: number } | null, b: { w: number; h: number }) => (n ? Math.min(b.w / n.w, b.h / n.h) * 0.94 : 1);
  // Image hydration se pehle cache se load ho sakti hai (onLoad miss) — ref callback dono case handle karta hai
  const markLoaded = useCallback((img: HTMLImageElement) => {
    setNat((cur) => cur ?? { w: img.naturalWidth || 2400, h: img.naturalHeight || 1600 });
  }, []);
  const imgRef = useCallback(
    (img: HTMLImageElement | null) => {
      if (img?.complete && img.naturalWidth) markLoaded(img);
    },
    [markLoaded]
  );
  const pointers = useRef(new Map<number, { x: number; y: number }>());
  const last = useRef<{ x: number; y: number; dist?: number } | null>(null);

  const clamp = useCallback(
    (v: View): View => {
      if (!nat) return v;
      const f = fitOf(nat, box);
      const s = Math.min(f * 12, Math.max(f * 0.8, v.s));
      const w = nat.w * s, h = nat.h * s;
      const x = w <= box.w ? (box.w - w) / 2 : Math.min(0, Math.max(box.w - w, v.x));
      const y = h <= box.h ? (box.h - h) / 2 : Math.min(0, Math.max(box.h - h, v.y));
      return { s, x, y };
    },
    [nat, box]
  );

  const fit = useCallback(() => {
    if (!nat || !stage.current) return;
    const w = stage.current.clientWidth, h = stage.current.clientHeight;
    const s = Math.min(w / nat.w, h / nat.h) * 0.94;

    setBox({ w, h });
    setView({ s, x: (w - nat.w * s) / 2, y: (h - nat.h * s) / 2 });
  }, [nat]);

  useEffect(() => {
    fit();
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
  }, [fit]);

  const zoomAt = useCallback(
    (factor: number, cx: number, cy: number, smooth = false) => {
      setAnimate(smooth);
      setView((v) => {
        const s = v.s * factor;
        return clamp({ s, x: cx - (cx - v.x) * (s / v.s), y: cy - (cy - v.y) * (s / v.s) });
      });
    },
    [clamp]
  );

  // Wheel zoom (non-passive taa ke page scroll na ho)
  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      const r = el.getBoundingClientRect();
      zoomAt(Math.exp(-e.deltaY * 0.0015), e.clientX - r.left, e.clientY - r.top);
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, [zoomAt]);

  const onDown = (e: React.PointerEvent) => {
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    last.current = null;
    setAnimate(false);
  };
  const onMove = (e: React.PointerEvent) => {
    if (!pointers.current.has(e.pointerId)) return;
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    const pts = [...pointers.current.values()];
    const r = stage.current!.getBoundingClientRect();
    const cx = pts.reduce((a, p) => a + p.x, 0) / pts.length - r.left;
    const cy = pts.reduce((a, p) => a + p.y, 0) / pts.length - r.top;
    const dist = pts.length > 1 ? Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y) : undefined;
    const prev = last.current;
    if (prev) {
      setView((v) => {
        let n = { ...v, x: v.x + (cx - prev.x), y: v.y + (cy - prev.y) };
        if (dist && prev.dist) {
          const f = dist / prev.dist;
          const s = n.s * f;
          n = { s, x: cx - (cx - n.x) * f, y: cy - (cy - n.y) * f };
        }
        return clamp(n);
      });
    }
    last.current = { x: cx, y: cy, dist };
  };
  const onUp = (e: React.PointerEvent) => {
    pointers.current.delete(e.pointerId);
    last.current = null;
  };
  const onDouble = (e: React.MouseEvent) => {
    const r = stage.current!.getBoundingClientRect();
    zoomAt(2, e.clientX - r.left, e.clientY - r.top, true);
  };

  const fullscreen = () => {
    if (document.fullscreenElement) document.exitFullscreen();
    else root.current?.requestFullscreen?.();
  };

  // Minimap ka viewport rectangle
  const mini = 170;
  const miniScale = nat ? mini / nat.w : 0;
  const rect = nat
    ? {
        left: Math.max(0, (-view.x / view.s) * miniScale),
        top: Math.max(0, (-view.y / view.s) * miniScale),
        width: Math.min(mini, (box.w / view.s) * miniScale),
        height: Math.min(nat.h * miniScale, (box.h / view.s) * miniScale),
      }
    : null;
  const zoomedIn = nat && view.s > fitOf(nat, box) * 1.05;

  const onMiniClick = (e: React.MouseEvent) => {
    if (!nat) return;
    const r = (e.currentTarget as HTMLElement).getBoundingClientRect();
    const ix = (e.clientX - r.left) / miniScale, iy = (e.clientY - r.top) / miniScale;
    setAnimate(true);
    setView((v) => clamp({ s: v.s, x: box.w / 2 - ix * v.s, y: box.h / 2 - iy * v.s }));
  };

  return (
    <div className="viewer" ref={root} data-lenis-prevent>
      <header className="viewer-bar">
        <Link href="/maps" className="viewer-back">← Maps</Link>
        <h1>{title}</h1>
        <a className="btn btn-primary sm" href={src} download>Download <span aria-hidden>↓</span></a>
      </header>

      <div
        ref={stage}
        className="viewer-stage"
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
        onDoubleClick={onDouble}
      >
        {!nat && <p className="viewer-loading">Loading the map…</p>}
        <img
          src={src}
          alt={title}
          draggable={false}
          ref={imgRef}
          onLoad={(e) => markLoaded(e.currentTarget)}
          className={animate ? "smooth" : ""}
          style={{
            width: nat?.w,
            height: nat?.h,
            opacity: nat ? 1 : 0,
            transform: `translate(${view.x}px, ${view.y}px) scale(${view.s})`,
          }}
        />
      </div>

      {nat && zoomedIn && rect && (
        <div className="viewer-mini" style={{ width: mini, height: nat.h * miniScale }} onClick={onMiniClick}>
          <img src={src} alt="" />
          <span style={rect} />
        </div>
      )}

      <div className="viewer-controls">
        <button type="button" aria-label="Zoom in" onClick={() => zoomAt(1.5, box.w / 2, box.h / 2, true)}>+</button>
        <button type="button" aria-label="Zoom out" onClick={() => zoomAt(1 / 1.5, box.w / 2, box.h / 2, true)}>−</button>
        <button type="button" aria-label="Reset" onClick={() => { setAnimate(true); fit(); }}>⟲</button>
        <button type="button" aria-label="Fullscreen" onClick={fullscreen}>⛶</button>
      </div>

      <p className="viewer-hint">Scroll or pinch to zoom, drag to move, double-click to zoom in</p>
    </div>
  );
}
