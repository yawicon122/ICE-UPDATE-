/* Flat paper money and gold coins, for the places without 3D: the film for old phones, and the advert. The notes are Ice Update's own (img/note.webp), the coins are Ice's gold coin (img/film/coin.webp). */
const R = Math.random, pic = (src) => { const i = new Image(); i.decoding = "async"; i.src = src; return i; }, ok = (i) => !!i && i.complete && i.naturalWidth > 0;
export function createMoney(img) {
  const C = [], N = []; let coin = null, note = null, paper = null;
  const me = {
    get busy() { return C.length + N.length > 0; },
    load() { if (!coin) { coin = pic(img + "film/coin.webp"); note = pic(img + "note.webp"); } },
    /* n coins jump up from x, y. W, H: how big the place is */
    toss(x, y, n, W, H, { size = 1, wide = 1, up = 1 } = {}) { me.load(); for (let i = 0; i < n; i++) C.push({ x: x + (R() - 0.5) * 50 * wide, y, u: (R() - 0.5) * W * 1.1 * wide, v: -H * (0.55 + 0.75 * R()) * up, g: H * 1.5 * up, r: R() * 6.28, w: (R() - 0.5) * 9, q: R() * 6.28, k: 5 + R() * 9, s: W * (0.028 + 0.022 * R()) * size, t: -R() * 0.12, d: 2.4 }); },
    /* n notes fall from the sky; again = they start over when they are gone (coins: how many gold coins fall with them) */
    rain(n, W, H, { size = 1, again = false, slow = 1, coins = 0, spread = 0.7 } = {}) {
      me.load(); for (let i = 0; i < n; i++) N.push({ x: R() * W, y: -40 - R() * H * spread, v: H * (0.18 + 0.14 * R()) * slow, a: (R() - 0.5) * 1.6, b: R() * 6.28, wb: (3 + 4 * R()) * Math.sqrt(slow), f: R() * 6.28, s: Math.min(W, 560) * (0.19 + 0.10 * R()) * size, again });
      for (let i = 0; i < coins; i++) C.push({ x: R() * W, y: -20 - R() * H * spread, u: 0, v: H * (0.30 + 0.18 * R()) * slow, g: 0, r: R() * 6.28, w: (R() - 0.5) * 2, q: R() * 6.28, k: 2.5 + R() * 3, s: Math.min(W, 560) * (0.020 + 0.020 * R()) * size, t: 0, d: 1e9, again });
    },
    clear() { C.length = N.length = 0; },
    draw(g, dt, W, H) {
      if (N.length && !paper && ok(note)) { paper = document.createElement("canvas"); paper.width = 300; paper.height = 256; paper.getContext("2d").drawImage(note, 0, 0, 300, 256); }
      for (let i = N.length - 1; i >= 0; i--) {
        const c = N[i]; c.f += dt * 2.3; c.b += c.wb * dt; c.x += Math.cos(c.f) * 34 * dt; c.y += c.v * dt * (1 + 0.4 * Math.sin(c.b * 2)); if (c.y > H + 60) { if (c.again) { c.y = -50 - R() * 60; c.x = R() * W; } else { N.splice(i, 1); continue; } } if (!paper || c.y < -60) continue;
        const q = Math.cos(c.b), h = c.s * 0.426; g.save(); g.translate(c.x, c.y); g.rotate(c.a + Math.sin(c.f * 0.6) * 0.35); g.transform(1, 0.10 * Math.sin(c.f), 0.12 * Math.cos(c.f), Math.abs(q) < 0.06 ? 0.06 : q, 0, 0); g.drawImage(paper, 0, q > 0 ? 0 : 128, 300, 128, -c.s / 2, -h / 2, c.s, h); g.fillStyle = `rgba(6,10,24,${(0.12 + 0.42 * (1 - Math.abs(q))).toFixed(2)})`; g.fillRect(-c.s / 2, -h / 2, c.s, h); g.restore();
      }
      const cw = ok(coin) ? coin.naturalHeight : 0;
      for (let i = C.length - 1; i >= 0; i--) {
        const c = C[i]; c.t += dt; if (c.t > c.d || c.y > H + 60) { if (c.again) { c.y = -30 - R() * 60; c.x = R() * W; } else { C.splice(i, 1); continue; } } if (c.t < 0) continue; c.v += c.g * dt; c.x += c.u * dt; c.y += c.v * dt; c.r += c.w * dt; c.q += c.k * dt; if (!cw || c.y < -30) continue;
        const w = Math.max(0.1, Math.abs(Math.cos(c.q))), k8 = Math.floor(((((c.q / 6.2832) % 1) + 1) % 1) * 8); g.save(); g.translate(c.x, c.y); g.rotate(c.r); g.fillStyle = "#8f6118"; g.beginPath(); g.ellipse(c.s * 0.14 * Math.sin(c.q), 0, c.s * w, c.s, 0, 0, 7); g.fill(); g.drawImage(coin, k8 * cw, 0, cw, cw, -c.s * w, -c.s, c.s * 2 * w, c.s * 2); g.restore();
      }
    }
  };
  return me;
}
