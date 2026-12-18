import { reduced, fine } from './common';

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ease = (t: number) => 1 - Math.pow(1 - t, 3);

export function initHero(topics: string[]) {
  const lite = document.documentElement.classList.contains('lite');
  const MAX_SPARKS = lite ? 9 : 26;
  const hero = document.querySelector<HTMLElement>('[data-hero]');
  const cube = document.querySelector<HTMLElement>('[data-cube]');
  const stage = document.querySelector<HTMLElement>('[data-stage]');
  const sparks = document.querySelector<HTMLElement>('[data-sparks]');
  const tuner = document.querySelector<HTMLElement>('[data-tuner]');
  const num = document.querySelector<HTMLElement>('[data-tuner-num]');
  if (!hero || !cube || !stage) return;

  // ---------- 1. preloader: el dial sintoniza hasta la frecuencia
  const target = parseFloat(hero.querySelector('.hero-freq b')?.textContent || '87.7');
  let started = false;
  const start = () => {
    if (started) return; started = true;
    tuner?.classList.add('done');
    setTimeout(() => tuner?.remove(), 1000);
    hero.classList.add('on');
    openBox();
  };
  if (reduced || !tuner || !num) { tuner?.remove(); start(); }
  else {
    const t0 = performance.now(), dur = 1300, from = 80;
    const tick = (now: number) => {
      const p = clamp((now - t0) / dur);
      const wobble = p < 0.85 ? (Math.random() - 0.5) * 0.6 * (1 - p) : 0;
      num.textContent = (from + (target - from) * ease(p) + wobble).toFixed(1);
      if (p < 1) requestAnimationFrame(tick); else { num.textContent = target.toFixed(1); setTimeout(start, 220); }
    };
    requestAnimationFrame(tick);
    setTimeout(start, 3000); // a prueba de fallos
  }

  // ---------- 2. la caja: puntero + scroll + apertura
  let open = 0, openT = 0;           // 0 cerrada, 1 abierta
  let px = 0, py = 0, tx = 0, ty = 0; // inclinación por puntero
  let scrollP = 0;
  let energy = 0;                    // energía del puntero, alimenta la onda y las chispas

  function openBox() { openT = 1; }

  if (fine && !reduced) {
    addEventListener('pointermove', (e) => {
      tx = (e.clientX / innerWidth - 0.5) * 2;
      ty = (e.clientY / innerHeight - 0.5) * 2;
      energy = Math.min(1, energy + Math.hypot(e.movementX, e.movementY) / 400);
    }, { passive: true });
  }
  stage.addEventListener('click', () => { openT = openT > 0.5 ? 0 : 1; burst(10); });

  const onScroll = () => {
    const r = hero.getBoundingClientRect();
    scrollP = clamp(-r.top / (r.height * 0.9));
  };
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // ---------- 3. chispas: palabras que salen de la caja
  const pool: { el: HTMLElement; x: number; y: number; vx: number; vy: number; r: number; vr: number; life: number; max: number; s: number }[] = [];
  function spawn() {
    if (!sparks || pool.length > MAX_SPARKS) return;
    const el = document.createElement('span');
    el.textContent = topics[Math.floor(Math.random() * topics.length)];
    const k = Math.random();
    if (k < 0.33) el.className = 'r'; else if (k < 0.55) el.className = 'o';
    const c = stage!.querySelector<HTMLElement>('.scene')!.offsetWidth;
    const s = 14 + Math.random() * (c * 0.12);
    el.style.fontSize = s + 'px';
    sparks.appendChild(el);
    pool.push({ el, x: (Math.random() - 0.5) * c * 0.5, y: -c * 0.35, vx: (Math.random() - 0.5) * 1.6, vy: -(1.2 + Math.random() * 2.2), r: (Math.random() - 0.5) * 30, vr: (Math.random() - 0.5) * 1.2, life: 0, max: 140 + Math.random() * 120, s });
  }
  function burst(n: number) { for (let i = 0; i < n; i++) setTimeout(spawn, i * 40); }

  // ---------- 4. onda de audio en canvas
  const cv = document.querySelector<HTMLCanvasElement>('[data-wave]');
  const ctx = cv?.getContext('2d');
  let W = 0, H = 0, dpr = 1;
  const size = () => {
    if (!cv) return;
    dpr = lite ? 1 : Math.min(1.75, devicePixelRatio || 1);
    W = cv.clientWidth; H = cv.clientHeight;
    cv.width = W * dpr; cv.height = H * dpr;
  };
  size(); addEventListener('resize', size);

  function drawWave(t: number) {
    if (!ctx) return;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);
    const mid = H / 2, amp = (H * 0.18) + energy * H * 0.32 + open * H * 0.08;
    const all = [
      { c: 'rgba(225,37,27,.95)', w: 2, f: 1, ph: 0, a: 1 },
      { c: 'rgba(243,236,226,.28)', w: 1, f: 1.7, ph: 1.3, a: 0.6 },
      { c: 'rgba(255,59,48,.35)', w: 1, f: 0.6, ph: 2.1, a: 0.8 },
    ];
    const lines = lite ? all.slice(0, 2) : all;
    for (const L of lines) {
      ctx.beginPath(); ctx.strokeStyle = L.c; ctx.lineWidth = L.w;
      for (let x = 0; x <= W; x += lite ? 6 : 3) {
        const n = x / W;
        const env = Math.sin(Math.PI * n) ** 1.4;
        const y = mid + env * amp * L.a * (
          Math.sin(n * 22 * L.f + t * 0.0021 + L.ph) * 0.55 +
          Math.sin(n * 57 * L.f - t * 0.0037) * 0.3 +
          Math.sin(n * 131 + t * 0.006) * 0.15 * (0.4 + energy));
        x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
      }
      ctx.stroke();
    }
  }

  // ---------- bucle principal
  let last = performance.now(), sparkT = 0, visible = true, frame = 0;
  const heroIO = new IntersectionObserver(([e]) => (visible = e.isIntersecting)); heroIO.observe(hero);
  const loop = (now: number) => {
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    if (visible) {
      const k = 1 - Math.exp(-6 * dt);
      px += (tx - px) * k; py += (ty - py) * k;
      open += ((openT * (1 - scrollP * 1.2 > 0 ? 1 - scrollP * 1.2 : 0)) - open) * (1 - Math.exp(-3.2 * dt));
      energy *= Math.exp(-1.6 * dt);
      const idle = reduced ? 0 : Math.sin(now * 0.0006) * 6;
      const ry = -32 + px * 22 + idle + scrollP * 120;
      const rx = -18 - py * 10 + scrollP * -10;
      const o = ease(clamp(open));
      cube.style.setProperty('--ry', ry + 'deg');
      cube.style.setProperty('--rx', rx + 'deg');
      cube.style.setProperty('--open', (o * 118) + 'deg');
      cube.style.setProperty('--lift', String(ease(clamp((open - 0.25) / 0.75))));
      stage.style.setProperty('--beam', String(o));
      stage.style.transform = `translateY(${scrollP * 18}vh) scale(${1 - scrollP * 0.15})`;

      if (!reduced) {
        sparkT += dt * (0.8 + energy * 6) * o;
        const every = lite ? 0.7 : 0.35;
        while (sparkT > every) { sparkT -= every; spawn(); }
        for (let i = pool.length - 1; i >= 0; i--) {
          const p = pool[i];
          p.life++; p.x += p.vx; p.y += p.vy; p.vy *= 0.994; p.r += p.vr;
          const a = Math.min(1, p.life / 20) * (1 - p.life / p.max);
          p.el.style.transform = `translate3d(calc(${p.x}px - 50%),calc(${p.y}px - 50%),0) rotate(${p.r}deg)`;
          p.el.style.opacity = String(Math.max(0, a));
          if (p.life >= p.max) { p.el.remove(); pool.splice(i, 1); }
        }
        if (!lite || (frame++ & 1)) drawWave(now);
      }
    }
    requestAnimationFrame(loop);
  };
  if (reduced) drawWave(0);
  requestAnimationFrame(loop);
}
