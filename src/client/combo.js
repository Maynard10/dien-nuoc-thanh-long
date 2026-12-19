import { combos } from '../data/combos.js';
import { byId, hasPrice } from '../lib/catalog.js';
import { summarize, quoteMessage, parseQty } from '../lib/cart.js';
import { formatVnd } from '../lib/money.js';
import { icon } from '../lib/icons.js';
import { catBySlug } from '../data/categories.js';
import { $$, esc, base, toast, fly } from './ui.js';
import { showMessage } from './app.js';
import * as S from './store.js';
import { track } from './analytics.js';

$$('[data-combo-root]').forEach((root) => {
  // Trạng thái từng combo: món nào bật, số lượng, quy cách, sản phẩm thay thế.
  const state = {};
  const init = (c) => (state[c.slug] ||= c.items.map((it) => ({ on: true, id: it.id, qty: it.qty, variant: it.variant ?? byId[it.id]?.variants?.[0], options: [it.id, ...(it.alt || [])] })));
  let cur = root.dataset.combo;

  const render = () => {
    const c = combos.find((x) => x.slug === cur); const rows = init(c);
    const lines = rows.filter((r) => r.on && byId[r.id]).map((r) => ({ id: r.id, name: byId[r.id].name, variant: r.variant, qty: r.qty, unit: byId[r.id].unit, price: hasPrice(byId[r.id]) ? byId[r.id].price : null }));
    const sum = summarize(lines);
    root.innerHTML = `<div class="combo-wrap">
      <div class="combo-tabs" role="tablist" aria-label="Chọn combo">${combos.map((x) => `<button class="combo-tab" type="button" role="tab" aria-selected="${x.slug === cur}" data-c="${x.slug}">${icon(x.icon, 22)}<span><b>${esc(x.name)}</b><small>${esc(x.summary)}</small></span></button>`).join('')}</div>
      <div class="combo-card" role="tabpanel" aria-label="${esc(c.name)}">
        <div class="combo-head"><div><h3>${esc(c.name)}</h3><p class="muted" style="font-size:14px;margin-top:2px">${esc(c.note)}</p></div><span class="chip chip-sm" style="pointer-events:none">${lines.length}/${rows.length} món</span></div>
        ${rows.map((r, k) => { const p = byId[r.id]; if (!p) return ''; return `<div class="combo-row ${r.on ? '' : 'off'}" data-k="${k}">
          <input type="checkbox" ${r.on ? 'checked' : ''} aria-label="Chọn ${esc(p.name)}" data-on>
          <a class="thumb" href="${base}/san-pham/${p.slug}/" tabindex="-1" aria-label="${esc(p.name)}">${p.image ? `<img src="${base}/images/products/${p.image}" alt="" width="56" height="56" loading="lazy">` : icon(catBySlug[p.cat]?.icon, 26)}</a>
          <div style="min-width:0"><b>${esc(p.name)}</b>
            <div style="display:flex;gap:6px;flex-wrap:wrap">
            ${r.options.length > 1 ? `<select data-alt aria-label="Sản phẩm thay thế">${r.options.map((o) => `<option value="${o}" ${o === r.id ? 'selected' : ''}>${esc(byId[o]?.name)}</option>`).join('')}</select>` : ''}
            ${p.variants?.length ? `<select data-variant aria-label="Quy cách">${p.variants.map((v) => `<option ${v === r.variant ? 'selected' : ''}>${esc(v)}</option>`).join('')}</select>` : ''}</div></div>
          <div class="qty"><button type="button" data-step="-1" aria-label="Giảm">${icon('minus', 16)}</button><input type="text" inputmode="decimal" value="${r.qty}" aria-label="Số lượng ${esc(p.name)}" data-qty><button type="button" data-step="1" aria-label="Tăng">${icon('plus', 16)}</button></div>
        </div>`; }).join('')}
        <div class="combo-foot"><div>${sum.priced ? `<b class="tnum">${formatVnd(sum.subtotal)}</b> cho ${sum.priced} món có giá · ` : ''}<span class="muted">${sum.pending ? `${sum.pending} món chờ báo giá` : ''}</span></div>
          <div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn btn-ghost" type="button" data-ask-combo ${lines.length ? '' : 'disabled'}>${icon('sms', 18)}Hỏi giá cả combo</button><button class="btn btn-cta" type="button" data-add-combo ${lines.length ? '' : 'disabled'}>${icon('cart', 18)}Thêm ${lines.length} món vào giỏ</button></div></div>
      </div></div>`;
    root._lines = lines;
  };

  root.addEventListener('click', (e) => {
    const tab = e.target.closest('[data-c]'); if (tab) { cur = tab.dataset.c; render(); root.querySelector(`[data-c="${cur}"]`).focus(); track('select_promotion', { promotion_id: 'combo_' + cur }); return; }
    const row = e.target.closest('.combo-row'); const rows = state[cur];
    const st = e.target.closest('[data-step]');
    if (row && st) { const r = rows[row.dataset.k]; r.qty = Math.max(1, Math.round((r.qty + Number(st.dataset.step)) * 100) / 100); render(); return; }
    if (e.target.closest('[data-add-combo]')) {
      root._lines.forEach((l) => { S.addToCart(l.id, { qty: l.qty, variant: l.variant }); track('add_to_cart', { item_id: l.id, quantity: l.qty, item_list_name: 'combo_' + cur }); });
      fly(e.target.closest('button'));
      toast(`Đã thêm ${root._lines.length} món của combo vào giỏ`);
    }
    if (e.target.closest('[data-ask-combo]')) showMessage('Hỏi giá combo', quoteMessage(root._lines));
  });
  root.addEventListener('change', (e) => {
    const row = e.target.closest('.combo-row'); if (!row) return; const r = state[cur][row.dataset.k];
    if (e.target.matches('[data-on]')) r.on = e.target.checked;
    if (e.target.matches('[data-alt]')) { r.id = e.target.value; r.variant = byId[r.id]?.variants?.[0]; }
    if (e.target.matches('[data-variant]')) r.variant = e.target.value;
    if (e.target.matches('[data-qty]')) { const q = parseQty(e.target.value); if (q) r.qty = q; }
    render();
  });
  render();
});
