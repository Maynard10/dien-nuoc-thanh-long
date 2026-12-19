// Lớp tracking: chỉ tải script bên thứ ba khi có ID thật trong src/data/site.js.
// Không gửi số điện thoại, địa chỉ, tên hay ghi chú của khách.
const cfg = window.TL_ANALYTICS || {};
const ALLOWED = new Set(['item_id', 'item_name', 'item_category', 'item_list_id', 'item_list_name', 'quantity', 'value', 'currency', 'search_term', 'results', 'method', 'promotion_id', 'promotion_name', 'tool', 'items_count', 'pending_count', 'page', 'source']);
const PII = /(\+?84|0)\d{8,10}|@|\d{3}[ .]\d{3}[ .]\d{3}/;

function load(src) { const s = document.createElement('script'); s.async = true; s.src = src; document.head.appendChild(s); }
window.dataLayer = window.dataLayer || [];
function gtag() { window.dataLayer.push(arguments); }

if (cfg.ga4 || cfg.googleAds) {
  load(`https://www.googletagmanager.com/gtag/js?id=${cfg.ga4 || cfg.googleAds}`);
  gtag('js', new Date());
  // Không dùng quảng cáo cá nhân hóa khi chưa có banner đồng ý cookie.
  gtag('consent', 'default', { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: 'granted' });
  if (cfg.ga4) gtag('config', cfg.ga4, { anonymize_ip: true });
  if (cfg.googleAds) gtag('config', cfg.googleAds);
}
if (cfg.clarity) {
  (function (c, l, a, r, i) { c[a] = c[a] || function () { (c[a].q = c[a].q || []).push(arguments); }; const t = l.createElement(r); t.async = 1; t.src = 'https://www.clarity.ms/tag/' + i; l.head.appendChild(t); })(window, document, 'clarity', 'script', cfg.clarity);
}
if (cfg.metaPixel) {
  /* eslint-disable */
  !function (f, b, e, v, n, t, s) { if (f.fbq) return; n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); }; if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = '2.0'; n.queue = []; t = b.createElement(e); t.async = !0; t.src = v; s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s); }(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
  window.fbq('init', cfg.metaPixel); window.fbq('track', 'PageView');
}

// Ghi nhận nguồn truy cập (UTM) trong phiên: facebook, tiktok, google maps, zalo, qr tại cửa hàng…
(function utm() {
  try {
    const q = new URLSearchParams(location.search);
    const src = q.get('utm_source');
    if (src) sessionStorage.setItem('tl.utm', JSON.stringify({ source: src, medium: q.get('utm_medium') || '', campaign: q.get('utm_campaign') || '' }));
  } catch { /* bỏ qua */ }
})();
export const utm = () => { try { return JSON.parse(sessionStorage.getItem('tl.utm')) || {}; } catch { return {}; } };

function clean(params = {}) {
  const out = {};
  for (const [k, v] of Object.entries(params)) {
    if (!ALLOWED.has(k) || v == null) continue;
    if (typeof v === 'string' && PII.test(v)) continue;
    out[k] = typeof v === 'string' ? v.slice(0, 100) : v;
  }
  const u = utm(); if (u.source) out.source = u.source;
  return out;
}

/**
 * Sự kiện: view_item, view_item_list, select_item, search, search_no_result, add_to_cart, remove_from_cart,
 * view_cart, click_call, click_zalo, click_sms, click_direction, request_quote, submit_quote_success,
 * download_quote, view_promotion, select_promotion, share_product, use_calculator.
 * Lưu ý: click_call/click_sms/request_quote là hành động bấm nút, KHÔNG phải đơn hàng đã xác nhận.
 * submit_quote_success chỉ được gửi khi có backend xác nhận đã nhận yêu cầu (hiện chưa có).
 */
export function track(name, params) {
  const p = clean(params);
  window.dataLayer.push({ event: name, ...p });
  if (cfg.ga4 || cfg.googleAds) gtag('event', name, p);
  if (cfg.metaPixel && window.fbq) {
    const map = { add_to_cart: 'AddToCart', search: 'Search', view_item: 'ViewContent', request_quote: 'Contact', click_call: 'Contact' };
    if (map[name]) window.fbq('track', map[name]);
  }
  if (cfg.clarity && window.clarity) window.clarity('event', name);
}
