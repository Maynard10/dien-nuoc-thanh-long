import { products, byId, hasPrice } from '../lib/catalog.js';
import { buildIndex, search, searchCategories, norm } from '../lib/search.js';
import { summarize, quoteMessage, encodeShare, decodeShare, decimalUnit, parseQty } from '../lib/cart.js';
import { formatVnd, lineTotal } from '../lib/money.js';
import { openStatus } from '../lib/hours.js';
import { icon } from '../lib/icons.js';
import { store, links } from '../data/site.js';
import { catBySlug } from '../data/categories.js';
import { needs } from '../data/combos.js';
import { $, $$, esc, base, toast, openDialog, fly, smsHref, copyText, printQuote, reduced } from './ui.js';
import * as S from './store.js';
import { track } from './analytics.js';

const pUrl = (p) => `${base}/san-pham/${p.slug}/`;
const img = (p, cls = '') => p.image ? `<img class="${cls}" src="${base}/images/products/${p.image}" alt="" width="80" height="80" loading="lazy">` : `<span class="thumb-ph">${icon(catBySlug[p.cat]?.icon || 'package', 22)}</span>`;

/* ---------- Header: sticky shadow, trạng thái mở cửa ---------- */
const header = $('[data-header]');
addEventListener('scroll', () => header?.classList.toggle('scrolled', scrollY > 8), { passive: true });
function refreshStatus() {
  const s = openStatus(store.hours);
  $$('[data-open-status]').forEach((el) => { el.textContent = s.label; el.className = 'status ' + (s.open ? 'is-open' : 'is-closed'); });
  $$('[data-open-status-alt]').forEach((el) => { el.textContent = s.label + ' (giờ Việt Nam)'; });
}
refreshStatus(); setInterval(refreshStatus, 60_000);

/* ---------- Badge đếm ---------- */
function refreshCounts(bump) {
  const n = S.cartLines().length, f = S.favs().length;
  $$('[data-cart-count]').forEach((b) => { b.textContent = n || ''; b.dataset.n = n; if (bump) { b.classList.remove('bump'); void b.offsetWidth; b.classList.add('bump'); } });
  $$('[data-fav-count]').forEach((b) => { b.textContent = f || ''; b.dataset.n = f; });
  const fs = new Set(S.favs());
  $$('[data-fav]').forEach((b) => b.setAttribute('aria-pressed', fs.has(b.dataset.fav)));
}

/* ---------- Tìm kiếm gợi ý (combobox) ---------- */
// Chỉ mục tìm kiếm dựng khi cần (lần gõ đầu tiên) để không chặn luồng chính lúc tải trang.
let _index = null;
export const getIndex = () => (_index ||= buildIndex(products));
const SUGGEST_EXAMPLES = ['dây điện', 'ống 21', 'cb', 'bóng 9w', 'vòi rửa chén', 'máy bơm tăng áp'];
function hl(text, q) {
  const qs = norm(q).split(/\s+/).filter((x) => x.length > 1);
  if (!qs.length) return esc(text);
  return esc(text).split(' ').map((w) => (qs.some((x) => norm(w).startsWith(x)) ? `<mark>${w}</mark>` : w)).join(' ');
}
$$('[data-search-form]').forEach((form) => {
  const input = $('[data-search-input]', form), box = $('[data-suggest]', form);
  let active = -1, timer;
  const options = () => $$('[role=option]', box);
  const close = () => { box.classList.remove('open'); input.setAttribute('aria-expanded', 'false'); active = -1; input.removeAttribute('aria-activedescendant'); };
  const render = () => {
    const q = input.value.trim();
    let html = '';
    if (q.length < 2) {
      const h = S.history();
      if (h.length) html += `<h4>Tìm gần đây <button type="button" class="link-more" style="min-height:24px;float:right;font-size:12px" data-clear-hist>Xóa</button></h4>${h.map((x, i) => `<a class="sg-item" role="option" id="sg-h${i}" href="${base}/san-pham/?q=${encodeURIComponent(x)}">${icon('history', 18)}${esc(x)}</a>`).join('')}`;
      html += `<h4>Gợi ý tìm</h4><div class="sg-chips">${SUGGEST_EXAMPLES.map((x) => `<a class="chip chip-sm" href="${base}/san-pham/?q=${encodeURIComponent(x)}">${esc(x)}</a>`).join('')}</div>`;
    } else {
      const cats = searchCategories(q).slice(0, 3);
      const hits = search(getIndex(), q).slice(0, 6);
      if (cats.length) html += `<h4>Danh mục</h4>${cats.map((c, i) => `<a class="sg-item" role="option" id="sg-c${i}" href="${base}/danh-muc/${c.slug}/">${icon(c.icon, 18)}<span>${hl(c.name, q)}</span></a>`).join('')}`;
      if (hits.length) html += `<h4>Sản phẩm</h4>${hits.map(({ p }, i) => `<a class="sg-item" role="option" id="sg-p${i}" href="${pUrl(p)}" data-sel="${p.id}">${img(p)}<span>${hl(p.name, q)}<small>${esc(catBySlug[p.cat]?.name)} · ${p.id}</small></span></a>`).join('')}
        <a class="sg-item" role="option" id="sg-all" href="${base}/san-pham/?q=${encodeURIComponent(q)}" style="font-weight:600;color:var(--blue)">${icon('search', 18)}Xem tất cả kết quả cho “${esc(q)}”</a>`;
      if (!cats.length && !hits.length) html = `<div class="empty" style="padding:20px"><p>Chưa có sản phẩm khớp “${esc(q)}”.</p><p class="muted" style="font-size:14px;margin-top:6px">Bạn vẫn có thể hỏi cửa hàng.</p><div style="display:flex;gap:8px;justify-content:center;margin-top:12px;flex-wrap:wrap"><a class="btn btn-cta btn-sm" href="${smsHref(`Chào Điện Nước Thành Long, cửa hàng có bán “${q}” không ạ?`)}" data-track="click_sms">${icon('sms', 16)}Nhắn hỏi</a><a class="btn btn-ghost btn-sm" href="${links.tel}" data-track="click_call">${icon('phone', 16)}Gọi</a></div></div>`;
    }
    box.innerHTML = html;
    box.classList.add('open'); input.setAttribute('aria-expanded', 'true'); active = -1;
  };
  input.addEventListener('input', () => { clearTimeout(timer); timer = setTimeout(render, 90); });
  input.addEventListener('focus', render);
  input.addEventListener('keydown', (e) => {
    const o = options();
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault(); if (!o.length) return;
      active = (active + (e.key === 'ArrowDown' ? 1 : -1) + o.length) % o.length;
      o.forEach((x, i) => x.setAttribute('aria-selected', i === active));
      input.setAttribute('aria-activedescendant', o[active].id); o[active].scrollIntoView({ block: 'nearest' });
    } else if (e.key === 'Enter' && active >= 0 && o[active]) { e.preventDefault(); o[active].click(); }
    else if (e.key === 'Escape') close();
  });
  box.addEventListener('click', (e) => {
    if (e.target.closest('[data-clear-hist]')) { e.preventDefault(); S.clearHistory(); render(); return; }
    const sel = e.target.closest('[data-sel]'); if (sel) { S.pushHistory(input.value); track('select_item', { item_id: sel.dataset.sel, item_list_name: 'search_suggest' }); }
  });
  document.addEventListener('click', (e) => { if (!form.contains(e.target)) close(); });
  form.addEventListener('submit', (e) => {
    const q = input.value.trim();
    if (!q) { e.preventDefault(); input.focus(); return; }
    S.pushHistory(q);
  });
});

/* ---------- Giỏ hàng (drawer) ---------- */
const drawer = $('#cart-drawer');
export function renderCart(body = $('[data-cart-body]'), foot = $('[data-cart-foot]')) {
  if (!body) return;
  const lines = S.cartLines();
  if (!lines.length) {
    body.innerHTML = `<div class="empty"><span class="ic-wrap">${icon('cart', 30)}</span><h3>Giỏ hàng đang trống</h3><p>Thêm vật tư để lập danh sách hỏi giá.</p><a class="btn btn-cta" style="margin-top:16px" href="${base}/san-pham/">${icon('grid', 18)}Xem sản phẩm</a></div>`;
    foot.innerHTML = `<a class="btn btn-ghost" href="${base}/bao-gia-cong-trinh/">${icon('clipboard', 18)}Hoặc lập danh sách công trình</a>`;
    return;
  }
  const sum = summarize(lines);
  body.innerHTML = lines.map((l) => {
    const p = l.product, units = [p.unit, ...(p.altUnits || [])];
    const step = decimalUnit(l.unit) ? 'decimal' : 'numeric';
    return `<div class="cart-line" data-key="${esc(l.key)}">
      <a class="thumb" href="${pUrl(p)}" tabindex="-1" aria-label="${esc(p.name)}">${img(p)}</a>
      <div><a href="${pUrl(p)}"><b>${esc(p.name)}</b></a><small class="muted tnum">${p.id}</small>
        ${p.variants?.length ? `<div style="margin-top:6px"><label class="sr-only" for="v-${esc(l.key)}">Phân loại</label><select id="v-${esc(l.key)}" data-l-variant>${p.variants.map((v) => `<option ${v === l.variant ? 'selected' : ''}>${esc(v)}</option>`).join('')}</select></div>` : ''}
        <div class="row">
          <div style="display:flex;align-items:center"><div class="qty"><button type="button" data-l-step="-1" aria-label="Giảm">${icon('minus', 16)}</button><input type="text" inputmode="${step}" value="${String(l.qty).replace('.', ',')}" aria-label="Số lượng ${esc(p.name)}" data-l-qty><button type="button" data-l-step="1" aria-label="Tăng">${icon('plus', 16)}</button></div>
          ${units.length > 1 ? `<select data-l-unit aria-label="Đơn vị" style="margin-left:6px">${units.map((u) => `<option ${u === l.unit ? 'selected' : ''}>${esc(u)}</option>`).join('')}</select>` : `<span class="unit-label">${esc(l.unit)}</span>`}</div>
          <span style="font-weight:700" class="tnum">${l.price ? formatVnd(lineTotal(l.price, l.qty)) : '<span style="color:var(--navy);font-size:13px">Chờ báo giá</span>'}</span>
        </div>
        <input type="text" placeholder="Ghi chú (màu, hãng, kích thước…)" value="${esc(l.note)}" data-l-note aria-label="Ghi chú cho ${esc(p.name)}" maxlength="120">
        <button type="button" class="rm" data-l-remove>${icon('trash', 15)}Xóa</button>
      </div></div>`;
  }).join('');
  const msg = quoteMessage(lines);
  foot.innerHTML = `
    ${sum.priced ? `<div class="sum-row"><span>Tạm tính (${sum.priced} mặt hàng có giá)</span><b>${formatVnd(sum.subtotal)}</b></div>` : ''}
    ${sum.pending ? `<div class="pending-note">${icon('info', 16)}<span><b>${sum.pending} mặt hàng đang chờ báo giá</b>, không tính vào tổng tiền. Cửa hàng sẽ báo giá sau khi nhận yêu cầu.</span></div>` : ''}
    <details><summary class="link-more" style="cursor:pointer">Xem nội dung tin nhắn</summary><textarea class="msg-preview" readonly aria-label="Nội dung tin nhắn" style="margin-top:6px">${esc(msg)}</textarea></details>
    <a class="btn btn-cta btn-lg" href="${smsHref(msg)}" data-cart-sms>${icon('sms', 20)}Gửi yêu cầu báo giá qua SMS</a>
    <div class="btn-row"><a class="btn btn-blue" href="${links.tel}" data-track="click_call">${icon('phone', 18)}Gọi điện</a><button class="btn btn-ghost" type="button" data-cart-copy>${icon('copy', 18)}Sao chép</button></div>
    <div class="btn-row"><button class="btn btn-ghost btn-sm" type="button" data-cart-pdf>${icon('printer', 16)}Xuất PDF</button><button class="btn btn-ghost btn-sm" type="button" data-cart-share>${icon('share', 16)}Chia sẻ giỏ</button></div>
    ${store.zalo ? `<button class="btn btn-ghost" type="button" data-cart-zalo>Sao chép & mở Zalo</button>` : ''}
    <p class="muted" style="font-size:12.5px">Bấm gửi sẽ mở ứng dụng tin nhắn, bạn tự xác nhận gửi. Đơn hàng được xác nhận khi cửa hàng trả lời.</p>`;
}
document.addEventListener('click', async (e) => {
  const t = e.target;
  const line = t.closest('.cart-line');
  if (line) {
    const key = line.dataset.key;
    const st = t.closest('[data-l-step]');
    if (st) {
      const inp = $('[data-l-qty]', line); const cur = parseQty(inp.value) || 1; const nq = Math.max(0, Math.round((cur + Number(st.dataset.lStep)) * 100) / 100);
      if (nq <= 0) { removeWithUndo(key); return; }
      S.updateLine(key, { qty: nq }); line.querySelector('.qty')?.classList.add('tick'); return;
    }
    if (t.closest('[data-l-remove]')) { removeWithUndo(key); return; }
  }
  if (t.closest('[data-cart-copy]')) { const ok = await copyText(quoteMessage(S.cartLines())); toast(ok ? 'Đã sao chép nội dung yêu cầu' : 'Không sao chép được, hãy chọn nội dung để sao chép'); track('request_quote', { method: 'copy', items_count: S.cartLines().length }); }
  if (t.closest('[data-cart-sms]')) track('click_sms', { items_count: S.cartLines().length }), track('request_quote', { method: 'sms', items_count: S.cartLines().length, pending_count: summarize(S.cartLines()).pending });
  if (t.closest('[data-cart-zalo]')) { await copyText(quoteMessage(S.cartLines())); track('click_zalo'); open(`https://zalo.me/${store.zalo}`, '_blank', 'noopener'); }
  if (t.closest('[data-cart-pdf]')) { const l = S.cartLines(); printQuote({ rows: l.map((x) => ({ name: x.name, spec: x.variant, qty: x.qty, unit: x.unit, note: x.note })) }); }
  if (t.closest('[data-cart-share]')) {
    const url = `${location.origin}${base}/gio-hang/?share=${encodeShare(S.cartLines())}`;
    if (navigator.share) { try { await navigator.share({ title: 'Danh sách vật tư', url }); } catch { /* huỷ */ } } else { await copyText(url); toast('Đã sao chép liên kết giỏ hàng'); }
  }
});
function removeWithUndo(key) {
  const before = S.cartLines().find((l) => l.key === key);
  S.removeLine(key);
  track('remove_from_cart', { item_id: before?.id });
  if (before) toast(`Đã xóa ${before.name}`, { label: 'Hoàn tác', run: () => S.addToCart(before.id, { qty: before.qty, variant: before.variant, unit: before.unit, note: before.note }) });
}
document.addEventListener('change', (e) => {
  const line = e.target.closest('.cart-line'); if (!line) return;
  const key = line.dataset.key;
  if (e.target.matches('[data-l-qty]')) {
    const q = parseQty(e.target.value);
    if (q) S.updateLine(key, { qty: q }); else { e.target.value = ''; toast('Số lượng không hợp lệ'); renderAll(); }
  }
  if (e.target.matches('[data-l-variant]')) S.updateLine(key, { variant: e.target.value });
  if (e.target.matches('[data-l-unit]')) S.updateLine(key, { unit: e.target.value });
  if (e.target.matches('[data-l-note]')) S.updateLine(key, { note: e.target.value.slice(0, 120) });
});
document.addEventListener('keydown', (e) => { if (e.key === 'Enter' && e.target.matches('[data-l-qty],[data-l-note]')) e.target.blur(); });

function renderAll() {
  // Không vẽ lại khi người dùng đang gõ trong giỏ để giữ con trỏ.
  if (!document.activeElement?.closest?.('.cart-line') || document.activeElement.matches('button')) renderCart();
  document.dispatchEvent(new CustomEvent('tl:render'));
}
document.addEventListener('tl:change', () => { refreshCounts(); renderAll(); });

$$('[data-open-cart]').forEach((b) => b.addEventListener('click', () => { renderCart(); openDialog(drawer); track('view_cart', { items_count: S.cartLines().length }); }));
$$('[data-open-menu]').forEach((b) => b.addEventListener('click', () => openDialog($('#menu-drawer'))));

/* ---------- Nút trên thẻ sản phẩm (event delegation) ---------- */
export function addProduct(id, opts = {}, from) {
  if (!S.addToCart(id, opts)) return;
  const p = byId[id];
  fly(from); refreshCounts(true);
  track('add_to_cart', { item_id: id, item_name: p.name, item_category: p.cat, quantity: opts.qty || 1, currency: 'VND', ...(hasPrice(p) ? { value: p.price * (opts.qty || 1) } : {}) });
  toast(`Đã thêm ${p.name}`, { label: 'Xem giỏ', run: () => { renderCart(); openDialog(drawer); } });
}
export function askNow(id, opts = {}) {
  const p = byId[id];
  const line = { name: p.name, variant: opts.variant ?? p.variants?.[0], qty: opts.qty || 1, unit: opts.unit || p.unit };
  const msg = quoteMessage([line]);
  track('request_quote', { method: 'ask_now', item_id: id });
  quickView(id, msg);
}
document.addEventListener('click', (e) => {
  const add = e.target.closest('[data-add]'); if (add) { e.preventDefault(); addProduct(add.dataset.add, {}, add); return; }
  const fav = e.target.closest('[data-fav]');
  if (fav) { e.preventDefault(); const on = S.toggleFav(fav.dataset.fav); toast(on ? 'Đã lưu vào Yêu thích' : 'Đã bỏ khỏi Yêu thích'); return; }
  const q = e.target.closest('[data-quick]'); if (q) { e.preventDefault(); quickView(q.dataset.quick); return; }
  const ask = e.target.closest('[data-ask]'); if (ask) { e.preventDefault(); askNow(ask.dataset.ask); return; }
  const tr = e.target.closest('[data-track]'); if (tr) track(tr.dataset.track, { page: location.pathname });
  const cp = e.target.closest('[data-copy]'); if (cp) { copyText(cp.dataset.copy).then((ok) => toast(ok ? 'Đã sao chép địa chỉ' : 'Không sao chép được')); }
  const lm = e.target.closest('[data-load-map]');
  if (lm) { const box = lm.closest('[data-map]'); box.innerHTML = `<iframe src="${box.dataset.src}" title="Bản đồ ${esc(store.name)}" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe>`; track('click_direction', { method: 'map_embed' }); }
  const nq = e.target.closest('[data-need-quote]');
  if (nq) {
    const panel = nq.closest('.need-panel'); const need = needs.find((n) => n.slug === nq.dataset.needQuote);
    const picked = $$('input:checked', panel).map((i) => catBySlug[i.value].name);
    if (!picked.length) { toast('Hãy chọn ít nhất một nhóm vật tư'); return; }
    const msg = `Chào Điện Nước Thành Long,\n${need.label.replace('Tôi', 'mình')}. Mình cần hỏi giá các nhóm vật tư:\n${picked.map((x, i) => `${i + 1}. ${x}`).join('\n')}\nNhờ cửa hàng tư vấn và báo giá giúp mình.`;
    track('request_quote', { method: 'need', item_list_name: need.slug });
    showMessage('Hỏi giá theo nhu cầu', msg);
  }
});

/* ---------- Xem nhanh ---------- */
const qv = $('#quick-view');
export function showMessage(title, msg) {
  $('[data-quick-body]').innerHTML = `<div class="dr-head"><h2>${esc(title)}</h2><button class="icon-btn" type="button" data-close aria-label="Đóng">${icon('x', 22)}</button></div>
  <div style="padding:20px;display:grid;gap:12px"><label class="lbl" for="qv-msg">Nội dung tin nhắn (có thể sửa)</label><textarea id="qv-msg" class="msg-preview" rows="7">${esc(msg)}</textarea>
  <a class="btn btn-cta btn-lg" href="${smsHref(msg)}" data-qv-sms data-track="click_sms">${icon('sms', 20)}Gửi qua SMS</a>
  <div class="btn-row"><a class="btn btn-blue" href="${links.tel}" data-track="click_call">${icon('phone', 18)}Gọi ${store.phoneDisplay}</a><button class="btn btn-ghost" type="button" data-qv-copy>${icon('copy', 18)}Sao chép</button></div></div>`;
  const ta = $('#qv-msg'), sms = $('[data-qv-sms]');
  ta.oninput = () => { sms.href = smsHref(ta.value); };
  $('[data-qv-copy]').onclick = async () => toast((await copyText(ta.value)) ? 'Đã sao chép' : 'Không sao chép được');
  openDialog(qv);
}
export function quickView(id, askMsg) {
  const p = byId[id]; if (!p) return;
  if (askMsg) return showMessage(`Hỏi giá: ${p.name}`, askMsg);
  track('view_item', { item_id: id, item_name: p.name, item_category: p.cat, item_list_name: 'quick_view' });
  $('[data-quick-body]').innerHTML = `<div class="dr-head"><h2>${esc(p.name)}</h2><button class="icon-btn" type="button" data-close aria-label="Đóng">${icon('x', 22)}</button></div>
  <div class="pd" style="padding:20px;gap:24px"><div class="pd-main" style="cursor:default">${p.image ? `<img src="${base}/images/products/${p.image}" alt="${esc(p.name)} (ảnh minh họa)" width="400" height="400">` : `<div class="ph">${icon(catBySlug[p.cat]?.icon, 80)}</div>`}</div>
  <div><p class="muted tnum">${p.id} · ${esc(catBySlug[p.cat]?.name)}</p><div class="pd-price">${hasPrice(p) ? `<b class="tnum">${formatVnd(p.price)}</b>` : '<span class="ask">Liên hệ báo giá</span>'}</div>
  <p>${esc(p.desc)}</p><table class="spec-table" style="margin-top:12px"><tbody>${Object.entries(p.specs).map(([k, v]) => `<tr><th>${esc(k)}</th><td>${esc(v)}</td></tr>`).join('')}</tbody></table>
  <div style="display:grid;gap:8px;margin-top:16px"><button class="btn btn-cta" type="button" data-add="${p.id}">${icon('cart', 18)}Thêm vào giỏ</button><a class="btn btn-ghost" href="${pUrl(p)}">Xem chi tiết ${icon('arrow-right', 18)}</a></div></div></div>`;
  openDialog(qv);
}

/* ---------- Hiệu ứng xuất hiện ---------- */
if (!reduced && 'IntersectionObserver' in window) {
  const io = new IntersectionObserver((es) => es.forEach((x) => { if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); } }), { rootMargin: '0px 0px -40px' });
  $$('.reveal').forEach((el, i) => { el.style.transitionDelay = (i % 8) * 35 + 'ms'; io.observe(el); });
} else $$('.reveal').forEach((el) => el.classList.add('in'));

/* ---------- Giỏ hàng được chia sẻ qua URL ---------- */
const shared = new URLSearchParams(location.search).get('share');
if (shared) {
  const items = decodeShare(shared).filter((x) => byId[x.id]);
  if (items.length && confirm(`Thêm ${items.length} mặt hàng từ danh sách được chia sẻ vào giỏ hàng của bạn?`)) {
    items.forEach((x) => S.addToCart(x.id, { qty: x.qty, variant: x.variant }));
    history.replaceState(null, '', location.pathname);
  }
}

refreshCounts();
document.documentElement.classList.add('js');
