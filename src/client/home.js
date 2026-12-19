import { $, $$, reduced } from './ui.js';
import { track } from './analytics.js';

/* Carousel: cuộn ngang scroll-snap (vuốt trên điện thoại), nút, chấm, phím mũi tên. Tự chạy chậm, dừng khi tương tác. */
const root = $('[data-carousel]');
if (root) {
  const track_ = $('[data-slides]', root), slides = $$('.slide', track_), dots = $$('[data-dot]', root);
  let i = 0, timer;
  const go = (n, smooth = true) => {
    i = (n + slides.length) % slides.length;
    track_.scrollTo({ left: track_.clientWidth * i, behavior: smooth && !reduced ? 'smooth' : 'auto' });
  };
  const sync = () => {
    i = Math.round(track_.scrollLeft / track_.clientWidth);
    dots.forEach((d, k) => d.setAttribute('aria-current', k === i));
    slides.forEach((s, k) => s.setAttribute('aria-hidden', k !== i));
    slides.forEach((s, k) => $$('a,button', s).forEach((el) => (k === i ? el.removeAttribute('tabindex') : el.setAttribute('tabindex', '-1'))));
  };
  let raf; track_.addEventListener('scroll', () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(sync); }, { passive: true });
  $('[data-prev]', root).onclick = () => { stop(); go(i - 1); };
  $('[data-next]', root).onclick = () => { stop(); go(i + 1); };
  dots.forEach((d) => (d.onclick = () => { stop(); go(Number(d.dataset.dot)); }));
  track_.addEventListener('keydown', (e) => { if (e.key === 'ArrowRight') { stop(); go(i + 1); } if (e.key === 'ArrowLeft') { stop(); go(i - 1); } });
  const stop = () => clearInterval(timer);
  if (!reduced) {
    timer = setInterval(() => { if (!document.hidden) go(i + 1); }, 7000);
    ['pointerdown', 'focusin', 'mouseenter', 'touchstart'].forEach((ev) => root.addEventListener(ev, stop, { once: true, passive: true }));
  }
  addEventListener('resize', () => go(i, false));
  sync();
}

/* Tabs dùng chung: sản phẩm nổi bật & mua theo nhu cầu (WAI-ARIA tabs, phím mũi tên). */
function tabs(list) {
  if (!list) return;
  const ts = $$('[role=tab]', list);
  const select = (t, focus) => {
    ts.forEach((x) => { const on = x === t; x.setAttribute('aria-selected', on); x.tabIndex = on ? 0 : -1; const p = document.getElementById(x.getAttribute('aria-controls')); if (p) p.hidden = !on; });
    if (focus) t.focus();
    const panel = document.getElementById(t.getAttribute('aria-controls'));
    if (panel?.dataset.list) track('view_item_list', { item_list_id: panel.dataset.list });
  };
  ts.forEach((t, k) => {
    t.addEventListener('click', () => select(t));
    t.addEventListener('keydown', (e) => {
      const n = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
      if (n) { e.preventDefault(); select(ts[(k + n + ts.length) % ts.length], true); }
    });
  });
}
tabs($('[data-ptabs]'));
tabs($('[data-needs] [role=tablist]'));
