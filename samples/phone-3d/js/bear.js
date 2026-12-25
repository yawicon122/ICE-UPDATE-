/* The polar bear in the story. In the corner he says a word where it helps: say(text) / hide(). At the win he jumps for joy on the button: win(text) / hide(). Tap him and he answers. */
import { actor, fit, load } from "./bearkit.js";

export function createBear({ still }) {
  const box = document.getElementById("bear"), c = document.getElementById("bearc"), bub = document.getElementById("bub"), champ = document.getElementById("champ"), yes = document.getElementById("yes"), btn = document.getElementById("share");
  if (!box || !window.BD) return { ready() {}, say() {}, win() {}, hide() {}, frame() {} };
  const him = actor(), hero = actor(); let on = "", text = "", t = 0, joy = 0, dip = 0, dv = 0, drawn = 0;
  c.addEventListener("click", () => { joy = 1.9; bub.textContent = "Join free. I'll see you there!"; });
  const show = (what, word) => { if (on === what && text === word) return; if (on !== what) { t = 0; drawn = 0; } on = what; text = word; joy = 0; (what === "say" ? bub : yes).textContent = word; box.classList.toggle("on", what === "say"); champ.parentNode.classList.toggle("won", what === "win"); load(what === "win" ? "cheer" : "wave"); load("talk"); };
  return {
    ready() { load("cheer"); load("talk"); },                       // fetch his pictures before he is needed
    say(word) { show("say", word); }, win(word) { show("win", word); },
    hide() { if (!on) return; on = ""; box.classList.remove("on"); champ.parentNode.classList.remove("won"); btn.style.transform = ""; },
    frame(dt) {
      if (!on) return; t += dt; joy = Math.max(0, joy - dt); if (still && drawn++ > 40) return;
      if (on === "say") { const [g, w, h] = fit(c); if (still) him(g, "wave", 0.1, w / 2, h - 3, h * 0.80, 9); else if (joy > 0) him(g, "cheer", (1.9 - joy) / 0.95, w / 2, h - 3, h * 0.70, dt); else if (t < 1.7) him(g, "wave", t / 1.7, w / 2, h - 3, h * 0.80, dt); else if (t < 4.4) him(g, "talk", t / 3, w / 2, h - 3, h * 0.80, dt); else him(g, "idle", t / 3.2, w / 2, h - 3, h * 0.80, dt); return; }
      // the win: he drops in from above, jumps, and the button feels it every time he lands
      const [g, w, h] = fit(champ), H = h * 0.66, n = Math.floor(t / 0.92), u = t / 0.92 - n, dance = still || n % 7 < 5, inn = Math.min(1, t / 0.34), y = h - 4 - (still ? 0 : (1 - inn * inn) * h * 1.1); dv += (-dip * 420 - dv * 15) * dt; if (dance && !still && u > 0.70 && u - dt / 0.92 <= 0.70) dv += 150; dip += dv * dt; btn.style.transform = Math.abs(dip) > 0.05 ? `translateY(${dip.toFixed(2)}px)` : "";
      if (still) hero(g, "cheer", 0.44, w / 2, y, H, 9); else if (dance) hero(g, "cheer", u, w / 2, y + dip, H, dt, { flip: n % 2 ? -1 : 1 }); else hero(g, "wave", (t - Math.floor(n / 7) * 0.92 * 7 - 0.92 * 5) / 1.84, w / 2, y + dip, H, dt);
    }
  };
}
