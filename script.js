/* ====== MAKE IT YOURS ====== */
const HER_NAME = "babe";
const PHOTOS = [["photo1.jpg","that look. i'm gone.","50% 30%"],
["photo2.jpg","this smile, every single time","50% 40%"],
["photo3.jpg","my favourite view","50% 30%"]];
const LETTER = `My beautiful babe,

Happy birthday.

In my heart, we are already married. You are my wife, my home, and the mother of my kids.

When I think about the years ahead, you're in every one of them. The busy mornings, the little fights over nothing, our kids with your smile.

You are so beautiful, and even more beautiful in the way you care.

Thank you for being mine. I choose you today, and I'll keep choosing you.

I love you, mere bacho ki mummy.

Your husband, always`;
/* =========================== */

const $ = id => document.getElementById(id);
const rand = (a,b) => a + Math.random()*(b-a);
$("name").textContent = HER_NAME;
$("letter").textContent = LETTER;
for (const [src, cap, pos] of PHOTOS)
  $("photos").insertAdjacentHTML("beforeend", `<div class="pic"><div class="shot" style="background-image:url('${src}');background-position:${pos}"></div><p>${cap}</p></div>`);

// flowers, drawn petal by petal
let g = "";
[[80,110,"#c9586f"],[170,60,"#e89a5b"],[260,30,"#9d2f4d"],[350,70,"#d9779a"],[440,120,"#8a6bb0"]].forEach(([px,py,col]) => {
  g += `<path class="stem" d="M260 300 Q${(px+260)/2} 220 ${px} ${py}"/><g class="bloom">`;
  for (let a=0; a<360; a+=45) g += `<ellipse cx="${px}" cy="${py-22}" rx="12" ry="23" fill="${col}" opacity=".85" transform="rotate(${a} ${px} ${py})"/>`;
  g += `<circle cx="${px}" cy="${py}" r="11" fill="#f2c14e"/></g>`;
});
$("garden").innerHTML = g;

// things appear as she scrolls
const seen = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) e.target.classList.add(e.target.id === "garden" ? "grow" : "show");
}), {threshold:.25});
document.querySelectorAll(".pic,.paper,#garden").forEach(el => seen.observe(el));

// petals and hearts
const cv = $("c"), x = cv.getContext("2d");
const size = () => { cv.width = innerWidth; cv.height = innerHeight; };
size(); addEventListener("resize", size);
let P = [];
function add(px, py, vx, vy, heart){
  P.push({x:px, y:py, vx, vy, heart, s:rand(6,13), r:rand(0,6), c:["#c9586f","#e59aa8","#9d2f4d","#f0bfae"][rand(0,4)|0]});
}
setInterval(() => { if (!document.hidden && P.length < 90) add(rand(0,cv.width), -20, rand(-.5,.5), rand(.6,1.6)); }, 260);
(function draw(){
  x.clearRect(0,0,cv.width,cv.height);
  P = P.filter(p => p.y < cv.height+30);
  for (const p of P){
    p.r += .03; p.x += p.vx + Math.sin(p.r)*.7; p.y += p.vy;
    if (p.heart) p.vy += .08;
    x.save(); x.translate(p.x,p.y); x.rotate(Math.sin(p.r)); x.fillStyle = p.c; x.beginPath();
    const s = p.s;
    if (p.heart){ x.moveTo(0,s); x.bezierCurveTo(-s*1.6,-s*.2,-s*.6,-s*1.3,0,-s*.4); x.bezierCurveTo(s*.6,-s*1.3,s*1.6,-s*.2,0,s); }
    else x.ellipse(0,0,s,s*.55*Math.abs(Math.cos(p.r))+2,0,0,7);
    x.fill(); x.restore();
  }
  requestAnimationFrame(draw);
})();
const burst = (px,py,n) => { for (let i=0;i<n;i++) add(px, py, rand(-4,4), rand(-7,0), true); };
addEventListener("pointerdown", e => burst(e.clientX, e.clientY, 6));

// candles
const candles = [...Array(5)].map(() => {
  const b = document.createElement("button");
  b.className = "candle"; b.setAttribute("aria-label","Blow out candle");
  b.onclick = () => {
    b.classList.add("out");
    if (candles.every(c => c.classList.contains("out"))){
      $("wish").textContent = "i hope it comes true. and if it's something i can do, consider it done.";
      for (let i=0;i<6;i++) setTimeout(() => burst(rand(0,cv.width), cv.height*.7, 25), i*250);
    }
  };
  $("candles").appendChild(b); return b;
});

// soft music box "Happy Birthday"
function music(){
  const A = new (window.AudioContext || window.webkitAudioContext)();
  let t = A.currentTime + .6;
  "392:.75 392:.25 440:1 392:1 523:1 494:2 392:.75 392:.25 440:1 392:1 587:1 523:2 392:.75 392:.25 784:1 659:1 523:1 494:1 440:2 698:.75 698:.25 659:1 523:1 587:1 523:2"
  .split(" ").forEach(n => {
    const [f,d] = n.split(":").map(Number);
    const o = A.createOscillator(), v = A.createGain();
    o.type = "triangle"; o.frequency.value = f;
    v.gain.setValueAtTime(.18,t); v.gain.exponentialRampToValueAtTime(.001, t+d*.9);
    o.connect(v).connect(A.destination); o.start(t); o.stop(t+d*.9);
    t += d*.6;
  });
}
$("env").onclick = () => { $("gate").classList.add("gone"); music(); };

(() => {
  const c = document.getElementById("sky"), g = c.getContext("2d"), h = document.getElementById("hold");
  let done = false, k = 0, timer;
  const stars = Array.from({length:160}, (_, i) => ({x:Math.random(), y:Math.random(), a:i/160*Math.PI*2, p:Math.random()*6}));
  (function loop(t){
    const W = c.width = c.clientWidth, H = c.height = c.clientHeight, m = Math.min(W/36, H/36);
    k += ((done ? 1 : 0) - k) * .025;
    for (const q of stars){
      const hx = W/2 + 16*Math.sin(q.a)**3*m;
      const hy = H/2 - (13*Math.cos(q.a)-5*Math.cos(2*q.a)-2*Math.cos(3*q.a)-Math.cos(4*q.a))*m;
      g.globalAlpha = .6 + .4*Math.sin((t||0)/500 + q.p);
      g.fillStyle = k > .5 ? "#ff9fb5" : "#fff";
      g.beginPath(); g.arc(q.x*W*(1-k) + hx*k, q.y*H*(1-k) + hy*k, 1.4 + k*1.4, 0, 7); g.fill();
    }
    requestAnimationFrame(loop);
  })();
  const start = e => {
    e.preventDefault(); if (done) return;
    h.style.transform = "scale(1.8)";
    timer = setTimeout(() => {
      done = true; h.style.display = "none";
      document.getElementById("ft").textContent = "happy birthday, my wife";
      document.getElementById("fm").textContent = "out of all these stars, I'd still pick you. every birthday, I want to be the one next to you. abhi bhi, budhape mein bhi. ❤️";
    }, 2500);
  };
  const stop = () => { if (!done){ clearTimeout(timer); h.style.transform = ""; } };
  h.addEventListener("pointerdown", start);
  ["pointerup","pointerleave","pointercancel"].forEach(n => h.addEventListener(n, stop));
  h.addEventListener("contextmenu", e => e.preventDefault());
})();
