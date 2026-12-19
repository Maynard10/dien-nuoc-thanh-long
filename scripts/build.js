// Bộ sinh trang tĩnh: Node thuần, không phụ thuộc native. Kết quả ở dist/ (deploy GitHub Pages).
import { execFileSync } from 'node:child_process';
import { mkdirSync, writeFileSync, readFileSync, cpSync, rmSync, existsSync, readdirSync, statSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const t0 = Date.now();

// 1. Sinh module dữ liệu & icon trước khi import template.
execFileSync(process.execPath, [join(root, 'scripts/gen-data.js')], { stdio: 'inherit' });
execFileSync(process.execPath, [join(root, 'scripts/gen-icons.js')], { stdio: 'inherit' });

const { layout, storeSchema } = await import('../src/templates/layout.js');
const { homeBody } = await import('../src/templates/home.js');
const P = await import('../src/templates/pages.js');
const { products } = await import('../src/lib/catalog.js');
const { categories, groups } = await import('../src/data/categories.js');
const { articles } = await import('../src/content/articles.js');
const { livePromotions } = await import('../src/lib/promo.js');
const promos = (await import('../src/data/promotions.gen.js')).default;
const { site } = await import('../src/data/site.js');

// Kiểm tra dữ liệu trước khi build: lỗi thì dừng, không deploy dữ liệu hỏng.
const errors = [];
const catSlugs = new Set(categories.map((c) => c.slug));
const seen = new Set();
for (const p of products) {
  if (!catSlugs.has(p.cat)) errors.push(`${p.id}: danh mục không tồn tại ${p.cat}`);
  if (seen.has(p.slug)) errors.push(`slug trùng ${p.slug}`); seen.add(p.slug);
  if (p.price != null && (!Number.isInteger(p.price) || p.price <= 0)) errors.push(`${p.id}: giá phải là số nguyên VND > 0 hoặc null`);
  if (p.image && !existsSync(join(root, 'public/images/products', p.image))) errors.push(`${p.id}: thiếu ảnh ${p.image}`);
}
if (errors.length) { console.error('Lỗi dữ liệu:\n' + errors.join('\n')); process.exit(1); }

rmSync(dist, { recursive: true, force: true });
mkdirSync(dist, { recursive: true });
cpSync(join(root, 'public'), dist, { recursive: true, filter: (s) => !s.endsWith('.gitkeep') });

// 2. Tài nguyên tĩnh: CSS + module JS dùng chung.
const css = readFileSync(join(root, 'src/styles/main.css'), 'utf8')
  .replace(/\/\*[\s\S]*?\*\//g, '').replace(/\n\s*/g, '\n').replace(/\n+/g, '\n');
mkdirSync(join(dist, 'assets/js'), { recursive: true });
writeFileSync(join(dist, 'assets/main.css'), css);
for (const d of ['lib', 'data', 'client']) {
  cpSync(join(root, 'src', d), join(dist, 'assets/js', d), { recursive: true, filter: (s) => !/\.(json|md)$/.test(s) });
}
// helpers.js dùng chung để vẽ thẻ sản phẩm ở trình duyệt (trang Yêu thích).
mkdirSync(join(dist, 'assets/js/templates'), { recursive: true });
cpSync(join(root, 'src/templates/helpers.js'), join(dist, 'assets/js/templates/helpers.js'));
// Phiên bản để phá cache: hash nội dung CSS + JS.
const hash = createHash('sha1');
const walk = (dir) => readdirSync(dir).forEach((f) => { const p = join(dir, f); statSync(p).isDirectory() ? walk(p) : hash.update(readFileSync(p)); });
walk(join(dist, 'assets'));
const version = hash.digest('hex').slice(0, 8);
// Gắn version vào import nội bộ của client để không dùng module cũ trong cache.
const stamp = (dir) => readdirSync(dir).forEach((f) => {
  const p = join(dir, f);
  if (statSync(p).isDirectory()) return stamp(p);
  if (!p.endsWith('.js')) return;
  writeFileSync(p, readFileSync(p, 'utf8').replace(/(from\s+|import\()(['"])(\.{1,2}\/[^'"]+\.js)\2/g, `$1$2$3?v=${version}$2`));
});
stamp(join(dist, 'assets/js'));

// 3. Trang.
const live = livePromotions(promos);
const pages = [
  { path: '/', title: 'Điện Nước Thành Long – Vật tư điện nước Hội Phú, Gia Lai', description: 'Cửa hàng Điện Nước Thành Long, 498A Nguyễn Viết Xuân, Hội Phú, Gia Lai: dụng cụ đồ nghề, hàng sắt, sơn, điện nước dân dụng. Mở cửa 07:00–21:00. Gọi 0905 065 477.', body: homeBody(live), schema: [storeSchema(), { '@context': 'https://schema.org', '@type': 'WebSite', name: 'Điện Nước Thành Long', url: site.origin + site.base + '/', inLanguage: 'vi', potentialAction: { '@type': 'SearchAction', target: site.origin + site.base + '/san-pham/?q={search_term_string}', 'query-input': 'required name=search_term_string' } }], scripts: ['home.js'] },
  P.catalogPage(), ...categories.map(P.categoryPage), ...Object.keys(groups).map(P.groupPage), ...products.map(P.productPage),
  P.promoPage(live), P.comboPage(), P.quotePage(), P.toolsPage(), P.articlesIndex(), ...articles.map(P.articlePage),
  P.localPage(), P.aboutPage(), P.contactPage(), P.guidePage(), P.privacyPage(), P.cartPage(), P.favPage(), P.adminPage(), P.notFoundPage(),
];
// Trang có combo builder cần script combo.
for (const pg of pages) if (pg.body.includes('data-combo-root') && !pg.scripts.includes('combo.js')) pg.scripts.push('combo.js');

for (const pg of pages) {
  const html = layout({ ...pg, version });
  const file = pg.path.endsWith('.html') ? join(dist, pg.path) : join(dist, pg.path, 'index.html');
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, html);
}

// 4. SEO files.
const today = new Date().toISOString().slice(0, 10);
const indexable = pages.filter((p) => !p.noindex && !p.path.endsWith('.html'));
writeFileSync(join(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${indexable.map((p) => `<url><loc>${site.origin}${site.base}${p.path}</loc><lastmod>${today}</lastmod></url>`).join('\n')}\n</urlset>\n`);
writeFileSync(join(dist, 'robots.txt'), `User-agent: *\nAllow: /\nDisallow: ${site.base}/admin/\nDisallow: ${site.base}/gio-hang/\n\nSitemap: ${site.origin}${site.base}/sitemap.xml\n`);
writeFileSync(join(dist, 'manifest.webmanifest'), JSON.stringify({ name: 'Điện Nước Thành Long', short_name: 'Thành Long', lang: 'vi', start_url: site.base + '/', scope: site.base + '/', display: 'standalone', background_color: '#f5f7fa', theme_color: '#072653', icons: [{ src: site.base + '/images/banners/icon-192.png', sizes: '192x192', type: 'image/png' }, { src: site.base + '/images/banners/icon-512.png', sizes: '512x512', type: 'image/png' }, { src: site.base + '/favicon.svg', sizes: 'any', type: 'image/svg+xml' }] }));
writeFileSync(join(dist, '.nojekyll'), '');

console.log(`build: ${pages.length} trang, ${indexable.length} trong sitemap, v=${version}, ${Date.now() - t0}ms`);
