/**
 * Deterministic radar label placement: rewrites angleOff / labelDx / labelDy
 * (and re-wraps nameLines, keeping the same words) of the area radar JSONs.
 * Names, codes, sectors, rings and TRL are never touched. Same approach as
 * vigilancia-electronica/scripts/sync-electronica-sheet.ts, generalised to any
 * number of sectors and any ring radii. Electronica is the reference look and
 * is deliberately not listed.
 *
 * Usage:  npx tsx scripts/layout-radar.ts
 */
import * as fs from "node:fs";
import * as path from "node:path";

const FILES = ["ceet-electricidad", "ceet-telecom", "ceet-teleinformatica"];

const CHAR_W = 5.1; // average glyph width of the 9.5px label font
const LINE_H = 11.4; // 1.2em, as in RadarChart

interface Box { x0: number; y0: number; x1: number; y1: number }
type Seg = [number, number, number, number];
interface Item { id: string; name: string; nameLines?: string[]; sectorId: string; ringId: string; angleOff: number; labelDx?: number; labelDy?: number }
interface Schema {
  rings: { id: string; label: string; order: number; outerRadius: number }[];
  sectors: { id: string; label: string; shortLabel?: string; labelLines?: string[]; startAngle: number }[];
  items: Item[];
  layout: { centerX: number; centerY: number; viewBoxWidth: number };
}
interface Placed {
  item: number; angleOff: number; dx: number; dy: number; lines: string[];
  dot: { x: number; y: number }; dotBox: Box; label: Box; hit: Box; leader: Seg | null;
}

function wrap(words: string[], max: number): string[] {
  const lines: string[] = [];
  for (const word of words) {
    const last = lines[lines.length - 1];
    if (last !== undefined && last.length + word.length + 1 <= max) lines[lines.length - 1] = `${last} ${word}`;
    else lines.push(word);
  }
  return lines;
}

function overlap(a: Box, b: Box, pad = 0): number {
  const w = Math.min(a.x1, b.x1) - Math.max(a.x0, b.x0) + pad;
  const h = Math.min(a.y1, b.y1) - Math.max(a.y0, b.y0) + pad;
  return w > 0 && h > 0 ? w * h : 0;
}

function segCross(a: Seg, b: Seg): boolean {
  const d = (s: Seg, x: number, y: number) => (s[2] - s[0]) * (y - s[1]) - (s[3] - s[1]) * (x - s[0]);
  return d(a, b[0], b[1]) * d(a, b[2], b[3]) < 0 && d(b, a[0], a[1]) * d(b, a[2], a[3]) < 0;
}

/** Liang–Barsky: does the segment pass through the box? */
function segHitsBox(s: Seg, b: Box): boolean {
  let t0 = 0;
  let t1 = 1;
  const dx = s[2] - s[0];
  const dy = s[3] - s[1];
  for (const [p, q] of [[-dx, s[0] - b.x0], [dx, b.x1 - s[0]], [-dy, s[1] - b.y0], [dy, b.y1 - s[1]]]) {
    if (p === 0) { if (q < 0) return false; continue; }
    const t = q / p;
    if (p < 0) t0 = Math.max(t0, t);
    else t1 = Math.min(t1, t);
    if (t0 > t1) return false;
  }
  return true;
}

function layout(schema: Schema) {
  const { centerX: cx, centerY: cy, viewBoxWidth } = schema.layout;
  const rings = [...schema.rings].sort((a, b) => a.order - b.order);
  const outer = rings[rings.length - 1].outerRadius;
  const width = 360 / schema.sectors.length;

  // Fixed obstacles: ring captions on the top axis and the sector titles (mirrors RadarChart).
  const fixed: Box[] = rings.map((r) => {
    const half = r.label.length * 5.8;
    return { x0: cx - half, x1: cx + half, y0: cy - r.outerRadius + 5, y1: cy - r.outerRadius + 22 };
  });
  for (const s of schema.sectors) {
    const a = ((s.startAngle + width / 2) * Math.PI) / 180;
    let x = cx + (outer + 30) * Math.cos(a);
    let y = cy + (outer + 30) * Math.sin(a);
    const lines = s.labelLines ?? [s.shortLabel ?? s.label];
    if (Math.abs(x - cx) <= 60 && y < cy) y = Math.min(y, cy - outer - 8 - (lines.length - 1) * 14.4);
    if (x > cx + 60) x += 60;
    else if (x < cx - 60) x -= 60;
    const half = (Math.max(...lines.map((l) => l.length)) * 7) / 2;
    fixed.push({ x0: x - half, x1: x + half, y0: y - 12, y1: y + (lines.length - 1) * 14.4 + 4 });
  }

  // RadarChart renders by sector, then ring: later groups sit on top of earlier ones.
  const order = schema.items.map((it) =>
    schema.sectors.findIndex((s) => s.id === it.sectorId) * 100 + rings.findIndex((r) => r.id === it.ringId),
  );

  const wraps = schema.items.map((it) => {
    const current = (it.nameLines ?? [it.name]).filter(Boolean);
    const words = current.join(" ").split(/\s+/);
    const options = [current, wrap(words, 24), wrap(words, 30), wrap(words, 36)];
    return [...new Map(options.map((o) => [o.join("\n"), o])).values()];
  });

  function geometry(item: number, angleOff: number, dx: number, dy: number, lines: string[]): Placed {
    const it = schema.items[item];
    const sector = schema.sectors.find((s) => s.id === it.sectorId)!;
    const ring = rings.findIndex((r) => r.id === it.ringId);
    const radius = ring === 0 ? rings[0].outerRadius * 0.55 : (rings[ring - 1].outerRadius + rings[ring].outerRadius) / 2;
    const a = ((sector.startAngle + width / 2 + angleOff) * Math.PI) / 180;
    const dot = { x: cx + radius * Math.cos(a), y: cy + radius * Math.sin(a) };
    const longest = Math.max(...lines.map((l) => l.length));
    const half = (longest * CHAR_W) / 2;
    const label = { x0: dot.x + dx - half, x1: dot.x + dx + half, y0: dot.y + dy - 9, y1: dot.y + dy - 9 + lines.length * LINE_H };
    const hw = Math.min(150, Math.max(28, longest * 9.5 * 0.62)) / 2;
    const hit = { x0: dot.x - hw, x1: dot.x + hw, y0: dot.y - 10, y1: Math.max(dot.y + 10, dot.y + dy + lines.length * 9.5 * 1.3 + 4) };
    const showLeader = Math.abs(dx) > 24 || dy < 0 || dy > 34;
    const ly = dy < 0 ? dot.y + dy + (lines.length - 1) * LINE_H + 3 : dot.y + dy - 10.5;
    return {
      item, angleOff, dx, dy, lines, dot, label, hit,
      dotBox: { x0: dot.x - 7, x1: dot.x + 7, y0: dot.y - 7, y1: dot.y + 7 },
      leader: showLeader ? [dot.x, dot.y, dot.x + dx, ly] : null,
    };
  }

  /** Penalty of `a` on its own: obstacles, own dot and leader, wedge, compactness. */
  function own(a: Placed): number {
    const it = schema.items[a.item];
    const sector = schema.sectors.find((s) => s.id === it.sectorId)!;
    let c = 0;
    for (const f of fixed) {
      c += overlap(a.label, f, 3) * 20;
      if (overlap(a.dotBox, f)) c += 2000;
      if (a.leader && segHitsBox(a.leader, f)) c += 600;
    }
    c += overlap(a.label, a.dotBox, 2) * 60;
    // a leader that enters its own label strikes through the text
    if (a.leader && segHitsBox(a.leader, { x0: a.label.x0 + 1, x1: a.label.x1 - 1, y0: a.label.y0 + 2, y1: a.label.y1 - 2 })) c += 900;
    if (a.label.x0 < 10 || a.label.x1 > viewBoxWidth - 10) c += 5000;
    // keep the label centre inside its own sector wedge and inside the circle
    const mx = (a.label.x0 + a.label.x1) / 2 - cx;
    const my = (a.label.y0 + a.label.y1) / 2 - cy;
    const rel = ((((Math.atan2(my, mx) * 180) / Math.PI - sector.startAngle) % 360) + 360) % 360;
    if (rel > width) c += 120;
    if (Math.hypot(mx, my) > outer) c += 100;
    // short, nearby, unwrapped-as-little-as-possible labels read best
    const gapX = Math.max(0, a.label.x0 - a.dot.x, a.dot.x - a.label.x1);
    const gapY = Math.max(0, a.label.y0 - a.dot.y, a.dot.y - a.label.y1);
    c += Math.hypot(gapX, gapY) * 2 + (a.leader ? 25 + Math.hypot(a.dx, a.dy) * 0.5 : 0);
    return c + Math.abs(a.angleOff) * 0.1 + a.lines.length * 8;
  }

  function pair(a: Placed, o: Placed): number {
    let c = overlap(a.label, o.label, 4) * 20;
    c += (overlap(a.label, o.dotBox, 3) + overlap(o.label, a.dotBox, 3)) * 60;
    c += overlap(a.dotBox, o.dotBox, 6) * 60;
    // the hit area of the group painted on top must not cover the other dot
    const [under, over] = order[a.item] < order[o.item] || (order[a.item] === order[o.item] && a.item < o.item) ? [a, o] : [o, a];
    if (overlap(over.hit, { x0: under.dot.x - 2, x1: under.dot.x + 2, y0: under.dot.y - 2, y1: under.dot.y + 2 })) c += 3000;
    if (a.leader && o.leader && segCross(a.leader, o.leader)) c += 900;
    if (a.leader && segHitsBox(a.leader, o.label)) c += 900;
    if (o.leader && segHitsBox(o.leader, a.label)) c += 900;
    if (a.leader && segHitsBox(a.leader, o.dotBox)) c += 900;
    if (o.leader && segHitsBox(o.leader, a.dotBox)) c += 900;
    return c;
  }

  const limit = Math.floor(width / 2 - 6);
  const angles: number[] = [];
  for (let a = -limit; a <= limit; a += 2) angles.push(a);
  const dxs = [0];
  for (const v of [20, 34, 48, 62, 76, 90, 105, 125, 150]) dxs.push(-v, v);
  const dys = [16, 22, 30, 40, 52, 66, 80, 4, -8, -16, -24, -34, -46, -58, -72, -86];

  const cost = (cand: Placed, placed: Placed[], skip: number, best: number) => {
    let c = own(cand);
    for (let i = 0; i < placed.length && c < best; i++) if (i !== skip) c += pair(cand, placed[i]);
    return c;
  };
  const total = (placed: Placed[]) =>
    placed.reduce((sum, p, i) => sum + own(p) + placed.slice(i + 1).reduce((s, o) => s + pair(p, o), 0), 0);

  // Seeded generator: the restarts are reproducible, so is the output.
  let seed = 7;
  const random = () => (seed = (seed * 48271) % 2147483647) / 2147483647;

  function descend(placed: Placed[]) {
    for (let sweep = 0; sweep < 10; sweep++) {
      let improved = false;
      for (let k = 0; k < placed.length; k++) {
        let best = placed[k];
        let bestCost = cost(best, placed, k, Infinity);
        for (const lines of wraps[k])
          for (const angle of angles)
            for (const dx of dxs)
              for (const dy of dys) {
                const cand = geometry(k, angle, dx, dy, lines);
                const c = cost(cand, placed, k, bestCost);
                if (c < bestCost - 1e-9) { best = cand; bestCost = c; }
              }
        if (best !== placed[k]) { placed[k] = best; improved = true; }
      }
      if (!improved) break;
    }
  }

  // Start from a neutral spread, then perturb the worst labels and their neighbours.
  const start = schema.items.map((_, i) => geometry(i, 0, 0, 16, wraps[i][0]));
  descend(start);
  let best = start;
  let bestTotal = total(best);
  for (let round = 0; round < 60; round++) {
    const next = [...best];
    const bad = next
      .map((p, i) => ({ i, c: cost(p, next, i, Infinity) * (0.3 + random()) }))
      .sort((a, b) => b.c - a.c)[0].i;
    const center = next[bad].dot;
    next.forEach((p, i) => {
      if (i === bad || Math.hypot(p.dot.x - center.x, p.dot.y - center.y) < 130) {
        const pick = <T>(list: T[]) => list[Math.floor(random() * list.length)];
        next[i] = geometry(i, pick(angles), pick(dxs), pick(dys), pick(wraps[i]));
      }
    });
    descend(next);
    const t = total(next);
    if (t < bestTotal) { best = next; bestTotal = t; }
  }
  return best;
}

for (const name of FILES) {
  const file = path.resolve("public/data", `${name}.json`);
  const schema = JSON.parse(fs.readFileSync(file, "utf8")) as Schema;
  for (const p of layout(schema)) {
    const item = schema.items[p.item];
    item.angleOff = p.angleOff;
    item.nameLines = p.lines;
    delete item.labelDx;
    delete item.labelDy;
    if (p.dx) item.labelDx = p.dx;
    if (p.dy !== 16) item.labelDy = p.dy;
  }
  fs.writeFileSync(file, `${JSON.stringify(schema, null, 2)}\n`);
  console.log(`laid out ${name}: ${schema.items.length} items`);
}
