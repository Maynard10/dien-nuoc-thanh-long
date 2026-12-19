/** Mọi phép tính tiền dùng số nguyên VND. Không dùng số thực. */
export function toVnd(v) {
  if (typeof v === 'number') return Number.isSafeInteger(v) && v >= 0 ? v : null;
  if (typeof v === 'string') {
    const digits = v.replace(/[^\d]/g, '');
    if (!digits) return null;
    const n = Number(digits);
    return Number.isSafeInteger(n) ? n : null;
  }
  return null;
}

export const formatVnd = (n) => n.toLocaleString('vi-VN').replace(/,/g, '.') + ' ₫';

/** Nhân đơn giá × số lượng; số lượng có thể là số thập phân (vd 2.5 kg) nên làm tròn đến đồng ở từng dòng. */
export function lineTotal(price, qty) {
  // qty lưu tối đa 2 chữ số thập phân -> nhân 100 để giữ số nguyên.
  const q100 = Math.round(qty * 100);
  return Math.round((price * q100) / 100);
}
