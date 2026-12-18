// Comportamiento compartido por todas las páginas: menú, nav y revelados.
export const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
export const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

// ---- menú móvil
const burger = document.querySelector<HTMLButtonElement>('[data-burger]');
const menu = document.querySelector<HTMLElement>('[data-menu]');
function setMenu(open: boolean) {
  if (!burger || !menu) return;
  burger.setAttribute('aria-expanded', String(open));
  burger.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
  if (open) { menu.hidden = false; requestAnimationFrame(() => menu.classList.add('open')); }
  else { menu.classList.remove('open'); setTimeout(() => { if (!menu.classList.contains('open')) menu.hidden = true; }, 600); }
  document.body.style.overflow = open ? 'hidden' : '';
}
burger?.addEventListener('click', () => setMenu(burger.getAttribute('aria-expanded') !== 'true'));
menu?.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setMenu(false)));
addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });
addEventListener('resize', () => { if (innerWidth > 960) setMenu(false); });

// ---- nav se esconde al bajar, vuelve al subir
const nav = document.querySelector<HTMLElement>('[data-nav]');
let lastY = scrollY;
addEventListener('scroll', () => {
  const y = scrollY;
  if (nav && burger?.getAttribute('aria-expanded') !== 'true') nav.classList.toggle('hide', y > 300 && y > lastY + 4);
  if (y < lastY - 4 || y < 300) nav?.classList.remove('hide');
  lastY = y;
}, { passive: true });

// ---- revelados al entrar en pantalla
const io = new IntersectionObserver((entries) => {
  entries.forEach((en) => {
    if (en.isIntersecting) {
      const el = en.target as HTMLElement;
      el.style.transitionDelay = (el.dataset.delay || '0') + 'ms';
      el.classList.add('in');
      io.unobserve(el);
    }
  });
}, { threshold: 0.15, rootMargin: '0px 0px -5% 0px' });
document.querySelectorAll('[data-reveal]').forEach((el) => io.observe(el));
