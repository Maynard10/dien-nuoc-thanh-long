import { products, byId, hasPrice, discountPct } from '../lib/catalog.js';
import { search } from '../lib/search.js';
import { categories, catBySlug } from '../data/categories.js';
import { icon } from '../lib/icons.js';
import { links } from '../data/site.js';
import { $, $$, esc, smsHref } from './ui.js';
import { getIndex } from './app.js';
import { track } from './analytics.js';
import * as S from './store.js';

const root = $('[data-catalog]');
if (root) {
  const grid = $('[data-results]', root), groupsBox = $('[data-filter-groups]', root), filters = $('[data-filters]', root);
  const cards = Object.fromEntries($$('.p-card', grid).map((c) => [c.dataset.id, c]));
  const params = new URLSearchParams(location.search);
  const st = {
    q: params.get('q') || '', cats: new Set((params.get('cat') || '').split(',').filter((x) => catBySlug[x])),
    v: new Set(params.getAll('v')), tags: new Set((params.get('tag') || '').split(',').filter(Boolean)),
    verified: params.get('xn') === '1', sale: false, priced: false, brands: new Set(), stock: false, min: null, max: null,
    sort: 'rel',
  };
  const headerInput = $('[data-search-input]');
  if (headerInput && st.q) headerInput.value = st.q;
  const anyPrice = products.some(hasPrice), anySale = products.some((p) => discountPct(p) > 0);
  const brands = [...new Set(products.map((p) => p.brand).filter(Boolean))], anyStock = products.some((p) => p.stock);

  function base() {
    // Kết quả trước khi áp bộ lọc danh mục (để đếm số lượng theo danh mục).
    return st.q ? search(getIndex(), st.q).map((h) => ({ p: h.p, score: h.score })) : products.map((p) => ({ p, score: 0 }));
  }
  function passOther(p) {
    if (st.v.size && !(p.variants || []).some((v) => st.v.has(v))) return false;
    if (st.tags.size && ![...st.tags].some((t) => p.tags?.includes(t))) return false;
    if (st.verified && !catBySlug[p.cat]?.verified) return false;
    if (st.sale && !discountPct(p)) return false;
    if (st.priced && !hasPrice(p)) return false;
    if (st.brands.size && !st.brands.has(p.brand)) return false;
    if (st.stock && p.stock !== 'in') return false;
    if (st.min != null && !(hasPrice(p) && p.price >= st.min)) return false;
    if (st.max != null && !(hasPrice(p) && p.price <= st.max)) return false;
    return true;
  }

  function renderFilters(pool) {
    const counts = {}; pool.forEach(({ p }) => { if (passOther(p)) counts[p.cat] = (counts[p.cat] || 0) + 1; });
    const inCats = pool.filter(({ p }) => !st.cats.size || st.cats.has(p.cat)).map((x) => x.p);
    const variants = st.cats.size ? [...new Set(inCats.flatMap((p) => p.variants || []))] : [];
    const label = st.cats.size === 1 ? (catBySlug[[...st.cats][0]].filters.join(', ') || 'Quy cách') : 'Quy cách';
    groupsBox.innerHTML = `
      <div class="f-group"><h3>Ngành hàng</h3>${categories.filter((c) => counts[c.slug] || st.cats.has(c.slug)).map((c) => `<label class="f-opt"><input type="checkbox" data-f="cat" value="${c.slug}" ${st.cats.has(c.slug) ? 'checked' : ''}>${esc(c.name)}<span class="n">${counts[c.slug] || 0}</span></label>`).join('') || '<p class="muted" style="font-size:14px">Không có</p>'}</div>
      ${variants.length ? `<div class="f-group"><h3>${esc(label)}</h3><div class="f-chips">${variants.map((v) => `<button type="button" class="chip chip-sm" aria-pressed="${st.v.has(v)}" data-f="v" value="${esc(v)}">${esc(v)}</button>`).join('')}</div></div>` : ''}
      <div class="f-group"><h3>Dành cho</h3>
        <label class="f-opt"><input type="checkbox" data-f="tag" value="home" ${st.tags.has('home') ? 'checked' : ''}>Gia đình</label>
        <label class="f-opt"><input type="checkbox" data-f="tag" value="pro" ${st.tags.has('pro') ? 'checked' : ''}>Thợ & công trình</label>
        <label class="f-opt"><input type="checkbox" data-f="tag" value="new" ${st.tags.has('new') ? 'checked' : ''}>Sản phẩm mới</label></div>
      <div class="f-group"><h3>Tình trạng</h3>
        <label class="f-opt"><input type="checkbox" data-f="verified" ${st.verified ? 'checked' : ''}>Ngành hàng cửa hàng đã xác nhận</label>
        ${anyStock ? `<label class="f-opt"><input type="checkbox" data-f="stock" ${st.stock ? 'checked' : ''}>Còn hàng</label>` : ''}
        ${anySale ? `<label class="f-opt"><input type="checkbox" data-f="sale" ${st.sale ? 'checked' : ''}>Đang khuyến mãi</label>` : ''}
        ${anyPrice ? `<label class="f-opt"><input type="checkbox" data-f="priced" ${st.priced ? 'checked' : ''}>Có giá niêm yết</label>` : ''}</div>
      ${brands.length ? `<div class="f-group"><h3>Thương hiệu</h3>${brands.map((b) => `<label class="f-opt"><input type="checkbox" data-f="brand" value="${esc(b)}" ${st.brands.has(b) ? 'checked' : ''}>${esc(b)}</label>`).join('')}</div>` : ''}
      ${anyPrice ? `<div class="f-group"><h3>Khoảng giá (đ)</h3><div class="grid-2" style="gap:8px"><input class="input" inputmode="numeric" placeholder="Từ" data-f="min" value="${st.min ?? ''}" aria-label="Giá từ"><input class="input" inputmode="numeric" placeholder="Đến" data-f="max" value="${st.max ?? ''}" aria-label="Giá đến"></div></div>` : ''}
      <div class="f-group"><button class="btn btn-ghost btn-block" type="button" data-reset>${icon('refresh-cw', 16)}Xóa bộ lọc</button></div>`;
  }

  let lastQ = null;
  function apply() {
    const pool = base();
    const res = pool.filter(({ p }) => (!st.cats.size || st.cats.has(p.cat)) && passOther(p));
    if (st.sort === 'name') res.sort((a, b) => a.p.name.localeCompare(b.p.name, 'vi'));
    if (st.sort === 'cat') res.sort((a, b) => categories.findIndex((c) => c.slug === a.p.cat) - categories.findIndex((c) => c.slug === b.p.cat));
    const shown = new Set(res.map((r) => r.p.id));
    Object.entries(cards).forEach(([id, el]) => { el.hidden = !shown.has(id); });
    res.forEach((r) => grid.appendChild(cards[r.p.id])); // giữ thứ tự theo độ phù hợp
    $('[data-count]', root).textContent = `${res.length} sản phẩm${st.q ? ` cho “${st.q}”` : ''}`;
    const empty = $('[data-empty]', root);
    empty.hidden = res.length > 0;
    if (!res.length) {
      empty.innerHTML = `<div class="empty card"><span class="ic-wrap">${icon('search', 30)}</span><h2 class="h3">Không tìm thấy sản phẩm phù hợp</h2><p style="max-width:48ch;margin:8px auto 16px">Thử từ khóa khác (ví dụ “ong 21”, “cb”, “bong 9w”) hoặc hỏi trực tiếp cửa hàng, có thể cửa hàng vẫn có hàng.</p>
      <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap"><a class="btn btn-cta" href="${smsHref(`Chào Điện Nước Thành Long, cửa hàng có ${st.q ? '“' + st.q + '”' : 'mặt hàng này'} không ạ?`)}" data-track="click_sms">${icon('sms', 18)}Nhắn hỏi cửa hàng</a><a class="btn btn-ghost" href="${links.tel}" data-track="click_call">${icon('phone', 18)}Gọi điện</a><button class="btn btn-ghost" type="button" data-reset>Xóa bộ lọc</button></div></div>`;
    }
    const chips = [...[...st.cats].map((c) => ['cat', c, catBySlug[c].short]), ...[...st.v].map((v) => ['v', v, v]), ...[...st.tags].map((t) => ['tag', t, { home: 'Gia đình', pro: 'Thợ', new: 'Mới' }[t]]), ...(st.q ? [['q', st.q, `“${st.q}”`]] : [])];
    $('[data-active]', root).innerHTML = chips.map(([k, v, n]) => `<button type="button" class="af" data-rm="${k}" value="${esc(v)}">${esc(n)}${icon('x', 14)}</button>`).join('');
    renderFilters(pool);
    // URL chia sẻ được, không reload.
    const u = new URLSearchParams(); if (st.q) u.set('q', st.q); if (st.cats.size) u.set('cat', [...st.cats].join(',')); st.v.forEach((v) => u.append('v', v)); if (st.tags.size) u.set('tag', [...st.tags].join(','));
    history.replaceState(null, '', location.pathname + (u.toString() ? '?' + u : ''));
    if (st.q !== lastQ && st.q) { track('search', { search_term: st.q, results: res.length }); if (!res.length) track('search_no_result', { search_term: st.q }); S.pushHistory(st.q); }
    lastQ = st.q;
  }

  root.addEventListener('change', (e) => {
    const f = e.target.dataset.f; if (!f) return;
    if (f === 'cat') { e.target.checked ? st.cats.add(e.target.value) : st.cats.delete(e.target.value); st.v.clear(); }
    if (f === 'tag') e.target.checked ? st.tags.add(e.target.value) : st.tags.delete(e.target.value);
    if (f === 'brand') e.target.checked ? st.brands.add(e.target.value) : st.brands.delete(e.target.value);
    if (['verified', 'sale', 'priced', 'stock'].includes(f)) st[f] = e.target.checked;
    if (f === 'min' || f === 'max') { const n = Number(e.target.value.replace(/\D/g, '')); st[f] = e.target.value.trim() ? n : null; }
    apply();
  });
  root.addEventListener('click', (e) => {
    const v = e.target.closest('[data-f="v"]'); if (v) { st.v.has(v.value) ? st.v.delete(v.value) : st.v.add(v.value); apply(); return; }
    const rm = e.target.closest('[data-rm]');
    if (rm) { const k = rm.dataset.rm; if (k === 'cat') st.cats.delete(rm.value); if (k === 'v') st.v.delete(rm.value); if (k === 'tag') st.tags.delete(rm.value); if (k === 'q') { st.q = ''; if (headerInput) headerInput.value = ''; } apply(); return; }
    if (e.target.closest('[data-reset]')) { Object.assign(st, { q: '', verified: false, sale: false, priced: false, stock: false, min: null, max: null }); st.cats.clear(); st.v.clear(); st.tags.clear(); st.brands.clear(); if (headerInput) headerInput.value = ''; apply(); }
    if (e.target.closest('[data-open-filters]')) { filters.classList.add('open'); $('input,button', filters)?.focus(); }
    if (e.target.closest('[data-close-filters]')) filters.classList.remove('open');
    const card = e.target.closest('.p-card a'); if (card) track('select_item', { item_id: card.closest('.p-card').dataset.id, item_list_name: 'catalog' });
  });
  $('[data-sort]', root).addEventListener('change', (e) => { st.sort = e.target.value; apply(); });
  // Tìm kiếm ngay trên trang danh mục, không tải lại trang.
  const form = $('[data-search-form]');
  form?.addEventListener('submit', (e) => { e.preventDefault(); st.q = headerInput.value.trim(); st.cats.clear(); st.v.clear(); apply(); document.activeElement.blur(); scrollTo({ top: 0 }); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') filters.classList.remove('open'); });
  apply();
  track('view_item_list', { item_list_id: 'catalog', items_count: products.length });
}
