import { lineTotal } from './money.js';


export const MAX_QTY = 99999;
export const lineKey = (id, variant) => (variant ? `${id}::${variant}` : id);

/** Chuẩn hóa số lượng: chấp nhận "2,5" / "2.5", giới hạn 2 chữ số thập phân, 0 < qty <= MAX_QTY. */
export function parseQty(input) {
  const s = String(input).trim().replace(',', '.');
  if (!/^\d+(\.\d{0,2})?$/.test(s)) return null;
  const n = Number(s);
  if (!(n > 0)) return null;
  return Math.min(MAX_QTY, Math.round(n * 100) / 100);
}

/** Đơn vị đếm (cái, bộ…) chỉ nhận số nguyên; mét và kg nhận số thập phân. */
export const decimalUnit = (u) => /^(mét|m|kg|kilogram)$/i.test(u);

export function summarize(lines) {
  let priced = 0, pending = 0, subtotal = 0, units = 0;
  for (const l of lines) {
    units += 1;
    if (l.price != null && Number.isInteger(l.price) && l.price > 0) {
      priced++;
      subtotal += lineTotal(l.price, l.qty);
    } else pending++;
  }
  return { lines: lines.length, priced, pending, subtotal, units };
}

export function quoteMessage(lines, extra = '', opts = {}) {
  const head = opts.bulk
    ? 'Chào Điện Nước Thành Long,\nmình cần báo giá số lượng cho công trình gồm các vật tư sau:'
    : 'Chào Điện Nước Thành Long,\nmình muốn hỏi giá các sản phẩm sau:';
  const body = lines.map((l, i) => {
    const qty = String(l.qty).replace('.', ',');
    const name = l.variant ? `${l.name} ${l.variant}` : l.name;
    return `${i + 1}. ${name} – ${qty} ${l.unit}${l.note ? ` (${l.note.trim()})` : ''}.`;
  }).join('\n');
  const tail = 'Nhờ cửa hàng kiểm tra hàng và báo giá giúp mình.';
  return [head, '', body, extra.trim() ? `\nGhi chú: ${extra.trim()}` : '', '', tail].filter((x, i, a) => !(x === '' && a[i - 1] === '')).join('\n').trim();
}

/** Chia sẻ giỏ hàng qua URL: id|variant|qty ngăn cách bằng ~ (không chứa dữ liệu cá nhân). */
export function encodeShare(lines) {
  return lines.map((l) => [l.id, l.variant ?? '', l.qty].map((x) => encodeURIComponent(String(x))).join('|')).join('~');
}
export function decodeShare(s) {
  return s.split('~').map((part) => {
    const [id, variant, q] = part.split('|').map((x) => decodeURIComponent(x || ''));
    const qty = parseQty(q);
    return id && qty ? { id, variant: variant || undefined, qty } : null;
  }).filter(Boolean);
}
