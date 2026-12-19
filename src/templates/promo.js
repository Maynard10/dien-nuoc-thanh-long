import { store, links } from '../data/site.js';
import { esc, u, icon } from './helpers.js';
import { formatVnd } from '../lib/money.js';

/** Thẻ chương trình khuyến mãi thật (status active, còn hạn). Countdown chạy ở client theo thời hạn thật. */
export function promoCard(p) {
  const off = p.discountPercent ? `Giảm ${p.discountPercent}%` : p.discountAmount ? `Giảm ${formatVnd(p.discountAmount)}` : '';
  const fmt = (iso) => new Date(iso).toLocaleString('vi-VN', { timeZone: 'Asia/Ho_Chi_Minh', hour: '2-digit', minute: '2-digit', day: '2-digit', month: '2-digit', year: 'numeric' });
  return `<article class="promo-card" data-promo="${esc(p.id)}" data-end="${esc(p.end)}" data-start="${esc(p.start)}">
    <div class="top"><p class="eyebrow" style="color:#fff">${esc(p.type)}</p><h3 style="margin-top:6px">${esc(p.name)}</h3>${off ? `<p style="font-weight:800;font-size:22px;margin-top:6px">${off}${p.maxDiscount ? ` <small style="font-size:13px;font-weight:600">(tối đa ${formatVnd(p.maxDiscount)})</small>` : ''}</p>` : ''}
      <div class="countdown tnum" data-countdown aria-label="Thời gian còn lại"></div></div>
    <div style="padding:18px 20px;display:grid;gap:10px">
      <p>${esc(p.description)}</p>
      ${p.conditions ? `<p class="muted"><b>Điều kiện:</b> ${esc(p.conditions)}</p>` : ''}
      <p class="muted tnum">Từ ${fmt(p.start)} đến ${fmt(p.end)}</p>
      <button class="btn btn-cta" type="button" data-promo-ask="${esc(p.id)}">${icon('sms', 18)}Hỏi áp dụng ưu đãi</button>
    </div></article>`;
}

export function promoSection(live) {
  if (live.length) {
    return `<section class="section" id="khuyen-mai" aria-labelledby="h-promo"><div class="wrap">
      <div class="sec-head"><div><p class="eyebrow">Khuyến mãi</p><h2 id="h-promo">Chương trình đang áp dụng</h2></div><a class="link-more" href="${u('/khuyen-mai/')}">Xem chi tiết ${icon('arrow-right', 18)}</a></div>
      <div class="p-grid" style="grid-template-columns:repeat(auto-fill,minmax(300px,1fr))">${live.map(promoCard).join('')}</div></div></section>`;
  }
  // Chưa có chương trình thật: không dựng khuyến mãi giả, chỉ mời hỏi giá theo số lượng.
  return `<section class="promo-band on-dark section" aria-labelledby="h-promo"><div class="wrap promo-grid">
    <div><p class="eyebrow">Mua số lượng</p><h2 id="h-promo" style="margin-top:10px">Mua cho cả công trình? Hỏi giá theo đơn.</h2>
      <p style="margin-top:12px;max-width:52ch">Hiện chưa có chương trình khuyến mãi công khai. Gửi danh sách và số lượng, cửa hàng sẽ báo giá cho cả đơn và cho biết ưu đãi nếu có.</p>
      <div class="slide-ctas"><a class="btn btn-cta btn-lg" href="${u('/bao-gia-cong-trinh/')}">${icon('clipboard', 20)}Gửi danh sách vật tư</a><a class="btn btn-outline-light btn-lg" href="${links.tel}" data-track="click_call">${icon('phone', 20)}${store.phoneDisplay}</a></div></div>
    <ol class="promo-steps" role="list">
      <li><div><b>Chọn vật tư</b><br><span style="color:#c9d6ec">Thêm sản phẩm vào giỏ hoặc dán danh sách từ Excel.</span></div></li>
      <li><div><b>Gửi yêu cầu</b><br><span style="color:#c9d6ec">Nhắn tin SMS, gọi điện hoặc in phiếu PDF mang ra cửa hàng.</span></div></li>
      <li><div><b>Nhận báo giá</b><br><span style="color:#c9d6ec">Cửa hàng kiểm tra hàng và báo giá cho cả đơn.</span></div></li>
    </ol>
  </div></section>`;
}
