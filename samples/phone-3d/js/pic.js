/* A picture that is unpacked in the background before anybody draws it, so the page never waits for one. Draw .bit (null = not ready yet).
   lazy: only fetch it; unpack() makes it ready, drop() gives the memory back (for the many pictures of the film). */
const bits = !!window.createImageBitmap, off = bits && !!window.fetch && !("GestureEvent" in window);          // Safari unpacks an <img> in the background (img.decode), the others a file
export function pic(src, lazy = false) {
  let file = null, img = null, busy = null;
  const p = {
    bit: null, ok: false, bad: false,
    unpack() {
      if (p.bit || !p.ok) return Promise.resolve(p); if (busy) return busy;
      busy = (file ? createImageBitmap(file) : (img.decode ? img.decode() : Promise.resolve()).then(() => (bits ? createImageBitmap(img) : img))).then((b) => { p.bit = b; busy = null; return p; }, () => { p.bit = img; busy = null; return p; }); return busy;
    },
    drop() { if (p.bit && p.bit.close) p.bit.close(); p.bit = null; }
  };
  const old = () => new Promise((yes) => { img = new Image(); img.decoding = "async"; img.onload = () => { p.ok = true; yes(); }; img.onerror = () => { p.bad = true; yes(); }; img.src = src; });
  p.done = (off ? fetch(src).then((r) => { if (!r.ok) throw 0; return r.blob(); }).then((b) => { file = b; p.ok = true; }).catch(old) : old()).then(() => (lazy || p.bad ? p : p.unpack()));
  return p;
}
