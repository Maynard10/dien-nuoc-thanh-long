import { icon } from '../lib/icons.js';
import { store } from '../data/site.js';
import { track } from './analytics.js';

export const $ = (s, r = document) => r.querySelector(s);
export const $$ = (s, r = document) => [...r.querySelectorAll(s)];
export const esc = (s = '') => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
export const base = window.TL_BASE || '';
export const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

export function toast(msg, action) {
  const box = $('[data-toasts]'); if (!box) return;
  const el = document.createElement('div');
  el.className = 'toast';
  el.innerHTML = `${icon('check', 18)}<span>${esc(msg)}</span>`;
  if (action) {
    const b = document.createElement('button'); b.type = 'button'; b.textContent = action.label;
    b.onclick = () => { action.run(); el.remove(); }; el.appendChild(b);
  }
  box.appendChild(el);
  setTimeout(() => { el.classList.add('out'); setTimeout(() => el.remove(), 220); }, 3200);
}

/** Mở dialog, trả focus về nút đã mở khi đóng; bấm nền để đóng. */
export function openDialog(d) {
  if (!d || d.open) return;
  const opener = document.activeElement;
  d.showModal();
  document.documentElement.style.overflow = 'hidden';
  const close = () => d.close();
  d.onclick = (e) => { if (e.target === d || e.target.closest('[data-close]')) close(); };
  d.addEventListener('close', () => { document.documentElement.style.overflow = ''; opener?.focus?.(); }, { once: true });
}

/** Hiệu ứng thêm vào giỏ: chấm cam bay về icon giỏ hàng. */
export function fly(from) {
  if (reduced || !from) return;
  const target = $$('[data-open-cart]').find((b) => b.offsetParent !== null);
  if (!target) return;
  const a = from.getBoundingClientRect(), b = target.getBoundingClientRect();
  const dot = document.createElement('div'); dot.className = 'fly'; dot.innerHTML = icon('cart', 20);
  dot.style.left = a.left + a.width / 2 - 22 + 'px'; dot.style.top = a.top + a.height / 2 - 22 + 'px';
  document.body.appendChild(dot);
  dot.animate([{ transform: 'translate(0,0) scale(1)', opacity: 1 }, { transform: `translate(${b.left - a.left - a.width / 2 + 22}px,${b.top - a.top - a.height / 2 + 22}px) scale(.35)`, opacity: .6 }], { duration: 650, easing: 'cubic-bezier(.5,-0.2,.3,1)' }).onfinish = () => dot.remove();
}

export function smsHref(body) {
  const sep = /iPhone|iPad|iPod|Macintosh/.test(navigator.userAgent) ? '&' : '?';
  return `sms:${store.phone}${sep}body=${encodeURIComponent(body)}`;
}

export async function copyText(text) {
  try { await navigator.clipboard.writeText(text); return true; } catch {
    const t = document.createElement('textarea'); t.value = text; t.style.position = 'fixed'; t.style.opacity = '0';
    document.body.appendChild(t); t.select(); let ok = false; try { ok = document.execCommand('copy'); } catch { /* */ } t.remove(); return ok;
  }
}

/** Phiếu yêu cầu báo giá -> hộp thoại in của trình duyệt (chọn “Lưu thành PDF”). Font Be Vietnam Pro hiển thị đủ tiếng Việt. */
export function printQuote({ title = 'Phiếu yêu cầu báo giá', rows, meta = [], note = '' }) {
  const sheet = $('[data-print-sheet]'); if (!sheet) return;
  const date = new Date().toLocaleString('vi-VN', { timeZone: 'Asia/Ho_Chi_Minh' });
  sheet.innerHTML = `<div class="ps-head"><div><div class="ps-brand">ĐIỆN NƯỚC THÀNH LONG</div><div>${esc(store.address)}</div><div>ĐT: ${store.phoneDisplay} · ${esc(store.hoursText)}</div></div><div style="text-align:right">${esc(date)}</div></div>
  <h1 style="margin-top:14pt">${esc(title)}</h1>${meta.filter((m) => m[1]).map(([k, v]) => `<div><b>${esc(k)}:</b> ${esc(v)}</div>`).join('')}
  <table><thead><tr><th>#</th><th>Vật tư</th><th>Quy cách</th><th>Số lượng</th><th>Đơn vị</th><th>Ghi chú</th></tr></thead><tbody>${rows.map((r, i) => `<tr><td>${i + 1}</td><td>${esc(r.name)}</td><td>${esc(r.spec || '')}</td><td>${esc(String(r.qty).replace('.', ','))}</td><td>${esc(r.unit)}</td><td>${esc(r.note || '')}</td></tr>`).join('')}</tbody></table>
  ${note ? `<p style="margin-top:10pt"><b>Yêu cầu chung:</b> ${esc(note)}</p>` : ''}<p style="margin-top:14pt;font-size:10pt">Phiếu do khách lập trên website. Giá và tình trạng hàng do cửa hàng xác nhận.</p>`;
  document.body.classList.add('printing');
  const done = () => { document.body.classList.remove('printing'); window.removeEventListener('afterprint', done); };
  window.addEventListener('afterprint', done);
  track('download_quote', { items_count: rows.length });
  setTimeout(() => { window.print(); setTimeout(done, 1000); }, 50);
}

export function downloadFile(name, text, type = 'text/csv;charset=utf-8') {
  const blob = new Blob([type.startsWith('text/csv') ? '\ufeff' + text : text], { type });
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name;
  document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500);
}
export const csvCell = (v) => /[",\n;]/.test(String(v ?? '')) ? `"${String(v).replace(/"/g, '""')}"` : String(v ?? '');
