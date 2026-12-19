// Trạng thái phía trình duyệt (localStorage). Không chứa thông tin cá nhân.
import { byId } from '../lib/catalog.js';
import { lineKey, parseQty, MAX_QTY } from '../lib/cart.js';

const K = { cart: 'tl.cart.v2', fav: 'tl.fav', hist: 'tl.searchHistory', lists: 'tl.lists', legacy: 'tlList' };
const read = (k, d) => { try { const v = JSON.parse(localStorage.getItem(k)); return v ?? d; } catch { return d; } };
const write = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* private mode */ } };
const emit = () => document.dispatchEvent(new CustomEvent('tl:change'));

/** Dòng giỏ hàng đầy đủ: tên và giá luôn lấy từ danh mục hiện tại để không dùng giá cũ. */
export function cartLines() {
  return read(K.cart, []).map((l) => {
    const p = byId[l.id];
    if (!p) return null;
    return { key: lineKey(l.id, l.variant), id: l.id, name: p.name, unit: l.unit || p.unit, qty: l.qty, variant: l.variant, note: l.note || '', price: Number.isInteger(p.price) && p.price > 0 ? p.price : null, product: p };
  }).filter(Boolean);
}
const rawCart = () => read(K.cart, []);
const saveCart = (c) => { write(K.cart, c); emit(); };

export function addToCart(id, { qty = 1, variant, unit, note } = {}) {
  const p = byId[id]; if (!p) return false;
  const v = variant ?? p.variants?.[0];
  const c = rawCart();
  const found = c.find((l) => l.id === id && (l.variant || '') === (v || ''));
  if (found) found.qty = Math.min(MAX_QTY, Math.round((found.qty + qty) * 100) / 100);
  else c.push({ id, variant: v, unit: unit || p.unit, qty, note: note || '' });
  saveCart(c); return true;
}
export function updateLine(key, patch) {
  const c = rawCart();
  const l = c.find((x) => lineKey(x.id, x.variant) === key); if (!l) return;
  if ('qty' in patch) { const q = parseQty(patch.qty); if (!q) return; l.qty = q; }
  for (const k of ['variant', 'unit', 'note']) if (k in patch) l[k] = patch[k];
  // Đổi phân loại có thể trùng dòng khác -> gộp.
  const merged = [];
  for (const x of c) {
    const m = merged.find((y) => y.id === x.id && (y.variant || '') === (x.variant || ''));
    if (m) m.qty = Math.min(MAX_QTY, m.qty + x.qty); else merged.push(x);
  }
  saveCart(merged);
}
export function removeLine(key) { saveCart(rawCart().filter((x) => lineKey(x.id, x.variant) !== key)); }
export function clearCart() { saveCart([]); }
export function replaceCart(lines) { saveCart(lines.map(({ id, variant, unit, qty, note }) => ({ id, variant, unit, qty, note }))); }

// Chuyển dữ liệu từ phiên bản website cũ (tlList: {index: qty}).
(function migrate() {
  try {
    const old = localStorage.getItem(K.legacy);
    if (!old || localStorage.getItem(K.cart)) return;
    const map = ['TL-DD-01', 'TL-OC-01', 'TL-CB-01', 'TL-LED-01', 'TL-VOI-01', 'TL-VAN-01', 'TL-PK-01', 'TL-VS-01', 'TL-MB-01'];
    const c = Object.entries(JSON.parse(old)).map(([i, q]) => map[i] && byId[map[i]] ? { id: map[i], variant: byId[map[i]].variants?.[0], unit: byId[map[i]].unit, qty: Number(q) || 1 } : null).filter(Boolean);
    if (c.length) write(K.cart, c);
  } catch { /* bỏ qua */ }
})();

export const favs = () => read(K.fav, []);
export function toggleFav(id) { const f = favs(); const i = f.indexOf(id); i >= 0 ? f.splice(i, 1) : f.unshift(id); write(K.fav, f); emit(); return i < 0; }

export const history = () => read(K.hist, []);
export function pushHistory(q) { q = q.trim(); if (q.length < 2) return; write(K.hist, [q, ...history().filter((x) => x !== q)].slice(0, 6)); }
export function clearHistory() { write(K.hist, []); }

export const lists = () => read(K.lists, []);
export function saveList(name) { const l = lists(); l.unshift({ name: name.slice(0, 80), at: Date.now(), items: rawCart() }); write(K.lists, l.slice(0, 20)); emit(); }
export function deleteList(i) { const l = lists(); l.splice(i, 1); write(K.lists, l); emit(); }
