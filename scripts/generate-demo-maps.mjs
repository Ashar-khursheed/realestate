// Demo plot-layout maps generate karta hai: node scripts/generate-demo-maps.mjs
// Asli maps milne par public/maps/ mein apni files rakhein aur src/lib/site.ts mein "file" badal dein.
import { mkdirSync, writeFileSync } from "node:fs";

const docs = [
  ["dha-phase-1-7", "PHASE 1 TO 7", "DHA KARACHI"],
  ["dha-phase-5-6", "PHASE 5 & 6", "DHA KARACHI"],
  ["dha-commercial", "COMMERCIAL AREAS", "DHA KARACHI"],
  ["dha-city", "SECTORS OVERVIEW", "DHA CITY"],
  ["bahria-precincts-1-19", "PRECINCTS 1 TO 19", "BAHRIA TOWN"],
  ["bahria-sports-city", "SPORTS CITY", "BAHRIA TOWN"],
  ["bahria-paradise", "PRECINCTS 51 TO 58", "BAHRIA PARADISE"],
  ["clifton-blocks", "BLOCKS OVERVIEW", "CLIFTON"],
  ["civil-lines", "CIVIL LINES", "KARACHI"],
  ["frere-town", "FRERE TOWN", "KARACHI"],
  ["bath-island", "BATH ISLAND", "KARACHI"],
];

const W = 2400, H = 1600;
const palette = ["#f6d7a7", "#f3b4b4", "#c9d8f2", "#d6c4ee", "#fbe7a1", "#f7c6a3", "#cfe8c4", "#e9d6c4"];

function rng(seed) {
  let s = [...seed].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7);
  return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 2 ** 32);
}

function build(slug, title, sub) {
  const r = rng(slug);
  const out = [];
  out.push(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" font-family="Arial, sans-serif">`);
  out.push(`<rect width="${W}" height="${H}" fill="#fbfaf6"/>`);
  // sea / creek edge
  if (r() > 0.4) out.push(`<path d="M0 ${H} L0 ${H - 260} C600 ${H - 360} 1200 ${H - 180} ${W} ${H - 420} L${W} ${H}Z" fill="#bfe1f2"/>`);

  const cols = 7 + Math.floor(r() * 4), rows = 5 + Math.floor(r() * 3);
  const mx = 140, my = 220, road = 34;
  const bw = (W - mx * 2) / cols, bh = (H - my - 200) / rows;
  for (let c = 0; c < cols; c++) {
    for (let rr = 0; rr < rows; rr++) {
      const x = mx + c * bw + road / 2, y = my + rr * bh + road / 2;
      const w = bw - road, h = bh - road;
      const kind = r();
      if (kind < 0.12) {
        out.push(`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="#a9d98f"/>`);
        out.push(`<circle cx="${x + w / 2}" cy="${y + h / 2}" r="${Math.min(w, h) / 4}" fill="#8cc874"/>`);
        out.push(`<text x="${x + w / 2}" y="${y + h / 2 + 8}" font-size="22" text-anchor="middle" fill="#2f6b23">PARK</text>`);
        continue;
      }
      const fill = palette[Math.floor(r() * palette.length)];
      out.push(`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" stroke="#9a8f80" stroke-width="2"/>`);
      const pc = 4 + Math.floor(r() * 4), pr = 2;
      const pw = w / pc, ph = h / pr;
      let n = 1 + Math.floor(r() * 80);
      for (let i = 0; i < pc; i++)
        for (let j = 0; j < pr; j++) {
          const px = x + i * pw, py = y + j * ph;
          const hot = r() < 0.05;
          out.push(`<rect x="${px + 2}" y="${py + 2}" width="${pw - 4}" height="${ph - 4}" fill="${hot ? "#e53935" : "none"}" fill-opacity="${hot ? 0.75 : 0}" stroke="#7d7364" stroke-width="1"/>`);
          out.push(`<text x="${px + pw / 2}" y="${py + ph / 2 + 5}" font-size="13" text-anchor="middle" fill="#4a4237">${n++}</text>`);
        }
    }
  }
  // main roads
  for (let c = 1; c < cols; c += 3) out.push(`<rect x="${mx + c * bw - 9}" y="${my - 20}" width="18" height="${H - my - 160}" fill="#e2d9c8"/>`);
  out.push(`<rect x="${mx - 20}" y="${my + Math.floor(rows / 2) * bh - 9}" width="${W - mx * 2 + 40}" height="18" fill="#e2d9c8"/>`);
  // title block
  out.push(`<rect x="${W / 2 - 420}" y="40" width="840" height="140" rx="14" fill="#fff" stroke="#1f2c40" stroke-width="4"/>`);
  out.push(`<text x="${W / 2}" y="110" font-size="64" font-weight="700" text-anchor="middle" fill="#1f2c40">${title}</text>`);
  out.push(`<text x="${W / 2}" y="158" font-size="34" font-weight="700" text-anchor="middle" fill="#c62828">${sub}</text>`);
  out.push(`<text x="${W - 40}" y="${H - 30}" font-size="26" text-anchor="end" fill="#6b6b6b">DEMO MAP — replace with your own file</text>`);
  // compass
  out.push(`<g transform="translate(${W - 140} 300)"><circle r="60" fill="#fff" stroke="#1f2c40" stroke-width="3"/><path d="M0 -50 L14 0 L0 50 L-14 0Z" fill="#1f2c40"/><text y="-66" font-size="26" text-anchor="middle" font-weight="700">N</text></g>`);
  out.push(`</svg>`);
  return out.join("\n");
}

mkdirSync("public/maps", { recursive: true });
for (const [slug, title, sub] of docs) writeFileSync(`public/maps/${slug}.svg`, build(slug, title, sub));
console.log(`Generated ${docs.length} demo maps in public/maps/`);
