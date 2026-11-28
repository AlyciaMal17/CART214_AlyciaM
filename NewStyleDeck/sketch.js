// p5.js ambient background: orbit dots, sparkle trail and confetti. Decorative only; game logic lives in app.js.
let orbitDots = [], bits = [];
const BIT_COLS = ["#ff8fb1", "#d9ef70", "#ffc9db", "#b9a6f0", "#ffb36b", "#8fd3ff"];
function setup() {
  const c = createCanvas(windowWidth, windowHeight);
  c.parent('p5-bg'); pixelDensity(1); noStroke();
  for (let i = 0; i < 34; i++) orbitDots.push({ angle: random(TWO_PI), radius: random(90, 390), speed: random(-0.0018, 0.0018), size: random(1.5, 4) });
}
function burst(x, y, n = 30) {
  for (let i = 0; i < n; i++) { const a = random(TWO_PI), s = random(2, 9);
    bits.push({ x, y, vx: cos(a) * s, vy: sin(a) * s - 3, life: 1, size: random(5, 12), col: random(BIT_COLS), rot: random(TWO_PI), square: random() < 0.5 }); }
}
function mouseMoved() {
  if (random() < 0.4) bits.push({ x: mouseX, y: mouseY, vx: random(-1, 1), vy: random(-1.5, 0.5), life: 0.7, size: random(4, 8), col: random(BIT_COLS), rot: 0, square: false });
}
function draw() {
  clear();
  push(); translate(width * 0.78, height * 0.48);
  for (let d of orbitDots) { d.angle += d.speed; fill(255, 143, 177, 120); circle(cos(d.angle) * d.radius, sin(d.angle) * d.radius * 0.48, d.size); }
  pop();
  for (let i = bits.length - 1; i >= 0; i--) {
    const b = bits[i]; b.x += b.vx; b.y += b.vy; b.vy += 0.25; b.vx *= 0.98; b.life -= 0.018; b.rot += 0.12;
    if (b.life <= 0) { bits.splice(i, 1); continue; }
    const c = color(b.col); c.setAlpha(255 * min(1, b.life * 1.5)); fill(c);
    push(); translate(b.x, b.y); rotate(b.rot);
    if (b.square) rect(-b.size / 2, -b.size / 4, b.size, b.size / 2); else circle(0, 0, b.size);
    pop();
  }
}
function windowResized() { resizeCanvas(windowWidth, windowHeight); }
