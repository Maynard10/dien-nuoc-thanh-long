
/** Chỉ hiển thị chương trình active, đã bắt đầu và chưa hết hạn. Bản nháp không bao giờ hiện. */
export function isLive(p, now = Date.now()) {
  if (p.status !== 'active') return false;
  const s = Date.parse(p.start), e = Date.parse(p.end);
  return Number.isFinite(s) && Number.isFinite(e) && s <= now && now < e;
}
export const livePromotions = (list, now = Date.now()) => list.filter((p) => isLive(p, now));

export function countdown(endIso, now = Date.now()) {
  let ms = Math.max(0, Date.parse(endIso) - now);
  const done = ms === 0;
  const d = Math.floor(ms / 864e5); ms -= d * 864e5;
  const h = Math.floor(ms / 36e5); ms -= h * 36e5;
  const m = Math.floor(ms / 6e4); ms -= m * 6e4;
  return { d, h, m, s: Math.floor(ms / 1000), done };
}

/** Số tiền giảm (VND nguyên) cho một tổng tiền, có trần maxDiscount. */
export function discountFor(p, amount) {
  let off = 0;
  if (p.discountPercent) off = Math.floor((amount * p.discountPercent) / 100);
  else if (p.discountAmount) off = p.discountAmount;
  if (p.maxDiscount != null) off = Math.min(off, p.maxDiscount);
  return Math.max(0, Math.min(off, amount));
}
