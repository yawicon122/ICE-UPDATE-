/* ---------- 4. build a candle (explorer from the live site) ---------- */
(function(){
  function $(id){ return document.getElementById(id); }
  var V = {o:40, h:82, l:22, c:68}, part = "";
  var PRESETS = { "Bullish":{o:35,h:82,l:28,c:72}, "Bearish":{o:70,h:78,l:22,c:30}, "Hammer":{o:68,h:72,l:20,c:71}, "Shooting star":{o:33,h:86,l:30,c:30}, "Doji":{o:50,h:80,l:20,c:51}, "Marubozu":{o:25,h:76,l:24,c:75} };
  var PART_TXT = {
    body: "<b>The body</b> is the distance between the open and the close. A big body means one side was clearly in control. A small body means buyers and sellers were close to balanced.",
    up: "<b>The upper wick</b> shows how high price travelled above the body before it was pushed back down. A long upper wick means higher prices were rejected.",
    low: "<b>The lower wick</b> shows how low price travelled below the body before it was pushed back up. A long lower wick means lower prices were rejected."
  };
  function norm(){ var top = Math.max(V.o,V.c), bot = Math.min(V.o,V.c); V.h = Math.max(V.h, top); V.l = Math.min(V.l, bot); }
  function describe(){
    var top = Math.max(V.o,V.c), bot = Math.min(V.o,V.c), rng = Math.max(1, V.h - V.l), body = top - bot, up = V.h - top, lo = bot - V.l;
    var b = Math.max(body, rng*.06), bull = V.c > V.o, bear = V.c < V.o, name;
    if (body/rng > .8 && up + lo <= rng*.12) name = "Marubozu shape (almost no wicks)";
    else if (lo >= 2*b && up <= b*.8 && body/rng < .4) name = "Hammer-type shape (long lower wick)";
    else if (up >= 2*b && lo <= b*.8 && body/rng < .4) name = "Shooting-star-type shape (long upper wick)";
    else if (body/rng < .1) name = "Doji shape (open and close almost equal)";
    else name = (bull ? "Bullish" : bear ? "Bearish" : "Neutral") + " candle";
    var t = [];
    if (bull) t.push("Price closed higher than it opened (" + V.o + " → " + V.c + "): buyers had the upper hand in this period.");
    else if (bear) t.push("Price closed lower than it opened (" + V.o + " → " + V.c + "): sellers had the upper hand in this period.");
    else t.push("Price closed exactly where it opened: neither side won this period.");
    if (lo > Math.max(body, rng*.25)) t.push("The long lower wick shows sellers pushed price down to " + V.l + ", but buyers brought it back up.");
    if (up > Math.max(body, rng*.25)) t.push("The long upper wick shows buyers pushed price up to " + V.h + ", but sellers brought it back down.");
    if (body/rng > .7 && up + lo < rng*.3) t.push("A big body with short wicks means one side dominated the whole period.");
    if (body/rng < .15) t.push("A tiny body shows indecision.");
    return {name:name, story:t.join(" ")};
  }
  function draw(){
    var svg = $("cxSvg"), Y = function(p){ return 14 + (100-p)*2.5; }, top = Math.max(V.o,V.c), bot = Math.min(V.o,V.c);
    var col = V.c > V.o ? "#3DFFB0" : V.c < V.o ? "#FF6A86" : "#D7E6FF", yb = Y(top), yt = Y(bot), bodyH = Math.max(3, yt - yb), cx = 76;
    var labs = [{t:"High " + V.h, y:Y(V.h)}, {t:"Open " + V.o, y:Y(V.o)}, {t:"Close " + V.c, y:Y(V.c)}, {t:"Low " + V.l, y:Y(V.l)}];
    var order = labs.slice().sort(function(a,b){ return a.y - b.y; }), pos = order.map(function(l){ return l.y; });
    for (var i = 1; i < pos.length; i++) if (pos[i] < pos[i-1] + 17) pos[i] = pos[i-1] + 17;
    var hl = function(p){ return part === p ? ' class="on"' : ""; };
    var g = '<line x1="8" x2="212" y1="' + Y(100) + '" y2="' + Y(100) + '" class="grid"/><line x1="8" x2="212" y1="' + Y(0) + '" y2="' + Y(0) + '" class="grid"/>';
    g += '<g' + hl("up") + '><line x1="' + cx + '" x2="' + cx + '" y1="' + Y(V.h) + '" y2="' + yb + '" stroke="' + col + '" stroke-width="4" stroke-linecap="round"/></g>';
    g += '<g' + hl("low") + '><line x1="' + cx + '" x2="' + cx + '" y1="' + yt + '" y2="' + Y(V.l) + '" stroke="' + col + '" stroke-width="4" stroke-linecap="round"/></g>';
    g += '<g' + hl("body") + '><rect x="' + (cx-28) + '" y="' + yb + '" width="56" height="' + bodyH + '" rx="4" fill="' + col + '" fill-opacity=".88" stroke="' + col + '" stroke-width="2"/></g>';
    g += '<rect class="hit" data-part="up" x="' + (cx-22) + '" y="' + (Y(V.h)-4) + '" width="44" height="' + Math.max(18, yb - Y(V.h) + 4) + '"/>';
    g += '<rect class="hit" data-part="low" x="' + (cx-22) + '" y="' + yt + '" width="44" height="' + Math.max(18, Y(V.l) - yt + 4) + '"/>';
    g += '<rect class="hit" data-part="body" x="' + (cx-28) + '" y="' + yb + '" width="56" height="' + bodyH + '"/>';
    order.forEach(function(l,k){ g += '<line x1="108" x2="128" y1="' + l.y + '" y2="' + pos[k] + '" class="lead"/><text x="132" y="' + (pos[k]+4) + '" class="lab">' + l.t + '</text>'; });
    svg.innerHTML = g;
    var d = describe(); $("cxName").textContent = d.name; $("cxStory").textContent = d.story;
    $("cxPart").innerHTML = part ? PART_TXT[part] : "Tap the body or a wick on the candle to see what it means.";
  }
  function sync(){ ["o","h","l","c"].forEach(function(k){ $("cx-" + k).value = V[k]; $("cxv-" + k).textContent = V[k]; }); }
  ["o","h","l","c"].forEach(function(k){ var r = $("cx-" + k); r.addEventListener("input", function(){ V[k] = +r.value; norm(); sync(); draw(); [].forEach.call(document.querySelectorAll("#cxPresets button"), function(x){ x.classList.remove("on"); }); }); });
  $("cxSvg").addEventListener("click", function(e){ var t = e.target.closest("[data-part]"); if (!t) return; part = t.getAttribute("data-part"); draw(); });
  var pr = $("cxPresets");
  Object.keys(PRESETS).forEach(function(n){
    var b = document.createElement("button"); b.type = "button"; b.textContent = n;
    b.addEventListener("click", function(){ V = JSON.parse(JSON.stringify(PRESETS[n])); part = ""; sync(); draw(); [].forEach.call(pr.children, function(x){ x.classList.toggle("on", x === b); }); });
    pr.appendChild(b);
  });
  sync(); draw();
})();
