import { byId, products } from '../lib/catalog.js';
import { parseQty } from '../lib/cart.js';
import { norm } from '../lib/search.js';
import { icon } from '../lib/icons.js';
import { $, esc, toast, smsHref, copyText, printQuote, downloadFile, csvCell } from './ui.js';
import * as S from './store.js';
import { track } from './analytics.js';

const root = $('[data-quote]');
const UNITS = ['cái', 'chiếc', 'bộ', 'mét', 'cuộn', 'hộp', 'cây', 'gói', 'kg', 'bóng', 'máy', 'sợi', 'thùng'];
const KEY = 'tl.quoteRows'; // chỉ lưu danh sách vật tư, không lưu tên/số điện thoại khách
if (root) {
  let rows = (() => { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch { return []; } })();
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(rows)); } catch { /* */ } };
  const blank = () => ({ name: '', spec: '', qty: 1, unit: 'cái', note: '' });
  if (!rows.length) rows = [blank(), blank(), blank()];
  const body = $('[data-q-rows]', root);
  const byName = Object.fromEntries(products.map((p) => [norm(p.name), p]));

  const filled = () => rows.filter((r) => r.name.trim());
  function message() {
    const f = filled();
    const name = $('#q-name').value.trim(), when = $('#q-when').value.trim(), note = $('#q-note').value.trim();
    return ['Chào Điện Nước Thành Long,', 'mình cần báo giá vật tư cho công trình' + (name ? ` (${name})` : '') + ':', '',
      ...f.map((r, i) => `${i + 1}. ${r.name}${r.spec ? ' ' + r.spec : ''} – ${String(r.qty).replace('.', ',')} ${r.unit}${r.note ? ` (${r.note})` : ''}.`),
      when ? `\nThời gian cần hàng: ${when}` : '', note ? `Yêu cầu chung: ${note}` : '', '', 'Nhờ cửa hàng kiểm tra hàng và báo giá giúp mình.'].filter((x, i, a) => !(x === '' && a[i - 1] === '')).join('\n');
  }
  function syncMsg() {
    const m = message(), n = filled().length;
    $('#q-msg').value = n ? m : 'Thêm ít nhất một dòng vật tư để tạo nội dung.';
    const sms = $('[data-q-sms]'); sms.href = n ? smsHref(m) : '#'; sms.toggleAttribute('aria-disabled', !n);
  }
  function render() {
    body.innerHTML = rows.map((r, i) => `<tr data-i="${i}">
      <td class="idx">${i + 1}</td>
      <td class="name"><label class="sr-only" for="qn${i}">Tên vật tư dòng ${i + 1}</label><input id="qn${i}" list="q-products" value="${esc(r.name)}" data-k="name" placeholder="Tên vật tư"></td>
      <td class="name"><input value="${esc(r.spec)}" data-k="spec" placeholder="Quy cách, yêu cầu kỹ thuật" aria-label="Quy cách dòng ${i + 1}"></td>
      <td><input class="num" inputmode="decimal" value="${String(r.qty).replace('.', ',')}" data-k="qty" aria-label="Số lượng dòng ${i + 1}"></td>
      <td><select class="unit" data-k="unit" aria-label="Đơn vị dòng ${i + 1}">${[...new Set([r.unit, ...UNITS])].map((u) => `<option ${u === r.unit ? 'selected' : ''}>${esc(u)}</option>`).join('')}</select></td>
      <td class="note"><input value="${esc(r.note)}" data-k="note" placeholder="Ghi chú" aria-label="Ghi chú dòng ${i + 1}"></td>
      <td><button class="icon-btn" type="button" data-del aria-label="Xóa dòng ${i + 1}">${icon('trash', 18)}</button></td></tr>`).join('');
    save(); syncMsg();
  }
  body.addEventListener('change', (e) => {
    const tr = e.target.closest('tr'); const r = rows[tr.dataset.i]; const k = e.target.dataset.k; if (!k) return;
    if (k === 'qty') { const q = parseQty(e.target.value); if (q) r.qty = q; else { toast('Số lượng không hợp lệ'); } }
    else r[k] = e.target.value.slice(0, 200);
    if (k === 'name') { const p = byName[norm(r.name)]; if (p) { r.unit = p.unit; if (!r.spec && p.variants?.length) r.spec = p.variants[0]; } }
    render();
  });
  body.addEventListener('input', (e) => { const tr = e.target.closest('tr'); const k = e.target.dataset.k; if (k && k !== 'qty') { rows[tr.dataset.i][k] = e.target.value.slice(0, 200); save(); syncMsg(); } });
  body.addEventListener('click', (e) => { if (e.target.closest('[data-del]')) { rows.splice(e.target.closest('tr').dataset.i, 1); if (!rows.length) rows.push(blank()); render(); } });
  $('[data-q-add]').onclick = () => { rows.push(blank()); render(); body.querySelector('tr:last-child input')?.focus(); };
  $('[data-q-clear]').onclick = () => { if (confirm('Xóa toàn bộ danh sách vật tư?')) { rows = [blank()]; render(); } };
  ['#q-name', '#q-when', '#q-note'].forEach((s) => $(s).addEventListener('input', syncMsg));

  /** Đọc bảng dán từ Excel (tab) hoặc CSV (dấu phẩy / chấm phẩy). Cột: Tên, Quy cách, SL, Đơn vị, Ghi chú. */
  function parseTable(text) {
    const out = [];
    for (const raw of text.split(/\r?\n/)) {
      const line = raw.trim(); if (!line) continue;
      const sep = line.includes('\t') ? '\t' : line.includes(';') ? ';' : ',';
      const cells = []; let cur = '', q = false;
      for (const ch of line) { if (ch === '"') q = !q; else if (ch === sep && !q) { cells.push(cur.trim()); cur = ''; } else cur += ch; }
      cells.push(cur.trim());
      let [name, spec = '', qty = '', unit = '', note = ''] = cells;
      // Cho phép thứ tự Tên – SL – Đơn vị (3 cột).
      if (cells.length === 3 && parseQty(cells[1])) { spec = ''; qty = cells[1]; unit = cells[2]; }
      if (!name || /^(tên|ten|stt|vật tư|vat tu)/i.test(name) && !parseQty(qty)) continue; // bỏ dòng tiêu đề
      out.push({ name: name.slice(0, 200), spec: spec.slice(0, 200), qty: parseQty(qty) || 1, unit: (unit || byName[norm(name)]?.unit || 'cái').slice(0, 20), note: note.slice(0, 200) });
    }
    return out;
  }
  const addRows = (list, how) => { if (!list.length) { toast('Không đọc được dòng nào'); return; } rows = [...filled(), ...list]; render(); toast(`Đã thêm ${list.length} dòng`); track('request_quote', { method: how, items_count: list.length }); };
  $('[data-q-paste]').onclick = () => { addRows(parseTable($('#q-paste').value), 'paste_excel'); $('#q-paste').value = ''; };
  $('[data-q-file]').onchange = async (e) => {
    const f = e.target.files[0]; if (!f) return;
    if (f.size > 1_000_000) { toast('File quá lớn (tối đa 1 MB)'); return; }
    if (!/\.(csv|txt)$/i.test(f.name)) { toast('Chỉ nhận file .csv hoặc .txt. File Excel hãy “Lưu thành CSV”.'); return; }
    addRows(parseTable(await f.text()), 'import_csv'); e.target.value = '';
  };
  $('[data-q-from-cart]').onclick = () => {
    const l = S.cartLines(); if (!l.length) { toast('Giỏ hàng đang trống'); return; }
    addRows(l.map((x) => ({ name: x.name, spec: x.variant || '', qty: x.qty, unit: x.unit, note: x.note })), 'from_cart');
  };
  $('[data-q-copy]').onclick = async () => { if (!filled().length) return toast('Danh sách đang trống'); toast((await copyText(message())) ? 'Đã sao chép nội dung' : 'Không sao chép được'); track('request_quote', { method: 'copy', items_count: filled().length }); };
  $('[data-q-sms]').addEventListener('click', (e) => { if (!filled().length) { e.preventDefault(); toast('Thêm ít nhất một dòng vật tư'); return; } track('request_quote', { method: 'sms', items_count: filled().length }); });
  $('[data-q-pdf]').onclick = () => { if (!filled().length) return toast('Danh sách đang trống'); printQuote({ title: 'Phiếu yêu cầu báo giá công trình', rows: filled(), meta: [['Công trình / liên hệ', $('#q-name').value.trim()], ['Thời gian cần hàng', $('#q-when').value.trim()]], note: $('#q-note').value.trim() }); };
  $('[data-q-csv]').onclick = () => { if (!filled().length) return toast('Danh sách đang trống'); downloadFile('danh-sach-vat-tu.csv', ['Tên,Quy cách,Số lượng,Đơn vị,Ghi chú', ...filled().map((r) => [r.name, r.spec, r.qty, r.unit, r.note].map(csvCell).join(','))].join('\n')); track('download_quote', { method: 'csv' }); };

  const add = new URLSearchParams(location.search).get('add');
  if (add && byId[add]) { const p = byId[add]; rows = [...filled(), { name: p.name, spec: p.variants?.[0] || '', qty: 1, unit: p.unit, note: '' }]; history.replaceState(null, '', location.pathname); }
  render();
}
