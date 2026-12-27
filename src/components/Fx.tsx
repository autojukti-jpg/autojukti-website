"use client";
import { useEffect, useRef } from "react";

/** Canvas scenes (cubes, grid, mosaic, sphere, warp). No 3D library. */
export type Scene = "cubes" | "grid" | "mosaic" | "sphere" | "warp";
type Ctx = CanvasRenderingContext2D;
type Draw = (c: Ctx, w: number, h: number, t: number, p: number) => void;

const rand = (seed: number) => () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
const PAL = [[50, 16, 128], [100, 24, 200], [35, 139, 255], [50, 217, 232]];
const rgb = (c: number[], k = 1, a = 1) =>
  `rgba(${Math.min(255, c[0] * k) | 0},${Math.min(255, c[1] * k) | 0},${Math.min(255, c[2] * k) | 0},${a})`;

let glowSprite: HTMLCanvasElement | null = null;
function glow(c: Ctx, x: number, y: number, r: number, a: number) {
  if (!glowSprite) {
    glowSprite = document.createElement("canvas");
    glowSprite.width = glowSprite.height = 128;
    const g = glowSprite.getContext("2d")!;
    const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
    gr.addColorStop(0, "rgba(160,225,255,.9)");
    gr.addColorStop(0.35, "rgba(35,139,255,.35)");
    gr.addColorStop(1, "rgba(35,139,255,0)");
    g.fillStyle = gr;
    g.fillRect(0, 0, 128, 128);
  }
  c.globalAlpha = a;
  c.drawImage(glowSprite, x - r, y - r, r * 2, r * 2);
  c.globalAlpha = 1;
}

const V = [[-1, -1, -1], [1, -1, -1], [1, 1, -1], [-1, 1, -1], [-1, -1, 1], [1, -1, 1], [1, 1, 1], [-1, 1, 1]];
const F: [number[], number[]][] = [
  [[0, 3, 2, 1], [0, 0, -1]], [[4, 5, 6, 7], [0, 0, 1]], [[0, 4, 7, 3], [-1, 0, 0]],
  [[1, 2, 6, 5], [1, 0, 0]], [[0, 1, 5, 4], [0, -1, 0]], [[3, 7, 6, 2], [0, 1, 0]],
];
function rot([x, y, z]: number[], a: number, b: number) {
  const x1 = x * Math.cos(a) + z * Math.sin(a), z1 = -x * Math.sin(a) + z * Math.cos(a);
  return [x1, y * Math.cos(b) - z1 * Math.sin(b), y * Math.sin(b) + z1 * Math.cos(b)];
}

function cubes(): Draw {
  const r = rand(11);
  const list = Array.from({ length: 74 }, () => {
    const u = r() * 2 - 1, th = r() * Math.PI * 2, d = Math.cbrt(r());
    const s = Math.sqrt(1 - u * u);
    return { p: [s * Math.cos(th) * d, u * d * 0.8, s * Math.sin(th) * d], size: 0.07 + r() * 0.09, a: r() * 6, b: r() * 6, v: (r() - 0.5) * 0.5, hot: r() < 0.3, col: PAL[1 + ((r() * 3) | 0)] };
  });
  return (c, w, h, t, p) => {
    // stacked layout: cluster sits above the headline; wide layout: on the right
    const small = w < 1024;
    const R = small ? Math.min(w * 0.3, 125) : Math.min(w * 0.19, 270);
    const cx = small ? w / 2 : w * 0.76, cy = small ? 185 : Math.min(h * 0.45, 420);
    const spread = 1 + p * 2.2;
    const items = list.slice(0, small ? 44 : 74).map((q) => ({ q, pos: rot(q.p.map((v) => v * spread), t * 0.12 + p * 1.6, 0.35 + Math.sin(t * 0.2) * 0.12) }));
    items.sort((a, b) => b.pos[2] - a.pos[2]);
    glow(c, cx, cy, R * 1.5, 0.45 * (1 - p * 0.5));
    for (const { q, pos } of items) {
      const persp = 3 / (3 + pos[2]);
      if (persp < 0) continue;
      const x = cx + pos[0] * R * persp, y = cy + pos[1] * R * persp + Math.sin(t + q.a) * 4;
      const s = q.size * R * persp;
      const verts = V.map((v) => rot(v, q.a + t * q.v, q.b + t * q.v * 0.6));
      for (const [ids, n] of F) {
        const nr = rot(n, q.a + t * q.v, q.b + t * q.v * 0.6);
        if (nr[2] >= 0) continue;
        const light = Math.max(0, -nr[0] * 0.35 - nr[1] * 0.75 - nr[2] * 0.4);
        c.beginPath();
        ids.forEach((i, k) => {
          const X = x + verts[i][0] * s, Y = y + verts[i][1] * s;
          if (k) c.lineTo(X, Y); else c.moveTo(X, Y);
        });
        c.closePath();
        const g = c.createLinearGradient(x - s, y - s, x + s, y + s);
        if (q.hot) { g.addColorStop(0, rgb([225, 245, 255], 0.7 + light)); g.addColorStop(1, rgb(q.col, 0.9 + light)); }
        else { g.addColorStop(0, rgb(q.col, 0.35 + light * 1.2)); g.addColorStop(1, rgb(PAL[0], 0.5 + light)); }
        c.fillStyle = g;
        c.fill();
        c.strokeStyle = "rgba(170,220,255,.22)";
        c.lineWidth = 1;
        c.stroke();
      }
      if (q.hot) { c.globalCompositeOperation = "lighter"; glow(c, x, y, s * 3, 0.4); c.globalCompositeOperation = "source-over"; }
    }
  };
}

function grid(): Draw {
  const r = rand(5);
  const N = 9;
  const cells = Array.from({ length: N * N }, () => ({ ph: r() * 6, hot: r() < 0.14 }));
  return (c, w, h, t, p) => {
    const s = Math.max(w / 11, 46), dx = s * 0.86, dy = s * 0.5, hx = dx * 0.76, hy = dy * 0.76;
    const cx = w / 2, cy = h / 2 - (N - 1) * dy + p * -40;
    const face = (pts: number[][], fill: string) => {
      c.beginPath();
      pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y)));
      c.closePath(); c.fillStyle = fill; c.fill();
      c.strokeStyle = "rgba(150,200,255,.2)"; c.stroke();
    };
    for (let sum = 0; sum <= 2 * (N - 1); sum++)
      for (let i = 0; i < N; i++) {
        const j = sum - i;
        if (j < 0 || j >= N) continue;
        const q = cells[i * N + j];
        const d = Math.hypot(i - 4, j - 4);
        const wave = Math.sin(t * 1.4 - d * 1.1 + p * 6);
        const lift = Math.max(0, wave) * s * 0.45;
        const x = cx + (i - j) * dx, y = cy + sum * dy - lift;
        const hot = d < 0.5 || (q.hot && Math.sin(t * 0.8 + q.ph) > 0.2);
        const tall = s * 1.3;
        face([[x - hx, y], [x, y + hy], [x, y + hy + tall], [x - hx, y + tall]], hot ? rgb([150, 215, 255], 0.9) : rgb(PAL[1], 0.55 + wave * 0.12));
        face([[x, y + hy], [x + hx, y], [x + hx, y + tall], [x, y + hy + tall]], hot ? rgb(PAL[2], 1.1) : rgb(PAL[0], 0.75));
        face([[x, y - hy], [x + hx, y], [x, y + hy], [x - hx, y]], hot ? "#e8faff" : rgb(PAL[2], 0.45 + Math.max(0, wave) * 0.5));
        if (hot) { c.globalCompositeOperation = "lighter"; glow(c, x, y, s * 1.6, d < 0.5 ? 0.8 : 0.35); c.globalCompositeOperation = "source-over"; }
      }
  };
}

function mosaic(): Draw {
  const r = rand(23);
  const cells = Array.from({ length: 1600 }, () => ({ ph: r() * 6.28, sp: 0.3 + r(), k: r() }));
  return (c, w, h, t, p) => {
    const s = Math.max(30, w / 24), cols = Math.ceil(w / s), rows = Math.ceil(h / s) + 2;
    const off = (p * s * 3) % s;
    for (let y = 0; y < rows; y++)
      for (let x = 0; x < cols; x++) {
        const q = cells[(x * 37 + y * 101) % cells.length];
        const v = (Math.sin(t * q.sp + q.ph + p * 9) + 1) / 2;
        const hot = q.k < 0.13 && v > 0.55;
        const X = x * s + s * 0.14, Y = y * s - off + s * 0.14 - s, side = s * 0.72;
        c.fillStyle = hot ? rgb([215, 242, 255], 1, v) : rgb(q.k > 0.6 ? PAL[2] : PAL[1], 1, 0.08 + v * 0.3 * q.k);
        c.fillRect(X, Y, side, side);
        if (hot && v > 0.85) { c.globalCompositeOperation = "lighter"; glow(c, X + side / 2, Y + side / 2, s * 1.3, 0.5); c.globalCompositeOperation = "source-over"; }
      }
  };
}

function sphere(): Draw {
  const N = 1500, ga = Math.PI * (3 - Math.sqrt(5));
  const pts = Array.from({ length: N }, (_, i) => {
    const y = 1 - (2 * (i + 0.5)) / N, rr = Math.sqrt(1 - y * y);
    return [Math.cos(ga * i) * rr, y, Math.sin(ga * i) * rr];
  });
  return (c, w, h, t) => {
    const R = Math.min(w * 0.46, h * 0.44), cx = w / 2, cy = h / 2;
    glow(c, cx, cy, R * 1.45, 0.35);
    c.fillStyle = "#08031f"; c.beginPath(); c.arc(cx, cy, R, 0, 7); c.fill();
    for (const p of pts) {
      const [x, y, z] = rot(p, t * 0.15, -0.35);
      const depth = (1 - z) / 2;
      c.fillStyle = rgb([140, 200, 255], 1, 0.08 + depth * 0.45);
      c.fillRect(cx + x * R, cy + y * R, 1.6, 1.6);
    }
    const g = c.createLinearGradient(cx - R, cy - R, cx + R, cy + R);
    g.addColorStop(0, "#e8faff"); g.addColorStop(0.3, "#238BFF"); g.addColorStop(0.65, "rgba(50,16,128,0)"); g.addColorStop(1, "#6418C8");
    c.strokeStyle = g;
    for (const [lw, a] of [[14, 0.18], [6, 0.4], [2, 1]]) {
      c.lineWidth = lw; c.globalAlpha = a; c.beginPath(); c.arc(cx, cy, R, 0, 7); c.stroke();
    }
    c.globalAlpha = 1;
  };
}

function warp(): Draw {
  const r = rand(41);
  const stars = Array.from({ length: 120 }, () => ({ a: r() * 6.28, d: r(), v: 0.04 + r() * 0.09, k: r() }));
  return (c, w, h, t, p) => {
    const cx = w / 2, cy = h * 0.42, R = Math.hypot(w, h) * 0.6;
    for (const s of stars) {
      const d = (s.d + t * s.v + p * 0.8) % 1;
      const a = d * d * R, b = a + d * d * 130;
      c.strokeStyle = rgb(s.k > 0.75 ? PAL[3] : s.k > 0.4 ? PAL[2] : [180, 160, 255], 1, d * 0.8);
      c.lineWidth = d * (s.k > 0.9 ? 4 : 1.6);
      c.beginPath();
      c.moveTo(cx + Math.cos(s.a) * a, cy + Math.sin(s.a) * a);
      c.lineTo(cx + Math.cos(s.a) * b, cy + Math.sin(s.a) * b);
      c.stroke();
    }
  };
}

const SCENES = { cubes, grid, mosaic, sphere, warp };

export default function Fx({ scene, className = "" }: { scene: Scene; className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const el = ref.current!, c = el.getContext("2d")!;
    const draw = SCENES[scene]();
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const touch = matchMedia("(pointer: coarse)").matches;
    const host = el.closest<HTMLElement>("[data-scene]") ?? el.parentElement!;
    let w = 0, h = 0, raf = 0, visible = false, t = 4, last = 0, scrolledAt = 0;
    const progress = () => {
      if (still) return 0;
      const b = host.getBoundingClientRect(), vh = innerHeight;
      // hero starts at 0; other scenes run from entering the screen to leaving it
      const p = host.dataset.scene === "top" ? -b.top / b.height : (vh - b.top) / (b.height + vh);
      return Math.max(0, Math.min(1, p));
    };
    const paint = () => { c.clearRect(0, 0, w, h); draw(c, w, h, t, progress()); };
    const size = () => {
      const dpr = Math.min(devicePixelRatio || 1, 1.5);
      w = el.clientWidth; h = el.clientHeight;
      el.width = w * dpr; el.height = h * dpr;
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
      paint();
    };
    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      if (now - last < 32) return; // ~30fps keeps low-end phones smooth
      // on phones the decorative motion pauses while the finger is scrolling
      if (touch && now - scrolledAt < 160) { last = now; return; }
      t += Math.min(0.05, (now - last) / 1000);
      last = now;
      paint();
    };
    const run = () => { cancelAnimationFrame(raf); if (visible && !still && !document.hidden) raf = requestAnimationFrame(loop); };
    const onScroll = () => (scrolledAt = performance.now());
    const ro = new ResizeObserver(size); ro.observe(el);
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; run(); }); io.observe(el);
    addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("visibilitychange", run);
    return () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); removeEventListener("scroll", onScroll); document.removeEventListener("visibilitychange", run); };
  }, [scene]);
  return <canvas ref={ref} aria-hidden="true" className={`pointer-events-none absolute inset-0 h-full w-full ${className}`} />;
}
