import { reduced } from './common';
const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));

// ---------------- Manifiesto: las palabras se encienden al leer
export function initManifesto() {
  const sec = document.querySelector<HTMLElement>('[data-manifesto]');
  if (!sec) return;
  const words = [...sec.querySelectorAll<HTMLElement>('.w')];
  const text = sec.querySelector<HTMLElement>('.m-text')!;
  if (reduced) { words.forEach((w) => w.classList.add('lit')); return; }
  const upd = () => {
    const r = text.getBoundingClientRect();
    const p = clamp((innerHeight * 0.85 - r.top) / (r.height + innerHeight * 0.35));
    const n = Math.floor(p * (words.length + 1));
    words.forEach((w, i) => w.classList.toggle('lit', i < n));
  };
  addEventListener('scroll', upd, { passive: true }); upd();
}

// ---------------- Mesa de mezclas: canales, vúmetros y panel
export function initHosts() {
  const sec = document.querySelector<HTMLElement>('[data-hosts]');
  if (!sec) return;
  const data = JSON.parse(sec.querySelector('[data-hosts-json]')!.textContent || '[]');
  const strips = [...sec.querySelectorAll<HTMLButtonElement>('[data-strip]')];
  const panel = sec.querySelector<HTMLElement>('.panel')!;
  const name = sec.querySelector<HTMLElement>('[data-p-name]')!;
  const role = sec.querySelector<HTMLElement>('[data-p-role]')!;
  const note = sec.querySelector<HTMLElement>('[data-p-note]')!;
  const mon = sec.querySelector<HTMLElement>('[data-desk-name]')!;
  const def = { n: name.textContent, r: role.textContent, t: note.textContent };
  let sel = -1;
  const show = (i: number) => {
    sel = sel === i ? -1 : i;
    strips.forEach((s, k) => s.setAttribute('aria-selected', String(k === sel)));
    panel.classList.remove('swap'); void panel.offsetWidth; panel.classList.add('swap');
    if (sel < 0) { panel.removeAttribute('data-sel'); name.textContent = def.n; role.textContent = def.r; note.textContent = def.t; mon.textContent = 'Todos'; return; }
    const h = data[sel];
    panel.dataset.sel = String(sel);
    name.textContent = h.name; role.textContent = `${h.channel} · ${h.role}`; note.textContent = h.note; mon.textContent = h.first;
  };
  strips.forEach((s, i) => s.addEventListener('click', () => show(i)));

  // vúmetros que "escuchan" el programa
  const meters = [...sec.querySelectorAll<HTMLElement>('.vu')].map((vu, i) => ({ leds: [...vu.querySelectorAll('b')], v: 0, i }));
  let vis = false;
  new IntersectionObserver(([e]) => (vis = e.isIntersecting)).observe(sec);
  let t = 0;
  const tick = () => {
    if (vis) {
      t += 1;
      meters.forEach((m) => {
        const strip = m.leds[0].closest('[data-strip]') as HTMLElement | null;
        const idx = strip ? Number(strip.dataset.strip) : -1;
        const talking = idx < 0 ? 1 : (sel < 0 ? 0.55 + 0.45 * Math.max(0, Math.sin(t * 0.03 + idx * 2.1)) : (sel === idx ? 1 : 0.12));
        const target = reduced ? 0.5 : (Math.random() * 0.6 + 0.35) * talking;
        m.v += (target - m.v) * (target > m.v ? 0.6 : 0.12);
        const on = Math.round(m.v * m.leds.length);
        m.leds.forEach((l, k) => { l.classList.toggle('on', k < on); l.classList.toggle('hi', k >= m.leds.length - 3); });
      });
    }
    setTimeout(() => requestAnimationFrame(tick), document.documentElement.classList.contains('lite') ? 120 : 70);
  };
  tick();
}

// ---------------- Dial: la aguja recorre las emisoras con el scroll
export function initDial() {
  const sec = document.querySelector<HTMLElement>('[data-dial]');
  if (!sec) return;
  const cards = [...sec.querySelectorAll<HTMLElement>('[data-card]')];
  const marks = [...sec.querySelectorAll<HTMLElement>('[data-mark]')];
  const needle = sec.querySelector<HTMLElement>('[data-needle]')!;
  const glass = sec.querySelector<HTMLElement>('.glass')!;
  const scale = sec.querySelector<HTMLElement>('.scale')!;
  const noise = sec.querySelector<HTMLElement>('[data-noise]')!;
  const read = sec.querySelector<HTMLElement>('[data-read]')!;
  const knob = sec.querySelector<HTMLElement>('[data-knob]')!;
  const bars = [...sec.querySelectorAll<HTMLElement>('.signal i')];
  const stops = marks.map((m) => parseFloat(m.style.left));
  const start = 4, end = 96;
  let cur = -1, pos = start, target = start, dialVis = false;
  const dialIO = new IntersectionObserver(([e]) => (dialVis = e.isIntersecting)); dialIO.observe(sec);

  const mobile = window.matchMedia('(max-width: 900px)');
  const upd = () => {
    if (mobile.matches) {
      // la emisora es la tarjeta más cercana al centro de la pantalla
      let best = 0, bd = 1e9;
      cards.forEach((c, k) => { const b = c.getBoundingClientRect(); const d = Math.abs(b.top + b.height / 2 - innerHeight * 0.6); if (d < bd) { bd = d; best = k; } });
      target = stops[best];
      return;
    }
    const r = sec.getBoundingClientRect();
    const p = clamp(-r.top / (r.height - innerHeight));
    // trayectoria con pausas en cada emisora
    const n = stops.length, seg = 1 / n;
    const i = Math.min(n - 1, Math.floor(p / seg));
    const local = (p - i * seg) / seg;
    const from = i === 0 ? start : stops[i - 1];
    const hold = clamp((local - 0.15) / 0.45); // viaja, luego se queda quieta
    const s = hold < 1 ? from + (stops[i] - from) * (hold * hold * (3 - 2 * hold)) : stops[i];
    target = p >= 0.999 ? stops[n - 1] : s;
  };
  addEventListener('scroll', upd, { passive: true }); upd();

  let lastPos = -1;
  const loop = () => {
    requestAnimationFrame(loop);
    if (!dialVis) return;
    pos += (target - pos) * (reduced ? 1 : 0.14);
    if (Math.abs(pos - lastPos) < 0.005) return;
    lastPos = pos;
    const w = scale.clientWidth, off = scale.offsetLeft;
    needle.style.transform = `translate3d(${off + (pos / 100) * w - glass.clientWidth * 0.04}px,0,0)`;
    // estación más cercana
    let best = 0, dist = 1e9;
    stops.forEach((s, k) => { const d = Math.abs(s - pos); if (d < dist) { dist = d; best = k; } });
    const strength = clamp(1 - dist / 14);
    noise.style.opacity = String((1 - strength) * 0.22);
    bars.forEach((b, k) => b.classList.toggle('on', k < Math.round(strength * 5)));
    knob.style.transform = `rotate(${pos * 3.2}deg)`;
    const mhz = 80 + (pos / 100) * 28;
    read.textContent = mhz.toFixed(1) + ' MHz';
    const lock = strength > 0.6 ? best : -1;
    if (lock !== cur && lock >= 0) {
      cur = lock;
      cards.forEach((c, k) => { c.classList.toggle('on', k === cur); c.setAttribute('aria-hidden', String(k !== cur)); });
      marks.forEach((m, k) => m.classList.toggle('on', k === cur));
    }
  };
  addEventListener('resize', () => { lastPos = -1; upd(); });
  loop();
}

// ---------------- Estantería de casetes (adaptación de "Shelf Hero")
export function initArchive() {
  const sec = document.querySelector<HTMLElement>('[data-arch]');
  if (!sec) return;
  const shelf = sec.querySelector<HTMLElement>('[data-shelf]')!;
  const stage = sec.querySelector<HTMLElement>('[data-shelf-stage]')!;
  const tapesEl = [...sec.querySelectorAll<HTMLElement>('[data-tape]')];
  const data = JSON.parse(sec.querySelector('[data-tapes-json]')!.textContent || '[]');
  const capMeta = sec.querySelector<HTMLElement>('[data-cap-meta]')!;
  const capTitle = sec.querySelector<HTMLElement>('[data-cap-title]')!;
  const cap = sec.querySelector<HTMLElement>('.cap')!;
  const eras = [...sec.querySelectorAll<HTMLButtonElement>('[data-era]')];
  const ind = sec.querySelector<HTMLElement>('[data-era-ind]')!;
  const N = tapesEl.length;
  let H = 0, ws = 0, d = 0, gap = 0;
  let s = 0, target = Math.min(5, N - 1), active = -1;
  const lift = new Array(N).fill(0), liftT = new Array(N).fill(0);
  let tiltX = 0, tiltY = 0, ttx = 0, tty = 0;

  const measure = () => {
    const probe = document.createElement('div');
    probe.style.cssText = 'position:absolute;visibility:hidden;height:var(--H)';
    shelf.appendChild(probe); H = probe.offsetHeight; probe.remove();
    ws = H * 0.17; d = H * 0.64; gap = H * 0.035;
    stage.style.setProperty('--ws', ws + 'px');
    stage.style.setProperty('--d', d + 'px');
  };
  measure(); addEventListener('resize', measure);

  const B = (r: number) => (Math.abs(r) < 1 ? (r + Math.sin(Math.PI * r) / Math.PI) / 2 : Math.sign(r) * 0.5);
  const sm = (x: number) => x * x * (3 - 2 * x);
  const go = (i: number) => { target = clamp(Math.round(i), 0, N - 1); };

  const setCaption = (i: number) => {
    const t = data[i];
    cap.classList.add('swap');
    requestAnimationFrame(() => requestAnimationFrame(() => {
      capMeta.textContent = `${t.era} · ${t.date} · ${t.n}/${String(N).padStart(2, '0')}`;
      capTitle.textContent = t.title;
      cap.classList.remove('swap');
    }));
    eras.forEach((e) => e.classList.toggle('on', e.dataset.era === t.era));
    const on = eras.find((e) => e.dataset.era === t.era);
    if (on) { ind.style.width = on.offsetWidth + 'px'; ind.style.transform = `translateX(${on.offsetLeft}px)`; }
  };

  tapesEl.forEach((el, i) => {
    el.querySelector('.sp')!.addEventListener('click', (e) => { if (!moved) go(i); e.stopPropagation(); });
    el.addEventListener('pointerenter', () => (liftT[i] = 1));
    el.addEventListener('pointerleave', () => (liftT[i] = 0));
  });
  sec.querySelector('[data-prev]')!.addEventListener('click', () => go(target - 1));
  sec.querySelector('[data-next]')!.addEventListener('click', () => go(target + 1));
  eras.forEach((e) => e.addEventListener('click', () => go(data.findIndex((t: any) => t.era === e.dataset.era))));
  shelf.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') { go(target + 1); e.preventDefault(); }
    if (e.key === 'ArrowLeft') { go(target - 1); e.preventDefault(); }
  });

  // arrastre
  let dragging = false, moved = false, sx = 0, s0 = 0;
  shelf.addEventListener('pointerdown', (e) => { dragging = true; moved = false; sx = e.clientX; s0 = target; });
  addEventListener('pointermove', (e) => {
    if (!vis) return;
    const r = shelf.getBoundingClientRect();
    if (e.pointerType === 'mouse') ttx = clamp((e.clientY - r.top) / r.height - 0.5, -0.5, 0.5);
    if (e.pointerType === 'mouse') tty = clamp((e.clientX - r.left) / r.width - 0.5, -0.5, 0.5);
    if (!dragging) return;
    const dx = e.clientX - sx;
    if (Math.abs(dx) > 6) moved = true;
    target = clamp(s0 - dx / (ws + gap) / 1.6, 0, N - 1);
  });
  addEventListener('pointerup', () => { if (dragging) { dragging = false; go(target); } });

  // ruedita horizontal
  shelf.addEventListener('wheel', (e) => {
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) { e.preventDefault(); target = clamp(target + e.deltaX / 120, 0, N - 1); clearTimeout((shelf as any)._t); (shelf as any)._t = setTimeout(() => go(target), 140); }
  }, { passive: false });

  let last = performance.now(), vis = false, dirty = true;
  const archIO = new IntersectionObserver(([e]) => (vis = e.isIntersecting)); archIO.observe(sec);
  addEventListener('resize', () => (dirty = true));
  const loop = (now: number) => {
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    const settling = Math.abs(target - s) > 0.0005 || Math.abs(ttx - tiltX) > 0.002 || Math.abs(tty - tiltY) > 0.002 || liftT.some((v, i) => Math.abs(v - lift[i]) > 0.002);
    if (vis && (settling || dirty)) {
      dirty = false;
      s += (target - s) * (reduced ? 1 : 1 - Math.exp(-8 * dt));
      tiltX += (ttx - tiltX) * 0.08; tiltY += (tty - tiltY) * 0.08;
      const a = Math.round(s);
      if (a !== active) { active = a; tapesEl.forEach((el, i) => el.classList.toggle('active', i === a)); setCaption(a); }
      const W = shelf.clientWidth;
      tapesEl.forEach((el, i) => {
        const r = i - s;
        const x = r * (ws + gap) + (d - ws + 1.6 * gap) * B(r);
        if (Math.abs(x) > W / 2 + d) { el.style.visibility = 'hidden'; return; }
        el.style.visibility = '';
        lift[i] += (liftT[i] * (Math.abs(r) > 0.5 ? 1 : 0) - lift[i]) * (1 - Math.exp(-12 * dt));
        const o = sm(Math.max(0, 1 - Math.abs(r)));
        const ry = -90 * o + tiltY * 18 * o;
        const rx = -tiltX * 10 * o;
        const rz = -4 * o;
        const z = o * H * 0.2;
        const y = -o * H * 0.03 - lift[i] * H * 0.06;
        el.style.transform = `translate3d(${x}px,${y}px,${z}px) rotateZ(${rz}deg) rotateX(${rx}deg) rotateY(${ry}deg)`;
        el.style.zIndex = String(Math.round(100 - Math.abs(r) * 4));
        (el.children[0] as HTMLElement).style.setProperty('--shade', String(o * 0.55));
        (el.children[1] as HTMLElement).style.setProperty('--shade', String((1 - o) * 0.5));
      });
    }
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
}

// ---------------- Reproductores con carga bajo demanda (privacidad y velocidad)
export function initFacades() {
  document.querySelectorAll<HTMLButtonElement>('[data-embed]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const f = document.createElement('iframe');
      f.src = btn.dataset.embed!;
      f.title = btn.dataset.title || 'Reproductor';
      f.allow = 'autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture';
      f.allowFullscreen = true;
      f.loading = 'lazy';
      f.referrerPolicy = 'strict-origin-when-cross-origin';
      btn.replaceWith(f);
    });
  });
}

// ---------------- Autorradio: presintonías
export function initPresets() {
  const sec = document.querySelector<HTMLElement>('[data-presets]');
  if (!sec) return;
  const lcd = sec.querySelector<HTMLElement>('[data-lcd]')!;
  const num = sec.querySelector<HTMLElement>('[data-lcd-n]')!;
  const def = lcd.textContent || '';
  sec.querySelectorAll<HTMLElement>('[data-preset]').forEach((b) => {
    const enter = () => { lcd.textContent = b.dataset.preset!; num.textContent = b.dataset.n!; lcd.classList.remove('run'); void lcd.offsetWidth; lcd.classList.add('run'); };
    b.addEventListener('pointerenter', enter); b.addEventListener('focus', enter);
    b.addEventListener('pointerleave', () => { lcd.textContent = def; num.textContent = '—'; });
  });
}
