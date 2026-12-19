import { byId } from '../lib/catalog.js';
import { productCard } from '../templates/helpers.js';
import { icon } from '../lib/icons.js';
import { $, base } from './ui.js';
import * as S from './store.js';

const box = $('[data-fav-list]');
function draw() {
  const list = S.favs().map((id) => byId[id]).filter(Boolean);
  box.innerHTML = list.length ? list.map((p) => productCard(p)).join('')
    : `<div class="empty card" style="grid-column:1/-1"><span class="ic-wrap">${icon('heart', 30)}</span><h2 class="h3">Chưa có sản phẩm yêu thích</h2><p>Bấm biểu tượng trái tim trên sản phẩm để lưu lại.</p><a class="btn btn-cta" style="margin-top:16px" href="${base}/san-pham/">Xem sản phẩm</a></div>`;
  document.querySelectorAll('[data-fav]').forEach((b) => b.setAttribute('aria-pressed', 'true'));
}
if (box) { draw(); document.addEventListener('tl:change', draw); }
