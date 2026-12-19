import { store, links } from '../data/site.js';
import { categories, catBySlug } from '../data/categories.js';
import { combos, needs } from '../data/combos.js';
import { products, byId } from '../lib/catalog.js';
import { esc, u, icon, productCard, imgUrl } from './helpers.js';
import { promoSection } from './promo.js';
import { visitSection } from './visit.js';

const TABS = [
  ['featured', 'Nổi bật'], ['new', 'Mới'], ['sale', 'Đang khuyến mãi'], ['home', 'Cho gia đình'], ['pro', 'Cho thợ & công trình'],
];

export function homeBody(livePromos) {
  const tabLists = Object.fromEntries(TABS.map(([k]) => [k, products.filter((p) => (k === 'sale' ? p.oldPrice && p.price : p.tags?.includes(k)))]));
  const tabs = TABS.filter(([k]) => tabLists[k].length); // chỉ hiện tab có dữ liệu thật
  const comboFirst = combos[0];

  return `
<section class="hero" aria-roledescription="carousel" aria-label="Giới thiệu Điện Nước Thành Long" data-carousel>
  <div class="slides" data-slides tabindex="0" aria-live="off">
    <div class="slide slide-a" role="group" aria-roledescription="slide" aria-label="1 trên 3">
      <img class="bg" src="${u('/images/banners/hero-1280.webp')}" srcset="${u('/images/banners/hero-768.webp')} 768w, ${u('/images/banners/hero-1280.webp')} 1280w, ${u('/images/banners/hero.webp')} 2022w" sizes="100vw" alt="" width="1280" height="493" fetchpriority="high">
      <div class="wrap"><div class="slide-copy">
        <p class="eyebrow">${esc(store.locality)} · ${esc(store.region)}</p>
        <h1>Điện Nước <span>Thành Long</span></h1>
        <p>Vật tư điện nước cho gia đình và công trình. ${esc(store.signboardTagline)} tại ${esc(store.street)}.</p>
        <div class="slide-ctas">
          <a class="btn btn-cta btn-lg" href="${u('/san-pham/')}">${icon('grid', 20)}Khám phá sản phẩm</a>
          <a class="btn btn-outline-light btn-lg" href="${links.tel}" data-track="click_call">${icon('phone', 20)}Gọi tư vấn</a>
          <a class="btn btn-outline-light btn-lg" href="${links.directions}" target="_blank" rel="noopener" data-track="click_direction">${icon('nav', 20)}Chỉ đường</a>
        </div>
      </div></div>
      <span class="img-note">Ảnh minh họa sản phẩm</span>
    </div>
    <div class="slide slide-b" role="group" aria-roledescription="slide" aria-label="2 trên 3">
      <div class="wrap"><div class="slide-copy">
        <p class="eyebrow">Cho thợ & nhà thầu</p>
        <h2 class="h1">Gửi một danh sách,<br><span>nhận báo giá cả đơn</span></h2>
        <p>Dán danh sách vật tư từ Excel, nhập số lượng từng dòng và gửi cho cửa hàng qua tin nhắn hoặc in ra PDF.</p>
        <div class="slide-ctas"><a class="btn btn-cta btn-lg" href="${u('/bao-gia-cong-trinh/')}">${icon('clipboard', 20)}Lập danh sách báo giá</a><a class="btn btn-outline-light btn-lg" href="${u('/combo/')}">${icon('boxes', 20)}Xem combo vật tư</a></div>
      </div></div>
      <div class="slide-art" aria-hidden="true"><div class="sheet">
        <div class="sheet-head"><span>Yêu cầu báo giá</span>${icon('clipboard', 20)}</div>
        <div class="sheet-row"><b>Dây điện đơn 2.5 mm²</b><span class="tnum">100</span><span>mét</span></div>
        <div class="sheet-row"><b>Ống PVC phi 21</b><span class="tnum">10</span><span>cây</span></div>
        <div class="sheet-row"><b>Co 90° phi 21</b><span class="tnum">20</span><span>cái</span></div>
        <div class="sheet-row"><b>Aptomat 1 cực 16A</b><span class="tnum">6</span><span>cái</span></div>
        <div class="sheet-foot"><span>4 mặt hàng chờ báo giá</span><span class="stamp">${icon('check', 14)}Sẵn sàng gửi</span></div>
      </div></div>
    </div>
    <div class="slide slide-c" role="group" aria-roledescription="slide" aria-label="3 trên 3">
      <div class="wrap"><div class="slide-copy">
        <p class="eyebrow">Công cụ miễn phí</p>
        <h2 class="h1">Tính trước,<br><span>mua đúng và đủ</span></h2>
        <p>Ước tính điện năng tiêu thụ, số bóng đèn cho từng phòng và chi phí vật tư trước khi ra cửa hàng.</p>
        <div class="slide-ctas"><a class="btn btn-cta btn-lg" href="${u('/cong-cu/')}">${icon('calculator', 20)}Dùng công cụ</a><a class="btn btn-outline-light btn-lg" href="${u('/kien-thuc/')}">${icon('book-open', 20)}Kiến thức điện nước</a></div>
      </div></div>
      <div class="slide-art tool-art" aria-hidden="true">
        <div>${icon('zap', 22)}<small>Điện năng</small><b class="tnum">kWh</b></div>
        <div>${icon('bulb', 22)}<small>Chiếu sáng</small><b class="tnum">lux · lm</b></div>
        <div>${icon('calculator', 22)}<small>Dự toán</small><b class="tnum">VND</b></div>
        <div>${icon('compare', 22)}<small>So sánh</small><b>3 món</b></div>
      </div>
    </div>
  </div>
  <div class="hero-ctrl"><div class="wrap">
    <div class="dots" role="tablist" aria-label="Chọn banner">${[1, 2, 3].map((n) => `<button type="button" role="tab" aria-label="Banner ${n}" aria-current="${n === 1}" data-dot="${n - 1}"></button>`).join('')}</div>
    <div class="arrows"><button type="button" data-prev aria-label="Banner trước">${icon('chevron-left', 22)}</button><button type="button" data-next aria-label="Banner tiếp theo">${icon('chevron-right', 22)}</button></div>
  </div></div>
</section>

<section class="trust" aria-label="Thông tin nhanh"><div class="wrap"><ul>
  <li><span class="ic-wrap">${icon('clock', 20)}</span><div><b>Mở cửa ${esc(store.hoursText)}</b><small data-open-status-alt>Theo Google Maps</small></div></li>
  <li><span class="ic-wrap">${icon('phone', 20)}</span><div><b class="tnum"><a href="${links.tel}" data-track="click_call">${store.phoneDisplay}</a></b><small>Gọi hoặc nhắn tin hỏi giá</small></div></li>
  <li><span class="ic-wrap">${icon('clipboard', 20)}</span><div><b>Báo giá theo danh sách</b><small>Gửi một lần cho cả đơn</small></div></li>
  <li><span class="ic-wrap">${icon('pin', 20)}</span><div><b><a href="${links.directions}" target="_blank" rel="noopener" data-track="click_direction">${esc(store.street)}</a></b><small>${esc(store.locality)}, ${esc(store.region)}</small></div></li>
</ul></div></section>

<section class="section" id="danh-muc" aria-labelledby="h-cat"><div class="wrap">
  <div class="sec-head"><div><p class="eyebrow">Danh mục</p><h2 id="h-cat">Mua theo ngành hàng</h2><p>Nhóm có nhãn “Hỏi trước” là hàng cần gọi kiểm tra mẫu đang có.</p></div><a class="link-more" href="${u('/san-pham/')}">Xem tất cả sản phẩm ${icon('arrow-right', 18)}</a></div>
  <div class="cat-grid">${categories.map((c) => `<a class="cat-tile reveal" href="${u(`/danh-muc/${c.slug}/`)}">${c.verified ? '' : '<span class="ask">Hỏi trước</span>'}<span class="pic">${c.image ? `<img src="${imgUrl(c.image)}" alt="" width="72" height="72" loading="lazy">` : icon(c.icon, 30)}</span><span>${esc(c.short)}</span></a>`).join('')}</div>
</div></section>

${promoSection(livePromos)}

<section class="section" aria-labelledby="h-feat"><div class="wrap">
  <div class="sec-head"><div><p class="eyebrow">Sản phẩm</p><h2 id="h-feat">Vật tư được hỏi nhiều</h2></div><a class="link-more" href="${u('/san-pham/')}">Xem tất cả ${icon('arrow-right', 18)}</a></div>
  <div class="tabs" role="tablist" aria-label="Nhóm sản phẩm" data-ptabs>${tabs.map(([k, n], i) => `<button class="chip" type="button" role="tab" id="tab-${k}" aria-controls="panel-${k}" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}">${n}</button>`).join('')}</div>
  ${tabs.map(([k], i) => `<div class="p-grid" role="tabpanel" id="panel-${k}" aria-labelledby="tab-${k}" ${i ? 'hidden' : ''} data-list="${k}">${tabLists[k].slice(0, 8).map((p) => productCard(p)).join('')}</div>`).join('')}
  <p class="note-box" style="margin-top:18px">${icon('info', 18)}<span>Hình sản phẩm là ảnh minh họa. Giá, thương hiệu và mẫu mã thực tế được cửa hàng xác nhận khi báo giá.</span></p>
</div></section>

<section class="section needs" id="mua-theo-nhu-cau" aria-labelledby="h-need"><div class="wrap">
  <div class="sec-head"><div><p class="eyebrow">Mua theo nhu cầu</p><h2 id="h-need">Bạn đang cần làm gì?</h2><p>Chọn tình huống, đánh dấu nhóm vật tư cần hỏi và gửi danh sách cho cửa hàng.</p></div></div>
  <div class="need-layout" data-needs>
    <div class="need-list" role="tablist" aria-label="Nhu cầu" aria-orientation="vertical">${needs.map((n, i) => `<button class="need-btn" type="button" role="tab" id="nt-${n.slug}" aria-controls="np-${n.slug}" aria-selected="${i === 0}" tabindex="${i ? -1 : 0}"><span class="ic-wrap">${icon(n.icon, 18)}</span>${esc(n.label)}</button>`).join('')}</div>
    <div>${needs.map((n, i) => `<div class="need-panel" role="tabpanel" id="np-${n.slug}" aria-labelledby="nt-${n.slug}" ${i ? 'hidden' : ''}>
      <h3>${esc(n.label)}</h3>
      <p class="need-tip">${icon('info', 18)}<span>${esc(n.tip)}</span></p>
      ${n.cats.length ? `<div class="need-cats">${n.cats.map((s) => { const c = catBySlug[s]; return `<div class="need-cat"><label><input type="checkbox" value="${c.slug}" checked> ${icon(c.icon, 18)}${esc(c.name)}</label><a href="${u(`/danh-muc/${c.slug}/`)}" class="icon-btn" aria-label="Xem ${esc(c.name)}">${icon('chevron-right', 18)}</a></div>`; }).join('')}</div>
      <div class="slide-ctas" style="margin-top:18px"><button class="btn btn-cta" type="button" data-need-quote="${n.slug}">${icon('sms', 18)}Hỏi giá các nhóm đã chọn</button>${n.quote ? `<a class="btn btn-ghost" href="${u('/bao-gia-cong-trinh/')}">${icon('clipboard', 18)}Lập danh sách công trình</a>` : ''}</div>`
        : `<div class="slide-ctas"><a class="btn btn-cta btn-lg" href="${u('/bao-gia-cong-trinh/')}">${icon('clipboard', 20)}Mở trang báo giá công trình</a><a class="btn btn-ghost btn-lg" href="${links.tel}" data-track="click_call">${icon('phone', 20)}Gọi ${store.phoneDisplay}</a></div>`}
    </div>`).join('')}</div>
  </div>
</div></section>

<section class="section" id="combo" aria-labelledby="h-combo"><div class="wrap">
  <div class="sec-head"><div><p class="eyebrow">Combo vật tư</p><h2 id="h-combo">Danh sách dựng sẵn, chỉnh theo ý bạn</h2><p>Bỏ món không cần, đổi số lượng, chọn quy cách rồi thêm cả combo vào giỏ để hỏi giá.</p></div><a class="link-more" href="${u('/combo/')}">Tất cả combo ${icon('arrow-right', 18)}</a></div>
  <div data-combo-root data-combo="${comboFirst.slug}"></div>
</div></section>

${visitSection()}
`;
}
