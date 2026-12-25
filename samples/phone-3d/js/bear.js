/* The polar bear in the story. In the corner he says a word where it helps: say(text) / hide(). At the win he jumps for joy on the button: win(text) / hide(). Tap him and he answers. */
import { actor, drawBear, fit, load } from "./bearkit.js";

export function createBear({ still }) {
  const box = document.getElementById("bear"), c = document.getElementById("bearc"), bub = document.getElementById("bub"), champ = document.getElementById("champ"), yes = document.getElementById("yes"), btn = document.getElementById("share");
  if (!box || !window.BD) return { ready() {}, say() {}, win() {}, hide() {}, frame() {} };
  const him = actor(); let hero = actor(), next = "cheer", on = "", text = "", t = 0, joy = 0, dip = 0, dv = 0, drawn = 0;
  c.addEventListener("click", () => { joy = 1.9; bub.textContent = "Join free. I'll see you there!"; });
  const show = (what, word) => { if (on === what && text === word) return; if (on !== what) { t = 0; drawn = 0; if (what === "win") { hero = actor(); next = "cheer"; dip = dv = 0; } } on = what; text = word; joy = 0; (what === "say" ? bub : yes).textContent = word; box.classList.toggle("on", what === "say"); champ.parentNode.classList.toggle("won", what === "win"); load(what === "win" ? "cheer" : "wave"); load("talk"); };
  return {
    ready() { load("cheer"); load("talk"); },                       // fetch his pictures before he is needed
    say(word) { show("say", word); }, win(word) { show("win", word); },
    hide() { if (!on) return; on = ""; box.classList.remove("on"); champ.parentNode.classList.remove("won"); btn.style.transform = ""; },
    frame(dt) {
      if (!on) return; t += dt; joy = Math.max(0, joy - dt); if (still && drawn++ > 40) return;
      if (on === "say") { const [g, w, h] = fit(c), H = h * 0.76; if (still) drawBear(g, "wave", 0.1, w / 2, h - 3, H); else him.draw(g, joy > 0 ? "cheer" : t < 1.9 ? "wave" : t < 5 ? "talk" : "idle", w / 2, h - 3, H, dt); return; }
      // the win: he drops in from above and jumps, and the button feels it every time he lands. After five jumps he waves
      const [g, w, h] = fit(champ), H = h * 0.62, inn = still ? 1 : Math.min(1, t / 0.34), y = h - 4 - (1 - inn * inn) * h * 1.1, b = hero.u, was = hero.now;
      if (still) { drawBear(g, "cheer", 0.44, w / 2, y, H); return; }
      if (hero.now === "cheer" && hero.loops >= 5) next = "wave"; else if (hero.now === "wave" && hero.loops >= 2) next = "cheer"; dv += (-dip * 420 - dv * 15) * dt; dip += dv * dt; btn.style.transform = Math.abs(dip) > 0.05 ? `translateY(${dip.toFixed(2)}px)` : "";
      hero.draw(g, next, w / 2, y + dip, H, dt); if (was === "cheer" && hero.now === "cheer" && b % 1 < 0.71 && hero.u % 1 >= 0.71) dv += 150;
    }
  };
}
