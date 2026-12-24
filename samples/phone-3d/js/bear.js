/* Ice's polar bear, small, in the corner. He shows up where a friendly word helps: say(text) / hide(). Tap him and he answers. */
export function createBear({ dir, still }) {
  const box = document.getElementById("bear"), c = document.getElementById("bearc"), bub = document.getElementById("bub"), D = window.BD;
  if (!box || !D) return { say() {}, hide() {}, frame() {} };
  const g = c.getContext("2d"), dpr = Math.min(2, devicePixelRatio || 1); c.width = 84 * dpr; c.height = 118 * dpr;
  const atlas = [], N = {}; for (const m of ["idle", "happy", "hello"]) { let i = 0; while (D.f[m + i]) i++; N[m] = i; }
  const need = (i) => { if (!atlas[i]) { const im = new Image(); atlas[i] = { im, ok: false }; im.onload = () => (atlas[i].ok = true); im.src = dir + D.atlas[i]; } return atlas[i]; };
  let mode = "hello", f = 0, acc = 0, on = false, text = "", last = "";
  c.addEventListener("click", () => { mode = "happy"; f = 0; bub.textContent = "Join free. I'll see you there!"; });
  return {
    say(t) { if (on && t === text) return; if (!on) { mode = "hello"; f = 0; } else { mode = "happy"; f = 0; } on = true; text = t; bub.textContent = t; box.classList.add("on"); need(0); need(1); },
    hide() { if (on) { on = false; box.classList.remove("on"); } },
    frame(dt) {
      if (!on) return; acc += dt; const fps = mode === "idle" ? 10 : 12;
      while (acc > 1 / fps) { acc -= 1 / fps; if (still) break; if (++f >= N[mode]) { f = 0; mode = "idle"; } }
      const key = mode + f, d = D.f[key] || D.f.idle0, a = need(d[0]); if (key === last || !a.ok) return; last = key;
      const k = (c.height * 0.94) / 160; g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, c.width, c.height); g.translate(c.width / 2, c.height - 2); g.drawImage(a.im, d[1], d[2], d[3], d[4], -d[5] * k, -d[6] * k, d[3] * k, d[4] * k);
    }
  };
}
