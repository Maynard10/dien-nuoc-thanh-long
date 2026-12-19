import { byId } from '../lib/catalog.js';
import { parseQty, decimalUnit } from '../lib/cart.js';
import { $, $$, toast, copyText, reduced } from './ui.js';
import { addProduct, askNow } from './app.js';
import { track } from './analytics.js';

const root = $('[data-product]');
if (root) {
  const p = byId[root.dataset.product];
  const input = $('[data-qty-input]', root), unitSel = $('[data-unit]', root);
  let variant = p.variants?.[0];
  const unit = () => unitSel?.value || p.unit;
  const qty = () => parseQty(input.value) || 1;
  track('view_item', { item_id: p.id, item_name: p.name, item_category: p.cat });

  $$('[data-variant]', root).forEach((b) => b.addEventListener('click', () => {
    variant = b.dataset.variant;
    $$('[data-variant]', root).forEach((x) => x.setAttribute('aria-checked', x === b));
  }));
  // Phím mũi tên cho nhóm radio quy cách.
  $('[data-variants]', root)?.addEventListener('keydown', (e) => {
    const bs = $$('[data-variant]', root), i = bs.findIndex((x) => x.getAttribute('aria-checked') === 'true');
    const n = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (!n) return;
    e.preventDefault(); const b = bs[(i + n + bs.length) % bs.length]; b.click(); b.focus();
  });
  $$('[data-step]', root).forEach((b) => b.addEventListener('click', () => {
    const step = decimalUnit(unit()) ? 1 : 1;
    const n = Math.max(1, Math.round((qty() + Number(b.dataset.step) * step) * 100) / 100);
    input.value = String(n).replace('.', ',');
    const box = $('[data-qty]', root); box.classList.remove('tick'); void box.offsetWidth; box.classList.add('tick');
  }));
  input.addEventListener('change', () => { const q = parseQty(input.value); input.value = String(q || 1).replace('.', ','); if (!q) toast('Số lượng không hợp lệ, đã đặt lại 1'); });

  $$('[data-pd-add]').forEach((b) => b.addEventListener('click', () => addProduct(p.id, { qty: qty(), variant, unit: unit() }, b)));
  $$('[data-pd-ask]').forEach((b) => b.addEventListener('click', () => askNow(p.id, { qty: qty(), variant, unit: unit() })));
  $('[data-share]', root)?.addEventListener('click', async () => {
    const data = { title: p.name, text: `${p.name} – Điện Nước Thành Long`, url: location.href.split('?')[0] };
    track('share_product', { item_id: p.id });
    if (navigator.share) { try { await navigator.share(data); } catch { /* huỷ */ } } else toast((await copyText(data.url)) ? 'Đã sao chép liên kết sản phẩm' : 'Không sao chép được');
  });

  // Zoom ảnh: bấm để phóng to theo vị trí con trỏ.
  const zoom = $('[data-zoom]', root);
  if (zoom && zoom.querySelector('img')) {
    const move = (e) => { const r = zoom.getBoundingClientRect(); zoom.style.setProperty('--zx', ((e.clientX - r.left) / r.width) * 100 + '%'); zoom.style.setProperty('--zy', ((e.clientY - r.top) / r.height) * 100 + '%'); };
    zoom.addEventListener('click', (e) => { move(e); zoom.classList.toggle('zoomed'); });
    zoom.addEventListener('pointermove', (e) => zoom.classList.contains('zoomed') && move(e));
    zoom.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); zoom.classList.toggle('zoomed'); } });
    zoom.addEventListener('mouseleave', () => zoom.classList.remove('zoomed'));
  }

  // Thanh mua dính đáy trên điện thoại: hiện khi nút chính khuất khỏi màn hình.
  const sticky = $('[data-sticky-buy]'), main = $('[data-pd-add]', root);
  if (sticky && main && 'IntersectionObserver' in window) {
    new IntersectionObserver(([en]) => sticky.classList.toggle('show', !en.isIntersecting && en.boundingClientRect.top < 0), { threshold: 0 }).observe(main);
  }
  if (reduced) zoom?.classList.remove('zoomed');
}
