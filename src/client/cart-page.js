import { $ } from './ui.js';
import { renderCart } from './app.js';
import { track } from './analytics.js';
import * as S from './store.js';

const root = $('[data-cart-page]');
if (root) {
  root.innerHTML = `<div class="grid-2" style="grid-template-columns:minmax(0,1.4fr) minmax(0,1fr);align-items:start;gap:24px"><div class="card" data-cp-body></div><div class="card" style="display:grid;grid-template-columns:minmax(0,1fr);gap:8px;position:sticky;top:calc(var(--header-h) + 20px)" data-cp-foot></div></div>`;
  const draw = () => renderCart($('[data-cp-body]', root), $('[data-cp-foot]', root));
  draw();
  document.addEventListener('tl:render', draw);
  track('view_cart', { items_count: S.cartLines().length });
  if (matchMedia('(max-width:767px)').matches) root.firstElementChild.style.gridTemplateColumns = 'minmax(0,1fr)';
}
