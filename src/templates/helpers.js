import { site } from '../data/site.js';
import { icon } from '../lib/icons.js';
import { catBySlug } from '../data/categories.js';
import { hasPrice, discountPct } from '../lib/catalog.js';
import { formatVnd } from '../lib/money.js';

export const esc = (s = '') => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
/** Đường dẫn nội bộ có base path GitHub Pages. */
export const u = (p = '/') => site.base + (p.startsWith('/') ? p : '/' + p);
export const abs = (p = '/') => site.origin + u(p);
export const productUrl = (p) => u(`/san-pham/${p.slug}/`);
export const imgUrl = (file) => u(`/images/products/${file}`);
export { icon };

/** Ảnh sản phẩm, hoặc khối minh họa bằng icon danh mục khi chưa có ảnh. */
export function productMedia(p, { eager = false, size = 400 } = {}) {
  if (p.image) {
    return `<img src="${imgUrl(p.image)}" alt="${esc(p.name)} (ảnh minh họa)" width="${size}" height="${size}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;
  }
  return `<div class="ph" role="img" aria-label="${esc(p.name)}: chưa có ảnh">${icon(catBySlug[p.cat]?.icon || 'package', 64)}</div>`;
}

export function priceHtml(p) {
  if (!hasPrice(p)) return `<span class="ask">Liên hệ báo giá</span>`;
  const pct = discountPct(p);
  return `<b class="tnum">${formatVnd(p.price)}</b>${pct ? `<s class="tnum">${formatVnd(p.oldPrice)}</s>` : ''}<span class="unit">/ ${esc(p.unit)}</span>`;
}

export function keySpec(p) {
  const v = Object.entries(p.specs).slice(0, 2).map(([k, x]) => `${k}: ${x}`).join(' · ');
  return v;
}

export function productCard(p, { eager = false } = {}) {
  const pct = discountPct(p);
  const verified = catBySlug[p.cat]?.verified;
  const flags = [
    pct ? `<span class="flag flag-sale">-${pct}%</span>` : '',
    p.tags?.includes('new') ? `<span class="flag flag-new">Mới</span>` : '',
    p.image ? `<span class="flag flag-ill">Ảnh minh họa</span>` : '',
  ].join('');
  const stock = p.stock ? `<span class="stock ${p.stock}">${{ in: 'Còn hàng', low: 'Sắp hết', out: 'Tạm hết' }[p.stock]}</span>` : '';
  return `<article class="p-card" data-id="${p.id}">
  <div class="p-media">${productMedia(p, { eager })}<div class="p-flags">${flags}</div></div>
  <div class="p-tools"><button type="button" data-fav="${p.id}" aria-pressed="false" aria-label="Yêu thích ${esc(p.name)}">${icon('heart', 18)}</button><button type="button" data-quick="${p.id}" aria-label="Xem nhanh ${esc(p.name)}">${icon('eye', 18)}</button></div>
  <div class="p-body">
    <div class="p-meta"><span class="sku">${p.id}</span>${p.brand ? `<span class="brand">${esc(p.brand)}</span>` : ''}</div>
    <h3 class="p-name"><a href="${productUrl(p)}">${esc(p.name)}</a></h3>
    <p class="p-spec">${esc(keySpec(p))}</p>
    <div class="p-price">${priceHtml(p)}</div>
    ${stock || (!verified ? `<p class="p-note">${icon('info', 14)}Hỏi trước tình trạng hàng</p>` : `<p class="p-note">Đơn vị: ${esc(p.unit)}</p>`)}
  </div>
  <div class="p-actions"><button type="button" class="btn btn-cta" data-add="${p.id}">${icon('plus', 18)}Thêm vào giỏ</button><button type="button" class="icon-btn" data-ask="${p.id}" aria-label="Hỏi giá ${esc(p.name)}" title="Hỏi giá ngay">${icon('sms', 18)}</button></div>
</article>`;
}

export function crumbs(items) {
  return `<nav class="crumbs" aria-label="Đường dẫn"><ol>${items.map((c, i) => i === items.length - 1
    ? `<li aria-current="page">${esc(c.name)}</li>` : `<li><a href="${u(c.path)}">${esc(c.name)}</a></li>`).join('')}</ol></nav>`;
}
export function crumbSchema(items) {
  return { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: items.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, item: abs(c.path) })) };
}

export function pageHead({ eyebrow, title, lead, items, extra = '' }) {
  return `<section class="page-head"><div class="wrap">${items ? crumbs(items) : ''}${eyebrow ? `<p class="eyebrow" style="margin-top:14px">${esc(eyebrow)}</p>` : ''}<h1>${title}</h1>${lead ? `<p class="lead">${lead}</p>` : ''}${extra}</div></section>`;
}

export const logoSvg = `<svg class="logo-mark" viewBox="0 0 50 50" aria-hidden="true"><path fill="#0756c9" d="M24 0Q4 23 4 30A20 20 0 0030 49L19 47 25 30H12L30 5Z"/><path fill="#ff7900" d="M34 6L18 26H31L22 50Q56 43 40 17L35 29H33Z"/></svg>`;
