import { store, links, analytics } from '../data/site.js';
import { categories } from '../data/categories.js';
import { esc, u, abs, icon, logoSvg } from './helpers.js';

const NAV = [
  ['/san-pham/', 'Sản phẩm'], ['/khuyen-mai/', 'Khuyến mãi'], ['/bao-gia-cong-trinh/', 'Báo giá công trình'],
  ['/kien-thuc/', 'Kiến thức'], ['/gioi-thieu/', 'Giới thiệu'], ['/lien-he/', 'Liên hệ'],
];

export const storeSchema = () => ({
  '@context': 'https://schema.org', '@type': 'HardwareStore', '@id': abs('/#store'),
  name: store.name, alternateName: store.shortName, url: abs('/'), telephone: store.phoneIntl,
  image: abs('/images/banners/og.jpg'),
  address: { '@type': 'PostalAddress', streetAddress: store.street, addressLocality: store.locality, addressRegion: store.region, postalCode: store.postalCode, addressCountry: 'VN' },
  geo: { '@type': 'GeoCoordinates', latitude: store.geo.lat, longitude: store.geo.lng },
  hasMap: links.maps,
  openingHoursSpecification: [{ '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'], opens: '07:00', closes: '21:00' }],
  areaServed: ['Hội Phú', 'Pleiku', 'Gia Lai'],
  priceRange: '₫₫',
});

export function layout({ path, title, description, body, schema = [], noindex = false, ogType = 'website', ogImage, scripts = [], bodyClass = '', version = '' }) {
  const canonical = abs(path);
  const fullTitle = title.includes('Thành Long') ? title : `${title} | Điện Nước Thành Long`;
  const og = ogImage || abs('/images/banners/og.jpg');
  const v = version ? `?v=${version}` : '';
  const active = (p) => (path === p || (p !== '/' && path.startsWith(p)) ? ' aria-current="page"' : '');
  const schemas = [].concat(schema).filter(Boolean).map((s) => `<script type="application/ld+json">${JSON.stringify(s).replace(/</g, '\\u003c')}</script>`).join('');
  const analyticsCfg = JSON.stringify(analytics);

  return `<!doctype html>
<html lang="vi">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${esc(fullTitle)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${canonical}">
${noindex ? '<meta name="robots" content="noindex,nofollow">' : '<meta name="robots" content="index,follow,max-image-preview:large">'}
<meta name="theme-color" content="#072653">
<meta name="format-detection" content="telephone=no">
<meta property="og:type" content="${ogType}"><meta property="og:locale" content="vi_VN"><meta property="og:site_name" content="Điện Nước Thành Long">
<meta property="og:title" content="${esc(fullTitle)}"><meta property="og:description" content="${esc(description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${og}">
<meta name="twitter:card" content="summary_large_image">
${analytics.searchConsoleVerification ? `<meta name="google-site-verification" content="${esc(analytics.searchConsoleVerification)}">` : ''}
<link rel="icon" href="${u('/favicon.svg')}" type="image/svg+xml">
<link rel="apple-touch-icon" href="${u('/images/banners/icon-192.png')}">
<link rel="manifest" href="${u('/manifest.webmanifest')}">
<link rel="preload" href="${u('/fonts/be-vietnam-pro-vietnamese-400-normal.woff2')}" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="${u('/fonts/be-vietnam-pro-vietnamese-800-normal.woff2')}" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${u('/assets/main.css')}${v}">
<link rel="modulepreload" href="${u('/assets/js/client/app.js')}${v}">
${schemas}
<script>window.TL_BASE=${JSON.stringify(u('/').slice(0, -1))};window.TL_ANALYTICS=${analyticsCfg};</script>
</head>
<body class="${bodyClass}">
<a class="skip" href="#main">Bỏ qua đến nội dung chính</a>
<div class="topbar"><div class="wrap">
  <a class="addr" href="${links.maps}" target="_blank" rel="noopener" data-track="click_direction">${icon('pin', 15)}${esc(store.address)}</a>
  <span class="hours-txt">${icon('clock', 15)}${esc(store.hoursText)}</span>
  <span class="status" data-open-status aria-live="polite">Giờ mở cửa ${esc(store.hoursText)}</span>
  <a class="sep" href="${links.tel}" data-track="click_call">${icon('phone', 15)}<b class="tnum">${store.phoneDisplay}</b></a>
  <a class="dir desk-only" href="${links.directions}" target="_blank" rel="noopener" data-track="click_direction">${icon('nav', 15)}Chỉ đường</a>
</div></div>
<header class="site-header" data-header>
  <div class="wrap hdr">
    <button class="icon-btn mobile-only" type="button" data-open-menu aria-label="Mở menu">${icon('menu', 22)}</button>
    <a class="logo" href="${u('/')}" aria-label="Điện Nước Thành Long – Trang chủ">${logoSvg}<span class="logo-text"><small>ĐIỆN NƯỚC</small><b>THÀNH LONG</b><i></i></span></a>
    <form class="hdr-search" role="search" action="${u('/san-pham/')}" method="get" data-search-form>
      <div class="search-box">${icon('search', 20)}
        <input type="search" name="q" placeholder="Tìm dây điện, ống 21, cb, bóng 9w…" aria-label="Tìm sản phẩm" autocomplete="off" role="combobox" aria-expanded="false" aria-controls="suggest" aria-autocomplete="list" data-search-input>
        <button type="submit">Tìm</button>
      </div>
      <div class="suggest" id="suggest" role="listbox" aria-label="Gợi ý tìm kiếm" data-suggest></div>
    </form>
    <nav class="nav-main" aria-label="Điều hướng chính">${NAV.slice(0, 3).map(([p, n]) => `<a href="${u(p)}"${active(p)}>${n}</a>`).join('')}</nav>
    <div class="hdr-actions">
      <a class="hdr-call desk-only" href="${links.tel}" data-track="click_call"><span class="ic-wrap">${icon('phone', 18)}</span><div><small>Gọi tư vấn</small><b class="tnum">${store.phoneDisplay}</b></div></a>
      <a class="icon-btn fav" href="${u('/yeu-thich/')}" aria-label="Sản phẩm yêu thích">${icon('heart', 22)}<span class="badge-count" data-fav-count></span></a>
      <button class="icon-btn" type="button" data-open-cart aria-label="Giỏ hàng">${icon('cart', 22)}<span class="badge-count" data-cart-count></span></button>
    </div>
  </div>
  <nav class="subnav" aria-label="Danh mục"><div class="wrap">
    <a class="all" href="${u('/san-pham/')}">${icon('grid', 16)}Tất cả danh mục</a>
    ${categories.slice(0, 12).map((c) => `<a href="${u(`/danh-muc/${c.slug}/`)}">${esc(c.short)}</a>`).join('')}
    <a href="${u('/kien-thuc/')}">Kiến thức</a><a href="${u('/cong-cu/')}">Công cụ</a><a href="${u('/gioi-thieu/')}">Giới thiệu</a><a href="${u('/lien-he/')}">Liên hệ</a>
  </div></nav>
</header>
<div class="search-pad mobile-only" aria-hidden="true"></div>
<main id="main">${body}</main>
<footer class="site-footer">
  <div class="wrap ft-top">
    <div class="ft-brand">
      <a class="logo" href="${u('/')}">${logoSvg}<span class="logo-text"><small>ĐIỆN NƯỚC</small><b>THÀNH LONG</b></span></a>
      <p>${esc(store.signboardTagline)}. Cửa hàng tại ${esc(store.locality)}, ${esc(store.region)}.</p>
      <div class="ft-contact">
        <a href="${links.maps}" target="_blank" rel="noopener">${icon('pin', 18)}<span>${esc(store.address)}</span></a>
        <a href="${links.tel}" data-track="click_call">${icon('phone', 18)}<span class="tnum">${store.phoneDisplay}</span></a>
        <span>${icon('clock', 18)}<span>${esc(store.hoursText)}</span></span>
      </div>
    </div>
    <div><h3>Danh mục</h3><ul>${categories.slice(0, 8).map((c) => `<li><a href="${u(`/danh-muc/${c.slug}/`)}">${esc(c.name)}</a></li>`).join('')}</ul></div>
    <div><h3>Mua hàng</h3><ul>
      <li><a href="${u('/huong-dan-mua-hang/')}">Hướng dẫn mua hàng</a></li><li><a href="${u('/bao-gia-cong-trinh/')}">Báo giá công trình</a></li>
      <li><a href="${u('/khuyen-mai/')}">Khuyến mãi</a></li><li><a href="${u('/combo/')}">Combo vật tư</a></li><li><a href="${u('/cong-cu/')}">Công cụ tính toán</a></li><li><a href="${u('/gio-hang/')}">Giỏ hàng</a></li>
    </ul></div>
    <div><h3>Thành Long</h3><ul>
      <li><a href="${u('/gioi-thieu/')}">Giới thiệu</a></li><li><a href="${u('/lien-he/')}">Liên hệ & chỉ đường</a></li><li><a href="${u('/dien-nuoc-gia-lai/')}">Điện nước Gia Lai</a></li>
      <li><a href="${u('/kien-thuc/')}">Kiến thức điện nước</a></li><li><a href="${u('/chinh-sach-bao-mat/')}">Chính sách bảo mật</a></li>
      <li><a href="${links.maps}" target="_blank" rel="noopener">Google Maps</a></li>
    </ul></div>
  </div>
  <div class="wrap ft-bottom"><span>© ${new Date().getFullYear()} ${esc(store.name)}</span><span>Giá và tình trạng hàng được cửa hàng xác nhận khi báo giá.</span></div>
</footer>
<nav class="bottom-nav" aria-label="Điều hướng nhanh">
  <a href="${u('/')}"${path === '/' ? ' aria-current="page"' : ''}>${icon('home', 22)}Trang chủ</a>
  <a href="${u('/san-pham/')}"${active('/san-pham/')}>${icon('grid', 22)}Danh mục</a>
  <button type="button" data-open-cart>${icon('cart', 22)}Giỏ hàng<span class="badge-count" data-cart-count></span></button>
  <a href="${u('/khuyen-mai/')}"${active('/khuyen-mai/')}>${icon('tag', 22)}Khuyến mãi</a>
  <a href="${u('/lien-he/')}"${active('/lien-he/')}>${icon('phone', 22)}Liên hệ</a>
</nav>
<dialog class="drawer" id="cart-drawer" aria-labelledby="cart-title">
  <div class="dr-head"><h2 id="cart-title">Giỏ hàng</h2><button class="icon-btn" type="button" data-close aria-label="Đóng giỏ hàng">${icon('x', 22)}</button></div>
  <div class="dr-body" data-cart-body></div>
  <div class="dr-foot" data-cart-foot></div>
</dialog>
<dialog class="drawer left" id="menu-drawer" aria-label="Menu">
  <div class="dr-head"><a class="logo" href="${u('/')}">${logoSvg}<span class="logo-text"><small>ĐIỆN NƯỚC</small><b>THÀNH LONG</b></span></a><button class="icon-btn" type="button" data-close aria-label="Đóng menu">${icon('x', 22)}</button></div>
  <div class="dr-body">
    <nav aria-label="Menu di động" style="display:grid;gap:2px;margin-top:8px">${[['/', 'Trang chủ'], ...NAV, ['/combo/', 'Combo vật tư'], ['/cong-cu/', 'Công cụ tính toán'], ['/yeu-thich/', 'Yêu thích']].map(([p, n]) => `<a class="need-btn" href="${u(p)}">${n}</a>`).join('')}</nav>
    <p class="eyebrow" style="margin:20px 0 10px">Danh mục</p>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px">${categories.map((c) => `<a class="need-btn" style="font-size:14px;min-height:44px" href="${u(`/danh-muc/${c.slug}/`)}">${esc(c.short)}</a>`).join('')}</div>
  </div>
  <div class="dr-foot"><a class="btn btn-cta" href="${links.tel}" data-track="click_call">${icon('phone', 18)}Gọi ${store.phoneDisplay}</a><a class="btn btn-ghost" href="${links.directions}" target="_blank" rel="noopener" data-track="click_direction">${icon('nav', 18)}Chỉ đường đến cửa hàng</a></div>
</dialog>
<dialog class="modal" id="quick-view" aria-label="Xem nhanh sản phẩm"><div data-quick-body></div></dialog>
<div class="toasts" aria-live="polite" data-toasts></div>
<div class="print-sheet" data-print-sheet></div>
<script type="module" src="${u('/assets/js/client/app.js')}${v}"></script>
${scripts.map((s) => `<script type="module" src="${u('/assets/js/client/' + s)}${v}"></script>`).join('')}
</body>
</html>`;
}
