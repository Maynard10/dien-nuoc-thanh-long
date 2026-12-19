import { store, links } from '../data/site.js';
import { storePhotos } from '../data/store-photos.js';
import { esc, u, icon } from './helpers.js';

const star = icon('star', 20);

export function gallery() {
  if (!storePhotos.length) {
    return `<div class="photo-wanted">${icon('image', 22)}<div><b>Ảnh thực tế cửa hàng đang được cập nhật</b><p class="muted" style="margin-top:4px">Website chỉ đăng ảnh do cửa hàng cung cấp. Trong lúc chờ, bạn có thể xem hình mặt tiền trên Google Maps.</p><a class="link-more" href="${links.maps}" target="_blank" rel="noopener">Xem trên Google Maps ${icon('external', 16)}</a></div></div>`;
  }
  return `<div class="gallery" data-gallery>${storePhotos.map((p, i) => `<button type="button" data-lightbox="${i}" aria-label="Phóng to: ${esc(p.alt)}"><img src="${u('/images/store/' + p.file)}" alt="${esc(p.alt)}" width="${p.w}" height="${p.h}" loading="lazy"></button>`).join('')}</div>`;
}

export function mapBox() {
  return `<div class="map-box" data-map data-src="${esc(links.embed)}">
    <div class="map-facade"><div><div class="pin">${icon('pin', 26)}</div><b>${esc(store.name)}</b><p class="muted" style="margin:4px 0 14px">${esc(store.address)}</p>
    <button class="btn btn-blue" type="button" data-load-map>${icon('pin', 18)}Hiện bản đồ Google</button><p class="muted" style="font-size:12.5px;margin-top:10px">Bản đồ do Google cung cấp, chỉ tải khi bạn bấm.</p></div></div>
  </div>`;
}

export function reviewBox() {
  const r = store.googleRating;
  return `<div class="review-box">
    <div><div class="big-rating tnum">${r.value.toFixed(1)}</div></div>
    <div><div class="stars" role="img" aria-label="${r.value} trên 5 sao">${star.repeat(5)}</div><p class="muted" style="font-size:14px">${r.count} đánh giá trên Google Maps (cập nhật ${r.checked})</p></div>
    <div style="margin-left:auto;display:flex;gap:8px;flex-wrap:wrap"><a class="btn btn-ghost btn-sm" href="${links.maps}" target="_blank" rel="noopener">Xem đánh giá trên Google ${icon('external', 16)}</a><a class="btn btn-soft btn-sm" href="${links.maps}" target="_blank" rel="noopener">Chia sẻ trải nghiệm của bạn</a></div>
  </div>`;
}

export function visitSection() {
  return `<section class="section" id="cua-hang" aria-labelledby="h-visit" style="background:#fff;border-top:1px solid var(--line)"><div class="wrap">
  <div class="sec-head"><div><p class="eyebrow">Cửa hàng</p><h2 id="h-visit">Ghé thăm Điện Nước Thành Long</h2><p>Mang theo ảnh hoặc mẫu vật tư cũ để cửa hàng tìm đúng loại nhanh hơn.</p></div></div>
  <div class="visit">
    <div class="sign">
      <div class="sign-plate"><small>CỬA HÀNG</small><b>THÀNH LONG</b><p>${esc(store.signboardTagline)}</p></div>
      <div class="sign-info">
        <div class="info-row">${icon('pin', 20)}<div><b>${esc(store.address)}</b><small>Plus code ${esc(store.plusCode)}</small></div></div>
        <div class="info-row">${icon('clock', 20)}<div><b>${esc(store.hoursText)}</b><small data-open-status-alt>Giờ có thể thay đổi vào dịp lễ, Tết</small></div></div>
        <div class="info-row">${icon('phone', 20)}<div><b class="tnum"><a href="${links.tel}" data-track="click_call">${store.phoneDisplay}</a></b><small>Gọi hoặc nhắn tin SMS</small></div></div>
      </div>
      <div class="sign-actions">
        <a class="btn btn-cta" href="${links.directions}" target="_blank" rel="noopener" data-track="click_direction">${icon('nav', 18)}Chỉ đường</a>
        <a class="btn btn-ghost" href="${links.tel}" data-track="click_call">${icon('phone', 18)}Gọi điện</a>
        <a class="btn btn-ghost" href="${links.maps}" target="_blank" rel="noopener">${icon('external', 18)}Mở Google Maps</a>
        <button class="btn btn-ghost" type="button" data-copy="${esc(store.name + ', ' + store.address)}">${icon('copy', 18)}Sao chép địa chỉ</button>
      </div>
    </div>
    ${mapBox()}
  </div>
  ${reviewBox()}
  ${gallery()}
</div></section>`;
}
