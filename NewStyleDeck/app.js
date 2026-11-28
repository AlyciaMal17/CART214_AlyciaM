const decks = {
  "SEASONS": [
    ["SPRING","Fresh starts, light layers and soft energy","✿"],
    ["SUMMER","Sun-soaked, effortless and a little playful","☼"],
    ["FALL / AUTUMN","Layered textures, warm tones and cozy drama","🍂"],
    ["WINTER","Cold-weather styling with main-character energy","❄"]
  ],
  "CLOTHING": [
    ["OVERSIZED KNIT","A chunky sweater or relaxed cardigan","✳"],
    ["CROP TOP","A fitted or playful cropped top","♡"],
    ["GRAPHIC TEE","A tee with a statement print or message","✦"],
    ["BUTTON-UP","Style a crisp shirt your own way","▤"],
    ["WIDE-LEG JEANS","Build around a relaxed denim silhouette","〰"],
    ["MINI SKIRT","A mini skirt is the starting point","✧"],
    ["MAXI SKIRT","Go long, fluid or dramatic","〽"],
    ["CARGO PANTS","Utility details and relaxed proportions","▦"],
    ["LEATHER PANTS","Give the look a little edge","◒"],
    ["MINI DRESS","One piece, endless styling possibilities","♧"],
    ["MAXI DRESS","Make a long silhouette the main event","♢"],
    ["BODYSUIT","Build your look around a fitted base","♡"],
    ["LACE BODYSUIT","Mix delicate details with your own twist","✿"]
  ],
  "SHOES + ACCESSORIES": [
    ["KNEE-HIGH BOOTS","Let the shoes set the tone","♧"],
    ["STATEMENT SNEAKERS","Comfort, colour and a little attitude","✦"],
    ["STRAPPY HEELS","A dressier finish with personality","⌁"],
    ["BALLET FLATS","Soft, sweet or unexpectedly cool","♡"],
    ["OVERSIZED SUNGLASSES","The finishing touch does the talking","◉"],
    ["STATEMENT BAG","Build the outfit around one standout bag","▱"],
    ["GOLD JEWELLERY","Add a little shine and warmth","✧"],
    ["LAYERED BELTS","Play with shape and styling details","〰"],
    ["BIG EARRINGS","Make the accessories the main character","✳"]
  ],
  "COLOUR": [
    ["CHERRY RED","A bold pop that refuses to blend in","●"],
    ["BABY PINK","Soft, playful and unapologetically pretty","●"],
    ["CHOCOLATE BROWN","Warm, rich and easy to build around","●"],
    ["BABY BLUE","Cool, fresh and a little nostalgic","●"],
    ["BUTTER YELLOW","A sunny shade with a soft edge","●"],
    ["BURGUNDY + CREAM","A rich contrast with a softer balance","◐"],
    ["SAGE + BUTTER","Muted green meets a warm pastel","◐"],
    ["BLACK + SILVER","A sleek palette with a little shine","◐"],
    ["ORANGE + PINK","A loud colour clash, make it work","◐"],
    ["MONOCHROME","One colour family, different textures","◉"]
  ],
  "AESTHETIC": [
    ["Y2K","Playful nostalgia, statement details and early-2000s energy","✧"],
    ["COQUETTE","Bows, delicate details and romantic styling","♡"],
    ["STREETWEAR","Relaxed silhouettes, layers and confidence","✦"],
    ["VINTAGE","Give your outfit a story and a little history","❀"],
    ["MINIMALIST","Clean lines, thoughtful details and less noise","—"],
    ["GRUNGE","A little undone, layered and effortlessly cool","✖"],
    ["BOHEMIAN","Free-spirited shapes, textures and movement","☼"],
    ["OLD MONEY","Polished classics and understated styling","♜"],
    ["SPORTY CHIC","Athletic pieces with a styled-up twist","◉"],
    ["ROMANTIC","Soft shapes, pretty details and dreamy energy","✿"]
  ]
};


// ---- Icon family: drawn with p5 shapes on a 100x100 canvas, same stroke and fill rules for every icon ----
const INK = "#211d1c";
let iconInstances = [];
const tee = (p, y, h, d) => {
  p.quad(30, y, 14, y + 12, 16, y + 26 + d, 26, y + 28 + d); p.quad(70, y, 86, y + 12, 84, y + 26 + d, 74, y + 28 + d);
  p.rect(30, y, 40, h, 4); p.arc(50, y, 18, 12, 0, p.PI, p.OPEN);
};
const bodysuit = p => { p.beginShape(); p.vertex(34, 10); p.vertex(40, 10); p.vertex(42, 24); p.bezierVertex(46, 34, 54, 34, 58, 24); p.vertex(60, 10); p.vertex(66, 10); p.vertex(68, 34); p.bezierVertex(66, 46, 64, 52, 68, 60); p.bezierVertex(70, 68, 64, 74, 58, 82); p.vertex(42, 82); p.bezierVertex(36, 74, 30, 68, 32, 60); p.bezierVertex(36, 52, 34, 46, 32, 34); p.endShape(p.CLOSE); };
const dress = (p, hem, w) => { p.quad(38, 14, 62, 14, 60, 40, 40, 40); p.quad(40, 40, 60, 40, 50 + w, hem, 50 - w, hem); };
const dots = (p, pts, d) => pts.forEach(a => p.ellipse(a[0], a[1], d));
const ICONS = {
  "SPRING": p => { dots(p, [[50,28],[70,43],[62,66],[38,66],[30,43]], 24); p.ellipse(50, 50, 16); },
  "SUMMER": p => { for (let i = 0; i < 8; i++) { p.push(); p.translate(50, 50); p.rotate(i * p.QUARTER_PI); p.line(0, -26, 0, -40); p.pop(); } p.ellipse(50, 50, 32); },
  "FALL / AUTUMN": p => { p.push(); p.translate(50, 50); p.rotate(0.5); p.ellipse(0, -4, 38, 64); p.line(0, -30, 0, 46); p.pop(); },
  "WINTER": p => { for (let i = 0; i < 3; i++) { p.push(); p.translate(50, 50); p.rotate(i * p.PI / 3); p.line(0, -38, 0, 38); p.pop(); } },
  "OVERSIZED KNIT": p => { tee(p, 22, 56, 22); p.line(30, 70, 70, 70); },
  "CROP TOP": p => tee(p, 34, 26, 0),
  "GRAPHIC TEE": p => { tee(p, 22, 56, 0); p.rect(42, 46, 16, 14, 2); },
  "BUTTON-UP": p => { tee(p, 22, 56, 8); p.line(50, 34, 50, 78); dots(p, [[50,46],[50,58],[50,70]], 4); p.triangle(50, 34, 42, 22, 44, 36); p.triangle(50, 34, 58, 22, 56, 36); },
  "WIDE-LEG JEANS": p => { p.quad(32, 26, 50, 26, 46, 84, 14, 84); p.quad(50, 26, 68, 26, 86, 84, 54, 84); p.rect(32, 16, 36, 10, 2); },
  "MINI SKIRT": p => { p.quad(32, 30, 68, 30, 80, 68, 20, 68); p.rect(32, 22, 36, 8, 2); },
  "MAXI SKIRT": p => { p.quad(34, 24, 66, 24, 84, 88, 16, 88); p.rect(34, 16, 32, 8, 2); p.line(46, 24, 40, 88); p.line(56, 24, 62, 88); },
  "CARGO PANTS": p => { p.quad(32, 16, 50, 16, 47, 86, 30, 86); p.quad(50, 16, 68, 16, 70, 86, 53, 86); p.rect(32, 16, 36, 8, 2); p.rect(34, 48, 10, 12, 2); p.rect(56, 48, 10, 12, 2); },
  "LEATHER PANTS": p => { p.quad(34, 16, 50, 16, 48, 86, 36, 86); p.quad(50, 16, 66, 16, 64, 86, 52, 86); p.line(34, 26, 66, 26); p.line(50, 16, 50, 40); },
  "MINI DRESS": p => dress(p, 72, 26),
  "MAXI DRESS": p => dress(p, 90, 30),
  "BODYSUIT": p => bodysuit(p),
  "LACE BODYSUIT": p => { bodysuit(p); p.strokeWeight(2.5); [[42,42,46,52],[50,42,46,52],[50,42,54,52],[58,42,54,52],[46,52,42,62],[46,52,50,62],[54,52,50,62],[54,52,58,62],[42,62,46,72],[50,62,46,72],[50,62,54,72],[58,62,54,72]].forEach(l => p.line(l[0], l[1], l[2], l[3])); dots(p, [[42,42],[50,42],[58,42],[46,52],[54,52],[42,62],[50,62],[58,62],[46,72],[54,72]], 6); [44, 50, 56].forEach(x => p.arc(x, 82, 6, 6, 0, p.PI)); },
  "KNEE-HIGH BOOTS": p => { p.beginShape(); p.vertex(34, 10); p.vertex(60, 10); p.vertex(60, 54); p.bezierVertex(78, 56, 88, 62, 88, 72); p.vertex(88, 80); p.vertex(34, 80); p.endShape(p.CLOSE); p.rect(34, 80, 14, 8, 2); p.line(34, 24, 60, 24); },
  "STATEMENT SNEAKERS": p => { p.beginShape(); p.vertex(14, 44); p.vertex(34, 44); p.bezierVertex(42, 60, 60, 56, 70, 60); p.bezierVertex(86, 62, 90, 68, 90, 72); p.vertex(14, 72); p.endShape(p.CLOSE); p.rect(12, 72, 80, 10, 5); p.line(46, 54, 52, 48); p.line(52, 58, 58, 52); p.line(58, 62, 64, 56); },
  "STRAPPY HEELS": p => { p.quad(20, 54, 31, 58, 26, 88, 22, 88); p.beginShape(); p.vertex(18, 28); p.vertex(26, 58); p.bezierVertex(46, 66, 66, 72, 86, 72); p.bezierVertex(90, 68, 86, 62, 76, 60); p.bezierVertex(62, 56, 52, 44, 40, 36); p.bezierVertex(32, 34, 28, 26, 18, 28); p.endShape(p.CLOSE); p.line(46, 46, 52, 64); p.line(60, 54, 64, 68); },
  "BALLET FLATS": p => { p.beginShape(); p.vertex(14, 64); p.bezierVertex(20, 52, 34, 50, 44, 58); p.bezierVertex(60, 48, 82, 54, 88, 68); p.bezierVertex(88, 78, 60, 80, 14, 76); p.endShape(p.CLOSE); p.triangle(56, 52, 62, 58, 56, 62); p.triangle(68, 52, 62, 58, 68, 62); },
  "OVERSIZED SUNGLASSES": p => { p.rect(10, 38, 34, 26, 12); p.rect(56, 38, 34, 26, 12); p.line(44, 46, 56, 46); p.line(10, 42, 4, 34); p.line(90, 42, 96, 34); },
  "STATEMENT BAG": p => { p.noFill(); p.arc(50, 42, 30, 40, p.PI, p.TWO_PI); p.fill(p.bgc); p.rect(22, 42, 56, 38, 6); p.ellipse(50, 56, 7); },
  "GOLD JEWELLERY": p => { p.noFill(); p.arc(50, 22, 64, 76, 0, p.PI, p.OPEN); p.fill(p.bgc); p.ellipse(50, 72, 16); },
  "LAYERED BELTS": p => { p.rect(8, 34, 84, 12, 3); p.rect(8, 56, 84, 12, 3); p.rect(42, 28, 16, 24, 3); },
  "BIG EARRINGS": p => { p.line(32, 40, 32, 24); p.line(68, 40, 68, 24); p.ellipse(32, 56, 30); p.ellipse(68, 56, 30); },
  "CHERRY RED": p => { p.fill("#c8102e"); p.ellipse(50, 50, 64); },
  "BABY PINK": p => { p.fill("#f4b6c8"); p.ellipse(50, 50, 64); },
  "CHOCOLATE BROWN": p => { p.fill("#5a3825"); p.ellipse(50, 50, 64); },
  "BABY BLUE": p => { p.fill("#a7cdf0"); p.ellipse(50, 50, 64); },
  "BUTTER YELLOW": p => { p.fill("#f6e27f"); p.ellipse(50, 50, 64); },
  "BURGUNDY + CREAM": p => { p.fill("#6d263d"); p.ellipse(36, 50, 48); p.fill("#f5ecd7"); p.ellipse(64, 50, 48); },
  "SAGE + BUTTER": p => { p.fill("#a9bf9a"); p.ellipse(36, 50, 48); p.fill("#f6e27f"); p.ellipse(64, 50, 48); },
  "BLACK + SILVER": p => { p.fill("#1c1917"); p.ellipse(36, 50, 48); p.fill("#c4c7cc"); p.ellipse(64, 50, 48); },
  "ORANGE + PINK": p => { p.fill("#ff8a3d"); p.ellipse(36, 50, 48); p.fill("#ff7fa8"); p.ellipse(64, 50, 48); },
  "MONOCHROME": p => { p.fill("#d8d3cc"); p.ellipse(50, 50, 68); p.fill("#9b948c"); p.ellipse(50, 50, 44); p.fill("#4a4540"); p.ellipse(50, 50, 20); },
  "Y2K": p => { p.beginShape(); [[50,12],[58,42],[88,50],[58,58],[50,88],[42,58],[12,50],[42,42]].forEach(v => p.vertex(v[0], v[1])); p.endShape(p.CLOSE); },
  "COQUETTE": p => { p.line(46, 56, 36, 84); p.line(54, 56, 64, 84); p.triangle(50, 50, 16, 30, 16, 70); p.triangle(50, 50, 84, 30, 84, 70); p.ellipse(50, 50, 16); },
  "STREETWEAR": p => { p.ellipse(50, 22, 32, 26); p.quad(30, 28, 12, 40, 14, 76, 26, 76); p.quad(70, 28, 88, 40, 86, 76, 74, 76); p.rect(30, 28, 40, 52, 4); p.arc(50, 28, 18, 16, 0, p.PI, p.OPEN); p.line(45, 38, 45, 50); p.line(55, 38, 55, 50); p.rect(37, 56, 26, 14, 3); },
  "VINTAGE": p => { p.ellipse(50, 50, 68); p.ellipse(50, 50, 24); p.ellipse(50, 50, 4); },
  "MINIMALIST": p => { p.ellipse(50, 40, 32); p.line(20, 74, 80, 74); },
  "GRUNGE": p => { p.beginShape(); [[56,12],[26,54],[48,54],[42,88],[74,44],[52,44]].forEach(v => p.vertex(v[0], v[1])); p.endShape(p.CLOSE); },
  "BOHEMIAN": p => { p.push(); p.translate(50, 48); p.rotate(0.6); p.beginShape(); p.vertex(0, -44); p.bezierVertex(24, -30, 24, 14, 0, 34); p.bezierVertex(-24, 14, -24, -30, 0, -44); p.endShape(p.CLOSE); p.strokeWeight(2.5); for (let y = -32; y <= 22; y += 9) { const l = 17 * Math.cos((y + 4) * 0.035); p.line(0, y, l, y - 8); p.line(0, y, -l, y - 8); } p.strokeWeight(4); p.line(0, -44, 0, 58); p.pop(); },
  "OLD MONEY": p => dots(p, [[20,30],[28,44],[38,56],[50,60],[62,56],[72,44],[80,30]], 10),
  "SPORTY CHIC": p => { p.ellipse(50, 50, 68); p.noFill(); p.bezier(26, 24, 44, 40, 44, 60, 26, 76); p.bezier(74, 24, 56, 40, 56, 60, 74, 76); },
  "ROMANTIC": p => { p.beginShape(); p.vertex(50, 82); p.bezierVertex(10, 56, 16, 22, 38, 22); p.bezierVertex(46, 22, 50, 28, 50, 34); p.bezierVertex(50, 28, 54, 22, 62, 22); p.bezierVertex(84, 22, 90, 56, 50, 82); p.endShape(p.CLOSE); }
};
function mountIcon(el, key) {
  const host = el.closest(".prompt-card, .category-tile") || document.body;
  const bg = getComputedStyle(host).backgroundColor;
  const inst = new p5(p => {
    p.setup = () => {
      p.pixelDensity(3);
      const c = p.createCanvas(100, 100); c.style("width", "100%"); c.style("height", "100%");
      p.bgc = bg; p.stroke(INK); p.strokeWeight(4); p.strokeJoin(p.ROUND); p.strokeCap(p.ROUND); p.fill(bg);
      ICONS[key](p); p.noLoop();
    };
  }, el);
  iconInstances.push(inst); return inst;
}
[[".season-ill", "SPRING"], [".clothing-ill", "MAXI DRESS"], [".extras-ill", "STATEMENT BAG"], [".aesthetic-ill", "ROMANTIC"]].forEach(([q, k]) => {
  const e = document.querySelector(q); if (e) { e.textContent = ""; mountIcon(e, k); }
});


// ---- Background music (Web Audio, no files needed): a laid-back groove that starts on your first click ----
const Music = (() => {
  let ctx, master, noiseBuf, timer, step = 0, next = 0, on = false;
  const s16 = 60 / 100 / 4, f = n => 440 * Math.pow(2, (n - 69) / 12);
  const chords = [[57, 60, 64, 67], [53, 57, 60, 64], [48, 52, 55, 59], [55, 59, 62, 66]], bass = [45, 41, 36, 43];
  function tone(t, fr, dur, type, vol) {
    const o = ctx.createOscillator(), g = ctx.createGain(); o.type = type; o.frequency.value = fr;
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(master); o.start(t); o.stop(t + dur + 0.05);
  }
  function hit(t, dur, vol, type, freq) {
    const s = ctx.createBufferSource(), fl = ctx.createBiquadFilter(), g = ctx.createGain(); s.buffer = noiseBuf; fl.type = type; fl.frequency.value = freq;
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur); s.connect(fl); fl.connect(g); g.connect(master); s.start(t); s.stop(t + dur);
  }
  function kick(t) {
    const o = ctx.createOscillator(), g = ctx.createGain(); o.frequency.setValueAtTime(130, t); o.frequency.exponentialRampToValueAtTime(42, t + 0.14);
    g.gain.setValueAtTime(0.9, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.25); o.connect(g); g.connect(master); o.start(t); o.stop(t + 0.3);
  }
  function play(i, t) {
    const bar = Math.floor(i / 16) % 4, k = i % 16, ch = chords[bar];
    if (k === 0 || k === 10) kick(t);
    if (k === 4 || k === 12) hit(t, 0.12, 0.5, "bandpass", 1800);
    if (k % 2 === 0) hit(t + (k % 4 === 2 ? 0.02 : 0), 0.04, k % 4 === 2 ? 0.3 : 0.15, "highpass", 7500);
    if ([0, 3, 6, 10, 14].includes(k)) tone(t, f(bass[bar]), 0.3, "triangle", 0.5);
    if (k === 0) ch.forEach(n => tone(t, f(n), s16 * 15, "triangle", 0.07));
    if (k % 2 === 0 && (k / 2 + bar) % 3 !== 2) tone(t, f(ch[(k / 2) % 4] + 12), 0.25, "sine", 0.09);
  }
  function tick() { while (next < ctx.currentTime + 0.15) { play(step, next); next += s16; step++; } }
  function init() {
    if (ctx) return;
    ctx = new (window.AudioContext || window.webkitAudioContext)();
    master = ctx.createGain(); master.gain.value = 0.28;
    const dly = ctx.createDelay(); dly.delayTime.value = 60 / 100 * 0.75; const fb = ctx.createGain(); fb.gain.value = 0.3; const wet = ctx.createGain(); wet.gain.value = 0.25;
    master.connect(ctx.destination); master.connect(dly); dly.connect(fb); fb.connect(dly); dly.connect(wet); wet.connect(ctx.destination);
    noiseBuf = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate); const d = noiseBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  }
  const btn = () => document.getElementById("music-btn");
  function set(v) {
    init(); on = v;
    if (v) { ctx.resume(); next = ctx.currentTime + 0.05; clearInterval(timer); timer = setInterval(tick, 25); } else { clearInterval(timer); }
    btn().textContent = v ? "♪ MUSIC ON" : "♪ MUSIC OFF";
  }
  return {
    toggle() { set(!on); }, start() { if (!ctx) set(true); },
    sfx(base = 72) { if (!ctx || !on) return; const t = ctx.currentTime; [0, 4, 7, 12].forEach((n, i) => tone(t + i * 0.06, f(base + n), 0.25, "square", 0.08)); }
  };
})();
document.getElementById("music-btn").addEventListener("click", e => { e.stopPropagation(); Music.toggle(); });
window.addEventListener("pointerdown", () => Music.start(), { once: true });
document.addEventListener("click", e => { if (typeof burst === "function") burst(e.clientX, e.clientY, e.target.closest("button, .prompt-card") ? 22 : 8); });
document.addEventListener("mousemove", e => {
  const hc = document.querySelector(".hero-card");
  if (hc && hc.offsetParent) hc.style.transform = `rotate(${7 + (e.clientX / innerWidth - 0.5) * 10}deg) translateY(${(e.clientY / innerHeight - 0.5) * 12}px)`;
});

const categoryOrder = ["SEASONS","CLOTHING","SHOES + ACCESSORIES","COLOUR","AESTHETIC"];
let chosenCount = 2;
let round = 1;
let lastDraw = [];

function showPage(index) {
  document.querySelectorAll(".page").forEach((p, i) => p.classList.toggle("active", i === index));
  window.scrollTo({ top: 0, behavior: "smooth" });
}
document.querySelectorAll("[data-go]").forEach(btn => btn.addEventListener("click", () => showPage(Number(btn.dataset.go))));

document.querySelectorAll(".difficulty").forEach(btn => {
  btn.addEventListener("click", () => {
    chosenCount = Number(btn.dataset.count);
    document.querySelectorAll(".difficulty").forEach(b => b.classList.toggle("selected", b === btn));
  });
});

function drawCards() {
  const shuffled = [...categoryOrder].sort(() => Math.random() - 0.5);
  const selected = shuffled.slice(0, chosenCount);
  lastDraw = selected.map(category => {
    const card = decks[category][Math.floor(Math.random() * decks[category].length)];
    return { category, title: card[0], description: card[1], symbol: card[2] };
  });
  renderCards();
  showPage(4);
  Music.sfx(72); if (typeof burst === "function") burst(innerWidth / 2, innerHeight / 3, 50);
}

function fillCard(el, card, i) {
  if (el._ic) { el._ic.remove(); iconInstances = iconInstances.filter(x => x !== el._ic); }
  el.innerHTML = `
    <div class="prompt-top"><span>THE STYLE DECK</span><span>0${i + 1}</span></div>
    <div>
      <div class="prompt-symbol"><div class="prompt-icon"></div></div>
      <div class="prompt-title">${card.title}</div>
      <div class="prompt-desc">${card.description}</div>
    </div>
    <div class="prompt-bottom"><span>${card.category}</span><span>TAP TO SWAP ↻</span></div>`;
  const ic = el.querySelector(".prompt-icon");
  if (ICONS[card.title]) el._ic = mountIcon(ic, card.title); else ic.textContent = card.symbol;
}
function swapCard(el, i) {
  const old = lastDraw[i], pool = decks[old.category].filter(c => c[0] !== old.title), c = pool[Math.floor(Math.random() * pool.length)];
  lastDraw[i] = { category: old.category, title: c[0], description: c[1], symbol: c[2] };
  fillCard(el, lastDraw[i], i);
  el.classList.remove("pop"); void el.offsetWidth; el.classList.add("pop"); Music.sfx(79);
}
function renderCards() {
  const container = document.getElementById("drawn-cards");
  iconInstances.slice(4).forEach(i => i.remove()); iconInstances = iconInstances.slice(0, 4); container.innerHTML = "";
  document.getElementById("round-number").textContent = String(round).padStart(2, "0");
  document.getElementById("result-subtitle").textContent = `${chosenCount} sections · ${chosenCount} cards · tap any card to swap it`;
  lastDraw.forEach((card, i) => {
    const el = document.createElement("article");
    el.className = "prompt-card"; el.style.animationDelay = `${i * 90}ms`;
    container.appendChild(el); fillCard(el, card, i);
    el.addEventListener("click", () => swapCard(el, i));
  });
}
document.getElementById("draw-btn").addEventListener("click", () => { round = 1; drawCards(); });
document.getElementById("redraw-btn").addEventListener("click", drawCards);
document.getElementById("new-round-btn").addEventListener("click", () => { round++; drawCards(); });
