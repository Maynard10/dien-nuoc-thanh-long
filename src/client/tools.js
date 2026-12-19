import { products, byId } from '../lib/catalog.js';
import { categories, catBySlug } from '../data/categories.js';
import { lineTotal, formatVnd, toVnd } from '../lib/money.js';
import { parseQty } from '../lib/cart.js';
import { icon } from '../lib/icons.js';
import { $, $$, esc, base, toast } from './ui.js';
import * as S from './store.js';
import { track } from './analytics.js';

const num = (s) => { const n = Number(String(s).replace(',', '.').trim()); return Number.isFinite(n) && n >= 0 ? n : NaN; };
const fmt = (n, d = 2) => n.toLocaleString('vi-VN', { maximumFractionDigits: d });
const suggest = (ids, label) => `<p style="margin-top:12px;font-size:14px;color:#c3d1ea">${label}: ${ids.map((id) => byId[id]).filter(Boolean).map((p) => `<a style="color:#ffb070;text-decoration:underline" href="${base}/san-pham/${p.slug}/">${esc(p.name)}</a>`).join(', ')}</p>`;
let used = new Set();
const mark = (tool) => { if (!used.has(tool)) { used.add(tool); track('use_calculator', { tool }); } };

/* 1. Điện năng */
const ef = $('[data-tool=energy]');
function energy() {
  const w = num($('#e-w').value), n = num($('#e-n').value), h = num($('#e-h').value), d = num($('#e-d').value);
  const price = toVnd($('#e-p').value);
  const out = $('[data-out=energy]');
  if ([w, n, h, d].some(Number.isNaN) || h > 24) { out.innerHTML = '<small>Nhập số hợp lệ (số giờ mỗi ngày từ 0 đến 24).</small>'; return; }
  const kwh = (w * n * h * d) / 1000;
  const cost = price ? Math.round(kwh * price) : null; // làm tròn đến đồng
  out.innerHTML = `<div class="result-grid"><div><small>Điện năng tiêu thụ</small><b class="tnum">${fmt(kwh)} kWh</b></div><div><small>Trung bình mỗi ngày</small><b class="tnum">${fmt(d ? kwh / d : 0)} kWh</b></div>${cost != null ? `<div><small>Chi phí tham khảo</small><b class="tnum">${formatVnd(cost)}</b></div>` : '<div><small>Chi phí</small><b style="font-size:16px">Nhập đơn giá điện</b></div>'}</div>${suggest(['TL-LED-01', 'TL-LED-02', 'TL-CB-03'], 'Tiết kiệm điện và an toàn hơn với')}`;
  mark('energy');
}
ef?.addEventListener('input', energy);

/* 2. Chiếu sáng: Φ = E × A ÷ (UF × MF) */
const lf = $('[data-tool=light]');
function light() {
  const a = num($('#l-a').value), e = num($('#l-r').value), lm = num($('#l-lm').value);
  const out = $('[data-out=light]');
  if ([a, e, lm].some(Number.isNaN) || !a || !lm) { out.innerHTML = '<small>Nhập diện tích và quang thông hợp lệ.</small>'; return; }
  const total = (e * a) / (0.6 * 0.8);
  const count = Math.ceil(total / lm);
  out.innerHTML = `<div class="result-grid"><div><small>Tổng quang thông cần</small><b class="tnum">${fmt(Math.round(total), 0)} lm</b></div><div><small>Số đèn ${fmt(lm, 0)} lm</small><b class="tnum">${count} đèn</b></div><div><small>Độ rọi mục tiêu</small><b class="tnum">${e} lux</b></div></div>${suggest(['TL-LED-01', 'TL-LED-03', 'TL-LED-02'], 'Gợi ý sản phẩm')}`;
  mark('lighting');
}
lf?.addEventListener('input', light); lf?.addEventListener('change', light);

/* 3. Dự toán: tiền tính bằng số nguyên VND */
const estBody = $('[data-est-rows]');
const est = [{ id: 'TL-DD-02', qty: 100, price: null }, { id: 'TL-ONG-01', qty: 10, price: null }];
function estRender() {
  estBody.innerHTML = est.map((r, i) => {
    const t = r.price != null && r.qty ? lineTotal(r.price, r.qty) : null;
    return `<tr data-i="${i}"><td class="name"><select data-k="id" aria-label="Sản phẩm dòng ${i + 1}">${categories.map((c) => `<optgroup label="${esc(c.name)}">${products.filter((p) => p.cat === c.slug).map((p) => `<option value="${p.id}" ${p.id === r.id ? 'selected' : ''}>${esc(p.name)}</option>`).join('')}</optgroup>`).join('')}</select></td>
      <td><input class="num" inputmode="decimal" data-k="qty" value="${String(r.qty).replace('.', ',')}" aria-label="Số lượng dòng ${i + 1}"> <small class="muted">${esc(byId[r.id].unit)}</small></td>
      <td><input inputmode="numeric" data-k="price" value="${r.price ?? ''}" placeholder="Nhập đơn giá" aria-label="Đơn giá dòng ${i + 1}"></td>
      <td class="tnum" style="padding-top:14px;font-weight:700">${t != null ? formatVnd(t) : '<span class="muted">—</span>'}</td>
      <td><button class="icon-btn" type="button" data-del aria-label="Xóa dòng ${i + 1}">${icon('trash', 18)}</button></td></tr>`;
  }).join('');
  const priced = est.filter((r) => r.price != null);
  const total = priced.reduce((s, r) => s + lineTotal(r.price, r.qty), 0);
  const missing = est.length - priced.length;
  $('[data-out=est]').innerHTML = `<small>Tổng dự toán</small><b class="tnum">${formatVnd(total)}</b>${missing ? `<small>${missing} dòng chưa có đơn giá, chưa tính</small>` : ''}`;
}
if (estBody) {
  estBody.addEventListener('change', (e) => {
    const r = est[e.target.closest('tr').dataset.i], k = e.target.dataset.k;
    if (k === 'id') r.id = e.target.value;
    if (k === 'qty') r.qty = parseQty(e.target.value) || r.qty;
    if (k === 'price') r.price = e.target.value.trim() ? toVnd(e.target.value) : null;
    estRender(); mark('estimate');
  });
  estBody.addEventListener('click', (e) => { if (e.target.closest('[data-del]')) { est.splice(e.target.closest('tr').dataset.i, 1); estRender(); } });
  $('[data-est-add]').onclick = () => { est.push({ id: products[0].id, qty: 1, price: null }); estRender(); };
  estRender();
}

/* 4. So sánh tối đa 3 sản phẩm cùng danh mục */
const cmpBox = $('[data-cmp-selects]');
if (cmpBox) {
  let cat = 'den-led', picks = products.filter((p) => p.cat === cat).slice(0, 2).map((p) => p.id);
  const render = () => {
    const list = products.filter((p) => p.cat === cat);
    cmpBox.innerHTML = `<div class="field"><label for="cmp-cat">Danh mục</label><select id="cmp-cat">${categories.map((c) => `<option value="${c.slug}" ${c.slug === cat ? 'selected' : ''}>${esc(c.name)}</option>`).join('')}</select></div>
      <div class="field" style="grid-column:span 2"><span class="lbl">Sản phẩm (tối đa 3)</span><div class="f-chips">${list.map((p) => `<button type="button" class="chip chip-sm" aria-pressed="${picks.includes(p.id)}" data-pick="${p.id}">${esc(p.name)}</button>`).join('')}</div></div>`;
    const ps = picks.map((id) => byId[id]);
    const keys = [...new Set(ps.flatMap((p) => Object.keys(p.specs)))];
    $('[data-out=cmp]').innerHTML = ps.length < 2 ? '<p class="muted">Chọn ít nhất 2 sản phẩm.</p>' : `<table class="cmp-table"><thead><tr><th>Tiêu chí</th>${ps.map((p) => `<th><a href="${base}/san-pham/${p.slug}/">${esc(p.name)}</a></th>`).join('')}</tr></thead><tbody>
      <tr><th>Giá</th>${ps.map((p) => `<td>${p.price ? formatVnd(p.price) : 'Liên hệ báo giá'}</td>`).join('')}</tr>
      ${keys.map((k) => `<tr><th>${esc(k)}</th>${ps.map((p) => `<td>${esc(p.specs[k] || '—')}</td>`).join('')}</tr>`).join('')}
      <tr><th>Quy cách</th>${ps.map((p) => `<td>${esc((p.variants || []).join(', ') || '—')}</td>`).join('')}</tr>
      <tr><th>Ứng dụng</th>${ps.map((p) => `<td>${esc(p.uses)}</td>`).join('')}</tr>
      <tr><th></th>${ps.map((p) => `<td><button class="btn btn-cta btn-sm" type="button" data-add="${p.id}">Thêm vào giỏ</button></td>`).join('')}</tr></tbody></table>`;
  };
  cmpBox.addEventListener('change', (e) => { if (e.target.id === 'cmp-cat') { cat = e.target.value; picks = products.filter((p) => p.cat === cat).slice(0, 2).map((p) => p.id); render(); } });
  cmpBox.addEventListener('click', (e) => {
    const b = e.target.closest('[data-pick]'); if (!b) return;
    const id = b.dataset.pick;
    if (picks.includes(id)) picks = picks.filter((x) => x !== id);
    else if (picks.length >= 3) { toast('Chỉ so sánh tối đa 3 sản phẩm'); return; } else picks.push(id);
    render(); mark('compare');
  });
  render();
}

/* 5. Danh sách theo công trình */
const listsBox = $('[data-lists]');
function listsRender() {
  const ls = S.lists();
  listsBox.innerHTML = ls.length ? ls.map((l, i) => `<div class="need-cat" style="justify-content:space-between;flex-wrap:wrap"><div><b>${esc(l.name)}</b><br><small class="muted">${l.items.length} mặt hàng · ${new Date(l.at).toLocaleDateString('vi-VN')}</small></div><div style="display:flex;gap:6px"><button class="btn btn-soft btn-sm" type="button" data-load="${i}">Mở vào giỏ</button><button class="icon-btn" type="button" data-rmlist="${i}" aria-label="Xóa danh sách ${esc(l.name)}">${icon('trash', 18)}</button></div></div>`).join('') : '<p class="muted">Chưa có danh sách nào.</p>';
}
if (listsBox) {
  $('[data-lists-form]').addEventListener('submit', (e) => {
    e.preventDefault(); if (!S.cartLines().length) { toast('Giỏ hàng đang trống, hãy thêm sản phẩm trước'); return; }
    S.saveList($('#list-name').value.trim()); $('#list-name').value = ''; toast('Đã lưu danh sách'); mark('project_list');
  });
  listsBox.addEventListener('click', (e) => {
    const ld = e.target.closest('[data-load]'); if (ld) { const l = S.lists()[ld.dataset.load]; if (confirm('Thay giỏ hàng hiện tại bằng danh sách này?')) { S.replaceCart(l.items.filter((x) => byId[x.id])); toast('Đã mở danh sách vào giỏ hàng'); } }
    const rm = e.target.closest('[data-rmlist]'); if (rm && confirm('Xóa danh sách này?')) S.deleteList(Number(rm.dataset.rmlist));
  });
  document.addEventListener('tl:change', listsRender);
  listsRender();
}
if (ef) energy();
if (lf) light();
void catBySlug;
