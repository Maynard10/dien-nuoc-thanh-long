import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
// expect() tối giản trên node:assert để không cần thêm thư viện test.
const expect = (v, msg = "") => {
  const m = {
    toBe: (x) => assert.equal(v, x, msg), toEqual: (x) => assert.deepEqual(v, x, msg),
    toMatch: (r) => assert.match(v, r, msg), toContain: (x) => assert.ok(v.includes(x), `${JSON.stringify(v)} thiếu ${x}`),
    toBeNull: () => assert.equal(v, null, msg), toBeTruthy: () => assert.ok(v, msg), toHaveLength: (n) => assert.equal(v.length, n, msg),
    toMatchObject: (o) => { for (const k in o) assert.deepEqual(v[k], o[k], k); },
  };
  m.not = { toContain: (x) => assert.ok(!v.includes(x), `không được chứa ${x}`) };
  return m;
};

import { products } from '../src/lib/catalog.js';
import { buildIndex, search, searchCategories } from '../src/lib/search.js';
import { summarize, parseQty, quoteMessage, encodeShare, decodeShare } from '../src/lib/cart.js';
import { lineTotal, toVnd, formatVnd } from '../src/lib/money.js';
import { isLive, livePromotions, countdown, discountFor } from '../src/lib/promo.js';
import { openStatus } from '../src/lib/hours.js';
import { store } from '../src/data/site.js';
import { catBySlug } from '../src/data/categories.js';

const idx = buildIndex(products);
const names = (q) => search(idx, q).map((h) => h.p.name);
const cats = (q) => [...new Set(search(idx, q).map((h) => h.p.cat))];

describe('tìm kiếm tiếng Việt', () => {
  it('day dien -> chỉ dây điện', () => {
    expect(names('day dien')[0]).toMatch(/Dây điện/);
    expect(cats('day dien')).toEqual(['day-dien']);
  });
  it('ong 21 -> ống phi 21, không có ống luồn phi 16-25', () => {
    const n = names('ong 21');
    expect(n[0]).toBe('Ống nhựa PVC');
    expect(n).not.toContain('Ống luồn dây điện');
  });
  it('cb -> aptomat', () => expect(cats('cb')).toEqual(['aptomat']));
  it('bong 9w -> đèn LED', () => {
    expect(names('bong 9w')[0]).toBe('Bóng đèn LED bulb');
    expect(cats('bong 9w')).toEqual(['den-led']);
  });
  it('voi rua chen', () => expect(names('voi rua chen')[0]).toBe('Vòi rửa chén'));
  it('may bom tang ap', () => expect(names('may bom tang ap')[0]).toBe('Máy bơm tăng áp'));
  it('có dấu và không dấu như nhau', () => expect(names('Vòi rửa chén')).toEqual(names('voi rua chen')));
  it('sai chính tả nhẹ', () => expect(cats('aptomac')).toContain('aptomat'));
  it('theo mã sản phẩm', () => expect(names('TL-VAN-01')[0]).toBe('Van bi đồng'));
  it('không trả kết quả không liên quan', () => {
    expect(search(idx, 'tivi samsung')).toEqual([]);
    expect(search(idx, 'x')).toEqual([]);
  });
  it('số không khớp lỏng (21 ≠ 210)', () => expect(cats('ong 210')).toEqual([]));
  it('danh mục gợi ý', () => expect(searchCategories('cb').map((c) => c.slug)).toEqual(['aptomat']));
});

describe('dữ liệu', () => {
  it('mọi sản phẩm có danh mục hợp lệ, id và slug duy nhất', () => {
    for (const p of products) expect(catBySlug[p.cat], p.id).toBeTruthy();
    expect(new Set(products.map((p) => p.id)).size).toBe(products.length);
    expect(new Set(products.map((p) => p.slug)).size).toBe(products.length);
  });
  it('không có giá tự bịa', () => {
    for (const p of products) expect(p.price ?? null).toBeNull();
  });
});

describe('giỏ hàng và tiền', () => {
  const L = (o) => ({ key: 'k', id: 'x', name: 'A', unit: 'cái', qty: 1, price: null, ...o });
  it('sản phẩm chưa có giá không tính 0 đồng', () => {
    const s = summarize([L({ price: null, qty: 5 }), L({ price: 12000, qty: 3 })]);
    expect(s).toMatchObject({ priced: 1, pending: 1, subtotal: 36000 });
  });
  it('tính số nguyên, không sai số thực', () => {
    expect(lineTotal(19900, 3)).toBe(59700);
    expect(lineTotal(33333, 2.5)).toBe(83333); // 83332.5 → làm tròn
    expect(summarize([L({ price: 10, qty: 0.1 }), L({ price: 20, qty: 0.2 })]).subtotal).toBe(5);
    let sum = 0; for (let i = 0; i < 1000; i++) sum += lineTotal(1999, 1);
    expect(sum).toBe(1999000);
  });
  it('số lượng lớn, mét thập phân', () => {
    expect(parseQty('100')).toBe(100);
    expect(parseQty('2,5')).toBe(2.5);
    expect(parseQty('1000000')).toBe(99999);
    expect(parseQty('0')).toBeNull();
    expect(parseQty('-3')).toBeNull();
    expect(parseQty('abc')).toBeNull();
  });
  it('toVnd / formatVnd', () => {
    expect(toVnd('1.250.000 ₫')).toBe(1250000);
    expect(toVnd(12.5)).toBeNull();
    expect(formatVnd(1250000)).toBe('1.250.000 ₫');
  });
  it('tin nhắn báo giá đúng mẫu', () => {
    const m = quoteMessage([
      L({ name: 'Dây điện đơn cứng', variant: '2.5 mm²', qty: 100, unit: 'mét' }),
      L({ name: 'Ống nhựa PVC', variant: 'Phi 21', qty: 10, unit: 'cây' }),
    ]);
    expect(m).toContain('1. Dây điện đơn cứng 2.5 mm² – 100 mét.');
    expect(m).toContain('2. Ống nhựa PVC Phi 21 – 10 cây.');
    expect(m.startsWith('Chào Điện Nước Thành Long')).toBe(true);
    expect(m.endsWith('báo giá giúp mình.')).toBe(true);
  });
  it('chia sẻ giỏ hàng mã hóa/giải mã', () => {
    const lines = [L({ id: 'TL-DD-01', variant: '2 × 1.5 mm²', qty: 25.5 }), L({ id: 'TL-PK-04', qty: 2 })];
    expect(decodeShare(encodeShare(lines))).toEqual([{ id: 'TL-DD-01', variant: '2 × 1.5 mm²', qty: 25.5 }, { id: 'TL-PK-04', variant: undefined, qty: 2 }]);
  });
});

describe('khuyến mãi', () => {
  const base = { id: 'a', status: 'active', type: '', name: '', description: '', products: [], conditions: '', start: '2026-12-01T00:00:00+07:00', end: '2026-12-31T00:00:00+07:00', discountPercent: 10, discountAmount: null, maxDiscount: 50000 };
  const t = (s) => Date.parse(s);
  it('ẩn bản nháp, chưa bắt đầu, hết hạn', () => {
    expect(isLive(base, t('2026-12-15T00:00:00+07:00'))).toBe(true);
    expect(isLive({ ...base, status: 'draft' }, t('2026-12-15T00:00:00+07:00'))).toBe(false);
    expect(isLive(base, t('2026-11-30T23:59:59+07:00'))).toBe(false);
    expect(isLive(base, t('2026-12-31T00:00:00+07:00'))).toBe(false);
    expect(livePromotions([base, { ...base, id: 'b', status: 'paused' }], t('2026-12-15T00:00:00+07:00'))).toHaveLength(1);
  });
  it('countdown và mức giảm tối đa', () => {
    expect(countdown(base.end, t('2026-12-30T22:58:30+07:00'))).toEqual({ d: 0, h: 1, m: 1, s: 30, done: false });
    expect(countdown(base.end, t('2027-01-01T00:00:00+07:00')).done).toBe(true);
    expect(discountFor(base, 300000)).toBe(30000);
    expect(discountFor(base, 900000)).toBe(50000);
  });
});

describe('giờ mở cửa theo giờ Việt Nam', () => {
  it('mở 07:00–21:00', () => {
    expect(openStatus(store.hours, new Date('2026-12-19T00:30:00Z')).open).toBe(true); // 07:30 VN
    expect(openStatus(store.hours, new Date('2026-12-18T23:59:00Z')).open).toBe(false); // 06:59 VN
    expect(openStatus(store.hours, new Date('2026-12-19T14:00:00Z')).label).toContain('mở lúc 07:00 ngày mai'); // 21:00 VN
  });
});
