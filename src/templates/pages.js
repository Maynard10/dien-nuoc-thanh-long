import { store, links } from '../data/site.js';
import { categories, catBySlug, groups } from '../data/categories.js';
import { combos } from '../data/combos.js';
import { products, related, byId, hasPrice, catVerified } from '../lib/catalog.js';
import { esc, u, abs, icon, productCard, productMedia, priceHtml, crumbs, crumbSchema, pageHead, imgUrl, productUrl } from './helpers.js';
import { promoCard } from './promo.js';
import { visitSection, mapBox, reviewBox, gallery } from './visit.js';
import { articles } from '../content/articles.js';

const HOME = { name: 'Trang chủ', path: '/' };
const callBtn = (cls = 'btn-ghost') => `<a class="btn ${cls}" href="${links.tel}" data-track="click_call">${icon('phone', 18)}Gọi ${store.phoneDisplay}</a>`;

/* ---------- Catalog ---------- */
export function catalogPage() {
  const items = [HOME, { name: 'Sản phẩm', path: '/san-pham/' }];
  return {
    path: '/san-pham/', title: 'Sản phẩm điện nước tại Hội Phú, Gia Lai', scripts: ['catalog.js'],
    description: `Tìm dây điện, ổ cắm, aptomat, đèn LED, ống nước, van, vòi và dụng cụ tại ${store.name}. Lọc theo danh mục, quy cách và gửi danh sách hỏi giá.`,
    schema: [crumbSchema(items), { '@context': 'https://schema.org', '@type': 'ItemList', itemListElement: products.map((p, i) => ({ '@type': 'ListItem', position: i + 1, url: abs(`/san-pham/${p.slug}/`), name: p.name })) }],
    body: `${pageHead({ items, title: 'Tất cả sản phẩm', lead: 'Tìm theo tên, mã, quy cách hoặc nhu cầu. Gõ không dấu cũng được: “ong 21”, “cb”, “bong 9w”.' })}
<section class="section-tight"><div class="wrap catalog" data-catalog>
  <aside class="filters" data-filters aria-label="Bộ lọc">
    <div class="f-head dr-head" style="padding-inline:0"><h2>Bộ lọc</h2><button class="icon-btn" type="button" data-close-filters aria-label="Đóng bộ lọc">${icon('x', 22)}</button></div>
    <div data-filter-groups></div>
  </aside>
  <div>
    <div class="toolbar">
      <button class="btn btn-ghost filter-toggle" type="button" data-open-filters>${icon('sliders', 18)}Bộ lọc</button>
      <p class="result-count" data-count aria-live="polite">${products.length} sản phẩm</p>
      <label class="sr-only" for="sort">Sắp xếp</label>
      <select id="sort" data-sort><option value="rel">Phù hợp nhất</option><option value="name">Tên A–Z</option><option value="cat">Theo danh mục</option></select>
    </div>
    <div class="active-filters" data-active style="margin-bottom:14px"></div>
    <div class="p-grid" data-results>${products.map((p, i) => productCard(p, { eager: i < 2 })).join('')}</div>
    <div data-empty hidden></div>
  </div>
</div></section>`,
  };
}

/* ---------- Category ---------- */
export function categoryPage(c) {
  const list = products.filter((p) => p.cat === c.slug);
  const g = groups[c.group];
  const items = [HOME, { name: 'Sản phẩm', path: '/san-pham/' }, { name: c.name, path: `/danh-muc/${c.slug}/` }];
  const variants = [...new Set(list.flatMap((p) => p.variants || []))];
  return {
    path: `/danh-muc/${c.slug}/`, title: `${c.name} tại Pleiku, Gia Lai`, scripts: [],
    description: `${c.name} tại ${store.name}, ${store.address}. ${list.length} nhóm sản phẩm, hỏi giá theo quy cách và số lượng. Gọi ${store.phoneDisplay}.`,
    schema: [crumbSchema(items)],
    body: `${pageHead({ items, eyebrow: g.name, title: esc(c.name), lead: `${esc(g.intro)} ${c.verified ? '' : 'Nhóm hàng này cần gọi trước để kiểm tra mẫu đang có.'}` })}
<section class="section-tight"><div class="wrap">
  ${c.verified ? '' : `<p class="note-box warn" style="margin-bottom:18px">${icon('alert', 18)}<span>Website chưa xác nhận được mẫu đang bán cho nhóm này. Vui lòng gọi ${store.phoneDisplay} hoặc gửi yêu cầu để cửa hàng kiểm tra trước khi đến.</span></p>`}
  ${variants.length ? `<div class="tabs" aria-label="Quy cách thường hỏi">${variants.slice(0, 14).map((v) => `<a class="chip chip-sm" href="${u(`/san-pham/?cat=${c.slug}&v=${encodeURIComponent(v)}`)}">${esc(v)}</a>`).join('')}</div>` : ''}
  <div class="p-grid">${list.map((p) => productCard(p)).join('') || '<p class="muted">Chưa có sản phẩm trong nhóm này.</p>'}</div>
  <div class="card" style="margin-top:28px;display:flex;gap:16px;flex-wrap:wrap;align-items:center;justify-content:space-between">
    <div><h2>Không thấy đúng mẫu bạn cần?</h2><p class="muted" style="margin-top:6px">Gửi tên, quy cách và số lượng. Cửa hàng sẽ kiểm tra và báo lại.</p></div>
    <div style="display:flex;gap:8px;flex-wrap:wrap"><a class="btn btn-cta" href="${u('/bao-gia-cong-trinh/')}">${icon('clipboard', 18)}Gửi yêu cầu</a>${callBtn()}</div>
  </div>
  <p class="eyebrow" style="margin:32px 0 12px">Danh mục khác</p>
  <div class="tabs" style="flex-wrap:wrap">${categories.filter((x) => x.slug !== c.slug).map((x) => `<a class="chip chip-sm" href="${u(`/danh-muc/${x.slug}/`)}">${esc(x.short)}</a>`).join('')}</div>
</div></section>`,
  };
}

/* ---------- Group SEO landing ---------- */
const groupCopy = {
  'thiet-bi-dien': `<h2>Chọn thiết bị điện cho nhà ở</h2><p>Điện trong nhà an toàn bắt đầu từ việc chọn đúng tiết diện dây, đúng dòng định mức aptomat và thiết bị chống giật cho khu vực ẩm ướt. Khi hỏi giá, bạn nên chuẩn bị:</p><ul><li>Danh sách thiết bị lớn (máy lạnh, bình nóng lạnh, bếp điện, máy bơm) và công suất ghi trên nhãn.</li><li>Chiều dài đường dây ước tính từ tủ điện đến từng phòng.</li><li>Số ổ cắm, công tắc và kiểu lắp (âm tường hay nổi).</li></ul><p>Việc đấu nối tủ điện, đường dây chính nên do thợ điện có kinh nghiệm thực hiện. Cửa hàng hỗ trợ chọn vật tư theo thông số bạn cung cấp.</p>`,
  'den-led': `<h2>Chọn đèn LED theo không gian</h2><p>So sánh đèn bằng quang thông (lumen) thay vì chỉ nhìn công suất (W). Ánh sáng trắng (khoảng 6500K) hợp phòng làm việc, bếp; ánh sáng vàng (khoảng 3000K) hợp phòng ngủ. Dùng <a href="${u('/cong-cu/#chieu-sang')}">công cụ ước tính chiếu sáng</a> để tính số đèn cho từng phòng.</p>`,
  'thiet-bi-nuoc': `<h2>Thiết bị nước cho bếp và phòng tắm</h2><p>Trước khi thay vòi hoặc sen, hãy đo khoảng cách đầu chờ nước, kiểm tra có đường nước nóng không và cỡ ren đang dùng. Mang theo ảnh chụp vị trí lắp để cửa hàng chọn mẫu phù hợp.</p>`,
  'ong-nuoc-va-phu-kien': `<h2>Ống nước và phụ kiện</h2><p>Ống PVC phổ biến cho nước lạnh và thoát nước; ống PPR hàn nhiệt dùng được cho nước nóng. Phụ kiện (co, tê, nối ren, van) phải cùng hệ đường kính với ống. Đọc thêm <a href="${u('/kien-thuc/phan-biet-cac-loai-ong-nuoc/')}">cách phân biệt các loại ống nước</a>.</p>`,
  'may-bom-nuoc': `<h2>Máy bơm và vật tư tưới</h2><p>Để chọn máy bơm, cần biết độ sâu mực nước, chiều cao cần đẩy, chiều dài và đường kính ống. Hãy gọi trước để cửa hàng kiểm tra mẫu đang có.</p>`,
  'dung-cu-va-vat-tu': `<h2>Dụng cụ đồ nghề, hàng sắt và sơn</h2><p>Theo bảng hiệu, cửa hàng kinh doanh dụng cụ đồ nghề, hàng sắt và sơn bên cạnh vật tư điện nước dân dụng. Gửi danh sách món cần mua để cửa hàng kiểm tra.</p>`,
};
export function groupPage(slug) {
  const g = groups[slug];
  const cats = categories.filter((c) => c.group === slug);
  const list = products.filter((p) => cats.some((c) => c.slug === p.cat));
  const items = [HOME, { name: g.name, path: `/${slug}/` }];
  return {
    path: `/${slug}/`, title: g.title, scripts: [],
    description: `${g.intro} Mua tại ${store.name}, ${store.address}. Gọi ${store.phoneDisplay} để hỏi giá.`,
    schema: [crumbSchema(items)],
    body: `${pageHead({ items, eyebrow: 'Điện Nước Thành Long', title: esc(g.title), lead: esc(g.intro) })}
<section class="section-tight"><div class="wrap">
  <div class="tabs" style="flex-wrap:wrap">${cats.map((c) => `<a class="chip" href="${u(`/danh-muc/${c.slug}/`)}">${icon(c.icon, 16)}${esc(c.name)}</a>`).join('')}</div>
  <div class="p-grid">${list.map((p) => productCard(p)).join('')}</div>
  <div class="article-layout" style="margin-top:40px"><div class="prose">${groupCopy[slug] || ''}</div>
  <aside class="card aside-card"><h2>Hỏi giá nhanh</h2><p class="muted" style="margin:6px 0 14px">${esc(store.address)} · ${esc(store.hoursText)}</p><div style="display:grid;gap:8px">${callBtn('btn-cta')}<a class="btn btn-ghost" href="${links.directions}" target="_blank" rel="noopener" data-track="click_direction">${icon('nav', 18)}Chỉ đường</a></div></aside></div>
</div></section>`,
  };
}

/* ---------- Product detail ---------- */
export function productPage(p) {
  const c = catBySlug[p.cat];
  const items = [HOME, { name: 'Sản phẩm', path: '/san-pham/' }, { name: c.name, path: `/danh-muc/${c.slug}/` }, { name: p.name, path: `/san-pham/${p.slug}/` }];
  const rel = related(p, 4);
  const together = (p.cat.startsWith('ong') || p.cat === 'van-nuoc' ? ['TL-PK-01', 'TL-PK-04', 'TL-PK-05'] : p.cat === 'day-dien' ? ['TL-DD-04', 'TL-DC-05', 'TL-CB-01'] : p.cat === 'den-led' ? ['TL-OC-02', 'TL-DD-01'] : ['TL-PK-05', 'TL-DC-03']).map((id) => byId[id]).filter((x) => x && x.id !== p.id).slice(0, 3);
  const units = [p.unit, ...(p.altUnits || [])];
  const faq = [
    ['Sản phẩm này giá bao nhiêu?', hasPrice(p) ? 'Giá hiển thị là giá niêm yết trên website, vui lòng xác nhận lại với cửa hàng khi đặt.' : 'Giá thay đổi theo mẫu, thương hiệu và số lượng. Thêm vào giỏ hoặc bấm “Hỏi giá ngay” để cửa hàng báo giá.'],
    ['Cửa hàng có sẵn hàng không?', catVerified(p) ? `Nhóm hàng này thuộc ngành hàng cửa hàng đang kinh doanh. Mẫu, thương hiệu cụ thể vui lòng gọi ${store.phoneDisplay} để kiểm tra.` : `Website chưa xác nhận mẫu đang có. Vui lòng gọi ${store.phoneDisplay} trước khi đến.`],
    ['Bảo hành thế nào?', 'Bảo hành theo chính sách của nhà sản xuất từng mẫu. Cửa hàng sẽ cho biết điều kiện bảo hành khi báo giá.'],
    ['Mua số lượng lớn có giá tốt hơn không?', 'Gửi yêu cầu báo giá số lượng lớn để cửa hàng báo giá theo đơn.'],
  ];
  const schema = [crumbSchema(items), { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) }];
  // Product schema chỉ khi có giá thật (Google yêu cầu offers/review/rating).
  if (hasPrice(p)) schema.push({ '@context': 'https://schema.org', '@type': 'Product', name: p.name, sku: p.id, description: p.desc, image: p.image ? abs(`/images/products/${p.image}`) : undefined, brand: p.brand ? { '@type': 'Brand', name: p.brand } : undefined, offers: { '@type': 'Offer', priceCurrency: 'VND', price: p.price, url: abs(`/san-pham/${p.slug}/`), seller: { '@id': abs('/#store') } } });

  return {
    path: `/san-pham/${p.slug}/`, title: `${p.name} – ${c.short} tại Gia Lai`, scripts: ['product.js'], ogType: 'product',
    ogImage: p.image ? abs(`/images/products/${p.image}`) : undefined,
    description: `${p.name}: ${p.desc} Hỏi giá tại ${store.name}, ${store.address}. ${store.phoneDisplay}.`.slice(0, 300),
    schema,
    body: `<section class="section-tight" style="background:#fff;border-bottom:1px solid var(--line)"><div class="wrap">
  ${crumbs(items)}
  <div class="pd" style="margin-top:16px" data-product="${p.id}">
    <div class="pd-gallery">
      <div class="pd-main" data-zoom tabindex="0" aria-label="Ảnh sản phẩm, bấm để phóng to">${productMedia(p, { eager: true, size: 600 })}${p.image ? '<span class="img-note" style="color:var(--ink-3);background:#fff">Ảnh minh họa</span>' : ''}</div>
      ${p.image ? `<div class="pd-thumbs"><button type="button" aria-current="true" aria-label="Ảnh 1">${productMedia(p)}</button></div>` : ''}
    </div>
    <div class="pd-info">
      <a class="eyebrow" href="${u(`/danh-muc/${c.slug}/`)}">${esc(c.name)}</a>
      <h1>${esc(p.name)}</h1>
      <div class="pd-meta"><span>Mã: <b class="tnum">${p.id}</b></span><span>Đơn vị: <b>${esc(units.join(' / '))}</b></span>${p.brand ? `<span>Thương hiệu: <b>${esc(p.brand)}</b></span>` : ''}${p.origin ? `<span>Xuất xứ: <b>${esc(p.origin)}</b></span>` : ''}</div>
      <div class="pd-price">${priceHtml(p)}${hasPrice(p) ? '' : '<span class="muted" style="font-size:14px">Giá theo mẫu và số lượng</span>'}</div>
      <p style="color:var(--ink-2)">${esc(p.desc)}</p>
      ${catVerified(p) ? '' : `<p class="note-box warn" style="margin-top:12px">${icon('alert', 18)}<span>Vui lòng gọi trước để kiểm tra mẫu đang có.</span></p>`}
      ${p.variants?.length ? `<span class="opt-label" id="vlabel">Quy cách / phân loại</span><div class="pd-variants" role="radiogroup" aria-labelledby="vlabel" data-variants>${p.variants.map((v, i) => `<button type="button" class="chip" role="radio" aria-checked="${i === 0}" data-variant="${esc(v)}">${esc(v)}</button>`).join('')}</div>` : ''}
      ${units.length > 1 ? `<label class="opt-label" for="unit">Đơn vị tính</label><select id="unit" class="input" style="max-width:200px" data-unit>${units.map((x) => `<option>${esc(x)}</option>`).join('')}</select>` : ''}
      <span class="opt-label">Số lượng</span>
      <div class="buy-row">
        <div class="qty" data-qty><button type="button" data-step="-1" aria-label="Giảm số lượng">${icon('minus', 18)}</button><input type="text" inputmode="decimal" value="1" aria-label="Số lượng" data-qty-input><button type="button" data-step="1" aria-label="Tăng số lượng">${icon('plus', 18)}</button></div>
        <button class="btn btn-cta btn-lg" type="button" data-pd-add>${icon('cart', 20)}Thêm vào giỏ hàng</button>
      </div>
      <div class="pd-ctas">
        <button class="btn btn-blue" type="button" data-pd-ask>${icon('sms', 18)}Hỏi giá ngay</button>
        ${callBtn()}
        <a class="btn btn-ghost" href="${u('/bao-gia-cong-trinh/')}?add=${p.id}">${icon('clipboard', 18)}Báo giá số lượng lớn</a>
        <button class="btn btn-ghost" type="button" data-share>${icon('share', 18)}Chia sẻ</button>
        ${store.zalo ? `<a class="btn btn-ghost" href="https://zalo.me/${store.zalo}" target="_blank" rel="noopener" data-track="click_zalo">Zalo</a>` : ''}
        <button class="btn btn-ghost" type="button" data-fav="${p.id}" aria-pressed="false">${icon('heart', 18)}Yêu thích</button>
      </div>
    </div>
  </div>
</div></section>
<section class="section-tight"><div class="wrap">
  <div class="pd-sections" style="margin-top:0">
    <details class="acc" open><summary>Thông số tham khảo ${icon('chevron-down', 20)}</summary><div class="acc-body"><table class="spec-table"><tbody>
      <tr><th scope="row">Mã sản phẩm</th><td class="tnum">${p.id}</td></tr><tr><th scope="row">Danh mục</th><td>${esc(c.name)}</td></tr>
      ${Object.entries(p.specs).map(([k, v]) => `<tr><th scope="row">${esc(k)}</th><td>${esc(v)}</td></tr>`).join('')}
      ${p.variants?.length ? `<tr><th scope="row">Quy cách thường hỏi</th><td>${esc(p.variants.join(', '))}</td></tr>` : ''}
      <tr><th scope="row">Đơn vị tính</th><td>${esc(units.join(', '))}</td></tr>
    </tbody></table><p class="muted" style="margin-top:10px;font-size:14px">Thông số mang tính tham khảo theo nhóm sản phẩm. Thông số chính xác theo nhãn của mẫu cửa hàng báo giá.</p></div></details>
    <details class="acc" open><summary>Ứng dụng ${icon('chevron-down', 20)}</summary><div class="acc-body"><p>${esc(p.uses)}</p></div></details>
    ${p.guide ? `<details class="acc"><summary>Hướng dẫn lựa chọn ${icon('chevron-down', 20)}</summary><div class="acc-body"><p>${esc(p.guide)}</p></div></details>` : ''}
    <details class="acc"><summary>Bảo hành & đổi trả ${icon('chevron-down', 20)}</summary><div class="acc-body"><p>Bảo hành theo chính sách nhà sản xuất của từng mẫu. Điều kiện đổi trả do cửa hàng xác nhận khi mua. Giữ hóa đơn và bao bì để được hỗ trợ.</p></div></details>
    <details class="acc"><summary>Câu hỏi thường gặp ${icon('chevron-down', 20)}</summary><div class="acc-body">${faq.map(([q, a]) => `<p><b>${esc(q)}</b><br>${esc(a)}</p>`).join('')}</div></details>
  </div>
  ${together.length ? `<div class="sec-head" style="margin-top:40px"><h2>Thường mua cùng</h2></div><div class="p-grid">${together.map((x) => productCard(x)).join('')}</div>` : ''}
  ${rel.length ? `<div class="sec-head" style="margin-top:40px"><h2>Sản phẩm liên quan & thay thế</h2></div><div class="p-grid">${rel.map((x) => productCard(x)).join('')}</div>` : ''}
</div></section>
<div class="sticky-buy" data-sticky-buy><a class="btn btn-ghost call" href="${links.tel}" data-track="click_call" aria-label="Gọi tư vấn">${icon('phone', 18)}</a><button class="btn btn-blue" type="button" data-pd-ask>${icon('sms', 18)}Hỏi giá</button><button class="btn btn-cta" type="button" data-pd-add>${icon('cart', 18)}Thêm vào giỏ</button></div>`,
  };
}

/* ---------- Promotions ---------- */
export function promoPage(live) {
  const items = [HOME, { name: 'Khuyến mãi', path: '/khuyen-mai/' }];
  return {
    path: '/khuyen-mai/', title: 'Khuyến mãi điện nước Gia Lai', scripts: [],
    description: `Chương trình khuyến mãi đang áp dụng tại ${store.name}. Hỏi giá theo số lượng cho công trình. Gọi ${store.phoneDisplay}.`,
    schema: [crumbSchema(items)],
    body: `${pageHead({ items, title: 'Khuyến mãi', lead: 'Chỉ hiển thị chương trình do cửa hàng công bố, còn hiệu lực. Chương trình hết hạn tự ẩn.' })}
<section class="section-tight"><div class="wrap">
  ${live.length ? `<div class="p-grid" style="grid-template-columns:repeat(auto-fill,minmax(300px,1fr))">${live.map(promoCard).join('')}</div>`
    : `<div class="empty card"><span class="ic-wrap">${icon('tag', 30)}</span><h2 class="h3">Hiện chưa có chương trình khuyến mãi công khai</h2><p style="max-width:52ch;margin:8px auto 18px">Mua số lượng cho công trình hoặc thợ mua thường xuyên, hãy gửi danh sách để cửa hàng báo giá theo đơn.</p><div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap"><a class="btn btn-cta" href="${u('/bao-gia-cong-trinh/')}">${icon('clipboard', 18)}Gửi danh sách vật tư</a>${callBtn()}</div></div>`}
</div></section>`,
  };
}

/* ---------- Combos ---------- */
export function comboPage() {
  const items = [HOME, { name: 'Combo vật tư', path: '/combo/' }];
  return {
    path: '/combo/', title: 'Combo vật tư điện nước', scripts: [],
    description: 'Combo vật tư dựng sẵn cho phòng tắm, sửa đường nước, chiếu sáng phòng ngủ, nhà bếp và dụng cụ gia đình. Chỉnh số lượng, bỏ món và hỏi giá cả combo.',
    schema: [crumbSchema(items)],
    body: `${pageHead({ items, title: 'Combo vật tư', lead: 'Danh sách gợi ý để bạn không quên món nào. Cửa hàng kiểm tra quy cách phù hợp trước khi báo giá.' })}
<section class="section-tight"><div class="wrap"><div data-combo-root data-combo="${combos[0].slug}"></div>
<p class="note-box" style="margin-top:18px">${icon('info', 18)}<span>Combo chỉ là danh sách gợi ý. Việc lắp đặt điện cần do người có chuyên môn thực hiện.</span></p></div></section>`,
  };
}

/* ---------- Contractor quote ---------- */
export function quotePage() {
  const items = [HOME, { name: 'Báo giá công trình', path: '/bao-gia-cong-trinh/' }];
  return {
    path: '/bao-gia-cong-trinh/', title: 'Báo giá vật tư điện nước công trình Gia Lai', scripts: ['quote.js'],
    description: `Lập danh sách vật tư điện nước cho công trình, dán từ Excel, nhập CSV, xuất PDF và gửi yêu cầu báo giá đến ${store.name}, Gia Lai.`,
    schema: [crumbSchema(items)],
    body: `${pageHead({ items, eyebrow: 'Cho thợ, chủ nhà & nhà thầu', title: 'Báo giá công trình', lead: 'Lập danh sách vật tư một lần, gửi cho cửa hàng qua tin nhắn hoặc in phiếu PDF. Dữ liệu chỉ lưu trên máy của bạn.' })}
<section class="section-tight"><div class="wrap" style="display:grid;gap:18px" data-quote>
  <div class="card">
    <div class="sec-head" style="margin-bottom:12px"><div><h2>Danh sách vật tư</h2><p class="muted">Gõ tên để chọn từ danh mục hoặc nhập tự do.</p></div>
      <div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn btn-ghost btn-sm" type="button" data-q-from-cart>${icon('cart', 16)}Lấy từ giỏ hàng</button><label class="btn btn-ghost btn-sm" style="cursor:pointer">${icon('upload', 16)}Nhập CSV<input type="file" accept=".csv,.txt,text/csv" hidden data-q-file></label></div></div>
    <div style="overflow-x:auto"><table class="qtable"><thead><tr><th>#</th><th>Tên vật tư</th><th>Quy cách / yêu cầu kỹ thuật</th><th>SL</th><th>Đơn vị</th><th>Ghi chú</th><th><span class="sr-only">Xóa</span></th></tr></thead><tbody data-q-rows></tbody></table></div>
    <datalist id="q-products">${products.map((p) => `<option value="${esc(p.name)}"></option>`).join('')}</datalist>
    <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px"><button class="btn btn-soft" type="button" data-q-add>${icon('plus', 18)}Thêm dòng</button><button class="btn btn-ghost" type="button" data-q-clear>${icon('trash', 18)}Xóa danh sách</button></div>
  </div>
  <div class="grid-2" style="align-items:start">
    <div class="card"><h2>Dán từ Excel</h2><p class="muted" style="margin:6px 0 12px">Copy các cột <b>Tên – Quy cách – Số lượng – Đơn vị</b> trong Excel rồi dán vào đây. File .xlsx hãy lưu dưới dạng CSV để nhập.</p>
      <div class="field"><label for="q-paste">Nội dung dán</label><textarea id="q-paste" rows="5" placeholder="Dây điện đơn	2.5 mm²	100	mét&#10;Ống PVC	Phi 21	10	cây"></textarea></div>
      <button class="btn btn-blue" type="button" style="margin-top:10px" data-q-paste>${icon('list', 18)}Thêm vào danh sách</button></div>
    <div class="card"><h2>Thông tin công trình</h2><p class="muted" style="margin:6px 0 12px">Không bắt buộc. Chỉ dùng để soạn tin nhắn, không lưu lên máy chủ.</p>
      <div style="display:grid;gap:12px">
        <div class="field"><label for="q-name">Tên công trình / người liên hệ</label><input id="q-name" autocomplete="name"></div>
        <div class="field"><label for="q-when">Thời gian cần hàng</label><input id="q-when" placeholder="Ví dụ: trong tuần này"></div>
        <div class="field"><label for="q-note">Yêu cầu kỹ thuật chung</label><textarea id="q-note" rows="3" placeholder="Ví dụ: ưu tiên hàng chính hãng, cần xuất hóa đơn…"></textarea></div>
      </div></div>
  </div>
  <div class="card" data-q-send>
    <h2>Gửi yêu cầu báo giá</h2>
    <p class="muted" style="margin:6px 0 12px">Website chưa có hệ thống nhận đơn trực tuyến. Bấm gửi sẽ mở ứng dụng tin nhắn với nội dung soạn sẵn, bạn tự xác nhận gửi.</p>
    <label class="lbl" for="q-msg">Nội dung tin nhắn</label>
    <textarea id="q-msg" class="msg-preview" readonly style="margin-top:6px"></textarea>
    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:8px;margin-top:12px">
      <a class="btn btn-cta" href="#" data-q-sms data-track="click_sms">${icon('sms', 18)}Gửi qua SMS</a>
      <button class="btn btn-blue" type="button" data-q-copy>${icon('copy', 18)}Sao chép nội dung</button>
      <button class="btn btn-ghost" type="button" data-q-pdf>${icon('printer', 18)}Xuất PDF / In</button>
      <button class="btn btn-ghost" type="button" data-q-csv>${icon('download', 18)}Tải CSV</button>
      ${callBtn()}
    </div>
  </div>
</div></section>`,
  };
}

/* ---------- Tools ---------- */
export function toolsPage() {
  const items = [HOME, { name: 'Công cụ', path: '/cong-cu/' }];
  return {
    path: '/cong-cu/', title: 'Công cụ tính điện năng, chiếu sáng, dự toán vật tư', scripts: ['tools.js'],
    description: 'Công cụ miễn phí: tính điện năng tiêu thụ và tiền điện tham khảo, ước tính số đèn LED theo diện tích, lập dự toán vật tư, so sánh sản phẩm, danh sách mua theo công trình.',
    schema: [crumbSchema(items)],
    body: `${pageHead({ items, title: 'Công cụ tính toán miễn phí', lead: 'Kết quả chỉ để tham khảo khi lên kế hoạch mua vật tư. Thiết kế hệ thống điện cần người có chuyên môn.' })}
<section class="section-tight"><div class="wrap">
  <nav class="tool-nav" aria-label="Công cụ"><a class="chip" href="#dien-nang">${icon('zap', 16)}Điện năng</a><a class="chip" href="#chieu-sang">${icon('bulb', 16)}Chiếu sáng</a><a class="chip" href="#du-toan">${icon('calculator', 16)}Dự toán</a><a class="chip" href="#so-sanh">${icon('compare', 16)}So sánh</a><a class="chip" href="#danh-sach">${icon('list', 16)}Danh sách công trình</a></nav>
  <div style="display:grid;gap:20px">
  <div class="card" id="dien-nang"><h2>${icon('zap', 22)} Tính điện năng tiêu thụ</h2>
    <form class="grid-3" style="margin-top:16px" data-tool="energy">
      <div class="field"><label for="e-w">Công suất thiết bị (W)</label><input id="e-w" inputmode="decimal" value="1000" required></div>
      <div class="field"><label for="e-n">Số lượng thiết bị</label><input id="e-n" inputmode="numeric" value="1" required></div>
      <div class="field"><label for="e-h">Số giờ dùng mỗi ngày</label><input id="e-h" inputmode="decimal" value="8" required><small>Tối đa 24 giờ</small></div>
      <div class="field"><label for="e-d">Số ngày</label><input id="e-d" inputmode="numeric" value="30" required></div>
      <div class="field"><label for="e-p">Đơn giá điện (đ/kWh)</label><input id="e-p" inputmode="numeric" placeholder="Nhập theo hóa đơn của bạn"><small>Giá điện sinh hoạt tính bậc thang, hãy xem hóa đơn EVN.</small></div>
    </form>
    <div class="result" data-out="energy" aria-live="polite"></div>
    <p class="formula">Điện năng (kWh) = Công suất (W) × Số lượng × Số giờ/ngày × Số ngày ÷ 1000. Tiền điện tham khảo = kWh × đơn giá bạn nhập (chưa tính bậc thang và VAT).</p></div>

  <div class="card" id="chieu-sang"><h2>${icon('bulb', 22)} Ước tính nhu cầu chiếu sáng</h2>
    <form class="grid-3" style="margin-top:16px" data-tool="light">
      <div class="field"><label for="l-a">Diện tích phòng (m²)</label><input id="l-a" inputmode="decimal" value="16"></div>
      <div class="field"><label for="l-r">Loại phòng</label><select id="l-r"><option value="100">Phòng ngủ (~100 lux)</option><option value="150" selected>Phòng khách (~150 lux)</option><option value="300">Bếp (~300 lux)</option><option value="300">Bàn học, làm việc (~300 lux)</option><option value="100">Hành lang, cầu thang (~100 lux)</option><option value="200">Phòng tắm (~200 lux)</option></select></div>
      <div class="field"><label for="l-lm">Quang thông mỗi đèn (lm)</label><input id="l-lm" inputmode="numeric" value="800"><small>Xem trên vỏ hộp đèn</small></div>
    </form>
    <div class="result" data-out="light" aria-live="polite"></div>
    <p class="formula">Tổng quang thông cần (lm) = Độ rọi (lux) × Diện tích (m²) ÷ (Hệ số sử dụng 0,6 × Hệ số duy trì 0,8). Mức độ rọi tham khảo theo khuyến nghị chiếu sáng trong nhà phổ biến (IES Lighting Handbook, EN 12464-1). Trần cao, tường tối màu cần nhiều đèn hơn.</p></div>

  <div class="card" id="du-toan"><h2>${icon('calculator', 22)} Lập dự toán vật tư</h2><p class="muted" style="margin-top:6px">Chọn sản phẩm, nhập số lượng và đơn giá bạn được báo. Tổng tiền tính bằng số nguyên VND.</p>
    <div style="overflow-x:auto;margin-top:14px"><table class="qtable"><thead><tr><th>Sản phẩm</th><th>SL</th><th>Đơn giá (đ)</th><th>Thành tiền</th><th></th></tr></thead><tbody data-est-rows></tbody></table></div>
    <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px;align-items:center"><button class="btn btn-soft" type="button" data-est-add>${icon('plus', 18)}Thêm dòng</button><div class="result" style="margin:0 0 0 auto;padding:12px 18px" data-out="est" aria-live="polite"></div></div></div>

  <div class="card" id="so-sanh"><h2>${icon('compare', 22)} So sánh sản phẩm</h2><p class="muted" style="margin-top:6px">Chọn tối đa 3 sản phẩm cùng danh mục.</p>
    <div class="grid-3" style="margin-top:14px" data-cmp-selects></div><div style="overflow-x:auto;margin-top:14px" data-out="cmp"></div></div>

  <div class="card" id="danh-sach"><h2>${icon('list', 22)} Danh sách mua theo công trình</h2><p class="muted" style="margin-top:6px">Lưu giỏ hàng hiện tại thành danh sách riêng cho từng công trình (lưu trên trình duyệt này).</p>
    <form style="display:flex;gap:8px;flex-wrap:wrap;margin-top:14px" data-lists-form><div class="field" style="flex:1;min-width:220px"><label class="sr-only" for="list-name">Tên công trình</label><input id="list-name" placeholder="Ví dụ: Nhà anh Tâm – tầng 2" required></div><button class="btn btn-cta" type="submit">${icon('save', 18)}Lưu giỏ hàng hiện tại</button></form>
    <div data-lists style="margin-top:14px;display:grid;gap:8px"></div></div>
  </div>
</div></section>`,
  };
}

/* ---------- Articles ---------- */
export function articlesIndex() {
  const items = [HOME, { name: 'Kiến thức', path: '/kien-thuc/' }];
  return {
    path: '/kien-thuc/', title: 'Kiến thức điện nước cho gia đình', scripts: [],
    description: 'Kinh nghiệm mua vật tư điện nước, phân biệt ống nước, chọn bóng đèn, đọc thông số thiết bị điện, checklist sửa nhà và cách tính điện năng.',
    schema: [crumbSchema(items)],
    body: `${pageHead({ items, title: 'Kiến thức điện nước', lead: 'Hướng dẫn ngắn gọn để mua đúng vật tư. Các công việc đấu nối điện nên do thợ có chuyên môn thực hiện.' })}
<section class="section-tight"><div class="wrap"><div class="post-grid">${articles.map((a) => `<a class="post-card" href="${u(`/kien-thuc/${a.slug}/`)}"><span class="tag">${esc(a.tag)}</span><h3>${esc(a.title)}</h3><p>${esc(a.description)}</p><span class="link-more" style="margin-top:auto">Đọc bài ${icon('arrow-right', 16)}</span></a>`).join('')}</div></div></section>`,
  };
}
export function articlePage(a) {
  const items = [HOME, { name: 'Kiến thức', path: '/kien-thuc/' }, { name: a.title, path: `/kien-thuc/${a.slug}/` }];
  const others = articles.filter((x) => x.slug !== a.slug).slice(0, 3);
  return {
    path: `/kien-thuc/${a.slug}/`, title: a.title, scripts: [], ogType: 'article',
    description: a.description,
    schema: [crumbSchema(items), { '@context': 'https://schema.org', '@type': 'Article', headline: a.title, description: a.description, datePublished: a.date, dateModified: a.date, inLanguage: 'vi', author: { '@type': 'Organization', name: store.name }, publisher: { '@id': abs('/#store') }, mainEntityOfPage: abs(`/kien-thuc/${a.slug}/`) }],
    body: `${pageHead({ items, eyebrow: a.tag, title: esc(a.title), lead: esc(a.description), extra: `<p class="muted" style="margin-top:10px;font-size:14px">Cập nhật ${new Date(a.date).toLocaleDateString('vi-VN')}</p>` })}
<section class="section-tight"><div class="wrap article-layout"><article class="prose">${a.html}</article>
<aside class="card aside-card"><h2 class="h3">Cần mua vật tư?</h2><p class="muted" style="margin:6px 0 14px">${esc(store.address)}<br>${esc(store.hoursText)}</p><div style="display:grid;gap:8px">${callBtn('btn-cta')}<a class="btn btn-ghost" href="${u('/bao-gia-cong-trinh/')}">${icon('clipboard', 18)}Gửi danh sách báo giá</a></div>
<p class="eyebrow" style="margin:22px 0 10px">Bài khác</p><div style="display:grid;gap:6px">${others.map((o) => `<a class="link-more" style="min-height:auto;padding:6px 0" href="${u(`/kien-thuc/${o.slug}/`)}">${esc(o.title)}</a>`).join('')}</div></aside></div></section>`,
  };
}

/* ---------- Local landing ---------- */
export function localPage() {
  const items = [HOME, { name: 'Điện nước Gia Lai', path: '/dien-nuoc-gia-lai/' }];
  return {
    path: '/dien-nuoc-gia-lai/', title: 'Cửa hàng điện nước Hội Phú, Pleiku, Gia Lai', scripts: [],
    description: `${store.name} tại ${store.address}: vật tư điện nước dân dụng, dụng cụ, hàng sắt, sơn. Mở cửa ${store.hoursText}. Gọi ${store.phoneDisplay}.`,
    schema: [crumbSchema(items)],
    body: `${pageHead({ items, eyebrow: 'Hội Phú · Pleiku · Gia Lai', title: 'Cửa hàng điện nước tại Hội Phú, Gia Lai', lead: `${esc(store.name)} nằm tại ${esc(store.address)}, mở cửa ${esc(store.hoursText)}.` })}
<section class="section-tight"><div class="wrap article-layout"><div class="prose">
  <h2>Cửa hàng bán gì?</h2>
  <p>Theo bảng hiệu tại cửa hàng, Thành Long chuyên kinh doanh <b>dụng cụ đồ nghề, hàng sắt, sơn và điện nước dân dụng</b>. Trên website, bạn có thể xem các nhóm vật tư thường dùng:</p>
  <ul>${Object.entries(groups).map(([k, g]) => `<li><a href="${u(`/${k}/`)}">${esc(g.name)}</a>: ${esc(g.intro)}</li>`).join('')}</ul>
  <h2>Cách hỏi giá nhanh nhất</h2>
  <ol><li>Thêm sản phẩm vào giỏ hàng, chọn quy cách và số lượng.</li><li>Bấm “Gửi yêu cầu qua SMS” hoặc sao chép nội dung để gửi.</li><li>Với công trình nhiều món, dùng trang <a href="${u('/bao-gia-cong-trinh/')}">Báo giá công trình</a> để dán danh sách từ Excel.</li></ol>
  <h2>Đường đến cửa hàng</h2>
  <p>Cửa hàng nằm trên đường Nguyễn Viết Xuân, Hội Phú. Bấm “Chỉ đường” để Google Maps dẫn đường từ vị trí của bạn.</p>
</div><aside class="card aside-card"><h2 class="h3">${esc(store.name)}</h2><p class="muted" style="margin:6px 0 14px">${esc(store.address)}<br>${esc(store.hoursText)}</p><div style="display:grid;gap:8px">${callBtn('btn-cta')}<a class="btn btn-ghost" href="${links.directions}" target="_blank" rel="noopener" data-track="click_direction">${icon('nav', 18)}Chỉ đường</a></div></aside></div></section>
${visitSection()}`,
  };
}

/* ---------- About / contact ---------- */
export function aboutPage() {
  const items = [HOME, { name: 'Giới thiệu', path: '/gioi-thieu/' }];
  return {
    path: '/gioi-thieu/', title: 'Giới thiệu Điện Nước Thành Long', scripts: [],
    description: `Giới thiệu ${store.name}: cửa hàng dụng cụ đồ nghề, hàng sắt, sơn, điện nước dân dụng tại ${store.address}.`,
    schema: [crumbSchema(items)],
    body: `${pageHead({ items, title: 'Giới thiệu Điện Nước Thành Long', lead: `Cửa hàng vật tư tại ${esc(store.address)}.` })}
<section class="section-tight"><div class="wrap article-layout"><div class="prose">
  <p>${esc(store.name)} là cửa hàng tại ${esc(store.street)}, ${esc(store.locality)}, ${esc(store.region)}. Bảng hiệu cửa hàng ghi: <b>“Chuyên kinh doanh: dụng cụ đồ nghề, hàng sắt, sơn, điện nước dân dụng”</b>.</p>
  <p>Website này giúp khách hàng xem trước các nhóm vật tư, lập danh sách và gửi yêu cầu báo giá trước khi ghé cửa hàng, để việc mua sắm nhanh và đúng hơn.</p>
  <h2>Cam kết thông tin</h2>
  <ul><li>Không đăng giá khi chưa được cửa hàng xác nhận: sản phẩm chưa có giá hiển thị “Liên hệ báo giá”.</li><li>Ảnh sản phẩm hiện là ảnh minh họa và được ghi chú rõ.</li><li>Không đăng đánh giá, chứng nhận hay khuyến mãi không có thật.</li></ul>
</div><aside class="card aside-card"><h2 class="h3">Liên hệ</h2><p class="muted" style="margin:6px 0 14px">${esc(store.hoursText)}</p><div style="display:grid;gap:8px">${callBtn('btn-cta')}<a class="btn btn-ghost" href="${u('/lien-he/')}">${icon('pin', 18)}Bản đồ & chỉ đường</a></div></aside></div></section>`,
  };
}
export function contactPage() {
  const items = [HOME, { name: 'Liên hệ', path: '/lien-he/' }];
  return {
    path: '/lien-he/', title: 'Liên hệ & chỉ đường', scripts: [],
    description: `Địa chỉ ${store.address}. Điện thoại ${store.phoneDisplay}. Mở cửa ${store.hoursText}. Bản đồ và chỉ đường đến ${store.name}.`,
    schema: [crumbSchema(items)],
    body: `${pageHead({ items, title: 'Liên hệ Điện Nước Thành Long', lead: 'Gọi điện, nhắn tin hoặc ghé trực tiếp cửa hàng.' })}${visitSection()}`,
  };
}

/* ---------- Guide / privacy ---------- */
export function guidePage() {
  const items = [HOME, { name: 'Hướng dẫn mua hàng', path: '/huong-dan-mua-hang/' }];
  return {
    path: '/huong-dan-mua-hang/', title: 'Hướng dẫn mua hàng và hỏi giá', scripts: [],
    description: 'Cách thêm sản phẩm vào giỏ, chọn quy cách, gửi yêu cầu báo giá qua SMS, in phiếu PDF và mua tại cửa hàng Điện Nước Thành Long.',
    schema: [crumbSchema(items)],
    body: `${pageHead({ items, title: 'Hướng dẫn mua hàng' })}
<section class="section-tight"><div class="wrap prose">
  <h2>1. Chọn vật tư</h2><p>Tìm sản phẩm bằng ô tìm kiếm (gõ không dấu được), chọn quy cách và số lượng, bấm “Thêm vào giỏ”. Dây điện, ống mềm tính theo mét có thể nhập số lẻ như 2,5.</p>
  <h2>2. Gửi yêu cầu báo giá</h2><p>Mở giỏ hàng, kiểm tra danh sách rồi chọn một cách gửi: SMS (mở ứng dụng tin nhắn với nội dung soạn sẵn), gọi điện, sao chép nội dung, hoặc xuất PDF để in.</p>
  <div class="callout">${icon('info', 20)}<span>Website chưa nhận đơn hàng trực tuyến. Đơn hàng chỉ được xác nhận khi cửa hàng trả lời báo giá của bạn.</span></div>
  <h2>3. Nhận báo giá và mua hàng</h2><p>Cửa hàng kiểm tra hàng, báo giá và thời gian có hàng. Phương thức thanh toán, giao hàng và đổi trả do cửa hàng thỏa thuận trực tiếp khi chốt đơn.</p>
  <h2>Giá trên website</h2><p>Sản phẩm chưa có giá xác minh hiển thị “Liên hệ báo giá” và không được tính vào tổng tiền. Giỏ hàng hiển thị rõ số mặt hàng đang chờ báo giá.</p>
</div></section>`,
  };
}
export function privacyPage() {
  const items = [HOME, { name: 'Chính sách bảo mật', path: '/chinh-sach-bao-mat/' }];
  return {
    path: '/chinh-sach-bao-mat/', title: 'Chính sách bảo mật', scripts: [],
    description: 'Website Điện Nước Thành Long lưu giỏ hàng trên trình duyệt của bạn, không gửi thông tin cá nhân lên máy chủ.',
    schema: [crumbSchema(items)],
    body: `${pageHead({ items, title: 'Chính sách bảo mật' })}
<section class="section-tight"><div class="wrap prose">
  <p>Giỏ hàng, danh sách yêu thích, lịch sử tìm kiếm và danh sách công trình được lưu trong bộ nhớ trình duyệt (localStorage) trên thiết bị của bạn. Website không có máy chủ thu thập các dữ liệu này.</p>
  <p>Khi bạn bấm gửi SMS hoặc gọi điện, nội dung được chuyển sang ứng dụng trên điện thoại của bạn và chỉ gửi khi bạn xác nhận.</p>
  <p>Bản đồ Google chỉ tải khi bạn bấm “Hiện bản đồ”. Nếu cửa hàng bật công cụ thống kê truy cập, website chỉ ghi nhận các sự kiện ẩn danh (ví dụ: bấm nút gọi, thêm vào giỏ), không gửi số điện thoại, địa chỉ hay ghi chú của bạn.</p>
  <p>Bạn có thể xóa toàn bộ dữ liệu bằng cách xóa dữ liệu trang web trong cài đặt trình duyệt.</p>
</div></section>`,
  };
}

/* ---------- Cart / favorites / admin / 404 ---------- */
export function cartPage() {
  const items = [HOME, { name: 'Giỏ hàng', path: '/gio-hang/' }];
  return { path: '/gio-hang/', title: 'Giỏ hàng', noindex: true, scripts: ['cart-page.js'], description: 'Giỏ hàng và yêu cầu báo giá.',
    body: `${pageHead({ items, title: 'Giỏ hàng & yêu cầu báo giá' })}<section class="section-tight"><div class="wrap" data-cart-page><div class="skeleton" style="height:240px"></div></div></section>` };
}
export function favPage() {
  const items = [HOME, { name: 'Yêu thích', path: '/yeu-thich/' }];
  return { path: '/yeu-thich/', title: 'Sản phẩm yêu thích', noindex: true, scripts: ['favorites.js'], description: 'Sản phẩm bạn đã lưu.',
    body: `${pageHead({ items, title: 'Sản phẩm yêu thích' })}<section class="section-tight"><div class="wrap"><div class="p-grid" data-fav-list></div></div></section>` };
}
export function adminPage() {
  return { path: '/admin/', title: 'Quản lý dữ liệu (công cụ cục bộ)', noindex: true, scripts: ['admin.js'], description: 'Công cụ quản lý dữ liệu cục bộ.',
    body: `${pageHead({ title: 'Quản lý dữ liệu website', lead: 'Công cụ chạy trên trình duyệt: chỉnh sản phẩm, giá, khuyến mãi rồi xuất file JSON để cập nhật website. Không có đăng nhập vì không ghi dữ liệu lên máy chủ.' })}
<section class="section-tight"><div class="wrap" data-admin><div class="skeleton" style="height:300px"></div></div></section>` };
}
export function notFoundPage() {
  return { path: '/404.html', title: 'Không tìm thấy trang', noindex: true, scripts: [], description: 'Trang không tồn tại.',
    body: `<section class="section"><div class="wrap empty"><span class="ic-wrap">${icon('search', 30)}</span><h1 class="h2">Không tìm thấy trang</h1><p style="margin:10px 0 20px">Đường dẫn có thể đã thay đổi. Hãy tìm sản phẩm hoặc quay về trang chủ.</p><div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap"><a class="btn btn-cta" href="${u('/san-pham/')}">${icon('grid', 18)}Xem sản phẩm</a><a class="btn btn-ghost" href="${u('/')}">${icon('home', 18)}Trang chủ</a>${callBtn()}</div></div></section>` };
}
