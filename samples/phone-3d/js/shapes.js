/* Small tools that build smooth shapes: an outline, a cross-section that runs around it, a lid. */
import { BufferGeometry, Float32BufferAttribute } from "./three.min.js";

/* a rounded rectangle with soft corners (they bend in slowly, like on a real phone) */
export function outline(w, h, r, n = 18) {
  const P = [], m = 2 / 2.5, x0 = w / 2 - r, y0 = h / 2 - r;
  for (let q = 0; q < 4; q++) {
    const [sx, sy, sw] = [[1, 1, 0], [-1, 1, 1], [-1, -1, 0], [1, -1, 1]][q];
    for (let i = 0; i <= n; i++) {
      const t = ((sw ? n - i : i) / n) * Math.PI * 0.5, c = Math.max(0, Math.cos(t)), s = Math.max(0, Math.sin(t));
      const nx = Math.pow(c, 2 - m), ny = Math.pow(s, 2 - m), l = Math.hypot(nx, ny);
      P.push({ x: sx * (x0 + r * Math.pow(c, m)), y: sy * (y0 + r * Math.pow(s, m)), nx: (sx * nx) / l, ny: (sy * ny) / l });
    }
  }
  return close(P);
}
/* a shape with flat sides and round corners: R = middle to corner, r = how round the corners are. sides = 0 is a circle */
export function polygon(sides, R, r = 0, n = 7) {
  const P = [];
  if (!sides) for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2; P.push({ x: Math.cos(a) * R, y: Math.sin(a) * R, nx: Math.cos(a), ny: Math.sin(a) }); }
  else for (let q = 0; q < sides; q++) { const a = Math.PI / 2 + (q * 2 * Math.PI) / sides, d = R - r / Math.cos(Math.PI / sides); for (let i = 0; i <= n; i++) { const b = a + (i / n - 0.5) * ((2 * Math.PI) / sides); P.push({ x: Math.cos(a) * d + Math.cos(b) * r, y: Math.sin(a) * d + Math.sin(b) * r, nx: Math.cos(b), ny: Math.sin(b) }); } }
  return close(P);
}
function close(P) { P.push({ ...P[0] }); let L = 0; P.forEach((p, i) => { if (i) L += Math.hypot(p.x - P[i - 1].x, p.y - P[i - 1].y); p.l = L; }); return P; }

export const geo = (pos, nor, uv, idx) => { const g = new BufferGeometry(); g.setAttribute("position", new Float32BufferAttribute(pos, 3)); g.setAttribute("normal", new Float32BufferAttribute(nor, 3)); g.setAttribute("uv", new Float32BufferAttribute(uv, 2)); g.setIndex(idx); return g; };
/* run a cross-section [inset, z] around the outline; edges between strips stay sharp, inside a strip they are smooth. Write it from the top down, or from the front to the back */
export function sweep(path, strips) {
  const pos = [], nor = [], uv = [], idx = [];
  strips.forEach((S) => {
    const base = pos.length / 3, m = S.length;
    path.forEach((p) => S.forEach(([i, z], j) => {
      const a = S[Math.max(0, j - 1)], b = S[Math.min(m - 1, j + 1)], no = -(b[1] - a[1]), nz = -(b[0] - a[0]), l = Math.hypot(no, nz) || 1;
      pos.push(p.x - p.nx * i, p.y - p.ny * i, z); nor.push((p.nx * no) / l, (p.ny * no) / l, nz / l); uv.push(p.l, z);
    }));
    for (let i = 0; i < path.length - 1; i++) for (let j = 0; j < m - 1; j++) { const a = base + i * m + j, d = a + m; idx.push(a, a + 1, d + 1, a, d + 1, d); }
  });
  return geo(pos, nor, uv, idx);
}
/* a flat lid on the outline, looking to the front (dir 1) or to the back (dir -1) */
export function cap(path, inset, z, dir, w, h) {
  const pos = [0, 0, z], nor = [0, 0, dir], uv = [0.5, 0.5], idx = [];
  path.forEach((p, i) => { const x = p.x - p.nx * inset, y = p.y - p.ny * inset; pos.push(x, y, z); nor.push(0, 0, dir); uv.push(x / w + 0.5, y / h + 0.5); if (i) dir > 0 ? idx.push(0, i, i + 1) : idx.push(0, i + 1, i); });
  return geo(pos, nor, uv, idx);
}
export function merge(list) {
  const pos = [], nor = [], uv = [], idx = [];
  list.forEach((g) => { const o = pos.length / 3, a = g.attributes; for (const x of a.position.array) pos.push(x); for (const x of a.normal.array) nor.push(x); if (a.uv) for (const x of a.uv.array) uv.push(x); else for (let i = 0; i < a.position.count; i++) uv.push(0, 0); if (g.index) for (const i of g.index.array) idx.push(i + o); else for (let i = 0; i < a.position.count; i++) idx.push(i + o); });
  return geo(pos, nor, uv, idx);
}
